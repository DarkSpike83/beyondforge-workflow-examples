// Optional desktop and narrow-screen checks. Use an installed Playwright and Chromium.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const source=file=>path.join(__dirname,file);
const file=pathToFileURL(source('START.html')).href;
const fixture=n=>({name:'fixture.csv',mimeType:'text/csv',buffer:Buffer.from(n)});
const check=async (page)=>{
  assert(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth),'Horizontal overflow');
};
async function run(browser,width) {
  const context=await browser.newContext({viewport:{width,height:900},offline:true,serviceWorkers:'block',acceptDownloads:true});
  const page=await context.newPage(),errors=[],web=[];
  page.setDefaultTimeout(4500);
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',e=>{ if (e.type()==='error') errors.push(e.text()); });
  page.on('request',r=>{ if (!r.url().startsWith('file:') && !r.url().startsWith('blob:')) web.push(r.url()); });
  const click=id=>page.locator('#'+id).click();
  const text=id=>page.locator('#'+id).innerText();
  const upload=(id,f)=>page.locator('#'+id).setInputFiles(f);
  const download=async(id)=>{
    const event=page.waitForEvent('download'); await click(id); const d=await event;
    return fs.readFileSync(await d.path(),'utf8');
  };
  await page.goto(file);
  await check(page);
  await click('demo');
  assert.equal(await text('cost'),'$0.00185');
  assert.equal(await text('matched'),'2');
  assert(await page.locator('#download').isDisabled());
  await click('sampleResult');
  assert.match(await text('lines'),/SALE_PRICE/);
  await check(page);
  if(process.env.BF_SCREEN_DIR && [360,1366].includes(width)) {
    await page.screenshot({path:path.join(process.env.BF_SCREEN_DIR,'woo-'+width+'.png'),fullPage:true});
  }
  await click('reset');
  await upload('catalog',source('products.csv'));
  await page.locator('#batch').waitFor();
  assert.equal(await text('matched'),'0');
  assert(await page.locator('#download').isDisabled());
  assert.equal(await download('template'),'ID,link\r\n1401,\r\n1402,\r\n');
  await page.locator('#currency').fill('usd');
  await upload('pages',source('pages.csv'));
  await page.locator('#ready').waitFor();
  await click('rights');
  const json=await download('download');
  const o=JSON.parse(json);
  assert.equal(o.offers[0].id,'gla_1401');
  assert.equal(o.maxResults,2);
  assert.equal(o.authorizedFetch,false);
  assert.equal(o.offers[1].sale_price,'25.00 USD');
  await click('sameRun');
  await upload('dataset',source('audit.json'));
  await page.locator('#summary').waitFor();
  assert.match(await text('lines'),/SALE_PRICE/);
  await click('sameRun');
  await upload('dataset',fixture('[]'));
  await page.waitForFunction(()=>document.querySelector('#summary').textContent.includes('count differs'));
  assert.doesNotMatch(await text('lines'),/SALE_PRICE/);
  await page.locator('#currency').fill('EUR');
  assert(await page.locator('#download').isDisabled());
  assert(await page.locator('#summary').isHidden());
  await check(page);
  await upload('pages',fixture('ID,link\n1401,http://shop.example'));
  await page.locator('#notice').waitFor();
  assert(await page.locator('#ready').isHidden());
  const rows=Array.from({length:26},(_,i)=>(i+1)+',simple,X,<img onerror=alert(1)>,1,visible,30,,1,,plain,https://shop.example/p/'+i);
  await upload('catalog',fixture('ID,Type,SKU,Name,Published,Visibility in catalog,Regular price,Sale price,In stock?,Images,Description,Permalink\n'+rows.join('\n')));
  await page.waitForFunction(()=>document.querySelector('#total').textContent==='26');
  await page.locator('#currency').fill('USD');
  assert(await page.locator('#download').isDisabled());
  assert.equal(await page.locator('img').count(),0);
  await click('next');
  assert.equal(await page.locator('tbody tr').count(),6);
  await page.locator('#plan').selectOption('paid');
  assert(await page.locator('#ready').isVisible());
  assert(await page.locator('#download').isDisabled());
  await check(page);
  await upload('catalog',fixture('invalid'));
  await page.locator('#notice').waitFor();
  assert(await page.locator('#batch').isHidden());
  assert.equal(await page.locator('#plan').inputValue(),'free');
  assert.equal(await page.locator('#json').textContent(),'');
  await click('reset');
  assert.deepEqual(errors,[]);
  assert.deepEqual(web,[]);
  console.log(JSON.stringify({width,downloadBytes:Buffer.byteLength(json),unexpectedRequests:web.length,browserErrors:errors.length,overflow:false}));
  await context.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined,headless:true});
  try { for (const width of [1366,360,320,768,412]) await run(browser,width); }
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
