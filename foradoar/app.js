/* ================== CASO 4 · FORA DO AR · APP ================== */
const LS='foradoar_v1';
const FRESH=()=>({stage:1,read:{},notes:{},hints:{},erros:{},forcados:{},maleta:0,maletaLog:[],vistos:{},qh:[],intro:0,rel:null});
let S=FRESH();
try{const s=JSON.parse(localStorage.getItem(LS));if(s)S=Object.assign(S,s);}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function resetAll(){if(!confirm('Apagar todo o progresso deste caso neste navegador?'))return;S=FRESH();save();try{['board','timeline','interrog'].forEach(k=>localStorage.removeItem('foradoar_tools_'+k));}catch(e){}location.href=location.pathname;}
// a página dos QR (v.html) pode abrir a maleta e marcar fitas em outra aba: junta sem perder nada
window.addEventListener('storage',e=>{if(e.key!==LS||!e.newValue)return;try{const n=JSON.parse(e.newValue);S.vistos=Object.assign({},n.vistos,S.vistos);if(n.maleta&&!S.maleta){S.maleta=1;S.maletaLog=n.maletaLog||S.maletaLog;}renderAll();}catch(x){}});
window.onFitaVista=id=>{if(!S.vistos[id]){S.vistos[id]=1;save();renderFitas();}};
window.maletaAberta=()=>!!S.maleta;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* imagem que ainda não existe: cartão discreto no lugar do ícone quebrado */
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG'||im.dataset.f)return;im.dataset.f=1;im.classList.add('falta');
 const t=esc(im.alt||'imagem em produção').slice(0,60);
 im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#16302f"/><rect x="12" y="12" width="376" height="276" fill="none" stroke="#e08a2e" stroke-opacity=".35" stroke-dasharray="6 6"/><circle cx="200" cy="120" r="26" fill="none" stroke="#e08a2e" stroke-width="3" opacity=".7"/><rect x="170" y="98" width="60" height="44" rx="6" fill="none" stroke="#e08a2e" stroke-width="3" opacity=".7"/><text x="200" y="190" font-family="monospace" font-size="15" fill="#d8cdb2" text-anchor="middle">${t}</text><text x="200" y="214" font-family="monospace" font-size="11" fill="#8fa9a4" text-anchor="middle">foto em revelação</text></svg>`);},true);

function go(v,kit){
 if(v==='maleta'&&S.stage<3&&!kit){FX.toast('A maleta chega no Envelope 3.');return;}
 document.querySelectorAll('section.view').forEach(s=>s.classList.toggle('active',s.id==='v-'+v));
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.v===v));
 try{history.replaceState(null,'','#'+v);}catch(e){}window.scrollTo({top:0,behavior:FX.calm?'auto':'smooth'});
 if(v==='mapa')MAPA.render();if(v==='maleta')renderMaleta();if(v==='fitas')renderFitas();if(v==='dicas')renderHints();if(v==='acusacao')renderRel();
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>go(b.dataset.v));

$('regras').innerHTML=RULES;
$('caso').innerHTML=CASE;
$('victims').innerHTML=`<div class="card victim"><img class="portrait" src="img/${VICTIM.id}.jpg" alt="${VICTIM.name}"><div class="role">Vítima · ${VICTIM.role}</div><h4>${VICTIM.name}</h4><div class="small">${VICTIM.age} anos</div><p>${VICTIM.desc}</p><div class="facts">${VICTIM.when}</div></div>`;
$('chars').innerHTML=CHARS.map(c=>`<div class="card"><img class="portrait" src="img/p_${c.id}.jpg" alt="${c.name}"><div class="role">${c.role}</div><h4>${c.name}</h4><div class="small">${c.age} anos</div><p>${c.desc}</p><div class="facts">${c.facts}</div></div>`).join('');
$('witness').innerHTML=WIT.map(w=>`<div class="card">${w[0]?`<img class="portrait sm" src="img/${w[0]}.jpg" alt="${w[1]}">`:''}<div class="role">Outros</div><h4 style="font-size:17px">${w[1]}</h4><p style="font-size:14px">${w[2]}</p></div>`).join('');

