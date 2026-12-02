/* 小学数学精华版课件 · 共用脚本：版面组装、练习题引擎、交互工具库 */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
function E(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(tag==="button")e.type="button";return e;}
const NS="http://www.w3.org/2000/svg";
function S(tag,a,txt){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e;}
function SVG(w,h,label){return S("svg",{viewBox:`0 0 ${w} ${h}`,width:w,height:h,role:"img","aria-label":label||""});}
const fmt=x=>{if(!isFinite(x))return "—";const r=Math.round(x*1e8)/1e8;return String(Object.is(r,-0)?0:r);};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;};
const PI=3.14;
const DG="零一二三四五六七八九";

/* ---------- 数的读法 ---------- */
function cnInt(n){
  n=Math.floor(Math.abs(n));
  if(n===0)return "零";
  const U=["千","百","十",""],G=["","万","亿","万亿"];
  let s=String(n),groups=[];
  while(s.length){groups.unshift(s.slice(-4));s=s.slice(0,-4);}
  let out="",gapZero=false;
  groups.forEach((g,gi)=>{
    const unit=G[groups.length-1-gi];
    if(+g===0){if(out)gapZero=true;return;}
    const p=g.padStart(4,"0");
    if(out&&(gapZero||p[0]==="0"))out+="零";
    gapZero=false;
    let gs="",z=false,started=false;
    for(let i=0;i<4;i++){
      const d=+p[i];
      if(d===0){if(started)z=true;continue;}
      if(z){gs+="零";z=false;}
      started=true;gs+=DG[d]+U[i];
    }
    out+=gs+unit;
  });
  if(out.startsWith("一十"))out=out.slice(1);
  return out;
}
function cnNum(x){
  let s=typeof x==="string"?x:fmt(x);const neg=s[0]==="-";if(neg)s=s.slice(1);
  const [i,d]=s.split(".");let r=cnInt(+i);
  if(d)r+="点"+[...d].map(c=>DG[+c]).join("");
  return (neg?"负":"")+r;
}
function sep4(n){const s=String(n);return s.length<5?s:s.replace(/\B(?=(\d{4})+(?!\d))/g," ");}
function fracHTML(n,d){return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;font-family:Fredoka,sans-serif;margin:0 2px"><span>${n}</span><span style="border-top:2px solid currentColor;padding:0 3px">${d}</span></span>`;}

/* ---------- 工具外壳 ---------- */
function P(box,key,def){
  const v=box.dataset[key];if(v==null||v==="")return def;
  return (/^-?\d+(\.\d+)?$/.test(v))?+v:v;
}
function kit(box,title){
  box.innerHTML="";box.classList.add("tool");
  box.appendChild(E("div","tt",box.dataset.title||title));
  const ups=[];let drawFn=()=>{};
  const api={
    row(cls){const r=E("div","row"+(cls?" "+cls:""));box.appendChild(r);return r;},
    add(el){box.appendChild(el);return el;},
    num(row,label,o,key,min,max,step,cb){
      if(label)row.appendChild(E("span","lbl",label));
      const w=E("span","stepper"),m=E("button",null,"−"),v=E("span","v num"),p=E("button",null,"＋");
      m.setAttribute("aria-label",(label||key)+" 减");p.setAttribute("aria-label",(label||key)+" 加");
      w.append(m,v,p);row.appendChild(w);
      const lo=()=>typeof min==="function"?min():min, hi=()=>typeof max==="function"?max():max;
      const go=d=>{o[key]=Math.min(hi(),Math.max(lo(),+(o[key]+d*step).toFixed(6)));if(cb)cb();api.render();};
      m.onclick=()=>go(-1);p.onclick=()=>go(1);
      ups.push(()=>{o[key]=Math.min(hi(),Math.max(lo(),o[key]));v.textContent=fmt(o[key]);});
    },
    pick(row,label,list,o,key,cb){
      if(label)row.appendChild(E("span","lbl",label));
      const bs=list.map(([val,txt])=>{const b=E("button","btn sm",txt);b.onclick=()=>{o[key]=val;if(cb)cb();api.render();};row.appendChild(b);return [val,b];});
      ups.push(()=>bs.forEach(([val,b])=>b.classList.toggle("on",o[key]===val)));
    },
    out(){const r=E("div","readout",'<div class="big"></div><div class="sub"></div>');box.appendChild(r);return {big:r.children[0],sub:r.children[1]};},
    note(html){return api.add(E("div","stepnote",box.dataset.note||html));},
    svgbox(){return api.add(E("div","svgbox"));},
    draw(f){drawFn=f;api.render();},
    render(){ups.forEach(u=>u());drawFn();}
  };
  return api;
}
const T={};

/* ===== 1. 点数 ===== */
T.count=box=>{
  const k=kit(box,"🍎 点一点，数一数");
  const s={n:P(box,"n",5)},max=P(box,"max",10);let emo=String(P(box,"emoji","🍎")),gone=new Set();
  const r=k.row();r.appendChild(E("span","lbl","换个东西"));
  ["🍎","🐟","⭐","🚗"].forEach(e=>{const b=E("button","btn sm",e);b.onclick=()=>{emo=e;k.render();};r.appendChild(b);});
  const th=k.add(E("div","things"));
  const r2=k.row("c");k.num(r2,"一共",s,"n",0,max,1,()=>{gone=new Set([...gone].filter(i=>i<s.n));});
  const dots=k.add(E("div","dotrow"));const o=k.out();
  k.note("点上面的图案会把它「划掉」——边点边数，数过的变淡，就不会数重、数漏。");
  k.draw(()=>{
    th.innerHTML="";
    for(let i=0;i<s.n;i++){const t=E("span","thing"+(gone.has(i)?" gone":""),emo);t.onclick=()=>{gone.has(i)?gone.delete(i):gone.add(i);k.render();};th.appendChild(t);}
    dots.innerHTML="<i></i>".repeat(s.n);
    o.big.textContent=s.n;
    o.sub.innerHTML=`读作「${cnInt(s.n)}」· 已数 <b>${gone.size}</b> 个，还剩 <b>${s.n-gone.size}</b> 个`;
  });
};

/* ===== 2. 一一对应比多少 ===== */
T.compare=box=>{
  const k=kit(box,"🥤 比多少 · 一个对一个");
  const s={a:P(box,"a",5),b:P(box,"b",3)};const A=String(P(box,"ea","🥤")),B=String(P(box,"eb","⭕"));
  const r=k.row();k.num(r,A,s,"a",0,9,1);k.num(r,B,s,"b",0,9,1);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const sv=SVG(340,150,"一一对应");const n=Math.max(s.a,s.b,1),st=Math.min(36,320/n),x0=(340-n*st)/2+st/2;
    for(let i=0;i<s.a;i++)sv.appendChild(S("text",{x:x0+i*st,y:36,"text-anchor":"middle","font-size":24},A));
    for(let i=0;i<s.b;i++)sv.appendChild(S("text",{x:x0+i*st,y:132,"text-anchor":"middle","font-size":24},B));
    const pr=Math.min(s.a,s.b);
    for(let i=0;i<pr;i++)sv.appendChild(S("line",{x1:x0+i*st,y1:46,x2:x0+i*st,y2:106,stroke:"var(--mint)","stroke-width":3,"stroke-dasharray":"5 4"}));
    for(let i=pr;i<n&&s.a!==s.b;i++)sv.appendChild(S("circle",{cx:x0+i*st,cy:s.a>s.b?28:124,r:17,fill:"none",stroke:"var(--rose)","stroke-width":3}));
    sb.innerHTML="";sb.appendChild(sv);
    if(s.a===s.b){o.big.textContent="一样多";o.sub.innerHTML=`一个对一个，谁也没剩下：<b>${s.a} = ${s.b}</b>`;}
    else{const d=Math.abs(s.a-s.b),m=s.a>s.b?A:B,l=s.a>s.b?B:A;
      o.big.textContent=`${m} 多 ${d} 个`;
      o.sub.innerHTML=`配完后 ${m} 还剩 ${d} 个（红圈）→ <b>${Math.max(s.a,s.b)} > ${Math.min(s.a,s.b)}</b>，也可以说 ${l} 比 ${m} 少 ${d} 个`;}
  });
};

/* ===== 3. 分与合 ===== */
T.fenhe=box=>{
  const k=kit(box,"🫘 分与合（点一点看分法）");
  const s={n:P(box,"n",5),p:1},max=P(box,"max",10);
  const r=k.row();k.num(r,"把",s,"n",2,max,1);r.appendChild(E("span","lbl","分成两份"));
  const cs=k.add(E("div","dcs"));const sb=k.svgbox();sb.style.marginTop="10px";const o=k.out();
  k.draw(()=>{
    if(s.p>s.n-1)s.p=s.n-1;if(s.p<1)s.p=1;
    cs.innerHTML="";
    for(let a=1;a<s.n;a++){const c=E("button","dc"+(a===s.p?" on":""),`<div class="t">${a} 和 ${s.n-a}</div><div class="b">合起来是 ${s.n}</div>`);c.onclick=()=>{s.p=a;k.render();};cs.appendChild(c);}
    const a=s.p,b=s.n-a,sv=SVG(300,118,"分与合");
    sv.append(S("line",{x1:150,y1:40,x2:85,y2:76,stroke:"var(--ink)","stroke-width":3}),S("line",{x1:150,y1:40,x2:215,y2:76,stroke:"var(--ink)","stroke-width":3}));
    [[150,22,s.n,"var(--sky)"],[85,92,a,"var(--orange)"],[215,92,b,"var(--mint)"]].forEach(([x,y,t,c])=>{sv.append(S("rect",{x:x-30,y:y-18,width:60,height:36,rx:10,fill:c,stroke:"var(--ink)","stroke-width":3}),S("text",{x,y:y+8,"text-anchor":"middle","font-size":22,"font-weight":700,fill:"#fff"},t));});
    sb.innerHTML="";sb.appendChild(sv);
    o.big.textContent=`${a} + ${b} = ${s.n}`;
    o.sub.innerHTML=`一图四式：<b>${a}+${b}=${s.n}</b>　<b>${b}+${a}=${s.n}</b>　<b>${s.n}−${a}=${b}</b>　<b>${s.n}−${b}=${a}</b>`;
  });
};

/* ===== 4. 凑十法 / 破十法 ===== */
T.ten=box=>{
  const mode=String(P(box,"op","+"));
  const k=kit(box,mode==="+"?"🥚 凑十法：9 加几、8 加几……":"🥚 破十法：十几减几");
  const s=mode==="+"?{a:P(box,"a",9),b:P(box,"b",5)}:{a:P(box,"a",13),b:P(box,"b",9)};
  const r=k.row("c");
  if(mode==="+"){k.num(r,"",s,"a",1,9,1);r.appendChild(E("span","lbl","＋"));k.num(r,"",s,"b",1,9,1);}
  else{k.num(r,"",s,"a",11,18,1);r.appendChild(E("span","lbl","−"));k.num(r,"",s,"b",1,9,1);}
  const eg=k.add(E("div","tenbox"));const o=k.out();const st=k.add(E("ul","steps"));
  const frame=cls=>{const f=E("div","eggs");cls.forEach(c=>f.appendChild(E("i",c)));return f;};
  k.draw(()=>{
    eg.innerHTML="";st.innerHTML="";
    if(mode==="+"){
      const big=Math.max(s.a,s.b),sm=Math.min(s.a,s.b),sum=s.a+s.b;
      o.big.textContent=`${s.a} + ${s.b} = ${sum}`;
      if(sum<=10){
        eg.appendChild(frame([...Array(10)].map((_,i)=>i<s.a?"a":i<sum?"b":"")));
        o.sub.innerHTML="没有超过 10，直接用分与合就行，不用凑十。";return;
      }
      const need=10-big,rest=sm-need;
      eg.appendChild(frame([...Array(10)].map((_,i)=>i<big?"a":"moved")));
      eg.appendChild(frame([...Array(10)].map((_,i)=>i<rest?"b":"")));
      o.sub.innerHTML="<b>看大数，拆小数，凑成十，再加剩下的</b>";
      [`看大数 <b>${big}</b>，它还差 <b>${need}</b> 就是 10`,`把小数 ${sm} 拆成 <b>${need}</b> 和 <b>${rest}</b>（黄色的就是搬过去的）`,`${big} + ${need} = <b>10</b>`,`10 + ${rest} = <b>${sum}</b>`].forEach(t=>st.appendChild(E("li",null,t)));
    }else{
      const one=s.a-10,diff=s.a-s.b;
      o.big.textContent=`${s.a} − ${s.b} = ${diff}`;
      if(s.b<=one){
        eg.appendChild(frame([...Array(10)].map(()=>"a")));
        eg.appendChild(frame([...Array(10)].map((_,i)=>i<one-s.b?"b":i<one?"b x":"")));
        o.sub.innerHTML=`个位 ${one} 够减 ${s.b}，不用退位：${one}−${s.b}=${one-s.b}，再加 10`;return;
      }
      eg.appendChild(frame([...Array(10)].map((_,i)=>i<s.b?"a x":"a")));
      eg.appendChild(frame([...Array(10)].map((_,i)=>i<one?"b":"")));
      o.sub.innerHTML=`个位 ${one} 不够减 ${s.b}，就从 <b>10 里减</b>（虚线是减掉的）`;
      [`破十法：把 ${s.a} 拆成 <b>10</b> 和 <b>${one}</b>`,`10 − ${s.b} = <b>${10-s.b}</b>`,`${10-s.b} + ${one} = <b>${diff}</b>`,`也可以「想加算减」：${s.b} + <b>${diff}</b> = ${s.a}，所以 ${s.a} − ${s.b} = ${diff}`].forEach(t=>st.appendChild(E("li",null,t)));
    }
  });
};

