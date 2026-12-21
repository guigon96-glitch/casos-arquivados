/* ================== CASO 4 · FORA DO AR · DADOS ================== */
const D=[];
function doc(stage,id,group,title,sub,html,cofre){D.push({stage,id,group,title,sub,html,cofre:!!cofre});}
const DAYS={1:'Segunda, 26/06/2000',2:'Terça, 27/06/2000',3:'Quarta, 28/06/2000',4:'Quinta, 29/06/2000'};
const NAMES={1:'Envelope 1 · Segunda · Acidente?',2:'Envelope 2 · Terça · A noite no ar',3:'Envelope 3 · Quarta · A fita sete',4:'Envelope 4 · Quinta · Fora do ar'};

const RULES=`
<h2>Bem-vindos à Delegacia de Homicídios.</h2>
<p>Recife, junho de 2000. Na véspera de São João, a repórter <b>Tereza Arruda</b> foi encontrada morta ao pé da escada de ferro que leva à laje da <b>TV Capibaribe</b>, o canal 32. A emissora diz que foi acidente. O delegado <b>Ivo Barreto</b> não acredita e chama vocês. O caso será relatado na <b>sexta, 30/06, às 18h</b>. Vocês têm <b>quatro dias</b>.</p>
<h3>Objetivo final</h3>
<ul>
<li><b>Quem</b> matou Tereza e <b>a que horas</b> ela foi atacada?</li>
<li>A que horas o assassino deixou o prédio <b>de verdade</b>?</li>
<li><b>Como</b> ele fabricou o álibi, e <b>por quê</b>?</li>
<li>Bônus: o destino das fitas e o tamanho do atraso do relógio.</li>
</ul>
<h3>Os quatro envelopes</h3>
<ul>
<li><b>Envelope 1 · Segunda, 26/06 · Acidente?</b></li>
<li><b>Envelope 2 · Terça, 27/06 · A noite no ar</b></li>
<li><b>Envelope 3 · Quarta, 28/06 · A fita sete</b> (e a maleta de Tereza)</li>
<li><b>Envelope 4 · Quinta, 29/06 · Fora do ar</b></li>
</ul>
<h3>Os lacres</h3>
<p>Cada envelope só abre quando vocês respondem à pergunta do lacre, <b>escrevendo a resposta</b>. Depois de <b>2 erros</b> (ou da dica 3), aparecem alternativas. Depois da dica 3, aparece também o botão <b>"Abrir mesmo assim"</b>, que custa <b>25 pontos</b>.</p>
<h3>A maleta</h3>
<p>No Envelope 3 aparece a aba <b>🔐 Maleta</b>: a maleta de alumínio de Tereza, com fecho de segredo de quatro dígitos. A pergunta do lacre do Envelope 4 só aparece depois que ela abre. Tentativas ilimitadas, mas há combinações que <i>parecem</i> certas.</p>
<h3>Fitas e vídeos</h3>
<p>Seis fitas fazem parte do inquérito. Elas aparecem dentro dos documentos (botão ▶ com o código <b>FDA-V…</b>) e na aba <b>📼 Fitas</b>. Quem joga com o <b>kit impresso</b> pode escanear o QR Code da folha com o celular, ou digitar o código curto na caixa <b>"Tenho um código"</b> da aba Fitas. Sem som ou sem vídeo? Cada fita tem o botão <b>Transcrição</b>.</p>
<h3>Pontuação</h3>
<p>O relatório final vale até <b>105 pontos</b> (95 + 10 de bônus). Cada dica custa <b>5, 10 ou 20</b> pontos (níveis 1, 2 e 3), e cada "Abrir mesmo assim" custa 25. Há quatro finais possíveis.</p>
<h3>Para jogar em grupo</h3>
<ul>
<li>Leiam juntos <b>O caso</b>, <b>A vítima</b> e <b>Suspeitos</b>. Comecem o Arquivo pelo ofício do delegado.</li>
<li>Usem o <b>Quadro de horários</b> (documento 1-13) e a <b>🔎 Investigação</b>: relógio de parede, de pulso, do PABX, do switcher, da operadora e do CFTV nem sempre concordam.</li>
<li>Deixem a <b>Planta do prédio</b> aberta num segundo aparelho e confiram cada horário com o andar onde a pessoa diz que estava.</li>
<li>Duração estimada: <b>4 a 5 horas</b>. O progresso fica salvo neste navegador.</li>
</ul>
<p class="small">Contexto: junho de 2000. Salário mínimo de R$ 151. Celulares grandes com antena, ficha e cartão telefônico, internet discada. No jornalismo, fitas Betacam; cópias em VHS; em casa, filmadoras VHS-C. Câmeras de segurança gravam em videocassete time-lapse. Em junho, no Recife, quase sempre chove.</p>
<p><button class="btn" onclick="go('caso')">Abrir o caso →</button> &nbsp; <button class="btn ghost" onclick="Intro.play()">▶ Rever a abertura</button> &nbsp; <button class="btn ghost" onclick="resetAll()">Reiniciar progresso</button></p>`;

