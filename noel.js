(function(){var st=document.createElement('style');st.textContent=`
#xmSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100000}
.xm-lights{position:fixed;top:0;left:0;right:0;height:calc(16px + env(safe-area-inset-top,0px));pointer-events:none;z-index:100000;border-top:2px solid #14301f;overflow:hidden}
.xm-lights::before,.xm-lights::after{content:"";position:absolute;left:0;right:0;top:0;bottom:0;background-repeat:repeat-x;background-size:80px 100%;animation:xmTw 1.6s infinite ease-in-out}
.xm-lights::before{background-image:radial-gradient(circle at 10px 8px,#ff2d3d 0 4px,transparent 5px),radial-gradient(circle at 50px 8px,#ffd23f 0 4px,transparent 5px);filter:drop-shadow(0 0 4px #ff2d3d)}
.xm-lights::after{background-image:radial-gradient(circle at 30px 11px,#2ee66b 0 4px,transparent 5px),radial-gradient(circle at 70px 11px,#3aa0ff 0 4px,transparent 5px);filter:drop-shadow(0 0 4px #2ee66b);animation-delay:.8s}
@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.25}}
.sp-w::after,.logo::before{content:"";position:absolute;background:url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 52'%3E%3Cpath d='M6 44C8 20 24 4 48 6c-6 8-4 18 2 38z' fill='%23e11d2e'/%3E%3Crect x='3' y='38' width='56' height='13' rx='6.5' fill='%23fff'/%3E%3Ccircle cx='52' cy='8' r='7' fill='%23fff'/%3E%3C/svg%3E") center/contain no-repeat;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
.sp-w::after{width:62px;height:50px;top:-26px;left:-12px;transform:rotate(-16deg);animation:xmHat 2.4s infinite ease-in-out}
.logo{position:relative}
.logo::before{width:25px;height:20px;top:-9px;left:-5px;transform:rotate(-16deg)}
@keyframes xmHat{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(-10deg) translateY(-2px)}}
#mgSplash .sp-t::after{content:"Joyeux Noël \\1F384";display:block;margin-top:9px;font:700 15px/1 system-ui,sans-serif;color:#ffd166;letter-spacing:.3px;text-align:center;animation:xmGlow 1.8s infinite ease-in-out}
@keyframes xmGlow{0%,100%{opacity:.6}50%{opacity:1;text-shadow:0 0 12px rgba(255,210,102,.7)}}
#xmToast{position:fixed;left:50%;top:calc(30px + env(safe-area-inset-top,0px));transform:translate(-50%,-30px);opacity:0;pointer-events:none;z-index:100001;max-width:92vw;padding:11px 18px;border-radius:999px;background:linear-gradient(135deg,#c1121f,#e11d2e);color:#fff;font:700 14px/1.2 system-ui,sans-serif;box-shadow:0 10px 28px -8px rgba(225,29,46,.7);border:1px solid rgba(255,255,255,.35);transition:transform .6s cubic-bezier(.2,1.2,.3,1),opacity .5s;white-space:nowrap}
#xmToast.on{transform:translate(-50%,0);opacity:1}
@media (prefers-reduced-motion:reduce){.xm-lights::before,.xm-lights::after,.sp-w::after,#mgSplash .sp-t::after{animation:none!important}}
`;document.head.appendChild(st);
function go(){
(function(){
  var d=new Date(),m=d.getMonth(),day=d.getDate();
  if(!((m===11)||(m===0&&day<=6)))return; /* actif du 1 déc au 6 jan */
  document.body.insertAdjacentHTML('beforeend','<div class="xm-lights" aria-hidden="true"></div><canvas id="xmSnow" aria-hidden="true"></canvas>');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!reduce){
    var cv=document.getElementById('xmSnow'),cx=cv.getContext('2d'),W=0,H=0,F=[],run=true,dpr=Math.min(window.devicePixelRatio||1,2);
    function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
      var n=Math.max(30,Math.min(80,Math.round(W/8)));
      while(F.length<n)F.push(mk(true));F.length=n;}
    function mk(init){var r=Math.random()*3+1;
      return{x:Math.random()*W,y:init?Math.random()*H:-8,r:r,v:r*.28+.45,a:Math.random()*6.28,s:Math.random()*.02+.008,o:Math.random()*.4+.55}}
    function tick(){
      if(!run)return;
      cx.clearRect(0,0,W,H);
      for(var i=0;i<F.length;i++){var f=F[i];
        f.y+=f.v;f.a+=f.s;f.x+=Math.sin(f.a)*.6;
        if(f.y>H+8||f.x<-10||f.x>W+10){F[i]=mk(false);continue}
        cx.globalAlpha=f.o;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);
        cx.fillStyle='#fff';cx.shadowColor='rgba(180,210,255,.9)';cx.shadowBlur=f.r*2.2;cx.fill();}
      requestAnimationFrame(tick);
    }
    size();addEventListener('resize',size);
    document.addEventListener('visibilitychange',function(){var was=run;run=!document.hidden;if(run&&!was)requestAnimationFrame(tick)});
    requestAnimationFrame(tick);
  }
  /* message de bienvenue (site client seulement, 1 fois par session) */
  if(document.getElementById('mgSplash')){
    try{if(sessionStorage.getItem('xmHi'))return;sessionStorage.setItem('xmHi','1')}catch(e){}
    var t=document.createElement('div');t.id='xmToast';t.textContent='🎅 Joyeux Noël de MG STORE ! 🎁';document.body.appendChild(t);
    setTimeout(function(){t.classList.add('on')},1400);
    setTimeout(function(){t.classList.remove('on')},5200);
  }
})();
}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);})();
