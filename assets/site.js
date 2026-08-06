/* JAINA Convention 2027 — shared chrome: header, footer, banner, countdown, mobile nav */
(function(){
  var page = document.body.getAttribute('data-page') || '';
  var NAV = [
    {h:'Home',u:'index.html'},
    {h:'About',u:'about.html',sub:[['About JAINA','about.html#about-jaina'],["What's New for 2027",'about.html#whats-new'],['Our Host Sanghs','about.html#host'],['Convention Leadership Team','leadership.html'],['Past Conventions','about.html#history']]},
    {h:'Schedule',u:'schedule.html'},
    {h:'Speakers',u:'speakers.html'},
    {h:'Travel & Stay',u:'travel.html',sub:[['The Hotel & Amenities','travel.html#venue'],['Getting Here','travel.html#getting']]},
    {h:'Attend',u:'plan.html',sub:[['Register','register.html'],['Travel & Stay','travel.html'],['First Time at JAINA?','first-time.html'],['For Families','families.html'],['Accessibility','faq.html#t=accessibility'],['Volunteer','plan.html#volunteer'],['Help & FAQ','faq.html']]},
    {h:'Sponsor',u:'sponsor.html',sub:[['Sponsorship & Labhs','sponsor.html#tiers'],['Donate','sponsor.html#donate'],['Pledge','sponsor.html#pledge']]},
    {h:'FAQ',u:'faq.html'}
  ];
  function act(u){ return u.split('.')[0]===page ? ' active' : ''; }
  var navlinks = NAV.map(function(n,idx){
    if(!n.sub) return '<div class="navitem"><a href="'+n.u+'" class="navlink'+act(n.u)+'">'+n.h+'</a></div>';
    var rt = idx>=NAV.length-2 ? ' submenu-right' : '';
    var sub = '<div class="submenu'+rt+'">'+n.sub.map(function(s){return '<a href="'+s[1]+'">'+s[0]+'</a>';}).join('')+'</div>';
    return '<div class="navitem has-sub"><a href="'+n.u+'" class="navlink'+act(n.u)+'">'+n.h+'</a>'+sub+'</div>';
  }).join('');
  var mobilelinks = NAV.map(function(n){
    var t='<a href="'+n.u+'">'+n.h+'</a>';
    if(n.sub) t+=n.sub.map(function(s){return '<a class="mm-sub" href="'+s[1]+'">'+s[0]+'</a>';}).join('');
    return t;
  }).join('')+'<a href="https://register.jainaconvention.org" target="_blank" rel="noopener">Register/Login</a>';

  var header =
  '<div class="sponsorstrip" id="ss">'+
    '<div class="wrap">'+
      '<span class="ss-lead"><svg width="15" height="15" fill="none" stroke-width="2" viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/></svg>Sponsorships &amp; labhs are open</span>'+
      '<span class="ss-text">Power a meal, a youth program, or the cultural stage — from Well Wisher to Maha Sanghpati.</span>'+
      '<a class="ss-cta" href="sponsor.html">Become a sponsor &rarr;</a>'+
      '<span class="ss-x" onclick="document.getElementById(\'ss\').style.display=\'none\'" title="Dismiss" role="button" aria-label="Dismiss">×</span>'+
    '</div>'+
  '</div>'+
  '<div class="util"><div class="wrap">'+
    '<span>Federation of Jain Associations in North America</span>'+
    '<span><a href="sponsor.html#donate">Donate</a></span>'+
  '</div></div>'+
  '<header class="nav"><div class="wrap">'+
    '<a class="brand" href="index.html"><img src="assets/logo_transparent.png" alt="JAINA Convention 2027" onerror="this.style.display=\'none\'"><span><span class="bt">JAINA Convention 2027</span><br><span class="bs">Dallas · July 2–5</span></span></a>'+
    '<nav class="mainnav">'+navlinks+'</nav>'+
    '<div class="nav-right"><a class="btn btn-primary" href="https://register.jainaconvention.org" target="_blank" rel="noopener">Register/Login</a>'+
      '<button class="hamburger" id="hb" aria-label="Menu" aria-expanded="false"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'+
    '</div>'+
  '</div>'+
  '<div class="mobile-menu" id="mm">'+mobilelinks+'</div>'+
  '</header>';

  var footer =
  '<div class="footer">'+
    '<div class="wrap"><div class="cols">'+
      '<div class="fbrand"><div style="font-family:var(--fs-disp);color:#fff;font-size:21px;font-weight:600;line-height:1.05">JAINA Convention 2027</div><div style="color:var(--saffron);font-size:13px;margin:6px 0 13px;letter-spacing:.03em">Dallas · July 2–5, 2027</div><p>The 24th Biennial JAINA Convention — four days of spiritual, cultural, learning, youth, and community programming. Hosted by JAINA in collaboration with the Jain Sanghs of Dallas, Austin &amp; Houston.</p><a href="https://www.jaina.org" target="_blank" rel="noopener" title="Visit jaina.org" style="display:inline-block;margin-top:12px"><img src="assets/jaina-org-logo.png" alt="JAINA — Federation of Jain Associations in North America" style="height:44px;width:auto;background:#fff;border-radius:8px;padding:5px 8px" onerror="this.parentNode.style.display=\'none\'"></a></div>'+
      '<div><h4>Explore</h4><a href="about.html#about-jaina">About JAINA</a><a href="about.html#whats-new">What\'s New for 2027</a><a href="leadership.html">Leadership Team</a><a href="schedule.html">Schedule</a><a href="speakers.html">Speakers</a><a href="https://www.jaina.org" target="_blank" rel="noopener">JAINA.org</a></div>'+
      '<div><h4>Plan</h4><a href="register.html">Register</a><a href="travel.html">Travel &amp; Stay</a><a href="travel.html#venue">Hotel</a><a href="plan.html">Attend</a><a href="faq.html">FAQ</a></div>'+
      '<div><h4>Support</h4><a href="sponsor.html">Sponsorship</a><a href="sponsor.html#donate">Donate</a><a href="sponsor.html#pledge">Pledge</a><a href="plan.html#volunteer">Volunteer</a><a href="faq.html#contact">Contact</a></div>'+
      '<div><h4>Connect</h4><a href="https://www.facebook.com/JAINAConvention" target="_blank" rel="noopener">Facebook</a><a href="https://www.instagram.com/jainaconvention" target="_blank" rel="noopener">Instagram</a><a href="https://www.youtube.com/JainaChannel" target="_blank" rel="noopener">YouTube</a><a href="index.html#updates">Get Convention Updates</a></div>'+
    '</div></div>'+
    '<div class="legal"><div class="wrap"><span>&copy; 2027 JAINA. All rights reserved.</span><span><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="code-of-conduct.html">Code of Conduct</a><a href="press.html">Press</a><a href="#" onclick="return jainaCookiePrefs()">Cookie Preferences</a></span></div></div>'+
  '</div>';

  var h=document.getElementById('site-header'); if(h) h.innerHTML=header;
  var f=document.getElementById('site-footer'); if(f) f.innerHTML=footer;

  // Accessibility: a "skip to main content" link as the first focusable element.
  var firstSection=document.querySelector('body > section, body > main');
  if(firstSection){ if(!firstSection.id) firstSection.id='maincontent'; firstSection.setAttribute('tabindex','-1');
    if(!document.querySelector('.skip-link')){ var skip=document.createElement('a'); skip.className='skip-link'; skip.href='#'+firstSection.id; skip.textContent='Skip to main content'; document.body.insertBefore(skip, document.body.firstChild); } }

  var hb=document.getElementById('hb'), mm=document.getElementById('mm');
  if(hb&&mm) hb.addEventListener('click',function(){ var o=mm.classList.toggle('open'); hb.setAttribute('aria-expanded',o); });

  // countdown (any page with #cd-days etc.)
  var d=document.getElementById('cd-days');
  if(d){
    var target=new Date('2027-07-02T09:00:00-05:00').getTime();
    function tick(){
      var diff=Math.max(0,target-Date.now());
      var days=Math.floor(diff/86400000);
      var el=document.getElementById('cd-line'); if(el) el.textContent=days.toLocaleString();
      d.textContent=days.toLocaleString();
    }
    tick(); setInterval(tick,60000);
  }

  // toast helper (used by jainaNotice for not-yet-live actions)
  function toast(msg){var t=document.createElement('div');t.className='langtoast';t.textContent=msg;document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('show');});setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove();},300);},3600);}
  window.jainaNotice=function(m){toast(m||'This opens with the live site.');return false;};

  /* ---- Cookie consent (full manager) ----
     Necessary cookies always run. Analytics (none active yet) load ONLY after the
     visitor consents. Reopen anytime via the footer "Cookie preferences" link
     (window.jainaCookiePrefs). (Google Translate feature removed 2026-07-22.) */
  var CVER=1, ccEl=null;
  function readConsent(){ var m=document.cookie.match(/(?:^|; )jaina_consent=([^;]*)/); if(!m) return null;
    try{ var o=JSON.parse(decodeURIComponent(m[1])); if(o&&o.v===CVER) return o; }catch(e){} return null; }
  var SEC=location.protocol==='https:'?';secure':'';   // mark cookies Secure on HTTPS (live site); omit on http localhost preview
  function writeConsent(fn,an){ document.cookie='jaina_consent='+encodeURIComponent(JSON.stringify({v:CVER,functional:!!fn,analytics:!!an}))+';path=/;max-age=31536000;samesite=lax'+SEC; }

  function buildConsent(){
    ccEl=document.createElement('div'); ccEl.className='cc'; ccEl.id='cc'; ccEl.setAttribute('role','dialog'); ccEl.setAttribute('aria-label','Cookie preferences');
    ccEl.innerHTML='<div class="cc-card"><div class="cc-main"><div class="cc-title">Your privacy</div>'
      +'<p class="cc-text">We use a few necessary cookies to make this site work. With your consent we may also enable anonymous analytics in future. See our <a href="privacy.html">Privacy Policy</a>.</p>'
      +'<div class="cc-cats" id="cc-cats" hidden>'
        +'<label class="cc-cat"><span><b>Strictly necessary</b><small>Required for the site to work and to remember your choices. Always on.</small></span><input type="checkbox" checked disabled aria-label="Strictly necessary, always on"></label>'
        +'<label class="cc-cat"><span><b>Analytics</b><small>Anonymous usage statistics to improve the site. None are active yet.</small></span><input type="checkbox" id="cc-an"></label>'
      +'</div></div><div class="cc-actions">'
        +'<button type="button" class="cc-btn cc-link" id="cc-prefs">Preferences</button>'
        +'<button type="button" class="cc-btn cc-ghost" id="cc-reject">Reject non-essential</button>'
        +'<button type="button" class="cc-btn cc-accept" id="cc-accept">Accept all</button>'
        +'<button type="button" class="cc-btn cc-accept" id="cc-save" hidden>Save preferences</button>'
      +'</div></div>';
    document.body.appendChild(ccEl);
    var cats=ccEl.querySelector('#cc-cats'), an=ccEl.querySelector('#cc-an');
    var prefsBtn=ccEl.querySelector('#cc-prefs'), rejectBtn=ccEl.querySelector('#cc-reject'), acceptBtn=ccEl.querySelector('#cc-accept'), saveBtn=ccEl.querySelector('#cc-save');
    function close(){ ccEl.classList.remove('open'); }
    ccEl._showPrefs=function(){ var c=readConsent(); an.checked=!!(c&&c.analytics); cats.removeAttribute('hidden'); prefsBtn.style.display='none'; saveBtn.removeAttribute('hidden'); };
    prefsBtn.addEventListener('click',ccEl._showPrefs);
    acceptBtn.addEventListener('click',function(){ writeConsent(false,true); close(); });
    rejectBtn.addEventListener('click',function(){ writeConsent(false,false); close(); });
    saveBtn.addEventListener('click',function(){ writeConsent(false,an.checked); close(); });
  }
  function openConsent(prefs){ if(!ccEl) buildConsent(); ccEl.classList.add('open'); if(prefs){ ccEl._showPrefs(); } }
  window.jainaCookiePrefs=function(){ openConsent(true); return false; };

  // On load: show the banner until a choice is made.
  (function(){ var c=readConsent(); if(!c){ buildConsent(); ccEl.classList.add('open'); } })();

  /* motion: reveal-on-scroll, staggered groups, and stat count-up (skipped for reduced motion).
     Exposed as window.jainaReveal(root) so pages that render content after load
     (sponsor tiers, speaker cards) can animate their fresh elements too. */
  window.jainaReveal=function(){};   // safe no-op default (reduced motion / no observer)
  try{
    if('IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)){
      function countUp(n){
        var suffix=n.querySelector('.u')?n.querySelector('.u').outerHTML:'';
        var target=parseInt((n.textContent||'').replace(/[^0-9]/g,''),10);
        if(!target){return;}
        var dur=1100,start=null;
        function step(ts){ if(!start){start=ts;} var p=Math.min(1,(ts-start)/dur); var e=p*p*(3-2*p); n.innerHTML=Math.floor(e*target).toLocaleString()+suffix; if(p<1){requestAnimationFrame(step);} else {n.innerHTML=target.toLocaleString()+suffix;} }
        requestAnimationFrame(step);
      }
      var rio=new IntersectionObserver(function(en){en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); if(e.target.matches('.stat')){var nn=e.target.querySelector('.n'); if(nn){countUp(nn);}} rio.unobserve(e.target);} });},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
      function rv(el,cls,delay){ if(el.classList.contains(cls)) return; el.classList.add(cls); if(delay){el.style.transitionDelay=delay+'ms';} rio.observe(el); }
      var SINGLES='.sec-head,.feature,.social,.finalcta .wrap,.chips-row,blockquote';
      var GROUPS=[['.stats','.stat','reveal'],['.tracks','.track','reveal'],['.persona','a','reveal'],['.triad','.value','reveal'],['.people','.person','reveal'],['.rows','.row','reveal'],['.polaroids','.polaroid','reveal-fade'],['.grand-top','.scard2','reveal'],['.grand-rest','.scard2','reveal'],['.labhgrid','.labh-cat','reveal'],['.patron-maha','.patron','reveal'],['.patron-row','.patron','reveal']];
      window.jainaReveal=function(root){
        root=root||document;
        var singles=(root.querySelectorAll?root:document).querySelectorAll(SINGLES);
        Array.prototype.forEach.call(singles,function(el){rv(el,'reveal',0);});
        GROUPS.forEach(function(g){
          (root.querySelectorAll?root:document).querySelectorAll(g[0]).forEach(function(c){ Array.prototype.forEach.call(c.children,function(child,i){ if(child.matches(g[1])){rv(child,g[2],Math.min(i,6)*90);} }); });
        });
      };
      window.jainaReveal(document);
    }
  }catch(e){}

  // (board-review floating button removed — board.html is internal only, not linked publicly)

  // auto-rotating carousels — any .xp on the page; rotates slowly while in view, pauses on hover/focus
  Array.prototype.forEach.call(document.querySelectorAll('.xp'),function(xp){
    var track=xp.querySelector('.xp-track'); if(!track||!track.children.length) return;
    var n=track.children.length, idx=0, timer=null;
    var interval=parseInt(xp.getAttribute('data-interval'),10)||5000;
    var dotsEl=xp.querySelector('.xp-dots'); if(!dotsEl){dotsEl=document.createElement('div');dotsEl.className='xp-dots';xp.appendChild(dotsEl);}
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    for(var d=0;d<n;d++){(function(k){var b=document.createElement('button');b.className='xp-dot'+(k===0?' on':'');b.type='button';b.setAttribute('aria-label','Show item '+(k+1));b.addEventListener('click',function(){go(k);restart();});dotsEl.appendChild(b);})(d);}
    // Prev / next arrows over the image (only when there's more than one slide).
    if(n>1){
      var win=track.parentNode;
      var prev=document.createElement('button');prev.type='button';prev.className='xp-arrow xp-prev';prev.setAttribute('aria-label','Previous');prev.innerHTML='‹';
      var next=document.createElement('button');next.type='button';next.className='xp-arrow xp-next';next.setAttribute('aria-label','Next');next.innerHTML='›';
      prev.addEventListener('click',function(){go(idx-1);restart();});
      next.addEventListener('click',function(){go(idx+1);restart();});
      win.appendChild(prev);win.appendChild(next);
    }
    function go(k){idx=(k+n)%n;track.style.transform='translateX(-'+(idx*100)+'%)';for(var j=0;j<dotsEl.children.length;j++){dotsEl.children[j].classList.toggle('on',j===idx);}}
    function start(){if(reduce||timer)return;timer=setInterval(function(){go(idx+1);},interval);}
    function stop(){if(timer){clearInterval(timer);timer=null;}}
    function restart(){stop();start();}
    xp.addEventListener('mouseenter',stop);xp.addEventListener('mouseleave',start);
    xp.addEventListener('focusin',stop);xp.addEventListener('focusout',start);
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){en.forEach(function(e){e.isIntersecting?start():stop();});},{threshold:.25}).observe(xp);}
    else{start();}
  });
})();