/* ===== 5. 计数器 / 数位表（整数、小数） ===== */
const INT_PL=["个","十","百","千","万","十万","百万","千万","亿","十亿","百亿","千亿"],DEC_PL=["十分","百分","千分"];
T.place=box=>{
  const places=P(box,"places",2),dec=P(box,"dec",0);
  const k=kit(box,dec?"🧮 小数数位表":(places<=2?"🥢 小棒和计数器":"🧮 计数器 · 数位顺序表"));
  const sc=Math.pow(10,dec),max=Math.pow(10,places+dec)-1;
  const s={v:Math.round(P(box,"v",places<=2?23:3405)*sc)};
  const stk=places<=2&&!dec?k.add(E("div","sticks")):null;
  const pl=k.add(E("div","place"));const o=k.out();
  const r=k.row("c");r.style.marginTop="10px";
  const clr=E("button","btn sm","清零");clr.onclick=()=>{s.v=0;k.render();};r.appendChild(clr);
  const rnd=E("button","btn sm","随机出一个数");rnd.onclick=()=>{s.v=Math.floor(Math.random()*max);k.render();};r.appendChild(rnd);
  k.note(places<=2?"点 ＋ 往这一位加 1。个位满 10 根，就<b>捆成 1 捆</b>，变成十位上的 1 —— 这就是「满十进一」。":"点每一位下面的 ＋ / −。某一位满 10 就向前一位进 1，<b>相邻两个计数单位之间的进率都是 10</b>。");
  const cols=[];for(let i=places-1;i>=0;i--)cols.push(INT_PL[i]+"位");for(let i=0;i<dec;i++)cols.push(DEC_PL[i]+"位");
  k.draw(()=>{
    pl.innerHTML="";
    const total=places+dec;
    for(let c=0;c<total;c++){
      const p=total-1-c,u=Math.pow(10,p),d=Math.floor(s.v/u)%10;
      if(dec&&c===places)pl.appendChild(E("div","pdot","."));
      const cell=E("div","pcell"+(c>=places?" dp":""),`<div class="h">${cols[c]}</div><div class="v">${d}</div>`);
      const bt=E("div","bt"),m=E("button",null,"−"),pb=E("button",null,"＋");
      m.onclick=()=>{if(s.v>=u){s.v-=u;k.render();}};pb.onclick=()=>{if(s.v+u<=max){s.v+=u;k.render();}};
      bt.append(m,pb);cell.appendChild(bt);pl.appendChild(cell);
    }
    if(stk){
      stk.innerHTML="";const t=Math.floor(s.v/10),g=s.v%10;
      for(let i=0;i<t;i++){const b=E("div","bundle");b.innerHTML='<i class="stick"></i>'.repeat(10);stk.appendChild(b);}
      const l=E("div","loose");l.innerHTML='<i class="stick"></i>'.repeat(g);stk.appendChild(l);
    }
    const val=s.v/sc,vs=dec?val.toFixed(dec):String(s.v);
    o.big.textContent=dec?vs:sep4(s.v);
    const parts=[];
    for(let p=total-1;p>=0;p--){const d=Math.floor(s.v/Math.pow(10,p))%10;if(d){const name=p>=dec?(p-dec===0?"一":INT_PL[p-dec]):(" 0."+"0".repeat(dec-1-p)+"1");parts.push(`${d} 个${name}`);}}
    let sub=`读作「<b>${cnNum(vs)}</b>」`+(parts.length?`<br>由 ${parts.join("、")} 组成`:"");
    if(!dec&&s.v>=10000){
      const w=s.v/10000;sub+=`<br>改写成用「万」作单位：<b>${fmt(w)} 万</b>　省略万位后面的尾数约是 <b>${Math.round(w)} 万</b>`;
      if(s.v>=1e8)sub+=`<br>省略亿位后面的尾数约是 <b>${Math.round(s.v/1e8)} 亿</b>`;
    }
    o.sub.innerHTML=sub;
  });
};

/* ===== 6. 竖式计算 ===== */
function decLen(x){const s=String(x);return s.includes(".")?s.split(".")[1].length:0;}
function vertRows(rows,cls){/* rows: [{t:"string", c:"cls", op:"+"}] 右对齐 */
  const W=Math.max(...rows.map(r=>(r.t||"").length+(r.op?1:0)));
  const g=E("div","vert");
  rows.forEach(r=>{
    const d=E("div","r"+(r.c?" "+r.c:""));const t=(r.op||"")+(r.t||"");
    const pad=W-t.length;for(let i=0;i<pad;i++)d.appendChild(E("span"));
    [...t].forEach((ch,i)=>{const sp=E("span",(r.op&&i===0)?"op":null,ch===" "?"":ch);d.appendChild(sp);});
    g.appendChild(d);
  });
  return g;
}
function placeName(i,d){return i<d?DEC_PL[d-1-i]+"位":INT_PL[i-d]+"位";}
function toDigitsStr(v,d){let s=String(v).padStart(d+1,"0");return d?s.slice(0,-d)+"."+s.slice(-d):s;}
T.vertical=box=>{
  const ops=String(P(box,"ops","+-")).split("");
  const k=kit(box,"✏️ 竖式计算器（一步一步看）");
  const s={op:String(P(box,"op",ops[0])),a:String(P(box,"a",ops[0]==="÷"?"756":"367")),b:String(P(box,"b",ops[0]==="÷"?"6":"85"))};
  const r=k.row();
  const ia=E("input");ia.type="text";ia.inputMode="decimal";ia.value=s.a;ia.style.width="110px";ia.setAttribute("aria-label","第一个数");
  const ib=E("input");ib.type="text";ib.inputMode="decimal";ib.value=s.b;ib.style.width="90px";ib.setAttribute("aria-label","第二个数");
  r.appendChild(ia);
  if(ops.length>1)k.pick(r,"",ops.map(x=>[x,x]),s,"op");else r.appendChild(E("span","lbl",s.op));
  r.appendChild(ib);
  const go=E("button","btn pri sm","算一算");r.appendChild(go);
  const sb=k.svgbox();const o=k.out();const st=k.add(E("ul","steps"));
  const read=()=>{s.a=ia.value.trim();s.b=ib.value.trim();k.render();};
  go.onclick=read;[ia,ib].forEach(i=>i.addEventListener("keydown",e=>{if(e.key==="Enter")read();}));
  const ok=x=>/^\d{1,7}(\.\d{1,3})?$/.test(x);
  const li=t=>st.appendChild(E("li",null,t));
  k.draw(()=>{
    sb.innerHTML="";st.innerHTML="";
    if(!ok(s.a)||!ok(s.b)){o.big.textContent="—";o.sub.textContent="请输入不超过 7 位的整数或最多 3 位小数";return;}
    let a=s.a.replace(/^0+(?=\d)/,""),b=s.b.replace(/^0+(?=\d)/,"");
    if(s.op==="+"||s.op==="-"){
      const d=Math.max(decLen(a),decLen(b)),m=Math.pow(10,d);
      let A=Math.round(+a*m),B=Math.round(+b*m),sw=false;
      if(s.op==="-"&&A<B){[A,B]=[B,A];[a,b]=[b,a];sw=true;}
      const R=s.op==="+"?A+B:A-B;
      const pad=x=>{const dl=decLen(x);return x+(d&&!dl?".":"")+" ".repeat(d-dl);};
      const W=Math.max(pad(a).length,pad(b).length+1,toDigitsStr(R,d).length);
      const marks=Array(W).fill(" ");/* 从右往左数的字符位置 → 标记 */
      const colChar=i=>{/* 第 i 个数字（从右）在字符串中自右的位置 */return i<d?i:i+(d?1:0);};
      let c=0;const nd=Math.max(String(A).length,String(B).length);
      for(let i=0;i<nd;i++){
        const x=Math.floor(A/Math.pow(10,i))%10,y=Math.floor(B/Math.pow(10,i))%10;
        if(s.op==="+"){const t=x+y+c;if(i<nd&&(x||y||c||i<d)||t)li(`${placeName(i,d)}：${x} + ${y}${c?" + 进上来的 1":""} = ${t}，写 <b>${t%10}</b>${t>=10?"，<b>向前一位进 1</b>":""}`);
          c=t>=10?1:0;if(c)marks[W-1-colChar(i+1)]="1";}
        else{let t=x-c-y,bw=0;if(t<0){t+=10;bw=1;}
          if(x||y||c)li(`${placeName(i,d)}：`+(c&&x===0?`是 0，被后一位借走 1 不够，<b>再向前一位借 1</b>，10 − 1 = 9，9 − ${y} = ${t}`:`${c?`${x} 被借走 1 剩 ${x-1}，`:""}${x-c<y?`不够减 ${y}，<b>向前一位借 1 当 10</b>，${x-c+10} − ${y} = ${t}`:`${x-c} − ${y} = ${t}`}`));
          c=bw;if(bw)marks[W-1-colChar(i+1)]="·";}
      }
      if(s.op==="+"&&c)li("最高位满十，向前进 1，写在最前面");
      const rows=[{t:marks.join(""),c:"sm"},{t:pad(a)},{t:pad(b),op:s.op==="+"?"+":"−"},{t:toDigitsStr(R,d),c:"ln ans"}];
      sb.appendChild(vertRows(rows));
      o.big.textContent=`${a} ${s.op==="+"?"+":"−"} ${b} = ${fmt(R/m)}`;
      o.sub.innerHTML=(d?"小数加减：<b>小数点对齐</b>（也就是相同数位对齐），再按整数的方法算，得数里的小数点和上面对齐。":"<b>相同数位对齐，从个位算起</b>。")+(s.op==="+"?"满十向前一位进 1。":"哪一位不够减，就从前一位退 1，在本位加 10 再减。")+(sw?"<br>（第一个数比较小，已经换成大数减小数）":"");
      if(s.op==="-")li(`验算：${fmt(R/m)} + ${b} = ${a} ✔`);
    }else if(s.op==="×"){
      const da=decLen(a),db=decLen(b),A=+a.replace(".",""),B=+b.replace(".","");
      if(String(B).length>3){o.big.textContent="—";o.sub.textContent="第二个因数请不超过 3 位";return;}
      const R=A*B,dd=da+db,bs=String(B);
      const rows=[{t:a},{t:b,op:"×"}];
      if(bs.length>1){
        let first=true;
        for(let j=0;j<bs.length;j++){const dj=+bs[bs.length-1-j];if(!dj)continue;
          rows.push({t:String(A*dj)+" ".repeat(j),c:first?"ln":""});first=false;
          li(`用第二个因数${INT_PL[j]}位上的 ${dj} 去乘 ${A}，得 <b>${A*dj}</b>${j?`，它表示 ${A*dj} 个${cnInt(Math.pow(10,j))}，<b>末位和${INT_PL[j]}位对齐</b>`:"，末位和个位对齐"}`);}
        rows.push({t:toDigitsStr(R,dd),c:"ln ans"});li("最后把几次乘得的积加起来");
      }else{rows.push({t:toDigitsStr(R,dd),c:"ln ans"});li(`从个位起，用 ${bs} 依次去乘 ${A} 的每一位，满几十就向前一位进几`);}
      sb.appendChild(vertRows(rows));
      const res=fmt(R/Math.pow(10,dd));
      o.big.textContent=`${a} × ${b} = ${res}`;
      o.sub.innerHTML=dd?`小数乘法：先<b>按整数乘</b>（${A}×${B}=${R}），再看两个因数一共有 <b>${dd} 位小数</b>，就从积的右边起数出 ${dd} 位点上小数点。末尾的 0 可以去掉。`:"<b>末位对齐</b>，从个位乘起；用哪一位去乘，积的末位就和哪一位对齐。";
    }else{
      /* 除法 */
      let db=decLen(b),note="";
      let A=a,Bn=b;
      if(db){const m=Math.pow(10,db);Bn=fmt(+b*m);A=fmt(+a*m);note=`除数是小数：把除数和被除数都<b>乘 ${m}</b>，变成 ${A} ÷ ${Bn}，商不变。`;}
      const d=+Bn;if(!d||!Number.isInteger(d)||d>999){o.big.textContent="—";o.sub.textContent="除数不能是 0，且不超过 3 位";return;}
      const decMode=A.includes(".")||String(P(box,"dec",""))==="1";
      let [ip,fp]=A.split(".");fp=fp||"";
      let digits=(ip+fp).split("").map(Number),pointAt=ip.length;/* 整数部分位数 */
      /* 小数模式：除不尽时补 0，最多补到小数点后 4 位 */
      const steps=[];let cur=0,started=false;const q=[];
      for(let j=0;;j++){
        if(j>=digits.length){if(!decMode||cur===0||j-pointAt>=4)break;digits.push(0);}
        cur=cur*10+digits[j];const qd=Math.floor(cur/d);
        if(!started&&qd===0&&j<digits.length-1&&j<pointAt-1){q.push(null);continue;}
        if(!started&&qd===0&&j===pointAt-1&&j<digits.length-1){q.push(0);continue;}
        started=true;q.push(qd);steps.push({j,cur,qd,p:qd*d,r:cur-qd*d});cur=cur-qd*d;
      }
      const rem=cur;
      /* 列：除数字符 + ")" + 被除数各位（含小数点列） */
      const ds=String(d),hasPt=decMode||fp.length>0;
      const colOf=j=>ds.length+1+j+(hasPt&&j>=pointAt?1:0);
      const N=ds.length+1+digits.length+(hasPt?1:0);
      const grid=[];const newRow=()=>{const r=Array.from({length:N},()=>({t:"",c:""}));grid.push(r);return r;};
      const qr=newRow();q.forEach((x,j)=>{if(x!=null)qr[colOf(j)].t=String(x);qr[colOf(j)].c="q";});
      if(hasPt){qr[colOf(pointAt)-1].t=".";qr[colOf(pointAt)-1].c="q";}
      const dr=newRow();[...ds].forEach((c,i)=>dr[i].t=c);dr[ds.length].t=")";dr[ds.length].c="k";
      digits.forEach((x,j)=>{dr[colOf(j)].t=String(x);dr[colOf(j)].c="t"+(j>=(ip+fp).length?" add":"");});
      if(hasPt){dr[colOf(pointAt)-1].t=".";dr[colOf(pointAt)-1].c="t";}
      const put=(row,num,j,line)=>{const ss=String(num);for(let i=0;i<ss.length;i++){const jj=j-(ss.length-1-i);const c=colOf(jj);row[c].t=ss[i];if(line)row[c].c="b";}
        if(line&&hasPt){for(let jj=j-ss.length+1;jj<=j;jj++){if(jj===pointAt&&jj>j-ss.length+1){row[colOf(jj)-1].c="b";}}}};
      let shown=0;
      steps.forEach((t,i)=>{
        const pos=(t.j>=pointAt?DEC_PL[t.j-pointAt]:INT_PL[pointAt-1-t.j])+"位";
        if(t.qd===0&&i<steps.length-1){li(`${t.cur} ÷ ${d} 不够商 1，${pos}上<b>商 0 占位</b>，再落下一位`);return;}
        if(shown++>0)put(newRow(),t.cur,t.j,false);
        put(newRow(),t.p,t.j,true);
        li(`${t.cur} ÷ ${d}，商 <b>${t.qd}</b> 写在${pos}上，${t.qd} × ${d} = ${t.p}，${t.cur} − ${t.p} = ${t.r}`);
      });
      put(newRow(),rem,digits.length-1,false);
      const tb=E("table","ld");
      grid.forEach(r=>{const tr=E("tr");r.forEach(c=>tr.appendChild(E("td",c.c,c.t)));tb.appendChild(tr);});
      sb.appendChild(tb);
      const qs=q.map(x=>x==null?"":x).join("");let qv=hasPt?qs.slice(0,pointAt)+"."+qs.slice(pointAt):qs;qv=qv.replace(/^0+(?=\d)/,"");
      const qn=fmt(+qv);
      o.big.textContent=decMode?`${a} ÷ ${b} ${rem?"≈":"="} ${qn}`:`${a} ÷ ${b} = ${qn}${rem?` …… ${rem}`:""}`;
      o.sub.innerHTML=(note?note+"<br>":"")+(decMode?"商的小数点要和被除数的小数点<b>对齐</b>；除到被除数末尾还有余数，就<b>添 0 继续除</b>。":`从被除数的高位除起：前一位不够商 1，就看前两位；<b>除到哪一位，商就写在哪一位上</b>；每次的余数都要<b>比除数小</b>。`)+(!decMode?`<br>验算：${rem?`${qn} × ${d} + ${rem} = ${A}`:`${qn} × ${b} = ${a}`} ✔`:"");
    }
  });
};

