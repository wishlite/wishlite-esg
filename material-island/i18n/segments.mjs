// 找出 index.html 裡所有中文片段（略過註解）。片段不跨越 < > " ' \，所以替換不會破壞標記或字串。
export const CJK = /[　-〿㐀-鿿＀-￯]/;
const SEG = /[^<>"'\\\n]+/g;
export function ranges(src){
  const out = [], regexes = [];
  const push = (a, b, kind) => out.push([a, b, kind]);
  function js(a, b){
    let i = a, prev = "";
    while(i < b){
      const c = src[i], d = src[i+1];
      if(c === "/" && d === "/"){ while(i < b && src[i] !== "\n") i++; continue; }
      if(c === "/" && d === "*"){ i = src.indexOf("*/", i+2) + 2; continue; }
      if(c === '"' || c === "'"){ let j = i+1; while(j < b && src[j] !== c){ if(src[j] === "\\") j++; j++; } push(i+1, j, "js"); i = j+1; prev = "a"; continue; }
      if(c === "/" && (prev === "" || /[(,=:[!&|?{};+\-*%<>~^]/.test(prev) || /\b(return|typeof|case)\s*$/.test(src.slice(i-12, i)))){
        let j = i+1, cls = false; while(j < b && (cls || src[j] !== "/")){ if(src[j] === "\\") j++; else if(src[j] === "[") cls = true; else if(src[j] === "]") cls = false; j++; }
        if(CJK.test(src.slice(i, j))) regexes.push(src.slice(i, j+1)); i = j+1; prev = "a"; continue; }
      if(!/\s/.test(c)) prev = c;
      i++;
    }
  }
  const re = /<!--[\s\S]*?-->|<style[^>]*>([\s\S]*?)<\/style>|<script([^>]*)>([\s\S]*?)<\/script>/g;
  let last = 0, m;
  while((m = re.exec(src))){
    push(last, m.index, "html"); last = re.lastIndex;
    if(m[3] !== undefined){ const s = m.index + m[0].indexOf(">") + 1; if(!/importmap/.test(m[2])) js(s, s + m[3].length); }
    else if(m[1] !== undefined){ const s = m.index + m[0].indexOf(">") + 1; const css = m[1].replace(/\/\*[\s\S]*?\*\//g, x => " ".repeat(x.length)); for(const q of css.matchAll(/"([^"\n]*)"|'([^'\n]*)'/g)) push(s + q.index + 1, s + q.index + q[0].length - 1, "css"); }
  }
  push(last, src.length, "html");
  const segs = [];
  for(const [a, b, kind] of out) for(const s of src.slice(a, b).matchAll(SEG)) if(CJK.test(s[0])) segs.push({ at: a + s.index, text: s[0], kind });
  return { segs, regexes };
}
