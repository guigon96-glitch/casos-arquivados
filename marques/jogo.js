/* ================== MODO INVESTIGAÇÃO · tela principal ================== */
var S={stage:1}; // map.js lê S.stage para decidir que marcadores mostrar
const LSK='marques_jogo_v1';
const FRESH=()=>({day:0,hours:10,done:{},items:{},read:{},fichas:0,asked:{},ded:{},cofre:0,cofreLog:[],pen:null,alert:0,client:'otavio',strikes:0,hints:{},log:[],flags:{},lost:0,night:0,notes:'',end:null,penDay:0});
let G=FRESH();
try{const s=JSON.parse(localStorage.getItem(LSK));if(s)G=Object.assign(G,s);}catch(e){}
let seenLog=G.log.length,fresh=null; // seenLog: só a folha nova do diário anima; fresh: pergunta/dica recém-aberta
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify(G));}catch(e){}};
const $=id=>document.getElementById(id);
const DIAS=['','Segunda, 17/09','Terça, 18/09','Quarta, 19/09','Quinta, 20/09','Sexta, 21/09'];
const clock=()=>{const m=Math.round((18-G.hours)*60);return String(Math.floor(m/60)).padStart(2,'0')+'h'+String(m%60).padStart(2,'0');};
const label=id=>{const d=D.find(x=>x.id===id);return d?d.title:(PH[id]?'📷 '+PH[id].cap:id);};
const reset=()=>{if(confirm('Apagar todo o progresso e recomeçar do zero?')){localStorage.removeItem(LSK);location.reload();}};

/* ---------- navegação ---------- */
function go(v){document.querySelectorAll('section.view').forEach(s=>s.classList.toggle('active',s.id==='v-'+v));document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.v===v));
 ({mesa:renderMesa,arquivo:renderArquivo,plantas:renderPlantas,perguntas:renderPerguntas,deducoes:renderDeducoes,cofre:renderCofre,dicas:renderDicas,celular:renderCelular})[v]?.();window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>go(b.dataset.v));
function modal(html,lock){const m=$('modal');m.classList.remove('closing');$('modalInner').className='inner single';$('modalInner').innerHTML=html;m.classList.add('open');if(lock)m.dataset.lock=1;else delete m.dataset.lock;m.querySelector('.close').style.display=lock?'none':'';}
function closeModal(){const m=$('modal');if(!m.classList.contains('open'))return;delete m.dataset.lock;m.classList.add('closing');setTimeout(()=>{if(m.classList.contains('closing'))m.classList.remove('open','closing');},200);}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').dataset.lock)closeModal();});

/* ---------- itens ---------- */
function give(ids){const novos=[];ids=ids.slice();
 if(G.day>=3&&has('inventario')&&!has('autoriz'))ids.push('autoriz');
 if(G.day>=4&&did('b5')&&!has('comprov'))ids.push('comprov');
 ids.forEach(id=>{if(!G.items[id]){G.items[id]=G.day;novos.push(id);}});
 if(has('pen-lumen'))G.flags.lumen=1;
 if(has('e-wilson2')||has('memorial'))G.flags.garagem=1;
 return novos;}
function logEntry(t,txt,itens,c=clock()){G.log.push({day:G.day,clock:c,t,txt,itens});}

/* ---------- dias ---------- */
function startDay(n){const from=G.day;G.day=n;G.hours=n===1?9:n===5&&G.night?8:10;G.fichas+=3;const ev=DAY_START[n]();const nv=give(ev.give);logEntry(DIAS[n],ev.txt,nv);save();render();
 if(window.FX)FX.dayTurn(from,n,DIAS[n]+' · '+clock()).then(()=>nv.length&&FX.envelope('Correspondência · '+DIAS[n],nv.map(label)));}
