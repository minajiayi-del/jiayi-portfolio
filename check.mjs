import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const html = read('index.html');
new vm.Script(read('app.js'),{filename:'app.js'});
const context = {window:{}};vm.createContext(context);vm.runInContext(read('content.js'),context);
const data = context.window.PORTFOLIO;
assert.ok(data.projects.length>0 && data.education.length>0);
const ids = data.projects.map(p=>p.id);
assert.equal(new Set(ids).size,ids.length,'项目 ID 重复');
const files = new Set([...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(v=>!v.includes(':')).map(v=>v.split(/[?#]/)[0]));
files.add(data.about.photo);
for(const p of data.projects){
  assert.ok(data.groups.some(g=>g.id===p.group),`${p.id} 分组不存在`);
  assert.ok(p.workflow.length>=3,`${p.id} 工作流少于 3 步`);
  p.workflow.forEach(s=>{assert.ok(s.name&&s.text&&s.images.length,`${p.id} 工作流不完整`);s.images.forEach(v=>files.add(typeof v==="string"?v:v.src));});
  (p.links||[]).filter(l=>!/^https?:/.test(l.href)).forEach(l=>files.add(l.href));
}
for(const file of files) assert.ok(fs.existsSync(path.join(root,file)),`缺少文件：${file}`);
for(const anchor of [...html.matchAll(/href="#([^"]+)"/g)].map(m=>m[1])) assert.ok(html.includes(`id="${anchor}"`),`缺少锚点：${anchor}`);
assert.ok(read('styles.css').includes('prefers-reduced-motion'));
console.log(`检查通过：${data.projects.length} 个项目、${data.education.length} 段教育、${files.size} 个素材与链接。`);
