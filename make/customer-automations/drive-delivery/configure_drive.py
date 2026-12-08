"""Build a local Make installer for a private Google Drive delivery."""
import argparse
from pathlib import Path
from make_installer import build

PRODUCTS = ('supplier', 'migration', 'rss', 'pdf', 'html', 'json')

def install(actor, folder, output, file=None):
    if actor not in PRODUCTS:
        raise ValueError('Choose an available product')
    if folder == output:
        raise ValueError('Select separate private input and output folders')
    if (actor in ('supplier', 'migration', 'rss')) != bool(file):
        raise ValueError('Supplier, Migration and RSS each require one source file ID')
    profile = {'googleFolderId':folder, 'googleOutputFolderId':output}
    if file:
        profile['googleFileId'] = file
    return build(actor, 'google', 'google', profile)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('actor', choices=PRODUCTS)
    parser.add_argument('--input-folder', required=True)
    parser.add_argument('--output-folder', required=True)
    parser.add_argument('--file', help='Source file ID for Supplier, Migration or RSS')
    parser.add_argument('--save', required=True, type=Path)
    args = parser.parse_args()
    result = install(args.actor, args.input_folder, args.output_folder, args.file)
    with args.save.open('x', encoding='utf-8') as stream:
        stream.write(result)