function endDay(){
 if(G.end)return;
 if(G.day===5){if(confirm('Deixar dar 18h? O delegado arquiva o caso e o jogo termina.'))finish('E5');return;}
 const opts=G.client==='otavio'?[
  ['full','Relatório completo ao Otávio','Ele é o cliente e pediu os relatórios diários.'],
  ['short','Relatório resumido ao Otávio','Contar o andamento sem entrar nos pontos sensíveis.'],
  ['helena','Mandar o relatório só para a Helena','Ela é a irmã. Otávio vai estranhar o silêncio.'],
  ['none','Não mandar relatório hoje','Ganhar tempo até ter certeza de alguma coisa.']]
 :[['helena','Relatório para Helena','Agora é ela quem paga vocês.']];
 let h=`<div class="card2"><h2>Fim do dia · ${DIAS[G.day]}</h2><p>São ${G.hours>0?clock():'18h'}. Antes de dormir, o relatório do dia.</p>${opts.map(o=>`<button class="opt" onclick="relatorio('${o[0]}')">${o[1]}<small>${o[2]}</small></button>`).join('')}</div>`;
 modal(h);}
function relatorio(tipo){
 const hoje=Object.keys(G.items).filter(k=>G.items[k]===G.day),peso=hoje.reduce((s,k)=>s+(SENSIVEL[k]||0),0);
 if(tipo==='full')G.alert+=peso;
 else if(tipo==='short')G.alert+=Math.ceil(peso/3);
 else if(tipo==='none'&&G.client==='otavio')G.alert+=1;
 else if(tipo==='helena'){if(G.client==='otavio'&&!G.flags.helenaAliada)G.alert+=1;G.flags.helenaAliada=1;} // ele estranha o silêncio uma vez; depois Helena o acalma
 if(G.pen==='otavio'&&!G.lost)G.lost=1; // ele não precisa mais dela
 const vig=G.day===4&&(G.flags.garagem||has('planta1946'));
 if(vig){modal(`<div class="card2"><h2>Quinta à noite</h2><p>Uma coisa não sai da cabeça de vocês: a garagem do subsolo e aquele depósito da construtora.</p><button class="opt" onclick="noite(1)">Passar a noite vigiando a garagem do hotel<small>Amanhã vocês começam às 10h, com duas horas a menos.</small></button><button class="opt" onclick="noite(0)">Ir dormir<small>Sexta é o último dia. Melhor estarem inteiros.</small></button></div>`,1);return;}
 closeModal();startDay(G.day+1);go('mesa');}
function noite(v){closeModal();if(v){G.night=1;const nv=give(['vigilia']);logEntry('Quinta, 22h40 · garagem',"Vocês descem à garagem com uma garrafa térmica e ficam atrás de uma pilastra até quase meia-noite.",nv);}startDay(5);go('mesa');}

/* ---------- ações ---------- */
const avail=a=>!G.done[a.id]&&a.d<=G.day&&(!a.ate||G.day<=a.ate)&&(!a.req||a.req());
function doAction(id){const a=ACTIONS.find(x=>x.id===id);if(!avail(a)||a.h>G.hours||G.end)return;
 const t0=clock();G.hours-=a.h;G.done[a.id]=G.day;if(a.fx)a.fx();const nv=give(a.give);logEntry(a.t,a.txt,nv,t0);save();render();
 if(window.FX){FX.hours(a.h);if(nv.length)FX.toast('📎 '+nv.length+(nv.length>1?' itens novos':' item novo')+' no Arquivo');}
}
function renderMesa(){
 const disp=ACTIONS.filter(avail),grp={};disp.forEach(a=>(grp[a.g]=grp[a.g]||[]).push(a));
 let h='';
 if(G.end)h+=`<div class="entry"><h3>O caso terminou</h3><p>${FINAIS[G.end].t}</p><button class="btn" onclick="showEnd()">Ver o final de novo</button> <button class="btn ghost" style="color:#23201b" onclick="reset()">Recomeçar</button></div>`;
 else{
  h+=`<div class="agrp">O que fazer agora? · ${G.hours}h restantes</div>`;
  if(!disp.length)h+=`<p class="small">Nada mais a fazer hoje. Leiam o arquivo, tentem as deduções, ou encerrem o dia.</p>`;
  Object.entries(grp).forEach(([g,l])=>{h+=`<div class="agrp">${g}</div>`+l.map(a=>`<button class="acao ${a.d===G.day?'new':''}" ${a.h>G.hours?'disabled':''} onclick="doAction('${a.id}')"><span class="hh">${a.h}h</span>${a.t}<small>${a.s}</small></button>`).join('');});
  h+=`<div class="agrp">Fim do expediente</div><button class="acao" onclick="endDay()">${G.day===5?'Deixar dar 18h':'Encerrar o dia'}<small>${G.day===5?'O delegado arquiva o caso':'Mandar o relatório e dormir'}</small></button>`;
  if(G.day>=3&&G.strikes<3)h+=`<button class="acao" style="border-left-color:#2b4a7a" onclick="callForm()"><span class="hh">1h</span>📞 Ligar para o delegado Ramos<small>Só com fato novo: paradeiro ou autoria. ${G.strikes?`Ele já perdeu a paciência ${G.strikes}× com vocês.`:''}</small></button>`;
 }
 $('acoes').innerHTML=h;const novo=G.log.length>seenLog;seenLog=G.log.length;
 $('diario').innerHTML=G.log.slice().reverse().map((e,i)=>`<div class="entry ${i?'old':novo?'fresh':''}"><div class="when">${DIAS[e.day]} · ${e.clock}</div><h3>${e.t}</h3><p>${e.txt}</p>${e.itens&&e.itens.length?`<div class="chips">${e.itens.map(id=>`<button class="chip ${PH[id]?'ph':''}" onclick="openItem('${id}')">${label(id)}</button>`).join('')}</div>`:''}</div>`).join('');}

