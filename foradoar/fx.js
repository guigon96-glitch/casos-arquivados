// Efeitos e som do Caso 4 (base: marques/fx.js). Som sintetizado com Web Audio, sem arquivos.
// Tudo aqui é opcional: o jogo funciona se FX faltar.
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
    thud:function(){if(!ac)return;var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(38,t+.25);env(g,t,.004,.9,.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+.5);burst(400,.8,.5,.15,'lowpass');},
    static:function(dur){if(!ac)return;var t=ac.currentTime,s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();s.loop=true;f.type='highpass';f.frequency.value=900;g.gain.setValueAtTime(.3,t);g.gain.setValueAtTime(.3,t+dur-.05);g.gain.linearRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);},
    paper:function(w){burst(2600,.6,.22,.22,'bandpass',w,.06);burst(700,.8,.12,.18,'bandpass',w,.04);},
    tear:function(){for(var i=0;i<7;i++)burst(1500+Math.random()*2500,1.5,.3,.05,'bandpass',i*.045);burst(500,.7,.25,.35,'lowpass',.05,.05);},
    marker:function(){burst(3800,6,.12,.32,'bandpass',0,.08);burst(4200,8,.1,.2,'bandpass',.3,.05);},
    seal:function(){burst(600,1.2,.6,.06,'lowpass');burst(2500,2,.4,.04,'bandpass',.03);tone(90,.4,.15,'sine',0);},
    beep:function(){tone(1850,.12,.07,'square');},
    buzz:function(){tone(110,.22,.45,'sawtooth');tone(116,.18,.45,'sawtooth');},
    good:function(){tone(1568,.14,.1,'square');tone(2093,.14,.25,'square',.12);},
    click:function(){burst(2200,4,.25,.02);tone(900,.06,.03,'square');},
    unlock:function(){for(var i=0;i<4;i++)burst(1200,3,.35,.03,'bandpass',i*.12);sfx.thud();burst(300,.6,.4,.3,'lowpass',.55);},
    hiss:function(){burst(4000,.4,.08,.6,'highpass',0,.2);},
    clack:function(){burst(900,2,.5,.05);tone(180,.25,.08,'square');},
    // fita entrando no videocassete: deslizar, trava, motor
    insert:function(){burst(1400,.8,.18,.35,'bandpass',0,.2);sfx.clack();burst(700,3,.4,.05,'bandpass',.42);tone(120,.25,.1,'square',.42);burst(300,1,.12,.6,'lowpass',.5,.3);},
    // tom de 1 kHz das barras de cor
    bars:function(dur){tone(1000,.16,dur||2,'sine',0,.02);},
    // vinheta do telejornal: arpejo de sintetizador anos 90
    sting:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.16,.5,'sawtooth',i*.09,.01);tone(f/2,.12,.7,'square',i*.09,.01);});tone(1046,.12,1.6,'triangle',.4,.02);tone(1568,.06,1.4,'sine',.4,.02);burst(6000,.5,.2,.5,'highpass',.36,.01);},
    rec:function(){tone(2600,.08,.05,'square');tone(2600,.08,.05,'square',.12);}
  };
  function loop(kind){
    if(!ac)return null;var t=ac.currentTime,g=ac.createGain(),src,f=ac.createBiquadFilter();g.gain.setValueAtTime(0.0001,t);
    if(kind==='rain'){src=noise();src.loop=true;f.type='lowpass';f.frequency.value=1400;g.gain.exponentialRampToValueAtTime(.16,t+2.5);}
    else if(kind==='tape'){src=noise();src.loop=true;f.type='bandpass';f.frequency.value=3200;f.Q.value=.4;g.gain.exponentialRampToValueAtTime(.035,t+.3);}
    else if(kind==='static'){src=noise();src.loop=true;f.type='highpass';f.frequency.value=700;g.gain.exponentialRampToValueAtTime(.22,t+.05);}
    else{src=ac.createOscillator();src.type='sawtooth';src.frequency.value=49;f.type='lowpass';f.frequency.value=180;g.gain.exponentialRampToValueAtTime(.12,t+3);}
    src.connect(f);f.connect(g);g.connect(master);src.start(t);var h={g:g,src:src};loops.push(h);return h;
  }
  function stop(h,fade){if(!h||!ac)return;fade=fade||1;var t=ac.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(Math.max(h.g.gain.value,.0001),t);h.g.gain.exponentialRampToValueAtTime(.0001,t+fade);h.src.stop(t+fade+.05);loops=loops.filter(function(x){return x!==h;});}
  function setMuted(m){muted=m;try{localStorage.setItem('ca_som',m?'0':'1');}catch(e){}if(master)master.gain.value=m?0:.9;var b=document.getElementById('fx-som');if(b){b.textContent=m?'🔇':'🔊';b.setAttribute('aria-pressed',m);b.title=m?'Ligar o som':'Desligar o som';}}

  /* ---------- camadas de tela cheia ---------- */
  function wait(ms){return new Promise(function(ok){setTimeout(ok,ms);});} // com movimento reduzido as cenas mantêm o tempo; o CSS só tira o movimento
  function layer(cls,html){var el=document.createElement('div');el.className='fx-layer '+cls;el.innerHTML=html;document.body.appendChild(el);requestAnimationFrame(function(){el.classList.add('in');});return el;}
  function drop(el){if(!el||!el.parentNode)return;el.classList.add('out');setTimeout(function(){el.remove();},calm?10:450);}
  function skippable(el,run){return new Promise(function(ok){var done=false;function end(){if(done)return;done=true;document.removeEventListener('keydown',k);drop(el);ok();}function k(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' ')end();}
    el.addEventListener('click',function(e){if(!e.target.closest('[data-keep]'))end();});document.addEventListener('keydown',k);run(end);});}

  var DOW=['','SEGUNDA','TERÇA','QUARTA','QUINTA'];
  function sheet(d,cls){return '<div class="fx-sheet '+(cls||'')+(d===4?' last':'')+'"><div class="fx-sheet-top">JUNHO · 2000</div><div class="fx-sheet-n">'+(25+d)+'</div><div class="fx-sheet-d">'+DOW[d]+'-FEIRA</div><svg class="fx-x" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 16 L86 84"/><path d="M86 18 L16 82"/></svg></div>';}

  /* Virada de dia: risca a folha do calendário e arranca */
  function dayTurn(from,to,line){
    var el=layer('fx-day',(from?sheet(from,'cur'):'')+sheet(to,'next')+'<div class="fx-cap" aria-live="polite"></div><div class="fx-hint">toque para pular</div>');
    return skippable(el,async function(end){
      var drone=to===4?loop('drone'):null;
      try{
        await wait(500);
        if(from){el.querySelector('.cur').classList.add('x');sfx.marker();await wait(900);
          el.querySelector('.cur').classList.add('torn');sfx.tear();await wait(700);}
        el.querySelector('.next').classList.add('show');sfx.paper();
        await typeInto(el.querySelector('.fx-cap'),line||'');
        await wait(to===4?1600:1100);
      }finally{stop(drone,1.5);end();}
    });
  }
  async function typeInto(el,txt){el.textContent='';for(var i=0;i<txt.length;i++){el.textContent=txt.slice(0,i+1);if(txt[i]!==' ')sfx.key();await wait(38);}}

  /* Envelope: lacre quebra, aba abre, papéis saem em leque */
  function envelope(title,items,sub){
    items=items||[];var max=7,shown=items.slice(0,max),more=items.length-shown.length;
    var papers=shown.map(function(t,i){return '<div class="fx-paper" style="--i:'+i+'">'+esc(t)+'</div>';}).join('')+(more>0?'<div class="fx-paper more" style="--i:'+shown.length+'">+ '+more+' item(ns)</div>':'');
    var el=layer('fx-env','<div class="fx-envwrap" style="--n:'+(shown.length+(more>0?1:0))+'"><div class="fx-papers">'+papers+'</div><div class="fx-envelope"><div class="fx-back"></div><div class="fx-front"><span>'+esc(title)+'</span><em>INQ. 0611/2000</em></div><div class="fx-flap"></div><div class="fx-seal"><i></i><i></i></div></div></div>'+
      '<div class="fx-cap">'+esc(sub||(items.length?items.length+' item(ns) novo(s) na mesa':'Nada novo por enquanto'))+'</div><button type="button" class="btn fx-go" data-keep>Continuar →</button>');
    return new Promise(function(ok){
      var done=false;function end(){if(done)return;done=true;document.removeEventListener('keydown',k);drop(el);ok();}
      function k(e){if(e.key==='Escape'||e.key==='Enter')end();}
      el.querySelector('.fx-go').onclick=end;document.addEventListener('keydown',k);
      (async function(){
        await wait(450);sfx.seal();el.classList.add('crack');await wait(450);
        el.classList.add('open');sfx.paper();await wait(650);
        el.classList.add('out-papers');shown.forEach(function(_,i){sfx.paper(i*.13);});
        await wait(500+shown.length*130);el.classList.add('ready');el.querySelector('.fx-go').focus({preventScroll:true});
      })();
    });
  }

  function toast(msg){var t=document.createElement('div');t.className='fx-toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);sfx.paper();requestAnimationFrame(function(){t.classList.add('in');});setTimeout(function(){t.classList.remove('in');setTimeout(function(){t.remove();},500);},3200);}

  /* Carimbo de tela cheia */
  function stamp(text,sub){var el=layer('fx-stamp','<div class="fx-st">'+esc(text)+'</div>'+(sub?'<div class="fx-cap">'+esc(sub)+'</div>':''));
    return skippable(el,async function(end){await wait(260);sfx.thud();await wait(1700);end();});}

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  function soundBtn(){if(document.getElementById('fx-som'))return;var b=document.createElement('button');b.type='button';b.id='fx-som';b.onclick=function(){audio();setMuted(!muted);if(!muted)sfx.beep();};document.body.appendChild(b);setMuted(muted);}
  if(document.body)soundBtn();else document.addEventListener('DOMContentLoaded',soundBtn);

  return {sfx:sfx,loop:loop,stop:stop,audio:audio,wait:wait,typeInto:typeInto,setMuted:setMuted,isMuted:function(){return muted;},
    dayTurn:dayTurn,envelope:envelope,toast:toast,stamp:stamp,calm:calm,esc:esc};
})();
