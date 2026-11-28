(()=>{
const Q=new URLSearchParams(location.search);
const AVK=["m","f","n"].includes(Q.get("av"))?Q.get("av"):"m";
const N0=Q.has("n")?Math.max(0,parseInt(Q.get("n"),10)||0):3;
const faD=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const MAX=99;
const countText=n=>n>MAX?"+"+faD(MAX):faD(n);
const bellLabel=n=>n>0?"اعلان‌ها، "+faD(n)+" خوانده‌نشده":"اعلان‌ها";
const HEAD={
  n:'<circle cx="128" cy="98" r="48"/><path d="M40 240c0-46 38-74 88-74s88 28 88 74"/>',
  m:'<path d="M86 96v24c0 28 18 44 42 44s42-16 42-44v-24"/><path d="M86 104c-12-32 0-64 36-68 10-12 42-12 50 6 14 8 10 34-4 54-30-2-50-12-60-26-6 12-12 22-22 34Z"/><path d="M116 164v12M140 164v12M110 178l18 20 18-20M128 198v42"/><path d="M38 240c0-42 30-64 70-64M218 240c0-42-30-64-70-64"/>',
  f:'<path d="M88 96v22c0 26 18 42 40 42s40-16 40-42v-22"/><path d="M62 150c12-4 16-18 14-36-4-48 18-78 52-78s56 30 52 78c-2 18 2 32 14 36M62 150h28M166 150h28"/><path d="M88 98c30 2 58-10 72-34"/><path d="M118 160v14M138 160v14M106 178l22 22 22-22"/><path d="M38 240c0-42 30-64 70-64M218 240c0-42-30-64-70-64"/>'
};
const avatarSvg=k=>'<svg class="avg" viewBox="0 0 256 256" aria-hidden="true">'+(HEAD[k]||HEAD.n)+'</svg>';
function Avatar({kind}){return React.createElement("span",{className:"avw",dangerouslySetInnerHTML:{__html:avatarSvg(kind||AVK)}})}
function Count({n}){const v=n==null?N0:n;if(!(v>0))return null;return React.createElement("span",{className:"bcnt num"+(v>MAX?" cap":v>9?" two":""),"aria-hidden":"true"},countText(v))}
window.RVC={AVK,N0,MAX,countText,bellLabel,avatarSvg,Avatar,Count,faD};
})();
