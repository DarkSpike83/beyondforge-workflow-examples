"""Verify the downloaded examples and their saved results. Python 3.11+, offline."""
import argparse
import base64
import copy
import csv
import hashlib
import io
import json
from pathlib import Path
from decimal import Decimal

HERE = Path(__file__).resolve().parent
TOOLS = ('offerte', 'sellers', 'press', 'fixtures', 'slotting', 'subrent', 'changeover')

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def require(condition, note):
    if not condition:
        raise ValueError(note)

def pairs(values):
    require(len(dict(values)) == len(values), 'Duplicate JSON field')
    return dict(values)

def load(path):
    require(0 < path.stat().st_size <= 500000, 'Unexpected file size')
    return json.loads(path.read_bytes(), object_pairs_hook=pairs)

def strict(value):
    return json.dumps(value, sort_keys=True, allow_nan=False, separators=(',', ':'))

def compare(original, installed):
    settings = dict(installed['metadata']['scenario'])
    if settings.get('slots', 1) is None:
        del settings['slots']
    require(strict(settings) == strict(original['metadata']['scenario']), 'Scenario settings changed')
    require(installed['metadata']['version'] == original['metadata']['version'], 'File format changed')
    require(installed['metadata'].get('instant', False) is False, 'Unexpected instant trigger')
    require(not installed['metadata'].get('designer', {}).get('orphans'), 'Unexpected detached module')
    require(not installed.get('scheduling') and not installed.get('isActive'), 'Check activation and scheduling')
    def graph(scenario):
        return strict([{k:v for k,v in m.items() if k != 'metadata'} for m in scenario['flow']])
    require(graph(installed) == graph(original), 'Modules, settings or mappings changed')

def check_decision(name, table):
    rows = list(csv.DictReader(io.StringIO(table.decode('utf8'))))
    top = rows[0]
    if name == 'offerte':
        quotes = {r['supplier']:Decimal(r['netTotal']) for r in rows if r['record']=='offer'}
        ok = quotes['East'] - quotes['West'] == Decimal('1.48') == Decimal(top['potentialSavings'])
        ok = ok and quotes['West']==Decimal('20.52') and Decimal(next(r['surplus'] for r in rows if r['supplier']=='West'))==2
    elif name == 'sellers':
        offers = {r['offer']:r for r in rows}
        first = offers['O1']
        ok = [Decimal(first[k]) for k in ('before.price','after.price','before.shipping','after.shipping','before.total','after.total')]==[20,18,5,9,25,27]
        ok = ok and offers['O2']['after.featured']=='yes'
    elif name == 'press':
        lanes = {r['design']:int(r['lanes']) for r in rows if r['record']=='design'}
        ok = lanes=={'Lemon':3, 'Lime':1} and int(top['repeats'])*sum(lanes.values())==4000
        ok = ok and Decimal(top['totalCost'])==130 and Decimal(top['equalLanesCost'])==210
    elif name == 'fixtures':
        matches = {r['game']:r for r in rows}
        ok = matches['G1']['proposed.field']=='South' and matches['G1']['proposed.start'].endswith('T10:00:00Z')
        ok = ok and matches['G1']['delayMinutes']=='60' and matches['G2']['status']=='fixed'
        ok = ok and matches['G2']['original.start']==matches['G2']['proposed.start']
    elif name == 'slotting':
        seconds = int(top['beforeSeconds']) - int(top['afterSeconds']) - int(top['moveSeconds'])
        ok = seconds==4*3600+16*60 and int(top['moves'])==2 and Decimal(top['netLaborValue'])==128
        ok = ok and any(r['flagReason']=='verify_temporary_staging_and_labor' for r in rows)
    elif name == 'subrent':
        shares = {r['line']:r['assignedOwn'] for r in rows if r['record']=='booking'}
        ok = shares=={'Expo':'0','Panel':'1','Gala':'1'} and Decimal(top['subrentCost'])==90
        ok = ok and Decimal(top['firstComeCost'])-Decimal(top['subrentCost'])==50
    else:
        ok = [r['family'] for r in rows if r['record']=='lot']==['Light','Mid','Dark']
        ok = ok and top['originalFinishMinute']=='150' and top['finishMinute']=='110'
        ok = ok and int(top['savedMinutes'])==40 and Decimal(top['recoveredCapacityValue'])==80
    require(ok, 'Unexpected sample decision for '+name)

