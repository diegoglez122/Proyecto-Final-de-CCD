const D=TRAMOS,BT=D.map((d,i)=>4.6+i*.6);
document.getElementById("ch").innerHTML=D.map((d,i)=>`<div class="bw"${i==5?' data-h="9.4"':''}><div class="ba"><div class="bar" data-t="${BT[i]}" style="--h:${d[1]/78*100}%"><b class="v">${d[1]}</b></div></div><span class="lb">${d[0]}</span></div>`).join("");
const C=[[0,4,"¿En qué minuto de un partido se marcan más goles? Elige A, B o C."],[4,9.4,"Miramos el minuto de cada uno de los 308 goles del Mundial 2026."],[9.4,13.4,"El tramo más goleador: del minuto 76 al 90, tiempo añadido incluido."],[13.4,15,"Uno de cada cuatro goles."],[15,18,"Si dijiste C, acertaste."],[18,22.5,"¿Y un modelo puede predecir al campeón? Lo probamos… y a veces falló."],[22.5,29,"La respuesta está en la web. Link en mi perfil. Sígueme para el podcast."]];
const T=28,$=id=>document.getElementById(id),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),S=[...document.querySelectorAll(".sc")],I=[...document.querySelectorAll("[data-t]")],H=[...document.querySelectorAll("[data-h]")],DT=[...document.querySelectorAll("#dots i")],WP=[4,15,18,22.5];
let el=0,run=true,last=performance.now(),ci=-1,ws=[];
function render(){let k=-1;S.forEach((s,i)=>{const on=el>=+s.dataset.a&&el<+s.dataset.b;s.classList.toggle("on",on);if(on)k=i});DT.forEach((d,i)=>d.classList.toggle("a",i==k));
I.forEach(e=>e.classList.toggle("in",el>=+e.dataset.t));H.forEach(e=>e.classList.toggle("hl",el>=+e.dataset.h));
$("ch").classList.toggle("dim",el>=9.2);$("ch").classList.toggle("zm",el>=9.2&&el<15);
$("tot").textContent=D.reduce((s,d,i)=>s+(el>=BT[i]?d[1]:0),0);
const p=cl((el-11)/1.2),q=cl((el-11.2)/1.6);$("n78").textContent=Math.round(78*p);$("rg").setAttribute("stroke-dashoffset",251.3*(1-.253*q));$("pc").textContent=Math.round(25.3*q)+" %";
let wx=-120;WP.forEach(w=>{const r=(el-w)/.4;if(r>=0&&r<=1)wx=-120+240*r});$("wp").style.transform=`translateX(${wx}%) skewX(-18deg)`;
let n=C.findIndex(c=>el>=c[0]&&el<c[1]);if(n!==ci){ci=n;$("cap").innerHTML=n<0?"":C[n][2].split(" ").map(w=>`<span>${w}</span>`).join(" ");ws=[...$("cap").children]}
if(n>=0){const c=C[n],j=Math.floor(cl((el-c[0])/(c[1]-c[0]-.4))*ws.length);ws.forEach((s,i)=>{s.className=i<j?"p":i==j?"c":""})}
$("pg").style.width=(el/T*100)+"%";$("pp").textContent=el>=T?"▶ Ver otra vez":run?"⏸ Pausar":"▶ Seguir"}
function frame(t){const dt=(t-last)/1000;last=t;if(run)el=Math.min(T,el+dt);render();requestAnimationFrame(frame)}
$("pp").onclick=()=>{if(el>=T){el=0;run=true}else run=!run};$("rs").onclick=()=>{el=0;run=true};
window.seek=t=>{el=t;run=false;render()};
requestAnimationFrame(frame);
