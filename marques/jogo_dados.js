/* ================== MODO INVESTIGAÇÃO · dados do roteiro ==================
   Reaproveita os documentos de docs1-5.js e as perguntas extras de tools_cfg.js.
   Aqui ficam: ações, deduções, eventos de cada dia, dicas e finais. */

/* ---------- documentos novos, que só existem neste modo ---------- */
doc(0,'vigilia','A garagem','Vigília na garagem do hotel','Quinta, 20/09 · 22h40 → 23h50',`<div class="paper hand" style="font-size:23px">
Quinta, 22h40. Garagem do subsolo. Escondidos atrás da pilastra perto das vagas de visitante, com café de garrafa térmica e as pernas dormentes.<br><br>
23:20 · Entra um Mercedes C180 prata. O manobrista corre pra abrir a porta: "boa noite, doutor". Homem grisalho, agasalho escuro, boné. Desce com uma sacola de supermercado e um galão de água de cinco litros.<br>
Vai até a porta de metal com a placa <b>D-3</b>. Anda devagar, puxando a perna direita. Abre com chave, entra, fecha por dentro.<br><br>
23:31 · Sai sem a sacola e sem o galão. Bate a porta com força, fala sozinho, entra no carro e vai embora. Onze minutos.<br><br>
Placa: DJK-(...). A luz da garagem é ruim e o boné tapava o rosto.<br><br>
<span class="margin-note">Na parede ao lado do D-3 tem umas grelhas de ferro antigas, de ventilação. Encostamos o ouvido. Nada. Depois, talvez, uma tosse. Ou era o encanamento.</span>
</div>`);

doc(0,'sergio-adv','Polícia','Depoimento de Sérgio Paixão na delegacia','78º DP · quinta, 20/09',`<div class="paper typed"><div class="stamp">78º DP</div>
<div class="meta">78º DISTRITO POLICIAL · TERMO DE DECLARAÇÕES · SÉRGIO RICARDO PAIXÃO · 20/09/2007, 16h10</div>
<p>Comparece o declarante acompanhado do advogado Dr. Ronaldo Teixeira (OAB-SP 141.(...)), constituído nesta data.</p>
<p>Perguntado sobre o desligamento do equipamento DVR 2 na madrugada de 16/09, o declarante <b>reservou-se o direito de permanecer calado</b>, por orientação de seu advogado.</p>
<p>Perguntado sobre o depósito de R$ 20.000,00 em sua conta em 18/09, <b>idem</b>.</p>
<p>Nada mais.</p>
<p class="sig">Paulo Ramos</p>
<span class="margin-note">O advogado chegou em quarenta minutos. Recepcionista endividado não paga advogado assim. Alguém pagou.</span>
</div>`);

doc(0,'bilhete-helena','A família','Bilhete de Helena','Quinta, 20/09 · noite',`<div class="paper hand">
O tio Otávio ligou para o papai dizendo que vocês "passaram dos limites" e que o contrato acabou.<br><br>
Não acabou. Eu pago vocês. Do meu bolso, da lista de presentes, do que for.<br><br>
Continuem. A partir de agora os relatórios vêm para mim.<br>
<span class="sig">Helena</span>
</div>`);

/* ---------- quem é entrevistado em qual ação (para as perguntas extras) ---------- */
const PESSOA_ACAO={otavio:'a6',helena:'a5',debora:'a4',rodrigo:'b10',sergio:'b3',wilson:'b4',lucia:'b5',caio:'b9',patricia:'b11',augusto:'c2',vera:'c3'};

/* ---------- AÇÕES ----------
   d = dia em que aparece (fica disponível depois também), ate = último dia (opcional)
   h = horas gastas, g = grupo, req = pré-condição, give = documentos/fotos liberados */
