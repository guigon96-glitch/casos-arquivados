/* Caso 4 · as fitas do inquérito. Usado pelo jogo (index.html) e pela página dos QR Codes (v.html).
   Vídeos em vid/<clipe>.mp4. Se o arquivo faltar, a fita mostra "sem sinal" e abre a transcrição. */
var Fita=(function(){
  var LS='foradoar_v1';
  // osd: carimbo do CFTV interpolado do início ao fim do trecho (mesmos horários dos relatórios)
  var V={
    v1:{st:1,doc:'1-08',tipo:'tv',clips:['v1'],tit:'Gravação off-air · Capibaribe Noite',leg:'Gravação off-air · 23h43 e 23h53',etq:'CAP. NOITE 23/06 · OFF-AIR'},
    v2:{st:1,doc:'1-09',tipo:'cftv',clips:['v2'],tit:'CFTV · câmera 1 · portaria',leg:'Trecho 23:44:10 · Câmera 1',etq:'CFTV · T-120 · CAM 1',cam:'CAM 1',t0:'23:44:10',t1:'23:44:22'},
    v3:{st:2,doc:'2-10',tipo:'cftv',clips:['v3'],tit:'CFTV · câmera 2 · estacionamento',leg:'Trecho 23:30–23:36 · Câmera 2',etq:'CFTV · T-120 · CAM 2',cam:'CAM 2',t0:'23:30:41',t1:'23:36:21'},
    v4:{st:3,doc:'3-01',tipo:'cam',clips:['v4a','v4b'],tit:'Fita VHS-C "SE PRECISAR"',leg:"Fita VHS-C 'SE PRECISAR' · entregue por Fátima Arruda em 28/06",etq:'SE PRECISAR'},
    v5:{st:4,doc:'4-01',tipo:'cftv',clips:['v5'],tit:'CFTV · câmera 2 · estacionamento',leg:'Câmera 2 · 23:45:59 a 23:46:07',etq:'CFTV · T-120 · CAM 2',cam:'CAM 2',t0:'23:45:59',t1:'23:46:07'},
    v6:{st:3,doc:'3-09a',tipo:'vhs',clips:['v6a','v6b'],tit:'BRUTO 07-C · cópia de segurança',leg:'BRUTO 07-C · a partir de 18\'35"',etq:'DONOS DA ÁGUA · BRUTO 07-C · T.A.',maleta:1,tc0:18*60+35}
  };
  // transcrições em base64 (só para não ficarem legíveis num relance); decodificadas ao montar o aparelho
  var TR={
    v1:'PHA+PGI+VFItdjEgwrcgKEVudmVsb3BlIDEpIMK3IEdyYXZhw6fDo28gb2ZmLWFpciBkbyBDYXBpYmFyaWJlIE5vaXRlLCAyMy8wNjwvYj48L3A+PHA+UGxhbm8gMSwgYW50ZXMgZG8gaW50ZXJ2YWxvOiBvIGFwcmVzZW50YWRvciBSb25hbGRvIEJyYW5kw6NvLCBkZSBwYWxldMOzIGF6dWwtbWFyaW5obyBlIGdyYXZhdGEgdmVybWVsaGEsIGNhYmVsbyBzZWNvIGUgcGVudGVhZG8sIGRpejogIkUgYWdvcmEsIGEgZmVzdGEgcXVlIG7Do28gcGFyYSBubyBQw6F0aW8gZGUgU8OjbyBQZWRyby4iIENvcnRlLiBQbGFubyAyLCB2b2x0YSBkbyBpbnRlcnZhbG86IG8gbWVzbW8gYXByZXNlbnRhZG9yLCBjb20gbyA8Yj5jYWJlbG8gZW5jaGFyY2FkbyBlIGdydWRhZG8gbmEgdGVzdGEgZSBnb3RhcyBkZSDDoWd1YSBub3Mgb21icm9zIGRvIHBhbGV0w7M8L2I+LCB1bSBwb3VjbyBvZmVnYW50ZSwgZGl6OiAiRXN0YW1vcyBkZSB2b2x0YS4gQm9hIG5vaXRlLiIgU29tOiB2aW5oZXRhIGN1cnRhIGRvIHRlbGVqb3JuYWwgZW50cmUgb3MgcGxhbm9zLjwvcD4=',
    v2:'PHA+PGI+VFItdjIgwrcgKEVudmVsb3BlIDEpIMK3IENGVFYgY8OibWVyYSAxLCBwb3J0YXJpYSwgY2FyaW1ibyAyMzo0NDoxMDwvYj48L3A+PHA+SW1hZ2VtIGVtIHByZXRvIGUgYnJhbmNvLCBkbyBhbHRvLiA8Yj5PIGJhbGPDo28gZG8gcG9ydGVpcm8gZXN0w6EgdmF6aW88L2I+LCBjb20gYSBjYWRlaXJhIGFmYXN0YWRhLiBVbSByYXBheiBkZSBjYXBhIGVzY3VyYSBjb20gY2FwdXogdmVtIGRvIGxhZG8gZGEgZXNjYWRhIGUgY3J1emEgbyBoYWxsIGRlcHJlc3NhLCBjb20gPGI+dW1hIGJvbHNhIGdyYW5kZSBkZSBlcXVpcGFtZW50byBubyBvbWJybyBlc3F1ZXJkbywgZXN0dWZhZGEgZSBwZXNhZGE8L2I+LCBiYWxhbsOnYW5kby4gPGI+QSBtw6NvIGRpcmVpdGEgZmljYSBkZW50cm8gZG8gYm9sc28gZGEgY2FwYS48L2I+IEVsZSBlbXB1cnJhIGEgcG9ydGEgZGUgdmlkcm8gY29tIG8gb21icm8gZSBzYWkgbmEgY2h1dmEgZm9ydGUuIFNvbTogY2h1dmEsIG1vdG9yIGRvIHZpZGVvY2Fzc2V0ZS48L3A+',
    v3:'PHA+PGI+VFItdjMgwrcgKEVudmVsb3BlIDIpIMK3IENGVFYgY8OibWVyYSAyLCBlc3RhY2lvbmFtZW50bywgY2FyaW1ib3MgMjM6MzA6NDEgYSAyMzozNjoyMTwvYj48L3A+PHA+SW1hZ2VtIGNvbG9yaWRhIGUgZGVzYm90YWRhLCBkbyBhbHRvLCBjaHV2YSBmb3J0ZS4gVW0gaG9tZW0gZGUgcGFsZXTDsyBlc2N1cm8gc2FpIHBlbGEgcG9ydGEgZG9zIGZ1bmRvcyBjb20gdW0gam9ybmFsIHNvYnJlIGEgY2FiZcOnYSwgY29ycmUgYXTDqSB1bSBzZWTDoyBlc2N1cm8gZSBlbnRyYSBubyBsYWRvIGRvIG1vdG9yaXN0YS4gQSBsdXogaW50ZXJuYSBhY2VuZGUuIFBlbG8gcGFyYS1icmlzYSBtb2xoYWRvLCBlbGUgYXBhcmVjZSA8Yj5mYWxhbmRvIG51bSBjZWx1bGFyIGdyYW5kZSBkZSBhbnRlbmE8L2I+LCBzb3JyaW5kbyBlIGdlc3RpY3VsYW5kby4gU29tOiBjaHV2YSBiYXRlbmRvIG5vIHRldG8gZG9zIGNhcnJvcywgdHJvdsOjbyBkaXN0YW50ZS48L3A+',
    v4:'PHA+PGI+VFItdjQgwrcgKEVudmVsb3BlIDMpIMK3IEZpdGEgVkhTLUMgIlNFIFBSRUNJU0FSIiDCtyBkb2lzIHRyZWNob3M8L2I+PC9wPjxwPlRyZWNobyBBOiBzYWxhIGRlIGFwYXJ0YW1lbnRvLCBhYmFqdXIgYWNlc28sIHZlbnRpbGFkb3IgZGUgdGV0by4gVGVyZXphIEFycnVkYSwgc2VudGFkYSBubyBzb2bDoSwgZW5maWxlaXJhIG5hIG1lc2luaGEgcXVhdHJvIGZpdGFzIFZIUyBlbSBww6ksIGNvbSBldGlxdWV0YXMgZGUgY29yIGxpc2EuIERhIGVzcXVlcmRhIHBhcmEgYSBkaXJlaXRhIGRlIHF1ZW0gYXNzaXN0ZTogPGI+VkVSREUsIFZFUk1FTEhPLCBBTUFSRUxPLCBBWlVMPC9iPi4gVG9jYW5kbyB1bWEgcG9yIHVtYSwgZGl6OiA8Yj4iQ2FkYSBjb3IgdmFsZSBvIHF1ZSB2YWxlIG5hIHBvcnRhLiBWZXJkZSwgdmVybWVsaG8sIGFtYXJlbG8sIGF6dWwuIjwvYj48L3A+PHA+VHJlY2hvIEI6IGEgbWVzbWEgc2FsYS4gVGVyZXphIG9saGEgZGlyZXRvIHBhcmEgYSBsZW50ZSBlIGRpejogPGI+IlNlIGFjb250ZWNlciBhbGd1bWEgY29pc2EgY29taWdvLCBmb2kgYSBmaXRhIHNldGUuIjwvYj48L3A+',
    v5:'PHA+PGI+VFItdjUgwrcgKEVudmVsb3BlIDQpIMK3IENGVFYgY8OibWVyYSAyLCBlc3RhY2lvbmFtZW50bywgY2FyaW1ib3MgMjM6NDU6NTkgYSAyMzo0NjowNzwvYj48L3A+PHA+TyBtZXNtbyBlbnF1YWRyYW1lbnRvIGRvIGVzdGFjaW9uYW1lbnRvLCB2YXppbywgY2h1dmEgZmluYS4gUG9yIGRvaXMgc2VndW5kb3MgbmFkYSBhY29udGVjZS4gQSBwYXJ0aXIgZG8gY2FyaW1ibyA8Yj4yMzo0NjowMTwvYj4sIG8gY8OpdSBhY2ltYSBkb3MgdGVsaGFkb3Mgdml6aW5ob3Mgc2UgYWNlbmRlIGNvbSA8Yj5lc3RvdXJvcyBjb2xvcmlkb3MgZGUgZm9nb3MgZGUgYXJ0aWbDrWNpbzwvYj4gKGRvdXJhZG8sIHZlcm1lbGhvLCB2ZXJkZSksIGNvbSByZWZsZXhvcyBubyB0ZXRvIGRvcyBjYXJyb3MuIFNvbTogZXN0cm9uZG9zIGFiYWZhZG9zIGRlIGZvZ29zLCBtdWx0aWTDo28gZGlzdGFudGUgY29tZW1vcmFuZG8uPC9wPg==',
    v6:'PHA+PGI+VFItdjYgwrcgKEVudmVsb3BlIDMsIGRlbnRybyBkYSBtYWxldGEpIMK3IEJSVVRPIDA3LUMsIGEgcGFydGlyIGRlIDE4JzM1IiDCtyBkb2lzIHRyZWNob3M8L2I+PC9wPjxwPlRyZWNobyBBOiBTZXJ0w6NvLCBzb2wgZm9ydGUuIERhbWnDo28gRmVycmVpcmEsIGRlIGNoYXDDqXUgZGUgcGFsaGEsIHNlbnRhZG8gbnVtIGJhbmNvIGRlIG1hZGVpcmEsIG9saGEgcGFyYSBmb3JhIGRvIHF1YWRyby4gVm96IGZlbWluaW5hIGZvcmEgZGUgcXVhZHJvOiA8Yj4iSm9yZ2UsIGRlc2xpZ2EgYSBjw6JtZXJhLiI8L2I+IFZveiBtYXNjdWxpbmEsIGNvbGFkYSBhbyBtaWNyb2ZvbmU6IDxiPiJEZXNsaWd1ZWksIFRlcmV6YS4iPC9iPiBBIGltYWdlbSDDqSBjb2JlcnRhIGUgZmljYSBwcmV0YS48L3A+PHA+VHJlY2hvIEI6IDxiPnRlbGEgcHJldGEgZG8gY29tZcOnbyBhbyBmaW0uIE8gw6F1ZGlvIGNvbnRpbnVhPC9iPjogdmVudG8sIGNpZ2FycmFzLCB1bSBib2RlIGFvIGxvbmdlLiBBIHZveiBkZSBEYW1pw6NvLCBtYWlzIGJhaXhhOiA8Yj4iTyBwb8OnbyBkZSBSaWFjaG8gRnVuZG8gbnVuY2EgZXhpc3RpdS4iPC9iPjwvcD4='
  };
  function ld(){try{return JSON.parse(localStorage.getItem(LS))||{};}catch(e){return {};}}
  function patch(fn){var s=ld();fn(s);try{localStorage.setItem(LS,JSON.stringify(s));}catch(e){}}
  // no jogo, o app guarda o estado em memória e oferece estes ganchos; na v.html, grava direto
  function marcaVisto(id){if(window.onFitaVista)window.onFitaVista(id);else patch(function(s){s.vistos=s.vistos||{};s.vistos[id]=1;});}
  function maletaAberta(){return window.maletaAberta?window.maletaAberta():!!ld().maleta;}
  function sx(n){var s=window.FX&&FX.sfx;if(s&&s[n])s[n]();}
  function seg(t){var p=t.split(':');return +p[0]*3600+(+p[1])*60+(+p[2]);}
  function hms(n,sep){n=Math.max(0,Math.floor(n));return [Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60].map(function(x){return (x<10?'0':'')+x;}).join(sep||':');}
  // FDA-V1, fda v01, FDA_V1, V1, 1... e os atalhos FDA-COFRE (código da maleta) e FDA-SITE (início)
  function codigo(txt){var t=String(txt||'').toUpperCase().replace(/\s/g,'').replace(/[\u2013\u2014_.]/g,'-'),m=t.match(/^(?:FDA-?)?(?:V-?)?0?([1-6])$/);if(m)return 'v'+m[1];m=t.match(/^(?:FDA-?)?(COFRE|SITE)$/);return m?m[1].toLowerCase():null;}

  /* ---------- o aparelho ---------- */
  function html(id){
    var v=V[id];
    var osd=v.tipo==='cftv'?'<div class="vo cftv-osd"><b>'+v.cam+'</b><span>23-06-2000</span><span class="ts">'+v.t0+'</span><i>TL 24H</i></div><div class="vo recdot">● REC</div>'
      :v.tipo==='cam'?'<div class="vo cam-osd"><span class="pl">▶ PLAY</span><span class="bat"><i></i></span><span class="ctr">0:00:00</span><span class="sp">SP</span></div><div class="vo brackets"></div>'
      :'<div class="vo tv-osd">▶ PLAY</div>';
    var base=v.tipo==='vhs'?'<div class="vcr-base"><span class="slot"></span><span class="tc">0:18:35</span><span class="vu"><i></i><i></i></span><span class="lbl">VIDEOCASSETE · SP</span><span class="tally"></span></div>'
      :v.tipo==='tv'?'<div class="tv-base"><span class="knob"></span><span class="knob"></span><span class="ch">32</span></div>'
      :v.tipo==='cftv'?'<div class="cftv-base"><span>MONITOR · '+v.cam+'</span><span class="led"></span></div>':'<div class="cam-base"><span>VHS-C · VIEWFINDER</span></div>';
    return '<div class="vplayer tipo-'+v.tipo+'" data-id="'+id+'">'+
      '<div class="aparelho"><div class="tela"><video playsinline preload="metadata"></video>'+osd+'<div class="vo scan"></div><div class="vo neve"></div><div class="vo semsinal"><b>SEM SINAL</b><small>Esta fita ainda não foi digitalizada. Leiam a transcrição.</small></div>'+
      '<button type="button" class="vo capa" aria-label="Inserir a fita e assistir"><span class="cassete '+(v.tipo==='cam'?'vhsc':'')+'"><em>'+v.etq+'</em></span><b>▶ Inserir a fita</b></button></div>'+base+'</div>'+
      '<div class="vctl"><button type="button" class="pp" disabled>❚❚</button><button type="button" class="rw">⟲ Do início</button><span class="parte"></span><button type="button" class="trb">Transcrição</button></div>'+
      '<div class="vtr" hidden>'+CR.b64(TR[id])+'</div></div>';
  }
  function mount(el,id){
    var v=V[id];el.innerHTML=html(id);
    var P=el.querySelector('.vplayer'),vid=P.querySelector('video'),capa=P.querySelector('.capa'),pp=P.querySelector('.pp'),rw=P.querySelector('.rw'),parte=P.querySelector('.parte'),tr=P.querySelector('.vtr'),ts=P.querySelector('.ts'),ctr=P.querySelector('.ctr'),tc=P.querySelector('.tc');
    var i=0,falhou=false,tape=null,dur=v.clips.map(function(){return 8;});
    function antes(){var t=0;for(var k=0;k<i;k++)t+=dur[k];return t;}
    function setClip(n){i=n;vid.src='vid/'+v.clips[n]+'.mp4';parte.textContent=v.clips.length>1?'trecho '+'AB'[n]+' de '+v.clips.length:'';}
    function falha(){if(falhou)return;falhou=true;marcaVisto(id);P.classList.add('erro');tr.hidden=false;pp.disabled=true;if(window.FX)FX.stop(tape,.2);}
    vid.addEventListener('error',falha);
    vid.addEventListener('loadedmetadata',function(){if(isFinite(vid.duration)&&vid.duration>0)dur[i]=vid.duration;});
    vid.addEventListener('play',function(){P.classList.add('rodando');pp.textContent='❚❚';pp.disabled=false;marcaVisto(id);if(window.FX&&!tape)tape=FX.loop('tape');});
    vid.addEventListener('pause',function(){P.classList.remove('rodando');pp.textContent='▶';if(window.FX){FX.stop(tape,.2);tape=null;}});
    vid.addEventListener('ended',function(){if(i<v.clips.length-1){setClip(i+1);vid.play().catch(function(){});}else{P.classList.add('fim');pp.textContent='▶';}});
    vid.addEventListener('timeupdate',function(){
      var d=dur[i],f=Math.min(1,vid.currentTime/d);
      if(ts){var a=seg(v.t0),b=seg(v.t1);ts.textContent=hms(a+(b-a)*f);}
      if(ctr)ctr.textContent=hms(antes()+vid.currentTime).replace(/^0/,'');
      if(tc)tc.textContent=hms(v.tc0+antes()+vid.currentTime).replace(/^0/,'');
    });
    capa.onclick=function(){
      if(window.FX)FX.audio();
      P.classList.add('inserindo');sx('insert');
      setClip(0);var pr=vid.play();if(pr&&pr.catch)pr.catch(function(e){if(e&&e.name==='NotSupportedError')falha();});
      setTimeout(function(){P.classList.add('pronto');},window.FX&&FX.calm?0:950);
    };
    pp.onclick=function(){sx('clack');if(P.classList.contains('fim')){P.classList.remove('fim');setClip(0);vid.play();return;}if(vid.paused)vid.play();else vid.pause();};
    rw.onclick=function(){sx('clack');if(falhou)return;P.classList.remove('fim');P.classList.add('inserindo','pronto');setClip(0);vid.play().catch(function(){});};
    P.querySelector('.trb').onclick=function(){tr.hidden=!tr.hidden;sx('paper');if(!tr.hidden)marcaVisto(id);};
    return P;
  }

  /* ---------- no jogo: modal ---------- */
  function abrir(id){
    var v=V[id];if(!v)return;
    if(v.maleta&&!maletaAberta()){if(window.FX)FX.toast('A fita 07-C está dentro da maleta trancada.');if(window.go)go('maleta');return;}
    var m=document.getElementById('modal'),inner=document.getElementById('modalInner');
    inner.className='inner fita-modal';
    inner.innerHTML='<div class="fita-head"><span class="fh-cod">FDA-'+id.toUpperCase()+'</span><b>'+v.tit+'</b><small>'+v.leg+' · documento '+v.doc.toUpperCase()+'</small></div><div class="fita-slot"></div>';
    mount(inner.querySelector('.fita-slot'),id);
    m.classList.add('open');
  }
  return {V:V,TR:TR,mount:mount,abrir:abrir,codigo:codigo,ld:ld,patch:patch};
})();