/* ---------- HUD ---------- */
function renderHud(){
 $('hud').innerHTML=[1,2,3,4,5].map(d=>`<span class="day ${d<G.day?'past':d===G.day?'now':''}">${['SEG','TER','QUA','QUI','SEX'][d-1]}<b>${16+d}/09</b></span>`).join('')+
 `<span class="clock">${clock()}</span><span class="hrs">${G.hours}h até as 18h · ${G.fichas} ficha(s) de pergunta · cliente: ${G.client==='otavio'?'Otávio Lacerda':'Helena Saad'}</span>`;
 document.querySelector('#tabs [data-v=cofre]').classList.toggle('dis',!has('autoriz'));
 const un=Object.keys(G.items).filter(k=>!G.read[k]).length,ab=document.querySelector('#tabs [data-v=arquivo]');if(un)ab.dataset.badge=un;else delete ab.dataset.badge;}

/* ---------- arquivo ---------- */
let current=null;
function openItem(id){if(PH[id]){openPhoto(id);G.read[id]=1;save();renderHud();return;}current=id;G.read[id]=1;save();renderHud();go('arquivo');}
function renderArquivo(){
 let h='';for(let d=0;d<=5;d++){const ids=Object.keys(G.items).filter(k=>G.items[k]===d);if(!ids.length)continue;
  h+=`<div class="stage-h">${DIAS[d]||'Início'}</div>`+ids.map(id=>`<button class="docbtn ${current===id?'active':''} ${G.read[id]?'read':''}" onclick="openItem('${id}')">${label(id)}${D.find(x=>x.id===id)?`<small>${D.find(x=>x.id===id).sub}</small>`:''}</button>`).join('');}
 $('doclist').innerHTML=h||'<p class="small">Nada ainda.</p>';
 const d=current&&D.find(x=>x.id===current);
 $('docview').innerHTML=d?d.html:`<div class="paper typed"><h2>Arquivo</h2><p>Tudo o que vocês coletaram fica aqui. Documentos lidos ficam marcados com ✓. Fotos abrem ampliadas, com o verso.</p><p>Dica: abram a aba 📱 Celular para ler os documentos no celular enquanto a tela principal fica nas decisões.</p></div>`;
 if(current==='planta1946')$('planta1946svg').innerHTML=planta1946();}
function openPhoto(k){const p=PH[k];if(window.FX&&FX.dvr(k,p))return;$('modalInner').className='inner';$('modalInner').innerHTML=`<div><img src="img/${k}.jpg"></div><div class="back">${p.back}<div class="tech">${p.tech}</div></div>`;delete $('modal').dataset.lock;$('modal').querySelector('.close').style.display='';$('modal').classList.remove('closing');$('modal').classList.add('open');}