/* ===== 7. 乘法口诀表 ===== */
function kouJue(a,b){
  const x=Math.min(a,b),y=Math.max(a,b),p=x*y;
  const ps=p<10?"得"+DG[p]:(p===10?"一十":(p<20?"十"+DG[p-10]:cnInt(p)));
  return DG[x]+DG[y]+ps;
}
T.t99=box=>{
  const max=P(box,"max",9);
  const k=kit(box,`📋 ${max} 以内乘法口诀表（点一句试试）`);
  const s={a:P(box,"a",3),b:P(box,"b",max)};
  const g=k.add(E("div","t99"));g.style.gridTemplateColumns=`repeat(${max},1fr)`;
  const o=k.out();
  k.draw(()=>{
    g.innerHTML="";
    for(let y=1;y<=max;y++)for(let x=1;x<=max;x++){
      if(x>y){g.appendChild(E("span"));continue;}
      const b=E("button",(x===s.a&&y===s.b)?"on":((x===s.a||y===s.b)?"hl":""),`${x}×${y}`);
      b.onclick=()=>{s.a=x;s.b=y;k.render();};g.appendChild(b);
    }
    const p=s.a*s.b;
    o.big.textContent=`${kouJue(s.a,s.b)}`;
    o.sub.innerHTML=`一句口诀算四道题：<b>${s.a}×${s.b}=${p}</b>　<b>${s.b}×${s.a}=${p}</b>　<b>${p}÷${s.a}=${s.b}</b>　<b>${p}÷${s.b}=${s.a}</b><br>${s.b}×${s.a} 表示 ${s.a} 个 ${s.b} 相加：${Array(s.a).fill(s.b).join("+")}=${p}`;
  });
};

/* ===== 8. 有余数的除法 ===== */
T.divrem=box=>{
  const k=kit(box,"🍬 分一分 · 有余数的除法");
  const s={n:P(box,"n",13),d:P(box,"d",4)};const emo=String(P(box,"emoji","🍬"));
  const r=k.row();k.num(r,"一共",s,"n",1,40,1);k.num(r,"每份",s,"d",1,9,1);
  const th=k.add(E("div","things"));th.style.gap="12px";const o=k.out();
  k.draw(()=>{
    const q=Math.floor(s.n/s.d),m=s.n%s.d;th.innerHTML="";
    for(let i=0;i<q;i++){const g=E("span","bundle",emo.repeat(s.d));g.style.fontSize="20px";th.appendChild(g);}
    if(m){const g=E("span",null,emo.repeat(m));g.style.cssText="font-size:20px;border:2px dashed var(--rose);border-radius:8px;padding:5px 4px";th.appendChild(g);}
    o.big.textContent=m?`${s.n} ÷ ${s.d} = ${q} …… ${m}`:`${s.n} ÷ ${s.d} = ${q}`;
    o.sub.innerHTML=`每 ${s.d} 个圈一份，圈了 <b>${q}</b> 份`+(m?`，还剩 <b>${m}</b> 个（红框）不够再分一份。<br>余数 ${m} 一定<b>比除数 ${s.d} 小</b>；验算：${q}×${s.d}+${m}=${s.n}`:"，正好分完，没有剩余。");
  });
};

/* ===== 9. 钟表 ===== */
T.clock=box=>{
  const h24=String(P(box,"h24","0"))==="1";
  const k=kit(box,h24?"🕒 拨一拨钟面 · 24 时计时法":"🕒 拨一拨钟面");
  const s={t:P(box,"h",3)*60+P(box,"m",0)};
  const r=k.row("c");
  [["−1时",-60],["−5分",-5],["−1分",-1],["+1分",1],["+5分",5],["+1时",60]].forEach(([t,d])=>{const b=E("button","btn sm",t);b.onclick=()=>{s.t=((s.t+d)%1440+1440)%1440;k.render();};r.appendChild(b);});
  const sb=k.svgbox();const o=k.out();
  k.note("分针走 1 大格是 <b>5 分</b>，走 1 圈是 <b>60 分＝1 时</b>；时针走 1 大格是 <b>1 时</b>。看时间先看<b>时针刚走过几</b>，再看分针。");
  k.draw(()=>{
    const H=Math.floor(s.t/60),M=s.t%60,sv=SVG(220,220,"钟面"),c=110;
    sv.appendChild(S("circle",{cx:c,cy:c,r:100,fill:"var(--card)",stroke:"var(--ink)","stroke-width":4}));
    for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?6:12;sv.appendChild(S("line",{x1:c+Math.sin(a)*(96-l),y1:c-Math.cos(a)*(96-l),x2:c+Math.sin(a)*96,y2:c-Math.cos(a)*96,stroke:"var(--ink)","stroke-width":i%5?1.5:3}));}
    for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;sv.appendChild(S("text",{x:c+Math.sin(a)*72,y:c-Math.cos(a)*72+7,"text-anchor":"middle","font-size":20,"font-weight":700,fill:"var(--ink)"},i));}
    const ha=((H%12)*30+M*0.5)*Math.PI/180,ma=M*6*Math.PI/180;
    sv.appendChild(S("line",{x1:c,y1:c,x2:c+Math.sin(ha)*48,y2:c-Math.cos(ha)*48,stroke:"var(--orange)","stroke-width":8,"stroke-linecap":"round"}));
    sv.appendChild(S("line",{x1:c,y1:c,x2:c+Math.sin(ma)*80,y2:c-Math.cos(ma)*80,stroke:"var(--sky)","stroke-width":5,"stroke-linecap":"round"}));
    sv.appendChild(S("circle",{cx:c,cy:c,r:6,fill:"var(--ink)"}));
    sb.innerHTML="";sb.appendChild(sv);
    const h12=H%12===0?12:H%12,mm=String(M).padStart(2,"0");
    const per=H<6?"凌晨":H<12?"上午":H<13?"中午":H<18?"下午":"晚上";
    o.big.textContent=h24?`${H} 时 ${M} 分（${H}:${mm}）`:`${h12} 时${M?` ${M} 分`:"整"}　${h12}:${mm}`;
    o.sub.innerHTML=h24?`普通计时法：<b>${per} ${h12} 时${M?M+" 分":""}</b> ⇄ 24 时计时法：<b>${H} 时${M?M+" 分":""}</b>${H>12?`（下午/晚上：${h12} + 12 = ${H}）`:""}`:`<span style="color:var(--orange)">橙色</span>是时针（短粗），<span style="color:var(--sky)">蓝色</span>是分针（细长）。时针在 ${h12} 和 ${h12%12+1} 之间${M?"，已经过了 "+h12+" 时":""}`;
  });
};

/* ===== 10. 单位换算 ===== */
const UNITS={
  length:[["千米",1000],["米",1],["分米",0.1],["厘米",0.01],["毫米",0.001]],
  mass:[["吨",1000],["千克",1],["克",0.001]],
  area:[["平方千米",1e6],["公顷",1e4],["平方米",1],["平方分米",0.01],["平方厘米",0.0001]],
  volume:[["立方米",1],["立方分米（升）",0.001],["立方厘米（毫升）",0.000001]],
  time:[["时",3600],["分",60],["秒",1]],
  money:[["元",1],["角",0.1],["分",0.01]]
};
T.units=box=>{
  const kind=String(P(box,"kind","length")),only=box.dataset.only?box.dataset.only.split(","):null;
  const U=(UNITS[kind]||UNITS.length).filter(([n])=>!only||only.includes(n.replace(/（.*）/,"")));
  const k=kit(box,"📏 单位换算器");
  const s={v:P(box,"v",1),u:P(box,"u",0)};
  const r=k.row();const inp=E("input");inp.type="number";inp.value=s.v;inp.step="any";inp.setAttribute("aria-label","数值");r.appendChild(inp);
  const sel=E("select");sel.setAttribute("aria-label","单位");U.forEach(([n],i)=>{const op=E("option",null,n);op.value=i;sel.appendChild(op);});sel.value=s.u;r.appendChild(sel);
  inp.oninput=()=>{s.v=+inp.value||0;k.render();};sel.onchange=()=>{s.u=+sel.value;k.render();};
  const tb=k.add(E("table","tb"));const o=k.out();
  k.draw(()=>{
    const base=s.v*U[s.u][1];
    tb.innerHTML="<tr><th>单位</th><th>等于</th></tr>"+U.map(([n,f],i)=>`<tr><td>${n}</td><td class="num">${i===s.u?"<b>":""}${fmt(base/f)}${i===s.u?"</b>":""}</td></tr>`).join("");
    o.big.textContent="相邻单位的进率";
    o.sub.innerHTML=U.slice(0,-1).map(([n,f],i)=>`1 ${n.replace(/（.*）/,"")} = <b>${fmt(f/U[i+1][1])}</b> ${U[i+1][0].replace(/（.*）/,"")}`).join("　")+"<br>大单位换小单位<b>乘进率</b>，小单位换大单位<b>除以进率</b>。";
  });
};

/* ===== 11. 角 / 量角器 ===== */
T.angle=box=>{
  const k=kit(box,"📐 角的大小（拖动滑块）");
  const s={d:P(box,"d",60)};
  const r=k.row();const rg=E("input");rg.type="range";rg.min=0;rg.max=P(box,"max",360);rg.value=s.d;rg.setAttribute("aria-label","角度");rg.oninput=()=>{s.d=+rg.value;k.render();};r.appendChild(rg);
  const r2=k.row("c");[30,45,60,90,120,135,180,360].filter(x=>x<=+rg.max).forEach(x=>{const b=E("button","btn sm",x+"°");b.onclick=()=>{s.d=x;rg.value=x;k.render();};r2.appendChild(b);});
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const sv=SVG(300,190,"角"),cx=150,cy=150,R=120;
    if(s.d<=180){
      sv.appendChild(S("path",{d:`M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy} Z`,fill:"color-mix(in srgb,var(--sky) 10%,transparent)",stroke:"var(--line)","stroke-width":2}));
      for(let i=0;i<=180;i+=10){const a=i*Math.PI/180,l=i%30?7:13;sv.appendChild(S("line",{x1:cx+Math.cos(a)*R,y1:cy-Math.sin(a)*R,x2:cx+Math.cos(a)*(R-l),y2:cy-Math.sin(a)*(R-l),stroke:"var(--soft)","stroke-width":1.5}));
        if(i%30===0)sv.appendChild(S("text",{x:cx+Math.cos(a)*(R-26),y:cy-Math.sin(a)*(R-26)+4,"text-anchor":"middle","font-size":11,fill:"var(--soft)"},i));}
    }
    const a=s.d*Math.PI/180,ar=36;
    if(s.d>0&&s.d<360)sv.appendChild(S("path",{d:`M${cx+ar},${cy} A${ar},${ar} 0 ${s.d>180?1:0} 0 ${cx+Math.cos(a)*ar},${cy-Math.sin(a)*ar}`,fill:"none",stroke:"var(--orange)","stroke-width":3}));
    if(s.d===360)sv.appendChild(S("circle",{cx,cy,r:ar,fill:"none",stroke:"var(--orange)","stroke-width":3}));
    if(s.d===90)sv.appendChild(S("path",{d:`M${cx+16},${cy} L${cx+16},${cy-16} L${cx},${cy-16}`,fill:"none",stroke:"var(--orange)","stroke-width":2.5}));
    sv.appendChild(S("line",{x1:cx,y1:cy,x2:cx+R+20,y2:cy,stroke:"var(--ink)","stroke-width":4,"stroke-linecap":"round"}));
    sv.appendChild(S("line",{x1:cx,y1:cy,x2:cx+Math.cos(a)*(R+20),y2:cy-Math.sin(a)*(R+20),stroke:"var(--sky)","stroke-width":4,"stroke-linecap":"round"}));
    sv.appendChild(S("circle",{cx,cy,r:5,fill:"var(--ink)"}));
    sb.innerHTML="";sb.appendChild(sv);
    const kind=s.d===0?"（两条边重合）":s.d<90?"锐角":s.d===90?"直角":s.d<180?"钝角":s.d===180?"平角":s.d<360?"大于平角的角":"周角";
    o.big.textContent=`${s.d}°　${kind}`;
    o.sub.innerHTML="锐角 &lt; 90° = 直角 &lt; 钝角 &lt; 180° = 平角，360° = 周角<br>量角：<b>中心对顶点，0 刻度线对一条边</b>，再看另一条边对着几度（注意内圈外圈别读反）。角的大小和边画多长<b>没关系</b>。";
  });
};

