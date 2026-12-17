(function(){
  var t=document.querySelector('.menu-toggle'), n=document.getElementById('site-nav');
  if(!t||!n) return;
  t.addEventListener('click',function(){
    var o=n.classList.toggle('open'); t.setAttribute('aria-expanded',o?'true':'false');
  });
  // open an offering card when linked by its anchor, e.g. offerings.html#bird-watching
  function openFromHash(){
    var id=location.hash.slice(1); if(!id) return;
    var el=document.getElementById(id); if(!el) return;
    var d=el.querySelector('details'); if(d){ d.open=true; el.scrollIntoView(); }
  }
  window.addEventListener('hashchange',openFromHash); openFromHash();
})();