/* ---------- pessoas ---------- */
$('pessoas').innerHTML=CASE+`<h2 class="secth">A desaparecida</h2><div class="grid c2">`+VICTIMS.map(v=>`<div class="card victim"><img class="portrait" src="img/${v.id}.jpg" alt="${v.name}"><div class="role">${v.n} · ${v.role}</div><h4>${v.name}</h4><div class="small" style="color:#6b6352">${v.age} anos</div><p>${v.desc}</p><div class="facts">${v.when}</div></div>`).join('')+`</div><h2 class="secth">Envolvidos</h2><div class="grid c2">`+CHARS.map(c=>`<div class="card"><img class="portrait" src="img/${c.id}.jpg" alt="${c.name}"><div class="role">${c.role}</div><h4>${c.name}</h4><div class="small" style="color:#6b6352">${c.age} anos</div><p>${c.desc}</p><div class="facts">${c.facts}</div></div>`).join('')+`</div><h2 class="secth">Outras pessoas</h2><div class="grid c3">`+WIT.map(w=>`<div class="card"><h4 style="font-size:17px">${w[1]}</h4><p style="font-size:14px">${w[2]}</p></div>`).join('')+`</div>`;

/* ---------- plantas ---------- */
function mapStage(){let s=G.day;if(!has('planta1946'))s=Math.min(s,3);if(!has('memorial')&&!has('valet')&&!has('vigilia'))s=Math.min(s,4);return Math.max(1,s);}
function renderPlantas(){S.stage=mapStage();renderMaps();}

/* ---------- fichas de perguntas ---------- */
function renderPerguntas(){
 const Q=TOOLS_CFG.questions;let h=`<h2>Fichas de perguntas</h2><p>Cada dia rende 3 fichas, e as que sobram ficam para depois. Uma ficha = uma pergunta extra a alguém que vocês já entrevistaram. Vocês têm <b>${G.fichas}</b>.</p>`;
 Object.entries(PESSOA_ACAO).forEach(([p,a])=>{if(!G.done[a])return;const c=CHARS.find(x=>x.id===p);
  h+=`<h3>${c.name}</h3>`+Q[p].map((q,i)=>{const k=p+'-'+i;if(G.asked[k])return `<div class="qa ${fresh===k?'fresh':''}"><b>P: ${q.q}</b><br>R: ${q.a}</div>`;
   if(q.s>G.day)return '';return `<button class="btn ghost" style="margin:4px 0;text-align:left" ${G.fichas<1||G.end?'disabled':''} onclick="ask('${p}',${i})">🎟 ${q.q}</button><br>`;}).join('');});
 $('perguntas').innerHTML=h;fresh=null;}
function ask(p,i){if(G.fichas<1)return;G.fichas--;G.asked[p+'-'+i]=1;fresh=p+'-'+i;const q=TOOLS_CFG.questions[p][i];
 if(p==='rodrigo'&&q.s===3)G.flags.lumen=1;
 if(p==='lucia'&&q.s===4)G.flags.garagem=1;
 save();render();renderPerguntas();}

/* ---------- deduções ---------- */
function renderDeducoes(){
 let h=`<h2>Deduções</h2><p>Quando vocês juntam as peças certas, uma pergunta aparece aqui. Acertar vale pontos; cada erro custa um pouco.</p>`;
 const vis=DEDUCOES.filter(d=>G.ded[d.id]==='ok'||d.req());
 vis.forEach(d=>{const st=G.ded[d.id];h+=`<div class="ded" data-d="${d.id}"><h4>${d.q}</h4>`+(st==='ok'?`<div class="okt">✔ ${d.o[d.a]}<br><br>${d.ok}</div>`:`<select id="dd-${d.id}"><option value="">— escolham —</option>${d.o.map((o,i)=>`<option value="${i}">${o}</option>`).join('')}</select><button class="btn" onclick="deduzir('${d.id}')">Concluir</button> <span class="feedback bad" id="df-${d.id}">${st?`Erros: ${st}`:''}</span>`)+`</div>`;});
 const falta=DEDUCOES.length-vis.length;if(falta)h+=`<p class="small">🔒 ${falta} dedução(ões) ainda escondida(s). Continuem investigando.</p>`;
 $('deducoes').innerHTML=h;}
function deduzir(id){const d=DEDUCOES.find(x=>x.id===id),v=$('dd-'+id).value;if(v==='')return;
 const ok=+v===d.a;if(ok)G.ded[id]='ok';else G.ded[id]=(G.ded[id]||0)+1;save();renderDeducoes();
 if(window.FX){if(ok){FX.sfx.good();document.querySelector('.ded[data-d="'+id+'"]').classList.add('okstamp');}else{FX.sfx.buzz();const el=document.querySelector('.ded[data-d="'+id+'"]');el.classList.add('nope');}}}

