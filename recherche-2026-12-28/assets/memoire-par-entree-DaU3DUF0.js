function i(){const e=new Map;return{relire:r=>r?e.get(r):void 0,retenir(r,t){e.delete(r),e.set(r,t),e.size>40&&e.delete(e.keys().next().value)},oublier:()=>e.clear()}}export{i as m};