/* ---------- CONTAGEM ---------- */
function renderCount(){
 $('countdown').innerHTML=[1,2,3,4,5].map(d=>`<span class="day ${d<S.stage?'past':d===S.stage?'now':''} ${d===5?'prazo':''}">${['SEG','TER','QUA','QUI','SEX'][d-1]}<b>${25+d}/06</b></span>`).join('')+`<span class="cdtext"><i class="recdot"></i>Dia ${S.stage} de 4 · ${DAYS[S.stage]} · relatório na sexta, 30/06, às 18h</span>`;
 document.querySelector('#tabs [data-v=maleta]').classList.toggle('dis',S.stage<3);
 const prox=S.stage>=4?['Relatório final',"go('acusacao')"]:S.stage===3&&!S.maleta?['Próximo: maleta',"go('maleta')"]:[`Próximo: lacre do Envelope ${S.stage+1} →`,'irLacre()'];
 $('countdown').insertAdjacentHTML('beforeend',`<button type="button" class="cdnext" onclick="${prox[1]}">${prox[0]}</button>`);
}
function irLacre(){go('arquivo');const g=$('gate'+(S.stage+1))||$('doclist');if(g)g.scrollIntoView({behavior:FX.calm?'auto':'smooth',block:'center'});}

/* ---------- ARQUIVO ---------- */
let current=null,fbMsg={};
function visible(d){return d.stage<=S.stage&&(!d.cofre||S.maleta);}
function gateHTML(st){
 const g=GATES[st],mc=(S.erros[st]||0)>=2||S.hints[GATE_KEY[st]+'-2'],forca=S.hints[GATE_KEY[st]+'-2'];
 return `<div class="locked gate" id="gate${st}"><div class="lockt">🔒 Lacre do ${NAMES[st].split(' · ')[0]}</div><p class="gq">${g.q}</p>
 <input id="gi${st}" type="text" autocomplete="off" placeholder="Escrevam a resposta" onkeydown="if(event.key==='Enter')tryGate(${st})">
 ${mc?`<div class="mc" role="radiogroup">${g.opts.map((o,i)=>`<label><input type="radio" name="mc${st}" onchange="$('gi${st}').value=this.value" value="${esc(o)}"> ${esc(o)}</label>`).join('')}</div>`:''}
 <div class="gbtns"><button class="btn" onclick="tryGate(${st})">Romper o lacre</button>${forca?`<button class="btn ghost" onclick="forceGate(${st})">Abrir mesmo assim (−25)</button>`:''}</div>
 <div class="feedback ${fbMsg[st]?'bad':''}" id="fb${st}">${fbMsg[st]||''}</div><a href="#" class="small" onclick="go('dicas');return false">Pedir uma dica</a></div>`;
}
function renderList(){
 const L=$('doclist');let h='';
 for(let st=1;st<=4;st++){
  h+=`<div class="stage-h">${NAMES[st]}</div>`;
  if(st>S.stage){
   if(st===S.stage+1){h+=st===4&&!S.maleta?`<div class="locked" style="cursor:pointer" onclick="go('maleta')">🔒 A pergunta do lacre aparece quando a <b>maleta de Tereza</b> abrir. <u>Ir para a maleta</u></div>`:gateHTML(st);}
   else h+=`<div class="locked">🔒 Lacrado.</div>`;continue;}
  let lg='';D.filter(d=>d.stage===st&&visible(d)).forEach(d=>{if(d.group!==lg){h+=`<div class="grp">${d.group.toUpperCase()}</div>`;lg=d.group;}h+=`<button class="docbtn ${current===d.id?'active':''} ${S.read[d.id]?'read':''}" onclick="openDoc('${d.id}')"><span class="did">${d.id.toUpperCase()}</span>${esc(d.title)}<small>${esc(d.sub)}</small></button>`;});
  if(st===3&&!S.maleta)h+=`<div class="locked" style="cursor:pointer" onclick="go('maleta')">🔐 Maleta do armário 14: trancada. <u>Tentar o código</u></div>`;
 }
 L.innerHTML=h;renderCount();
}
function openDoc(id){
 const d=D.find(x=>x.id===id);if(!d||!visible(d))return;current=id;S.read[id]=1;save();
 const V=$('docview');V.innerHTML=d.html;const p=V.firstElementChild;
 if(p&&!FX.calm){p.classList.add('chega');p.style.setProperty('--rot',((id.charCodeAt(2)%5)-2)*.5+'deg');FX.sfx.paper();if(p.querySelector('.stamp'))setTimeout(()=>FX.sfx.thud(),620);}
 V.querySelectorAll('.paper table').forEach(t=>{if(t.rows[0]&&t.rows[0].cells.length>=5){const w=document.createElement('div');w.className='tblwrap';t.before(w);w.append(t);}});
 V.insertAdjacentHTML('beforeend','<p class="uplist"><button type="button" class="btn ghost" onclick="$(\'doclist\').scrollIntoView({behavior:FX.calm?\'auto\':\'smooth\'})">↑ Lista</button></p>');
 V.querySelectorAll('.croqui-slot').forEach(s=>s.innerHTML=MAPA.croqui());
 if(V.querySelector('.qh-slot'))renderQH();
 V.querySelectorAll('.fita-q').forEach(b=>b.classList.toggle('vista',!!S.vistos[b.dataset.fita]));
 renderList();if(window.innerWidth<860)V.scrollIntoView({behavior:FX.calm?'auto':'smooth'});
}
function openDocFromMap(id){closeModal();go('arquivo');openDoc(id);}
function tryGate(st){
 const v=$('gi'+st).value.trim(),g=GATES[st],k=GATE_KEY[st];
 if(!v){$('fb'+st).className='feedback bad';$('fb'+st).textContent='Escrevam uma resposta.';return;}
 if(CR.palavras(v)>6){$('fb'+st).className='feedback bad';$('fb'+st).textContent='Respondam em poucas palavras (até seis).';FX.sfx.buzz();return;}
 if(CR.confere(k,v,SEG.aceita[k],SEG.erradas[k])){fbMsg[st]='';abrirEnvelope(st);return;}
 S.erros[st]=(S.erros[st]||0)+1;save();FX.sfx.buzz();
 fbMsg[st]=g.err[Math.min(S.erros[st]-1,g.err.length-1)]+(S.erros[st]===2?' (As alternativas apareceram.)':'');
 renderList();if($('gi'+st))$('gi'+st).value=v;const G=$('gate'+st);if(G){G.classList.remove('shake');void G.offsetWidth;G.classList.add('shake');}
}
function forceGate(st){if(!confirm('Abrir o envelope sem a resposta custa 25 pontos no relatório final. Abrir?'))return;S.forcados[st]=1;fbMsg[st]='';abrirEnvelope(st);}
function abrirEnvelope(st){
 S.stage=st;save();renderAll();FX.sfx.good();
 const itens=D.filter(d=>d.stage===st&&visible(d)).map(d=>d.id.toUpperCase()+' · '+d.title).concat(Object.keys(PH).filter(k=>PH[k].stage===st).map(k=>'📷 '+PH[k].cap)).concat(Object.keys(Fita.V).filter(k=>Fita.V[k].st===st&&!Fita.V[k].maleta).map(k=>'📼 '+Fita.V[k].tit));
 FX.dayTurn(st-1,st,DAYS[st]).then(()=>FX.envelope(NAMES[st],itens));
 $('docview').innerHTML=`<div class="paper typed oficio chega"><div class="stamp">${DAYS[st].split(',')[0].toUpperCase()}</div><h2>${NAMES[st]}</h2><p>Lacre rompido${S.forcados[st]?' (sem a resposta: −25 pontos)':''}. Amanhece ${DAYS[st].toLowerCase()}. Há documentos novos na lista, fotos novas e registros novos na planta do prédio${st===3?'. A aba <b>🔐 Maleta</b> foi liberada':''}${st===4?'. Quando terminarem, vão ao <b>Relatório final</b>':''}.</p></div>`;
}