const has=id=>!!G.items[id];
const did=id=>!!G.done[id];
const ACTIONS=[
 /* ===== SEGUNDA ===== */
 {id:'a1',d:1,h:2,g:'Hotel',t:'Reunião com o gerente, Fábio Montenegro',s:'câmeras e fechaduras',give:['cftv1','portas1','c1','c2'],
  txt:'Fábio Montenegro recebe vocês numa sala sem janela atrás da recepção, com café em xícara de porcelana e a cara de quem preferia estar em outro lugar. "Nenhum hóspede some de um hotel cinco estrelas", repete duas vezes. Entrega o relatório das câmeras sociais e um extrato parcial das fechaduras. O resto, diz ele, "depende da diretoria".'},
 {id:'a2',d:1,h:1,g:'Hotel',t:'Vistoriar a suíte 704',s:'o quarto de Marina',give:['f2'],
  txt:'A suíte 704 cheira a produto de limpeza. A governança já passou por aqui no domingo. Cama esticada, mala aberta no banco, um vestido bege no cabide esperando um almoço que não aconteceu. No armário, um cofre digital fechado, de quatro dígitos. Vocês tiram fotos de tudo.'},
 {id:'a3',d:1,h:1,g:'Documentos',t:'Pedir ao cliente o detalhamento do celular de Marina',s:'a linha é da empresa',give:['detalh'],
  txt:'Vocês ligam para Otávio. Em menos de uma hora chega um motoboy com o extrato da operadora num envelope pardo. "Conheço o gerente de contas", diz ele ao telefone. "Para a Marina, o que for preciso."'},
 {id:'a4',d:1,h:2,g:'Entrevistas',t:'Entrevistar Débora Sena, a jornalista',s:'ficou esperando Marina no bar',give:['e-debora'],
  txt:'Débora marca num café da Rua Augusta e chega antes de vocês. Olheiras fundas, celular na mão o tempo todo.'},
 {id:'a5',d:1,h:2,g:'Entrevistas',t:'Entrevistar Helena, a noiva',s:'irmã de Marina',give:['e-helena'],
  txt:'Helena recebe vocês ainda de aliança nova e moletom velho, no apartamento dos pais. Fala rápido, como quem tem medo de parar.'},
 {id:'a6',d:1,h:2,g:'Entrevistas',t:'Entrevistar Otávio Lacerda, o cliente',s:'padrinho de Marina',give:['e-otavio'],
  txt:'O escritório de Otávio fica no 14º andar da Faria Lima, com vista para metade dos prédios que a Toledo Engenharia levantou. Ele serve uísque às seis da tarde e oferece a vocês, que recusam.'},
 {id:'a7',d:1,h:1,g:'Documentos',t:'Pesquisar Marina na internet',s:'perfil no Orkut',give:['orkut-marina'],
  txt:'Uma lan house na Teodoro Sampaio, uma hora a R$ 2,50. O perfil de Marina está aberto para quem quiser ler.'},
 {id:'a8',d:1,h:1,g:'Documentos',t:'Pedir as fotos ao fotógrafo oficial',s:'o estúdio do casamento',give:['f1'],
  txt:'O estúdio manda um CD com 1.400 fotos. Vocês passam a vista por todas, mas uma, do buquê, tem a mesa dos noivos ao fundo, com horário gravado no arquivo.'},

 /* ===== TERÇA ===== */
 {id:'b1',d:2,h:2,g:'Hotel',t:'Contratar uma perícia no DVR 2',s:'as câmeras de serviço que "falharam"',req:()=>did('a1'),give:['laudo-dvr','c3'],
  txt:'O técnico da Vigilare chega às nove, abre o rack, liga um notebook no DVR e passa a manhã sem falar com ninguém. Às onze entrega o laudo e vai embora sem tomar o café.'},
 {id:'b2',d:2,h:1,g:'Hotel',t:'Ler o livro de ocorrências da recepção',s:'turno da noite do casamento',req:()=>did('a1'),give:['livro'],
  txt:'O livro fica embaixo do balcão, um caderno de capa dura com a letra caprichada do recepcionista da noite.'},
 {id:'b3',d:2,h:2,g:'Entrevistas',t:'Entrevistar Sérgio Paixão, o recepcionista da noite',s:'antes do turno dele',give:['e-sergio'],
  txt:'Sérgio aceita conversar na lanchonete da esquina, de uniforme, quinze minutos antes de entrar. Pede um pingado e não toca nele.'},
 {id:'b4',d:2,h:2,g:'Entrevistas',t:'Bater na porta do 708',s:'o coronel vizinho da 704',give:['e-wilson'],
  txt:'O Coronel Wilson Prado abre a porta de pijama listrado e paletó por cima, olha vocês de cima a baixo e manda entrar. O quarto tem um rádio de válvula, quarenta livros de história militar e um revólver em cima da cômoda, que ele não faz questão de esconder.'},
 {id:'b5',d:2,h:2,g:'Entrevistas',t:'Entrevistar Lúcia Ferraz, a governanta',s:'limpou a 704 no domingo',give:['e-lucia','f5'],
  txt:'Lúcia conversa com vocês dobrando lençol. Não para um minuto. No fim, leva vocês até a rouparia do 7º para mostrar "o tal armário" e deixa fotografar.'},
 {id:'b6',d:2,h:1,g:'Hotel',t:'Inventariar os pertences da 704',s:'com a governança',give:['inventario','achados','f4'],
  txt:'Item por item, com a governanta anotando. No fim, Lúcia comenta que o livro de achados e perdidos "anda cheio esta semana" e deixa vocês folhearem.'},
 {id:'b7',d:2,h:1,g:'Hotel',t:'Examinar o celular rosa de Helena',s:'achado na escada de serviço',req:()=>has('achados')||did('a5'),give:['cel-helena','f3'],
  txt:'Helena traz o celular dentro de um saquinho plástico, como viu em seriado. Vocês abrem as mensagens na frente dela.'},
 {id:'b8',d:2,h:1,g:'Documentos',t:'Pedir a Helena as conversas de internet',s:'MSN e Orkut',req:()=>did('a5'),give:['msn','orkut-helena'],
  txt:'Helena liga o computador da sala, abre o histórico do MSN e imprime tudo o que tem com a irmã. Depois, chorando, imprime também umas páginas antigas do Orkut.'},
 {id:'b9',d:2,h:2,g:'Entrevistas',t:'Entrevistar Caio Mendes, o DJ Kaio',s:'ex-namorado',give:['e-caio'],
  txt:'O estúdio do Caio em Pinheiros é um quarto forrado de caixa de ovo. Ele baixa o volume, mas não desliga a música.'},
 {id:'b10',d:2,h:2,g:'Entrevistas',t:'Entrevistar Rodrigo Saad, o noivo',s:'discutiu com Marina no terraço',give:['e-rodrigo'],
  txt:'Rodrigo recebe vocês no escritório de advocacia, terno impecável, mãos cruzadas sobre a mesa. Responde a cada pergunta depois de um segundo exato de silêncio.'},
 {id:'b11',d:2,h:2,g:'Entrevistas',t:'Entrevistar Patrícia, a cerimonialista',s:'sabe onde todo mundo estava',give:['e-patricia'],
  txt:'Patrícia Albuquerque atende vocês entre dois telefones e uma prova de doces. Chama vocês de "queridos" e não erra nenhum horário.'},

 /* ===== QUARTA ===== */
 {id:'c1',d:3,h:2,g:'Documentos',t:'Revistar o apartamento de Marina com Helena',s:'Vila Madalena',req:()=>did('a5'),give:['agenda','f7'],
  txt:'Helena tem a chave. O apartamento é pequeno, cheio de planta antiga enrolada em tubo e foto da avó. Em cima da prancheta, uma agenda de papel aberta na semana do casamento.'},
 {id:'c2',d:3,h:2,g:'Entrevistas',t:'Visitar Dr. Augusto no Pacaembu',s:'o pai',give:['e-augusto'],
  txt:'A casa do Pacaembu tem cortinas fechadas ao meio-dia. Augusto recebe vocês de roupão, com o aparelho de pressão em cima da mesa de centro.'},
 {id:'c3',d:3,h:2,g:'Entrevistas',t:'Entrevistar Vera, a madrasta',s:'algo sumiu da bolsa dela',give:['e-vera'],
  txt:'Vera recebe vocês maquiada, de pérolas, às duas da tarde. Serve chá e não oferece açúcar.'},
 {id:'c4',d:3,h:1,g:'Hotel',t:'Examinar o frasco achado no lixo do 7º',s:'item 32 dos achados',req:()=>has('achados'),give:['f6','receita'],
  txt:'O frasco está numa gaveta da governança, embrulhado em papel toalha. Vocês leem o rótulo, fotografam e ligam para o médico que assinou a receita.'},
 {id:'c5',d:3,h:2,g:'Documentos',t:'Levantar a situação financeira da Toledo Engenharia',s:'consulta de crédito e seguros',give:['serasa','seguro'],
  txt:'Um contato num birô de crédito, uma ligação para a seguradora fingindo ser do RH da empresa. Os números são piores do que os boatos.'},
 {id:'c6',d:3,h:1,g:'Documentos',t:'Abrir o notebook de Marina',s:'Helena sabe a senha',req:()=>did('a5'),give:['emails2005'],
  txt:'A senha é o nome da avó. Helena revira os olhos: "óbvio". Vocês vasculham as pastas e encontram, na lixeira de e-mails, uma troca de mensagens que Marina nunca apagou de verdade.'},
 {id:'c7',d:3,h:1,g:'Entrevistas',t:'Mostrar os e-mails a Rodrigo',s:'segunda conversa',req:()=>has('emails2005')&&did('b10'),give:['e-rodrigo2'],
  txt:'Vocês põem as folhas impressas em cima da mesa dele e esperam.'},
 {id:'c8',d:3,h:1,g:'Entrevistas',t:'Apertar Patrícia sobre os envelopes de presente',s:'os noivos contaram o dinheiro',req:()=>did('b11'),give:['e-patricia2'],
  txt:'Helena contou os envelopes no domingo e a conta não fechou. Vocês voltam ao escritório de Patrícia sem marcar hora.'},

 /* ===== QUINTA ===== */
 {id:'d1',d:4,g:'Documentos',t:'Pedir a Débora a ficha da Lumen na Junta Comercial',s:'quem são os donos?',req:()=>G.flags.lumen,give:['junta'],
  get h(){return G.pen==='debora'?1:2},
  txt:'Débora conhece um despachante na Junta Comercial que "tira qualquer coisa em duas horas, por um almoço". Tira em uma e meia.'},
 {id:'d2',d:4,h:2,g:'Hotel',t:'Exigir o registro completo das fechaduras',s:'todas as portas, todos os cartões',req:()=>did('a1')&&G.flags.helenaAliada,give:['portas2'],
  txt:'Helena vai junto, de óculos escuros, e diz ao gerente que a família está pensando em processar o hotel. Em quarenta minutos a diretoria libera o relatório completo da madrugada.'},
 {id:'d3',d:4,h:2,g:'Documentos',t:'Retirar no Arquivo Histórico a planta que Marina pediu',s:'pedido de 11/09',req:()=>has('agenda'),give:['planta1946'],
  txt:'No Arquivo Histórico, a funcionária procura o protocolo em nome de Marina Toledo, "aguardando retirada" desde a semana passada. Pede documento, cobra a cópia e entrega um rolo de papel heliográfico que cheira a mofo.'},
 {id:'d4',d:4,h:1,g:'Hotel',t:'Pedir à governanta que examine a rouparia com o eletricista',s:'o quadro de luz e o armário',req:()=>did('b5'),give:['disjuntor','f9'],
  txt:'Vocês ligam para Lúcia às sete da manhã. Às oito ela manda um bilhete por um mensageiro, junto com uma foto.'},
 {id:'d5',d:4,h:2,g:'Entrevistas',t:'Confrontar Sérgio com o laudo e o comprovante',s:'na frente do gerente',req:()=>has('comprov')&&has('laudo-dvr')&&!G.flags.sergioDenunciado,give:['e-sergio2'],
  txt:'Vocês pedem ao gerente que chame Sérgio mais cedo. Põem em cima da mesa o laudo da Vigilare, o livro de ocorrências e o comprovante de depósito. Sérgio olha os papéis por muito tempo.'},
 {id:'d6',d:4,h:1,g:'Polícia',t:'Entregar Sérgio ao delegado',s:'ele mentiu e recebeu dinheiro',req:()=>has('comprov')&&has('laudo-dvr')&&!did('d5'),give:['sergio-adv'],
  fx:()=>{G.flags.sergioDenunciado=1;G.alert+=2;},
  txt:'O delegado Ramos ouve vocês, lê o laudo e o comprovante e manda buscar o recepcionista para depor ainda hoje. "Isso é fato", diz. "Mas não é paradeiro."'},
 {id:'d7',d:4,h:1,g:'Entrevistas',t:'Mostrar a planta de 1946 ao coronel',s:'segunda conversa',req:()=>has('planta1946')&&did('b4'),give:['e-wilson2'],
  txt:'O coronel abre a planta em cima da cama, prende as pontas com dois livros e um cinzeiro e põe os óculos.'},
 {id:'d8',d:4,h:2,g:'Entrevistas',t:'Confrontar Otávio com a ficha da Lumen',s:'o cliente',req:()=>has('junta')&&G.client==='otavio',give:['e-otavio2','bilhete-helena'],
  fx:()=>{G.alert+=3;G.client='helena';G.flags.helenaAliada=1;},
  txt:'Otávio recebe vocês às cinco da tarde, sem uísque desta vez.'},
 {id:'d9',d:4,ate:4,h:2,g:'Garagem',t:'Conversar com o manobrista da noite',s:'garagem do subsolo',req:()=>G.flags.garagem,give:['valet','e-jair','cupom','c5'],
  txt:'Jair Bezerra cuida da garagem há seis anos e tem um caderno onde anota tudo, "porque o hotel desconta do meu salário se some um retrovisor".'},

 /* ===== SEXTA ===== */
 {id:'e1',d:5,h:2,g:'Documentos',t:'Procurar o memorial do restauro no arquivo de Marina',s:'o que ela escreveu sobre o prédio',req:()=>has('agenda'),give:['memorial','f10'],
  txt:'No apartamento da Vila Madalena, numa caixa de arquivo com a etiqueta "MARQUÊS · 2005-06", vocês encontram o memorial descritivo do restauro, assinado por Marina, e um envelope de fotos da obra.'},
 {id:'e2',d:5,h:2,g:'Garagem',t:'Conversar com o manobrista da noite',s:'garagem do subsolo',req:()=>!did('d9'),give:['valet','e-jair','cupom','c5'],
  txt:'Jair Bezerra cuida da garagem há seis anos e tem um caderno onde anota tudo, "porque o hotel desconta do meu salário se some um retrovisor".'},
 {id:'e3',d:5,h:2,g:'Hotel',t:'Rever o DVR 1 inteiro, hora por hora',s:'Helena insiste',req:()=>G.flags.helenaAliada,give:['cftv-0628'],
  txt:'Helena pede ao gerente a gravação inteira da madrugada de domingo, não o resumo. Vocês três assistem em velocidade dobrada, numa sala abafada, até os olhos arderem.'},
 {id:'e4',d:5,h:1,g:'Entrevistas',t:'Conversar de novo com Helena',s:'sexta de manhã',req:()=>did('a5'),give:['e-helena2'],
  txt:'Helena não dorme desde domingo. Recebe vocês na cozinha dos pais, de pé.'},
 {id:'e5',d:5,h:1,g:'Entrevistas',t:'Ligar para Débora',s:'alguma novidade?',req:()=>did('a4'),give:['e-debora2'],
  txt:'Débora atende no primeiro toque.'}
];