/* ===== 12. 长方形周长与面积 ===== */
T.rect=box=>{
  const k=kit(box,"🟦 长方形的周长和面积");
  const s={a:P(box,"a",5),b:P(box,"b",3)},u=String(P(box,"unit","厘米"));
  const r=k.row();k.num(r,"长",s,"a",1,12,1);k.num(r,"宽",s,"b",1,8,1);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const c=Math.min(24,280/s.a),sv=SVG(s.a*c+20,s.b*c+20,"长方形");
    for(let i=0;i<s.a;i++)for(let j=0;j<s.b;j++)sv.appendChild(S("rect",{x:10+i*c,y:10+j*c,width:c,height:c,fill:"color-mix(in srgb,var(--sky) 20%,transparent)",stroke:"var(--line)","stroke-width":1}));
    sv.appendChild(S("rect",{x:10,y:10,width:s.a*c,height:s.b*c,fill:"none",stroke:"var(--orange)","stroke-width":4}));
    sb.innerHTML="";sb.appendChild(sv);
    const sq=s.a===s.b;
    o.big.innerHTML=`周长 ${(s.a+s.b)*2} ${u}　面积 ${s.a*s.b} 平方${u}`;
    o.sub.innerHTML=(sq?`这是<b>正方形</b>：周长 = 边长 × 4 = ${s.a}×4，面积 = 边长 × 边长 = ${s.a}×${s.a}<br>`:"")+`周长是<span style="color:var(--orange)">橙色一圈</span>的长：(长 + 宽) × 2 = (${s.a}+${s.b})×2<br>面积是<b>里面铺了多少个 1 平方${u}</b>：长 × 宽 = ${s.a}×${s.b}。<b>周长和面积单位不一样，不能比大小！</b>`;
  });
};

/* ===== 13. 分数 ===== */
T.fraction=box=>{
  const cmp=String(P(box,"compare","0"))==="1";
  const k=kit(box,cmp?"🍕 比一比两个分数":"🍕 分数是怎么来的");
  const s={n:P(box,"n",3),d:P(box,"d",8),n2:P(box,"n2",1),d2:P(box,"d2",2)},mx=P(box,"max",1);
  const r=k.row();k.num(r,"平均分成",s,"d",1,12,1);k.num(r,"取",s,"n",0,()=>s.d*mx,1);
  let r2;if(cmp){r2=k.row();k.num(r2,"第二个：分成",s,"d2",1,12,1);k.num(r2,"取",s,"n2",0,()=>s.d2*mx,1);}
  const sb=k.svgbox();const o=k.out();
  const pie=(sv,cx,n,d,col)=>{const R=52,whole=Math.max(1,Math.ceil(n/d));
    for(let w=0;w<whole;w++){const x=cx+(w-(whole-1)/2)*112;
      for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2,on=w*d+i<n;
        const p=d===1?S("circle",{cx:x,cy:60,r:R}):S("path",{d:`M${x},60 L${x+R*Math.cos(a0)},${60+R*Math.sin(a0)} A${R},${R} 0 0 1 ${x+R*Math.cos(a1)},${60+R*Math.sin(a1)} Z`});
        p.setAttribute("fill",on?col:"var(--card2)");p.setAttribute("stroke","var(--ink)");p.setAttribute("stroke-width",2);sv.appendChild(p);}}};
  const lbl=(n,d)=>{const g=gcd(n,d);let t=`${d} 分之 ${n}`;if(n&&g>1)t+=`，约分后是 ${n/g}/${d/g}`;if(n>=d&&d>1)t+=n%d?`，是假分数＝${Math.floor(n/d)} 又 ${n%d}/${d}`:`，等于 ${n/d}`;const dv=n/d;if(/^\d+(\.\d{1,3})?$/.test(fmt(dv))&&dv%1)t+=`，化成小数 ${fmt(dv)}`;return t;};
  k.draw(()=>{
    const w1=Math.max(1,Math.ceil(s.n/s.d)),w2=cmp?Math.max(1,Math.ceil(s.n2/s.d2)):0;
    const W=Math.max(300,(w1+w2)*112+40),sv=SVG(W,140,"分数");
    if(cmp){pie(sv,W*0.27,s.n,s.d,"var(--orange)");pie(sv,W*0.73,s.n2,s.d2,"var(--mint)");}else pie(sv,W/2,s.n,s.d,"var(--orange)");
    sb.innerHTML="";sb.appendChild(sv);
    if(!cmp){o.big.innerHTML=fracHTML(s.n,s.d);o.sub.innerHTML=`把一个整体<b>平均分成 ${s.d} 份</b>，取其中 <b>${s.n} 份</b>：${lbl(s.n,s.d)}`;return;}
    const L=s.d*s.d2/gcd(s.d,s.d2),a=s.n*L/s.d,b=s.n2*L/s.d2,sg=a>b?">":a<b?"<":"=";
    o.big.innerHTML=`${fracHTML(s.n,s.d)} ${sg} ${fracHTML(s.n2,s.d2)}`;
    o.sub.innerHTML=`通分成分母 ${L}：${a}/${L} ${sg} ${b}/${L}<br>${s.d===s.d2?"<b>分母相同，分子大的分数大</b>":s.n===s.n2?"<b>分子相同，分母小的分数反而大</b>（分的份数少，每份大）":"分母不同就先<b>通分</b>，变成同分母再比"}`;
  });
};

/* ===== 14. 统计图 ===== */
T.chart=box=>{
  const type0=String(P(box,"type","bar"));
  const labels=String(P(box,"labels","一月,二月,三月,四月")).split(","),vals=String(P(box,"values","12,18,9,15")).split(",").map(Number);
  const st=P(box,"step",1),unit=String(P(box,"unit",""));
  const k=kit(box,"📊 自己改数据，看统计图");
  const s={type:type0};
  const r0=k.row();const types=String(P(box,"types",type0)).split(",");
  if(types.length>1)k.pick(r0,"图形",types.map(t=>[t,{bar:"条形图",line:"折线图",pie:"扇形图"}[t]]),s,"type");
  const r=k.row();labels.forEach((l,i)=>{const o={v:vals[i]};const sp=E("span");r.appendChild(sp);k.num(sp,l,o,"v",0,P(box,"max",100),st,()=>{vals[i]=o.v;});});
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const n=labels.length,mx=Math.max(...vals,1),sum=vals.reduce((a,b)=>a+b,0);
    const W=Math.max(320,n*62+60),H=210,sv=SVG(W,H,"统计图");
    if(s.type==="pie"){
      let a0=-Math.PI/2;const cols=["var(--sky)","var(--orange)","var(--mint)","var(--grape)","var(--rose)","var(--yellow)"];
      vals.forEach((v,i)=>{if(!sum)return;const a1=a0+v/sum*2*Math.PI,cx=W/2-60,cy=105,R=90;
        const big=a1-a0>Math.PI?1:0;
        sv.appendChild(v>=sum?S("circle",{cx,cy,r:R,fill:cols[i%6],stroke:"var(--ink)","stroke-width":2}):S("path",{d:`M${cx},${cy} L${cx+R*Math.cos(a0)},${cy+R*Math.sin(a0)} A${R},${R} 0 ${big} 1 ${cx+R*Math.cos(a1)},${cy+R*Math.sin(a1)} Z`,fill:cols[i%6],stroke:"var(--ink)","stroke-width":2}));
        sv.appendChild(S("rect",{x:W/2+50,y:30+i*24,width:14,height:14,fill:cols[i%6],stroke:"var(--ink)"}));
        sv.appendChild(S("text",{x:W/2+70,y:42+i*24,"font-size":13,fill:"var(--ink)"},`${labels[i]} ${fmt(v/sum*100)}%`));a0=a1;});
    }else{
      const top=Math.ceil(mx/(st*5))*st*5||5,x0=40,y0=180,h=160,bw=(W-x0-10)/n;
      for(let i=0;i<=5;i++){const y=y0-i*h/5;sv.appendChild(S("line",{x1:x0,y1:y,x2:W-6,y2:y,stroke:"var(--line)","stroke-width":1}));sv.appendChild(S("text",{x:x0-6,y:y+4,"text-anchor":"end","font-size":11,fill:"var(--soft)"},fmt(top*i/5)));}
      const pts=[];
      vals.forEach((v,i)=>{const x=x0+bw*i+bw/2,y=y0-v/top*h;pts.push([x,y]);
        if(s.type==="bar")sv.appendChild(S("rect",{x:x-bw*0.3,y,width:bw*0.6,height:y0-y,fill:"var(--sky)",stroke:"var(--ink)","stroke-width":2}));
        sv.appendChild(S("text",{x,y:y-6,"text-anchor":"middle","font-size":12,"font-weight":700,fill:"var(--ink)"},fmt(v)));
        sv.appendChild(S("text",{x,y:y0+16,"text-anchor":"middle","font-size":12,fill:"var(--ink)"},labels[i]));});
      if(s.type==="line"){sv.appendChild(S("polyline",{points:pts.map(p=>p.join(",")).join(" "),fill:"none",stroke:"var(--orange)","stroke-width":3}));pts.forEach(([x,y])=>sv.appendChild(S("circle",{cx:x,cy:y,r:4.5,fill:"var(--orange)",stroke:"var(--ink)","stroke-width":1.5})));}
      sv.appendChild(S("line",{x1:x0,y1:y0,x2:W-6,y2:y0,stroke:"var(--ink)","stroke-width":2}));
    }
    sb.innerHTML="";sb.appendChild(sv);
    const iM=vals.indexOf(Math.max(...vals)),im=vals.indexOf(Math.min(...vals));
    o.big.textContent=(String(P(box,"total","1"))==="0"?"":`合计 ${fmt(sum)}${unit}　`)+`平均 ${fmt(Math.round(sum/n*100)/100)}${unit}`;
    o.sub.innerHTML=`最多：<b>${labels[iM]}</b>（${fmt(vals[iM])}）　最少：<b>${labels[im]}</b>（${fmt(vals[im])}）　相差 ${fmt(vals[iM]-vals[im])}<br>`+({bar:"条形统计图：一眼看出<b>数量多少</b>，便于比较。",line:"折线统计图：既能看数量多少，更能看出<b>增减变化的趋势</b>。",pie:"扇形统计图：看<b>各部分占总数的百分比</b>，所有扇形合起来是 100%。"})[s.type];
  });
};

/* ===== 15. 因数与倍数 ===== */
T.factor=box=>{
  const pair=String(P(box,"pair","0"))==="1";
  const k=kit(box,pair?"🔢 最大公因数 · 最小公倍数":"🔢 因数、倍数、质数");
  const s={n:P(box,"n",12),m:P(box,"m",18)};
  const r=k.row();k.num(r,pair?"甲":"数",s,"n",1,100,1);if(pair)k.num(r,"乙",s,"m",1,100,1);
  const o=k.out();
  const fs=n=>{const a=[];for(let i=1;i<=n;i++)if(n%i===0)a.push(i);return a;};
  const pf=n=>{const a=[];let x=n;for(let p=2;p*p<=x;p++)while(x%p===0){a.push(p);x/=p;}if(x>1)a.push(x);return a;};
  k.draw(()=>{
    const n=s.n,f=fs(n);
    if(pair){const m=s.m,g=gcd(n,m),l=n*m/g,fm=fs(m),com=f.filter(x=>m%x===0);
      o.big.textContent=`最大公因数 ${g}　最小公倍数 ${l}`;
      o.sub.innerHTML=`${n} 的因数：${f.join("、")}<br>${m} 的因数：${fm.join("、")}<br>公因数：<b>${com.join("、")}</b><br>${n} 的倍数：${[1,2,3,4,5,6].map(i=>n*i).join("、")}……<br>${m} 的倍数：${[1,2,3,4,5,6].map(i=>m*i).join("、")}……`+(g===1?"<br>两个数<b>只有公因数 1</b>（互质），最小公倍数就是它们的积。":n%m===0||m%n===0?"<br>两个数是<b>倍数关系</b>：最大公因数是小数，最小公倍数是大数。":"");return;}
    const pairs=[];for(const x of f){if(x*x>n)break;pairs.push(`${x}×${n/x}`);}
    const kind=n===1?"1 既不是质数也不是合数":f.length===2?"质数（只有 1 和它本身两个因数）":"合数（因数超过两个）";
    const ds=[...String(n)].reduce((a,b)=>a+ +b,0);
    o.big.textContent=`${n}：${kind.split("（")[0]}`;
    o.sub.innerHTML=`因数（成对找）：${pairs.join("，")} → <b>${f.join("、")}</b>，共 ${f.length} 个<br>倍数：${[1,2,3,4,5,6,7,8].map(i=>n*i).join("、")}……（无限多个，最小的是它本身）<br>${kind}　${n%2?"奇数":"偶数"}`+
      `<br>2 的倍数？看个位是 0,2,4,6,8：<b>${n%2===0?"是":"不是"}</b>　5 的倍数？个位 0 或 5：<b>${n%5===0?"是":"不是"}</b>　3 的倍数？各位数字和 ${ds}：<b>${n%3===0?"是":"不是"}</b>`+(n>3&&f.length>2?`<br>分解质因数：${n} = ${pf(n).join(" × ")}`:"");
  });
};

/* ===== 16. 圆 ===== */
T.circle=box=>{
  const k=kit(box,"⭕ 圆的周长和面积（π 取 3.14）");
  const s={r:P(box,"r",3)};
  const r=k.row();k.num(r,"半径 r",s,"r",0.5,10,0.5);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const sv=SVG(260,200,"圆"),R=Math.max(10,s.r*9);
    sv.appendChild(S("circle",{cx:130,cy:100,r:R,fill:"color-mix(in srgb,var(--mint) 18%,transparent)",stroke:"var(--orange)","stroke-width":4}));
    sv.appendChild(S("line",{x1:130,y1:100,x2:130+R,y2:100,stroke:"var(--sky)","stroke-width":3}));
    sv.appendChild(S("line",{x1:130-R,y1:100,x2:130,y2:100,stroke:"var(--grape)","stroke-width":3,"stroke-dasharray":"6 4"}));
    sv.appendChild(S("circle",{cx:130,cy:100,r:4,fill:"var(--ink)"}));
    sv.appendChild(S("text",{x:130+R/2,y:94,"text-anchor":"middle","font-size":13,fill:"var(--sky)","font-weight":700},`r=${fmt(s.r)}`));
    sb.innerHTML="";sb.appendChild(sv);
    const C=2*PI*s.r,A=PI*s.r*s.r;
    o.big.textContent=`C = ${fmt(C)}　S = ${fmt(A)}`;
    o.sub.innerHTML=`直径 d = 2r = <b>${fmt(2*s.r)}</b><br>周长 C = πd = 2πr = 2 × 3.14 × ${fmt(s.r)} = <b>${fmt(C)}</b><br>面积 S = πr² = 3.14 × ${fmt(s.r)} × ${fmt(s.r)} = <b>${fmt(A)}</b><br>⚠️ r² 是 r×r，<b>不是 r×2</b>。半径扩大到 2 倍，周长扩大到 2 倍，面积扩大到 <b>4 倍</b>。`;
  });
};