const CASE=`
<div class="paper typed oficio"><div class="stamp blue">PREMISSA</div>
<div class="meta">DELEGACIA DE HOMICÍDIOS · 2ª EQUIPE · Inquérito nº 0611/2000 · resumo para a equipe</div>
<p>Na sexta-feira, 23 de junho, a <b>TV Capibaribe</b> (canal 32 UHF, emissora independente da família Lins) pôs no ar o telejornal <b>Capibaribe Noite</b>, com links ao vivo do Pátio de São Pedro, em São José, e a queima de fogos da meia-noite. Às <b>00h09</b> a editora-chefe encontrou <b>Tereza Arruda</b>, 38 anos, a repórter especial mais premiada da casa, morta ao pé da escada de ferro que leva à laje do prédio. Chovia. A porta da laje estava aberta.</p>
<p>A primeira versão, que o dono da emissora repete à imprensa, é de acidente: Tereza subiu para ver os fogos, escorregou no ferro molhado e bateu a cabeça. Na segunda-feira de manhã, o delegado <b>Ivo Barreto</b> chama a equipe: o laudo do IML "não está fechando". O diretor da Polícia Civil quer o caso encerrado como acidente na <b>sexta, 30/06</b>.</p>
<p>Tereza estava a três dias da estreia de uma série que vinha preparando havia quatro meses: <b>"Os Donos da Água"</b>, sobre poços artesianos pagos com dinheiro do programa emergencial da seca de 1998–99 e nunca perfurados no Sertão.</p>
</div>
<div class="paper">
<h2>A TV Capibaribe, "o 32"</h2>
<p>Fundada em 1979 pelo empresário <b>Heitor Lins</b>, então dono de rádio AM. Prédio de quatro pavimentos na Rua Barão de Itamaracá, 410, Santo Amaro, a dez minutos de moto do Pátio de São Pedro. Os funcionários chamam o prédio de <b>"o 32"</b>. Torre própria no alto da laje para o link de micro-ondas. Em 2000 a emissora vive de três coisas: o telejornal da noite, programas de auditório no sábado e anúncios de empreiteiras e lojas de material de construção. Quem vende esses anúncios é a filha do dono, <b>Nádia Lins</b>.</p>
<h3>O prédio</h3>
<ul>
<li><b>Térreo:</b> portaria (balcão do porteiro, monitor e videocassete do CFTV, ramal 101), hall, escada interna, elevador pequeno (quebrado desde maio), porta dos fundos para o estacionamento descoberto, gerador, vestiário com armários.</li>
<li><b>1º andar:</b> redação (a mesa de Tereza fica perto da janela), ilhas de edição 1, 2 e 3, copa.</li>
<li><b>2º andar:</b> estúdio A, switcher (ramal 201), exibição (ramal 202), camarim.</li>
<li><b>3º andar:</b> fitoteca (ramal 305), diretoria, corredor de 9 metros que termina na escada de ferro até a porta da laje.</li>
<li><b>Câmeras:</b> só duas. A <b>câmera 1</b> pega o balcão e a porta da rua; a <b>câmera 2</b> pega o estacionamento. As duas gravam num único videocassete <b>time-lapse</b>, no balcão da portaria. O carimbo de data e hora vem do relógio interno do aparelho.</li>
</ul>
<h3>A série "Os Donos da Água"</h3>
<p>Na seca de 1998–99, um programa emergencial pagou à <b>Hidrocampo Perfurações Ltda.</b>, de <b>Severino Galvão</b>, por 212 poços no Sertão de Pernambuco. Tereza encontrou 38 que só existem no papel. A peça central da série é a entrevista com <b>Damião Ferreira</b>, ex-encarregado de campo da Hidrocampo, gravada em 12/05/2000 em Arcoverde. É a <b>fita bruta nº 07</b>.</p>
<h3>O que se sabe da noite</h3>
<div class="timeline">
<div><b>19h00</b> Tereza chega à emissora. Chove.</div>
<div><b>23h30</b> O <i>Capibaribe Noite</i> entra no ar.</div>
<div><b>00h00</b> Queima de fogos de São João, ao vivo do Pátio.</div>
<div><b>00h05</b> Fim do jornal.</div>
<div><b>00h09</b> Valéria Couto encontra o corpo ao pé da escada de ferro.</div>
<div><b>Sábado, 24</b> Heitor Lins fala em "fatalidade" e decreta luto de três dias.</div>
<div><b>Segunda, 26</b> O delegado Ivo designa a equipe de vocês.</div>
</div>
</div>`;

