function carrinho(){try{return JSON.parse(localStorage.andar_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.andar_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});let l=document.getElementById('loginBtn');if(l&&logado())l.textContent='Conta';}
function adicionar(id,tam){let c=carrinho();let i=c.find(x=>x.id===id&&(x.tam||'')===(tam||''));if(i)i.q++;else c.push({id:id,q:1,tam:tam||''});guardar(c);aviso('Adicionado à encomenda — tamanho '+tam+'.');}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2800);}
function cardHTML(p,i){i=(typeof i==='number'?i:0);var n=('0'+(i+1)).slice(-2);var cat={oxford:'Oxford',derby:'Derby',loafers:'Loafer',monk:'Dupla fivela',botas:'Bota'}[p.cat]||p.cat;return '<article class="card"><a class="cardimg" href="produto.html?id='+p.id+'"><span class="cardnum">'+n+'</span><span class="cardcat">'+cat+'</span><img loading="lazy" src="'+((window.IMG||{})[p.img]||'')+'" alt="'+p.nome+'"></a><div class="cardinfo"><h3>'+p.nome+'</h3><p>'+p.cor+'</p><div class="cardrow"><b>'+fmt(p.preco)+'</b><a class="verbtn" href="produto.html?id='+p.id+'" aria-label="Ver '+p.nome+'">Ver <span>↗</span></a></div></div></article>';}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 let hdr=document.querySelector('header');
 addEventListener('scroll',()=>{if(hdr)hdr.classList.toggle('solid',scrollY>window.innerHeight*.72);},{passive:true});
 var b=document.getElementById('burger'),m=document.getElementById('menu');
 if(b&&m){b.onclick=function(){m.classList.add('open')};m.querySelector('.fechar').onclick=function(){m.classList.remove('open')};m.querySelectorAll('a').forEach(function(a){a.onclick=function(){m.classList.remove('open')}});addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('open')});}
 document.querySelectorAll('[data-img]').forEach(function(e){e.src=(window.IMG||{})[e.dataset.img]||'';});
 var hi=document.getElementById('heroImg');if(hi&&window.HERO_IMG)hi.src=window.HERO_IMG;
 // contadores animados
 var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
  var el=e.target,end=+el.dataset.count,t0=null;
  function passo(t){if(!t0)t0=t;var k=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(passo);}
  requestAnimationFrame(passo);});},{threshold:.4});
 document.querySelectorAll('[data-count]').forEach(function(e){cio.observe(e);});
 // rail de categorias: avanço automático, pausa ao tocar
 document.querySelectorAll('.rail').forEach(function(r){
   var pausa=false;
   r.addEventListener('touchstart',function(){pausa=true},{passive:true});
   r.addEventListener('touchend',function(){setTimeout(function(){pausa=false},2800)},{passive:true});
   r.addEventListener('mouseenter',function(){pausa=true});
   r.addEventListener('mouseleave',function(){pausa=false});
   setInterval(function(){if(pausa)return;
     if(r.scrollLeft+r.clientWidth>=r.scrollWidth-8)r.scrollTo({left:0,behavior:'smooth'});
     else r.scrollBy({left:Math.min(346,r.clientWidth*.8),behavior:'smooth'});},3600);
 });
});