/* ---------- QUADRO DE HORÁRIOS (1-13) ---------- */
const qk=t=>{const m=String(t).match(/(\d{1,2})\s*[:h]\s*(\d{2})?(?:\s*:\s*(\d{2}))?/);if(!m)return 1e9;let h=+m[1];if(h<12)h+=24;return h*3600+(+m[2]||0)*60+(+m[3]||0);};
function renderQH(){
 const el=document.querySelector('#docview .qh-slot');if(!el)return;
 S.qh.sort((a,b)=>qk(a.r)-qk(b.r));
 el.innerHTML=`<table class="qh"><thead><tr><th>Hora real</th><th>Carimbo CFTV</th><th>O que aconteceu</th><th>Fonte (id)</th><th></th></tr></thead><tbody>${S.qh.map((r,i)=>`<tr>${['r','c','o','f'].map(k=>`<td contenteditable="true" data-i="${i}" data-k="${k}">${esc(r[k])}</td>`).join('')}<td><button class="qdel" data-i="${i}" aria-label="Apagar linha">×</button></td></tr>`).join('')}
 ${Array.from({length:Math.max(0,8-S.qh.length)},()=>'<tr class="vazia"><td></td><td></td><td></td><td></td><td></td></tr>').join('')}</tbody></table>
 <div class="qh-add"><input id="qhR" placeholder="hora real (23:46)"><input id="qhC" placeholder="carimbo CFTV"><input id="qhO" placeholder="o que aconteceu"><input id="qhF" placeholder="fonte (2-07)"><button class="btn" id="qhB">＋ Linha</button></div><p class="small">Toquem numa célula para corrigir. A tabela se ordena sozinha pela hora real (depois da meia-noite vem depois das 23h).</p>`;
 el.querySelectorAll('td[contenteditable]').forEach(td=>td.onblur=()=>{S.qh[+td.dataset.i][td.dataset.k]=td.textContent.trim();save();if(td.dataset.k==='r')renderQH();});
 el.querySelectorAll('.qdel').forEach(b=>b.onclick=()=>{S.qh.splice(+b.dataset.i,1);save();renderQH();});
 $('qhB').onclick=()=>{const r={r:$('qhR').value.trim(),c:$('qhC').value.trim(),o:$('qhO').value.trim(),f:$('qhF').value.trim()};if(!r.r&&!r.o)return;S.qh.push(r);save();FX.sfx.key();renderQH();};
 el.querySelectorAll('.qh-add input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')$('qhB').click();});
}

