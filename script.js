var WA = "6281234567890"; // GANTI dengan nomor WhatsApp Anda (format 62..., tanpa + atau 0 di depan)
var CARS = [
 {n:"Toyota Avanza",c:"MPV",s:7,t:"Manual / Matic",f:"Bensin",b:"2 koper",p:350000,col:"#e8e4dc"},
 {n:"Mitsubishi Xpander",c:"MPV",s:7,t:"Matic",f:"Bensin",b:"3 koper",p:450000,col:"#9aa7b0"},
 {n:"Toyota Innova Reborn",c:"MPV",s:7,t:"Matic",f:"Diesel",b:"4 koper",p:600000,col:"#3a3f45"},
 {n:"Honda Brio",c:"City Car",s:5,t:"Manual / Matic",f:"Bensin",b:"1 koper",p:300000,col:"#d65a4a"},
 {n:"Toyota Alphard",c:"Premium",s:7,t:"Matic",f:"Bensin",b:"4 koper",p:1800000,col:"#f4f1ea"},
 {n:"Toyota Hiace",c:"Rombongan",s:14,t:"Manual",f:"Diesel",b:"8 koper",p:1200000,col:"#f4f1ea"}
];
function carSVG(col,anim){
  return '<svg viewBox="0 0 240 110" role="img" aria-label="Ilustrasi mobil"><ellipse cx="120" cy="96" rx="96" ry="6" fill="rgba(0,0,0,.18)"/>'+
  '<path d="M14 78 Q12 60 34 56 L66 32 Q72 27 82 27 H150 Q162 27 170 34 L198 56 Q226 60 228 78 V86 H14Z" fill="'+col+'"/>'+
  '<path d="M74 36 H112 V56 H56Z M120 36 H150 Q156 36 160 40 L180 56 H120Z" fill="#bfe9ec" opacity=".95"/>'+
  '<rect x="214" y="66" width="12" height="7" rx="3" fill="#ffe9a3"/><rect x="14" y="68" width="10" height="7" rx="3" fill="#ff7a6b"/>'+
  [60,176].map(function(x){return '<circle cx="'+x+'" cy="86" r="16" fill="#1c2a2c"/><g class="'+(anim?'wheel':'')+'"><circle cx="'+x+'" cy="86" r="8" fill="#cfd8d8"/><path d="M'+x+' 79V93M'+(x-7)+' 86H'+(x+7)+'" stroke="#1c2a2c" stroke-width="2.5"/></g>'}).join("")+'</svg>';
}
var rp = function(n){return "Rp "+n.toLocaleString("id-ID")};
document.getElementById("heroCar").innerHTML = '<div class="hero-car">'+carSVG("#f4f1ea",true)+'</div>';

var cats = ["Semua"].concat(CARS.map(function(c){return c.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
var cur = "Semua", chips = document.getElementById("chips"), box = document.getElementById("cars");
function waLink(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent(text)}
function render(){
  chips.innerHTML = cats.map(function(c){return '<button class="chip'+(c===cur?' on':'')+'" data-c="'+c+'">'+c+'</button>'}).join("");
  box.innerHTML = CARS.filter(function(c){return cur==="Semua"||c.c===cur}).map(function(c,i){
    return '<article class="car rv in" style="animation:pop .5s '+(i*.07)+'s both"><div class="pic"><span class="badge">'+c.c+'</span>'+carSVG(c.col,false)+'</div>'+
    '<div class="body"><h3>'+c.n+'</h3><div class="specs"><span>👥 '+c.s+' kursi</span><span>⚙️ '+c.t+'</span><span>⛽ '+c.f+'</span><span>🧳 '+c.b+'</span></div>'+
    '<div class="price"><div><small>mulai dari</small><br><b>'+rp(c.p)+'</b></div><small>/ hari</small></div>'+
    '<a class="btn btn-wa" href="#" data-car="'+c.n+'">💬 Pesan via WhatsApp</a></div></article>';
  }).join("");
}
var st = document.createElement("style"); st.textContent="@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}"; document.head.appendChild(st);
chips.addEventListener("click",function(e){var c=e.target.getAttribute("data-c"); if(c){cur=c;render()}});
render();

document.addEventListener("click",function(e){
  var a = e.target.closest("a[data-car],a[data-wa]"); if(!a) return;
  e.preventDefault();
  var msg = a.getAttribute("data-wa");
  var car = a.getAttribute("data-car");
  if(car){
    var d = CARS.filter(function(x){return x.n===car})[0];
    msg = "Halo Falcha Trans, saya ingin menyewa mobil:\n• Mobil: "+car+"\n• Harga: "+rp(d.p)+" / hari\n\nMohon info ketersediaan.\nTanggal sewa: ...\nLayanan (dengan sopir / lepas kunci): ...";
  }
  window.open(waLink(msg),"_blank","noopener");
});

var io = new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});

document.querySelectorAll("[data-n]").forEach(function(el){
  var end=+el.getAttribute("data-n"),t0=null;
  var co=new IntersectionObserver(function(x){if(x[0].isIntersecting){co.disconnect();requestAnimationFrame(function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);el.textContent=Math.round(end*p)+(p===1&&end>100?"+":"");if(p<1)requestAnimationFrame(f)})}});
  co.observe(el);
});

var burger=document.querySelector(".burger"),menu=document.querySelector(".nav ul");
burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.addEventListener("click",function(e){if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}});