/* ---------- cofre ---------- */
let CODE='';
function renderCofre(){const el=$('cofre');
 if(!has('autoriz')){el.innerHTML='<div class="locked" style="max-width:520px;margin:auto">🔒 O cofre da 704 só pode ser tentado com autorização da família e do hotel. Isso pode sair na quarta-feira, se o quarto tiver sido inventariado antes.</div>';return;}
 const disp=G.cofre?'OPEN':(CODE+'____').slice(0,4).split('').join(' ');
 el.innerHTML=`<div class="safe"><div class="safebrand">SAFETEL · ST-24</div><div class="safedisp ${G.cofre?'ok':''}" id="safedisp">${disp}</div>
 <div class="keys">${[1,2,3,4,5,6,7,8,9,'C',0,'#'].map(k=>`<button onclick="key('${k}')" ${G.cofre?'disabled':''}>${k}</button>`).join('')}</div>
 <div class="small" style="text-align:center;margin-top:8px;color:#9d9580">Digitem 4 dígitos e apertem #. C apaga. Não gasta horas.</div></div>
 <div class="paper telex" style="max-width:520px"><div class="meta" style="font-family:'IBM Plex Mono'">MEMÓRIA DE AUDITORIA DO COFRE</div><pre style="font-family:'IBM Plex Mono';font-size:13px;white-space:pre-wrap">${G.cofreLog.length?G.cofreLog.join('\n'):'(nenhuma tentativa desde 15/09 15:31, CÓDIGO DEFINIDO PELO HÓSPEDE)'}</pre>
 ${G.cofre?`<p style="font-family:'Source Serif 4'">Dentro do cofre havia um pen drive. Destino escolhido: <b>${(PEN_OPCOES.find(o=>o[0]===G.pen)||['','ainda não decidido'])[1]}</b>.</p>${G.pen?'':'<button class="btn" onclick="penModal()">Decidir o que fazer com ele</button>'}`:''}</div>`;}
function key(k){if(G.cofre)return;if(window.FX)FX.sfx.beep();
 if(k==='C')CODE='';
 else if(k==='#'){if(CODE.length<4){CODE='';renderCofre();return;}
  const stamp=DIAS[G.day].split(',')[0].slice(0,3).toUpperCase()+' '+clock();
  if(CODE===COFRE.code){G.cofre=1;G.cofreLog.push(`${stamp}  ****  ABERTO`);CODE='';const nv=give(PEN_DOCS);logEntry('O cofre da 704 abriu','O visor pisca em azul e a porta do cofre se solta com um estalo. Lá dentro, sozinho, um pen drive de 1 GB. Helena segura o braço de vocês com força. Vocês leem os arquivos ali mesmo, no notebook, sentados na cama em que Marina não dormiu.',nv);save();render();renderCofre();if(window.FX)FX.safeOpen($('cofre')).then(penModal);else penModal();return;}
  G.cofreLog.push(`${stamp}  ${CODE}  ERRO`);save();CODE='';renderCofre();$('safedisp').textContent='ERRO';$('safedisp').classList.add('bad');if(window.FX)FX.safeErr($('cofre'));return;}
 else if(CODE.length<4)CODE+=k;
 renderCofre();}