/* ===== 17. 立体图形计算 ===== */
T.solid=box=>{
  const shapes=String(P(box,"shapes","cuboid")).split(",");
  const NM={cuboid:"长方体",cube:"正方体",cylinder:"圆柱",cone:"圆锥"};
  const k=kit(box,"📦 立体图形：表面积和体积");
  const s={sh:shapes[0],a:P(box,"a",5),b:P(box,"b",3),c:P(box,"c",4),r:P(box,"r",2),h:P(box,"h",5)};
  const r0=k.row();if(shapes.length>1)k.pick(r0,"",shapes.map(x=>[x,NM[x]]),s,"sh");
  const rb=k.row(),rr=k.row();
  k.num(rb,"长",s,"a",1,10,1);k.num(rb,"宽",s,"b",1,10,1);k.num(rb,"高",s,"c",1,10,1);
  k.num(rr,"底面半径",s,"r",1,6,0.5);k.num(rr,"高",s,"h",1,10,1);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const box3=s.sh==="cuboid"||s.sh==="cube";rb.style.display=box3?"":"none";rr.style.display=box3?"none":"";
    if(s.sh==="cube"){s.b=s.c=s.a;rb.children[2].style.display=rb.children[3].style.display=rb.children[4].style.display=rb.children[5].style.display="none";rb.children[0].textContent="棱长";}
    else{[...rb.children].forEach(c=>c.style.display="");rb.children[0].textContent="长";}
    const sv=SVG(280,200,NM[s.sh]);
    if(box3){const u=Math.min(20,150/Math.max(s.a+s.b*0.5,s.c+s.b*0.5)),A=s.a*u,B=s.b*u*0.5,C=s.c*u,x=40,y=180;
      const p=(pts,f)=>sv.appendChild(S("polygon",{points:pts.map(q=>q.join(",")).join(" "),fill:f,stroke:"var(--ink)","stroke-width":2}));
      p([[x,y],[x+A,y],[x+A,y-C],[x,y-C]],"color-mix(in srgb,var(--sky) 22%,transparent)");
      p([[x,y-C],[x+A,y-C],[x+A+B,y-C-B],[x+B,y-C-B]],"color-mix(in srgb,var(--sky) 38%,transparent)");
      p([[x+A,y],[x+A+B,y-B],[x+A+B,y-C-B],[x+A,y-C]],"color-mix(in srgb,var(--sky) 12%,transparent)");
      sv.append(S("text",{x:x+A/2,y:y+15,"text-anchor":"middle","font-size":12,fill:"var(--ink)"},s.a),S("text",{x:x+A+B/2+10,y:y-B/2+4,"font-size":12,fill:"var(--ink)"},s.b),S("text",{x:x-12,y:y-C/2,"font-size":12,fill:"var(--ink)"},s.c));
    }else{const u=Math.min(26,80/s.r,150/s.h),R=s.r*u,H=s.h*u,cx=140,yb=175,ry=R*0.3;
      if(s.sh==="cylinder"){sv.append(S("rect",{x:cx-R,y:yb-H,width:2*R,height:H,fill:"color-mix(in srgb,var(--mint) 22%,transparent)",stroke:"none"}),S("line",{x1:cx-R,y1:yb-H,x2:cx-R,y2:yb,stroke:"var(--ink)","stroke-width":2}),S("line",{x1:cx+R,y1:yb-H,x2:cx+R,y2:yb,stroke:"var(--ink)","stroke-width":2}),S("ellipse",{cx,cy:yb-H,rx:R,ry,fill:"color-mix(in srgb,var(--mint) 40%,transparent)",stroke:"var(--ink)","stroke-width":2}));}
      else sv.append(S("polygon",{points:`${cx-R},${yb} ${cx+R},${yb} ${cx},${yb-H}`,fill:"color-mix(in srgb,var(--orange) 22%,transparent)",stroke:"var(--ink)","stroke-width":2}));
      sv.append(S("path",{d:`M${cx-R},${yb} A${R},${ry} 0 0 0 ${cx+R},${yb}`,fill:"none",stroke:"var(--ink)","stroke-width":2}),S("path",{d:`M${cx-R},${yb} A${R},${ry} 0 0 1 ${cx+R},${yb}`,fill:"none",stroke:"var(--ink)","stroke-width":1.5,"stroke-dasharray":"5 4"}),S("line",{x1:cx,y1:yb,x2:cx+R,y2:yb,stroke:"var(--sky)","stroke-width":2.5}),S("line",{x1:cx,y1:yb,x2:cx,y2:yb-H,stroke:"var(--rose)","stroke-width":2,"stroke-dasharray":"4 3"}));}
    sb.innerHTML="";sb.appendChild(sv);
    if(box3){const {a,b,c}=s,sa=2*(a*b+b*c+a*c);
      o.big.textContent=`表面积 ${sa}　体积 ${a*b*c}`;
      o.sub.innerHTML=s.sh==="cube"?`棱长总和 = 棱长×12 = ${a*12}<br>表面积 = 棱长×棱长×6 = ${a}×${a}×6 = <b>${sa}</b><br>体积 = 棱长×棱长×棱长 = <b>${a*a*a}</b>`:`棱长总和 = (长+宽+高)×4 = (${a}+${b}+${c})×4 = ${(a+b+c)*4}<br>表面积 = (长×宽+长×高+宽×高)×2 = (${a*b}+${a*c}+${b*c})×2 = <b>${sa}</b><br>体积 = 长×宽×高 = ${a}×${b}×${c} = <b>${a*b*c}</b>（也就是 底面积×高）`;}
    else{const base=PI*s.r*s.r,side=2*PI*s.r*s.h,V=base*s.h;
      if(s.sh==="cylinder"){o.big.textContent=`表面积 ${fmt(side+2*base)}　体积 ${fmt(V)}`;
        o.sub.innerHTML=`底面积 = πr² = ${fmt(base)}　侧面积 = 底面周长×高 = 2πr×h = ${fmt(2*PI*s.r)}×${s.h} = ${fmt(side)}<br>表面积 = 侧面积 + 2 个底面积 = <b>${fmt(side+2*base)}</b><br>体积 = 底面积×高 = <b>${fmt(V)}</b>`;}
      else{o.big.textContent=`体积 ${fmt(V/3)}`;o.sub.innerHTML=`圆锥体积 = <b>⅓</b> × 底面积 × 高 = ⅓ × ${fmt(base)} × ${s.h} = <b>${fmt(V/3)}</b><br>和它<b>等底等高</b>的圆柱体积是 ${fmt(V)}，正好是圆锥的 3 倍。别忘了乘 ⅓！`;}}
  });
};

/* ===== 18. 多边形面积 ===== */
T.poly=box=>{
  const shapes=String(P(box,"shapes","para,tri,trap")).split(",");
  const NM={para:"平行四边形",tri:"三角形",trap:"梯形"};
  const k=kit(box,"📐 多边形的面积");
  const s={sh:shapes[0],a:P(box,"a",8),b:P(box,"b",4),h:P(box,"h",5)};
  const r0=k.row();if(shapes.length>1)k.pick(r0,"",shapes.map(x=>[x,NM[x]]),s,"sh");
  const r=k.row();k.num(r,"底（下底）",s,"a",2,12,1);const sp=E("span");r.appendChild(sp);k.num(sp,"上底",s,"b",1,()=>s.a-1,1);k.num(r,"高",s,"h",1,8,1);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    sp.style.display=s.sh==="trap"?"":"none";
    const u=22,x=20,y=20+s.h*u,sv=SVG(s.a*u+80,s.h*u+40,NM[s.sh]),off=2*u;
    let pts;
    if(s.sh==="para")pts=[[x,y],[x+s.a*u,y],[x+s.a*u+off,y-s.h*u],[x+off,y-s.h*u]];
    else if(s.sh==="tri")pts=[[x,y],[x+s.a*u,y],[x+off,y-s.h*u]];
    else pts=[[x,y],[x+s.a*u,y],[x+off+s.b*u,y-s.h*u],[x+off,y-s.h*u]];
    sv.appendChild(S("polygon",{points:pts.map(p=>p.join(",")).join(" "),fill:"color-mix(in srgb,var(--grape) 18%,transparent)",stroke:"var(--ink)","stroke-width":2.5}));
    sv.appendChild(S("line",{x1:x+off,y1:y-s.h*u,x2:x+off,y2:y,stroke:"var(--rose)","stroke-width":2,"stroke-dasharray":"5 4"}));
    sv.appendChild(S("path",{d:`M${x+off},${y-10} h10 v10`,fill:"none",stroke:"var(--rose)","stroke-width":1.5}));
    sv.appendChild(S("text",{x:x+off+6,y:y-s.h*u/2,"font-size":12,fill:"var(--rose)"},"高 "+s.h));
    sb.innerHTML="";sb.appendChild(sv);
    let A,f;
    if(s.sh==="para"){A=s.a*s.h;f=`底 × 高 = ${s.a}×${s.h} = <b>${A}</b><br>来历：沿高剪下一个三角形，平移到另一边，<b>拼成长方形</b>，面积不变。`;}
    else if(s.sh==="tri"){A=s.a*s.h/2;f=`底 × 高 ÷ 2 = ${s.a}×${s.h}÷2 = <b>${fmt(A)}</b><br>来历：两个<b>完全一样</b>的三角形拼成一个平行四边形，所以要 ÷2。<b>最容易忘的就是 ÷2！</b>`;}
    else{A=(s.a+s.b)*s.h/2;f=`(上底 + 下底) × 高 ÷ 2 = (${s.b}+${s.a})×${s.h}÷2 = <b>${fmt(A)}</b><br>来历：两个完全一样的梯形拼成平行四边形，底是上底+下底。`;}
    o.big.textContent=`${NM[s.sh]}面积 = ${fmt(A)}`;o.sub.innerHTML=f+"<br>⚠️ 高要用和底<b>对应</b>的那条高，不能拿斜边当高。";
  });
};

/* ===== 19. 比和比例 ===== */
T.ratio=box=>{
  const k=kit(box,"⚖️ 化简比 · 求比值 · 按比分配");
  const s={a:P(box,"a",12),b:P(box,"b",18),t:P(box,"t",60)};
  const r=k.row();k.num(r,"前项",s,"a",1,100,1);r.appendChild(E("span","lbl",":"));k.num(r,"后项",s,"b",1,100,1);
  const r2=k.row();k.num(r2,"按这个比分配总数",s,"t",1,500,1);
  const o=k.out();
  k.draw(()=>{
    const g=gcd(s.a,s.b),x=s.a/g,y=s.b/g,tot=x+y;
    o.big.textContent=`${s.a} : ${s.b} = ${x} : ${y}`;
    o.sub.innerHTML=`化简比：前项、后项同时除以最大公因数 ${g} → <b>${x} : ${y}</b>（结果还是一个<b>比</b>）<br>求比值：${s.a} ÷ ${s.b} = <b>${x===y?1:(y===1?x:x+"/"+y)}</b>${Number.isInteger(s.a/s.b)||/^\d+\.\d{1,3}$/.test(fmt(s.a/s.b))?`＝${fmt(s.a/s.b)}`:""}（结果是一个<b>数</b>）<br>把 ${s.t} 按 ${x}:${y} 分配：一共 ${tot} 份，每份 ${fmt(s.t/tot)} → 甲 <b>${fmt(s.t*x/tot)}</b>，乙 <b>${fmt(s.t*y/tot)}</b>`;
  });
};

/* ===== 20. 数轴 ===== */
T.numline=box=>{
  const k=kit(box,"↔️ 在数轴上找一找");
  const mn=P(box,"min",-5),mx=P(box,"max",5),st=P(box,"step",1);
  const s={v:P(box,"v",-2)};
  const r=k.row();const rg=E("input");rg.type="range";rg.min=mn;rg.max=mx;rg.step=P(box,"vstep",st);rg.value=s.v;rg.setAttribute("aria-label","数值");rg.oninput=()=>{s.v=+rg.value;k.render();};r.appendChild(rg);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const W=340,sv=SVG(W,80,"数轴"),x=v=>20+(v-mn)/(mx-mn)*(W-40);
    sv.appendChild(S("line",{x1:10,y1:40,x2:W-6,y2:40,stroke:"var(--ink)","stroke-width":2.5}));
    sv.appendChild(S("path",{d:`M${W-14},34 L${W-4},40 L${W-14},46`,fill:"none",stroke:"var(--ink)","stroke-width":2.5}));
    for(let v=mn;v<=mx+1e-9;v+=st){sv.appendChild(S("line",{x1:x(v),y1:34,x2:x(v),y2:46,stroke:"var(--ink)","stroke-width":2}));sv.appendChild(S("text",{x:x(v),y:64,"text-anchor":"middle","font-size":12,fill:Math.abs(v)<1e-9?"var(--orange)":"var(--ink)"},fmt(v)));}
    sv.appendChild(S("circle",{cx:x(s.v),cy:40,r:7,fill:"var(--rose)",stroke:"var(--ink)","stroke-width":2}));
    sv.appendChild(S("text",{x:x(s.v),y:22,"text-anchor":"middle","font-size":14,"font-weight":700,fill:"var(--rose)"},fmt(s.v)));
    sb.innerHTML="";sb.appendChild(sv);
    o.big.textContent=fmt(s.v);
    o.sub.innerHTML=s.v>0?"正数：在 0 的<b>右边</b>，离 0 越远越大":s.v<0?`负数：在 0 的<b>左边</b>，离 0 越远反而<b>越小</b>（${fmt(s.v)} 读作「${cnNum(s.v)}」）`:"0 既不是正数，也不是负数，是正负数的<b>分界点</b>";
  });
};