def test(original):
    for mode in ('result', 'filter', 'setting'):
        changed = copy.deepcopy(original)
        if mode == 'result':
            changed['flow'][0]['mapper']['json'] = '{}'
        if mode == 'filter':
            del changed['flow'][1]['filter']
        if mode == 'setting':
            changed['metadata']['scenario']['confidential'] = False
        try:
            compare(original, changed)
        except ValueError:
            continue
        raise ValueError('Mutation should have failed')

def check(full=False):
    files = {'README.md', 'verify.py'}
    for name in TOOLS:
        files.update(('demo/' + name + '.json', 'results/' + name + '.csv'))
    lines = (HERE / 'SHA256SUMS.txt').read_text('utf8').splitlines()
    require(len(lines) == len(files), 'Unexpected checksum count')
    for line in lines:
        expected, file = line.split('  ', 1)
        require(file in files, 'Unexpected file in manifest')
        files.remove(file)
        require(digest((HERE / file).read_bytes()) == expected, 'Changed file ' + file)
    for name in TOOLS:
        source = load(HERE / 'demo' / (name + '.json'))
        flow = source['flow']
        require([node['module'] for node in flow] == ['json:ParseJSON'] * 3 + ['util:SetVariable2'] * 2, 'Unexpected module')
        packet = json.loads(flow[0]['mapper']['json'])
        require(packet['product'] == name and packet['edition'] == 'SAVED_SAMPLE', 'Wrong example')
        require(all(packet[key] == 'OFF' for key in ('launch', 'spend', 'schedule')), 'Unexpected settings')
        receipt, report, table = [base64.b64decode(packet[key], validate=True) for key in ('receipt64', 'report64', 'csv64')]
        info = json.loads(receipt)
        result = json.loads(report)
        require(info['fixture'] is True and info['chargedEvents'] == 0, 'Unexpected receipt')
        require(digest(receipt) == flow[1]['filter']['conditions'][0][-1]['b'], 'Receipt mismatch')
        require(digest(report) == info['sha256'] == packet['digest'], 'Report mismatch')
        require(result['inputSha256'] == info['inputSha256'], 'Input mismatch')
        require(result['summary']['rows'] == info['rows'], 'Input count mismatch')
        require(digest(table) == flow[4]['filter']['conditions'][0][-1]['b'], 'Table digest mismatch')
        require((HERE / 'results' / (name + '.csv')).read_bytes() == table, 'Table mismatch')
        rows = list(csv.reader(io.StringIO(table.decode('utf8'))))
        require(len(rows) > 1 and all(len(row) == len(rows[0]) for row in rows), 'Invalid CSV')
        if full:
            check_decision(name, table)
            compare(source, source)
            test(source)
        print(name, 'OK', len(rows) - 1, 'result rows')
    if full:
        print(len(TOOLS), 'sample decisions verified and', len(TOOLS)*3, 'changes detected')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Check saved examples and compare an optional export')
    parser.add_argument('--test', action='store_true')
    parser.add_argument('--compare', nargs=2, metavar=('EXAMPLE', 'EXPORT'))
    args = parser.parse_args()
    try:
        check(args.test)
        if args.compare:
            name, path = args.compare
            require(name in TOOLS, 'Choose the exact example name')
            compare(load(HERE / 'demo' / (name+'.json')), load(Path(path)))
            print(name, 'matches all five modules and nine settings')
    except (ValueError, KeyError, TypeError, OSError, AttributeError, IndexError, RecursionError):
        raise SystemExit('STOP. Check the original files, selected example, settings and export.')