/* ---------- eventos automáticos no início de cada dia ---------- */
const DAY_START={
 1:()=>({give:['briefing','bo','dossie','roteiro'],txt:'Segunda-feira, 17 de setembro de 2007, nove da manhã. Um envelope pardo chegou ao escritório de vocês com uma carta de contratação, um cheque de quinze mil reais e uma foto de Marina Toledo, 29 anos, de vestido verde. Junto veio o boletim de ocorrência, um dossiê escrito pela irmã e o roteiro da festa. A polícia acha que ela fugiu. O delegado dá até sexta, às seis da tarde.'}),
 2:()=>({give:[],txt:'Terça-feira, 18. Oito da manhã. O Marquês de Itu funciona como se nada tivesse acontecido: hóspedes de bermuda tirando foto do elevador dourado, um grupo de japoneses no café, um noivo e uma noiva de outro casamento fazendo visita técnica ao Salão Imperial.'}),
 3:()=>{const g=[];let t='Quarta-feira, 19. Metade do prazo foi embora.';
   if(has('inventario')){g.push('autoriz');t+=' Logo cedo, o gerente manda um termo assinado por ele e por Helena: vocês podem tentar o código do cofre da 704. O cofre está na aba 🔐 Cofre.';}
   else t+=' O cofre da suíte 704 continua fechado. Ninguém da família pediu ao hotel para tentar abri-lo. Talvez o inventário do quarto ajude.';
   return {give:g,txt:t};},
 4:()=>{const g=[];let t='Quinta-feira, 20. Faltam dois dias.';
   if(G.client==='otavio'){g.push('pagto');t+=' Na caixa de e-mails, uma mensagem do cliente enviada ontem às 23h12. Junto, a cópia do cheque que pagou vocês na segunda.';}
   if(did('b5')){g.push('comprov');t+=' Às oito, Lúcia aparece no escritório com um papel dobrado: "a lavanderia achou isto num paletó. Achei que vocês deviam ver antes do gerente."';}
   if(G.pen==='delegado')t+=' O delegado ligou: abriu um inquérito sobre o desvio e mandou intimar a diretoria da Toledo Engenharia para depor na semana que vem.';
   return {give:g,txt:t};},
 5:()=>({give:['oficio'],txt:'Sexta-feira, 21 de setembro. Último dia. Às oito, o ofício do delegado chega por fax: se nada concreto aparecer até as 18h, o caso vai para a gaveta como "ausência voluntária".'+(G.night?' Vocês dormiram três horas. O dia começa às 10h.':'')})
};

