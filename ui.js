// Mantém a aba ativa visível quando a faixa de abas rola de lado (celular).
(function(){
  var nav=document.getElementById('tabs');if(!nav)return;
  function show(){var b=nav.querySelector('button.active');if(b&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:b.offsetLeft-(nav.clientWidth-b.offsetWidth)/2,behavior:'smooth'});}
  nav.addEventListener('click',function(){setTimeout(show,0);});
  window.addEventListener('load',show);
})();