const VICTIM={id:'p_tereza',name:'Tereza Arruda',age:38,role:'Repórter especial · 14 anos de casa',desc:'Pernambucana de Garanhuns, dois prêmios regionais de jornalismo. Teimosa, mora sozinha nas Graças e chama todo mundo de "meu filho". Tem medo de altura. Fuma escondido na porta da laje.',when:'Encontrada às 00h09 de sábado, 24/06, ao pé da escada de ferro do 3º andar. Estava a três dias da estreia da série "Os Donos da Água".'};

const CHARS=[
 {id:'jorge',name:'Jorge "Jorginho" Siqueira',age:29,role:'Cinegrafista · parceiro de Tereza em quatro séries',desc:'Simpático, rápido, querido na redação. Anda de moto 125. Foi o cinegrafista da entrevista com Damião, em maio.',facts:'Escalado como 2ª câmera dos fogos no Pátio de São Pedro.'},
 {id:'ronaldo',name:'Ronaldo Brandão',age:46,role:'Âncora do Capibaribe Noite',desc:'Vaidoso, voz de rádio, casado há 18 anos. O contrato dele vence em julho.',facts:'Discutiu com Tereza na redação às 19h20. Apresentou o jornal das 23h30 às 00h05.'},
 {id:'valeria',name:'Valéria Couto',age:44,role:'Editora-chefe do jornalismo',desc:'Seca e competente. Já respondeu a dois processos por matérias de Tereza.',facts:'Comandou o jornal do switcher. Foi quem encontrou o corpo.'},
 {id:'cicero',name:'Cícero Lopes',age:58,role:'Porteiro-vigia da noite',desc:'22 anos de casa, sanfoneiro nas horas vagas, não perde uma fogueira.',facts:'Plantão das 19h às 7h. Responsável pela portaria e pelo videocassete do CFTV.'},
 {id:'marcos',name:'Marcos Feitosa',age:33,role:'Editor de imagens (ilha 2)',desc:'Metódico. Fez a decupagem das fitas brutas da série. Tem chave da fitoteca, como todo editor.',facts:'Fechava o VT "Fogueiras" para o jornal daquela noite.'},
 {id:'heitor',name:'Heitor Lins',age:63,role:'Dono e presidente da emissora',desc:'Político sem mandato, amigo de prefeitos. Precisa dos anúncios das empreiteiras.',facts:'Disse à imprensa que foi "uma fatalidade". Não estava na emissora naquela noite.'},
 {id:'nadia',name:'Nádia Lins',age:35,role:'Diretora comercial · filha de Heitor',desc:'Divorciada, prática. Vende os anúncios da emissora, inclusive os da Hidrocampo.',facts:'Não estava na emissora naquela noite.'},
 {id:'galvao',name:'Severino Galvão',age:57,role:'Dono da Hidrocampo Perfurações',desc:'Coronel moderno, celular sempre na mão. A série de Tereza acusa a empresa dele.',facts:'Não estava na emissora naquela noite.'}
];