function penModal(){modal(`<div class="card2"><h2>O pen drive</h2><p>Uma planilha de pagamentos, um laudo com uma assinatura que Marina diz não ser dela e uma carta para Débora. ${has('pagto')?'O cliente pediu, por e-mail, que qualquer conteúdo do cofre fosse levado direto a ele, sem cópias.':''}</p><p>Leiam os arquivos antes de decidir, se quiserem (eles já estão no Arquivo). O que vocês fazem com o pen drive?</p>${PEN_OPCOES.map(o=>`<button class="opt" onclick="pen('${o[0]}')">${o[1]}<small>${o[2]}</small></button>`).join('')}<p><button class="btn ghost" style="color:#23201b" onclick="closeModal()">Decidir depois</button></p></div>`);}
const PEN_TXT={
 otavio:'Otávio recebe o pen drive no escritório, de pé. Agradece, guarda no bolso interno do paletó sem olhar e diz: "Vocês fizeram um trabalho excelente. Isso fica entre nós." Pela primeira vez na semana, ele parece descansado.',
 debora:'Débora recebe a cópia num envelope, num café do Bixiga, e passa a mão na boca: "ela confiou em mim, e eu achei que ela tinha desistido". Promete não publicar nada enquanto Marina não aparecer e vai atrás de quem está por trás da Lumen.',
 helena:'Helena guarda a cópia no fundo de uma gaveta de lingerie, "o único lugar onde ninguém da família mexe". Lê a carta para Débora três vezes e não diz nada.',
 delegado:'O delegado Ramos recebe o pen drive, lê a planilha e assobia. "Isso é crime, e dos grandes. Vou abrir inquérito e intimar a diretoria da construtora." Vocês saem da delegacia com a sensação de que o prédio inteiro vai ficar sabendo.',
 guardar:'O pen drive vai para dentro de uma meia, dentro de uma bota, dentro do armário de vocês. Ninguém precisa saber, por enquanto.'};
function pen(o){G.pen=o;G.penDay=G.day;if(o==='otavio')G.alert+=5;if(o==='delegado')G.alert+=4;if(o==='helena')G.flags.helenaAliada=1;
 logEntry('O destino do pen drive',PEN_TXT[o],[]);save();closeModal();render();go('mesa');}

/* ---------- dicas ---------- */
function renderDicas(){let h=`<h2>Dicas</h2><p>Travaram? Cada dica custa pontos na nota final: ${DICA_CUSTO.join(', ')} pontos, da mais leve à mais forte. Só abrem as dicas dos dias que já começaram.</p>`;
 for(let d=1;d<=Math.max(1,G.day);d++)h+=`<div class="hint"><h4>${DIAS[d].toUpperCase()}</h4>`+DICAS[d].map((t,i)=>{const k=d+'-'+i;return G.hints[k]?`<div class="h show ${fresh===k?'fresh':''}">${t}</div>`:`<button class="btn ghost" style="margin:4px 4px 0 0" onclick="dica('${k}')">Dica ${i+1} (−${DICA_CUSTO[i]})</button>`;}).join('')+`</div>`;
 $('dicas').innerHTML=h;fresh=null;}
function dica(k){if(!confirm('Abrir esta dica? Ela custa pontos.'))return;G.hints[k]=1;fresh=k;save();renderDicas();}

/* ---------- celular ---------- */
const ALL=()=>[...D.map(d=>d.id),...Object.keys(PH)];
function phoneCode(){let n=0n;ALL().forEach((id,i)=>{if(G.items[id])n|=1n<<BigInt(i);});return G.day+'-'+n.toString(36);}
function renderCelular(){const url=new URL('celular.html#'+phoneCode(),location.href).href;
 $('celular').innerHTML=`<h2>Ler no celular</h2><p>Apontem a câmera do celular para o código. O celular abre o arquivo com tudo o que vocês já coletaram, para ler com calma enquanto a tela principal fica nas decisões.</p>
 <p><span class="qr"><img src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(url)}" width="240" height="240" alt="QR code"></span></p>
 <p>Quando aparecerem documentos novos, escaneiem de novo, ou digitem no celular o código do arquivo:</p><p class="code">${phoneCode()}</p>
 <p class="small">Link direto: <a href="${url}" style="color:#c8a85a">${url}</a></p>
 ${/^(localhost|127\.|file)/.test(location.hostname||'file')?'<p class="warn">Vocês estão rodando o jogo localmente: o celular só abre esse link se estiver na mesma rede e o endereço não for "localhost". No site publicado funciona direto.</p>':''}`;}

