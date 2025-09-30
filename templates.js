
import fs from 'fs'; import path from 'path';
export function loadTemplate(name){ const p = path.join(process.cwd(), 'templates', `${name}.json`); return JSON.parse(fs.readFileSync(p,'utf8')); }
export function fillPlaceholders(obj, map){
  if (obj == null) return obj;
  if (typeof obj === 'string'){ let s=obj; for (const[k,v] of Object.entries(map)){ s=s.split(`{{${k}}}`).join(String(v??'')); } return s; }
  if (Array.isArray(obj)) return obj.map(x=>fillPlaceholders(x,map));
  if (typeof obj === 'object'){ const out={}; for (const[k,v] of Object.entries(obj)) out[k]=fillPlaceholders(v,map); return out; }
  return obj;
}