const WIT=[
 ['p_katia','Kátia Moura','Repórter do link ao vivo no Pátio de São Pedro. Esperava Jorge para a segunda câmera dos fogos.'],
 ['p_damiao','Damião Ferreira','Ex-encarregado de campo da Hidrocampo, em Arcoverde. A fonte principal da série.'],
 ['','Delegado Ivo Barreto','Delegacia de Homicídios, 2ª equipe. Não engoliu a versão do acidente.'],
 ['','Teodoro Maciel','Perito criminal do Instituto de Criminalística.'],
 ['','Dra. Rosa Amélia Tenório','Médica-legista do IML.'],
 ['','Lindalva Souto','Escrivã da 2ª equipe.'],
 ['','Benedito "Bené" Santana','Diretor de TV, no switcher.'],
 ['','Socorro Lima','Operadora de exibição.'],
 ['','Neide Cavalcanti','Maquiadora do telejornal.'],
 ['','Edson Barbosa e Tião Melo','Câmeras de estúdio.'],
 ['','Priscila Gondim','Estagiária. Saiu às 21h.'],
 ['','José Amaro, "Zé"','Motorista da emissora.'],
 ['','Fátima Arruda','Irmã de Tereza, professora.'],
 ['','Dona Zefinha','Vende milho e pamonha na esquina da emissora.']
];

// Fotos. stage = envelope em que aparecem.
const PH={
 cover:{stage:1,r:'-1deg',cap:'O "32" na noite de 23/06',back:'Foto de um morador da rua, tirada da calçada em frente pouco depois da meia-noite. A torre do link, uma janela acesa no último andar e, no alto, a porta da laje aberta.',tech:'Cedida à Delegacia em 26/06. Negativo colorido, 35 mm.'},
 f1:{stage:1,r:'1.5deg',cap:'Fachada · sábado de manhã',back:'A emissora depois da chuva, com funcionários fumando na porta e uma viatura estacionada em frente.',tech:'Arquivo Gazeta do Recife. Publicada no recorte de 25/06.'},
 f2:{stage:1,r:'-2deg',cap:'Fitoteca · 3º andar',back:'Vista geral da fitoteca: seis estantes de aço cinza, mesa com o telefone 305 e o livro de retirada aberto. Na porta, por dentro, a placa de cores.',tech:'IC · laudo 2.240/2000 · exame das 01h30 às 04h15.'},
 f3:{stage:1,r:'1deg',cap:'V4 · quina da estante 4',back:'Quina frontal esquerda da terceira prateleira da estante 4, a 1,52 m do piso. Mancha de sangue e dois fios de cabelo aderidos.',tech:'IC · laudo 2.240/2000 · vestígio V4.'},
 f4:{stage:1,r:'-1.5deg',cap:'V1 · V2 · V3 · corredor e escada',back:'O corredor do 3º andar até a escada de ferro e a porta da laje aberta. Os cones marcam a posição da cabeça (junto à escada) e dos pés (para o corredor). No piso, o sulco de borracha e o rastro paralelo.',tech:'IC · laudo 2.240/2000 · vestígios V1, V2 e V3. Corpo já removido.'},
 f5:{stage:1,r:'2deg',cap:'V5 · a sapatilha',back:'Sapatilha preta, pé esquerdo, embaixo da base da estante 4.',tech:'IC · laudo 2.240/2000 · vestígio V5.'},
 f6:{stage:1,r:'-1deg',cap:'V6 · telefone 305',back:'O telefone da fitoteca com o fio espiral esticado e deformado. O fone já tinha sido recolocado no gancho por um policial.',tech:'IC · laudo 2.240/2000 · vestígio V6. Ao lado, o livro de retirada (V7).'},
 f11:{stage:1,r:'1.5deg',cap:'V9 · mesa de Tereza (redação)',back:'Bolsa de couro, maço de cigarros aberto com o isqueiro em cima, e a sombrinha dobrada, seca, com a capa abotoada.',tech:'IC · laudo 2.240/2000 · vestígio V9 · 1º pavimento.'},
 f9:{stage:3,r:'-2deg',cap:'A maleta do armário 14',back:'Maleta de alumínio para transporte de fitas, fechada, com fecho de segredo de quatro dígitos. Na alça, uma etiqueta verde com as iniciais "T.A.".',tech:'Auto de apreensão de 28/06, item 1.'},
 f10:{stage:3,r:'1deg',cap:'O poço que não existe',back:'Sertão de Pernambuco. Placa de obra enferrujada sobre um quadrado de cimento vazio, sem poço.',tech:'Quadro de vídeo da fita bruta 05, anexado à lauda do episódio 1.'},
 f7:{stage:4,r:'-1.5deg',cap:'Portaria · balcão do CFTV',back:'O balcão do porteiro: monitor das câmeras, o videocassete time-lapse com a luzinha de REC, rádio de pilha e o livro de ocorrências.',tech:'IC · laudo de vídeo 0311/2000.'},
 f8:{stage:4,r:'2deg',cap:'Cais de Santa Rita · 27/06',back:'Duas carcaças de fita presas numa touceira de baronesas, na margem do Capibaribe: uma grande, profissional, e uma VHS. Etiquetas vermelhas desbotadas.',tech:'Posto Policial do Cais · registro de objeto achado.'}
};