/* ---------- MALETA ---------- */
let W=[0,0,0,0];
function renderMaleta(){
 const el=$('maleta');
 // antes do Envelope 3 (ex.: QR do kit escaneado num celular sem progresso): só o código, sem conteúdo
 if(S.stage<3){el.innerHTML=`<div class="paper typed oficio" style="max-width:500px;margin:auto;text-align:center"><h2>🔐 Maleta do armário 14</h2>${S.maleta?'<p class="feedback">Código certo: rompam o lacre da maleta.</p>':`<p>Digitem o código de quatro dígitos da maleta.</p><div class="mal-acoes"><input id="malTxt" inputmode="numeric" maxlength="4" placeholder="0000" aria-label="Código de quatro dígitos" oninput="malDig(this.value)" onkeydown="if(event.key==='Enter')tryMaleta()"><button class="btn" onclick="tryMaleta()">Abrir o fecho</button></div><div class="feedback bad" id="malfb"></div>`}</div>`;return;}
 el.innerHTML=`<div class="maleta-wrap"><div class="maleta ${S.maleta?'aberta':''}" id="mal">
  <div class="mal-tampa"><span class="mal-etq">T.A.</span><span class="mal-rebite r1"></span><span class="mal-rebite r2"></span><span class="mal-rebite r3"></span><span class="mal-rebite r4"></span></div>
  <div class="mal-dentro"><div class="mal-fita"><em>DONOS DA ÁGUA · BRUTO 07-C</em></div><div class="mal-bilhete"></div></div>
  <div class="mal-fecho">${W.map((n,i)=>`<div class="roda"><button type="button" aria-label="Aumentar o dígito ${i+1}" onclick="roda(${i},1)" ${S.maleta?'disabled':''}>▲</button><span class="dig" id="dig${i}"><b>${(n+9)%10}</b><b class="on">${n}</b><b>${(n+1)%10}</b></span><button type="button" aria-label="Diminuir o dígito ${i+1}" onclick="roda(${i},-1)" ${S.maleta?'disabled':''}>▼</button></div>`).join('')}</div>
 </div>
 ${S.maleta?'':`<div class="mal-acoes"><button class="btn" onclick="tryMaleta()">Abrir o fecho</button><input id="malTxt" inputmode="numeric" maxlength="4" placeholder="ou digitem: 0000" aria-label="Código de quatro dígitos" oninput="malDig(this.value)" onkeydown="if(event.key==='Enter')tryMaleta()"></div><div class="feedback bad" id="malfb"></div>`}
 <div class="paper telex"><div class="meta">AUTO DE APREENSÃO 28/06 · ITEM 1 · TENTATIVAS DA EQUIPE</div><pre>${S.maletaLog.length?S.maletaLog.map(esc).join('\n'):'(nenhuma tentativa registrada)\nO perito recomenda descobrir o código: arrombar pode danificar o conteúdo magnético.'}</pre>
 ${S.maleta?`<p>Dentro da maleta: a fita <b>BRUTO 07-C</b>, um bilhete de Tereza e a autorização de Damião.</p><div class="gbtns"><button class="btn" onclick="go('arquivo');openDoc('3-09a')">Auto de abertura</button><button class="btn" onclick="go('arquivo');openDoc('3-09b')">Bilhete de Tereza</button><button class="btn" onclick="Fita.abrir('v6')">▶ Fita 07-C</button></div>${S.stage<4?`<p class="small">A pergunta do lacre do Envelope 4 já está no Arquivo.</p>`:''}`:''}</div></div>`;
}
function roda(i,d){if(S.maleta)return;W[i]=(W[i]+d+10)%10;FX.sfx.click();const el=$('dig'+i);if(el){el.innerHTML=`<b>${(W[i]+9)%10}</b><b class="on">${W[i]}</b><b>${(W[i]+1)%10}</b>`;el.classList.remove('up','down');void el.offsetWidth;el.classList.add(d>0?'up':'down');}const t=$('malTxt');if(t)t.value='';}
function malDig(v){v=v.replace(/\D/g,'').slice(0,4);v.split('').forEach((c,i)=>{W[i]=+c;const el=$('dig'+i);if(el)el.innerHTML=`<b>${(W[i]+9)%10}</b><b class="on">${W[i]}</b><b>${(W[i]+1)%10}</b>`;});}
function tryMaleta(){
 if(S.maleta)return;const tx=$('malTxt'),dg=tx?tx.value.replace(/\D/g,''):'';
 if(dg&&dg.length<4||S.stage<3&&!dg){$('malfb').textContent='São quatro dígitos.';FX.sfx.buzz();return;}
 const code=W.join(''),hh=CR.h('maleta',code),t=new Date(),st=('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2);
 if(hh===SEG.maleta){S.maleta=1;S.maletaLog.push(`${st}  ${code}  ABRIU`);save();FX.sfx.unlock();$('accuse').dataset.ok='';
  if(S.stage<3){renderMaleta();renderHints();return;}
  const m=$('mal');if(m)m.classList.add('abrindo');
  setTimeout(()=>{renderMaleta();renderList();renderFitas();FX.stamp('MALETA ABERTA','Auto de abertura · 28/06 · 16h30');},FX.calm?0:1300);return;}
 S.maletaLog.push(`${st}  ${code}  NÃO ABRIU`);save();FX.sfx.buzz();
 const msg=SEG.armadilhas[hh]||'O fecho não cede.';renderMaleta();$('malfb').textContent=msg;if(S.stage<3&&$('malTxt'))$('malTxt').value=code;const m=$('mal');if(m){m.classList.add('shake');}
}

/* ---------- FOTOS ---------- */
function renderPhotos(){let h='';for(let st=1;st<=S.stage;st++){const ks=Object.keys(PH).filter(k=>PH[k].stage===st);if(!ks.length)continue;h+=`<div class="stageph">${NAMES[st].toUpperCase()}</div><div class="photos">`+ks.map((k,i)=>`<div class="polaroid" style="--r:${PH[k].r};--d:${i*70}ms" onclick="openPhoto('${k}')" tabindex="0" onkeydown="if(event.key==='Enter')openPhoto('${k}')"><img src="img/${k}.jpg" alt="${esc(PH[k].cap)}" loading="lazy"><div class="cap">${PH[k].cap}</div><div class="num">${k.toUpperCase()}</div></div>`).join('')+`</div>`;}$('photos').innerHTML=h;}
function openPhoto(k){const p=PH[k];if(!p)return;$('modalInner').className='inner';$('modalInner').innerHTML=`<div><img src="img/${k}.jpg" alt="${esc(p.cap)}"></div><div class="back">${p.back}<div class="tech">${p.tech}</div></div>`;$('modal').classList.add('open');FX.sfx.flash();}
function closeModal(){$('modal').classList.remove('open');$('modal').querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load();});}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