/* ===== 21. 混合运算顺序 ===== */
T.ops=box=>{
  const k=kit(box,"🧮 运算顺序 · 一步一步脱式");
  const r=k.row();const inp=E("input");inp.type="text";inp.value=String(P(box,"expr","48 + 12 × (9 − 4)"));inp.style.flex="1";inp.style.minWidth="0";inp.setAttribute("aria-label","算式");r.appendChild(inp);
  const go=E("button","btn pri sm","脱式");r.appendChild(go);
  const st=k.add(E("ul","steps"));const o=k.out();
  k.note("顺序口诀：<b>先括号里，再乘除，后加减；同一级从左往右</b>。可以自己输入算式，× 可以写成 *，÷ 可以写成 /。");
  const tok=s=>{s=s.replace(/[（\[［【{]/g,"(").replace(/[）\]］】}]/g,")").replace(/\*/g,"×").replace(/\//g,"÷").replace(/−/g,"-").replace(/\s+/g,"");const t=[];let m;const re=/(\d+(?:\.\d+)?)|([+\-×÷()])/y;while(re.lastIndex<s.length){m=re.exec(s);if(!m)return null;t.push(m[1]!=null?+m[1]:m[2]);}return t;};
  const show=t=>t.map(x=>typeof x==="number"?fmt(x):x==="-"?"−":x).join(" ").replace(/\( /g,"(").replace(/ \)/g,")");
  const run=()=>{
    st.innerHTML="";let t=tok(inp.value);
    if(!t||!t.length){o.big.textContent="—";o.sub.textContent="算式里只能有数字、+ − × ÷ 和括号";return;}
    let guard=0;st.appendChild(E("li",null,`<span class="num">${show(t)}</span>`));
    try{
      while(t.length>1&&guard++<40){
        let L=-1,R=t.length;for(let i=0;i<t.length;i++){if(t[i]==="(")L=i;if(t[i]===")"&&L>=0){R=i;break;}}
        const lo=L+1,hi=R;let why=L>=0?"先算括号里的":"";
        if(hi-lo===1){t.splice(R,1);t.splice(L,1);continue;}
        let i=-1;for(let j=lo;j<hi;j++)if(t[j]==="×"||t[j]==="÷"){i=j;break;}
        if(i<0){for(let j=lo;j<hi;j++)if(t[j]==="+"||t[j]==="-"){i=j;break;}why+=(why?"，":"")+"算加减（从左往右）";}else why+=(why?"，":"")+"先算乘除";
        const a=t[i-1],b=t[i+1];if(typeof a!=="number"||typeof b!=="number")throw 0;
        if(t[i]==="÷"&&b===0)throw 1;
        const op=t[i],v=op==="+"?a+b:op==="-"?a-b:op==="×"?a*b:a/b;
        t.splice(i-1,3,+v.toFixed(10));
        st.appendChild(E("li",null,`<span class="num">= ${show(t)}</span>　<span style="color:var(--soft);font-size:13px">${why}：${fmt(a)} ${op==="-"?"−":op} ${fmt(b)} = ${fmt(v)}</span>`));
      }
      if(t.length!==1||typeof t[0]!=="number")throw 0;
      o.big.textContent="= "+fmt(t[0]);o.sub.innerHTML="每一步只算一处，没算的部分<b>原样抄下来</b>，等号写在最前面对齐。";
    }catch(e){o.big.textContent="—";o.sub.textContent=e===1?"除数不能是 0":"算式写得不完整，检查一下括号和运算符";}
  };
  go.onclick=run;inp.addEventListener("keydown",e=>{if(e.key==="Enter")run();});
  k.draw(run);
};

/* ===== 22. 解方程（天平） ===== */
T.equation=box=>{
  const k=kit(box,"⚖️ 解方程：天平两边同时变");
  const forms=String(P(box,"forms","x+a=b,x-a=b,ax=b,x÷a=b,ax+b=c")).split(",");
  const s={f:forms[0],a:P(box,"a",3),b:P(box,"b",5),x:P(box,"x",4)};
  const r0=k.row();k.pick(r0,"",forms.map(f=>[f,f.replace("-","−")]),s,"f");
  const r=k.row();k.num(r,"换一题",s,"x",1,20,1);k.num(r,"a",s,"a",2,9,1);const sp=E("span");r.appendChild(sp);k.num(sp,"b",s,"b",1,20,1);
  const o=k.out();const st=k.add(E("ul","steps"));
  k.note("等式的性质：天平两边<b>同时加、减、乘或除以同一个数（0 除外）</b>，天平仍然平衡。解完要<b>检验</b>：把 x 的值代回原方程。");
  k.draw(()=>{
    const {a,f}=s;st.innerHTML="";
    sp.style.display=f==="ax+b=c"?"":"none";
    /* X 为方程的解，保证右边是正整数 */
    const X=f==="x-a=b"?s.x+a:f==="x÷a=b"?s.x*a:s.x;
    let eq,steps,chk;
    if(f==="x+a=b"){const b=X+a;eq=`x + ${a} = ${b}`;steps=[`两边同时 <b>减 ${a}</b>：x + ${a} − ${a} = ${b} − ${a}`];chk=`${X} + ${a} = ${b}`;}
    else if(f==="x-a=b"){const b=X-a;eq=`x − ${a} = ${b}`;steps=[`两边同时 <b>加 ${a}</b>：x − ${a} + ${a} = ${b} + ${a}`];chk=`${X} − ${a} = ${b}`;}
    else if(f==="ax=b"){const b=a*X;eq=`${a}x = ${b}`;steps=[`两边同时 <b>除以 ${a}</b>：${a}x ÷ ${a} = ${b} ÷ ${a}`];chk=`${a} × ${X} = ${b}`;}
    else if(f==="x÷a=b"){const b=X/a;eq=`x ÷ ${a} = ${b}`;steps=[`两边同时 <b>乘 ${a}</b>：x ÷ ${a} × ${a} = ${b} × ${a}`];chk=`${X} ÷ ${a} = ${b}`;}
    else{const b=s.b,c=a*X+b;eq=`${a}x + ${b} = ${c}`;steps=[`把 ${a}x 看成一个整体，两边同时 <b>减 ${b}</b>：${a}x = ${c-b}`,`两边同时 <b>除以 ${a}</b>：x = ${c-b} ÷ ${a}`];chk=`${a} × ${X} + ${b} = ${c}`;}
    o.big.textContent=eq;
    ["解："+eq,...steps,`<b>x = ${X}</b>`,`检验：把 x = ${X} 代入，${chk}，左边 = 右边 ✔`].forEach(t=>st.appendChild(E("li",null,t)));
    o.sub.innerHTML="格式：先写「<b>解：</b>」，每一步的等号上下对齐，最后检验。";
  });
};

/* ===== 23. 确定位置 ===== */
T.position=box=>{
  const mode=String(P(box,"mode","pair")),polar=mode!=="pair",dir8=mode==="dir";
  const k=kit(box,dir8?"🧭 认识八个方向（点一个圆点）":polar?"🧭 用方向和距离确定位置":"📍 用数对确定位置（点格子）");
  const cols=P(box,"cols",7),rows=P(box,"rows",5),unit=P(box,"unit",100);
  const s={c:P(box,"c",3),r:P(box,"r",2),x:P(box,"x",2),y:P(box,"y",-3)};
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    sb.innerHTML="";
    if(!polar){
      const u=36,W=cols*u+50,H=rows*u+50,sv=SVG(W,H,"方格");
      for(let i=0;i<=cols;i++){const X=30+i*u;sv.appendChild(S("line",{x1:X,y1:10,x2:X,y2:10+rows*u,stroke:"var(--line)","stroke-width":1.5}));if(i)sv.appendChild(S("text",{x:X,y:H-14,"text-anchor":"middle","font-size":12,fill:"var(--soft)"},i));}
      for(let j=0;j<=rows;j++){const Y=10+rows*u-j*u;sv.appendChild(S("line",{x1:30,y1:Y,x2:30+cols*u,y2:Y,stroke:"var(--line)","stroke-width":1.5}));if(j)sv.appendChild(S("text",{x:16,y:Y+4,"text-anchor":"middle","font-size":12,fill:"var(--soft)"},j));}
      for(let i=1;i<=cols;i++)for(let j=1;j<=rows;j++){const hit=S("circle",{cx:30+i*u,cy:10+rows*u-j*u,r:13,fill:"transparent",style:"cursor:pointer"});hit.addEventListener("click",()=>{s.c=i;s.r=j;k.render();});sv.appendChild(hit);}
      const X=30+s.c*u,Y=10+rows*u-s.r*u;
      sv.append(S("line",{x1:X,y1:Y,x2:X,y2:10+rows*u,stroke:"var(--orange)","stroke-width":2,"stroke-dasharray":"4 3"}),S("line",{x1:30,y1:Y,x2:X,y2:Y,stroke:"var(--sky)","stroke-width":2,"stroke-dasharray":"4 3"}),S("circle",{cx:X,cy:Y,r:8,fill:"var(--rose)",stroke:"var(--ink)","stroke-width":2,"pointer-events":"none"}));
      sb.appendChild(sv);
      o.big.textContent=`( ${s.c} , ${s.r} )`;o.sub.innerHTML=`第 <b>${s.c}</b> 列，第 <b>${s.r}</b> 行。数对是<b>先列后行</b>：列从左往右数，行从下往上数。`;
    }else{
      const u=26,c=130,sv=SVG(260,260,"方向和距离");
      for(let r=1;r<=4;r++)sv.appendChild(S("circle",{cx:c,cy:c,r:r*u,fill:"none",stroke:"var(--line)","stroke-width":1.2}));
      sv.append(S("line",{x1:c,y1:12,x2:c,y2:248,stroke:"var(--line)","stroke-width":1.5}),S("line",{x1:12,y1:c,x2:248,y2:c,stroke:"var(--line)","stroke-width":1.5}),S("text",{x:c,y:10,"text-anchor":"middle","font-size":13,"font-weight":700,fill:"var(--rose)"},"北"));
      for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){if(!i&&!j)continue;const hit=S("circle",{cx:c+i*u,cy:c-j*u,r:7,fill:"var(--card2)",stroke:"var(--line)",style:"cursor:pointer"});hit.addEventListener("click",()=>{s.x=i;s.y=j;k.render();});sv.appendChild(hit);}
      sv.append(S("line",{x1:c,y1:c,x2:c+s.x*u,y2:c-s.y*u,stroke:"var(--orange)","stroke-width":3}),S("circle",{cx:c+s.x*u,cy:c-s.y*u,r:8,fill:"var(--rose)",stroke:"var(--ink)","stroke-width":2}),S("circle",{cx:c,cy:c,r:6,fill:"var(--ink)"}));
      sb.appendChild(sv);
      const dist=Math.hypot(s.x,s.y)*unit;let deg=Math.round(Math.atan2(Math.abs(s.x),Math.abs(s.y))*180/Math.PI);
      const ns=s.y>=0?"北":"南",ew=s.x>=0?"东":"西";let dir;
      if(dir8){
        const name=s.x===0?ns:s.y===0?ew:ew+ns;
        o.big.textContent=`在中心的${name}面`;
        o.sub.innerHTML=`看地图记住<b>上北下南，左西右东</b>。斜着的四个方向用两个字说：<b>东北、东南、西南、西北</b>（先说东、西，再说南、北）。<br>反过来看：中心在这个点的<b>${{东:"西",西:"东",南:"北",北:"南",东北:"西南",东南:"西北",西南:"东北",西北:"东南"}[name]}</b>面。`;
        return;
      }
      if(s.x===0)dir=`正${ns}方向`;else if(s.y===0)dir=`正${ew}方向`;else dir=deg===45?`${ew}${ns}方向（${ns}偏${ew} 45°）`:`${ns}偏${ew} ${deg}°`;
      o.big.textContent=`${dir}，约 ${Math.round(dist)} 米`;
      o.sub.innerHTML=`以中心为观测点，每圈代表 ${unit} 米。确定位置要<b>两个条件：方向（角度）和距离</b>。说「北偏东」时，从<b>北</b>开始向<b>东</b>转。`;
    }
  });
};

/* ===== 24. 图形的运动 ===== */
T.move=box=>{
  const k=kit(box,"🚩 平移 · 旋转 · 轴对称");
  const base=[[0,0],[0,3],[2,2.5],[0,2]];/* 小旗 */
  const s={dx:0,dy:0,rot:0,flip:false};
  const r=k.row("c");
  [["←",()=>s.dx--],["→",()=>s.dx++],["↑",()=>s.dy++],["↓",()=>s.dy--],["逆时针 90°",()=>s.rot=(s.rot+90)%360],["顺时针 90°",()=>s.rot=(s.rot+270)%360],["沿红线对折",()=>s.flip=!s.flip],["复位",()=>{s.dx=s.dy=s.rot=0;s.flip=false;}]].forEach(([t,f])=>{const b=E("button","btn sm",t);b.onclick=()=>{f();k.render();};r.appendChild(b);});
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    s.dx=Math.max(-5,Math.min(5,s.dx));s.dy=Math.max(-3,Math.min(3,s.dy));
    const u=22,W=16,H=12,ox=6,oy=6,sv=SVG(W*u+4,H*u+4,"方格图");
    for(let i=0;i<=W;i++)sv.appendChild(S("line",{x1:2+i*u,y1:2,x2:2+i*u,y2:2+H*u,stroke:"var(--line)","stroke-width":1}));
    for(let j=0;j<=H;j++)sv.appendChild(S("line",{x1:2,y1:2+j*u,x2:2+W*u,y2:2+j*u,stroke:"var(--line)","stroke-width":1}));
    const ax=ox+6;sv.appendChild(S("line",{x1:2+ax*u,y1:2,x2:2+ax*u,y2:2+H*u,stroke:"var(--rose)","stroke-width":2,"stroke-dasharray":"6 4"}));
    const tr=([x,y])=>{let X=x,Y=y;for(let i=0;i<s.rot/90;i++)[X,Y]=[-Y,X];if(s.flip)X=-X;return [X,Y];};
    const toS=([x,y],dx,dy)=>[2+(ox+x+dx)*u,2+(oy-y-dy)*u];
    const poly=(pts,f,dash)=>sv.appendChild(S("polygon",{points:pts.map(p=>p.join(",")).join(" "),fill:f,stroke:"var(--ink)","stroke-width":2,"stroke-dasharray":dash||""}));
    poly(base.map(p=>toS(p,0,0)),"transparent","4 3");
    const cur=base.map(p=>{const q=tr(p);return toS(s.flip?[q[0]+12,q[1]]:q,s.dx,s.dy);});
    poly(cur,"color-mix(in srgb,var(--orange) 55%,transparent)");
    sv.appendChild(S("line",{x1:2+ox*u,y1:2+oy*u,x2:2+ox*u,y2:2+(oy-3)*u,stroke:"var(--ink)","stroke-width":3}));
    sv.appendChild(S("circle",{cx:2+ox*u,cy:2+oy*u,r:4.5,fill:"var(--sky)"}));
    sb.innerHTML="";sb.appendChild(sv);
    const parts=[];if(s.dx)parts.push(`向${s.dx>0?"右":"左"}平移 ${Math.abs(s.dx)} 格`);if(s.dy)parts.push(`向${s.dy>0?"上":"下"}平移 ${Math.abs(s.dy)} 格`);if(s.rot)parts.push(`绕蓝点逆时针旋转 ${s.rot}°`);if(s.flip)parts.push("沿红线翻折（轴对称）");
    o.big.textContent=parts.length?parts.join("，"):"原来的位置（虚线）";
    o.sub.innerHTML="平移：只改<b>位置</b>，方向不变，数平移几格要盯住<b>一个点</b>数。旋转：要说清<b>绕哪个点、什么方向、转多少度</b>。轴对称：对应点到对称轴的<b>距离相等</b>。三种运动，图形的<b>形状和大小都不变</b>。";
  });
};