/* ---------- relatório do fim do dia: quanto cada descoberta "avisa" o cliente ---------- */
const SENSIVEL={'laudo-dvr':1,'cel-helena':1,'receita':1,'pen-lumen':3,'pen-laudo':1,'junta':2,'portas2':2,'planta1946':2,'disjuntor':2,'e-sergio2':3,'sergio-adv':1,'memorial':2,'valet':2,'vigilia':2,'e-wilson2':1,'cftv-0628':2};

/* ---------- DEDUÇÕES ---------- */
const DEDUCOES=[
 {id:'sms',req:()=>has('detalh')&&has('roteiro'),q:'De que aparelho saiu a mensagem que fez Marina subir às 01h07?',
  o:['Do celular de Otávio Lacerda','Do celular de Helena Toledo Saad','Do telefone fixo da suíte 801','Do celular de Rodrigo Saad','Do celular do DJ Kaio'],a:1,
  ok:'O número (11) 9172-4417 está na lista de contatos da cerimonialista: é o celular de Helena. Só que Helena diz que perdeu o aparelho na festa.'},
 {id:'dvr',req:()=>has('laudo-dvr'),q:'Por quanto tempo as câmeras de serviço (DVR 2) ficaram sem gravar, e por quê?',
  o:['12 minutos, por queda de energia','Cerca de 47 minutos, desligadas à mão no botão','Cerca de 47 minutos, por defeito no gravador','1 hora e meia, por sobrecarga no no-break','Não houve falha'],a:1,
  ok:'De 00:50:12 a 01:37:40, desligado e religado no botão do no-break. Não faltou luz e ninguém ligou para a Vigilare. Alguém quis 47 minutos sem câmera.'},
 {id:'taca',req:()=>has('e-lucia')&&has('receita'),q:'O que era o "fundinho esbranquiçado" numa das taças que Lúcia lavou na 704?',
  o:['Resto de espumante','O calmante de Augusto','O clonazepam que sumiu da bolsa de Vera','Sabão da limpeza','Leite do frigobar'],a:2,
  ok:'Um frasco inteiro de clonazepam some da bolsa de Vera no buquê e aparece vazio no lixo do 7º. Duas taças, um espumante do frigobar. Alguém brindou com Marina.'},
 {id:'lumen',req:()=>G.flags.lumen,q:'Para que empresa foi o dinheiro que Marina descobriu no restauro?',
  o:['Ferragens Ipiranga','Lumen Serviços Ltda.','Vigilare Segurança Eletrônica','Companhia de Seguros Bandeirante','Elevadores Atlas'],a:1,
  ok:'R$ 4,8 milhões para a Lumen Serviços, por um reforço de laje que ninguém viu ser feito. Falta descobrir quem está por trás dela.'},
 {id:'mst',req:()=>has('portas2'),q:'Que cartão abriu a porta da escada de serviço para o 7º andar às 00h58?',
  o:['704-A (Marina)','512-A (Otávio)','Cartão-mestre MST-03','GOV-01 (governanta)','RECEP-N (recepcionista)'],a:2,
  ok:'O cartão-mestre MST-03, que segundo Sérgio "ficou na gaveta a noite toda". Às 00:58 Sérgio estava no balcão, filmado. Alguém mais estava com o cartão, e ele passou pelo 7º, pela rouparia, pelo térreo e pelo 5º.'},
 {id:'armario',req:()=>has('planta1946'),q:'O que é o "armário velho que nunca abriu" na rouparia do 7º?',
  o:['Um armário estrutural, só isso','Um poço de ventilação','A porta do monta-cargas de 1946','Uma passagem secreta para o 708','A antiga casa de máquinas do elevador social'],a:2,
  ok:'Na planta de 1946, a rouparia era a copa do 7º, e o armário está exatamente onde fica o M.C.: o monta-cargas de serviço, que descia até a copa central do subsolo.'},
 {id:'manca',req:()=>has('e-sergio2'),q:'Sérgio diz que o homem que o pagou mancava da perna direita e descia a escada de lado. Quem, entre os envolvidos, tem um joelho operado?',
  o:['Rodrigo Saad','Dr. Augusto Toledo','Otávio Lacerda','Caio Mendes','Cel. Wilson Prado'],a:2,
  ok:'"Tenho 54 anos e um joelho operado", disse o cliente de vocês na segunda-feira.'}
];

