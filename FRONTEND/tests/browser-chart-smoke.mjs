/**
 * Real Chromium paint/interaction smoke using Node's built-in CDP WebSocket.
 * No additional dependencies or remote browser/CDN are required.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const preview = 'http://127.0.0.1:4175/';
const port = 9227;
const profile = mkdtempSync(join(tmpdir(), 'axiom-chart-browser-'));
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--disable-gpu', '--no-first-run', '--disable-extensions',
  '--remote-debugging-address=127.0.0.1',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });
let ws;
try {
  async function retry(label, fn) {
    let last;
    for (let i = 0; i < 50; i++) {
      try {
        const value = await fn();
        if (value) return value;
      } catch (error) {
        last = error;
      }
      await sleep(400);
    }
    throw new Error(`Timed out: ${label}; ${String(last || '')}`);
  }
  await retry('Vite preview', async () => (await fetch(preview)).ok);
  const target = await retry('Chrome debugging tab', async () =>
    (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((tab) => tab.type === 'page')
  );
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let nextId = 0;
  const requests = new Map();
  const exceptions = [];
  ws.addEventListener('message', (evt) => {
    const response = JSON.parse(String(evt.data));
    if (response.method === 'Runtime.exceptionThrown') exceptions.push(response.params?.exceptionDetails?.text);
    const p = requests.get(response.id);
    if (!p) return;
    requests.delete(response.id);
    if (response.error) p.reject(new Error(JSON.stringify(response.error)));
    else p.resolve(response.result);
  });
  async function cdp(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      requests.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evalOnPage(expression) {
    const result = await cdp('Runtime.evaluate', { expression, returnByValue: true });
    if (result.exceptionDetails) throw new Error('Browser evaluation: ' + result.exceptionDetails.text);
    return result.result.value;
  }
  await cdp('Runtime.enable');
  await cdp('Page.enable');
  await cdp('Page.navigate', { url: preview });
  const all = await retry('all-repo bars', async () => {
    const value = await evalOnPage(`({
      h1: document.querySelectorAll('h1').length,
      meters: document.querySelectorAll('[role="meter"]').length,
      positiveBars: [...document.querySelectorAll('[role="meter"]')].filter(b => b.getBoundingClientRect().width > 0).length,
      bodyWidth: document.body.getBoundingClientRect().width
    })`);
    return value?.meters === 10 ? value : null;
  });
  if (all.h1 !== 1 || all.positiveBars < 6 || all.bodyWidth <= 0)
    throw new Error('All-repository bars did not paint: ' + JSON.stringify(all));
  const tabs = await evalOnPage(`(() => {
    const tabs=[...document.querySelectorAll('[role="tab"]')];
    const correct=tabs.length===3 && tabs.every(t=>document.getElementById(t.getAttribute('aria-controls'))?.getAttribute('aria-labelledby')===t.id);
    return {correct, selected:tabs.filter(t=>t.tabIndex===0).length, language:document.documentElement.lang};
  })()`);
  if (!tabs.correct || tabs.selected!==1 || tabs.language!=='en') throw new Error('Tab panel linkage or language failed');
  await evalOnPage(`document.querySelector('[role="tab"][aria-selected="true"]').focus()`);
  await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await retry('keyboard selects method panel',async()=>await evalOnPage(`document.activeElement?.textContent?.includes('Method') && document.activeElement?.getAttribute('aria-selected')==='true' && !document.getElementById(document.activeElement.getAttribute('aria-controls')).hidden`));
  await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'End',code:'End',windowsVirtualKeyCode:35});
  await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'End',code:'End',windowsVirtualKeyCode:35});
  await retry('annual tab and separate totals',async()=>await evalOnPage(`(() => {
    const panel = document.querySelector('[role="tabpanel"]:not([hidden])');
    return document.activeElement?.textContent?.includes('annual monitoring') && panel?.textContent.includes('130,200') && panel?.textContent.includes('71,700') && !panel?.textContent.includes('50,750') && document.querySelector('h1').textContent.includes('annual monitoring');
  })()`));
  // The annual explorer is a reading control over the existing normalized values.
  await evalOnPage(`document.querySelector('[data-annual-metric="2"]').click()`);
  await retry('annual repository-view metric selection',async()=>await evalOnPage(`document.querySelector('[data-annual-metric="2"]').getAttribute('aria-pressed')==='true'`));
  await evalOnPage(`document.querySelectorAll('[data-annual-window]')[1].click()`);
  await retry('annual selected window links exact table row and value',async()=>await evalOnPage(`(() => {
    const panel=document.querySelector('[role="tabpanel"]:not([hidden])');
    const row=panel.querySelector('tr[aria-current="true"]');
    const selected=panel.querySelector('[data-annual-window][aria-pressed="true"]');
    return panel.querySelectorAll('[data-annual-window]').length===7 &&
      row?.querySelector('th')?.textContent===selected?.getAttribute('data-annual-window') &&
      row?.querySelectorAll('td')[2]?.textContent==='60' &&
      panel.querySelector('[aria-live="polite"]')?.textContent.includes('60') &&
      selected.querySelector('span[aria-hidden="true"] span').getBoundingClientRect().width>0;
  })()`));
  await evalOnPage(`document.querySelector('[role="tab"][aria-selected="true"]').focus()`);
  await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Home',code:'Home',windowsVirtualKeyCode:36});
  await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'Home',code:'Home',windowsVirtualKeyCode:36});
  await retry('Home selects traffic panel',async()=>await evalOnPage(`document.activeElement?.getAttribute('aria-selected')==='true' && document.activeElement?.textContent?.includes('traffic')`));
  await evalOnPage(`document.querySelector('.language-toggle').click()`);
  await retry('Chinese document language',async()=>await evalOnPage(`document.documentElement.lang==='zh-CN'`));
  await evalOnPage(`document.querySelector('.language-toggle').click()`);
  await retry('English document language',async()=>await evalOnPage(`document.documentElement.lang==='en'`));
  const clicked = await evalOnPage(`(() => {
    const node = [...document.querySelectorAll('button[aria-pressed]')].find(b => b.textContent.includes('Zero Entropy Lab'));
    if (!node) return false;
    node.click();
    return true;
  })()`);
  if (!clicked) throw new Error('Repository filter was not clickable');
  const single = await retry('interval and C/V SVG after repository click', async () => {
    const value = await evalOnPage(`({
      count: document.querySelectorAll('svg[role="img"]').length,
      geometry: [...document.querySelectorAll('svg[role="img"]')].map(s => ({
        width: s.getBoundingClientRect().width,
        height: s.getBoundingClientRect().height,
        paths: s.querySelectorAll('polyline').length,
      }))
    })`);
    return value?.count === 2 ? value : null;
  });
  if (single.geometry.some(g => g.width <= 0 || g.height <= 0))
    throw new Error('Single repository SVG has zero size: ' + JSON.stringify(single));
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: 390, height: 844, deviceScaleFactor: 1, mobile: true,
  });
  const mobile = await evalOnPage(`[...document.querySelectorAll('svg[role="img"]')].map(s => ({
    width:s.getBoundingClientRect().width,height:s.getBoundingClientRect().height
  }))`);
  if (mobile.length !== 2 || mobile.some(g => g.width <= 0 || g.height <= 0))
    throw new Error('Mobile SVG has zero size: ' + JSON.stringify(mobile));
  await evalOnPage(`document.querySelector('[role="tab"][aria-controls$="-panel-annual"]').click()`);
  const annualMobile = await retry('annual mobile table containment', async()=>await evalOnPage(`(() => {
    const panel = document.querySelector('[role="tabpanel"]:not([hidden])');
    if (!panel?.textContent.includes('130,200')) return null;
    const tables = [...panel.querySelectorAll('table')];
    return {tables:tables.length, bounded:tables.every(t=>t.parentElement.clientWidth<=390 && t.parentElement.scrollWidth>=t.parentElement.clientWidth), width:document.documentElement.scrollWidth};
  })()`));
  if (annualMobile.tables!==2 || !annualMobile.bounded || annualMobile.width>391) throw new Error('Annual mobile overflow: '+JSON.stringify(annualMobile));
  await evalOnPage(`document.querySelector('.language-toggle').click()`);
  await retry('annual Chinese rendering',async()=>await evalOnPage(`document.documentElement.lang==='zh-CN' && document.querySelector('h1').textContent.includes('年度监测') && !document.querySelector('[role="tabpanel"]:not([hidden])').textContent.includes('。')`));
  if (exceptions.length) throw new Error('Browser JS exceptions: ' + JSON.stringify(exceptions));
  console.log(JSON.stringify({
    outcome: 'BROWSER_CHART_RENDER_PASS',
    defaultComparison: all,
    singleRepository: single,
    mobile390px: mobile,
    annualMobile,
    runtimeExceptions: exceptions.length,
  }, null, 2));
} finally {
  if (ws && ws.readyState === WebSocket.OPEN) ws.close();
  if (chrome.exitCode === null && chrome.signalCode === null) {
    const exited = new Promise((resolve) => chrome.once('exit', resolve));
    chrome.kill('SIGTERM');
    await Promise.race([exited, sleep(2000)]);
    if (chrome.exitCode === null && chrome.signalCode === null) {
      chrome.kill('SIGKILL');
      await Promise.race([exited, sleep(2000)]);
      if (chrome.exitCode === null && chrome.signalCode === null) throw new Error('Chrome did not exit after SIGKILL');
    }
  }
  // Chrome's child processes can release profile files slightly after the parent exits.
  for (let attempt = 0; ; attempt++) {
    try {
      rmSync(profile, { recursive: true, force: true });
      break;
    } catch (error) {
      if (!['ENOTEMPTY', 'EBUSY'].includes(error.code) || attempt >= 10) throw error;
      await sleep(100);
    }
  }
}
