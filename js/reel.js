const N=TRAMOS.map(t=>t[1]),TOT=N.reduce((a,b)=>a+b,0),BT=N.map((_,i)=>4+i*.35),HL=8.4,FL=6.5;
document.getElementById("ch").innerHTML=TRAMOS.map((d,i)=>`<div class="bw"${i==5?` data-h="${HL}"`:""}><div class="ba"><div class="bar" data-t="${BT[i]}" style="--h:${d[1]/Math.max(...N)*100}%"><b class="v" id="v${i}">${d[1]}</b></div></div><span class="lb">${d[0]}</span></div>`).join("");
const C=[[0,3.5,"Te apuesto a que puedo predecir cuándo cae el próximo gol."],[3.5,6.5,"Es ciencia de datos. Empezamos con 308 goles, minuto a minuto."],[6.5,13,"El modelo cuenta el pasado: uno de cada cuatro cae del minuto 76 al 90. Su predicción: ahí caerá el próximo gol."],[13,18.5,"Eso fue fácil. ¿Y predecir al campeón? Probamos un modelo clásico: el sistema ELO, de Arpad Elo."],[18.5,26,"¿Cómo le fue? Conoce el modelo en la web. Link en mi perfil. Sígueme para el podcast. Datos: mominullptr. Modelo: Arpad Elo."]];
const T=25,$=id=>document.getElementById(id),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),S=[...document.querySelectorAll(".sc")],I=[...document.querySelectorAll("[data-t]")],H=[...document.querySelectorAll("[data-h]")],DT=[...document.querySelectorAll("#dots i")],WP=[3.5,13,18.5];
let el=0,run=true,last=performance.now(),ci=-1,ws=[],vs=[],tx="";
const set=(e,k,v)=>{if(e["_"+k]!==v){e["_"+k]=v;e[k]=v}};
function render(){let k=-1;S.forEach((s,i)=>{const on=el>=+s.dataset.a&&el<+s.dataset.b;s.classList.toggle("on",on);if(on)k=i});DT.forEach((d,i)=>d.classList.toggle("a",i==k));
I.forEach(e=>e.classList.toggle("in",el>=+e.dataset.t));H.forEach(e=>e.classList.toggle("hl",el>=+e.dataset.h));
$("ch").classList.toggle("dim",el>=HL);$("ch").classList.toggle("zm",el>=HL&&el<13);
N.forEach((n,i)=>set($("v"+i),"textContent",el<FL?n:Math.round(n/TOT*100)+" %"));
set($("tg"),"textContent",el<FL?"PASO 1 · LOS DATOS":"PASO 2 · EL MODELO");set($("ttl"),"textContent",el<FL?"308 goles, minuto a minuto":"Probabilidad del próximo gol");
set($("clk"),"textContent",String(Math.round(90*(1-Math.pow(1-cl((el-.8)/2.5),3)))).padStart(2,"0"));const n=N.reduce((s,v,i)=>s+(el>=BT[i]?v:0),0),h=el<FL?`<b>${n}</b><span>goles contados</span>`:el<HL?`<b>${TOT}</b><span>goles → %</span>`:`<b>${Math.round(N[5]/TOT*100)} %</b><span>en el 76–90</span>`;
if(h!==tx){tx=h;$("tot").innerHTML=h}
let wx=-120;WP.forEach(w=>{const r=(el-w)/.4;if(r>=0&&r<=1)wx=-120+240*r});$("wp").style.transform=`translateX(${wx}%) skewX(-18deg)`;
let c=C.findIndex(x=>el>=x[0]&&el<x[1]);if(c!==ci){ci=c;$("cap").innerHTML=c<0?"":C[c][2].split(" ").map(w=>`<span>${w}</span>`).join(" ");ws=[...$("cap").children];$("cap").style.fontSize=c>=0&&C[c][2].length>105?".68em":""}
if(c>=0){const x=C[c],j=Math.floor(cl((el-x[0])/(x[1]-x[0]-.4))*ws.length);ws.forEach((s,i)=>{s.className=i<j?"p":i==j?"c":""})}
$("pg").style.width=(el/T*100)+"%";$("pp").textContent=el>=T?"▶ Ver otra vez":run?"⏸ Pausar":"▶ Seguir"}
function frame(t){const dt=(t-last)/1000;last=t;if(run)el=Math.min(T,el+dt);render();requestAnimationFrame(frame)}
$("pp").onclick=()=>{if(el>=T){el=0;run=true}else run=!run};$("rs").onclick=()=>{el=0;run=true};
window.seek=t=>{el=t;run=false;render()};
requestAnimationFrame(frame);