/* ===== 25. 观察物体 ===== */
T.views=box=>{
  const k=kit(box,"🧊 搭一搭 · 从三个方向看");
  const N=3;const hs=String(P(box,"heights","1,1,0,1,0,0,0,0,0")).split(",").map(Number);
  const s={};
  const gr=k.add(E("div","t99"));gr.style.gridTemplateColumns=`repeat(${N},1fr)`;gr.style.maxWidth="210px";gr.style.margin="0 auto";gr.style.fontSize="15px";
  k.note("上面的九宫格是<b>桌面</b>（上面一排离你远，下面一排离你近）：点格子加一个方块（最多叠 3 个，再点就清空）。下面画的是搭出来的样子，和从三个方向看到的形状。");
  const sb=k.svgbox();sb.style.marginTop="10px";const o=k.out();
  k.draw(()=>{
    gr.innerHTML="";
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=r*N+c,b=E("button",hs[i]?"on":"",hs[i]||"·");b.onclick=()=>{hs[i]=(hs[i]+1)%4;k.render();};gr.appendChild(b);}
    const H=(r,c)=>hs[r*N+c];
    const sv=SVG(420,170,"三视图");const u=16;
    /* 立体（斜二测） */
    const cube=(x,y,z)=>{const px=20+x*u+(N-1-y)*u*0.5+20,py=130-z*u-(N-1-y)*u*0.5;
      sv.append(S("polygon",{points:`${px},${py} ${px+u},${py} ${px+u},${py-u} ${px},${py-u}`,fill:"color-mix(in srgb,var(--sky) 45%,var(--card))",stroke:"var(--ink)","stroke-width":1.3}),
        S("polygon",{points:`${px},${py-u} ${px+u},${py-u} ${px+u*1.5},${py-u*1.5} ${px+u*0.5},${py-u*1.5}`,fill:"color-mix(in srgb,var(--sky) 25%,var(--card))",stroke:"var(--ink)","stroke-width":1.3}),
        S("polygon",{points:`${px+u},${py} ${px+u*1.5},${py-u*0.5} ${px+u*1.5},${py-u*1.5} ${px+u},${py-u}`,fill:"color-mix(in srgb,var(--sky) 65%,var(--card))",stroke:"var(--ink)","stroke-width":1.3}));};
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(let z=0;z<H(r,c);z++)cube(c,N-1-r,z);
    const view=(x0,title,cells)=>{sv.appendChild(S("text",{x:x0+24,y:162,"text-anchor":"middle","font-size":12,fill:"var(--soft)"},title));cells.forEach(([cx,cz])=>sv.appendChild(S("rect",{x:x0+cx*u,y:140-(cz+1)*u,width:u,height:u,fill:"color-mix(in srgb,var(--orange) 40%,var(--card))",stroke:"var(--ink)","stroke-width":1.3})));};
    const front=[],left=[],top=[];
    for(let c=0;c<N;c++){const m=Math.max(...[0,1,2].map(r=>H(r,c)));for(let z=0;z<m;z++)front.push([c,z]);}
    const right=String(P(box,"side","left"))==="right";
    for(let r=0;r<N;r++){const m=Math.max(...[0,1,2].map(c=>H(r,c)));for(let z=0;z<m;z++)left.push([right?N-1-r:r,z]);}
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(H(r,c))top.push([c,N-1-r+0]);
    view(170,"前面看",front);view(250,right?"右面看":"左面看",left);
    sv.appendChild(S("text",{x:354,y:162,"text-anchor":"middle","font-size":12,fill:"var(--soft)"},"上面看"));
    top.forEach(([cx,ry])=>sv.appendChild(S("rect",{x:330+cx*u,y:140-(ry+1)*u,width:u,height:u,fill:"color-mix(in srgb,var(--mint) 45%,var(--card))",stroke:"var(--ink)","stroke-width":1.3})));
    sb.innerHTML="";sb.appendChild(sv);
    const tot=hs.reduce((a,b)=>a+b,0);
    o.big.textContent=`一共 ${tot} 个小正方体`;
    o.sub.innerHTML=`从前面看：每一<b>列</b>取最高的；从${right?"右":"左"}面看：每一<b>行</b>取最高的；`+"从上面看：有方块的格子都看得到。<b>只看一个方向，猜不出到底用了几个！</b>";
  });
};

/* ===== 26. 可能性 ===== */
T.prob=box=>{
  const k=kit(box,"🎲 摸球游戏 · 可能性");
  const s={a:P(box,"a",3),b:P(box,"b",1)},cnt={a:0,b:0};
  const r=k.row();k.num(r,"🔴 红球",s,"a",0,9,1,()=>{cnt.a=cnt.b=0;});k.num(r,"🟡 黄球",s,"b",0,9,1,()=>{cnt.a=cnt.b=0;});
  const r2=k.row("c");[1,10,100].forEach(n=>{const b=E("button","btn sm pri",`摸 ${n} 次`);b.onclick=()=>{for(let i=0;i<n;i++){if(!s.a&&!s.b)break;Math.random()*(s.a+s.b)<s.a?cnt.a++:cnt.b++;}k.render();};r2.appendChild(b);});
  const cl=E("button","btn sm","清空记录");cl.onclick=()=>{cnt.a=cnt.b=0;k.render();};r2.appendChild(cl);
  const th=k.add(E("div","things"));const o=k.out();
  k.draw(()=>{
    th.innerHTML="🔴".repeat(s.a)+"🟡".repeat(s.b);
    const t=s.a+s.b,tot=cnt.a+cnt.b;
    const say=x=>x===0?"<b>不可能</b>":x===t?"<b>一定</b>":"<b>可能</b>";
    o.big.textContent=tot?`红 ${cnt.a} 次　黄 ${cnt.b} 次`:"点按钮开始摸（每次摸完放回）";
    o.sub.innerHTML=t?`摸到红球：${say(s.a)}　摸到黄球：${say(s.b)}<br>${s.a===s.b?"红球和黄球一样多，摸到两种球的可能性<b>相等</b>":`${s.a>s.b?"红":"黄"}球多，摸到${s.a>s.b?"红":"黄"}球的可能性<b>大</b>`}。${tot>=20?`实际摸了 ${tot} 次，${cnt.a>cnt.b?"红":cnt.a<cnt.b?"黄":"两种"}球摸到得多，摸的次数越多越能看出规律。`:"多摸几次看看规律。"}<br>⚠️ 可能性大≠一定，下一次摸到什么谁也说不准。`:"袋子里没有球。";
  });
};

/* ===== 27. 周期规律 ===== */
T.pattern=box=>{
  const k=kit(box,"🔁 找周期 · 第几个是什么");
  const presets=[["🔴🟡🟡",3],["🌸🍀🌼🍀",4],["▲●",2],["🐶🐱🐰🐶🐱",5]];
  const s={p:0,n:P(box,"n",17)};
  const r=k.row();presets.forEach(([t],i)=>{const b=E("button","btn sm",t);b.onclick=()=>{s.p=i;k.render();};r.appendChild(b);});
  const r2=k.row();k.num(r2,"第几个",s,"n",1,100,1);
  const th=k.add(E("div","things"));th.style.fontSize="22px";const o=k.out();
  k.draw(()=>{
    const seq=[...presets[s.p][0]].filter(c=>c.trim()&&c!=="️"),L=seq.length;
    th.innerHTML="";
    for(let i=0;i<Math.min(s.n,30);i++){const sp=E("span",null,seq[i%L]);sp.style.cssText=`font-size:24px;padding:2px;${i%L===0?"border-left:3px solid var(--line);padding-left:6px;":""}${i===s.n-1?"outline:3px solid var(--rose);border-radius:6px;":""}`;th.appendChild(sp);}
    if(s.n>30)th.appendChild(E("span",null,"……"));
    const q=Math.floor(s.n/L),m=s.n%L;
    o.big.textContent=`第 ${s.n} 个是 ${seq[(s.n-1)%L]}`;
    o.sub.innerHTML=`每 <b>${L}</b> 个一组重复。${s.n} ÷ ${L} = ${q}${m?` …… ${m}`:""}：${m?`有 ${q} 组还多 ${m} 个，<b>余几就看每组第几个</b>`:`正好 ${q} 组，<b>没有余数就是每组最后一个</b>`}。`;
  });
};

/* ===== 28. 年月日 ===== */
T.calendar=box=>{
  const k=kit(box,"📅 年、月、日");
  const s={y:P(box,"y",2026),m:P(box,"m",2)};
  const r=k.row();k.num(r,"年",s,"y",1900,2100,1);k.num(r,"月",s,"m",1,12,1);
  const g=k.add(E("div","t99"));g.style.gridTemplateColumns="repeat(7,1fr)";g.style.fontSize="13px";
  const o=k.out();
  k.draw(()=>{
    const leap=(s.y%4===0&&s.y%100!==0)||s.y%400===0,days=new Date(s.y,s.m,0).getDate(),w0=new Date(s.y,s.m-1,1).getDay();
    g.innerHTML="";"日一二三四五六".split("").forEach(d=>{const e=E("span",null,d);e.style.cssText="text-align:center;font-weight:700;color:var(--soft)";g.appendChild(e);});
    for(let i=0;i<w0;i++)g.appendChild(E("span"));
    for(let d=1;d<=days;d++){const b=E("button",null,d);b.tabIndex=-1;g.appendChild(b);}
    o.big.textContent=`${s.y} 年 ${s.m} 月有 ${days} 天`;
    o.sub.innerHTML=`${s.y} 年是<b>${leap?"闰年（366 天，2 月 29 天）":"平年（365 天，2 月 28 天）"}</b><br>判断：一般年份<b>除以 4 没有余数</b>就是闰年；整百年份要<b>除以 400 没有余数</b>才是闰年（1900 不是，2000 是）。<br>大月（31 天）：1、3、5、7、8、10、12 月；小月（30 天）：4、6、9、11 月。`;
  });
};

/* ===== 29. 线段图 ===== */
T.segment=box=>{
  const times=String(P(box,"mode","diff"))==="times";
  const k=kit(box,times?"📏 线段图 · 倍数关系":"📏 线段图 · 比多少");
  const s={a:P(box,"a",times?4:9),b:P(box,"b",times?3:5)};
  const r=k.row();k.num(r,times?"一份（小数）":"甲",s,"a",1,20,1);k.num(r,times?"几倍":"乙",s,"b",1,times?9:20,1);
  const sb=k.svgbox();const o=k.out();
  k.draw(()=>{
    const sv=SVG(340,110,"线段图");
    if(times){const u=Math.min(36,300/(s.a*s.b))*s.a;
      sv.appendChild(S("text",{x:6,y:30,"font-size":13,fill:"var(--ink)"},"小"));sv.appendChild(S("rect",{x:30,y:20,width:u,height:12,fill:"var(--sky)",stroke:"var(--ink)"}));sv.appendChild(S("text",{x:30+u/2,y:14,"text-anchor":"middle","font-size":12,fill:"var(--ink)"},s.a));
      sv.appendChild(S("text",{x:6,y:72,"font-size":13,fill:"var(--ink)"},"大"));
      for(let i=0;i<s.b;i++)sv.appendChild(S("rect",{x:30+i*u,y:62,width:u,height:12,fill:"var(--orange)",stroke:"var(--ink)"}));
      sv.appendChild(S("text",{x:30+u*s.b/2,y:98,"text-anchor":"middle","font-size":12,fill:"var(--ink)"},`${s.b} 个 ${s.a}`));
      o.big.textContent=`${s.a} × ${s.b} = ${s.a*s.b}`;
      o.sub.innerHTML=`大数是小数的 <b>${s.b} 倍</b>，就是有 <b>${s.b} 个 ${s.a}</b>。<br>求一个数的几倍是多少：用<b>乘法</b>；求一个数是另一个数的几倍：用<b>除法</b>（${s.a*s.b} ÷ ${s.a} = ${s.b}）。`;
    }else{const mx=Math.max(s.a,s.b),u=280/mx;
      sv.appendChild(S("text",{x:6,y:32,"font-size":13,fill:"var(--ink)"},"甲"));sv.appendChild(S("rect",{x:30,y:22,width:s.a*u,height:12,fill:"var(--sky)",stroke:"var(--ink)"}));
      sv.appendChild(S("text",{x:6,y:72,"font-size":13,fill:"var(--ink)"},"乙"));sv.appendChild(S("rect",{x:30,y:62,width:s.b*u,height:12,fill:"var(--mint)",stroke:"var(--ink)"}));
      const lo=Math.min(s.a,s.b);if(s.a!==s.b){const y=s.a>s.b?22:62;sv.appendChild(S("rect",{x:30+lo*u,y,width:(mx-lo)*u,height:12,fill:"var(--rose)",stroke:"var(--ink)"}));sv.appendChild(S("text",{x:30+(lo+mx)/2*u,y:y+30,"text-anchor":"middle","font-size":12,fill:"var(--rose)"},`多 ${mx-lo}`));}
      sv.appendChild(S("line",{x1:30+lo*u,y1:12,x2:30+lo*u,y2:96,stroke:"var(--soft)","stroke-dasharray":"4 3"}));
      o.big.textContent=s.a===s.b?"同样多":`${mx} − ${lo} = ${mx-lo}`;
      o.sub.innerHTML="<b>求相差多少，用减法：大数 − 小数</b>。「甲比乙多几」和「乙比甲少几」是同一个问题，答案一样。<br>求比一个数多几的数用<b>加法</b>，求比一个数少几的数用<b>减法</b>。";
    }
    sb.innerHTML="";sb.appendChild(sv);
  });
};

