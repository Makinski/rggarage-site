/* RG Garage Year-End Special. Sofia is UTC+02:00 on this date. */
window.RGCampaign = Object.freeze({vin:'WBSWD93528PY40139', original:49900, price:46900, start:'2026-12-12T00:00:00+02:00', end:'2026-12-31T23:59:59.999+02:00'});
(() => {
 const c=window.RGCampaign,en=document.documentElement.lang==='en';
 const script=document.querySelector('script[src$="assets/js/campaign.js"]');
 const base=new URL('../../',script.src), vehicle=new URL((en?'en/':'')+'cars/bmw-e92-m3/',base);
 const isVehicle=location.pathname.includes('/cars/bmw-e92-m3');
 const hero=isVehicle?document.querySelector('.hero'):null;
 const holder=document.querySelector('[data-m3-campaign]');
 const isHome=!!holder&&!isVehicle;
 if(isHome)holder.classList.add('rg-home-campaign');
 if(hero&&holder){hero.prepend(holder);holder.classList.add('rg-integrated');}
 const money=n=>'€'+n.toLocaleString('en-US');
 function render(){
 const now=Date.now(),active=now>=Date.parse(c.start)&&now<=Date.parse(c.end);
 if(hero)hero.classList.toggle("rg-holiday-hero",active);
 if(isHome)document.body.classList.toggle("rg-holiday-home",active);
 document.querySelectorAll('[data-m3-price]').forEach(el=>{el.textContent=money(active?c.price:c.original);if(active){const old=document.createElement('s');old.textContent=money(c.original);el.prepend(old,' ');}});
 document.querySelectorAll('[data-m3-campaign]').forEach(el=>{
 el.hidden=!active;if(!active){el.replaceChildren();return;}
 const remaining=Math.max(0,Math.ceil((Date.parse(c.end)-now)/1000));
 const days=Math.floor(remaining/86400),hours=Math.floor(remaining%86400/3600),minutes=Math.floor(remaining%3600/60),seconds=remaining%60;
 if(!el.firstElementChild)el.innerHTML=`<section class="rg-campaign"><div class="rg-photo"><img src="${new URL('cars/bmw-e92-m3/images/e92-hero-concrete-20261210.webp',base)}" alt="${en?'The RG Garage BMW M3 E92':'BMW M3 E92 на RG Garage'}"><span class="rg-photo-caption">RG GARAGE · BMW M3 E92</span></div><div class="rg-festive-art" aria-hidden="true"><span class="rg-ornament rg-ornament-one"></span><span class="rg-ornament rg-ornament-two"></span><span class="rg-star">✦</span><span class="rg-art-year">2026</span></div><div class="rg-campaign-copy"><p class="rg-season">${en?'A CHRISTMAS SPECIAL':'КОЛЕДНО ПРЕДЛОЖЕНИЕ'} <span>✦</span></p><p class="rg-kicker">RG Garage Year-End Special</p><h2>YEAR-END<br><em>SPECIAL</em></h2><p class="rg-gift-line">${en?'End the year with something extraordinary.':'Завършете годината с нещо изключително.'}</p><p class="rg-model">BMW M3 E92 — ${en?'V8. Manual. Pure M.':'V8. Ръчни скорости. Pure M.'}</p><p class="rg-campaign-price"><s>${money(c.original)}</s> <strong>${money(c.price)}</strong></p><p>${en?'Save':'Спестявате'} ${money(c.original-c.price)} · ${en?'Until':'До'} 31.12.2026, 23:59 Europe/Sofia</p><p class="rg-countdown" role="timer"></p><a href="${vehicle}" class="rg-link">${en?'Explore the M3':'Разгледайте M3'}</a> <a class="rg-link" href="tel:+359886108818">${en?'Call':'Обаждане'}</a> <a class="rg-link" href="viber://chat?number=%2B359886108818">${en?'Enquire on Viber':'Запитване във Viber'}</a></div></section>`;
 el.querySelector('.rg-countdown').textContent=`${en?'Time remaining':'Оставащо време'}: ${days}${en?'d':'д'} ${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
 });
 // Keep crawler-visible baseline metadata and structured pricing valid after expiry.
 document.querySelectorAll('script[type="application/ld+json"]').forEach(el=>{try{const data=JSON.parse(el.textContent);if(data.offers){data.offers.price=String(active?c.price:c.original);if(active)data.offers.priceValidUntil='2026-12-31';else delete data.offers.priceValidUntil;el.textContent=JSON.stringify(data);}}catch{}});
 }
 render();setInterval(render,1000);document.addEventListener('visibilitychange',render);
})();
