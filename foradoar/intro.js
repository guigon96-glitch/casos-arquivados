// Abertura do Caso 4: a TV sai do chiado, barras de cor, vinheta do telejornal, chuva sobre o "32".
// Abre sozinha no primeiro acesso; ?intro força; Intro.play() reprisa. Som sintetizado (fx.js).
var Intro=(function(){
  var root,run=0,loops=[],sfx=FX.sfx,raf=0;
  function loop(k){var h=FX.loop(k);if(h)loops.push(h);return h;}
  function stop(h,f){FX.stop(h,f);loops=loops.filter(function(x){return x!==h;});}
  function wait(ms,id){return new Promise(function(ok,no){setTimeout(function(){id===run?ok():no('x');},ms);});}
  function $(s){return root.querySelector(s);}
  function show(id){root.querySelectorAll('.sc').forEach(function(s){s.classList.toggle('on',s.id===id);});}
  async function type(el,lines,id,opt){
    opt=opt||{};el.innerHTML='';
    for(var i=0;i<lines.length;i++){
      var l=document.createElement('span');l.className='l';el.appendChild(l);var cur=document.createElement('span');cur.className='cur';
      for(var c=0;c<lines[i].length;c++){l.textContent=lines[i].slice(0,c+1);l.appendChild(cur);if(lines[i][c]!==' ')sfx.key();await wait((opt.speed||48)+Math.random()*36,id);}
      await wait(opt.pause||650,id);if(i<lines.length-1)cur.remove();
    }
  }
  // chiado de TV em canvas pequeno, ampliado pelo CSS (barato no celular)
  function neve(cv){
    var x=cv.getContext('2d'),w=cv.width=160,h=cv.height=120,img=x.createImageData(w,h),d=img.data;
    function f(){for(var i=0;i<d.length;i+=4){var v=Math.random()*255|0;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255;}x.putImageData(img,0,0);if(!FX.calm&&root)raf=requestAnimationFrame(f);}
    f();
  }
  async function film(id){
    var st=loop('static');show('s-neve');neve($('#s-neve canvas'));await wait(1700,id);
    stop(st,.15);cancelAnimationFrame(raf);$('#s-neve').classList.add('liga');await wait(350,id);
    show('s-barras');sfx.bars(2.4);await wait(2600,id);
    $('#s-barras').classList.add('off');sfx.hiss();await wait(300,id);
    show('s-vinheta');sfx.sting();await wait(1500,id);
    await type($('#s-vinheta .type'),['Sexta-feira, 23 de junho de 2000.','Véspera de São João.'],id);
    await wait(500,id);
    var rain=loop('rain');show('s-chuva');await wait(900,id);
    await type($('#s-chuva .type'),['Recife. Chove sobre o Pátio de São Pedro.','No 3º andar do canal 32, a porta da laje está aberta.'],id);
    await wait(700,id);
    show('s-portaria');sfx.rec();await wait(700,id);
    await type($('#s-portaria .type'),['00h09. Tereza Arruda é encontrada','ao pé da escada de ferro.'],id,{pause:900});
    stop(rain,1.2);
    $('#s-portaria .corta').classList.add('go');sfx.static(.6);await wait(650,id);
    show('s-preto');await wait(900,id);
    await type($('#s-preto .type'),['A emissora diz: acidente.'],id,{speed:90,pause:1600});
    show('s-card');await wait(520,id);sfx.thud();
    await wait(2200,id);$('#s-card .btn').focus({preventScroll:true});
  }
  function html(){
    return '<div class="ctl"><button type="button" data-a="mute" aria-pressed="'+FX.isMuted()+'">'+(FX.isMuted()?'🔇 Sem som':'🔊 Som')+'</button><button type="button" data-a="skip">Pular ›</button></div>'+
    '<section class="sc" id="s-neve"><canvas aria-hidden="true"></canvas><div class="crt"></div></section>'+
    '<section class="sc" id="s-barras"><div class="smpte" aria-hidden="true"><div class="b1"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="b2"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="b3"><i></i><i></i><i></i><i></i><i></i></div></div><div class="idcanal">TV CAPIBARIBE · CANAL 32 · RECIFE</div><div class="scan"></div></section>'+
    '<section class="sc" id="s-vinheta"><div class="vin" aria-hidden="true"><div class="anel"></div><div class="anel a2"></div><div class="logo"><span>CAPIBARIBE</span><b>NOITE</b></div><div class="faixa"></div></div><div class="scan"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc" id="s-chuva"><div class="ph kb" style="background-image:url(img/cover.jpg)"></div><div class="rain"></div><div class="rain r2"></div><div class="sodio"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc cctv" id="s-portaria"><div class="ph" style="background-image:url(img/f4.jpg)"></div><div class="scan"></div><div class="roll"></div><div class="osd"><span class="rec">● REC</span></div><div class="corta"></div><div class="vig"></div><div class="type" aria-live="polite"></div></section>'+
    '<section class="sc" id="s-preto"><div class="type big" aria-live="polite"></div></section>'+
    '<section class="sc final" id="s-card"><div class="ph" style="background-image:url(img/cover.jpg)"></div><div class="vig"></div><div class="rain"></div><div class="stampx"><i class="recdot"></i> CASO Nº 4 · EM ABERTO</div><h2>Fora do Ar</h2><p>O delegado quer o caso encerrado na sexta, 30/06, às 18h.<br>Vocês têm quatro dias.</p><div class="days"><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span></div><button type="button" class="btn" data-a="end">Aceitar o caso →</button></section>'+
    '<div class="grain"></div>'+
    '<div class="gate"><div class="k">Delegacia de Homicídios · Inquérito 0611/2000</div><button type="button" class="power" data-a="start"><span>⏻</span>LIGAR A TV</button><small>Melhor com som · cerca de 40 segundos</small></div>';
  }
  function close(){
    run++;cancelAnimationFrame(raf);loops.slice().forEach(function(h){stop(h,.6);});
    if(typeof S!=='undefined'&&!S.intro){S.intro=1;save();}
    if(!root)return;var r=root;root=null;r.classList.add('out');document.removeEventListener('keydown',key);
    setTimeout(function(){r.remove();document.body.style.overflow='';},900);
  }
  function key(e){if(e.key==='Escape')close();}
  function play(){
    if(root)return;
    root=document.createElement('div');root.id='intro';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Abertura do caso');
    root.innerHTML=html();document.body.appendChild(root);document.body.style.overflow='hidden';
    root.addEventListener('click',function(e){
      var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
      if(a==='skip'||a==='end')close();
      if(a==='mute'){var mu=!FX.isMuted();FX.setMuted(mu);b.textContent=mu?'🔇 Sem som':'🔊 Som';b.setAttribute('aria-pressed',mu);}
      if(a==='start'){FX.audio();$('.gate').classList.add('off');var id=++run;film(id).catch(function(){});}
    });
    document.addEventListener('keydown',key);
    $('.power').focus({preventScroll:true});
  }
  if(location.search.indexOf('intro')>-1||(typeof S!=='undefined'&&!S.intro&&location.hash!=='#maleta'))play(); // QR da maleta vai direto ao código
  return {play:play};
})();