/* ---------- o cofre ---------- */
const PEN_DOCS=['pen-lumen','pen-laudo','pen-carta','f8'];
const PEN_OPCOES=[
 ['otavio','Levar o pen drive ao Otávio, como o cliente pediu','Ele paga vocês e pediu sigilo sobre documentos da empresa.'],
 ['debora','Fazer uma cópia e entregar à Débora','Era para ela que Marina ia entregar.'],
 ['helena','Fazer uma cópia e deixar com Helena','A família tem direito de saber.'],
 ['delegado','Entregar ao delegado Ramos','É prova de crime. Que a polícia cuide.'],
 ['guardar','Guardar com vocês e não contar a ninguém por enquanto','Ainda não sabem em quem confiar.']
];

/* ---------- ligação para o delegado ---------- */
const CALL_Q={
 quem:[...CHARS.map(c=>[c.id,c.name]),['ninguem','Ninguém: ela foi embora sozinha']],
 onde:[['casaforte','Viva, na antiga casa-forte do banco, no subsolo do hotel'],['poco','No fundo do poço do monta-cargas'],['708','Escondida no quarto 708'],['carro','Levada para fora do hotel de carro'],['fuga','Foi embora pela porta lateral, por vontade própria'],['naosei','Ainda não sabemos onde ela está']],
 cumplice:[...CHARS.map(c=>[c.id,c.name]),['ninguem','Ninguém: agiu sozinho']],
 como:[['mc','Desacordada, no monta-cargas de 1946, atrás do "armário" da rouparia'],['esc','Pela escada de serviço, com as câmeras desligadas'],['eserv','No elevador de serviço da cozinha'],['lateral','Pela porta lateral da Alameda Lorena']]
};
const provaLugar=()=>has('memorial')||has('valet')||has('vigilia')||(has('planta1946')&&has('e-wilson2'));
const provaPoco=()=>has('planta1946')||has('disjuntor')||has('e-wilson2');
const provaAutoria=()=>has('e-sergio2')||(has('portas2')&&has('junta'))||has('cftv-0628');