/* ---------- ligação para o delegado ---------- */
function callForm(){const sel=(k,o)=>`<select id="cq-${k}"><option value="">— escolham —</option>${o.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select>`;
 modal(`<div class="card2"><h2>📞 Delegado Paulo Ramos</h2><p>"Fato novo, detetives. Paradeiro ou autoria, com prova. Eu não tenho tempo para teoria." Pensem bem: ele já atende vocês de má vontade, e cada ligação gasta uma hora.</p>
 <label>Quem é o responsável pelo desaparecimento?</label>${sel('quem',CALL_Q.quem)}
 <label>Onde está Marina?</label>${sel('onde',CALL_Q.onde)}
 <label>Alguém ajudou? (bônus)</label>${sel('cumplice',CALL_Q.cumplice)}
 <label>Como ela saiu do 7º andar sem ser filmada? (bônus)</label>${sel('como',CALL_Q.como)}
 <p style="margin-top:18px"><button class="btn" onclick="ligar()">Ligar</button> <button class="btn ghost" style="color:#23201b" onclick="closeModal()">Ainda não</button></p><div id="cq-fb" class="feedback bad"></div></div>`);}
function ligar(){const v=k=>$('cq-'+k).value,quem=v('quem'),onde=v('onde');
 if(!quem||!onde){$('cq-fb').textContent='O delegado quer pelo menos quem e onde.';return;}
 const c={quem,onde,cumplice:v('cumplice'),como:v('como')};closeModal();
 (window.FX?FX.ring('Delegado Ramos'):Promise.resolve()).then(()=>atende(c));}
function atende(c){const {quem,onde}=c;
 G.hours=Math.max(0,G.hours-1);G.call=c;
 const strike=txt=>{G.strikes++;logEntry('Ligação para o delegado',txt+(G.strikes>=3?' Depois disso, ele avisa à secretária que não atende mais vocês.':''),[]);save();closeModal();render();go('mesa');};
 if(onde==='fuga'||quem==='ninguem')return finish('E5');
 if(onde==='casaforte'){if(!provaLugar())return strike('"Uma casa-forte de banco, no porão de um hotel cinco estrelas. Vocês têm alguma coisa além de imaginação?" O delegado ouve mais um minuto e desliga. Ele precisa de algo concreto que ponha Marina, ou alguém cuidando dela, naquele subsolo.');
  return finish(G.lost?'E4':(quem!=='otavio'||G.alert>=5)?'E2':'E1');}
 if(onde==='poco'){if(!provaPoco())return strike('"Um elevador de comida de 1946 escondido num armário. Certo." O delegado ri, sem graça. Sem uma prova de que esse poço existe e funciona, ele não manda bombeiro nenhum.');
  return finish(G.lost?'E4':'E3');}
 if(onde==='naosei'){if(quem==='otavio'){if(!provaAutoria())return strike('"O padrinho? O homem que contratou vocês? Com base em quê?" Ele precisa de prova de que essa pessoa fez alguma coisa naquela madrugada, não só de motivo.');return finish(G.lost?'E4':'E3');}
  return finish('E6');}
 return strike(onde==='708'?'Dois investigadores batem no 708. O coronel abre de pijama, revólver na cintura, e os deixa revistar tudo, xingando. Nada. O delegado liga de volta só para dizer que vocês o fizeram passar vergonha.':'"Levada de carro? Que carro? Que placa? Para onde?" Sem nada disso, o delegado não tem o que fazer.');}

/* ---------- final ---------- */
function finish(e){G.end=e;G.endDay=G.day;G.endClock=clock();logEntry('Fim do caso',FINAIS[e].t,[]);save();render();(window.FX?FX.stamp('CASO ENCERRADO',FINAIS[e].t):Promise.resolve()).then(showEnd);}
function pontos(){const r=[];let p=0;const add=(t,n)=>{if(n){r.push([t,n]);p+=n;}};
 const ok=Object.values(G.ded).filter(x=>x==='ok').length,err=Object.values(G.ded).reduce((s,x)=>s+(x==='ok'?0:x),0);
 add(`Deduções certas (${ok})`,ok*10);add(`Erros nas deduções (${err})`,-err*3);
 add('Cofre aberto',G.cofre?10:0);add('Pen drive em boas mãos',['debora','helena','guardar'].includes(G.pen)?5:0);
 const prov=['portas2','junta','e-sergio2','memorial','planta1946','cupom','vigilia','cftv-0628'].filter(has).length;add(`Provas-chave reunidas (${prov})`,prov*3);
 if(G.call&&G.end!=='E5'){add('Cúmplice certo',G.call.cumplice==='sergio'?5:0);add('Rota certa',G.call.como==='mc'?5:0);}
 add('Final',FINAIS[G.end].bonus);
 add('Ligações perdidas com o delegado',-G.strikes*5);
 add('Dicas',-Object.keys(G.hints).reduce((s,k)=>s+DICA_CUSTO[+k.split('-')[1]],0));
 return [p,r];}