/* ===== 30. 比例尺 ===== */
T.scale=box=>{
  const k=kit(box,"🗺️ 比例尺换算");
  const s={n:P(box,"n",500000),d:P(box,"d",4)};
  const r=k.row();r.appendChild(E("span","lbl","比例尺 1 :"));const sel=E("select");[100,1000,5000,10000,200000,500000,1000000,6000000].forEach(v=>{const op=E("option",null,v);op.value=v;sel.appendChild(op);});sel.value=s.n;sel.onchange=()=>{s.n=+sel.value;k.render();};r.appendChild(sel);
  const r2=k.row();k.num(r2,"图上距离（厘米）",s,"d",0.5,20,0.5);
  const o=k.out();
  k.draw(()=>{
    const cm=s.d*s.n,km=cm/100000,m=cm/100;
    o.big.textContent=`实际距离 ${km>=1?fmt(km)+" 千米":fmt(m)+" 米"}`;
    o.sub.innerHTML=`图上 1 厘米 = 实际 ${fmt(s.n)} 厘米 = <b>${s.n>=100000?fmt(s.n/100000)+" 千米":fmt(s.n/100)+" 米"}</b><br>实际距离 = 图上距离 ÷ 比例尺 = ${s.d} × ${s.n} = ${fmt(cm)} 厘米<br>⚠️ 比例尺两边单位要统一成<b>厘米</b>；1 千米 = 100000 厘米。`;
  });
};

/* ===== 31. 图形认识 ===== */
const SHAPES={
  solid:[["长方体","▭",`6 个面，相对的面<b>完全一样</b>；12 条棱；8 个顶点。<br>放在桌上<b>不会滚</b>，能稳稳立住。`],
    ["正方体","◻️",`6 个面<b>都是一样大的正方形</b>，12 条棱一样长。正方体是<b>特殊的长方体</b>。`],
    ["圆柱","🥫",`上下两个面是<b>一样大的圆</b>，侧面是曲面。<b>躺着能滚</b>，立着不会滚。`],
    ["球","⚽",`整个都是曲面，<b>朝哪个方向都能滚</b>。`]],
  plane:[["长方形","▭","4 条边，对边相等；4 个角都是<b>直角</b>。"],["正方形","◻️","4 条边<b>都相等</b>，4 个角都是直角。正方形是<b>特殊的长方形</b>。"],["三角形","🔺","3 条边、3 个角。<b>三角形具有稳定性</b>，任意两边之和大于第三边。"],["圆","⭕","没有角，是<b>曲线</b>围成的；圆心到圆上的距离都一样。"],["平行四边形","▱","两组对边分别平行且相等；<b>容易变形</b>。"]]
};
const SHAPES_LOW={长方体:"长长方方的，放在桌上稳稳的，<b>不会滚</b>。",正方体:"方方正正的，放在桌上也<b>不会滚</b>。",圆柱:"上下两头是一样大的圆，<b>躺着能滚</b>，立着不会滚。",球:"圆圆的，<b>往哪边推都能滚</b>。",长方形:"长长方方的，有 4 条直直的边，4 个角都一样。",正方形:"方方正正的，4 条边一样长。",三角形:"有 3 条直直的边、3 个尖尖的角。",圆:"圆圆的，没有角，摸起来是弯弯的一圈。",平行四边形:"像被推歪了的长方形，对面的边一样长。"};
T.shapes=box=>{
  const set=String(P(box,"set","solid")),low=String(P(box,"level",""))==="low";
  const L=(SHAPES[set]||SHAPES.solid).map(([n,i,t])=>[n,i,low&&SHAPES_LOW[n]?SHAPES_LOW[n]:t]);
  const k=kit(box,set==="solid"?"🧱 认一认立体图形":"🔷 认一认平面图形");
  const s={i:0};const cs=k.add(E("div","cards"));const o=k.out();
  const icon={长方体:'<svg viewBox="0 0 60 50" width="60" height="50"><polygon points="6,44 40,44 40,18 6,18" fill="var(--sky)" stroke="var(--ink)" stroke-width="2"/><polygon points="6,18 40,18 54,8 20,8" fill="color-mix(in srgb,var(--sky) 60%,#fff)" stroke="var(--ink)" stroke-width="2"/><polygon points="40,44 54,34 54,8 40,18" fill="color-mix(in srgb,var(--sky) 75%,#000)" stroke="var(--ink)" stroke-width="2"/></svg>',
    正方体:'<svg viewBox="0 0 60 50" width="60" height="50"><polygon points="12,46 38,46 38,20 12,20" fill="var(--orange)" stroke="var(--ink)" stroke-width="2"/><polygon points="12,20 38,20 50,8 24,8" fill="color-mix(in srgb,var(--orange) 60%,#fff)" stroke="var(--ink)" stroke-width="2"/><polygon points="38,46 50,34 50,8 38,20" fill="color-mix(in srgb,var(--orange) 75%,#000)" stroke="var(--ink)" stroke-width="2"/></svg>',
    圆柱:'<svg viewBox="0 0 60 50" width="60" height="50"><path d="M14,10 V40 A16,6 0 0 0 46,40 V10" fill="var(--mint)" stroke="var(--ink)" stroke-width="2"/><ellipse cx="30" cy="10" rx="16" ry="6" fill="color-mix(in srgb,var(--mint) 55%,#fff)" stroke="var(--ink)" stroke-width="2"/></svg>',
    球:'<svg viewBox="0 0 60 50" width="60" height="50"><circle cx="30" cy="25" r="21" fill="var(--grape)" stroke="var(--ink)" stroke-width="2"/><ellipse cx="22" cy="17" rx="6" ry="4" fill="#fff" opacity=".5"/></svg>',
    长方形:'<svg viewBox="0 0 60 50" width="60" height="50"><rect x="6" y="12" width="48" height="28" fill="var(--sky)" stroke="var(--ink)" stroke-width="2"/></svg>',
    正方形:'<svg viewBox="0 0 60 50" width="60" height="50"><rect x="14" y="7" width="34" height="34" fill="var(--orange)" stroke="var(--ink)" stroke-width="2"/></svg>',
    三角形:'<svg viewBox="0 0 60 50" width="60" height="50"><polygon points="30,5 54,44 6,44" fill="var(--rose)" stroke="var(--ink)" stroke-width="2"/></svg>',
    圆:'<svg viewBox="0 0 60 50" width="60" height="50"><circle cx="30" cy="25" r="20" fill="var(--mint)" stroke="var(--ink)" stroke-width="2"/></svg>',
    平行四边形:'<svg viewBox="0 0 60 50" width="60" height="50"><polygon points="4,40 42,40 56,10 18,10" fill="var(--grape)" stroke="var(--ink)" stroke-width="2"/></svg>'};
  k.draw(()=>{
    cs.innerHTML="";L.forEach(([n],i)=>{const c=E("button","card"+(i===s.i?" on":""),`${icon[n]||""}<div class="nm">${n}</div>`);c.onclick=()=>{s.i=i;k.render();};cs.appendChild(c);});
    o.big.textContent=L[s.i][0];o.sub.innerHTML=L[s.i][2];
  });
};

/* ===== 32. 抢数游戏 ===== */
T.grab=box=>{
  const N=P(box,"target",10),M=P(box,"step",2);
  const k=kit(box,`🎮 和电脑玩「抢 ${N}」`);
  const s={cur:0,log:[],over:""};
  const r=k.row("c");const bs=[];
  for(let i=1;i<=M;i++){const b=E("button","btn pri",`报 ${i} 个数`);b.onclick=()=>say(i);r.appendChild(b);bs.push(b);}
  const again=E("button","btn sm","重新开始");again.onclick=()=>{s.cur=0;s.log=[];s.over="";k.render();};r.appendChild(again);
  const th=k.add(E("div","things"));const o=k.out();
  const take=(who,n)=>{const a=[];for(let i=0;i<n&&s.cur<N;i++){s.cur++;a.push(s.cur);}s.log.push([who,a]);if(s.cur>=N)s.over=who;};
  function say(n){if(s.over)return;take("你",n);if(!s.over){let m=(N-s.cur)%(M+1);if(!m)m=1+Math.floor(Math.random()*M);take("电脑",m);}k.render();}
  k.draw(()=>{
    bs.forEach(b=>b.disabled=!!s.over);
    th.innerHTML=s.log.map(([w,a])=>`<span style="font-size:15px;border:2px solid var(--ink);border-radius:9px;padding:2px 8px;background:${w==="你"?"var(--sky)":"var(--orange)"};color:#fff">${w}：${a.join("、")}</span>`).join("")||'<span style="color:var(--soft);font-size:15px">你先报。每次可以报 1～'+M+' 个连着的数。</span>';
    o.big.textContent=s.over?(s.over==="你"?"🎉 你抢到了 "+N+"！":"电脑抢到了 "+N+"，再来一次"):`现在报到 ${s.cur}`;
    const keys=[];for(let x=N;x>0;x-=M+1)keys.unshift(x);
    o.sub.innerHTML=`窍门：倒着想，要抢 ${N} 就要先抢到 <b>${keys.join(" → ")}</b>`.replace(/<b>(.*)<\/b>/,(m,g)=>"<b>"+g.split(" → ").reverse().join(" ← ")+"</b>");
  });
};

/* ---------- 练习题引擎 ---------- */
const norm=v=>String(v).trim().replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[，、]/g,",").replace(/[．。]/g,".").replace(/[：]/g,":").replace(/[（]/g,"(").replace(/[）]/g,")").replace(/\s+/g,"").replace(/[−–]/g,"-").replace(/\*/g,"×").toLowerCase();
const isNum=v=>/^-?\d+(\.\d+)?$/.test(v);
function quiz(host,items){
  const body=E("div","qbody");host.appendChild(body);
  let done=0,right=0;const sc=E("div","score");
  const upd=()=>{sc.innerHTML=done<items.length?`已答 <span>${done}</span> / ${items.length}，答对 <span>${right}</span>`:`全部完成！答对 <span>${right}</span> / ${items.length} ${right===items.length?"🎉 满分":"· 错的那几道，回到上面讲解再看一眼"}`;
    if(done===items.length){const b=E("button","btn sm","重做");b.onclick=()=>{host.removeChild(body);quiz(host,items);};sc.appendChild(b);}};
  items.forEach((it,i)=>{
    const q=E("div","q");
    q.appendChild(E("div","qt",`<span class="qn">${i+1}</span>`+(it.u?`<span class="utag" style="--ut:var(--${it.uc||"sky"})">${it.u}</span>`:"")+it.q));
    const fb=E("div","fb");
    const fin=(ok,ans)=>{done++;if(ok)right++;fb.className="fb show"+(ok?"":" bad");fb.innerHTML=`<span class="tl">${ok?"✅ 答对了":"❌ 正确答案："+ans}</span>`+(it.why||"");upd();};
    if(Array.isArray(it.o)){
      const ops=E("div","opts");
      it.o.forEach((t,j)=>{const b=E("button","opt",t);b.onclick=()=>{[...ops.children].forEach(x=>x.disabled=true);const ok=j===it.a;b.classList.add(ok?"right":"wrong");ops.children[it.a].classList.add("right");fin(ok,it.o[it.a]);};ops.appendChild(b);});
      q.appendChild(ops);
    }else{
      const f=E("div","fill"),inp=E("input"),b=E("button","btn sm pri","确定");inp.type="text";inp.placeholder="填答案";inp.setAttribute("aria-label","第"+(i+1)+"题答案");
      if(it.unit)f.append(inp,E("span","lbl",it.unit),b);else f.append(inp,b);
      const ans=[].concat(it.a).map(String);
      const check=()=>{const v=norm(inp.value);if(!v)return;const ok=ans.some(a=>{const n=norm(a);return n===v||(isNum(n)&&isNum(v)&&+n===+v);});inp.disabled=b.disabled=true;inp.classList.add(ok?"right":"wrong");fin(ok,ans[0]+(it.unit||""));};
      b.onclick=check;inp.addEventListener("keydown",e=>{if(e.key==="Enter")check();});
      q.appendChild(f);
    }
    q.appendChild(fb);body.appendChild(q);
  });
  body.appendChild(sc);upd();
}

/* ---------- 版面组装 ---------- */
function build(){
  $$("section.lv").forEach(sec=>{
    const c=sec.dataset.c||"sky";sec.style.setProperty("--lc",`var(--${c})`);if(c==="yellow")sec.classList.add("lt");
    if(!$(".lv-head",sec)){
      const hd=E("div","lv-head",`<div class="lv-badge">${sec.dataset.badge||""}</div><h2>${sec.dataset.title||""}</h2>`+(sec.dataset.tag?`<span class="tag">${sec.dataset.tag}</span>`:""));
      const talk=$(":scope>.talk",sec),play=$(":scope>.play",sec);
      const bd=E("div","lv-body");if(talk)bd.appendChild(talk);if(play)bd.appendChild(play);
      sec.prepend(hd);hd.after(bd);
    }
    const qz=$(":scope>script.qz",sec);
    if(qz){let items=[];try{items=JSON.parse(qz.textContent);}catch(e){console.error("练习题 JSON 有误",sec.id,e);}
      if(items.length){const pr=E("div","prac",`<h3>✍️ 本章练习 <small>${items.length} 题 · 答完立刻看讲解</small></h3>`);sec.appendChild(pr);quiz(pr,items);}}
  });
  $$("section.final").forEach(sec=>{const qz=$("script.qz",sec);if(!qz)return;try{quiz(sec,JSON.parse(qz.textContent));}catch(e){console.error("期末题 JSON 有误",e);}});
  $$("[data-tool]").forEach(b=>{const f=T[b.dataset.tool];if(!f){b.textContent="未知工具："+b.dataset.tool;return;}try{f(b);}catch(e){console.error(b.dataset.tool,e);b.textContent="工具加载失败";}});
  const chips=$(".chips[data-auto]");
  if(chips){$$("section[id]").forEach(sec=>{
    const isLv=sec.classList.contains("lv");const c=isLv?(sec.dataset.c||"sky"):(sec.classList.contains("pits")?"rose":"grape");
    const txt=sec.dataset.short||(isLv?((sec.dataset.badge&&sec.dataset.badge.length<=2?sec.dataset.badge+" ":"")+(sec.dataset.title||"")):($("h2",sec)||{}).textContent||"");
    const a=E("a","chip"+(sec.classList.contains("sx")?" sx":""),`<i class="dot"></i>${txt}`);a.href="#"+sec.id;a.style.setProperty("--c",`var(--${c})`);chips.appendChild(a);});}
}
window.MathKit={T,cnInt,cnNum,quiz};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
