/* Caso 4 · conferência de respostas sem deixar o gabarito legível no código.
   As respostas viram SHA-256 de (sal | campo | texto normalizado). SHA-256 em JS puro e síncrono:
   crypto.subtle não existe em http:// de rede local (teste no celular), e aqui o volume é mínimo. */
var CR=(function(){
  var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function utf8(s){var b=[];s=unescape(encodeURIComponent(s));for(var i=0;i<s.length;i++)b.push(s.charCodeAt(i));return b;}
  function sha256(str){
    var b=utf8(str),l=b.length*8,H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],W=new Array(64),i,j;
    b.push(0x80);while(b.length%64!==56)b.push(0);
    for(i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
    for(i=0;i<b.length;i+=64){
      for(j=0;j<16;j++)W[j]=(b[i+j*4]<<24)|(b[i+j*4+1]<<16)|(b[i+j*4+2]<<8)|b[i+j*4+3];
      for(j=16;j<64;j++){var x=W[j-15],y=W[j-2],s0=((x>>>7)|(x<<25))^((x>>>18)|(x<<14))^(x>>>3),s1=((y>>>17)|(y<<15))^((y>>>19)|(y<<13))^(y>>>10);W[j]=(W[j-16]+s0+W[j-7]+s1)|0;}
      var a=H[0],c=H[1],d=H[2],e=H[3],f=H[4],g=H[5],h=H[6],k=H[7];
      for(j=0;j<64;j++){
        var S1=((f>>>6)|(f<<26))^((f>>>11)|(f<<21))^((f>>>25)|(f<<7)),ch=(f&g)^(~f&h),t1=(k+S1+ch+K[j]+W[j])|0,
            S0=((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10)),mj=(a&c)^(a&d)^(c&d),t2=(S0+mj)|0;
        k=h;h=g;g=f;f=(e+t1)|0;e=d;d=c;c=a;a=(t1+t2)|0;
      }
      H[0]=(H[0]+a)|0;H[1]=(H[1]+c)|0;H[2]=(H[2]+d)|0;H[3]=(H[3]+e)|0;H[4]=(H[4]+f)|0;H[5]=(H[5]+g)|0;H[6]=(H[6]+h)|0;H[7]=(H[7]+k)|0;
    }
    return H.map(function(v){return ('00000000'+(v>>>0).toString(16)).slice(-8);}).join('');
  }
  var STOP={a:1,o:1,as:1,os:1,um:1,uma:1,de:1,da:1,do:1,das:1,dos:1,na:1,no:1,nas:1,nos:1,em:1,com:1,e:1,para:1,pra:1,pelo:1,pela:1,ao:1,foi:1,ela:1,ele:1,sr:1,sra:1,dona:1,seu:1};
  // minúsculas, sem acento, sem pontuação, sem artigos e preposições
  function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').split(' ').filter(function(w){return w&&!STOP[w];}).join(' ');}
  var SAL='fda32|';
  function h(campo,v){return sha256(SAL+campo+'|'+v);}
  // aceita a resposta se ela inteira, ou qualquer trecho de 1 a 4 palavras dela, bate com um sinônimo aceito
  function grams(s){var w=norm(s).split(' ').filter(Boolean),o={};o[w.join(' ')]=1;for(var n=1;n<=4;n++)for(var i=0;i+n<=w.length;i++)o[w.slice(i,i+n).join(' ')]=1;return Object.keys(o).filter(Boolean);}
  // recusa resposta longa (lista de chutes) e resposta que contém sinônimo de alternativa errada
  function palavras(s){var n=norm(s);return n?n.split(' ').length:0;}
  function confere(campo,texto,lista,erradas){
    if(palavras(texto)>6)return false;
    var hs=grams(texto).map(function(g){return h(campo,g);});
    if(erradas&&hs.some(function(x){return erradas.indexOf(x)>-1;}))return false;
    return hs.some(function(x){return lista.indexOf(x)>-1;});
  }
  // HH:MM a partir de "23h58", "23:58", "2358", "23:58:30" (segundos descartados), "23h58min"
  function hora(s){var m=String(s||'').replace(/\s/g,'').toLowerCase().match(/^(\d{1,2})[:h.]?(\d{2})(?:[:.]?\d{2})?(?:min)?$/);return m?('0'+m[1]).slice(-2)+':'+m[2]:'';}
  function b64(s){return decodeURIComponent(escape(atob(s)));}
  return {sha256:sha256,norm:norm,h:h,grams:grams,confere:confere,palavras:palavras,hora:hora,b64:b64};
})();
if(typeof module!=='undefined')module.exports=CR;