/* ---------- FITAS ---------- */
function renderFitas(){
 const el=$('fitas');if(!el)return;const V=Fita.V,ok=Object.keys(V).filter(k=>V[k].st<=S.stage&&(!V[k].maleta||S.maleta)),falta=Object.keys(V).length-ok.length;
 el.innerHTML=`<div class="codebox"><label for="codigo">📟 Tenho um código</label><p class="small">Está no rodapé de cada QR do kit impresso (ex.: FDA-V1).</p><div class="gbtns"><input id="codigo" placeholder="FDA-V1" autocomplete="off" onkeydown="if(event.key==='Enter')usarCodigo()"><button class="btn" onclick="usarCodigo()">Assistir</button></div><div class="feedback bad" id="codfb"></div></div>
 <div class="estante-fitas">${ok.map((k,i)=>`<button type="button" class="fita-card ${V[k].tipo} ${S.vistos[k]?'vista':''}" style="--d:${i*80}ms" onclick="Fita.abrir('${k}')"><span class="cassete ${V[k].tipo==='cam'?'vhsc':V[k].tipo==='beta'?'beta':''}"><em>${esc(V[k].etq)}</em></span><b>${esc(V[k].tit)}</b><small>${esc(V[k].leg)} · doc. ${V[k].doc.toUpperCase()} · FDA-${k.toUpperCase()}</small>${S.vistos[k]?'<i class="visto">✓ assistida</i>':''}</button>`).join('')}</div>
 ${falta?`<p class="small" style="text-align:center">🔒 ${falta} fita(s) ainda não chegaram à mesa.</p>`:''}`;
}
function usarCodigo(){const id=Fita.codigo($('codigo').value);if(!id){$('codfb').textContent='Código não reconhecido. O formato é FDA-V1 a FDA-V6.';FX.sfx.buzz();return;}$('codfb').textContent='';
 if(id==='site'){go('regras');return;}if(id==='cofre'){go('maleta',1);return;}
 if(Fita.V[id].st>S.stage){FX.toast('Essa fita está num envelope que vocês ainda não abriram.');FX.sfx.buzz();return;}
 Fita.abrir(id);}

