window.TOOLS_CFG={
 key:'foradoar_tools', stageWord:'envelope', fichasPorEtapa:3, defaultDay:623, dayRollover:12, whenHint:'23:46 ou 22/06 20:00',
 stage:()=>S.stage,
 people:[{id:'tereza',name:VICTIM.name,role:'Vítima',img:'img/p_tereza.jpg'},...CHARS.map(c=>({id:c.id,name:c.name,role:c.role,img:'img/p_'+c.id+'.jpg'}))],
 evidence:()=>[...Object.entries(PH).map(([k,p])=>({id:k,label:p.cap,img:'img/'+k+'.jpg',stage:p.stage})),...D.filter(d=>!d.cofre||S.maleta).map(d=>({id:d.id,label:d.id.toUpperCase()+' · '+d.title,sub:d.sub,stage:d.stage}))],
 questions:{
  jorge:[
   {s:1,q:'A que horas você saiu da emissora?',a:'Quinze pra meia-noite. Tá na câmera da portaria, pode ver.'},
   {s:3,q:'Por que levou a fita 07 para casa no dia 19?',a:'Pra ver enquadramento, coisa de cinegrafista. Todo mundo leva fita pra casa, pergunte a quem quiser.'},
   {s:4,q:'O que você fez no videocassete da portaria às 22h10?',a:'Botei uma fita e tirei. Mexer em relógio de videocassete é coisa de técnico, eu nem sei onde fica isso.'}],
  ronaldo:[
   {s:1,q:'O senhor saiu do estúdio durante o intervalo?',a:'Não saí. Fiquei retocando a maquiagem e revendo o texto da volta. Apresentador não abandona o estúdio no meio do jornal.'},
   {s:2,q:'De quem é o número 3341-7788?',a:'(fica vermelho) É particular. Não tem nada a ver com a Tereza. Nada.'}],
  valeria:[
   {s:1,q:'Por que a estreia da série foi adiada?',a:'Ordem do Dr. Heitor. E eu concordei: sem o contrato do cartório, era processo na certa.'},
   {s:2,q:'O que Tereza quis dizer com "a sete"?',a:'A fita bruta 07. A entrevista do Damião, a espinha dorsal da série.'}],
  cicero:[
   {s:1,q:'O senhor viu alguém sair pela portaria entre 23h30 e meia-noite?',a:'Ninguém, não senhor. (olha para o chão) Noite de chuva, movimento nenhum.'},
   {s:4,q:'Quem mexe no videocassete da portaria?',a:'Só eu. Quer dizer... às vezes alguém da casa pede pra conferir uma fita. Coisa rápida.'}],
  marcos:[
   {s:2,q:'Você ouviu a fita 07 depois da tela preta?',a:'Ninguém fica ouvindo tela preta. Decupei até 18 e 40 e escrevi FIM.'},
   {s:3,q:'Quem cuidava do áudio na gravação de Arcoverde?',a:'O cinegrafista. Foi sem auxiliar, corte de verba. Quem fica com o fone no ouvido é ele.'}],
  heitor:[
   {s:2,q:'Quem ligou para o senhor na manhã de sexta?',a:'Um anunciante de muitos anos. Reclamou da série. Mandei o jurídico ler, como faria com qualquer matéria.'}],
  nadia:[
   {s:3,q:'A senhora falou com alguém da emissora naquela noite?',a:'(longa pausa) Já disse no depoimento. Peço discrição, pelo amor de Deus.'}],
  galvao:[
   {s:3,q:'O senhor conhece Jorge Siqueira?',a:'(pelo advogado) O Sr. Severino não mantém contato com funcionários da emissora além da direção.'}]
 }
};
