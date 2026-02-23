// NAVBAR
window.addEventListener('scroll',function(){
  document.getElementById('nav').classList.toggle('scrolled',window.scrollY>50);
});

function openMobMenu(){
  document.getElementById('mobMenu').classList.add('open');
  document.getElementById('mobOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMobMenu(){
  document.getElementById('mobMenu').classList.remove('open');
  document.getElementById('mobOverlay').classList.remove('open');
  document.body.style.overflow='';
}
function toggleMobItem(el){
  var item=el.parentElement;
  var isOpen=item.classList.contains('open');
  document.querySelectorAll('.mob-item').forEach(function(i){i.classList.remove('open');});
  if(!isOpen)item.classList.add('open');
}

// DONATIONS CAROUSEL
var di=0;
function slD(d){
  var t=document.getElementById('dtr');
  var cs=t.querySelectorAll('.dca');
  if(!cs.length)return;
  var cw=cs[0].offsetWidth+20;
  var vis=Math.floor(t.parentElement.offsetWidth/cw);
  var mx=Math.max(0,cs.length-vis);
  di+=d;
  if(di>mx)di=0;
  if(di<0)di=mx;
  t.style.transform='translateX(-'+di*cw+'px)';
  renderDots();
}
function renderDots(){
  var el=document.getElementById('dDots');
  if(!el)return;
  var t=document.getElementById('dtr');
  var cs=t.querySelectorAll('.dca');
  if(!cs.length)return;
  var cw=cs[0].offsetWidth+20;
  var vis=Math.floor(t.parentElement.offsetWidth/cw);
  var mx=Math.max(0,cs.length-vis);
  el.innerHTML='';
  for(var i=0;i<=mx;i++){
    var b=document.createElement('button');
    b.className='sdot'+(i===di?' on':'');
    (function(idx){b.onclick=function(){di=idx-1;slD(1);};})(i);
    el.appendChild(b);
  }
}
setInterval(function(){slD(1);},1500);

// BLOG CAROUSEL
var bi=0;
function slB(d){
  var t=document.getElementById('bgt');
  var cs=t.querySelectorAll('.bgc');
  if(!cs.length)return;
  var cw=cs[0].offsetWidth+24;
  var mx=Math.max(0,cs.length-2);
  bi+=d;
  if(bi>mx)bi=0;
  if(bi<0)bi=mx;
  t.style.transform='translateX(-'+bi*cw+'px)';
}
setInterval(function(){slB(1);},4000);

// STATS
function showStat(el){
  var bg=el.querySelector('.stc-bg');
  if(!bg.style.backgroundImage){bg.style.backgroundImage="url('"+el.getAttribute('data-img')+"')";}
  el.classList.add('img-on');
}
function hideStat(el){el.classList.remove('img-on');}

// TEAM
function activateCard(card){
  document.querySelectorAll('.tcd').forEach(function(c){c.classList.remove('act');});
  card.classList.add('act');
}

// DONATE
function sA(b,val){
  document.querySelectorAll('.ambt').forEach(function(x){x.classList.remove('active');});
  b.classList.add('active');
  var inp=document.getElementById('damAmt');
  if(inp&&val)inp.value=val;
}

// ACCORDION
function tA(head){
  var item=head.parentElement;
  var body=item.querySelector('.acb');
  var isOpen=item.classList.contains('op');
  document.querySelectorAll('.aci2').forEach(function(i){
    i.classList.remove('op');
    var b=i.querySelector('.acb');
    if(b)b.style.display='none';
  });
  if(!isOpen){item.classList.add('op');if(body)body.style.display='block';}
}

// INIT
document.addEventListener('DOMContentLoaded',function(){
  var first=document.querySelector('.aci2.op .acb');
  if(first)first.style.display='block'; 
    renderDots();
});