function showEnd(){const e=FINAIS[G.end],c=G.call||{};let extra='';
 if(G.end==='E3'){extra=c.onde==='naosei'?'<p>Antes disso: às 18h30 o delegado prende Otávio Lacerda, que não diz uma palavra e chama três advogados. Na madrugada de sábado, o Coronel Prado aparece na delegacia de pijama e paletó e repete a história do monta-cargas até o delegado ceder e mandar os bombeiros.</p>':'';
  extra+=c.quem==='otavio'&&G.alert<5?'<p>Otávio Lacerda é preso no sábado de manhã, no apartamento dele. Não resiste.</p>':'<p>Quando Marina consegue falar, diz o nome do padrinho. A essa altura, Otávio Lacerda já está em Lisboa.</p>';}
 if(G.end==='E1')extra+=`<p>Otávio Lacerda é preso no sábado, no aeroporto de Cumbica, com uma passagem para Lisboa no bolso.${c.cumplice==='sergio'?' Sérgio, o recepcionista, colabora e responde em liberdade.':''}</p>`;
 const [p,r]=pontos(),nota=p>=110?'S · detetives de verdade':p>=85?'A · excelente':p>=60?'B · bom trabalho':p>=35?'C · deu para o gasto':'D · melhor voltar para os casos de traição';
 modal(`<div class="card2"><img class="endimg" src="img/${e.img}.jpg" alt=""><div class="kicker" style="color:#8f1d21">Final · ${DIAS[G.endDay]}</div><h2>${e.t}</h2>${e.txt.replace('Às 17h40,',`Às ${G.endClock||'17h40'} de ${DIAS[G.endDay].split(',')[0].toLowerCase()},`)}${extra}
 <div class="score" style="--n:${r.length}">${r.map((x,i)=>`<span style="--i:${i}">${x[0]}: ${x[1]>0?'+':''}${x[1]}</span>`).join('')}<b>Total: ${p} pontos · Nota ${nota}</b></div>
 <p style="margin-top:16px"><button class="btn" onclick="solucao()">Ler a solução completa</button> <button class="btn ghost" style="color:#23201b" onclick="reset()">Jogar de novo</button></p><div id="solbox" class="prose" style="color:#23201b"></div></div>`);}
function solucao(){if(!confirm('A solução conta tudo o que aconteceu naquela noite. Abrir?'))return;$('solbox').innerHTML=SOLUTION.replace(/color:#f3ecd9/g,'');$('solbox').scrollIntoView({behavior:'smooth'});}

/* ---------- abertura ---------- */
function render(){renderHud();renderMesa();}
$('notas').value=G.notes;$('notas').oninput=e=>{G.notes=e.target.value;save();};
if(!G.day){modal(`<div class="card2"><h2>Modo investigação</h2>
<p>São Paulo, setembro de 2007. Marina Toledo, madrinha de um casamento no Hotel Marquês de Itu, subiu ao 7º andar à 01h12 e não desceu mais. A família contrata vocês na segunda-feira. O delegado arquiva o caso na sexta, às 18h.</p>
<p><b>Como funciona:</b></p><ul>
<li>Cada dia tem <b>10 horas</b> (8h às 18h). Entrevistar, visitar um lugar ou pedir um documento gasta horas. <b>Não dá para fazer tudo</b>: o que fica para trás continua disponível, mas o tempo acaba.</li>
<li>Tudo o que vocês coletam vai para o <b>Arquivo</b>. Dá para ler no <b>📱 celular</b> enquanto a tela principal fica nas decisões.</li>
<li>No fim de cada dia, vocês decidem <b>a quem mandar o relatório</b>. Algumas escolhas têm consequências que só aparecem depois.</li>
<li>A partir de quarta, vocês podem <b>ligar para o delegado</b> com quem fez e onde Marina está. Errar custa a paciência dele. Há seis finais diferentes.</li>
<li>Dicas existem, mas custam pontos. O progresso fica salvo neste navegador.</li></ul>
<p><button class="btn" onclick="closeModal();startDay(1)">Começar · Segunda-feira, 9h</button></p></div>`,1);}
else render();
