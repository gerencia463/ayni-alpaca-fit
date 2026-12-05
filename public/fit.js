export const sizes=['XS','S','M','L','XL'];
export const products=[
 {id:'sierra',name:'Sierra',type:'Suéter de trenzas',color:'Marfil natural',price:245,composition:'Concepto · baby alpaca',image:0,base:92,step:8,length:60,sleeve:58,ease:{regular:10,relaxed:16},label:'El esencial'},
 {id:'puna',name:'Puna',type:'Suéter con media cremallera',color:'Cacao',price:285,composition:'Concepto · alpaca y lana',image:1,base:96,step:8,length:65,sleeve:60,ease:{regular:12,relaxed:18},label:'Textura acanalada'},
 {id:'inti',name:'Inti',type:'Cárdigan de punto',color:'Terracota',price:265,composition:'Concepto · baby alpaca',image:2,base:94,step:8,length:58,sleeve:57,ease:{regular:12,relaxed:18},label:'Para vestir en capas'},
 {id:'ausangate',name:'Ausangate',type:'Suéter de cuello alto',color:'Carbón',price:255,composition:'Concepto · baby alpaca',image:3,base:90,step:8,length:64,sleeve:60,ease:{regular:8,relaxed:14},label:'Líneas puras'}
];
export function chart(p){return sizes.map((size,i)=>({size,chest:p.base+p.step*i,length:p.length+i*2,sleeve:p.sleeve+i}));}
export function recommend(p,chest,preference='regular'){
 if(!Number.isFinite(chest)||chest<50||chest>180||!['regular','relaxed'].includes(preference))return {status:'invalid'};
 const rows=chart(p),target=chest+p.ease[preference];
 if(target<rows[0].chest-p.step/2||target>rows.at(-1).chest+p.step/2)return {status:'outside'};
 const sorted=rows.map(r=>({...r,distance:Math.abs(r.chest-target)})).sort((a,b)=>a.distance-b.distance||b.chest-a.chest);
 const best=sorted[0],close=Math.abs(sorted[1].distance-best.distance)<=2;
 return {status:'ok',...best,ease:Math.round((best.chest-chest)*10)/10,close,alternative:close?sorted[1].size:null};
}
