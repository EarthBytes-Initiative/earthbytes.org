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