/* ---------- ANOTAÇÕES ---------- */
$('notefields').innerHTML=CHARS.map(c=>`<label>${c.name}</label><textarea data-note="${c.id}" placeholder="onde estava, contradições, motivo..."></textarea>`).join('');
document.querySelectorAll('textarea[data-note]').forEach(t=>{t.value=S.notes[t.dataset.note]||'';t.addEventListener('input',()=>{S.notes[t.dataset.note]=t.value;save();});});

/* ---------- DICAS (em camadas, com custo) ---------- */
let pend=null;
const resolvido=k=>({g2:S.stage>=2,g3:S.stage>=3,g4:S.stage>=4,maleta:!!S.maleta,hora:!!S.rel,alibi:!!S.rel,motivo:!!S.rel})[k];
function custo(){let c=0;Object.keys(S.hints).forEach(k=>{const i=+k.split('-').pop();c+=DICA_CUSTO[i]||0;});return c+25*Object.keys(S.forcados).length;}
function renderHints(){
 $('hints').innerHTML=`<p class="custo">Pontos gastos até agora: <b>${custo()}</b></p>`+DICA_GRUPOS.filter(g=>g.st<=S.stage&&(!g.maleta||S.maleta)).map(g=>`<div class="hint"><h4>${g.t}${resolvido(g.k)?' · <span class="ok">resolvido</span>':''}</h4>${[0,1,2].map(i=>{const k=g.k+'-'+i;
  if(S.hints[k])return `<div class="h show"><b>Dica ${i+1}.</b> ${esc(SEG.dica(g.k,i))}</div>`;
  const pode=i===0||S.hints[g.k+'-'+(i-1)];
  return `<button class="btn ghost dbtn" ${pode?'':'disabled'} onclick="pedirDica('${k}')">${pend===k?`Confirmar: −${DICA_CUSTO[i]} pontos`:`Dica ${i+1} · −${DICA_CUSTO[i]}`}${pode?'':' 🔒'}</button>`;}).join('')}</div>`).join('')+
  `<p class="small">Cada nível só abre depois do anterior. A dica 3 de um lacre também mostra as alternativas e o botão "Abrir mesmo assim".</p>`;
}
function pedirDica(k){if(pend!==k){pend=k;FX.sfx.click();renderHints();return;}pend=null;S.hints[k]=1;save();FX.sfx.paper();renderHints();renderList();}

