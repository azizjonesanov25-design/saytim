// SCRIPT.JS — loyiha mantiqi. 13 ta bo‘lim bo‘yicha izohlar qo‘shilgan.
// ===== Original script section 1 =====
// ==================================================
// 1-BO‘LIM: SARALASH ALGORITMLARI — Bubble, Selection, Insertion, Merge, Quick va Heap Sort.
// ==================================================
const A={
  
};
const rnd=(n,seed=1)=>{
  let s=seed,
  a=new Array(n);
  for(let i=0;i<n;i++){
    s=(s*1664525+1013904223)%4294967296;
    a[i]=s%(n*10+10)
  }
  return a
};
const sw=(a,i,j)=>{
  const t=a[i];
  a[i]=a[j];
  a[j]=t
};
A.sorts={
  bubble:{
    name:'Bubble Sort',
    time:'O(n²)',
    best:'Ω(n)',
    space:'O(1)',
    q:1,
    aux:n=>0,
    run(a){
      let c=0,
      s=0;
      for(let i=0;i<a.length-1;i++){
        let f=0;
        for(let j=0;j<a.length-1-i;j++){
          c++;
          if(a[j]>a[j+1]){
            sw(a,j,j+1);
            s++;
            f=1
          }
          
        }
        if(!f)break
      }
      return{
        c,
        s
      }
      
    }
    
  },
  selection:{
    name:'Selection Sort',
    time:'O(n²)',
    best:'Ω(n²)',
    space:'O(1)',
    q:1,
    aux:n=>0,
    run(a){
      let c=0,
      s=0;
      for(let i=0;i<a.length-1;i++){
        let m=i;
        for(let j=i+1;j<a.length;j++){
          c++;
          if(a[j]<a[m])m=j
        }
        if(m!==i){
          sw(a,i,m);
          s++
        }
        
      }
      return{
        c,
        s
      }
      
    }
    
  },
  insertion:{
    name:'Insertion Sort',
    time:'O(n²)',
    best:'Ω(n)',
    space:'O(1)',
    q:1,
    aux:n=>0,
    run(a){
      let c=0,
      s=0;
      for(let i=1;i<a.length;i++){
        const k=a[i];
        let j=i-1;
        while(j>=0){
          c++;
          if(a[j]>k){
            a[j+1]=a[j];
            s++;
            j--
          }
          else break
        }
        a[j+1]=k
      }
      return{
        c,
        s
      }
      
    }
    
  },
  merge:{
    name:'Merge Sort',
    time:'O(n log n)',
    best:'Ω(n log n)',
    space:'O(n)',
    aux:n=>n,
    run(a){
      let c=0,
      s=0;
      const t=new Array(a.length);
      const m=(l,r)=>{
        if(r-l<2)return;
        const k=(l+r)>>1;
        m(l,k);
        m(k,r);
        let i=l,
        j=k,
        p=l;
        while(i<k&&j<r){
          c++;
          t[p++]=a[i]<=a[j]?a[i++]:a[j++]
        }
        while(i<k)t[p++]=a[i++];
        while(j<r)t[p++]=a[j++];
        for(p=l;p<r;p++){
          a[p]=t[p];
          s++
        }
        
      };
      m(0,a.length);
      return{
        c,
        s
      }
      
    }
    
  },
  quick:{
    name:'Quick Sort',
    time:'O(n log n) o‘rtacha, O(n²) eng yomon',
    best:'Ω(n log n)',
    space:'O(log n)',
    qk:1,
    aux:n=>Math.ceil(Math.log2(n+1)),
    run(a){
      let c=0,
      s=0;
      const st=[[0,a.length-1]];
      while(st.length){
        const[l,r]=st.pop();
        if(l>=r)continue;
        const p=a[r];
        let i=l;
        for(let j=l;j<r;j++){
          c++;
          if(a[j]<p){
            sw(a,i,j);
            s++;
            i++
          }
          
        }
        sw(a,i,r);
        s++;
        st.push([l,i-1],[i+1,r])
      }
      return{
        c,
        s
      }
      
    }
    
  },
  heap:{
    name:'Heap Sort',
    time:'O(n log n)',
    best:'Ω(n log n)',
    space:'O(1)',
    aux:n=>0,
    run(a){
      let c=0,
      s=0;
      const n=a.length;
      const f=(i,n)=>{
        for(;;){
          const l=2*i+1,
          r=l+1;
          let m=i;
          if(l<n){
            c++;
            if(a[l]>a[m])m=l
          }
          if(r<n){
            c++;
            if(a[r]>a[m])m=r
          }
          if(m===i)return;
          sw(a,i,m);
          s++;
          i=m
        }
        
      };
      for(let i=(n>>1)-1;i>=0;i--)f(i,n);
      for(let e=n-1;e>0;e--){
        sw(a,0,e);
        s++;
        f(0,e)
      }
      return{
        c,
        s
      }
      
    }
    
  }
  
  
};
// ==================================================
// 2-BO‘LIM: QIDIRUV VA FIBONACCHI — Linear/Binary Search va Fibonacci variantlari.
// ==================================================
A.other={
  linear:{
    name:'Linear Search',
    time:'O(n)',
    space:'O(1)',
    run(a,t){
      let c=0;
      for(let i=0;i<a.length;i++){
        c++;
        if(a[i]===t)return{
          c,
          out:i
        }
        
      }
      return{
        c,
        out:-1
      }
      
    }
    
  },
  binary:{
    name:'Binary Search',
    time:'O(log n)',
    space:'O(1)',
    run(a,t){
      let c=0,
      l=0,
      r=a.length-1;
      while(l<=r){
        const m=(l+r)>>1;
        c++;
        if(a[m]===t)return{
          c,
          out:m
        };
        if(a[m]<t)l=m+1;
        else r=m-1
      }
      return{
        c,
        out:-1
      }
      
    }
    
  },
  fibR:{
    name:'Recursive Fibonacci',
    time:'O(2ⁿ)',
    space:'O(n)',
    max:40,
    run(n){
      let c=0,
      d=0,
      md=0;
      const f=(k)=>{
        c++;
        d++;
        if(d>md)md=d;
        const v=k<2?k:f(k-1)+f(k-2);
        d--;
        return v
      };
      return{
        out:f(n),
        c,
        depth:md
      }
      
    }
    
  },
  fibI:{
    name:'Iterative Fibonacci',
    time:'O(n)',
    space:'O(1)',
    max:70,
    run(n){
      let a=0,
      b=1,
      c=0;
      for(let i=0;i<n;i++){
        [a,b]=[b,a+b];
        c++
      }
      return{
        out:a,
        c,
        depth:0
      }
      
    }
    
  },
  fibD:{
    name:'DP (memo) Fibonacci',
    time:'O(n)',
    space:'O(n)',
    max:70,
    run(n){
      const m=new Map();
      let c=0,
      md=0;
      const f=(k,d)=>{
        c++;
        if(d>md)md=d;
        if(k<2)return k;
        if(m.has(k))return m.get(k);
        const v=f(k-1,d+1)+f(k-2,d+1);
        m.set(k,v);
        return v
      };
      return{
        out:f(n,1),
        c,
        depth:md
      }
      
    }
    
  }
  
  
};
// ===== Original script section 2 =====
// ==================================================
// 3-BO‘LIM: BENCHMARK — algoritmlarni bir xil sharoitda sinash va natijalarni saqlash.
// ==================================================
const B={
  history:[],
  last:[],
  gen(n,kind){
    const a=rnd(n);
    if(kind==='best')a.sort((x,y)=>x-y);
    else if(kind==='worst')a.sort((x,y)=>y-x);
    return a
  },
  limit(al,kind){
    return(al.q||(al.qk&&kind!=='average'))?50000:Infinity
  },
  async run(keys,n,kind,onRow){
    const base=B.gen(n,kind),
    rows=[];
    for(const k of keys){
      const al=A.sorts[k];
      if(n>B.limit(al,kind)){
        rows.push({
          skip:1,name:al.name,n,cx:al.time
        });
        onRow&&onRow(rows);
        continue
      }
      
      const ts=[];
      let r,
      ok=true;
      for(let i=0;i<3;i++){
        const a=base.slice();
        const t0=performance.now();
        r=al.run(a);
        ts.push(performance.now()-t0);
        if(i===0){
          for(let j=1;j<a.length;j++)if(a[j-1]>a[j]){
            ok=false;
            break
          }
          
        }
        
      }
      
      ts.sort((x,y)=>x-y);
      rows.push({
        name:al.name,n,kind,ms:ts[1],c:r.c,s:r.s,ok,mem:al.aux(n)*8,cx:al.time
      });
      onRow&&onRow(rows);
      await new Promise(r=>setTimeout(r))
    }
    
    B.last=rows;
    B.history.unshift({
      kind,n,rows,at:new Date().toLocaleTimeString()
    });
    return rows
  }
  
};
// ===== Original script section 3 =====
// ==================================================
// 4-BO‘LIM: COMPLEXITY GRAPH — murakkablik funksiyalarini grafikda chizish.
// ==================================================
const C={
  fs:[['O(1)',n=>1,'#9ab'],['O(log n)',n=>Math.log2(Math.max(n,1)),'#0f8'],['O(n)',n=>n,'#0af'],['O(n log n)',n=>n*Math.log2(Math.max(n,1)),'#a6f'],['O(n²)',n=>n*n,'#fc0'],['O(n³)',n=>n**3,'#f80'],['O(2ⁿ)',n=>2**n,'#f36']],
  fmt(v){
    return v>1e9?v.toExponential(2):(+v.toFixed(2)).toLocaleString()
  },
  draw(cv,N,hn){
    const g=cv.getContext('2d'),
    W=cv.width,
    H=cv.height,
    p=40,
    L=v=>Math.log10(v+1);
    g.clearRect(0,0,W,H);
    const mx=Math.max(...C.fs.map(f=>L(f[1](N)))),
    X=n=>p+(n-1)/Math.max(N-1,1)*(W-p-10),
    Y=v=>H-p-L(v)/mx*(H-p-15);
    g.fillStyle='#8ab';
    g.font='12px sans-serif';
    g.strokeStyle='#345';
    g.lineWidth=1;
    g.beginPath();
    g.moveTo(p,10);
    g.lineTo(p,H-p);
    g.lineTo(W-10,H-p);
    g.stroke();
    g.fillText('n (kirish hajmi) →',W-130,H-p+16);
    g.fillText('operatsiyalar soni (log shkala)',p+6,14);
    C.fs.forEach(([nm,f,col],i)=>{
      g.strokeStyle=col;g.lineWidth=2;g.beginPath();let first=1;for(let n=1;n<=N+1e-9;n+=Math.max((N-1)/300,.05)){
        const x=X(n),y=Y(f(n));first?g.moveTo(x,y):g.lineTo(x,y);first=0
      }
      g.stroke();g.fillStyle=col;g.fillRect(p+10+i*105,H-14,10,10);g.fillStyle='#bcd';g.fillText(nm,p+24+i*105,H-5)
    });
    if(hn){
      g.strokeStyle='#fff8';
      g.beginPath();
      g.moveTo(X(hn),10);
      g.lineTo(X(hn),H-p);
      g.stroke()
    }
    
  },
  table(n){
    return'<table><tr><th>Sinf</th><th>f(n), n='+n+'</th></tr>'+C.fs.map(f=>`<tr><td style="color:${f[2]}">${f[0]}</td><td>${C.fmt(f[1](n))}</td></tr>`).join('')+'</table>'
  }
  
};
// ===== Original script section 4 =====
// ==================================================
// 5-BO‘LIM: TIME RACE — algoritmlarning qadamlarini animatsiyada ko‘rsatish.
// ==================================================
const V={
  gens:{
    bubble:function*(a){
      for(let i=0;i<a.length-1;i++)for(let j=0;j<a.length-1-i;j++){
        yield['c',j,j+1];
        if(a[j]>a[j+1]){
          sw(a,j,j+1);
          yield['s',j,j+1]
        }
        
      }
      
    },
    selection:function*(a){
      for(let i=0;i<a.length-1;i++){
        let m=i;
        for(let j=i+1;j<a.length;j++){
          yield['c',j,m];
          if(a[j]<a[m])m=j
        }
        if(m!==i){
          sw(a,i,m);
          yield['s',i,m]
        }
        
      }
      
    },
    insertion:function*(a){
      for(let i=1;i<a.length;i++)for(let j=i;j>0;j--){
        yield['c',j-1,j];
        if(a[j-1]>a[j]){
          sw(a,j-1,j);
          yield['s',j-1,j]
        }
        else break
      }
      
    },
    merge:function*(a){
      const t=a.slice();
      function*m(l,r){
        if(r-l<2)return;
        const k=(l+r)>>1;
        yield*m(l,k);
        yield*m(k,r);
        let i=l,
        j=k,
        p=l;
        while(i<k&&j<r){
          yield['c',i,j];
          t[p++]=a[i]<=a[j]?a[i++]:a[j++]
        }
        while(i<k)t[p++]=a[i++];
        while(j<r)t[p++]=a[j++];
        for(p=l;p<r;p++){
          a[p]=t[p];
          yield['s',p,p]
        }
        
      }
      yield*m(0,a.length)
    },
    quick:function*(a){
      function*q(l,r){
        if(l>=r)return;
        const p=a[r];
        let i=l;
        for(let j=l;j<r;j++){
          yield['c',j,r];
          if(a[j]<p){
            sw(a,i,j);
            yield['s',i,j];
            i++
          }
          
        }
        sw(a,i,r);
        yield['s',i,r];
        yield*q(l,i-1);
        yield*q(i+1,r)
      }
      yield*q(0,a.length-1)
    },
    heap:function*(a){
      function*f(i,n){
        for(;;){
          const l=2*i+1,
          r=l+1;
          let m=i;
          if(l<n){
            yield['c',l,m];
            if(a[l]>a[m])m=l
          }
          if(r<n){
            yield['c',r,m];
            if(a[r]>a[m])m=r
          }
          if(m===i)return;
          sw(a,i,m);
          yield['s',i,m];
          i=m
        }
        
      }
      const n=a.length;
      for(let i=(n>>1)-1;i>=0;i--)yield*f(i,n);
      for(let e=n-1;e>0;e--){
        sw(a,0,e);
        yield['s',0,e];
        yield*f(0,e)
      }
      
    }
    
  },
  ms:{
    slow:120,
    normal:30,
    fast:4
  },
  st:[],
  t:null,
  win:null,
  mount(){
    const g=document.getElementById('raceGrid');
    g.innerHTML=Object.keys(V.gens).map(k=>`<div class="card"><div class="rh"><b style="font-size:1em">${A.sorts[k].name}</b><span id="o_${k}">0 amal</span></div><canvas id="c_${k}" width="300" height="130"></canvas></div>`).join('')
  },
  init(){
    V.stop();
    V.mount();
    const base=rnd(40,Date.now()%9973+1).map(v=>v%100+1);
    V.win=null;
    document.getElementById('winner').textContent='';
    V.st=Object.keys(V.gens).map(k=>{
      const a=base.slice();return{
        k,a,g:V.gens[k](a),ops:0,done:0,hl:null
      }
      
    });
    V.draw()
  },
  tick(){
    let all=1;
    for(const s of V.st){
      if(s.done)continue;
      const r=s.g.next();
      if(r.done){
        s.done=1;
        s.hl=null;
        if(!V.win){
          V.win=s.k;
          document.getElementById('winner').textContent='🏆 G‘olib: '+A.sorts[s.k].name+' ('+s.ops+' amal)'
        }
        
      }
      else{
        s.ops++;
        s.hl=r.value;
        all=0
      }
      if(!s.done)all=0
    }
    V.draw();
    if(all)V.stop()
  },
  draw(){
    for(const s of V.st){
      const cv=document.getElementById('c_'+s.k),
      g=cv.getContext('2d'),
      w=cv.width/s.a.length;
      g.clearRect(0,0,cv.width,cv.height);
      s.a.forEach((v,i)=>{
        g.fillStyle=s.done?'#0f8':s.hl&&(i===s.hl[1]||i===s.hl[2])?(s.hl[0]==='s'?'#f36':'#fc0'):'#0af';g.fillRect(i*w+1,cv.height-v*1.2,w-2,v*1.2)
      });
      document.getElementById('o_'+s.k).textContent=s.ops+' amal'+(s.done?' ✓':'')
    }
    
  },
  start(sp){
    V.stop();
    V.t=setInterval(()=>V.tick(),V.ms[sp])
  },
  stop(){
    clearInterval(V.t);
    V.t=null
  }
  
};
// ===== Original script section 5 =====
// ==================================================
// 6-BO‘LIM: HISOBOT EKSPORTI — CSV va HTML hisobotlarini yaratish.
// ==================================================
const R={
  csv(rows){
    return'Algorithm,Input Size,Case,Time (ms),Comparisons,Swaps,Estimated Memory (bytes),Complexity,Correct\n'+rows.filter(r=>!r.skip).map(r=>[r.name,r.n,r.kind,r.ms.toFixed(3),r.c,r.s,r.mem,'"'+r.cx+'"',r.ok].join(',')).join('\n')
  },
  html(rows){
    const ok=rows.filter(r=>!r.skip),
    mx=Math.max(...ok.map(r=>r.ms),1e-6),
    f=ok.slice().sort((a,b)=>a.ms-b.ms)[0];
    return`<!DOCTYPE html><meta charset="utf-8"><title>ALGORITHM ARENA hisobot</title><body style="font-family:sans-serif;max-width:800px;margin:auto"><h1>ALGORITHM ARENA — Benchmark hisoboti</h1><p>Sana: ${new Date().toLocaleString()}</p><table border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Algoritm<th>n<th>Holat<th>Vaqt (ms)<th>Taqqoslash<th>Almashish<th>Estimated Memory (B)<th>Nazariy<th>To‘g‘ri</tr>${ok.map(r=>`<tr><td>${
      r.name
    }
    <td>${
      r.n
    }
    <td>${
      r.kind
    }
    <td>${
      r.ms.toFixed(3)
    }
    <td>${
      r.c
    }
    <td>${
      r.s
    }
    <td>${
      r.mem
    }
    <td>${
      r.cx
    }
    <td>${
      r.ok?'✓':'✗'
    }
    </tr>`).join('')}</table><h2>Grafik (vaqt)</h2><svg width="700" height="${ok.length*28+10}">${ok.map((r,i)=>`<rect x="150" y="${i*28+5}" width="${Math.max(r.ms/mx*520,2)}" height="20" fill="#27a"/><text x="0" y="${i*28+20}" font-size="13">${
      r.name
    }
    </text>`).join('')}</svg><h2>Xulosa</h2><p>${f?`Eng tez: <b>${
      f.name
    }
    </b> (${
      f.ms.toFixed(3)
    }
    ms, n=${
      f.n
    }). `:''}Xotira qiymatlari hisoblangan taxmin (Estimated Memory) bo‘lib, real o‘lchov emas. Vaqt 3 ta o‘lchovning medianasi.</p>

</body>`
  },
  save(name,text,type){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{
      type
    }));
    a.download=name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  
};
// ===== Original script section 6 =====
const G=id=>document.getElementById(id);
const ALL={
  ...A.sorts,
  ...A.other
};
// ==================================================
// 7-BO‘LIM: EXPLORER — algoritm vazifasi, afzalligi va psevdokodi.
// ==================================================
const EX={
  linear:['Massivda elementni birma-bir qidiradi','for i in 0..n-1: if a[i]==t return i; return -1','+ oddiy, tartib shart emas; − katta n da sekin','Kichik yoki tartiblanmagan massiv'],
  binary:['Tartiblangan massivni yarmiga bo‘lib qidiradi','l=0,r=n-1; while l<=r: m=(l+r)/2; if a[m]==t return m; elif a[m]<t l=m+1 else r=m-1','+ juda tez O(log n); − tartiblangan massiv kerak','Katta tartiblangan ma’lumot'],
  bubble:['Qo‘shni elementlarni almashtirib saralaydi','repeat: for j: if a[j]>a[j+1] swap; until no swaps','+ oddiy, stable; − O(n²)','Ta’lim, deyarli tartiblangan kichik massiv'],
  selection:['Har qadamda minimumni topib joyiga qo‘yadi','for i: m=argmin a[i..n]; swap(a[i],a[m])','+ kam almashish (≤n−1); − doim O(n²)','Yozish qimmat bo‘lganda'],
  insertion:['Har elementni tartiblangan qismga joylashtiradi','for i=1..n-1: k=a[i]; kattalarni o‘ngga siljit; k ni qo‘y','+ deyarli tartiblangan uchun tez, stable; − o‘rtacha O(n²)','Kichik yoki deyarli tartiblangan ma’lumot'],
  merge:['Ikkiga bo‘lib, saralab, birlashtiradi (divide & conquer)','mergesort(l,r): if r-l<2 return; mid; sort(l,mid); sort(mid,r); merge','+ kafolatlangan Θ(n log n), stable; − O(n) qo‘shimcha xotira','Katta ma’lumot, barqarorlik kerak'],
  quick:['Pivot atrofida bo‘lib saralaydi','partition(pivot); quicksort(chap); quicksort(o‘ng)','+ amalda tez, deyarli in-place; − eng yomon O(n²)','Umumiy maqsadli saralash'],
  heap:['Heap (uyum) yordamida saralaydi','max-heap qur; takrorla: ildiz↔oxirgi, sift-down','+ kafolatlangan O(n log n), O(1) xotira; − stable emas','Xotira cheklangan, kafolat kerak'],
  fibR:['F(n)=F(n−1)+F(n−2) ni to‘g‘ridan-to‘g‘ri rekursiya bilan hisoblaydi','fib(n): if n<2 return n; return fib(n-1)+fib(n-2)','+ ta’rifga mos; − eksponensial, takroriy hisob','Faqat o‘qitish uchun'],
  fibI:['Ikki o‘zgaruvchi bilan sikl orqali hisoblaydi','a=0,b=1; n marta: (a,b)=(b,a+b); return a','+ O(n), O(1) xotira','Oddiy va samarali'],
  fibD:['Memoizatsiya: hisoblangan qiymatlarni saqlaydi','memo={}; fib(n): agar memo da bor — qaytar; memo[n]=fib(n-1)+fib(n-2)','+ O(n), takrorlanmaydi; − O(n) xotira','Qism masalalar takrorlanganda']
};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
G('exA').innerHTML=Object.entries(ALL).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
function ex(){
  const k=G('exA').value,
  a=ALL[k],
  e=EX[k];
  G('exO').innerHTML=`<div class="card"><p><b>Vazifa:</b> ${e[0]}</p><p><b>Vaqt:</b> ${a.time}${a.best?' | <b>Best:</b> '+a.best:''} &nbsp; <b>Xotira:</b> ${a.space}</p><p><b>Afzallik / kamchilik:</b> ${e[2]}</p><p><b>Qachon ishlatiladi:</b> ${e[3]}</p><p><b>Psevdokod:</b></p><pre>${esc(e[1])}</pre><p><b>JavaScript kodi (haqiqiy implementatsiya):</b></p><pre style="overflow:auto;white-space:pre-wrap">${esc(a.run.toString())}</pre></div>`
}
G('exA').onchange=ex;
ex();
// ==================================================
// 8-BO‘LIM: MEMORY ANALYZER — qo‘shimcha xotira va rekursiya chuqurligi.
// ==================================================
// Memory
G('mRun').onclick=()=>{
  const n=+G('mN').value;
  if(!Number.isInteger(n)||n<1||n>1e6){
    G('mO').innerHTML='<p class="bad">1 ≤ n ≤ 1 000 000 (butun son)</p>';
    return
  }
  
  const lg=Math.ceil(Math.log2(n+1)),
  dep={
    merge:lg,
    quick:'stek (iterativ): o‘rtacha ~log n, eng yomon n',
    heap:0,
    bubble:0,
    selection:0,
    insertion:0
  };
  let t='<table><tr><th>Algoritm<th>Space<th>Tur<th>Qo‘shimcha elementlar<th>Estimated Memory<th>Rekursiya chuqurligi</tr>'+Object.entries(A.sorts).map(([k,v])=>`<tr><td>${v.name}<td>${v.space}<td>${v.aux(n)?'Auxiliary-space':'In-place'}<td>${v.aux(n)}<td>~${v.aux(n)*8} B<td>${dep[k]}</tr>`).join('')+'</table>';
  const m=Math.min(n,30);
  t+=`<h3>Fibonacci (n=${m}, haqiqiy hisoblangan)</h3><table><tr><th>Variant<th>Chaqiruvlar/qadamlar<th>Chuqurlik<th>Space</tr>`+['fibR','fibI','fibD'].map(k=>{
    const r=A.other[k].run(m);return`<tr><td>${A.other[k].name}<td>${r.c}<td>${r.depth}<td>${A.other[k].space}</tr>`
  }).join('')+'</table>';
  if(performance.memory)t+=`<p>Real o‘lchov (Chrome JS heap): ${(performance.memory.usedJSHeapSize/1048576).toFixed(1)} MB — butun sahifa bo‘yicha, alohida algoritm uchun emas.</p>`;
  G('mO').innerHTML=t
};
// ==================================================
// 9-BO‘LIM: BIG-O NAZARIYASI — O, Ω, Θ sinflari va misollar.
// ==================================================
// Theory
const TH=[['O(1)','f(n)=c','n ga bog‘liq emas','a[i]','Kitobning 1-sahifasini ochish','Indeks, hash qidiruv'],['O(log n)','log₂n','Har qadamda masala yarmiga kamayadi','while(l<=r){m=(l+r)>>1;…}','Lug‘atdan so‘z qidirish','Binary search, balanslangan daraxt'],['O(n)','c·n','Har elementga bir marta tegadi','for(i<n) s+=a[i]','Qatordagi hammani sanash','Linear search, yig‘indi'],['O(n log n)','n·log₂n','Bo‘l va hukmronlik qil','mergeSort(a)','Kartalarni guruhlab saralash','Merge/Heap sort'],['O(n²)','c·n²','Ichma-ich ikki sikl','for i: for j:','Barcha juftlar qo‘l siqishi','Bubble/Selection, kichik n'],['O(n³)','c·n³','Uch qavatli sikl','for i,j,k: C[i][j]+=A[i][k]*B[k][j]','3D to‘rning barcha katakchalari','Matritsa ko‘paytirish, Floyd–Warshall'],['O(2ⁿ)','2ⁿ','Qism to‘plamlar / ikkilik rekursiya','fib(n-1)+fib(n-2)','Har qadamda ikki yo‘ldan tanlash','Subset-sum brute force'],['O(n!)','n!=1·2·…·n','Barcha o‘rin almashtirishlar','permute(a)','Kommivoyajyor: barcha marshrutlar','Juda kichik n (≤10)']];
G('th').innerHTML='<table><tr><th>Sinf<th>Matematik ifoda<th>Tushuntirish<th>Kod<th>Real misol<th>Qayerda<th>n=10 da</tr>'+TH.map((r,i)=>`<tr><td>${r[0]}<td>${r[1]}<td>${r[2]}<td><code>${esc(r[3])}</code><td>${r[4]}<td>${r[5]}<td>${C.fmt(C.fs[i]?C.fs[i][1](10):3628800)}</tr>`).join('')+'</table><canvas id="thc" width="700" height="260"></canvas>';
C.draw(G('thc'),30,0);
// ==================================================
// 10-BO‘LIM: TEST — savollar, javob tekshiruvi va yakuniy natija.
// ==================================================
// Quiz
const Q=[['Big-O nimani ifodalaydi?',['Yuqori asimptotik chegara','Quyi chegara','Aniq tartib','O‘rtacha vaqt'],0,'O — yuqori chegara: f≤c·g.'],['Big-Ω nimani ifodalaydi?',['Yuqori chegara','Quyi chegara','Aniq tartib','Xotira'],1,'Ω — quyi chegara: f≥c·g.'],['Big-Θ qachon o‘rinli?',['Faqat O bo‘lsa','Faqat Ω bo‘lsa','O va Ω birga','Hech qachon'],2,'Θ = O va Ω bir vaqtda.'],['Binary Search murakkabligi?',['O(n)','O(log n)','O(n²)','O(1)'],1,'Har qadam massivni yarmiga qisqartiradi.'],['Linear Search eng yomon holati?',['O(1)','O(log n)','O(n)','O(n²)'],2,'Element oxirida yoki yo‘q.'],['Binary Search sharti?',['Massiv tartiblangan','Massiv juft uzunlikda','Elementlar noyob','Hech narsa'],0,'Yarmini tashlab yuborish uchun tartib kerak.'],['Bubble Sort o‘rtacha holati?',['Θ(n)','Θ(n log n)','Θ(n²)','Θ(2ⁿ)'],2,'≈ n²/4 almashish, n²/2 taqqoslash.'],['Optimallashtirilgan Bubble Sort best case?',['Ω(n)','Ω(n²)','Ω(1)','Ω(log n)'],0,'Tartiblangan massivda bitta o‘tish yetadi.'],['Selection Sort almashishlari soni?',['≤ n−1','n²','n log n','2ⁿ'],0,'Har o‘tishda ko‘pi bilan bitta almashish.'],['Insertion Sort best case?',['O(n²)','O(n)','O(log n)','O(1)'],1,'Tartiblangan kirishda siljish yo‘q.'],['Merge Sort vaqti har holatda?',['Θ(n²)','Θ(n)','Θ(n log n)','Θ(log n)'],2,'T(n)=2T(n/2)+n.'],['Merge Sort xotira murakkabligi?',['O(1)','O(log n)','O(n)','O(n²)'],2,'Birlashtirish uchun yordamchi massiv.'],['Quick Sort eng yomon holati?',['O(n log n)','O(n²)','O(n)','O(2ⁿ)'],1,'Pivot har doim eng kichik/katta bo‘lsa.'],['Quick Sort o‘rtacha holati?',['O(n²)','O(n)','O(n log n)','O(log n)'],2,'Bo‘linish taxminan muvozanatli.'],['Heap Sort qo‘shimcha xotirasi?',['O(n)','O(1)','O(log n) rekursiya','O(n²)'],1,'In-place saralaydi.'],['Heap Sort vaqti?',['O(n log n)','O(n²)','O(n)','O(2ⁿ)'],0,'n ta chiqarish × log n sift-down.'],['Rekursiv Fibonacci vaqti?',['O(n)','O(log n)','Taxminan O(2ⁿ)','O(n²)'],2,'Chaqiruvlar daraxti eksponensial o‘sadi.'],['Iterativ Fibonacci vaqti?',['O(2ⁿ)','O(n)','O(log n)','O(n²)'],1,'Bitta sikl, n qadam.'],['DP (memoizatsiya) nimani oldini oladi?',['Takroriy hisoblashni','Xotirani','Rekursiyani','Xatolarni'],0,'Qism masala natijasi saqlanadi.'],['Rekursiv Fibonacci stek chuqurligi?',['O(1)','O(log n)','O(n)','O(2ⁿ)'],2,'Eng uzun shox F(n)→F(1), n qadam.'],['Qaysi biri O(1)?',['Massiv elementini indeks bo‘yicha olish','Massivni saralash','Linear Search','Matritsa ko‘paytirish'],0,'Indeks bo‘yicha kirish doimiy vaqt.'],['n=1024 uchun log₂n?',['5','10','32','100'],1,'2¹⁰=1024.'],['Katta n da qaysi tez o‘sadi?',['n log n','n²','n','log n'],1,'n² > n log n.'],['Katta n da qaysi katta?',['n³','2ⁿ','n²','n log n'],1,'Eksponensial har qanday ko‘phaddan tez o‘sadi.'],['Space complexity nima?',['Qo‘shimcha ishlatiladigan xotira','Kod uzunligi','Ishlash vaqti','Disk hajmi'],0,'Kirishdan tashqari xotira hajmi.'],['In-place algoritm nima?',['O(1) qo‘shimcha xotira ishlatadi','Rekursiv','Tezkor','Barqaror'],0,'Kirish massivi ichida ishlaydi.'],['Qaysi saralash barqaror (stable)?',['Heap Sort','Merge Sort','Quick Sort (odatda)','Selection Sort (odatda)'],1,'Teng elementlar tartibini saqlaydi.'],['3n²+5n+2 =',['Θ(n)','Θ(n²)','Θ(n³)','Θ(1)'],1,'Eng katta had n².'],['f(n)=O(g(n)) ta’rifi?',['∃c,n₀: f(n)≤c·g(n), n≥n₀','f(n)=g(n)','f(n)≥g(n)','f(n)<n'],0,'Yuqori chegara ta’rifi.'],['O(n!) qaysi masalaga xos?',['Barcha marshrutlarni tekshirish (kommivoyajyor)','Binary Search','Merge Sort','Massiv indeksi'],0,'Permutatsiyalar soni n!.']];
let qi=0,
qs=0,
qw=[];
function qshow(){
  const z=G('qz');
  if(qi>=Q.length){
    const p=Math.round(qs/Q.length*100);
    z.innerHTML=`<div class="card"><h3>Natija: ${qs}/${Q.length} — ${p}%</h3>${qw.length?'<p>Xatolar tahlili:</p>'+qw.map(i=>`<p class="bad">• ${
      Q[i][0]
    }
    <br><span class="ok">To‘g‘ri: ${
      Q[i][1][Q[i][2]]
    }
    </span> — ${
      Q[i][3]
    }
    </p>`).join(''):'<p class="ok">Xato yo‘q!</p>'}<button id="qr">Qayta boshlash</button></div>`;
    G('qr').onclick=()=>{
      qi=qs=0;
      qw=[];
      qshow()
    };
    return
  }
  
  const q=Q[qi];
  z.innerHTML=`<div class="card"><p>${qi+1}/${Q.length}. <b>${q[0]}</b></p>${q[1].map((o,i)=>`<button data-i="${i}" style="display:block;width:100%;text-align:left">${
    o
  }
  </button>`).join('')}<div id="qf"></div></div>`;
  z.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i;z.querySelectorAll('button[data-i]').forEach(x=>x.disabled=true);const ok=i===q[2];if(ok)qs++;else qw.push(qi);b.style.borderColor=ok?'#0f8':'#f36';G('qf').innerHTML=`<p class="${ok?'ok':'bad'}">${ok?'✓ To‘g‘ri':'✗ Noto‘g‘ri'}. ${q[3]}</p><button id="qn">${qi+1<Q.length?'Keyingi':'Natija'}</button>`;G('qn').onclick=()=>{
      qi++;qshow()
    }
    
  })
}
qshow();
// ==================================================
// 11-BO‘LIM: INTERFEYS VA ALGORITHM LAB — menyu, boshqaruv va laboratoriya hodisalari.
// ==================================================
// ===== Original script section 7 =====
const $=s=>document.querySelector(s),
secs=[...document.querySelectorAll('main>section')];
const ICON={
  'Algorithm Lab':'🧪',
  'Benchmark Arena':'🏁',
  'Complexity Graph':'📈',
  'Time Race':'🏎️',
  'Explorer':'🔍',
  'Memory Analyzer':'💾',
  'Big-O Teoriya':'📐',
  'Test':'📝',
  'Function Analyzer':'ƒ',
  'Loop Analyzer':'🔁',
  'Growth Comparator':'⚖️',
  'Diskret tuzilmalar':'🧮',
  'Empirik Tahlil':'📊'
};
$('#nav').innerHTML=secs.slice(1).map((s,k)=>`<button data-i="${k+1}"><i>${ICON[s.dataset.t]||'•'}</i>${s.dataset.t}</button>`).join('');
function show(i){
  document.body.classList.toggle('home',i===0);
  secs.forEach((s,j)=>s.hidden=j!==i);
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  if(secs[i].id==='cx')drawC();
  if(i===0)dash();
  window.scrollTo(0,0)
}
$('#nav').onclick=e=>{
  const b=e.target.closest('button');
  if(b)show(+b.dataset.i)
};
const total=Object.keys(A.sorts).length+Object.keys(A.other).length;
function dash(){
  const ok=B.last.filter(r=>!r.skip),
  f=ok.slice().sort((a,b)=>a.ms-b.ms)[0],
  m=ok.slice().sort((a,b)=>a.mem-b.mem)[0];
  $('#stats').innerHTML=[['Algoritmlar soni',total],['Oxirgi benchmark',ok.length?`${ok[0].kind}, n=${ok[0].n}`:'—'],['Eng tez',f?`${f.name} (${f.ms.toFixed(2)} ms)`:'—'],['Eng kam xotira (Estimated)',m?m.name+' ('+m.mem+' B)':'—']].map(x=>`<div class="card">${x[0]}<b>${x[1]}</b></div>`).join('');
  $('#classes').innerHTML=C.fs.map(f=>`<span style="border-color:${f[2]}">${f[0]}</span>`).join('');
  if(B.history.length)$('#hist').innerHTML=B.history.slice(0,8).map(h=>`<div>${h.at} — ${h.kind}, n=${h.n}: ${h.rows.filter(r=>!r.skip).map(r=>r.name).join(', ')}</div>`).join('')
}
// Lab
$('#labAlg').innerHTML=[...Object.entries(A.sorts),...Object.entries(A.other)].map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
$('#labRun').onclick=()=>{
  const k=$('#labAlg').value,
  n=Number($('#labN').value),
  o=$('#labOut');
  if(!Number.isInteger(n)||n<0){
    o.innerHTML='<p class="bad">n butun, manfiy bo‘lmagan son bo‘lsin</p>';
    return
  }
  
  let al,
  r,
  t0,
  row;
  if(A.sorts[k]){
    al=A.sorts[k];
    if(n>50000&&(al.q||al.qk)){
      o.innerHTML='<p class="bad">Brauzer qotmasligi uchun bu algoritmda n ≤ 50000</p>';
      return
    }
    
    if(n>1e6){
      o.innerHTML='<p class="bad">n ≤ 1 000 000</p>';
      return
    }
    
    const a=rnd(n);
    t0=performance.now();
    r=al.run(a);
    const ms=performance.now()-t0;
    let ok=true;
    for(let i=1;i<a.length;i++)if(a[i-1]>a[i]){
      ok=false;
      break
    }
    
    row=[al.name,n,ms.toFixed(3),r.c,r.s,al.time,al.space,ok]
  }
  
  else if(k==='fibR'||k==='fibI'||k==='fibD'){
    al=A.other[k];
    if(n>al.max){
      o.innerHTML=`<p class="bad">Bu variant uchun n ≤ ${al.max} (Number aniqligi / vaqt chegarasi)</p>`;
      return
    }
    
    t0=performance.now();
    r=al.run(n);
    const ms=performance.now()-t0;
    const ref=A.other.fibI.run(n).out;
    row=[al.name,'n='+n+' → F='+r.out,ms.toFixed(3),r.c+' chaqiruv/qadam','chuqurlik '+r.depth,al.time,al.space,r.out===ref]
  }
  
  else{
    al=A.other[k];
    if(n<1||n>1e6){
      o.innerHTML='<p class="bad">1 ≤ n ≤ 1 000 000</p>';
      return
    }
    
    const a=rnd(n).sort((x,y)=>x-y),
    t=a[Math.floor(Math.random()*n)];
    t0=performance.now();
    r=al.run(a,t);
    const ms=performance.now()-t0;
    row=[al.name,n,ms.toFixed(4),r.c,0,al.time,al.space,r.out>=0&&a[r.out]===t]
  }
  
  o.innerHTML=`<table><tr><th>Algoritm<th>Kirish<th>Vaqt (ms)<th>Taqqoslash<th>Almashish<th>Vaqt murakkabligi<th>Xotira murakkabligi<th>To‘g‘riligi</tr><tr><td>${row.slice(0,7).join('<td>')}<td class="${row[7]?'ok':'bad'}">${row[7]?'✓ to‘g‘ri':'✗ xato'}</tr></table>`
};
// Benchmark
$('#bAlgs').innerHTML=Object.entries(A.sorts).map(([k,v])=>`<label><input type="checkbox" value="${k}" checked> ${v.name}</label>`).join('');
function table(rows){
  const ok=rows.filter(r=>!r.skip),
  fm=Math.min(...ok.map(r=>r.ms));
  return'<table><tr><th>Algorithm<th>Input Size<th>Time (ms)<th>Comparisons<th>Swaps/Writes<th>Estimated Memory<th>Complexity<th>OK</tr>'+rows.map(r=>r.skip?`<tr><td>${r.name}<td>${r.n}<td colspan=6 class="bad">o‘tkazib yuborildi (xavfsizlik chegarasi)</tr>`:`<tr class="${r.ms===fm?'best':''}"><td>${r.name}<td>${r.n}<td>${r.ms.toFixed(3)}<td>${r.c}<td>${r.s}<td>~${r.mem} B<td>${r.cx}<td>${r.ok?'✓':'✗'}</tr>`).join('')+'</table>'
}
let busy=0;
$('#bRun').onclick=async()=>{
  if(busy)return;
  const keys=[...document.querySelectorAll('#bAlgs input:checked')].map(i=>i.value),
  n=+$('#bN').value,
  kind=$('#bK').value;
  if(!keys.length){
    alert('Kamida bitta algoritm tanlang');
    return
  }
  
  if((n>=100000||keys.some(k=>A.sorts[k].q&&n>5000))&&!confirm('Katta hajm: test bir necha soniya olishi mumkin. Davom etamizmi?'))return;
  busy=1;
  $('#bRun').textContent='Ishlayapti...';
  await B.run(keys,n,kind,rows=>$('#bOut').innerHTML=table(rows));
  busy=0;
  $('#bRun').textContent='Start benchmark'
};
$('#bCsv').onclick=()=>B.last.length?R.save('benchmark.csv',R.csv(B.last),'text/csv'):alert('Avval benchmark ishga tushiring');
$('#bHtml').onclick=()=>B.last.length?R.save('hisobot.html',R.html(B.last),'text/html'):alert('Avval benchmark ishga tushiring');
// Complexity
let hov=0;
function drawC(){
  const n=+$('#cN').value;
  $('#cNv').textContent=n;
  C.draw($('#cv'),n,hov);
  $('#cInfo').innerHTML=C.table(hov||n)
}
$('#cN').oninput=()=>{
  hov=0;
  drawC()
};
$('#cv').onmousemove=e=>{
  const cv=$('#cv'),
  N=+$('#cN').value,
  r=cv.getBoundingClientRect(),
  x=(e.clientX-r.left)*cv.width/r.width;
  hov=Math.min(N,Math.max(1,Math.round(1+(x-40)/(cv.width-50)*(N-1))));
  drawC()
};
$('#cv').onmouseleave=()=>{
  hov=0;
  drawC()
};
// Race
V.init();
$('#rS').onclick=()=>{
  V.init();
  V.start($('#rSp').value)
};
$('#rP').onclick=V.stop;
$('#rR').onclick=()=>{
  if(!V.t&&V.st.some(s=>!s.done))V.start($('#rSp').value)
};
$('#rX').onclick=V.init;
$('#rSp').onchange=()=>{
  if(V.t)V.start($('#rSp').value)
};
show(0);
// ==================================================
// 12-BO‘LIM: FUNCTION / LOOP / GROWTH ANALYZER — funksiya, sikl va o‘sish tahlili.
// ==================================================
// ===== Original script section 8 =====
(()=>{
  const $=id=>document.getElementById(id);
  // Sonlarni logarifmik ko‘rinishda saqlash: juda katta 2^n va n! qiymatlari Infinity bo‘lib ketmaydi.
  const Z={
    s:0,l:-Infinity
  };
  const num=x=>x===0?Z:{
    s:Math.sign(x),l:Math.log(Math.abs(x))
  };
  const add=(a,b)=>{
    if(!a.s)return b;if(!b.s)return a;
    if(a.s===b.s){
      let m=Math.max(a.l,b.l);return{
        s:a.s,l:m+Math.log(Math.exp(a.l-m)+Math.exp(b.l-m))
      }
      
    }
    
    if(a.l===b.l)return Z;
    let hi=a.l>b.l?a:b,lo=a.l>b.l?b:a;
    return{
      s:hi.s,l:hi.l+Math.log1p(-Math.exp(lo.l-hi.l))
    };
    
  };
  const mul=(a,b)=>!a.s||!b.s?Z:{
    s:a.s*b.s,l:a.l+b.l
  };
  const div=(a,b)=>{
    if(!b.s)throw Error('Nolga bo‘lish mumkin emas');return !a.s?Z:{
      s:a.s*b.s,l:a.l-b.l
    }
    
  };
  const toNum=a=>!a.s?0:a.l>709?Infinity:a.l< -745?0:a.s*Math.exp(a.l);
  const show=a=>{
    if(!a.s)return '0';let e=a.l/Math.LN10,m=Math.pow(10,e-Math.floor(e));return (a.s<0?'-':'')+m.toFixed(4)+' × 10^'+Math.floor(e)
  };
  const parseExpr=(src,n)=>{
    let t=src.replace(/\s+/g,'').replace(/log\s*\(/g,'L(').replace(/sqrt\s*\(/g,'S('),i=0;
    const expr=()=>{
      let v=term();while(t[i]==='+'||t[i]==='-'){
        let op=t[i++],w=term();v=add(v,op==='+'?w:{
          s:-w.s,l:w.l
        })
      }
      return v
    };
    const term=()=>{
      let v=power();while(t[i]==='*'||t[i]==='/'){
        let op=t[i++],w=power();v=op==='*'?mul(v,w):div(v,w)
      }
      return v
    };
    const power=()=>{
      let v=atom();if(t[i]==='^'){
        i++;let w=power(),e=toNum(w);if(!Number.isFinite(e))throw Error('Daraja qiymati juda katta');if(v.s<0&&!Number.isInteger(e))throw Error('Manfiy sonning butun bo‘lmagan darajasi aniqlanmagan');if(!v.s)return e>0?Z:num(1);let sign=v.s<0&&Math.abs(e%2)===1?-1:1;return{
          s:sign,l:v.l*e
        }
        
      }
      return v
    };
    const atom=()=>{
      if(t[i]==='+'){
        i++;return atom()
      }
      if(t[i]==='-'){
        i++;let v=atom();return{
          s:-v.s,l:v.l
        }
        
      }
      
      if(t[i]==='('){
        i++;let v=expr();if(t[i++]!==')')throw Error('Qavs yopilmagan');return v
      }
      
      if(t[i]==='n'){
        i++;return num(n)
      }
      
      if(t[i]==='L'||t[i]==='S'){
        let f=t[i++];if(t[i++]!=='(')throw Error('Funksiya qavsi xato');let v=expr();if(t[i++]!==')')throw Error('Qavs yopilmagan');if(v.s<=0&&f==='L')throw Error('log(n) uchun qiymat musbat bo‘lishi kerak');let x=f==='L'?(v.l/Math.LN2+Math.log2(v.s)):Math.exp(v.l/2)*Math.sqrt(v.s);if(!Number.isFinite(x))throw Error('Funksiya qiymati hisoblanmadi');return num(x)
      }
      
      let m=t.slice(i).match(/^(?:\d+\.?\d*|\.\d+)/);if(!m)throw Error('Ifoda xato. n, son, + - * / ^, log(n), sqrt(n) ishlating');i+=m[0].length;return num(+m[0]);
      
    };
    let v=expr();if(i!==t.length)throw Error('Ifodaning '+t.slice(i)+' qismi tushunilmadi');return {
      s:Math.abs(v.s),l:v.l
    };
    
  };
  const gs={
    one:n=>num(1),log:n=>num(Math.max(1,Math.log2(n))),sqrt:n=>num(Math.sqrt(n)),n:n=>num(n),nlog:n=>num(n*Math.max(1,Math.log2(n))),n2:n=>num(n*n),n3:n=>num(n**3),'2n':n=>({
      s:1,l:n*Math.LN2
    }),fact:n=>({
      s:1,l:(()=>{
        let z=0;for(let i=2;i<=n;i++)z+=Math.log(i);return z
      })()
    })
  };
  const gn={
    one:'1',log:'log₂(n)',sqrt:'√n',n:'n',nlog:'n log₂(n)',n2:'n²',n3:'n³','2n':'2ⁿ',fact:'n!'
  };
  function order(expr){
    const keys=['one','log','sqrt','n','nlog','n2','n3','2n','fact'],N=5000,N2=2500,f1=parseExpr(expr,N),f0=parseExpr(expr,N2);for(const k of keys){
      let r1=f1.l-gs[k](N).l,r0=f0.l-gs[k](N2).l,stable=r1-r0;if(Number.isFinite(stable)&&Math.abs(stable)<.14)return k
    }
    return 'fact'
  }
  
  $('faRun').onclick=()=>{
    const expr=$('faExpr').value,g=$('faG').value,out=$('faOut');
    try{
      let maxLog=-Infinity,minLog=Infinity;
      for(let n=1;n<=5000;n++){
        let f=parseExpr(expr,n),v=gs[g](n);if(!v.s)throw Error('g(n) nol bo‘lishi mumkin emas');if(f.s){
          let r=f.l-v.l;maxLog=Math.max(maxLog,r);minLog=Math.min(minLog,r)
        }
        
      }
      
      if(maxLog===-Infinity)maxLog=0;if(minLog===Infinity)minLog=-Infinity;
      const CLog=Math.max(0,maxLog),C=show({
        s:1,l:CLog
      }),c=minLog===-Infinity?'0':show({
        s:1,l:minLog
      });
      let dom=order(expr),same=dom===g;
      out.innerHTML=`<div class="cards"><div class="card">Taxminiy yetakchi tartib<b>Θ(${gn[dom]})</b></div><div class="card">Big-O guvohi C<b>${C}</b></div><div class="card">Boshlanish n₀<b>1*</b></div><div class="card">Tanlangan g(n)<b>${gn[g]}</b></div></div><p class="${same?'ok':'bad'}">${same?'Tanlangan g(n) funksiyaning yetakchi tartibiga mos keladi.':'Tanlangan g(n) yetakchi tartibga mos kelmasligi mumkin.'}</p><p><b>Tekshiruv:</b> 1 ≤ n ≤ 5000 oralig‘ida f(n) ≤ C · ${gn[g]} sharti logarifmik hisoblash orqali tekshirildi. C qiymati oddiy son chegarasidan oshsa ham hisoblash davom etadi.</p><p><b>Big-Ω:</b> ushbu oraliqdagi eng kichik nisbat ≈ ${c}. <b>Big-Θ</b> faqat yuqori va quyi chegaralar bir xil g(n) tartibida isbotlanganda yoziladi.</p><p class="muted">* n₀=1 — tanlangan chekli tekshiruv oralig‘ida ishlatilgan guvoh. Bu barcha n uchun formal matematik isbot emas. Juda katta sonlar logarifmik ko‘rinishda hisoblanadi.</p>`;
      
    }
    catch(e){
      out.innerHTML='<p class="bad">'+e.message+'</p>'
    }
    
    
  };
  $('faSamples').innerHTML=['3*n^2 + 5*n + 7','7*n^3 - 2*n^2 + 4*n + 1','100*n + 1000','n^2 + n*log(n)','2^n','n^3 + 2^n'].map(x=>`<button data-ex="${x}">${x}</button>`).join('');
  $('faSamples').onclick=e=>{
    if(e.target.dataset.ex){
      $('faExpr').value=e.target.dataset.ex;$('faRun').click()
    }
    
  };
  function loopCalc(type,n){
    switch(type){
      case'one':return[n,'Θ(n)'];case'two':return[n*n,'Θ(n²)'];case'triangle':return[n*(n+1)/2,'Θ(n²)'];case'double':return[Math.ceil(Math.log2(n))+1,'Θ(log n)'];case'half':return[Math.floor(Math.log2(n))+1,'Θ(log n)'];case'three':return[n**3,'Θ(n³)'];case'nestedlog':return[n*Math.ceil(Math.log2(n)),'Θ(n log n)']
    }
    
  }
  
  $('laRun').onclick=()=>{
    let n=Math.max(1,Math.min(100000,Math.floor(+$('laN').value)||1)),[count,theta]=loopCalc($('laType').value,n);$('laOut').innerHTML=`<div class="cards"><div class="card">Asosiy amal soni<b>${count.toLocaleString()}</b></div><div class="card">Vaqt murakkabligi<b>${theta}</b></div></div><p>Hisoblash: ${$('laType').selectedOptions[0].text}; n = ${n}. ${$('laType').value==='triangle'?'1 + 2 + ... + n = n(n+1)/2.':$('laType').value==='double'?'i har safar 2 ga ko‘payadi: 2ᵏ ≥ n, demak k = ⌈log₂ n⌉.':$('laType').value==='half'?'i har safar 2 ga bo‘linadi, qadamlar soni log₂ n tartibida.':'Sikl takrorlanishlari formulaga ko‘ra hisoblandi.'}</p>`
  };
  const growth=[['1',n=>num(1)],['log₂ n',n=>num(Math.log2(n))],['√n',n=>num(Math.sqrt(n))],['n',n=>num(n)],['n log n',n=>num(n*Math.log2(n))],['n²',n=>num(n*n)],['n³',n=>num(n**3)],['2ⁿ',n=>({
    s:1,l:n*Math.LN2
  })],['n!',n=>gs.fact(n)]];
  $('gcRun').onclick=()=>{
    let n=Math.max(2,Math.min(100000,+$('gcN').value||2));$('gcOut').innerHTML='<table><tr><th>Funksiya<th>Qiymat n='+n+'</tr>'+growth.map(([k,f])=>{
      let v=f(n);return`<tr><td>${k}<td>${v.l/Math.LN10>12?show(v):toNum(v).toLocaleString()}</tr>`
    }).join('')+'</table><p class="muted">Katta qiymatlar logarifmik ko‘rinishda ko‘rsatiladi; shu sababli 2ⁿ va n! uchun Infinity xatosi yuz bermaydi.</p>'
  };
  $('faRun').click();$('laRun').click();$('gcRun').click();
  
})();
// ==================================================
// 13-BO‘LIM: DISKRET MATEMATIKA VA BOSH SAHIFA — Master teoremasi, induksiya va animatsiya.
// ==================================================
// ===== Original script section 9 =====
(()=>{
  const g=id=>document.getElementById(id);
  const DS={
    'Algorithm Lab':'Algoritmni tanlab, haqiqiy ishga tushiring','Benchmark Arena':'Bir xil ma’lumotda algoritmlar musobaqasi','Complexity Graph':'O(1)…2ⁿ grafiklari, interaktiv','Time Race':'Saralash algoritmlarining vizual poygasi','Explorer':'Psevdokod, kod, afzallik va kamchiliklar','Memory Analyzer':'Xotira va rekursiya chuqurligi','Big-O Teoriya':'O, Ω, Θ va 8 ta murakkablik sinfi','Test':'30 savollik bilim testi','Function Analyzer':'f(n) uchun C va n₀ guvohlari','Loop Analyzer':'Sikl operatsiyalarini sanash','Growth Comparator':'O‘sish tartiblarini solishtirish','Diskret tuzilmalar':'Rekurrensiya, Master teoremasi, induksiya','Empirik Tahlil':'Real o‘lchov: T(n) grafigi, c₁/c₂ tasma, Ω|Θ|O jadvali'
  };
  g('mods').innerHTML=secs.slice(1).map((s,i)=>`<button class="mod" data-i="${i+1}"><i>${ICON[s.dataset.t]||'•'}</i><b>${s.dataset.t}</b><span>${DS[s.dataset.t]||''}</span></button>`).join('');
  g('mods').onclick=e=>{
    const b=e.target.closest('button');if(b)show(+b.dataset.i)
  };g('cta').onclick=()=>show(1);g('homeBtn').onclick=()=>show(0);
  const F=['T(n) = 2T(n/2) + n  ⇒  Θ(n log n)','Σ i = n(n+1)/2  ⇒  Θ(n²)','F(n) = F(n−1) + F(n−2)  ⇒  O(2ⁿ)','|P(S)| = 2ⁿ  — qism to‘plamlar soni','n! — o‘rin almashtirishlar soni','f(n)=O(g(n)) ⇔ ∃c,n₀: f(n) ≤ c·g(n)','log₂(n!) = Θ(n log n)'];let fi=0;const tk=g('tick');const nf=()=>{
    tk.style.opacity=0;setTimeout(()=>{
      tk.textContent=F[fi++%F.length];tk.style.opacity=1
    },400)
  };nf();setInterval(nf,3600);
  const cv=g('heroCv'),cx=cv.getContext('2d');let st=null,wait=0;
  function reset(){
    const ks=Object.keys(V.gens),k=ks[Math.floor(Math.random()*ks.length)],a=rnd(56,Math.floor(Math.random()*9973)+1).map(v=>v%100+1);st={
      k,a,g:V.gens[k](a),ops:0,done:0,hl:null
    }
    
  }
  
  function frame(){
    requestAnimationFrame(frame);if(!document.body.classList.contains('home'))return;const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){
      cv.width=w;cv.height=h
    }
    if(!st)reset();
    if(!st.done){
      for(let q=0;q<3;q++){
        const r=st.g.next();if(r.done){
          st.done=1;st.hl=null;wait=70;break
        }
        st.ops++;st.hl=r.value
      }
      
    }
    else if(--wait<=0)reset();
    cx.clearRect(0,0,w,h);const bw=w/st.a.length;st.a.forEach((v,i)=>{
      const bh=v/100*h*.8;cx.fillStyle=st.done?'#0f8':st.hl&&(i===st.hl[1]||i===st.hl[2])?(st.hl[0]==='s'?'#f36':'#fc0'):'#1a8cff';cx.fillRect(i*bw+1,h-bh,bw-2,bh)
    });cx.fillStyle='#bcd';cx.font='13px monospace';cx.fillText(A.sorts[st.k].name+' · '+st.ops+' amal',Math.max(w-230,10),22)
  }
  
  frame();
  function run(){
    const a=+g('dsA').value,b=+g('dsB').value,k=+g('dsK').value,o=g('dsOut');
    if(!Number.isInteger(a)||a<1||a>10||!Number.isInteger(b)||b<2||b>10||!(k>=0&&k<=4)){
      o.innerHTML='<p class="bad">a: 1..10 butun, b: 2..10 butun, k: 0..4</p>';return
    }
    
    const e=Math.log(a)/Math.log(b);let cs,th,gf;
    if(Math.abs(e-k)<1e-9){
      cs='2-hol: log_b a = k';th='Θ(n^'+k+' log n)';gf=n=>n**k*Math.log2(n)
    }
    else if(e>k){
      cs='1-hol: log_b a > k';th='Θ(n^'+e.toFixed(3)+')';gf=n=>n**e
    }
    else{
      cs='3-hol: log_b a < k';th='Θ(n^'+k+')';gf=n=>n**k
    }
    
    let T=1,rows='';const J=Math.min(10,Math.floor(9/Math.log10(b)));
    for(let j=0;j<=J;j++){
      const n=b**j;if(j)T=a*T+n**k;rows+=`<tr><td>${j}<td>${n}<td>${C.fmt(T)}<td>${j?(T/gf(n)).toFixed(3):'—'}</tr>`
    }
    
    o.innerHTML=`<div class="cards"><div class="card">Rekurrensiya<b style="font-size:1.1em">T(n)=${a}·T(n/${b})+n^${k}</b></div><div class="card">log_b a = ${e.toFixed(3)}<b style="font-size:1.1em">${cs}</b></div><div class="card">Natija<b>${th}</b></div></div><table><tr><th>j<th>n = ${b}^j<th>T(n)<th>T(n)/g(n)</tr>${rows}</table>`
  }
  
  g('dsRun').onclick=run;g('dsPre').innerHTML=[['Merge Sort',2,2,1],['Binary Search',1,2,0],['Karatsuba',3,2,1],['Strassen',7,2,2]].map(p=>`<button data-p="${p.slice(1)}">${p[0]}</button>`).join('');
  g('dsPre').onclick=e=>{
    const p=e.target.dataset.p;if(p){
      [g('dsA').value,g('dsB').value,g('dsK').value]=p.split(',');run()
    }
    
  };run();
  const lf=n=>{
    let s=0;for(let i=2;i<=n;i++)s+=Math.log2(i);return s
  };
  g('dsTbl').innerHTML='<table><tr><th>n<th>log₂(n!)<th>n·log₂n<th>nisbat</tr>'+[10,100,1000,10000].map(n=>{
    const a=lf(n),b=n*Math.log2(n);return`<tr><td>${n}<td>${a.toFixed(1)}<td>${b.toFixed(1)}<td>${(a/b).toFixed(3)}</tr>`
  }).join('')+'</table>';
  
})();
// ===== Original script section 10 =====
(()=>{
  const g=id=>document.getElementById(id),lg=Math.log10,now=()=>performance.now(),tick=()=>new Promise(r=>setTimeout(r));
  // EMPIRIK TAHLIL: haqiqiy vaqt o‘lchovlari, grafik va c₁/c₂ chegaralari.\nconst GF={'1':n=>1,log:n=>Math.log2(Math.max(n,2)),n:n=>n,nlog:n=>n*Math.log2(Math.max(n,2)),n2:n=>n*n,phi:n=>Math.pow(1.618034,n)};
  const GN={
    '1':'1',log:'log n',n:'n',nlog:'n log n',n2:'n²',phi:'φⁿ'
  },PF={
    best:'Ω',average:'Θ',worst:'O'
  },CI={
    best:0,average:1,worst:2
  };
  const Q=[10,100,500,1000,5000,10000,20000],L=[10,100,1000,10000,100000,1000000],FR=[10,15,20,25,30,32],F3=x=>[x,x,x];
  const M={
    bubble:{
      nm:'Bubble Sort',s:1,sz:Q,g:['n','n2','n2'],c:'#fc0'
    },selection:{
      nm:'Selection Sort',s:1,sz:Q,g:F3('n2'),c:'#f80'
    },insertion:{
      nm:'Insertion Sort',s:1,sz:Q,g:['n','n2','n2'],c:'#fa6'
    },
    merge:{
      nm:'Merge Sort',s:1,sz:L,g:F3('nlog'),c:'#0af'
    },quick:{
      nm:'Quick Sort',s:1,sz:Q,sz2:L,g:['n2','nlog','n2'],c:'#a6f'
    },heap:{
      nm:'Heap Sort',s:1,sz:L,g:F3('nlog'),c:'#6cf'
    },
    linear:{
      nm:'Linear Search',sz:L,g:['1','n','n'],c:'#9f6'
    },binary:{
      nm:'Binary Search',sz:L,g:['1','log','log'],c:'#0f8'
    },
    fibR:{
      nm:'Rekursiv Fib',sz:FR,g:F3('phi'),c:'#f36'
    },fibI:{
      nm:'Iterativ Fib',sz:L,g:F3('n'),c:'#fff'
    },fibD:{
      nm:'DP Fib (tabulation)',sz:L,g:F3('n'),c:'#ccc'
    }
    
  };
  const P=1000000007,fibLoop=n=>{
    let a=0,b=1;for(let i=0;i<n;i++){
      const t=(a+b)%P;a=b;b=t
    }
    return a
  },fibDP=n=>{
    const d=new Float64Array(n+2);d[1]=1;for(let i=2;i<=n;i++)d[i]=(d[i-1]+d[i-2])%P;return d[n]
  };
  const sizes=(m,k)=>m.sz2&&k==='average'?m.sz2:m.sz,fm=v=>v<0.01?v.toExponential(2):v.toFixed(3);
  function meas(k,n,kind){
    const m=M[k];
    if(m.s){
      const base=B.gen(n,kind);let reps=1;for(;;){
        const ins=Array.from({
          length:reps
        },()=>base.slice());const t0=now();for(const a of ins)A.sorts[k].run(a);const dt=now()-t0;if(dt>=4||reps>=2048||n>=100000)return dt/reps;reps*=4
      }
      
    }
    
    let f;if(k==='linear'||k==='binary'){
      const a=rnd(n).sort((x,y)=>x-y),t=kind==='best'?(k==='linear'?a[0]:a[(n-1)>>1]):kind==='worst'?-1:a[Math.floor(Math.random()*n)];f=()=>A.other[k].run(a,t)
    }
    
    else f=k==='fibR'?()=>A.other.fibR.run(n):k==='fibI'?()=>fibLoop(n):()=>fibDP(n);
    let reps=1;for(;;){
      const t0=now();for(let i=0;i<reps;i++)f();const dt=now()-t0;if(dt>=4||reps>=1<<20)return dt/reps;reps*=4
    }
    
  }
  
  async function sweep(k,kind,on){
    const pts=[];for(const n of sizes(M[k],kind)){
      await tick();pts.push([n,meas(k,n,kind)]);on&&on(pts)
    }
    return pts
  }
  
  function plot(S,Bd){
    const cv=g('eCv'),c=cv.getContext('2d'),W=cv.width,H=cv.height,p=55;c.clearRect(0,0,W,H);
    const pt=S.flatMap(s=>s.pts).filter(q=>q[1]>0);if(!pt.length)return;const Bp=(Bd||[]).flatMap(b=>b.pts).filter(q=>q[1]>0&&isFinite(q[1]));
    const xs=pt.map(q=>lg(q[0])),ys=pt.concat(Bp).map(q=>lg(q[1])),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys)-.2,y1=Math.max(...ys)+.2;
    const X=n=>p+(lg(n)-x0)/Math.max(x1-x0,.3)*(W-p-15),Y=t=>H-p-(lg(t)-y0)/(y1-y0)*(H-p-30);
    c.font='12px sans-serif';c.fillStyle='#8ab';c.strokeStyle='#234';c.lineWidth=1;
    for(let e=Math.ceil(y0);e<=Math.floor(y1);e++){
      const y=Y(10**e);c.beginPath();c.moveTo(p,y);c.lineTo(W-10,y);c.stroke();c.fillText('10^'+e,4,y+4)
    }
    
    for(let e=Math.ceil(x0);e<=Math.floor(x1);e++){
      const x=X(10**e);c.beginPath();c.moveTo(x,10);c.lineTo(x,H-p);c.stroke();c.fillText('10^'+e,x-12,H-p+16)
    }
    
    c.fillText('n (log) →',W-80,H-p+32);c.fillText('T(n), ms (log)',p,14);
    (Bd||[]).forEach(b=>{
      c.strokeStyle=b.col;c.setLineDash([6,4]);c.lineWidth=1.5;c.beginPath();let f=1;b.pts.filter(q=>q[1]>0&&isFinite(q[1])).forEach(q=>{
        f?c.moveTo(X(q[0]),Y(q[1])):c.lineTo(X(q[0]),Y(q[1]));f=0
      });c.stroke();c.setLineDash([])
    });
    S.forEach((s,i)=>{
      c.strokeStyle=c.fillStyle=s.col;c.lineWidth=2;c.beginPath();let f=1;const v=s.pts.filter(q=>q[1]>0);v.forEach(q=>{
        f?c.moveTo(X(q[0]),Y(q[1])):c.lineTo(X(q[0]),Y(q[1]));f=0
      });c.stroke();v.forEach(q=>{
        c.beginPath();c.arc(X(q[0]),Y(q[1]),3,0,7);c.fill()
      });c.fillRect(p+8,22+i*14,10,10);c.fillStyle='#bcd';c.fillText(s.nm,p+24,31+i*14)
    })
  }
  
  g('eA').innerHTML=Object.entries(M).map(([k,v])=>`<option value="${k}">${v.nm}</option>`).join('');
  let busy=0;const lock=async f=>{
    if(busy)return;busy=1;try{
      await f()
    }
    finally{
      busy=0
    }
    
  };
  g('eRun').onclick=()=>lock(async()=>{
    const k=g('eA').value,kind=g('eK').value,gk=M[k].g[CI[kind]],gf=GF[gk],m=M[k];g('eOut').innerHTML='';g('eInfo').textContent='O‘lchanmoqda…';
    const pts=await sweep(k,kind,ps=>plot([{
      nm:m.nm,pts:ps,col:m.c
    }]));const use=pts.slice(1),r=use.map(([n,t])=>t/gf(n)),c1=Math.min(...r),c2=Math.max(...r),n0=use[0][0],sp=c2/c1,okk=sp<=10;
    const nn=Array.from({
      length:40
    },(_,i)=>n0*Math.pow(pts[pts.length-1][0]/n0,i/39));
    plot([{
      nm:m.nm+' (o‘lchangan)',pts,col:m.c
    }],[{
      pts:nn.map(n=>[n,c1*gf(n)]),col:'#0f8'
    },{
      pts:nn.map(n=>[n,c2*gf(n)]),col:'#f36'
    }]);
    g('eInfo').innerHTML=`${m.nm}, ${kind}: nazariy ${PF[kind]}(${GN[gk]}). Yashil chiziq — c₁·g(n), qizil — c₂·g(n).`;
    g('eOut').innerHTML=`<div class="cards"><div class="card">c₁ (min T/g)<b>${c1.toExponential(2)}</b></div><div class="card">c₂ (max T/g)<b>${c2.toExponential(2)}</b></div><div class="card">n₀<b>${n0}</b></div><div class="card">c₂/c₁<b>${sp.toFixed(1)}</b></div></div><p class="${okk?'ok':'bad'}">${okk?`n ≥ ${
      n0
    }
    uchun c₁·g(n) ≤ T(n) ≤ c₂·g(n) o‘lchangan nuqtalarda bajarildi ⇒ shu kirish holati uchun Θ(${
      GN[gk]
    }) tasdiqlandi (${
      PF[kind]
    }
    (${
      GN[gk]
    }) sifatida).`:`T(n)/g(n) nisbati keng tarqalgan (c₂/c₁ = ${
      sp.toFixed(1)
    }): o‘lchov ${
      GN[gk]
    }
    tartibiga yaxshi mos kelmadi (kesh/shovqin ta’siri bo‘lishi mumkin).`}</p><table><tr><th>n<th>T(n), ms<th>g(n)=${GN[gk]}<th>T/g</tr>${pts.map(([n,t])=>`<tr><td>${
      n
    }
    <td>${
      fm(t)
    }
    <td>${
      C.fmt(gf(n))
    }
    <td>${
      (t/gf(n)).toExponential(2)
    }
    </tr>`).join('')}</table><p class="muted">Bu empirik tekshiruv (o‘lchangan nuqtalar bo‘yicha), formal isbot emas.</p>`
  });
  g('eAll').onclick=()=>lock(async()=>{
    const kind=g('eK').value,S=[];g('eOut').innerHTML='';g('eInfo').textContent='Hamma algoritmlar o‘lchanmoqda ('+kind+')… bir necha soniya olishi mumkin';
    for(const [k,m] of Object.entries(M)){
      const s={
        nm:m.nm,pts:[],col:m.c
      };S.push(s);s.pts=await sweep(k,kind,ps=>{
        s.pts=ps;plot(S)
      })
    }
    
    g('eInfo').textContent='Solishtirma grafik — '+kind+' holat';g('eOut').innerHTML='<table><tr><th>Algoritm<th>Eng katta n<th>T(n), ms<th>Nazariy</tr>'+S.map((s,i)=>{
      const k=Object.keys(M)[i],l=s.pts[s.pts.length-1];return`<tr><td>${s.nm}<td>${l[0]}<td>${fm(l[1])}<td>${PF[kind]}(${GN[M[k].g[CI[kind]]]})</tr>`
    }).join('')+'</table>'
  });
  g('tRun').onclick=()=>lock(async()=>{
    const n=+g('tN').value;g('eInfo').textContent='n = '+n+' (rekursiv Fib uchun n ≤ 32)';
    let h='<table><tr><th>Algoritm<th>Ω (Best), ms<th>Θ (Avg), ms<th>O (Worst), ms</tr>';g('eOut').innerHTML=h+'</table>';
    for(const [k,m] of Object.entries(M)){
      let row=`<tr><td>${m.nm}`;for(const kind of ['best','average','worst']){
        await tick();const sz=sizes(m,kind),cap=sz[sz.length-1],nn=k==='fibR'?Math.min(n,32):n;
        row+=nn>cap?'<td class="bad">— (n>'+cap+')':`<td>${PF[kind]}(${GN[m.g[CI[kind]]]}) · <b>${fm(meas(k,nn,kind))}</b>`
      }
      
      h+=row+'</tr>';g('eOut').innerHTML=h+'</table>'
    }
    
  });
  
})();
