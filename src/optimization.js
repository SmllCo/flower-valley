export function percentile(values,p){if(!values.length)return 0;const sorted=[...values].sort((a,b)=>a-b);return sorted[Math.min(sorted.length-1,Math.max(0,Math.ceil(p*sorted.length)-1))];}
export function initialQuality({mobile=false,cores=8,memory=8}={}){return mobile||cores<=4||memory<=4?1:0;}
export function qualityBudget(level){return [{grass:1,lod:13.5,scale:1},{grass:.85,lod:11,scale:1},{grass:.70,lod:9,scale:.92},{grass:.55,lod:8,scale:.84},{grass:.42,lod:8,scale:.76}][Math.max(0,Math.min(4,level))];}
export function adaptQuality(level,fps){return fps<29?Math.min(4,level+1):fps>48?Math.max(0,level-1):level;}
export const gustAt=t=>.88+.16*Math.sin(t*.31)+.09*Math.sin(t*.91+.8);
export function frameSummary(values){return {samples:values.length,fps:values.length?1000/(values.reduce((a,b)=>a+b,0)/values.length):0,p95:percentile(values,.95),p99:percentile(values,.99)};}