/* ---------- RELATÓRIO FINAL ---------- */
function provasOpts(){
 const ds=D.filter(visible).filter(d=>d.id!=='4-12'&&d.id!=='1-13'),op=(v,t)=>`<option value="${v}">${esc(t)}</option>`;
 return [1,2,3,4].filter(n=>n<=S.stage).map(n=>`<optgroup label="Envelope ${n}">${ds.filter(d=>d.stage===n).map(d=>op(d.id,d.id.toUpperCase()+' · '+d.title)).join('')}</optgroup>`).join('')+
  `<optgroup label="Vídeos">${Object.keys(Fita.V).filter(k=>Fita.V[k].st<=S.stage&&(!Fita.V[k].maleta||S.maleta)).map(k=>op(k,'Vídeo '+k+' · '+Fita.V[k].tit)).join('')}</optgroup>`;
}
const abc=o=>o.slice().sort((a,b)=>a[1].localeCompare(b[1],'pt'));
function radios(q){const Q=REL_Q[q];return `<div class="row"><label class="rq">${Q.t} <span class="pts">${Q.pts} pts</span></label><div class="opts">${(q==='ataque'?Q.opts:abc(Q.opts)).map(o=>`<label class="opt"><input type="radio" name="r-${q}" value="${o[0]}"> ${esc(o[1])}</label>`).join('')}</div></div>`;}
function renderRel(){
 const el=$('accuse');if(el.dataset.ok==S.stage+'')return;el.dataset.ok=S.stage;
 const P=provasOpts();
 el.innerHTML=`<div class="stamp blue">INQ. 0611/2000</div><div class="meta">DELEGACIA DE HOMICÍDIOS · RELATÓRIO FINAL DO INQUÉRITO 0611/2000 · a ser entregue até sexta, 30/06, 18h</div>
 ${S.stage<4?'<div class="warn">Recomendamos abrir os quatro envelopes antes de entregar.</div>':''}
 <div class="row"><label class="rq" for="r-quem">${REL_Q.quem.t} <span class="pts">30 pts</span></label><select id="r-quem"><option value="">— escolham —</option>${abc(REL_Q.quem.opts).map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>
 ${radios('ataque')}
 <div class="row"><label class="rq" for="r-hora">3. A que horas, de verdade, o autor deixou o prédio? <span class="pts">20 pts</span></label><input id="r-hora" placeholder="HH:MM" inputmode="numeric" class="hora"><div class="small">Documentos que provam:</div><div class="provas"><select id="r-p1"><option value="">— prova 1 —</option>${P}</select><select id="r-p2"><option value="">— prova 2 —</option>${P}</select></div></div>
 ${radios('alibi')}${radios('porque')}${radios('fitas')}
 <div class="row"><label class="rq" for="r-atraso">7. (Bônus) Qual era a diferença, em minutos, do relógio do CFTV? <span class="pts">5 pts</span></label><input id="r-atraso" inputmode="numeric" class="hora" placeholder="min"></div>
 <div class="row small" id="r-custo"></div>
 <button class="btn" onclick="entregar()">Entregar ao delegado</button><div id="acc-result"></div>`;
 $('r-custo').innerHTML=`Dicas e lacres abertos sem resposta: <b>−${custo()}</b> pontos (descontados do total).`;
 if(S.rel)mostraFinal(S.rel,false);
}
const rv=n=>{const c=document.querySelector(`input[name="r-${n}"]:checked`);return c?c.value:'';};
const okv=(q,v)=>!!v&&SEG.rel[q].indexOf(CR.h('rel-'+q,v))>-1;
function entregar(){
 const v={quem:$('r-quem').value,ataque:rv('ataque'),hora:CR.hora($('r-hora').value),p:[$('r-p1').value,$('r-p2').value],alibi:rv('alibi'),porque:rv('porque'),fitas:rv('fitas'),atraso:String(parseInt($('r-atraso').value,10)||'')};
 if(!v.quem||!v.ataque||!v.hora||!v.alibi||!v.porque){$('acc-result').innerHTML='<div class="result">O delegado quer as perguntas 1 a 5 respondidas (a hora no formato HH:MM).</div>';FX.sfx.buzz();return;}
 const ok={quem:okv('quem',v.quem),ataque:okv('ataque',v.ataque),hora:okv('hora',v.hora),provas:v.p[0]&&v.p[1]&&v.p[0]!==v.p[1]&&okv('provas',v.p.slice().sort().join('+')),alibi:okv('alibi',v.alibi),porque:okv('porque',v.porque),fitas:okv('fitas',v.fitas),atraso:okv('atraso',v.atraso)};
 const bruto=30*ok.quem+10*ok.ataque+10*ok.hora+10*ok.provas+20*ok.alibi+15*ok.porque+5*ok.fitas+5*ok.atraso;
 const final=ok.quem&&ok.hora&&ok.alibi?'A':ok.quem?'B':okv('mandante',v.quem)?'C':'D';
 S.rel={ok,bruto,custo:custo(),final,quando:Date.now()};save();
 FX.stamp('RELATÓRIO ENTREGUE','Sexta, 30/06/2000 · antes das 18h').then(()=>mostraFinal(S.rel,true));
}
function mostraFinal(R,anim){
 const tot=Math.max(0,R.bruto-R.custo),faixa=tot>=90?'Delegado(a) de carreira':tot>=70?'Investigador(a) de primeira':tot>=45?'O caso fechou, por pouco':'Arquivado';
 const L=[['quem','Quem matou',30],['ataque','Hora do ataque',10],['hora','Hora real da saída',10],['provas','Documentos de prova',10],['alibi','O álibi',20],['porque','O motivo',15],['fitas','(Bônus) As fitas',5],['atraso','(Bônus) O atraso',5]];
 const F=SEG.final(R.final);
 $('acc-result').innerHTML=`<div class="result"><div class="placar">${L.map(l=>`<div class="${R.ok[l[0]]?'ok':'no'}">${R.ok[l[0]]?'✔':'✖'} ${l[1]} <span>${R.ok[l[0]]?'+'+l[2]:'0'}</span></div>`).join('')}</div>
 <div class="total">Relatório: ${R.bruto} · dicas e lacres: −${R.custo} · <b>Total: ${tot} / 105</b></div><div class="faixa">${faixa}</div></div>`;
 $('solution').style.display='block';
 $('solution').innerHTML=`<div class="paper final final-${R.final} ${anim&&!FX.calm?'chega':''}"><div class="stamp">${R.final==='A'?'CASO ENCERRADO':'FINAL '+R.final}</div><h2>${F.t}</h2>${F.html}</div>${R.final!=='A'?`<p style="text-align:center"><button class="btn" onclick="verSolucao()">Ler a solução completa</button></p><div id="solA"></div>`:''}<p style="text-align:center"><button class="btn ghost" onclick="$('accuse').dataset.ok='';S.rel=null;save();$('solution').style.display='none';renderRel()">Refazer o relatório</button></p>`;
 if(anim)$('solution').scrollIntoView({behavior:FX.calm?'auto':'smooth'});
}
function verSolucao(){if(!confirm('A solução conta tudo o que aconteceu naquela noite. Abrir?'))return;$('solA').innerHTML=`<div class="paper final final-A"><div class="stamp">SOLUÇÃO</div><h2>O que aconteceu</h2>${SEG.final('A').html}</div>`;}

/* ---------- INIT ---------- */
function renderAll(){renderList();renderPhotos();renderHints();renderFitas();if($('v-mapa').classList.contains('active'))MAPA.render();if($('v-maleta').classList.contains('active'))renderMaleta();$('accuse').dataset.ok='';if($('v-acusacao').classList.contains('active'))renderRel();}
renderAll();
$('docview').innerHTML=`<div class="paper typed oficio"><h2>Mesa da equipe</h2><p>Comecem pelo <b>ofício do delegado (1-01)</b>, pelo <b>BO</b> e pelos dois laudos. Depois sigam a noite: escala, espelho do telejornal, câmeras, telefones.</p><p>Documentos lidos ficam marcados com ✓. As fitas abrem pelo botão ▶ dentro de cada documento ou na aba 📼 Fitas.</p><p>A pergunta que abre o próximo envelope está no fim da lista.</p></div>`;
const hh=(location.hash||'').slice(1);if(hh&&$('v-'+hh))go(hh,1);
