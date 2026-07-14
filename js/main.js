/* Cartoleria Boati — interazioni, i18n, orari dinamici */
(function(){
  "use strict";
  var intro=document.getElementById('intro');
  window.addEventListener('load',function(){ setTimeout(function(){ if(intro) intro.classList.add('gone'); },900); });
  setTimeout(function(){ if(intro) intro.classList.add('gone'); },2600);

  var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });},{threshold:.13});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  var burger=document.getElementById('burger'), navlinks=document.getElementById('navlinks');
  if(burger){ burger.addEventListener('click',function(){ navlinks.classList.toggle('show'); }); }
  document.querySelectorAll('#navlinks a').forEach(function(a){ a.addEventListener('click',function(){ navlinks.classList.remove('show'); }); });

  document.querySelectorAll('.faq-q').forEach(function(b){
    b.addEventListener('click',function(){ var it=b.parentElement,a=b.nextElementSibling,o=it.classList.contains('open'); it.classList.toggle('open'); a.style.maxHeight=o?null:a.scrollHeight+'px'; });
  });

  /* ---------- ORARI dinamici ---------- */
  // getDay 0=Dom..6=Sab · Lun–Sab 07:30–13 + 15–19:30 · Dom chiuso
  var HOURS={0:[],1:[[7.5,13],[15,19.5]],2:[[7.5,13],[15,19.5]],3:[[7.5,13],[15,19.5]],4:[[7.5,13],[15,19.5]],5:[[7.5,13],[15,19.5]],6:[[7.5,13],[15,19.5]]};
  var DAYS_IT=['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'];
  var DAYS_EN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function fmt(h){ var H=Math.floor(h),M=Math.round((h-H)*60); H=H%24; return H+':'+(M<10?'0'+M:''+M); }
  function winStr(w){ return fmt(w[0])+'–'+fmt(w[1]); }
  function romeNow(){ return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Rome'})); }
  function computeStatus(){
    var n=romeNow(), d=n.getDay(), h=n.getHours()+n.getMinutes()/60, wins=HOURS[d]||[];
    for(var i=0;i<wins.length;i++){ if(h>=wins[i][0]&&h<wins[i][1]) return {open:true,close:wins[i][1]}; }
    for(var j=0;j<wins.length;j++){ if(h<wins[j][0]) return {open:false,next:wins[j][0],today:true}; }
    for(var k=1;k<=7;k++){ var dd=(d+k)%7; if((HOURS[dd]||[]).length) return {open:false,next:HOURS[dd][0][0],nextDay:dd}; }
    return {open:false};
  }
  var LANG='it';
  function renderHours(){
    var box=document.getElementById('hours'); if(!box) return;
    var days=LANG==='en'?DAYS_EN:DAYS_IT, today=romeNow().getDay(), out='';
    [1,2,3,4,5,6,0].forEach(function(d){
      var wins=HOURS[d], txt=wins&&wins.length?wins.map(winStr).join(' · '):(LANG==='en'?'Closed':'Chiuso');
      out+='<div class="hours-line'+(d===today?' today':'')+'"><span class="d">'+days[d]+'</span><span>'+txt+'</span></div>';
    });
    box.innerHTML=out;
    var st=computeStatus(), sb=document.getElementById('statusbox'), ab=document.getElementById('ab-state'), label,cls;
    if(st.open){ cls='open'; label=(LANG==='en'?'Open now · until ':'Aperto ora · fino alle ')+fmt(st.close); }
    else if(st.next!=null){ cls='closed'; var dt=st.today?'':((LANG==='en'?days[st.nextDay]:days[st.nextDay])+' '); label=(LANG==='en'?'Closed · opens ':'Chiuso · apre ')+dt+fmt(st.next); }
    else { cls='closed'; label=(LANG==='en'?'Closed':'Chiuso'); }
    if(sb) sb.innerHTML='<span class="status '+cls+'"><span class="dot"></span>'+label+'</span>';
    if(ab) ab.textContent=(st.open?(LANG==='en'?'Open now':'Aperto ora'):(LANG==='en'?'Closed now':'Ora chiuso'));
  }

  /* ---------- i18n ---------- */
  var EN={
    'nav.storia':'The story','nav.aut':'Autentica','nav.trovi':'What you find','nav.dove':'Find us','nav.cta':'Call',
    'hero.kick':'Porta Romana, Viale Sabotino','hero.h1':'The neighbourhood stationer, <span>since 1942</span>.',
    'hero.lead':'Pens, notebooks, cards for every occasion, school supplies and gifts. It’s all here — and if it isn’t, Chiara and Giulia will find it for you.',
    'hero.note':'«a place that keeps you coming back» ✎',
    'hero.p1':'three generations','hero.p2':'110 reviews','hero.p3':'Chosen by Dolce & Gabbana',
    'hero.cta1':'Call the shop','hero.cta2':'What you find',
    'storia.h2':'Eighty years of paper and pens',
    'storia.p1':'Cartoleria Boati opens on Viale Sabotino in <b>1942</b>. The sign is still the one from the 1960s, and the shop has stayed in the family ever since.',
    'storia.p2':'Today it is run by <b>Chiara and Giulia</b>, granddaughters of founder Claudio. The shop has been refreshed, but it has kept the soul of always: a neighbourhood stationer’s where people know each other by name.',
    'storia.g1':'The shop is born','storia.g2n':'1960s','storia.g2':'The sign that’s still there','storia.g3n':'today','storia.g3':'Chiara & Giulia, third generation',
    'storia.note':'from the shop’s notebook —',
    'storia.l1':'School supplies, even the most unusual','storia.l2':'Cards for birthdays, graduations, every occasion','storia.l3':'Pens and fountain pens, even erasable ones','storia.l4':'Gifts and little treats, from 0 to 90','storia.l5':'Served with a smile, always',
    'aut.k':'the recognition','aut.h2':'One of Milan’s <span>authentic shops</span>',
    'aut.p1':'In 2022 <b>Dolce & Gabbana</b> chose Cartoleria Boati among the 12 historic shops of Milan for its «Autentica» project: a tribute to those who preserve the city’s original spirit.',
    'aut.p2':'A recognition of eighty years of work done well — and of the stubbornness of staying a real stationer’s, in a city that keeps changing.',
    'trovi.h2':'What you find at Boati','trovi.sub':'«A stationer’s, or a place of perdition for the obsessives?» — there really is everything.',
    'trovi.t1h':'Pens & fountain pens','trovi.t1p':'Aurora, Pentel, BIC and erasable ones — writing in every form.',
    'trovi.t2h':'Notebooks & stationery','trovi.t2p':'Fully stocked: notebooks, notepads, folders, everything for office and home.',
    'trovi.t3h':'Cards for every occasion','trovi.t3p':'Birthdays, graduations, greetings: a selection for every moment that matters.',
    'trovi.t4h':'School supplies','trovi.t4p':'Even the most unusual requests — at back-to-school the queue is guaranteed.',
    'trovi.t5h':'Gifts & treats','trovi.t5p':'Gift ideas from 0 to 90, gadgets, games and always-new objects.',
    'trovi.t6h':'Photocopies & services','trovi.t6p':'Photocopies and the small neighbourhood services of always.',
    'trovi.foot':'…and if you can’t find it, ask: they’ll look for it ✎',
    'gal.h2':'The shop','gal.c1':'the window of always','gal.c2':'shelves full of ideas',
    'rev.src':'On Google · 110 reviews',
    'rev.q1':'A stationer’s, or a place of «perdition» for the obsessives? There’s everything for school and for gifts and treats from 0 to 90. You’re always served with a smile. A place that keeps you coming back.',
    'rev.q2':'I recommend this stationer’s above all for the selection of cards for every occasion — birthday, graduation, etc. The staff kind and helpful.',
    'rev.q3':'Fully stocked stationer’s, with always-new objects and attention to every need. Very kind staff.',
    'rev.q4':'They’re stocked with everything, you can ask for advice and they’re very kind too. A super well-stocked stationer’s.',
    'dove.h2':'On Viale Sabotino','dove.addr':'Address','dove.phone':'Phone','dove.hours':'Opening hours','dove.call':'Call the shop','dove.dir':'Get directions',
    'faq.h2':'Good to know',
    'faq.q1':'How old is the shop?','faq.a1':'Since 1942, on Viale Sabotino. It has always stayed in the family: today it is run by Chiara and Giulia, granddaughters of founder Claudio.',
    'faq.q2':'What is Dolce & Gabbana’s «Autentica» project?','faq.a2':'In 2022 Dolce & Gabbana chose 12 historic shops of Milan for the «Autentica» initiative, a tribute to those who preserve the city’s authentic spirit. Cartoleria Boati is one of them.',
    'faq.q3':'What do you sell?','faq.a3':'Stationery, pens and fountain pens (also erasable), notebooks, school supplies, cards for every occasion, gifts and gadgets, as well as photocopies.',
    'faq.q4':'When are you open?','faq.a4':'Monday to Saturday 7:30am–1pm and 3–7:30pm. Closed on Sunday (with special openings before Christmas).',
    'faq.q5':'Do you also do cards and gifts?','faq.a5':'We have a large selection of cards for every occasion and plenty of gift ideas for all ages. Just ask for advice: that’s what we’re here for.',
    'foot.sub':'stationer’s of Porta Romana · since 1942','foot.rating':'4.5★ on Google (110 reviews)',
    'foot.demo':'Demo website by Bespoke Studio. Content and reviews from public sources (Google Maps). «Autentica» is a project by Dolce & Gabbana.',
    'ab.call':'Call','ab.map':'Map'
  };
  var IT={};
  document.querySelectorAll('[data-i18n]').forEach(function(el){ IT[el.getAttribute('data-i18n')]=el.innerHTML; });
  function apply(lang){
    LANG=lang; var dict=lang==='en'?EN:IT;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ var k=el.getAttribute('data-i18n'); if(dict[k]!=null) el.innerHTML=dict[k]; else if(lang==='it'&&IT[k]!=null) el.innerHTML=IT[k]; });
    document.documentElement.lang=lang;
    document.querySelectorAll('.lang button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-lang')===lang); });
    renderHours();
  }
  document.querySelectorAll('.lang button').forEach(function(b){ b.addEventListener('click',function(){ apply(b.getAttribute('data-lang')); }); });

  renderHours();
  setInterval(renderHours,60000);

  /* ---------- JSON-LD ---------- */
  var ld1={"@context":"https://schema.org","@type":"Store","name":"Cartoleria Boati","image":"https://rotenzark.github.io/cartoleria-boati/img/facciata.jpg","telephone":"+390258319724","url":"https://rotenzark.github.io/cartoleria-boati/","priceRange":"€€","address":{"@type":"PostalAddress","streetAddress":"Viale Sabotino 2","addressLocality":"Milano","postalCode":"20135","addressCountry":"IT"},"geo":{"@type":"GeoCoordinates","latitude":45.4508437,"longitude":9.1970339},"sameAs":["https://instagram.com/boati.cartoleria","https://www.facebook.com/CartoleriaBoati"],"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.5","reviewCount":"110"},"foundingDate":"1942","openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"07:30","closes":"13:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"15:00","closes":"19:30"}]};
  var ld2={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
    {"@type":"Question","name":"Da quando esiste la cartoleria?","acceptedAnswer":{"@type":"Answer","text":"Dal 1942, in Viale Sabotino, sempre in famiglia: oggi la portano avanti Chiara e Giulia, nipoti del fondatore Claudio."}},
    {"@type":"Question","name":"Cos'è il progetto Autentica di Dolce & Gabbana?","acceptedAnswer":{"@type":"Answer","text":"Nel 2022 Dolce & Gabbana ha scelto 12 botteghe storiche di Milano per «Autentica». La Cartoleria Boati è una di queste."}},
    {"@type":"Question","name":"Quando siete aperti?","acceptedAnswer":{"@type":"Answer","text":"Lunedì–sabato 07:30–13:00 e 15:00–19:30; domenica chiuso."}}
  ]};
  [ld1,ld2].forEach(function(o){ var s=document.createElement('script'); s.type='application/ld+json'; s.textContent=JSON.stringify(o); document.head.appendChild(s); });
})();
