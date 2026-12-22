/* ===== Caso 4 · planta interativa do "32" (4 pavimentos + laje) e croqui do 3º andar (doc 1-06) ===== */
var MAPA=(function(){
  // salas: [id, x, y, w, h, nome, cor]; viewBox 0 0 800 500
  var F={
    0:{n:'TÉRREO',rooms:[
      ['portaria',300,330,200,130,'PORTARIA','#e6c98f'],['hall',300,200,200,130,'HALL','#efe3c4'],['escada0',520,200,90,90,'ESCADA','#d9d2bf'],['elev0',520,290,90,60,'ELEVADOR','#cfc7b2'],
      ['vestiario',60,200,220,150,'VESTIÁRIO','#cfe0d8'],['gerador',60,350,220,110,'GERADOR','#d9d2bf'],['fundos',300,140,200,60,'PORTA DOS FUNDOS','#efe3c4'],
      ['estac',100,20,600,120,'ESTACIONAMENTO (descoberto)','#c9d3cf'],['rua',60,470,680,26,'RUA BARÃO DE ITAMARACÁ','#bdb6a6']],
      extra:'<g class="cam" transform="translate(470 344)"><rect x="-10" y="-6" width="20" height="12" rx="2"/><path d="M10 -3 L18 -7 L18 7 L10 3Z"/><text x="0" y="24">CÂM. 1</text></g><g class="cam" transform="translate(680 40)"><rect x="-10" y="-6" width="20" height="12" rx="2"/><path d="M-10 -3 L-18 -7 L-18 7 L-10 3Z"/><text x="0" y="24">CÂM. 2</text></g>'+
        [0,1,2,3,4,5,6,7].map(function(i){return '<rect class="vaga" x="'+(130+i*68)+'" y="70" width="56" height="60"/><text class="vagan" x="'+(158+i*68)+'" y="124">'+(i+1)+'</text>';}).join('')+
        '<text class="lbl small" x="400" y="455">porta principal ⇩</text><text class="lbl small" x="660" y="488">esquina · fogueira ▸</text>'},
    1:{n:'1º ANDAR',rooms:[['redacao',60,40,430,300,'REDAÇÃO','#efe3c4'],['ilha1',510,40,110,100,'ILHA 1','#d6dde8'],['ilha2',510,140,110,100,'ILHA 2','#d6dde8'],['ilha3',510,240,110,100,'ILHA 3','#d6dde8'],
      ['copa',640,40,100,140,'COPA','#e8d7c8'],['escada1',640,200,100,140,'ESCADA','#d9d2bf'],['corr1',60,350,680,60,'CORREDOR','#e5ddc9']],
      extra:'<rect class="janela" x="60" y="40" width="8" height="300"/><text class="lbl small" x="140" y="330">janelas ⇦</text>'},
    2:{n:'2º ANDAR',rooms:[['estudio',60,40,380,300,'ESTÚDIO A','#d9cfe0'],['switcher',460,40,180,150,'SWITCHER · 201','#d6dde8'],['exibicao',460,190,180,150,'EXIBIÇÃO · 202','#d6dde8'],
      ['camarim',660,40,80,150,'CAMARIM','#efd9d9'],['escada2',660,190,80,150,'ESCADA','#d9d2bf'],['corr2',60,350,680,60,'CORREDOR','#e5ddc9']]},
    3:{n:'3º ANDAR',rooms:[['diretoria',60,40,240,130,'DIRETORIA · 301','#e6d6b8'],['fitoteca',60,180,240,200,'FITOTECA · 305','#cfe0d8'],['corr3',300,250,360,60,'CORREDOR (9 m)','#e5ddc9'],
      ['ferro',660,240,60,80,'ESCADA DE FERRO','#3b3b3b'],['escada3',320,320,100,90,'ESCADA','#d9d2bf']],
      extra:[1,2,3,4,5,6].map(function(n){return '<rect class="est'+(n===4?' e4':'')+'" x="80" y="'+(190+(n-1)*30)+'" width="150" height="14"/><text class="estn" x="70" y="'+(201+(n-1)*30)+'">'+n+'</text>';}).join('')+'<rect class="mesa" x="240" y="195" width="50" height="34"/>'},
    4:{n:'LAJE',rooms:[['laje',60,40,680,420,'LAJE','#c9d3cf'],['torre',540,80,160,160,'TORRE DO LINK','#bdb6a6'],['caixa',100,80,160,110,"CAIXA-D'ÁGUA",'#cfe0d8'],['portalaje',640,330,90,70,'PORTA DA LAJE','#8f8a7e']],
      extra:'<path class="torrex" d="M560 100 L680 220 M680 100 L560 220"/><text class="lbl small" x="400" y="460">vista do céu do centro: dá para ver os fogos do Pátio</text>'}
  };
  // informação de cada sala: [texto base, [estágio, texto, doc]...]
  var INFO={
    portaria:['Balcão do porteiro, monitor e o videocassete time-lapse do CFTV (as duas câmeras gravam nele). Ramal 101. A câmera 1 pega o balcão, a porta da rua e o pé da escada interna.',[[1,'CFTV câmera 1: balcão vazio a partir de 23:34:05; Jorge sai às 23:44:10.','1-09'],[2,'Livro da portaria de Cícero.','2-08'],[4,'Laudo de vídeo: interrupção da gravação às 22:10:05.','4-01'],[4,'Cícero retifica o que aconteceu às 22h10.','4-07']]],
    hall:['Hall de entrada. A escada interna sobe até o 3º andar.',[]],
    escada0:['Escada interna: sobe até o 3º. A câmera 1 pega só o pé da escada.',[]],
    elev0:['Elevador pequeno, quebrado desde maio. Aviso colado na porta.',[]],
    vestiario:['Vestiário com armários dos funcionários.',[[3,'Armário 14, de Tereza: a maleta de alumínio.','3-02']]],
    gerador:['Gerador e manutenção. Ramal 102.',[]],
    fundos:['Porta dos fundos para o estacionamento. Fora da câmera 1, dentro da câmera 2.',[[2,'Câmera 2: um homem de paletó sai por aqui às 23:30:41 e volta às 23:36:21.','2-10']]],
    estac:['Estacionamento descoberto, 8 vagas, portão para a rua lateral. A câmera 2 pega a porta dos fundos, as vagas e o céu acima dos telhados vizinhos.',[[2,'Vaga 3: o carro de Ronaldo Brandão.','2-10'],[2,'"Clarões" no céu às 23:46:01 (carimbo do CFTV).','2-10']]],
    rua:['Rua Barão de Itamaracá, 410, Santo Amaro. A dez minutos de moto do Pátio de São Pedro, atravessando o Capibaribe.',[[4,'Na esquina, a fogueira e a barraca de milho de Dona Zefinha.','4-07'],[4,'Carcaças de fita achadas no Cais de Santa Rita.','4-08']]],
    redacao:['Redação: mesas abertas. A de Tereza fica perto da janela. Ramal 110.',[[1,'V9 · mesa de Tereza: bolsa, cigarros, sombrinha seca.','1-05'],[2,'19h20: discussão de Ronaldo e Tereza perto da máquina de café.','2-15']]],
    ilha1:['Ilha de edição 1. Ramal 120.',[]],
    ilha2:['Ilha de edição 2, de Marcos Feitosa. Ramal 121.',[[2,'Marcos fechava o VT "Fogueiras". Às 23h35, Jorge passa pela porta.','2-05']]],
    ilha3:['Ilha de edição 3. Ramal 122. Tem dub deck (cópia de fitas).',[[3,'Reserva de 23/06, 14h–15h: Tereza, "dub 07 → C".','3-07']]],
    copa:['Copa. Ramal 130. Café, geladeira e uma televisão pequena.',[[2,'Jorge diz que ficou aqui "carregando bateria e vendo a novela".','2-03']]],
    escada1:['Escada interna.',[]],corr1:['Corredor do 1º andar.',[]],
    estudio:['Estúdio A: a bancada do telejornal. Ramal 203.',[[1,'Ronaldo ao vivo até 23:43:50 e de volta às 23:53:05 (horário do switcher).','1-08'],[2,'Edson e Tião ficaram no estúdio enquadrando a volta.','2-06']]],
    switcher:['Switcher: controle do jornal. Ramal 201. Relógio sincronizado pela Hora Certa (130).',[[2,'Valéria e Bené, das 23h20/23h25 às 00h05.','2-06'],[2,'23:46:10: a fitoteca (305) liga para o switcher.','2-07']]],
    exibicao:['Exibição (master). Ramal 202.',[[2,'Socorro e Marcos, das 23h48 ao fim do jornal.','2-06']]],
    camarim:['Camarim e maquiagem. Ramal 210.',[[2,'Neide e o secador "na marra, em vinte segundos".','2-06']]],
    escada2:['Escada interna.',[]],corr2:['Corredor do 2º andar.',[]],
    diretoria:['Sala de Heitor Lins, fechada à noite. Ramal 301.',[[2,'23:15:40: a portaria liga para o 301. Ninguém atende.','2-07']]],
    fitoteca:['Arquivo de fitas. Ramal 305. Seis estantes de aço cinza numeradas de 1 a 6. Na porta, a placa de cores do padrão de etiquetas.',[[1,'V4 a V8: sangue na quina da estante 4, sapatilha, telefone, livro aberto, lacunas na estante 1.','1-05'],[1,'A placa da porta.','1-11'],[2,'Ramal 305: ligações às 23:46:10 e 23:51:28; fora do gancho às 23:53:20.','2-07'],[3,'O livro de retirada de fitas.','3-06']]],
    corr3:['Corredor de 9 metros, piso vinílico bege, da fitoteca até a escada de ferro.',[[1,'V3 · sulco de borracha e rastro de fibras.','1-05'],[1,'Croqui do perito.','1-06']]],
    ferro:['Escada de ferro tipo marinheiro, pintada de preto, catorze degraus cilíndricos, até a porta da laje.',[[1,'V1 e V2 · o corpo e a escada.','1-05'],[3,'Tereza fumava sentada no último degrau de baixo.','3-01']]],
    escada3:['Chegada da escada interna, vinda do 2º andar.',[]],
    laje:['Laje do prédio.',[]],torre:['Torre do link de micro-ondas, com luz vermelha piscando.',[]],caixa:["Caixa-d'água.",[]],
    portalaje:['Porta metálica de acesso à laje. Encontrada aberta, presa por uma cunha de madeira, com a chuva entrando.',[[1,'Condições do local.','1-05']]]
  };
  var PINS={3:[[1,'V4',150,262],[1,'V5',120,282],[1,'V6',265,212],[1,'V1',600,280],[1,'V3',480,280]],0:[[1,'C1',470,344],[3,'14',150,250],[2,'C2',680,40]],1:[[1,'V9',90,90]]};
  var cur=0,sel=null;
  function stg(){return typeof S!=='undefined'?S.stage:4;}
  function svg(fl){
    var f=F[fl],s=stg();
    return '<svg id="floorsvg" viewBox="0 0 800 500" role="img" aria-label="Planta do '+f.n+'"><defs><pattern id="gq" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#c9bb97" stroke-width=".5"/></pattern></defs><rect width="800" height="500" fill="url(#gq)"/>'+
      f.rooms.map(function(r){return '<g class="room'+(sel===r[0]?' sel':'')+'" data-r="'+r[0]+'" tabindex="0" role="button" aria-label="'+r[5]+'"><rect x="'+r[1]+'" y="'+r[2]+'" width="'+r[3]+'" height="'+r[4]+'" fill="'+r[6]+'" fill-opacity=".55"/><rect x="'+r[1]+'" y="'+r[2]+'" width="'+r[3]+'" height="'+r[4]+'" fill="none" class="wall"/><text x="'+(r[1]+r[3]/2)+'" y="'+(r[2]+(r[4]>40?22:17))+'" class="lbl'+(r[0]==='ferro'?' inv':'')+'">'+r[5]+'</text></g>';}).join('')+
      (f.extra||'')+
      (PINS[fl]||[]).filter(function(p){return p[0]<=s;}).map(function(p){return '<g class="mpin'+(p[0]===s?' novo':'')+'" transform="translate('+p[2]+' '+p[3]+')"><circle class="halo" r="13"/><circle class="pin-in" r="11"/><text y="4">'+p[1]+'</text></g>';}).join('')+'</svg>';
  }
  function info(id){
    var I=INFO[id];if(!I)return '';var s=stg(),r=null;
    Object.keys(F).forEach(function(k){F[k].rooms.forEach(function(x){if(x[0]===id)r=x;});});
    var ev=I[1].filter(function(e){return e[0]<=s;});
    var oculto=I[1].length-ev.length;
    return '<h4>'+(r?r[5]:'')+'</h4><p>'+I[0]+'</p>'+(ev.length?'<ul>'+ev.map(function(e){return '<li>'+e[1]+' <a href="#" onclick="openDocFromMap(\''+e[2]+'\');return false">'+e[2]+'</a></li>';}).join('')+'</ul>':'')+(oculto?'<p class="small">Mais registros aparecem com os próximos envelopes.</p>':'');
  }
  function render(){
    var el=document.getElementById('maps');if(!el)return;
    el.innerHTML='<div class="mapwrap"><div class="maph">TV CAPIBARIBE · RUA BARÃO DE ITAMARACÁ, 410 · PLANTA ESQUEMÁTICA (sem escala) · toquem numa sala</div>'+
      '<div class="floorbar"><div class="floorbtns">'+[0,1,2,3,4].map(function(k){return '<button type="button" data-f="'+k+'" class="'+(k===cur?'on':'')+'">'+F[k].n+'</button>';}).join('')+'</div><div class="andarind" aria-hidden="true">'+(cur===0?'T':cur===4?'L':cur)+'</div></div>'+
      '<div class="mapgrid"><div class="mapvp" id="mapvp">'+svg(cur)+'</div><div class="mapinfo" id="mapinfo">'+(sel?info(sel):'<p class="small">Toquem numa sala para ver o que se sabe dela. Os marcadores (V1, V4…) são os vestígios do laudo de local.</p>')+'</div></div></div>'+
      (stg()>=1?'<div class="mapwrap"><div class="maph">CROQUI DO PERITO · 3º PAVIMENTO (documento 1-06)</div><div class="croqui-slot"></div></div>':'');
    el.querySelectorAll('.floorbtns button').forEach(function(b){b.onclick=function(){troca(+b.dataset.f);};});
    el.querySelectorAll('#floorsvg .room').forEach(function(g){var f=function(){sel=g.dataset.r;if(window.FX)FX.sfx.click();el.querySelectorAll('#floorsvg .room').forEach(function(x){x.classList.toggle('sel',x===g);});document.getElementById('mapinfo').innerHTML=info(sel);};g.onclick=f;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};});
    el.querySelectorAll('.croqui-slot').forEach(function(s){s.innerHTML=croqui();});
  }
  function troca(k){
    if(k===cur)return;var vp=document.getElementById('mapvp'),up=k>cur;
    if(window.FX)FX.sfx.paper();
    if(!vp||(window.FX&&FX.calm)){cur=k;sel=null;render();return;}
    vp.classList.add('moving',up?'up':'down');
    setTimeout(function(){cur=k;sel=null;render();var n=document.getElementById('mapvp');if(n){n.classList.add(up?'arrive-up':'arrive-down');}},380);
  }

  /* Croqui do 3º pavimento (1-06): papel quadriculado, escala 1:100 (1 m = 40 px) */
  function croqui(){
    var t='<svg class="croqui" viewBox="0 0 740 470" role="img" aria-label="Croqui do 3º pavimento feito pelo perito">'+
    '<defs><pattern id="qd" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#b9cbe0" stroke-width=".5"/></pattern><pattern id="mol" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#6f9fd0" stroke-width="1.2"/></pattern><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1f3f8a"/></marker></defs>'+
    '<rect width="740" height="470" fill="#fbfaf3"/><rect width="740" height="470" fill="url(#qd)"/>'+
    '<g class="cq-wall">'+
      '<rect x="40" y="40" width="240" height="100"/><rect x="40" y="150" width="240" height="200"/>'+
      '<path d="M280 230 H640 M280 290 H300 M380 290 H640 M640 230 V290"/><rect x="300" y="290" width="80" height="90"/>'+
    '</g>'+
    '<text class="cq-t" x="160" y="95">DIRETORIA</text><text class="cq-s" x="160" y="112">(fechada)</text>'+
    '<text class="cq-t" x="110" y="168">FITOTECA</text><text class="cq-t" x="340" y="345">ESCADA</text><text class="cq-s" x="340" y="362">INTERNA</text><text class="cq-s" x="340" y="376">(chegada do 2º)</text>'+
    // porta da fitoteca e placa
    '<path d="M280 240 V266" stroke="#fbfaf3" stroke-width="5"/><path d="M280 240 A26 26 0 0 1 306 266" class="cq-door"/><text class="cq-red" x="292" y="222">★</text><text class="cq-s" x="322" y="214" text-anchor="start">placa de cores</text>'+
    // estantes
    [1,2,3,4,5,6].map(function(n){var y=180+(n-1)*27;return '<rect class="cq-est'+(n===4?' e4':'')+'" x="58" y="'+y+'" width="150" height="13"/><text class="cq-n'+(n===4?' red':'')+'" x="50" y="'+(y+11)+'">'+n+'</text>';}).join('')+
    '<text class="cq-red" x="214" y="273" text-anchor="start">V4</text>'+
    '<ellipse cx="112" cy="282" rx="10" ry="5" class="cq-shoe"/><text class="cq-red" x="214" y="298" text-anchor="start">V5</text><path d="M212 294 L124 284" stroke="#c8231c" stroke-width="1"/>'+
    '<rect class="cq-mesa" x="222" y="168" width="50" height="40"/><rect x="236" y="176" width="16" height="10" fill="#333"/><text class="cq-s" x="247" y="200">305</text><text class="cq-red" x="226" y="224" text-anchor="start">V6, V7</text>'+
    // sulco (cheio) e rastro (pontilhado) até os pés
    '<path d="M286 252 H510" class="cq-sulco"/><path d="M286 266 H510" class="cq-rastro"/><text class="cq-red" x="400" y="248">V3</text>'+
    // água da chuva junto à escada
    '<rect x="560" y="231" width="80" height="58" fill="url(#mol)" opacity=".55"/>'+
    // corpo: pés para o corredor, cabeça junto à escada, braços acima da cabeça
    '<g class="cq-body"><circle cx="618" cy="259" r="9"/><path d="M609 259 H545 M545 259 L512 251 M545 259 L512 267 M609 252 L634 246 M609 266 L634 272"/></g><text class="cq-red" x="575" y="306">V1</text>'+
    // escada de ferro
    '<rect x="640" y="236" width="34" height="48" class="cq-ladder"/>'+[0,1,2,3,4,5].map(function(i){return '<path d="M640 '+(241+i*8)+' H674" class="cq-rung"/>';}).join('')+
    '<text class="cq-t" x="700" y="226">ESCADA</text><text class="cq-t" x="700" y="240">DE FERRO</text><text class="cq-red" x="700" y="304">V2</text>'+
    '<path d="M657 236 V150" class="cq-up" marker-end="url(#ar)"/><rect x="630" y="120" width="56" height="26" class="cq-laje"/><text class="cq-s" x="658" y="137">LAJE</text><text class="cq-s" x="658" y="110">porta aberta (cunha)</text>'+
    // rosa dos ventos e escala
    '<g transform="translate(680 420)"><circle r="20" class="cq-rose"/><path d="M0 -26 L6 0 L0 6 L-6 0Z" fill="#23201b"/><text class="cq-t" y="-30">N</text></g>'+
    '<g transform="translate(40 430)"><path d="M0 0 H120 M0 -5 V5 M40 -5 V5 M80 -5 V5 M120 -5 V5" stroke="#23201b"/><text class="cq-s" x="60" y="20">0 · 1 · 2 · 3 m (1:100)</text></g>'+
    '<path d="M286 300 H640" stroke="#23201b" stroke-dasharray="2 3"/><text class="cq-s" x="463" y="318">≈ 9 m</text>'+
    // anotações do perito
    '<text class="cq-hw" x="430" y="185">chuva entrando pela porta: piso molhado</text><text class="cq-hw" x="430" y="205">até 2 m da escada</text><path d="M560 210 Q585 220 590 232" class="cq-arrow" marker-end="url(#ar)"/>'+
    '<text class="cq-hw" x="500" y="400">posição de corpo arrastado pelos membros</text><text class="cq-hw" x="500" y="420">superiores, incompatível com queda de costas</text><path d="M560 385 Q585 330 590 276" class="cq-arrow" marker-end="url(#ar)"/>'+
    '<text class="cq-s" x="370" y="455">T. Maciel · 24/06/2000</text></svg>';
    return t;
  }
  return {render:render,croqui:croqui};
})();
