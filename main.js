(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hd=$(".hd");
const onScroll=()=>{hd.classList.toggle("solid",scrollY>40);const m=$(".mcta");if(m)m.classList.toggle("on",scrollY>500)};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$(".burger").addEventListener("click",()=>{const o=hd.classList.toggle("open");$(".burger").setAttribute("aria-expanded",o)});
$$(".gnav a").forEach(a=>a.addEventListener("click",()=>hd.classList.remove("open")));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
$$(".rv").forEach(el=>io.observe(el));

const par=$$("[data-par]");
if(par.length){const f=()=>par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translateY(${(-8-p*10).toFixed(2)}%)`});addEventListener("scroll",f,{passive:true});f()}

/* hours: 0=Sun */
const H=[[10,21],[8,21],[8,18],[8,21],[8,21],[8,22],[10,22]];
const now=new Date(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60;
const st=$("#status");
if(st){const[o,c]=H[d];const open=h>=o&&h<c;st.textContent=open?`지금 영업 중 · ${String(c).padStart(2,"0")}:00 까지`:`영업 준비 중 · ${h<o?"오늘":"내일"} ${String(h<o?o:H[(d+1)%7][0]).padStart(2,"0")}:00 오픈`;st.classList.toggle("off",!open)}
const hl=$("#hours");
if(hl){const n=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"];const order=[1,2,3,4,5,6,0];hl.innerHTML=order.map(i=>`<li class="${i===d?"today":""}"><span>${n[i]}</span><span>${String(H[i][0]).padStart(2,"0")}:00 - ${H[i][1]}:00${i===2?" (오후 로스팅)":""}</span></li>`).join("")}

/* menu page: active section */
const mn=$$(".mnav a");
if(mn.length){const secs=mn.map(a=>$(a.getAttribute("href")));const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){mn.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-45% 0px -50% 0px"});secs.forEach(s=>s&&so.observe(s))}

/* lightbox */
const gb=$$(".gal button");
if(gb.length){const lb=$(".lb"),im=lb.querySelector("img"),cp=lb.querySelector("p");let i=0;
const show=k=>{i=(k+gb.length)%gb.length;const g=gb[i].querySelector("img");im.src=g.src;im.alt=g.alt;cp.textContent=g.alt;lb.classList.add("on")};
gb.forEach((b,k)=>b.addEventListener("click",()=>show(k)));
lb.querySelector(".x").onclick=()=>lb.classList.remove("on");
lb.querySelector(".pv").onclick=e=>{e.stopPropagation();show(i-1)};
lb.querySelector(".nx").onclick=e=>{e.stopPropagation();show(i+1)};
lb.addEventListener("click",e=>{if(e.target===lb)lb.classList.remove("on")});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")lb.classList.remove("on");if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})}

/* reserve form */
const fm=$("#rform");
if(fm){const dt=fm.querySelector("[type=date]");const t=new Date();t.setDate(t.getDate()+1);dt.min=t.toISOString().slice(0,10);dt.value=dt.min;
fm.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(fm);$("#okmsg").textContent=`${f.get("name")}님, ${f.get("date")} ${f.get("people")} ${f.get("purpose")} 요청을 받았습니다. 확인 후 문자로 안내드릴게요.`;fm.hidden=true;$(".ok").classList.add("on")})}
})();
