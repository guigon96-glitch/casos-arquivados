// Efeitos e som do Caso 3, comuns ao modo clássico e ao modo investigação.
// Som sintetizado com Web Audio (nenhum arquivo). Tudo aqui é opcional: o jogo funciona se FX faltar.
var FX=(function(){
  var ac,master,muted=false,loops=[],noiseBuf;
  try{muted=localStorage.getItem('ca_som')==='0';}catch(e){}
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- som ---------- */
  function audio(){
    if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return false;}
      master=ac.createGain();master.gain.value=muted?0:.9;master.connect(ac.destination);}
    if(ac.state==='suspended')ac.resume();return true;
  }
  ['pointerdown','keydown'].forEach(function(ev){document.addEventListener(ev,audio,{once:true,capture:true});});
  function noise(){if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}var s=ac.createBufferSource();s.buffer=noiseBuf;return s;}
  function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);}
  function burst(freq,q,peak,dec,type,when,att){if(!ac)return;var t=ac.currentTime+(when||0),s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type=type||'bandpass';f.frequency.value=freq;f.Q.value=q;env(g,t,att||.002,peak,dec);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+(att||0)+dec+.05);}
  function tone(freq,peak,dec,type,when,att){if(!ac)return;var t=ac.currentTime+(when||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=freq;env(g,t,att||.005,peak,dec);o.connect(g);g.connect(master);o.start(t);o.stop(t+(att||0)+dec+.05);}
  var sfx={
    key:function(){burst(1800+Math.random()*1400,3,.35,.045);burst(250,1,.15,.03,'lowpass');},
    bell:function(){tone(2350,.12,.9);tone(4700,.04,.5);},
    flash:function(){burst(5000,.7,.5,.18,'highpass');tone(1900,.05,.25,'triangle');},
    tick:function(w){tone(140,.18,.06,'square',w);burst(900,4,.1,.04,0,w);},
    ding:function(){tone(1318,.28,1.6);tone(1046,.28,2.2,'sine',.42);},
    thud:function(){if(!ac)return;var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(38,t+.25);env(g,t,.004,.9,.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+.5);burst(400,.8,.5,.15,'lowpass');},
    static:function(dur){if(!ac)return;var t=ac.currentTime,s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();s.loop=true;f.type='highpass';f.frequency.value=900;g.gain.setValueAtTime(.32,t);g.gain.setValueAtTime(.32,t+dur-.05);g.gain.linearRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);},
    paper:function(w){burst(2600,.6,.22,.22,'bandpass',w,.06);burst(700,.8,.12,.18,'bandpass',w,.04);},
    tear:function(){for(var i=0;i<7;i++)burst(1500+Math.random()*2500,1.5,.3,.05,'bandpass',i*.045);burst(500,.7,.25,.35,'lowpass',.05,.05);},
    marker:function(){burst(3800,6,.12,.32,'bandpass',0,.08);burst(4200,8,.1,.2,'bandpass',.3,.05);},
    seal:function(){burst(600,1.2,.6,.06,'lowpass');burst(2500,2,.4,.04,'bandpass',.03);tone(90,.4,.15,'sine',0);},
    beep:function(){tone(1850,.12,.07,'square');},
    buzz:function(){tone(110,.22,.45,'sawtooth');tone(116,.18,.45,'sawtooth');},
    good:function(){tone(1568,.14,.1,'square');tone(2093,.14,.25,'square',.12);},
    unlock:function(){for(var i=0;i<4;i++)burst(1200,3,.35,.03,'bandpass',i*.12);sfx.thud();tone(62,.5,.5,'sine',.55);burst(300,.6,.4,.3,'lowpass',.55);},
    ring:function(w){for(var i=0;i<2;i++){tone(440,.16,.4,'sine',(w||0)+i*.5,.02);tone(480,.16,.4,'sine',(w||0)+i*.5,.02);}},
    hiss:function(){burst(4000,.4,.08,.6,'highpass',0,.2);},
    clack:function(){burst(900,2,.5,.05);tone(180,.25,.08,'square');}
  };
  function loop(kind){
    if(!ac)return null;var t=ac.currentTime,g=ac.createGain(),src,f=ac.createBiquadFilter();g.gain.setValueAtTime(0.0001,t);
    if(kind==='rain'){src=noise();src.loop=true;f.type='lowpass';f.frequency.value=1400;g.gain.exponentialRampToValueAtTime(.16,t+2.5);}
    else if(kind==='tape'){src=noise();src.loop=true;f.type='bandpass';f.frequency.value=3200;f.Q.value=.4;g.gain.exponentialRampToValueAtTime(.035,t+.3);}
    else{src=ac.createOscillator();src.type='sawtooth';src.frequency.value=49;f.type='lowpass';f.frequency.value=180;g.gain.exponentialRampToValueAtTime(.12,t+3);}
    src.connect(f);f.connect(g);g.connect(master);src.start(t);var h={g:g,src:src};loops.push(h);return h;
  }
  function stop(h,fade){if(!h||!ac)return;fade=fade||1;var t=ac.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(Math.max(h.g.gain.value,.0001),t);h.g.gain.exponentialRampToValueAtTime(.0001,t+fade);h.src.stop(t+fade+.05);loops=loops.filter(function(x){return x!==h;});}
  function setMuted(m){muted=m;try{localStorage.setItem('ca_som',m?'0':'1');}catch(e){}if(master)master.gain.value=m?0:.9;var b=document.getElementById('fx-som');if(b){b.textContent=m?'🔇':'🔊';b.setAttribute('aria-pressed',m);b.title=m?'Ligar o som':'Desligar o som';}}

  /* ---------- camadas de tela cheia ---------- */
  function wait(ms){return new Promise(function(ok){setTimeout(ok,ms);});} // com movimento reduzido as cenas mantêm o tempo; o CSS só tira o movimento
  function layer(cls,html){var el=document.createElement('div');el.className='fx-layer '+cls;el.innerHTML=html;document.body.appendChild(el);requestAnimationFrame(function(){el.classList.add('in');});return el;}
  function drop(el){if(!el||!el.parentNode)return;el.classList.add('out');setTimeout(function(){el.remove();},calm?10:450);}
  // Toque/clique/tecla encerra a cena; resolve quando a cena acaba ou é pulada.
  function skippable(el,run){return new Promise(function(ok){var done=false;function end(){if(done)return;done=true;document.removeEventListener('keydown',k);drop(el);ok();}function k(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' ')end();}
    el.addEventListener('click',function(e){if(!e.target.closest('[data-keep]'))end();});document.addEventListener('keydown',k);run(end);});}

  var DOW=['','SEGUNDA','TERÇA','QUARTA','QUINTA','SEXTA'];
  function sheet(d,cls){return '<div class="fx-sheet '+(cls||'')+(d===5?' last':'')+'"><div class="fx-sheet-top">SETEMBRO · 2007</div><div class="fx-sheet-n">'+(16+d)+'</div><div class="fx-sheet-d">'+DOW[d]+'-FEIRA</div><svg class="fx-x" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 16 L86 84"/><path d="M86 18 L16 82"/></svg></div>';}

  /* Virada de dia: risca a folha do calendário e arranca */
  function dayTurn(from,to,line){
    var el=layer('fx-day',(from?sheet(from,'cur'):'')+sheet(to,'next')+'<div class="fx-cap" aria-live="polite"></div><div class="fx-hint">toque para pular</div>');
    return skippable(el,async function(end){
      var drone=to===5?loop('drone'):null;
      try{
        await wait(500);
        if(from){el.querySelector('.cur').classList.add('x');sfx.marker();await wait(900);
          el.querySelector('.cur').classList.add('torn');sfx.tear();await wait(700);}
        el.querySelector('.next').classList.add('show');sfx.paper();
        var cap=el.querySelector('.fx-cap');await typeInto(cap,line||'');
        await wait(to===5?1600:1100);
      }finally{stop(drone,1.5);end();}
    });
  }
  async function typeInto(el,txt){el.textContent='';for(var i=0;i<txt.length;i++){el.textContent=txt.slice(0,i+1);if(txt[i]!==' ')sfx.key();await wait(38);}}

  /* Envelope: lacre quebra, aba abre, papéis saem em leque */
  function envelope(title,items,sub){
    items=items||[];var max=7,shown=items.slice(0,max),more=items.length-shown.length;
    var papers=shown.map(function(t,i){return '<div class="fx-paper" style="--i:'+i+'">'+esc(t)+'</div>';}).join('')+(more>0?'<div class="fx-paper more" style="--i:'+shown.length+'">+ '+more+' item(ns)</div>':'');
    var el=layer('fx-env','<div class="fx-envwrap" style="--n:'+(shown.length+(more>0?1:0))+'"><div class="fx-papers">'+papers+'</div><div class="fx-envelope"><div class="fx-back"></div><div class="fx-front"><span>'+esc(title)+'</span><em>CONFIDENCIAL</em></div><div class="fx-flap"></div><div class="fx-seal"><i></i><i></i></div></div></div>'+
      '<div class="fx-cap">'+esc(sub||(items.length?items.length+' item(ns) novo(s) no Arquivo':'Nada novo por enquanto'))+'</div><button type="button" class="btn fx-go" data-keep>Continuar →</button>');
    return new Promise(function(ok){
      var done=false;function end(){if(done)return;done=true;document.removeEventListener('keydown',k);drop(el);ok();}
      function k(e){if(e.key==='Escape'||e.key==='Enter')end();}
      el.querySelector('.fx-go').onclick=end;document.addEventListener('keydown',k);
      (async function(){
        await wait(450);sfx.seal();el.classList.add('crack');await wait(450);
        el.classList.add('open');sfx.paper();await wait(650);
        el.classList.add('out-papers');shown.forEach(function(_,i){sfx.paper(i*.13);});if(more>0)sfx.paper(shown.length*.13);
        await wait(500+shown.length*130);el.classList.add('ready');el.querySelector('.fx-go').focus({preventScroll:true});
      })();
    });
  }

  /* Cofre */
  function safeErr(root){var s=(root||document).querySelector('.safe');sfx.buzz();if(s){s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');}}
  function safeOpen(root){
    var s=(root||document).querySelector('.safe');sfx.good();if(!s)return Promise.resolve();
    var d=document.createElement('div');d.className='fx-door';d.innerHTML='<div class="fx-inside"><span>PEN DRIVE · 1 GB</span></div><div class="fx-leaf"><div class="fx-wheel"><i></i><i></i><i></i></div><div class="fx-hinge"></div></div>';
    s.appendChild(d);
    return (async function(){await wait(350);d.classList.add('spin');sfx.unlock();await wait(1100);d.classList.add('swing');sfx.paper();await wait(1300);})();
  }

  /* Toque rápido no rodapé */
  function toast(msg){var t=document.createElement('div');t.className='fx-toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);sfx.paper();requestAnimationFrame(function(){t.classList.add('in');});setTimeout(function(){t.classList.remove('in');setTimeout(function(){t.remove();},500);},3200);}

  /* Carimbo de tela cheia */
  function stamp(text,sub){var el=layer('fx-stamp','<div class="fx-st">'+esc(text)+'</div>'+(sub?'<div class="fx-cap">'+esc(sub)+'</div>':''));
    return skippable(el,async function(end){await wait(260);sfx.thud();await wait(1700);end();});}

  /* Ligação: telefone chamando antes da resposta */
  function ring(who){var el=layer('fx-ring','<div class="fx-phone">☎</div><div class="fx-cap">Chamando · '+esc(who)+'…</div>');
    return skippable(el,async function(end){sfx.ring();await wait(1300);sfx.ring();await wait(1300);sfx.clack();el.querySelector('.fx-cap').textContent='Alô?';await wait(700);end();});}

  /* Horas passando no relógio do HUD */
  function hours(h){for(var i=0;i<Math.min(h,4);i++)sfx.tick(i*.16);var c=document.querySelector('#hud .clock');if(c){c.classList.remove('roll');void c.offsetWidth;c.classList.add('roll');}}

  /* ---------- player de DVR para as fotos de câmera ---------- */
  // f: [segundo, imagem]. A tarja do OSD cobre o letreiro gravado na foto e mostra o horário certo.
  var CAMS={
    c1:{cam:'CAM04 ELEV SOCIAL',date:'16/09/2007',t0:[1,11,58],len:16,frames:[[0,'dvr/c1a'],[8,'c1'],[12,'dvr/c1b']],osd:[0,0,47,17]},
    c2:{cam:'CAM02 BAR LOBBY',date:'16/09/2007',t0:[1,9,4],len:19,frames:[[0,'dvr/c2a'],[10,'c2'],[15,'dvr/c2b']],osd:[0,0,43,22]},
    c3:{cam:'DVR 2 · REPRODUÇÃO',date:'16/09/2007',t0:[0,50,12],len:12,frames:[[0,'c3']],osd:null,blue:1},
    c4:{cam:'CAM11 PORTA LATERAL',date:'16/09/2007',t0:[1,40,22],len:8,frames:[[0,'c4'],[2,'dvr/c4b']],osd:[0,0,35,13]},
    c5:{cam:'CAM14 RAMPA GARAGEM',date:'17/09/2007',t0:[23,4,44],len:14,frames:[[0,'dvr/c5a'],[7,'c5'],[11,'dvr/c5b']],osd:[0,0,42,17]}
  };
  var have={};
  function dvr(k,p){
    var c=CAMS[k];if(!c)return false;
    var inner=document.getElementById('modalInner'),m=document.getElementById('modal');
    var fr=c.frames.filter(function(f){return f[1]===k||have[f[1]]!==false;});
    inner.className='inner fx-dvrwrap';
    inner.innerHTML='<div class="fx-dvr"><div class="fx-scr">'+fr.map(function(f,i){return '<img src="img/'+f[1]+'.jpg" data-t="'+f[0]+'" class="'+(i?'':'on')+'" alt="'+(i?'':esc(p.cap))+'">';}).join('')+
      (c.osd?'<div class="fx-osdmask" style="left:'+c.osd[0]+'%;top:'+c.osd[1]+'%;width:'+c.osd[2]+'%;height:'+c.osd[3]+'%"></div>':'')+
      '<div class="fx-osd"><b>'+c.cam+'</b><span class="fx-ts"></span></div><div class="fx-state">▶ PLAY</div><div class="fx-lines"></div><div class="fx-blip"></div></div>'+
      '<div class="fx-bar"><button type="button" class="fx-pp" aria-label="Pausar">❚❚</button><input type="range" min="0" max="'+c.len+'" step=".1" value="0" aria-label="Linha do tempo"><button type="button" class="fx-sp" aria-label="Velocidade">1×</button></div></div>'+
      '<div class="back">'+p.back+'<div class="tech">'+p.tech+'</div></div>';
    delete m.dataset.lock;var x=m.querySelector('.close');if(x)x.style.display='';m.classList.add('open');
    // descarta quadros que não carregaram (por ex. antes de gerar as imagens)
    inner.querySelectorAll('.fx-scr img').forEach(function(im){im.onerror=function(){have[im.getAttribute('src').slice(4,-4)]=false;im.remove();};});
    var scr=inner.querySelector('.fx-scr'),ts=inner.querySelector('.fx-ts'),st=inner.querySelector('.fx-state'),rg=inner.querySelector('input'),pp=inner.querySelector('.fx-pp'),sp=inner.querySelector('.fx-sp');
    if(c.blue)scr.classList.add('blue');
    var t=0,play=true,speed=1,last=performance.now(),cur=null,tape=loop('tape');
    function fmt(s){var a=c.t0,tot=a[0]*3600+a[1]*60+a[2]+Math.floor(s),h=Math.floor(tot/3600)%24,mi=Math.floor(tot/60)%60,se=tot%60;return c.date+' '+[h,mi,se].map(function(n){return (n<10?'0':'')+n;}).join(':');}
    function show(){var ims=scr.querySelectorAll('img'),pick=ims[0];ims.forEach(function(im){if(+im.dataset.t<=t)pick=im;});
      if(pick&&pick!==cur){ims.forEach(function(im){im.classList.toggle('on',im===pick);});if(cur&&document.body.contains(cur)){scr.classList.remove('glitch');void scr.offsetWidth;scr.classList.add('glitch');sfx.hiss();}cur=pick;}
      ts.textContent=fmt(t);rg.value=t;st.textContent=t>=c.len?'■ FIM':play?(speed>1?'▶▶ '+speed+'×':'▶ PLAY'):'❚❚ PAUSA';}
    function frame(now){if(!m.classList.contains('open')||!document.body.contains(scr)){stop(tape,.2);return;}var dt=(now-last)/1000;last=now;
      if(play){t=Math.min(c.len,t+dt*speed);if(t>=c.len){play=false;pp.textContent='▶';pp.setAttribute('aria-label','Repetir');stop(tape,.3);tape=null;}}show();requestAnimationFrame(frame);}
    pp.onclick=function(){sfx.clack();if(t>=c.len)t=0;play=!play;pp.textContent=play?'❚❚':'▶';pp.setAttribute('aria-label',play?'Pausar':'Continuar');if(play&&!tape)tape=loop('tape');if(!play){stop(tape,.2);tape=null;}};
    sp.onclick=function(){sfx.clack();speed=speed===1?4:speed===4?.5:1;sp.textContent=(speed===.5?'½':speed)+'×';};
    rg.oninput=function(){t=+rg.value;show();};
    sfx.clack();show();requestAnimationFrame(frame);
    return true;
  }

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  // Botão de som fixo
  function soundBtn(){if(document.getElementById('fx-som'))return;var b=document.createElement('button');b.type='button';b.id='fx-som';b.onclick=function(){audio();setMuted(!muted);if(!muted)sfx.beep();};document.body.appendChild(b);setMuted(muted);}
  if(document.body)soundBtn();else document.addEventListener('DOMContentLoaded',soundBtn);

  return {sfx:sfx,loop:loop,stop:stop,audio:audio,wait:wait,typeInto:typeInto,setMuted:setMuted,isMuted:function(){return muted;},
    dayTurn:dayTurn,envelope:envelope,safeErr:safeErr,safeOpen:safeOpen,toast:toast,stamp:stamp,ring:ring,hours:hours,dvr:dvr,calm:calm};
})();
