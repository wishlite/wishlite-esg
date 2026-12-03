// 用本機無頭 Chrome 當畫布：產生英文版插圖與影片字卡用。
import {spawn} from 'node:child_process'; import os from 'node:os'; import fs from 'node:fs'; import path from 'node:path';
const sleep = t => new Promise(r => setTimeout(r, t));
export async function withChrome(fn, port = 9391){
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mi-en-'));
  const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${tmp}`, '--mute-audio', 'about:blank'], {stdio:'ignore'});
  try{
    let tg; for(let i = 0; i < 60; i++){ try{ tg = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); if(tg) break; }catch{} await sleep(500); }
    const ws = new WebSocket(tg.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0; const wait = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if(m.id) wait.get(m.id)?.(m); };
    const cmd = (method, params = {}) => new Promise((r, j) => { const i = ++id; wait.set(i, m => m.error ? j(new Error(m.error.message)) : r(m.result)); ws.send(JSON.stringify({id:i, method, params})); });
    const js = async x => { const r = await cmd('Runtime.evaluate', {expression:x, awaitPromise:true, returnByValue:true}); if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    const save = (dataUrl, file) => fs.writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
    return await fn({cmd, js, save});
  } finally { ch.kill(); }
}
