let lang="en",sel=new Set(),boro="All";
const $=id=>document.getElementById(id);
const norm=s=>s.toLowerCase();
const nav=(navigator.language||"en").slice(0,2);
if(L[nav])lang=nav;
$("lang").innerHTML=Object.keys(L).map(k=>`<option value="${k}">${L[k].name}</option>`).join("");
$("lang").value=lang;
$("lang").onchange=e=>{lang=e.target.value;render()};
$("q").oninput=renderList;

function chipRow(el,items,isSel,on){
  el.innerHTML="";
  items.forEach(([k,label])=>{
    const b=document.createElement("button");b.className="chip";b.textContent=label;
    b.setAttribute("aria-pressed",isSel(k));b.onclick=()=>{on(k);renderList();chips()};el.appendChild(b);
  });
}
function chips(){
  const t=L[lang];
  chipRow($("needs"),Object.keys(TAGS).map(k=>[k,t.tags[k]]),k=>sel.has(k),k=>sel.has(k)?sel.delete(k):sel.add(k));
  chipRow($("boros"),["All","Manhattan","Brooklyn","Bronx"].map(b=>[b,b==="All"?t.all:b]),k=>boro===k,k=>boro=k);
}
function render(){
  const t=L[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=t.rtl?"rtl":"ltr";
  $("t-title").textContent=t.title;$("t-sub").textContent=t.sub;$("t-disc").textContent=t.dt;
  $("q").placeholder=t.ph;$("t-need").textContent=t.need;$("t-boro").textContent=t.boro;
  $("nav-home").textContent=t.home;$("nav-about").textContent=t.about;
  $("hot").innerHTML=t.hot;$("note").textContent=t.note;
  chips();renderList();
}
function renderList(){
  const t=L[lang],q=norm($("q").value.trim());
  const words=q.split(/\s+/).filter(Boolean);
  const matchTags=new Set();
  if(words.length){
    for(const k in TAGS){
      const hay=norm(TAGS[k]+" "+t.tags[k]);
      if(words.some(w=>w.length>1&&hay.includes(w)))matchTags.add(k);
    }
  }
  const out=C.filter(c=>{
    if(boro!=="All"&&c.b!==boro)return false;
    if(sel.size&&![...sel].some(s=>c.t.includes(s)))return false;
    if(words.length){
      const nameHit=words.some(w=>norm(c.n).includes(w));
      if(!nameHit&&![...matchTags].some(s=>c.t.includes(s)))return false;
    }
    return true;
  });
  $("count").textContent=out.length?t.res(out.length):t.none;
  $("list").innerHTML=out.map(c=>{
    const map=c.a?"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(c.a):"";
    return `<div class="box clinic"><h3>${c.n}</h3>
    <p class="addr">${c.a?"📍 "+c.a:"🔒 "+t.conf}</p>
    <div class="tags">${c.t.map(x=>`<span class="tag">${t.tags[x]}</span>`).join("")}</div>
    <div class="btns">${map?`<a class="btn p" href="${map}" target="_blank" rel="noopener">${t.dir}</a>`:""}
    <a class="btn" href="${c.w}" target="_blank" rel="noopener">${t.web}</a></div></div>`;
  }).join("");
}
render();
