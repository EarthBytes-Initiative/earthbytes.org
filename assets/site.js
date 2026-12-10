// Footer year
var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();

// Forms: open the visitor's email app with the message prefilled (no backend needed).
document.querySelectorAll('form[data-subject]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var data={},order=[];
    new FormData(f).forEach(function(v,k){if(!(k in data)){data[k]=[];order.push(k)}data[k].push(v)});
    var lines=order.map(function(k){return k+': '+data[k].join(', ')});
    location.href='mailto:hello@earthbytes.org?subject='+encodeURIComponent(f.dataset.subject)+
      '&body='+encodeURIComponent(lines.join('\n'));
  });
});

// Hero chart: draw the line in on load
var line=document.getElementById('hero-line');
if(line && !matchMedia('(prefers-reduced-motion: reduce)').matches && line.getTotalLength){
  var L=line.getTotalLength();
  line.style.strokeDasharray=L; line.style.strokeDashoffset=L;
  line.getBoundingClientRect();
  line.style.transition='stroke-dashoffset 1.6s ease-out';
  line.style.strokeDashoffset=0;
}

// Mobile menu toggle
(function(){
  var h=document.querySelector('header.site'),b=document.querySelector('.nav-toggle');
  if(!h||!b) return;
  b.addEventListener('click',function(){
    var open=h.classList.toggle('nav-open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
  document.querySelectorAll('header.site nav a').forEach(function(a){
    a.addEventListener('click',function(){h.classList.remove('nav-open');b.setAttribute('aria-expanded','false')});
  });
})();