// Lacres. As respostas aceitas ficam em segredo.js (hash), não aqui.
const GATES={
 2:{q:'Onde Tereza recebeu o golpe que a matou?',opts:['Na escada de ferro da laje','Na fitoteca, contra a quina da estante','Na laje','Na ilha de edição 3','Na redação'],err:['Não. Comparem a forma e a cor do que ficou na ferida com o que existe em cada lugar.']},
 3:{q:'Com quem Ronaldo Brandão falava durante o intervalo do jornal?',opts:['Com Tereza Arruda','Com a esposa, Cristina','Com Nádia Lins','Com Severino Galvão','Com Valéria Couto'],err:['Não. Ronaldo não estava sozinho naquele carro: havia alguém do outro lado da linha.','Não. O extrato do celular dele mostra o número. Procurem esse número em outro documento.']},
 4:{q:'Quem, além de Tereza, sabia que a fita 07 continuou gravando depois da tela preta?',opts:['Marcos Feitosa','José Amaro (motorista)','Jorge Siqueira','Valéria Couto','Ninguém: foi um acidente técnico'],err:['Não. Abram a maleta e escutem a fita depois que a imagem some. Quem estava atrás da câmera?']}
};
const GATE_KEY={2:'g2',3:'g3',4:'g4'};

// Relatório final (perguntas iguais ao formulário 4-12)
const REL_Q={
 quem:{t:'1. Quem matou Tereza Arruda?',pts:30,opts:[['j','Jorge Siqueira'],['r','Ronaldo Brandão'],['v','Valéria Couto'],['c','Cícero Lopes'],['m','Marcos Feitosa'],['h','Heitor Lins'],['g','Severino Galvão (a mando)']]},
 ataque:{t:'2. A que horas Tereza foi atacada?',pts:10,opts:[['2346','23h46'],['2351','23h51'],['2353','23h53'],['0000','00h00'],['0009','00h09']]},
 alibi:{t:'4. Como o autor fabricou o próprio álibi?',pts:20,opts:[['atrasou','Atrasou o relógio do CFTV'],['adiantou','Adiantou o relógio do CFTV'],['trocou','Trocou a fita do CFTV por uma gravada antes'],['fundos','Saiu pelos fundos, fora da câmera 1'],['pediu','Pediu a Cícero que largasse a portaria']]},
 porque:{t:'5. Qual o motivo?',pts:15,opts:[['vazou','Vendeu a Galvão a cópia da fita 07 (R$ 15.000). Tereza descobriu e o flagrou roubando os brutos'],['ciume','Ciúme profissional: Tereza ia assinar a série sozinha e o tirou dos créditos da estreia de segunda'],['divida','Tereza ia denunciar a dívida dele: descobriu o agiota e ameaçou contar tudo à direção da emissora'],['galvao','Galvão encomendou a morte: pagou R$ 15.000 para que Tereza não chegasse viva à estreia da série']]},
 fitas:{t:'6. (Bônus) O que foi feito das fitas 07 e 07-B?',pts:5,opts:[['rio','Jogadas no Capibaribe, a caminho do Pátio'],['entregues','Entregues a Galvão'],['casa','Escondidas na casa de Jorge'],['apagadas','Apagadas na ilha 3']]}
};
const DICA_CUSTO=[5,10,20];
const DICA_GRUPOS=[
 {k:'g2',st:1,t:'Lacre do Envelope 2 · Onde foi o golpe?'},
 {k:'g3',st:2,t:'Lacre do Envelope 3 · Com quem Ronaldo falava?'},
 {k:'maleta',st:3,t:'🔐 A maleta de Tereza'},
 {k:'g4',st:3,t:'Lacre do Envelope 4 · Quem mais sabia?',maleta:1},
 {k:'hora',st:4,t:'Relatório · A hora da saída'},
 {k:'alibi',st:4,t:'Relatório · O álibi'},
 {k:'motivo',st:4,t:'Relatório · O motivo'}
];