/* ---------- DICAS (custam pontos) ---------- */
const DICAS={
 1:['Ninguém sobe ao 7º às 01h12 de sandália na mão sem motivo. Descubram quem mandou a mensagem que fez Marina subir: o extrato do celular dela e a jornalista do bar ajudam.',
    'No detalhamento da linha de Marina há um SMS recebido às 01:07. Comparem o número com a lista de contatos do roteiro da cerimonialista.',
    '(11) 9172-4417 é o celular de Helena, que ela diz ter perdido na festa. Amanhã, procurem esse aparelho e as câmeras que não gravaram.'],
 2:['As câmeras de serviço "falharam" bem na hora. Uma perícia diz se foi falha mesmo. E o vizinho da 704 não dorme desde 1979.',
    'O laudo dá os horários exatos e diz como o gravador foi desligado. O livro da recepção diz quem estava lá. O coronel ouviu algo que o hotel diz ser impossível.',
    'Foram 47 minutos, desligado no botão. O celular de Helena apareceu na escada de serviço entre o 6º e o 7º. Para o cofre de amanhã, peçam a Helena as conversas de internet dela com a irmã.'],
 3:['O cofre: no MSN, Marina diz que a senha é "a de sempre: a vó". A agenda dela diz qual data da avó usar.',
    'O santinho traz a data do cartório. O pai conta que a avó comemorava em outro mês. Procurem algo que Marina escreveu exatamente no dia do aniversário verdadeiro.',
    'O scrap de Marina no Orkut de Helena, de 06/11/2006, diz "hoje faria 89". Dia + mês. E pensem bem em quem deve receber o que está lá dentro.'],
 4:['Sigam o dinheiro e os cartões: a Junta Comercial diz quem manda na Lumen; o registro completo das fechaduras diz por onde o cartão-mestre andou.',
    'O "armário velho" da rouparia aparece na planta de 1946 com outro nome. O coronel ouviu algo descendo. E vale perguntar à governanta o que fica no depósito D-3 da garagem.',
    'O MST-03 abriu a escada do 7º às 00:58 e a rouparia às 01:22. A planta marca M.C. (monta-cargas) onde fica o armário. Ele desce até o subsolo. Quem anda pela garagem à noite?'],
 5:['Onde termina o monta-cargas, e quem tem a chave de lá? O memorial do restauro e a garagem respondem.',
    'O manobrista sabe quem desce ao depósito D-3 toda noite. O cupom diz o que ele leva para lá.',
    'Ninguém compra água, cobertor e balde para um morto. Liguem para o delegado com o lugar certo e o nome certo, antes das 18h.']
};
const DICA_CUSTO=[5,10,20];

