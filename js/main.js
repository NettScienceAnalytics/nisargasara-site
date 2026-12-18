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

/* ---- consent + analytics events (Google Tag Manager) ---- */
(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  var KEY='ns_consent';
  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function put(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function banner(){
    if(document.getElementById('consent')) return;
    var d=document.createElement('div');
    d.className='consent'; d.id='consent'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookie choices');
    d.innerHTML='<p>We would like to use analytics cookies to understand how this site is used. They stay off unless you accept. <a href="privacy.html">Read more</a>.</p><div class="row"><button type="button" class="yes">Accept analytics</button><button type="button" class="no">Decline</button></div>';
    d.querySelector('.yes').addEventListener('click',function(){choose('granted');});
    d.querySelector('.no').addEventListener('click',function(){choose('denied');});
    document.body.appendChild(d);
  }
  function choose(v){
    put(v);
    gtag('consent','update',{'analytics_storage':v==='granted'?'granted':'denied','ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied'});
    dataLayer.push({event:'consent_'+(v==='granted'?'granted':'denied')});
    var el=document.getElementById('consent'); if(el) el.remove();
  }
  if(!get()) banner();
  var cs=document.getElementById('cookie-settings');
  if(cs) cs.addEventListener('click',banner);

  // custom events for GTM triggers
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');
    if(!a) return;
    var href=a.getAttribute('href')||'';
    if(href.indexOf('mailto:')===0){
      dataLayer.push({event:'email_click',link_text:(a.textContent||'').trim(),page_path:location.pathname});
    }else if(a.classList.contains('btn')){
      dataLayer.push({event:'cta_click',link_text:(a.textContent||'').trim(),link_url:href,page_path:location.pathname});
    }
  });
  document.addEventListener('toggle',function(e){
    var d=e.target;
    if(d.tagName==='DETAILS'&&d.open){
      var c=d.closest('.card');
      dataLayer.push({event:'offering_expand',offering_id:c?c.id:'',page_path:location.pathname});
    }
  },true);
})();
