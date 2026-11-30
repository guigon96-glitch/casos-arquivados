// Abertura do modo investigação: cenas com texto datilografado e som sintetizado (Web Audio, sem arquivos).
// Abre sozinha num jogo novo; ?intro força; Intro.play() reprisa.
var Intro=(function(){
  var root,ac,master,muted=false,run=0,loops=[];

  // ---------- som ----------
  function audio(){
    if(ac)return;
    try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
    master=ac.createGain();master.gain.value=muted?0:.9;master.connect(ac.destination);
  }
  var noiseBuf;
  function noise(){if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}var s=ac.createBufferSource();s.buffer=noiseBuf;return s;}
  function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);}
  function burst(freq,q,peak,dec,type){if(!ac)return;var t=ac.currentTime,s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type=type||'bandpass';f.frequency.value=freq;f.Q.value=q;env(g,t,.002,peak,dec);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dec+.05);}
  function tone(freq,peak,dec,type,when){if(!ac)return;var t=ac.currentTime+(when||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=freq;env(g,t,.005,peak,dec);o.connect(g);g.connect(master);o.start(t);o.stop(t+dec+.05);}
  var sfx={
    key:function(){burst(1800+Math.random()*1400,3,.35,.045);burst(250,1,.15,.03,'lowpass');},
    bell:function(){tone(2350,.12,.9);tone(4700,.04,.5);},
    flash:function(){burst(5000,.7,.5,.18,'highpass');tone(1900,.05,.25,'triangle');},
    tick:function(){tone(140,.18,.06,'square');burst(900,4,.1,.04);},
    ding:function(){tone(1318,.28,1.6);tone(1046,.28,2.2,'sine',.42);},
    thud:function(){if(!ac)return;var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(38,t+.25);env(g,t,.004,.9,.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+.5);burst(400,.8,.5,.15,'lowpass');},
    static:function(dur){if(!ac)return;var t=ac.currentTime,s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();s.loop=true;f.type='highpass';f.frequency.value=900;g.gain.setValueAtTime(.32,t);g.gain.setValueAtTime(.32,t+dur-.05);g.gain.linearRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);}
  };
  function loop(kind){ // chuva e zumbido grave de tensão, com fade
    if(!ac)return;var t=ac.currentTime,g=ac.createGain(),src,f=ac.createBiquadFilter();g.gain.setValueAtTime(0.0001,t);
    if(kind==='rain'){src=noise();src.loop=true;f.type='lowpass';f.frequency.value=1400;g.gain.exponentialRampToValueAtTime(.16,t+2.5);}
    else{src=ac.createOscillator();src.type='sawtooth';src.frequency.value=49;f.type='lowpass';f.frequency.value=180;g.gain.exponentialRampToValueAtTime(.12,t+4);}
    src.connect(f);f.connect(g);g.connect(master);src.start(t);var h={g:g,src:src};loops.push(h);return h;
  }
  function stop(h,fade){if(!h||!ac)return;var t=ac.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(Math.max(h.g.gain.value,.0001),t);h.g.gain.exponentialRampToValueAtTime(.0001,t+(fade||1));h.src.stop(t+(fade||1)+.05);loops=loops.filter(function(x){return x!==h;});}

  // ---------- tempo ----------
  function wait(ms,id){return new Promise(function(ok,no){setTimeout(function(){id===run?ok():no('x');},ms);});}
  function $(s){return root.querySelector(s);}
  function show(id){root.querySelectorAll('.sc').forEach(function(s){s.classList.toggle('on',s.id===id);});}
  async function type(el,lines,id,opt){
    opt=opt||{};el.innerHTML='';
    for(var i=0;i<lines.length;i++){
      var l=document.createElement('span');l.className='l';el.appendChild(l);var cur=document.createElement('span');cur.className='cur';
      for(var c=0;c<lines[i].length;c++){l.textContent=lines[i].slice(0,c+1);l.appendChild(cur);if(lines[i][c]!==' ')sfx.key();await wait((opt.speed||52)+Math.random()*40,id);}
      sfx.bell();await wait(opt.pause||650,id);if(i<lines.length-1)cur.remove();
    }
  }

  // ---------- roteiro ----------
  async function film(id){
    var rain=loop('rain');
    show('s-hotel');await wait(900,id);
    await type($('#s-hotel .type'),['São Paulo. Sábado, 15 de setembro de 2007.','Hotel Marquês de Itu, Jardins.'],id);
    await wait(1200,id);
    show('s-festa');await wait(700,id);
    await type($('#s-festa .type'),['O casamento mais comentado da temporada.','Helena Toledo e Rodrigo Saad.'],id);
    await wait(900,id);
    show('s-marina');await wait(350,id);sfx.flash();$('#s-marina .flash').classList.add('go');await wait(900,id);
    await type($('#s-marina .type'),['Marina Toledo. Irmã da noiva. Madrinha.'],id);
    await wait(1100,id);
    stop(rain,2);var drone=loop('drone');
    show('s-cctv');var fl=$('#s-cctv .floor b');
    await wait(1200,id);
    for(var f=1;f<=7;f++){fl.innerHTML=(f===1?'T':f)+'<i>'+(f===7?'':'▲')+'</i>';sfx.tick();await wait(f===7?200:850,id);}
    sfx.ding();
    await type($('#s-cctv .type'),['01h12. Ela sobe sozinha ao 7º andar.'],id,{pause:1400});
    $('#s-cctv .static').classList.add('go');sfx.static(.7);await wait(700,id);
    stop(drone,.1);show('s-black');await wait(1300,id);
    await type($('#s-black .type'),['Ninguém a viu descer.'],id,{speed:95,pause:1800});
    show('s-card');await wait(560,id);sfx.thud();
    await wait(2600,id);$('#s-card .btn').focus({preventScroll:true});
  }

  // ---------- montagem ----------
  function html(){
    return '<div class="ctl"><button type="button" data-a="mute" aria-pressed="false">🔊 Som</button><button type="button" data-a="skip">Pular ›</button></div>'+
    '<section class="sc" id="s-hotel"><div class="ph kb" style="background-image:url(img/cover.jpg)"></div><div class="rain"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc" id="s-festa"><div class="ph kb" style="background-image:url(img/f1.jpg)"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc" id="s-marina"><div class="ph" style="background-image:url(img/f1.jpg);filter:blur(10px) brightness(.3)"></div><div class="pol"><img src="img/marina.jpg" alt="Marina Toledo, de vestido verde, na festa"><span>Marina</span></div><div class="flash"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc cctv" id="s-cctv"><div class="ph" style="background-image:url(img/c1.jpg)"></div><div class="scan"></div><div class="roll"></div><div class="osd"><span class="rec">REC</span></div><div class="floor" aria-hidden="true"><small>ANDAR</small><b>T</b></div><div class="static"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc" id="s-black"><div class="type big" aria-live="polite"></div></section>'+
    '<section class="sc final" id="s-card"><div class="ph" style="background-image:url(img/cover.jpg)"></div><div class="vig"></div><div class="stampx">CASO Nº 3 · EM ABERTO</div><h2>A Madrinha<br>do 7º Andar</h2><p>A polícia acha que ela fugiu. O caso vai para a gaveta na sexta, às 18h.</p><div class="days"><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span><span>SEX</span></div><button type="button" class="btn" data-a="end">Aceitar o caso →</button></section>'+
    '<div class="grain"></div>'+
    '<div class="gate"><div class="k">Arquivo · Caso nº 3 · Modo investigação</div><button type="button" class="fold" data-a="start">ABRIR O ARQUIVO<em>CONFIDENCIAL</em></button><small>Melhor com som · cerca de 40 segundos</small></div>';
  }
  function close(){
    run++;loops.slice().forEach(function(h){stop(h,.6);});
    if(!root)return;var r=root;root=null;r.classList.add('out');document.removeEventListener('keydown',key);
    setTimeout(function(){r.remove();document.body.style.overflow='';},900);
  }
  function key(e){if(e.key==='Escape')close();}
  function play(){
    if(root)return;
    root=document.createElement('div');root.id='intro';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Introdução do caso');
    root.innerHTML=html();document.body.appendChild(root);document.body.style.overflow='hidden';
    root.addEventListener('click',function(e){
      var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
      if(a==='skip'||a==='end')close();
      if(a==='mute'){muted=!muted;b.textContent=muted?'🔇 Sem som':'🔊 Som';b.setAttribute('aria-pressed',muted);if(master)master.gain.value=muted?0:.9;}
      if(a==='start'){audio();if(ac&&ac.state==='suspended')ac.resume();$('.gate').classList.add('off');var id=++run;film(id).catch(function(){});}
    });
    document.addEventListener('keydown',key);
    $('.fold').focus({preventScroll:true});
  }
  var q=location.search.indexOf('intro')>-1;
  if(q||(typeof G!=='undefined'&&!G.day))play();
  return {play:play};
})();