/* ---------- FINAIS ---------- */
const FINAIS={
 E1:{t:'"Eu não contei a senha"',img:'f10',bonus:40,txt:`<p>Às 17h40, o delegado Ramos, um chaveiro, dois investigadores, Helena e vocês descem à garagem do Marquês. A porta do depósito D-3 cede em quatro minutos. Atrás dela, entre sacos de cimento velho, uma grade de ferro e, depois da grade, uma porta circular de aço de dezoito toneladas, encostada, escorada por um calço de madeira.</p>
<p>Lá dentro, sobre um cobertor de supermercado, entre galões de água e embalagens de biscoito, está Marina Toledo. Desidratada, de vestido verde imundo, com a aliança da avó no dedo mindinho. Ela aperta os olhos contra a lanterna e a primeira coisa que diz, com a voz rachada, é:</p>
<p style="font-family:'Caveat';font-size:30px;color:#8f1d21">— Eu não contei a senha.</p>
<p>Helena não consegue soltar a irmã até a ambulância chegar.</p>`},
 E2:{t:'Portão 14, Lisboa',img:'c5',bonus:20,txt:`<p>A polícia abre o depósito D-3 e, atrás da porta circular da antiga casa-forte, encontra Marina Toledo viva, desidratada, sobre um cobertor. Ela diz um nome ao primeiro investigador que se ajoelha ao lado dela.</p>
<p>Mas quando a viatura chega ao prédio do padrinho, na Rua Joaquim Floriano, o porteiro diz que o Dr. Otávio saiu às três da tarde, de mala, "para uma viagem de trabalho". O voo para Lisboa decolou de Cumbica às 17h55.</p>
<p>Marina está viva. Isso é o que importa, diz Helena. Mas quem fez isso está do outro lado do oceano, e Portugal demora a extraditar.</p>`},
 E3:{t:'Domingo',img:'f9',bonus:15,txt:`<p>O delegado manda os bombeiros abrirem a porta do monta-cargas na rouparia do 7º. Sem a chave quadrada, levam três horas. A cabine está lá embaixo, no subsolo, vazia. Ao lado dela, uma sandália de festa.</p>
<p>A partir da copa velha, os bombeiros encontram uma grade trancada e, atrás dela, uma porta de aço. São quase três da manhã de sábado quando chega o maçarico, e quase seis quando a porta abre.</p>
<p>Marina está viva, mas mal. Passa três dias na UTI do Hospital das Clínicas, com insuficiência renal, e só no domingo à noite consegue falar.</p>`},
 E4:{t:'O cobertor',img:'f10',bonus:0,txt:`<p>Quando a polícia finalmente desce à antiga casa-forte do subsolo, a porta de aço está aberta.</p>
<p>Lá dentro há um cobertor de supermercado dobrado com cuidado, dois galões de água vazios, embalagens de biscoito e, no chão, uma aliança pequena, de mulher idosa, do tamanho de um dedo mindinho.</p>
<p>Marina não está.</p>
<p>O pen drive que vocês entregaram ao cliente nunca foi encontrado. Ele não precisava mais da senha. Os peritos dizem que alguém esteve ali na noite em que vocês o entregaram.</p>`},
 E5:{t:'A gaveta',img:'c4',bonus:0,txt:`<p>Às 18h de sexta-feira, o delegado Paulo Ramos assina o despacho: ausência voluntária, remessa ao Serviço de Pessoas Desaparecidas. A foto de Marina vai para um mural de cortiça com outras duzentas.</p>
<p>O cartão da suíte 704 passou na porta lateral às 01h40. Para o Estado, isso basta.</p>
<p>Na segunda seguinte, o Mercedes prata ainda entra na garagem do hotel às onze da noite. Na terça, também. Na quarta, já não entra mais.</p>`},
 E6:{t:'A pessoa errada',img:'c1',bonus:0,txt:`<p>Com o relatório de vocês, o delegado pede a prisão temporária. Os jornais publicam a foto na primeira página. A pessoa acusada chora na delegacia, jura inocência, e cinco dias depois é solta por falta de provas, com a vida destruída.</p>
<p>Enquanto todos olhavam para o lado errado, ninguém olhou para baixo.</p>
<p>Marina nunca é encontrada.</p>`}
};
