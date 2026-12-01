const T=D.map(r=>({n:r[0],f:r[10],elo:r[1],rk:r[2],v:r[3],lv:r[4],pts:r[5],gf:r[6],ga:r[7],xf:r[8],xa:r[9]}));
const LV=["","Grupos","Dieciseisavos","Octavos","Cuartos","Semifinal","Finalista","Campeón"];
let mode="elo",sel=T.findIndex(t=>t.n==="España");
const $=id=>document.getElementById(id);
const X=t=>mode==="elo"?t.elo:Math.log10(t.v);
function fit(){const x=T.map(X),y=T.map(t=>t.lv),n=T.length,mx=x.reduce((a,b)=>a+b)/n,my=y.reduce((a,b)=>a+b)/n;
let sxy=0,sxx=0;x.forEach((v,i)=>{sxy+=(v-mx)*(y[i]-my);sxx+=(v-mx)**2});const b=sxy/sxx;return{b,a:my-b*mx}}
function draw(){
const W=360,H=380,l=64,r=14,tp=12,bt=34,f=fit(),xs=T.map(X),mn=Math.min(...xs),mx=Math.max(...xs);
const px=v=>l+(v-mn)/(mx-mn)*(W-l-r-8)+4,py=v=>H-bt-(v-.5)/7*(H-bt-tp);
let s="";
for(let i=1;i<=7;i++){s+=`<rect x="0" y="${py(i+.5)}" width="${W}" height="${py(i-.5)-py(i+.5)}" fill="${i%2?"var(--pitch)":"var(--pitch2)"}"/><text x="6" y="${py(i)+4}" fill="#fff" font-size="11">${LV[i]}</text>`}
s+=`<rect x="1" y="1" width="${W-2}" height="${H-bt-1}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`;
s+=`<line x1="${px(mn)}" y1="${py(f.a+f.b*mn)}" x2="${px(mx)}" y2="${py(f.a+f.b*mx)}" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`;
const ord=T.map((t,i)=>i).sort((i,j)=>X(T[i])-X(T[j]));const cnt={};
ord.forEach(i=>{const t=T[i],k=t.lv,c=cnt[k]=(cnt[k]||0)+1,jy=((c%5)-2)*4.5,on=i===sel;
s+=`<circle class="dot" tabindex="0" role="button" aria-label="${t.n}" data-i="${i}" cx="${px(X(t))}" cy="${py(k)+jy}" r="${on?8:5.5}" fill="${on?"var(--yc)":"#fff"}" stroke="${on?"#fff":"#0b3a24"}" stroke-width="${on?2.5:1}"/>`});
const tk=mode==="elo"?[1600,1800,2000]:[100,300,1000,2000];
tk.forEach(v=>{const xv=mode==="elo"?v:Math.log10(v);if(xv>=mn&&xv<=mx)s+=`<text x="${px(xv)}" y="${H-16}" fill="currentColor" font-size="11" text-anchor="middle">${mode==="elo"?v:v+" M€"}</text>`});
s+=`<text x="${(W+l)/2}" y="${H-2}" fill="currentColor" font-size="11" text-anchor="middle" opacity=".8">${mode==="elo"?"Puntuación ELO antes del torneo":"Valor de la plantilla (escala logarítmica)"}</text>`;
$("sc").innerHTML=s;
$("sc").querySelectorAll(".dot").forEach(d=>{const go=()=>{sel=+d.dataset.i;draw();info()};d.onclick=go;d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}});
}
function info(){const t=T[sel],ex=(t.gf-t.xf).toFixed(1);
$("info").innerHTML=`<b>${t.f} ${t.n}</b> · ${LV[t.lv]}<div class="row"><span>Ranking FIFA previo: n.º ${t.rk}</span><span>ELO ${t.elo}</span><span>Plantilla ${t.v} M€</span><span>Puntos en grupos: ${t.pts}</span></div>`}
function sur(){const rk=fn=>{const o=T.map((t,i)=>i).sort(fn),r=[];o.forEach((i,k)=>r[i]=k+1);return r},er=rk((a,b)=>X(T[b])-X(T[a])),or=rk((a,b)=>T[b].lv-T[a].lv||(T[b].gf-T[b].ga)-(T[a].gf-T[a].ga)||T[b].gf-T[a].gf),res=T.map((t,i)=>({i,r:er[i]-or[i]})).sort((a,b)=>b.r-a.r);
const mk=(arr,id)=>{$(id).innerHTML=arr.map(o=>`<button data-i="${o.i}">${T[o.i].f} ${T[o.i].n}<br><span class="mu">favorito n.º ${er[o.i]} · terminó n.º ${or[o.i]} (${LV[T[o.i].lv]})</span></button>`).join("");$(id).querySelectorAll("button").forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw();info();$("sc").scrollIntoView({behavior:"smooth",block:"center"})})};
mk(res.slice(0,4),"up");mk(res.slice(-4).reverse(),"dn")}
function rho(a,b){const rk=v=>{const s=[...v].map((x,i)=>[x,i]).sort((p,q)=>p[0]-q[0]),r=[];let i=0;while(i<s.length){let j=i;while(j+1<s.length&&s[j+1][0]===s[i][0])j++;for(let k=i;k<=j;k++)r[s[k][1]]=(i+j)/2;i=j+1}return r},ra=rk(a),rb=rk(b),n=a.length,m=(n-1)/2;let c=0,sa=0,sb=0;for(let i=0;i<n;i++){c+=(ra[i]-m)*(rb[i]-m);sa+=(ra[i]-m)**2;sb+=(rb[i]-m)**2}return c/Math.sqrt(sa*sb)}
function lead(){const r=rho(T.map(X),T.map(t=>t.lv));$("lead").textContent=`Cada punto es una selección y su altura es hasta dónde llegó. La relación existe (correlación de rangos ${r.toFixed(2).replace(".",",")} de 1), pero deja mucho margen: ${r<.8?"el favoritismo explica una parte del resultado, no todo":"el favoritismo pesó mucho"}.`}
const rows=[["Puntos en grupos","pts",0],["ELO","elo",0],["Puesto en el ranking FIFA previo","rk",1],["Plantilla (M€)","v",0]];
function cmp(){const A=T[$("a").value],B=T[$("b").value];
$("cmp").innerHTML=`<p class="mu" style="text-align:center">${A.n} (${LV[A.lv]}) frente a ${B.n} (${LV[B.lv]})</p>`+rows.map(([lb,k])=>{const m=Math.max(A[k],B[k])||1;return`<div class="m"><div class="lab">${lb}</div><div class="bars"><div><div class="bar" style="width:${Math.max(18,A[k]/m*100)}%">${A[k]}</div></div><div><div class="bar r" style="width:${Math.max(18,B[k]/m*100)}%">${B[k]}</div></div></div></div>`}).join("")}
const opts=T.map((t,i)=>[t.n,i]).sort((p,q)=>p[0].localeCompare(q[0],"es")).map(([n,i])=>`<option value="${i}">${T[i].f} ${n}</option>`).join("");
$("a").innerHTML=opts;$("b").innerHTML=opts;$("a").value=T.findIndex(t=>t.n==="España");$("b").value=T.findIndex(t=>t.n==="Argentina");
$("a").onchange=$("b").onchange=cmp;
function setMode(m){mode=m;$("bE").setAttribute("aria-pressed",m==="elo");$("bV").setAttribute("aria-pressed",m==="v");draw();sur();lead()}
$("bE").onclick=()=>setMode("elo");$("bV").onclick=()=>setMode("v");
draw();info();sur();lead();cmp();
$("cal").innerHTML=K.map((k,i)=>`<div class="cb"><div class="lab">Favoritos con ${50+i*10}${i<3?"–"+(60+i*10):"+"} % de probabilidad (${k[0]} partidos)</div><div class="row2"><span>Modelo</span><div class="track"><div class="fill" style="width:${k[2]}%;background:var(--pitch)">${k[2]} %</div></div></div><div class="row2"><span>Real</span><div class="track"><div class="fill" style="width:${k[1]}%;background:#9a6b00">${k[1]} % (±${k[3]})</div></div></div></div>`).join("")+'<p class="mu">Real = puntos por partido con el empate como medio punto, que es como el ELO define su porcentaje. Entre paréntesis, el margen de error: con tan pocos partidos, diferencias pequeñas pueden ser azar. El modelo no estuvo sobreconfiado; en conjunto se quedó algo corto.</p>';
M.forEach(x=>{if(x[7]=="d"&&x[5].includes("pen."))x[7]="p"});function cars(k){const L=M.filter(x=>!k||x[7]==["","u","p","d"][k]);$("mt").textContent=`${L.length} partidos. Se muestran los 10 en que el ELO tenía más confianza.`;
$("car").innerHTML=L.slice(0,10).map(u=>`<div class="card"><div class="top"><span>${u[3]}</span><i>${u[5]}</i><span>${u[4]}</span></div><div class="bd"><b>El ELO esperaba ${u[6]} % para ${u[1]}</b><br>${{u:"Perdió ante",p:"Perdió en los penales ante",d:"Empató con"}[u[7]]} ${u[2]}<br><span class="mu">${u[0]==1?"Fase de grupos":"Eliminatoria"}</span></div></div>`).join("");$("car").scrollLeft=0}
document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-k]").forEach(x=>x.setAttribute("aria-pressed",x===b));cars(+b.dataset.k)});cars(0);
$("nx").onclick=()=>$("car").scrollBy({left:280,behavior:"smooth"});$("pv").onclick=()=>$("car").scrollBy({left:-280,behavior:"smooth"});
$("pa").innerHTML=opts;$("pb").innerHTML=opts;$("pa").value=T.findIndex(t=>t.n==="Brasil");$("pb").value=T.findIndex(t=>t.n==="Noruega");
function fcast(){const A=T[$("pa").value],B=T[$("pb").value],p=Math.round(100/(1+10**((B.elo-A.elo)/400)));
$("pbar").innerHTML=`<div style="width:${p}%;background:var(--pitch)">${A.f} ${p} %</div><div style="width:${100-p}%;background:#9a6b00;justify-content:flex-end">${100-p} % ${B.f}</div>`;
const w=p>=50?A:B;$("ptx").textContent=A===B?"Elige dos equipos distintos.":`El ELO da ventaja a ${w.n}. Una ventaja no es una garantía: en este Mundial el favorito perdió en ${M.filter(x=>x[7]=="u").length} de 104 partidos, empató en ${M.filter(x=>x[7]=="d").length} y cayó en penales en ${M.filter(x=>x[7]=="p").length}.`}
$("pa").onchange=$("pb").onchange=fcast;fcast();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("in");io.unobserve(el);
el.querySelectorAll(".b").forEach(b=>b.style.width=b.dataset.w+"%");const n=el.querySelector&&el.querySelector(".n");
if(n){const t=+n.dataset.t,d=+(n.dataset.d||0),t0=performance.now();(function s(now){const k=Math.min(1,(now-t0)/1200);n.textContent=(t*k).toFixed(d)+(n.dataset.s||"");if(k<1)requestAnimationFrame(s)})(t0)}}),{threshold:.25});
document.querySelectorAll("h2,.final,.info,.fc,.sc2,.stat,.sur,.cmp,#sc").forEach(e=>{e.classList.add("rv");io.observe(e)});
