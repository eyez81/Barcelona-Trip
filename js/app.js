const data = await fetch('./data/guide.json').then(r=>{if(!r.ok)throw Error('המידע לא נטען');return r.json()});
const photoCatalog = await fetch('./data/photos.json').then(r=>r.ok?r.json():{photos:{}});
const {items,cats,red,blue}=data;
const app=document.querySelector('#app');
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',bus:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M8 19v2m8-2v2M8 7h.01M16 7h.01"/>',food:'<path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-3 4-3 9 0 10h3V3zM17 13v8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',museum:'<path d="m3 10 9-7 9 7M4 10h16M6 10v10m4-10v10m4-10v10m4-10v10M3 21h18"/>',camera:'<path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="3"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1 5H9l-1-5zM4 9l4 1m12-1-4 1M8 15l-2 4m9-4 3 4"/>',coffee:'<path d="M3 8h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h2a2 2 0 1 1 0 4h-2M7 3v2m5-2v2"/>',near:'<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="5"/>',mountain:'<path d="m2 20 7-12 4 6 3-4 6 10z"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M5 7v7a4 4 0 0 0 4 4h8M19 17V8a4 4 0 0 0-4-4H9"/>'};
const svg=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.pin}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=s=>encodeURIComponent(s);
const dest=q=>`https://www.google.com/maps/search/?api=1&query=${enc(q+', Barcelona, Spain')}`;
const directions=q=>`https://www.google.com/maps/dir/?api=1&origin=${enc('Hotel Silken Ramblas, Carrer del Pintor Fortuny 13, Barcelona')}&destination=${enc(q+', Barcelona, Spain')}`;
icons.globe='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-3 3-4 6-4 9s1 6 4 9m0-18c3 3 4 6 4 9s-1 6-4 9"/>';
icons.ticket='<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4zM12 5v2m0 3v4m0 3v2"/>';
const actionIcon=label=>/מפה|מיקום/.test(label)?'pin':/ניווט|הגעה/.test(label)?'route':/כרטיס|מחיר|תעריף/.test(label)?'ticket':'globe';
const external=(label,url,cls='action')=>`<a class="${cls} action-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="action-icon">${svg(actionIcon(label))}</span><span>${esc(label)}</span></a>`;
const nav=[['home','ראשי','home'],['routes','קווים','bus'],['attractions','אטרקציות','museum'],['food','אוכל','food'],['map','מפה','pin']];
const categories=[
 {id:'red',title:'הקו האדום',sub:'תחנות ואתרי חובה',icon:'bus',color:'red'},
 {id:'blue',title:'הקו הכחול',sub:'סיור פנורמי בעיר',icon:'route',color:'blue'},
 {id:'attractions',title:'אטרקציות',sub:'מוזיאונים, אתרים וחוויות',icon:'camera',color:'green'},
 {id:'food',title:'אוכל',sub:'מסעדות ליד המלון',icon:'food',color:'gold'},
 {id:'football',title:'משחק ברצלונה',sub:'המשחק, המוזיאון והגעה',icon:'ball',color:'purple'},
 {id:'near',title:'קרוב למלון',sub:'מקומות במרחק הליכה',icon:'near',color:'sand'},
 {id:'montjuic',title:'הר היהודים',sub:'תצפיות ורכבלים',icon:'mountain',color:'green'},
 {id:'churros',title:'מתוקים וצ׳ורוס',sub:'גלידות, קינוחים וקפה',icon:'coffee',color:'gold'},
 {id:'airport',title:'Aerobús – שדה התעופה',sub:'הלוך וחזור · 24 שעות',icon:'bus',color:'blue'},
 {id:'dictionary',title:'מילון אוכל',sub:'ספרדית – עברית',icon:'food',color:'sand'}
];
const group={attractions:[9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37],food:[38,39,40,41,42,43,44,45,46,47,48],football:[7,8],montjuic:[9,10,11,12,13,14,15,16],churros:[45,46,47,48],near:[28,29,30,31,32,38,39,41,42,43,45,46,47,48]};
group.food=data.foodIds;group.churros=data.sweetIds;group.near=[...new Set([...group.near.filter(i=>i<38),...data.foodIds])];
const isFood=i=>group.food.includes(Number(i));
const isSweet=i=>group.churros.includes(Number(i));
const foodTypes=Object.fromEntries(group.food.map(i=>[i,items[i].foodType]));
const walkMinutes=x=>x.walkFromHotel?.minutes??x.walkEstimate?.max;
const walkLabel=x=>x.walkFromHotel?`כ־${x.walkFromHotel.minutes} דקות הליכה מהמלון`:x.walkEstimate?`${x.walkEstimate.min}–${x.walkEstimate.max} דקות הליכה מהמלון (הערכה)`:'';
const titleOf=i=>items[i]?.title||'';
const picture=(image,alt,cls='')=>image?`<img class="${cls}" src="${esc(image.thumbnail||image.src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`:'';
const photoCredit=image=>{const p=photoCatalog.photos?.[image?.creditKey];return p?`<a class="photo-credit" href="${esc(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">צילום: ${esc(p.photographer)} · ${esc(p.license)}</a>`:''};
function tile(c){return `<a class="tile ${c.color}" href="#/${c.id}"><span class="tile-icon">${svg(c.icon)}</span><span class="tile-copy"><strong>${esc(c.title)}</strong><small>${esc(c.sub)}</small></span></a>`}
function head(title,sub=''){return `<div class="pagehead"><h1>${esc(title)}</h1>${sub?`<p class="sub">${esc(sub)}</p>`:''}</div>`}
function itemKind(i){const n=Number(i);return isFood(i)?'food':String(i)===data.airportId?'bus':n>=17&&n<=20?'museum':n>=7&&n<=8?'ball':n>=9&&n<=16?'mountain':n>=21&&n<=27?'camera':'pin'}
function itemLabel(i){const n=Number(i);return isSweet(i)?'קפה ומתוק':isFood(i)?'מסעדה':String(i)===data.airportId?'תחבורה':n>=17&&n<=20?'מוזיאון וחוויה':n>=7&&n<=8?'כדורגל':n>=9&&n<=16?'מונז׳ואיק':'מקום לבקר'}
function card(i){const x=items[i];if(!x)return '';const image=x.image;const summary=(x.fields?.about||x.meta?.join(' · ')||'לפרטים, הגעה ומקורות').replace(/דירוג שנאסף[^.;]*/g,'').trim();return `<a class="card place-card" href="#/place/${i}"><span class="thumb ${itemKind(i)}">${picture(image,image?.illustrative?'תמונת המחשה: '+x.title:x.title)||svg(itemKind(i))}</span><span class="body"><span class="card-kicker">${itemLabel(i)}${image?.illustrative?' · תמונת המחשה':''}</span><strong>${esc(x.title)}</strong><small>${esc(walkLabel(x)?walkLabel(x)+' · ':'')}${esc(isFood(i)?(x.fields.price+' · '+summary):summary)}</small></span><span class="card-more">לפרטים</span></a>`}
function home(){return `<section class="hero"><div class="content"><span class="dates">6–10 בדצמבר 2026</span><h1>ברצלונה –<br>הטיול שלנו</h1><p>שלושה דורות, עיר אחת והמון רגעים לבחור מהם.</p></div>${photoCatalog.photos?.hero?`<a class="hero-credit" href="${esc(photoCatalog.photos.hero.sourceUrl)}" target="_blank" rel="noopener noreferrer">צילום: ${esc(photoCatalog.photos.hero.creditShort||photoCatalog.photos.hero.photographer)} · ${esc(photoCatalog.photos.hero.license)}</a>`:''}</section><div class="section-heading"><span>לגלות בקצב שלנו</span><h2>לאן יוצאים?</h2></div><div class="grid">${categories.map(tile).join('')}</div><a href="#/now" class="cta"><span class="cta-symbol">${svg('route')}</span><span><strong>מה עושים עכשיו?</strong><small>רעיון לפי זמן, מזג אוויר וכוחות</small></span><span class="cta-open">נמצא רעיון</span></a><p class="footnote">מידע שנבדק מסומן בתאריך ובמקור. פרטים אחרים נלקחו מהמדריך המקורי ויש לאמת אותם לפני ביקור.</p>`}
function routes(){return `${head('אוטובוס התיירים','Barcelona Bus Turístic · שני מסלולים, בחירה גמישה')}<div class="grid">${categories.slice(0,2).map(tile).join('')}</div><div class="info-banner">הקו האדום מתאים לירידות במספר תחנות. הקו הכחול מתאים לסיבוב פנורמי רצוף. פרטי השירות, מחירים ותחנות מחייבים בדיקה סמוך לנסיעה.</div>${card(4)}${card(5)}${card(6)}`}
function routePage(which,filter='all'){
 const stops=which==='red'?red:blue,meta=data[which+'Meta']||[];
 const picks=new Set(which==='blue'?[0,1,2,3,4,5,7,8,10,11]:[0,1,3,4,5,6,8,9,20,21]);
 const selected=stops.map((stop,index)=>[stop,index]).filter(([,i])=>filter!=='pick'||(picks.has(i)&&meta[i]?.status!=='out_of_service'));
 const routeSource=data[which+'Verification'];
 return `<div class="route-banner ${which==='blue'?'blue':''}"><span class="eyebrow" style="color:#ffdfd4">Barcelona Bus Turístic</span><h1>${which==='red'?'הקו האדום':'הקו הכחול'}</h1><p>${which==='red'?'עוצרים היכן שמתאים למשפחה.':'סיור פנורמי רגוע; אפשר לרדת אם רוצים.'}</p><div class="route-facts"><span>09:00–18:00</span><span>כשעתיים לסיבוב</span><span>כל 10–25 דקות</span><span>${stops.length-1} תחנות + חזרה</span></div></div>
 <div class="map-links">${external('כרטיסים ומחירים','https://www.barcelonabusturistic.cat/en/fares-and-prices')}${external('מפת המסלול',routeSource?.source||'https://www.barcelonabusturistic.cat/en')}${external('שינויים בשירות',routeSource?.serviceUpdates||'https://www.barcelonabusturistic.cat/en/service-information')}</div>
 <div class="section-note">סדר התחנות והמיקומים נבדקו באתר המפעיל ב־29.11.2026. תחנת Torre Glòries בקו האדום מבוטלת עם חלופה ברחוב Badajoz 160; תחנת Futbol Club Barcelona בקו הכחול אינה פועלת. בדקו שוב לפני העלייה.</div>
 <div class="chips"><a class="chip ${filter==='all'?'active':''}" href="#/${which}">כל התחנות</a><a class="chip ${filter==='pick'?'active':''}" href="#/${which}/pick">אפשרויות לירידה</a><a class="chip" href="#/map">מפה</a></div>
 <div class="timeline" style="--route:${which==='red'?'#b63c30':'#18577c'}">${selected.map(([stop,i])=>{const m=meta[i];return `<div class="stop-card" data-num="${i+1}"><a class="card place-card" href="#/stop/${which}/${i}"><span class="thumb ${which}">${picture(m?.image,stop[0])||svg('bus')}</span><span class="body"><strong><bdi>${esc(stop[0])}</bdi></strong><small>${esc(stop[1])}</small>${m?.status==='out_of_service'||m?.status==='service_change'?`<span class="pick">שינוי בשירות — ראו פרטים</span>`:''}</span><span class="card-more">לפרטים</span></a></div>`}).join('')}</div>`
}
function stop(which,index){
 const stops=which==='red'?red:blue,s=stops[index],m=data[which+'Meta']?.[index];
 if(!s)return head('התחנה לא נמצאה');
 const image=m?.image;
 const linked=s[2]?s[2].split(',').filter(id=>items[id]&&id!=='1'):[];
 const nearby=m?.nearby?.length?m.nearby.map(n=>`<div class="nearby-row">${card(n.itemId)}<span class="walk-badge">כ־${n.walk.minutes} דק׳ הליכה · ${n.walk.meters} מ׳</span></div>`).join(''):m?.nearbyPlaces?.length?m.nearbyPlaces.map(n=>`<div class="nearby-row"><div class="card nearby-place"><strong>${esc(n.label)}</strong>${external('מפה וניווט',`https://www.google.com/maps/dir/?api=1&destination=${n.coordinates[0]},${n.coordinates[1]}`)}</div><span class="walk-badge">כ־${n.walk.minutes} דק׳ הליכה · ${n.walk.meters} מ׳</span></div>`).join(''):linked.map(id=>`<div class="nearby-row">${card(id)}<span class="walk-badge uncertain">זמן הליכה לא אומת</span></div>`).join('')||'<div class="empty">אין במדריך אתר מסוים בקרבת התחנה. אפשר ליהנות מהנוף או לבדוק את סביבת התחנה במפה.</div>';
 return `${head(s[1],`${which==='red'?'קו אדום':'קו כחול'} · תחנה ${Number(index)+1} מתוך ${stops.length}`)}
 <div class="detail-visual route-art ${image?'has-photo':''}">${image?`<img src="${esc(image.src)}" alt="${esc(image.nearbyPhoto?'צילום בסביבת '+s[0]:s[0])}" loading="eager">`:`<span class="visual-ornament">${svg('bus')}</span>`}<span class="visual-caption">${esc(s[0])}</span></div>${photoCredit(image)}${image?.nearbyPhoto?'<div class="section-note">התמונה מציגה אתר או אזור בסביבת התחנה, לא את עמוד התחנה עצמו.</div>':''}
 ${m?.status==='out_of_service'||m?.status==='service_change'?`<div class="section-note alert">${esc(m.statusNote)}</div>`:''}
 <div class="facts"><div class="fact wide"><label>שם התחנה הרשמי ומיקום</label><div><bdi>${esc(m?.officialName||s[0])}</bdi> · ברצלונה</div></div><div class="fact"><label>שעות שירות</label><div>09:00–18:00; בדקו שינויי תחנות</div></div><div class="fact"><label>מחיר</label><div>כלול בכרטיס Barcelona Bus Turístic</div></div><div class="fact"><label>משך עצירה</label><div>לפי בחירתכם; זמני הליכה לאתרים מופיעים למטה</div></div><div class="fact"><label>מה יש בסביבה</label><div>${esc(s[1])}</div></div><div class="fact wide"><label>המלצה</label><div>${which==='blue'?'אפשר להישאר באוטובוס לסיור פנורמי.':'אפשר לרדת בהתאם לזמן ולכוחות.'}</div></div></div>
 <div class="action-grid">${external('ניווט לתחנה',m?.coordinates?`https://www.google.com/maps/dir/?api=1&destination=${m.coordinates[0]},${m.coordinates[1]}`:dest(s[0]))}${external('עמוד התחנה הרשמי',m?.source||'https://www.barcelonabusturistic.cat/en')}</div>
 <h2>מה בסביבה?</h2><div class="list">${nearby}</div><p class="footnote">זמני הליכה, אם מופיעים, חושבו במסלול הולכי רגל ונשמרו ב־29.11.2026. הם הערכה, לא זמן ניווט חי.</p>
 <div class="action-grid">${Number(index)>0?`<a class="action" href="#/stop/${which}/${Number(index)-1}">תחנה קודמת</a>`:''}${Number(index)<stops.length-1?`<a class="action" href="#/stop/${which}/${Number(index)+1}">תחנה הבאה</a>`:''}</div>`
}
function factsFor(x){
 const f=x.fields||{};
 const fact=(label,value,wide=false)=>value&&value!=='—'?`<div class="fact ${wide?'wide':''}"><label>${esc(label)}</label><div>${esc(value)}</div></div>`:'';
 const walk=x.walkFromHotel?`כ־${x.walkFromHotel.minutes} דקות הליכה (${x.walkFromHotel.meters} מ׳ במסלול הולכי רגל)` : x.walkEstimate?`${x.walkEstimate.min}–${x.walkEstimate.max} דקות (הערכה)`:'לא נבדק';
 return `<div class="facts">${fact('כתובת / מיקום',f.address,true)}${fact('שעות',f.hours)}${fact('מחיר',f.price)}${fact('משך ביקור',f.duration)}${fact('הליכה מהמלון',walk)}${fact('הזמנה מראש',f.booking)}${fact('הגעה',f.access,true)}${fact('על המקום והמלצה',f.about,true)}${fact('התאמה לאוכל שלכם',f.diet,true)}${fact('ביקורות ומקור ההמלצה',f.review,true)}</div>`
}
function place(id){
 const x=items[id];if(!x)return head('המקום לא נמצא');
 const q=x.mapQuery||(x.fields?.address&&x.fields.address!=='—'?x.fields.address:x.title);
 const links=x.links||[],official=links.find(([t,u])=>/אתר|רשמי|official|כרטיס/i.test(t)&&/^https:\/\//.test(u));
 const image=x.image,verified=x.verification?.checkedOn;
 return `${head(x.title,x.meta?.join(' · '))}
 <div class="detail-layout"><div><div class="detail-visual ${itemKind(id)} ${image?'has-photo':''}" role="img" aria-label="${esc(image?.illustrative?'תמונת המחשה של '+x.title:x.title)}">${image?`<img src="${esc(image.src)}" alt="${esc(image?.illustrative?'תמונת המחשה: '+x.title:x.title)}" loading="eager">`:`<span class="visual-ornament">${svg(itemKind(id))}</span>`}<span class="visual-caption">${esc(itemLabel(id))}</span></div>${photoCredit(image)}${image?.illustrative?'<div class="section-note">תמונת המחשה של האוכל; אינה צילום של העסק או המנה הנמכרת בו.</div>':image?.nearbyPhoto?'<div class="section-note">התמונה מציגה את המתחם הסמוך ולא את המקום עצמו.</div>':''}</div>
 <div>${verified?`<div class="verification-tag">פרטים נבחרים נבדקו במקור רשמי · ${esc(verified)}</div>`:`<div class="section-note">שעות ומחירים להערכה — יש לאמת לפני הביקור, במיוחד בחג.</div>`}${factsFor(x)}<div class="action-grid">${external('מפה',x.coordinates?`https://www.openstreetmap.org/?mlat=${x.coordinates[0]}&mlon=${x.coordinates[1]}#map=17/${x.coordinates[0]}/${x.coordinates[1]}`:dest(q))}${external('ניווט מהמלון',directions(q))}${official?external('אתר / כרטיסים',official[1],'action primary'):''}</div></div></div>
 ${x.christmasLights?`<div class="info-banner">אורות חג המולד: ${esc(x.christmasLights.dates)}, ${esc(x.christmasLights.hours)}</div>`:''}
 ${x.text?`<details class="details"><summary>מידע נוסף מהמדריך המקורי</summary><p><strong>המידע הישן להקשר בלבד; שעות ומחירים בו עשויים להיות לא עדכניים.</strong></p><p>${esc(x.text)}</p></details>`:''}
 ${links.length?`<h2>קישורים ומקורות</h2><div class="action-grid">${links.filter(([,u])=>/^https:\/\//.test(u)).map(([t,u])=>external(t,u)).join('')}</div>`:''}
 <p class="footnote">${verified?`מקור בדיקה: ${external('פתחו את המקור',x.verification.source,'source-inline')} · ${esc(verified)}. פרטים אחרים עדיין דורשים אימות.`:'מקור: המדריך ומחקר האוכל הקודם. פרטים משתנים לא אומתו מחדש.'}</p>`
}
function gamePage(){
 const g=data.game,x=items['7'],image=x.image;
 return `${head('המשחק שלנו','8 בדצמבר 2026 · ליגת האלופות')}
 <div class="detail-visual ball has-photo game-photo"><img src="${esc(image.src)}" alt="צילום ארכיוני של Camp Nou משנת 2014" loading="eager"><span class="visual-caption">FC Barcelona · Manchester City</span></div>${photoCredit(image)}<p class="section-note">צילום האצטדיון הוא ארכיוני משנת 2014. מצב האצטדיון עשוי להיות שונה.</p>
 <div class="game-score"><span>FC Barcelona</span><strong>מול</strong><span>Manchester City</span></div>
 <div class="facts"><div class="fact"><label>תאריך ושעה מקומית</label><div>8.12.2026 · 21:00</div></div><div class="fact"><label>אצטדיון</label><div>Spotify Camp Nou</div></div><div class="fact wide"><label>כתובת</label><div>${esc(x.fields.address)}</div></div><div class="fact"><label>יציאה מומלצת מהמלון</label><div>סביב 18:30; לבדוק עומסי יום משחק</div></div><div class="fact"><label>זמן הגעה מתוכנן</label><div>35–50 דקות לפי המדריך המקורי; אינו זמן חי</div></div></div>
 <h2>איך מגיעים?</h2><ol class="steps"><li>לכו לתחנת Liceu הסמוכה למלון.</li><li>עלו על קו L3 לכיוון Zona Universitària.</li><li>בחרו ירידה ב־Les Corts או Palau Reial לפי שער הכניסה בכרטיס. שתי התחנות מופיעות ברשימת התחנות הסמוכות של המועדון.</li><li>המשיכו ברגל לפי השילוט והוראות השער שעל הכרטיס. הקפידו לבדוק עדכון ביום המשחק.</li></ol>
 <div class="section-note">לחזרה: בדקו את שעות המטרו לאחר המשחק ואת מצב התחנות. אם אין שירות מתאים, השתמשו במונית מורשית. אל תשמרו כרטיסים אישיים באפליקציה.</div>
 <div class="action-grid">${external('ניווט לאצטדיון',directions('Spotify Camp Nou'))}${external('לוח המשחקים הרשמי',g.source)}${external('הנחיות יום המשחק',g.matchDayGuide)}${external('מפת האצטדיון','https://www.fcbarcelona.com/en/club/getting-here/spotify-camp-nou/match-day')}${external('החנות הרשמית','https://store.fcbarcelona.com/')}</div>
 <h2>מוזיאון וחנות</h2><div class="list">${card(8)}</div><p class="section-note">המוזיאון פתוח ב־8.12 עד 15:00 לפי אתר המועדון. כרטיס מוזיאון, סיור באצטדיון וכרטיס למשחק הם מוצרים שונים. שעות החנות ביום המשחק לא אומתו — בדקו באתר המועדון.</p>
 <p class="footnote">היריבה, השעה והאצטדיון נבדקו בלוח הרשמי ב־${esc(g.verifiedOn)}. זמני הנסיעה והיציאה הם הערכת תכנון.</p>`
}
function listing(which,filter='all'){if(which==='near')return nearPage();if(which==='football')return gamePage();let ids=group[which]||[];let title={attractions:'אטרקציות',food:'אוכל',football:'משחק ברצלונה',montjuic:'הר היהודים',churros:'צ׳ורוס וקפה',near:'קרוב למלון'}[which];let chips='';if(which==='attractions'){const sections=[['all','הכול'],['museums','מוזיאונים'],['gaudi','גאודי'],['mountain','מונז׳ואיק'],['old','העיר העתיקה'],['sea','הנמל והים']];const subset={museums:[17,18,19,20],gaudi:[21,22,23,24,25,26,27],mountain:group.montjuic,old:[28,29,30,31,32,33,34],sea:[35,36,37]};ids=subset[filter]||ids;chips=sections.map(([v,t])=>`<a class="chip ${filter===v?'active':''}" href="#/attractions/${v}">${t}</a>`).join('')}
if(which==='food'){const options=['all','פיצה','פסטה','המבורגר','בשרים','אוכל טרי','צ׳ורוס','גלידה','קינוחים'];if(filter!=='all')ids=ids.filter(i=>items[i].foodTags?.includes(filter));chips=options.map(v=>`<a class="chip ${filter===v?'active':''}" href="#/food/${enc(v)}">${v==='all'?'הכול':v}</a>`).join('')}
if(which==='near'){const options=[['all','הכול'],['food','אוכל'],['sights','אתרים'],['sweet','צ׳ורוס']];if(filter==='food')ids=ids.filter(i=>Number(i)>=38&&Number(i)<=44);if(filter==='sights')ids=ids.filter(i=>Number(i)<38);if(filter==='sweet')ids=ids.filter(i=>Number(i)>=45);chips=options.map(([v,t])=>`<a class="chip ${filter===v?'active':''}" href="#/near/${v}">${t}</a>`).join('')}
return `${head(title,which==='near'?'Hotel Silken Ramblas · הערכות הליכה מהמדריך הקודם':'בחרו מקום לקבלת פרטים, ניווט ומקורות')}${which==='football'?'<div class="info-banner">המשחק תוכנן ל־8.12.2026. זהות היריבה, השעה והאצטדיון מחייבים אישור בלוח הרשמי ובכרטיסים שלכם.</div>':''}${which==='food'?'<a class="cta" href="#/dictionary"><span>מילון אוכל בספרדית · מה כתוב בתפריט?</span></a><div class="section-note">32 מקומות מהמחקר הקודם. דירוגים וניקיון לא אומתו מחדש. המחירים והשעות להערכה.</div>':''}${chips?`<div class="chips">${chips}</div>`:''}<div class="list">${ids.map(card).join('')}</div>${which==='food'?'<p class="footnote">מחירים, שעות והימצאות סניפים נלקחו מהמדריך הקודם ודורשים אימות לפני הביקור.</p>':''}`}

function nearPage(){return `${head('קרוב למלון','Hotel Silken Ramblas · זמני הליכה משוערים')}<div class="select-row"><div class="field"><label for="nearTime">זמן הליכה מרבי</label><select id="nearTime"><option value="5">עד 5 דקות</option><option value="10">עד 10 דקות</option><option value="15">עד 15 דקות</option><option value="20">עד 20 דקות</option><option value="30" selected>עד 30 דקות</option></select></div><div class="field"><label for="nearType">מה מחפשים?</label><select id="nearType"><option value="all">הכול</option><option value="food">מסעדות</option><option value="sights">אטרקציות</option><option value="shopping">קניות</option><option value="sweet">צ׳ורוס וקפה</option></select></div></div><div class="section-note">זמני הליכה לפי מסלול קיים או אומדן מהמחקר. בדקו ניווט חי לפני היציאה.</div><div id="nearResults" class="list"></div>`}
function updateNear(){
 const limit=Number(document.querySelector('#nearTime')?.value);if(!limit)return;
 const type=document.querySelector('#nearType').value;
 const all=[...new Set([...group.near,11,21,36])];
 const kind=i=>isSweet(i)?'sweet':isFood(i)?'food':[11,28,36].includes(i)?'shopping':'sights';
 const sorted=all.filter(i=>walkMinutes(items[i])!=null&&walkMinutes(items[i])<=limit&&(type==='all'||kind(i)===type)).sort((a,b)=>walkMinutes(items[a])-walkMinutes(items[b]));
 document.querySelector('#nearResults').innerHTML=sorted.map(card).join('')||'<div class="empty">אין ברשימה מקום בטווח הזה. נסו טווח רחב יותר.</div>';
}

function search(){return `${head('חיפוש במדריך','אפשר לחפש בעברית או באנגלית בכל הרשומות')}<input id="searchInput" class="searchbox" type="search" placeholder="למשל: פיצה, רכבל, מדע" autocomplete="off"><div id="searchResults" class="list"></div>`}
function updateSearch(){let q=document.querySelector('#searchInput');if(!q)return;let v=q.value.trim().toLocaleLowerCase();let keys=Object.keys(items).filter(i=>!items[i].excludedFromRecommendations).filter(i=>JSON.stringify(items[i]).toLocaleLowerCase().includes(v));document.querySelector('#searchResults').innerHTML=v?keys.map(card).join('')||'<div class="empty">לא נמצאו תוצאות.</div>':'<div class="empty">הקלידו שם או מילה לחיפוש.</div>'}
function now(){return `${head('מה עושים עכשיו?','בחירה לפי הזמן, מזג האוויר והכוחות — ללא תחזית חיה')}
 <div class="select-row"><div class="field"><label for="tripDate">יום בטיול</label><select id="tripDate"><option value="2026-12-07">שני · 7.12</option><option value="2026-12-08">שלישי · 8.12, חג</option><option value="2026-12-09">רביעי · 9.12</option></select></div><div class="field"><label for="startTime">שעת יציאה</label><select id="startTime"><option>10:00</option><option>12:00</option><option>14:00</option><option>16:00</option><option>18:00</option><option>20:00</option></select></div>
 <div class="field"><label for="weather">מזג אוויר שבחרתם</label><select id="weather"><option value="clear">שמשי ונעים</option><option value="cloud">קר או מעונן</option><option value="rain">גשום</option></select></div><div class="field"><label for="time">זמן פנוי</label><select id="time"><option value="30">חצי שעה</option><option value="60">שעה</option><option value="120" selected>שעתיים</option><option value="240">שלוש שעות ומעלה</option></select></div>
 <div class="field"><label for="energy">רמת אנרגיה</label><select id="energy"><option value="low">עייפים</option><option value="calm" selected>טיול רגוע</option><option value="high">יש כוח לטייל</option></select></div></div>
 <div class="filter-options"><label><input type="checkbox" id="nearOnly"> קרוב למלון</label><label><input type="checkbox" id="inside"> מקורה</label><label><input type="checkbox" id="free"> אפשרות חינמית</label><label><input type="checkbox" id="forChild"> מתאים לילד</label><label><input type="checkbox" id="noHills"> בלי עליות</label><label><input type="checkbox" id="noStairs"> בלי מדרגות</label></div>
 <h2>רעיונות שמתאימים עכשיו</h2><div id="recommendations" class="list"></div><p class="footnote">זמן הגעה וביקור הם הערכות תכנון. שעות נבדקו רשמית רק בחלק מהמקומות; ליד כל הצעה מצוין מצב האימות.</p>`}
function updateNow(){
 const weather=document.querySelector('#weather')?.value;if(!weather)return;
 const budget=Number(document.querySelector('#time').value),energy=document.querySelector('#energy').value,date=document.querySelector('#tripDate').value,start=document.querySelector('#startTime').value;
 const near=document.querySelector('#nearOnly').checked,inside=document.querySelector('#inside').checked,free=document.querySelector('#free').checked,child=document.querySelector('#forChild').checked,noHills=document.querySelector('#noHills').checked,noStairs=document.querySelector('#noStairs').checked;
 const startMin=Number(start.slice(0,2))*60+Number(start.slice(3));
 let suggestions=Object.entries(items).filter(([id,x])=>x.planning).filter(([id,x])=>{
  const p=x.planning,arrival=startMin+p.travelFromHotelMinutes,end=arrival+p.visitMinutes;
  if(p.travelFromHotelMinutes+p.visitMinutes>budget)return false;
  if((near&&!group.near.includes(Number(id)))||(inside&&!p.indoor)||(free&&!p.freeOption)||(child&&!p.childFriendly)||(noHills&&p.hills)||(noStairs&&p.stairs))return false;
  if(weather==='rain'&&!p.indoor)return false;
  if(energy==='low'&&p.effort!=='low')return false;
  if(energy==='calm'&&p.effort==='high')return false;
  if(x.hoursByDate&&Object.hasOwn(x.hoursByDate,date)){
   const hours=x.hoursByDate[date];if(!hours)return false;
   const [open,close]=hours.map(v=>Number(v.slice(0,2))*60+Number(v.slice(3)));
   if(arrival<open||end>close)return false;
  }
  return true;
 });
 suggestions.sort(([,a],[,b])=>(a.planning.travelFromHotelMinutes+a.planning.visitMinutes)-(b.planning.travelFromHotelMinutes+b.planning.visitMinutes));
 document.querySelector('#recommendations').innerHTML=suggestions.slice(0,14).map(([id,x])=>`<div class="suggestion">${card(id)}<div class="suggestion-note">הגעה כ־${x.planning.travelFromHotelMinutes} דק׳ + ביקור כ־${x.planning.visitMinutes} דק׳ · ${x.hoursByDate?.[date]?'שעות נבדקו':'שעות לא אומתו לתאריך'}</div></div>`).join('')||'<div class="empty">אין מקום שמתאים לכל הבחירות. נסו להרחיב את הזמן או להסיר סינון.</div>';
}
function mapPage(){
 const count=Object.values(items).filter(x=>x.coordinates&&!x.excludedFromRecommendations).length;
 return `${head('מפת ברצלונה',`${count} מקומות ו־38 תחנות על המפה`)}
 <div class="map-controls"><label><input type="checkbox" data-layer="sights" checked> אטרקציות</label><label><input type="checkbox" data-layer="food" checked> אוכל</label><label><input type="checkbox" data-layer="red" checked> קו אדום</label><label><input type="checkbox" data-layer="blue" checked> קו כחול</label></div>
 <div class="map-actions"><button class="action" id="mapHotel" type="button">${svg('home')} חזרה למלון</button><button class="action" id="mapLocate" type="button">${svg('pin')} המיקום שלי</button></div>
 <div class="map-wrap"><div id="map" class="map" aria-label="מפת ברצלונה עם סמני מקומות ותחנות"></div><div id="mapStatus" class="map-status" hidden>אריחי המפה אינם זמינים כרגע. ${external('פתחו מפת ברצלונה','https://www.openstreetmap.org/#map=12/41.386/2.170')}</div></div><p id="locationStatus" class="small muted" role="status"></p>
 <p class="footnote">מקור סמני המקומות: OpenStreetMap/Nominatim, נבדק ב־29.11.2026. מקור התחנות: אתר Barcelona Bus Turístic. אריחי המפה © OpenStreetMap contributors. תחנות מושבתות מסומנות בעמודי הקווים.</p>`
}
let mapInstance;
function initMap(){
 const el=document.querySelector('#map');if(!el||!window.L)return;
 const hotel=items['1'].coordinates;
 mapInstance=L.map(el,{scrollWheelZoom:false}).setView(hotel,13);
 let failures=0;
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).on('tileerror',()=>{if(++failures>=2){const notice=document.querySelector('#mapStatus');if(notice)notice.hidden=false}}).on('tileload',()=>{const notice=document.querySelector('#mapStatus');if(notice)notice.hidden=true}).addTo(mapInstance);
 const layer={sights:L.layerGroup().addTo(mapInstance),food:L.layerGroup().addTo(mapInstance),red:L.layerGroup().addTo(mapInstance),blue:L.layerGroup().addTo(mapInstance)};
 const icon=type=>L.divIcon({className:`map-marker ${type}`,html:'<span></span>',iconSize:[26,26],iconAnchor:[13,13]});
 const popup=(title,image,summary,url,coords)=>`<div class="map-popup">${image?`<img src="${esc(image.thumbnail)}" alt="${esc(title)}">`:''}<strong>${esc(title)}</strong><p>${esc(summary)}</p><div><a href="${esc(url)}">לכרטיס המלא</a><a href="https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}" target="_blank" rel="noopener noreferrer">ניווט</a></div></div>`;
 L.marker(hotel,{icon:icon('hotel')}).addTo(mapInstance).bindPopup(popup('Hotel Silken Ramblas',items['1'].image,'המלון שלנו','#/place/1',hotel));
 for(const [id,x] of Object.entries(items)){
  if(id==='1'||!x.coordinates||x.excludedFromRecommendations)continue;
  const type=isFood(id)?'food':'sights';
  L.marker(x.coordinates,{icon:icon(type)}).addTo(layer[type]).bindPopup(popup(x.title,x.image,x.fields?.about||'',`#/place/${id}`,x.coordinates));
 }
 for(const route of ['red','blue'])for(let i=0;i<data[route].length;i++){
  const stop=data[route][i],m=data[route+'Meta'][i];if(!m?.coordinates)continue;
  L.marker(m.coordinates,{icon:icon(route)}).addTo(layer[route]).bindPopup(popup(stop[0],m.image,stop[1],`#/stop/${route}/${i}`,m.coordinates));
 }
 document.querySelectorAll('[data-layer]').forEach(input=>input.addEventListener('change',()=>{const g=layer[input.dataset.layer];if(input.checked)g.addTo(mapInstance);else mapInstance.removeLayer(g)}));
 document.querySelector('#mapHotel').addEventListener('click',()=>mapInstance.setView(hotel,15));
 document.querySelector('#mapLocate').addEventListener('click',()=>{
  const status=document.querySelector('#locationStatus');
  if(!navigator.geolocation){status.textContent='המכשיר אינו תומך במיקום נוכחי.';return}
  status.textContent='מבקש אישור למיקום מהמכשיר…';
  navigator.geolocation.getCurrentPosition(pos=>{const c=[pos.coords.latitude,pos.coords.longitude];L.circleMarker(c,{radius:9,color:'#1b6867',fillColor:'#fff',fillOpacity:1}).addTo(mapInstance).bindPopup('המיקום הנוכחי שלך').openPopup();mapInstance.setView(c,15);status.textContent='המיקום מוצג במפה.'},()=>{status.textContent='לא התקבל אישור למיקום. אפשר להמשיך להשתמש במפה.'},{enableHighAccuracy:true,timeout:10000});
 });
}
function dictionary(){return `${head('מילון אוכל','ספרדית – עברית · שימושי במסעדות')}<div class="info-banner"><strong>אפשר להראות למלצר:</strong><p dir="ltr" lang="es">No comemos cerdo, jamón, bacon, pescado ni mariscos. Comemos carne de vacuno, pollo y comida vegetariana.</p><p>אנחנו לא אוכלים חזיר, שינקן, בייקון, דגים או פירות ים. אנחנו אוכלים בקר, עוף ואוכל צמחוני.</p><p dir="ltr" lang="es">¿La salsa contiene cerdo, pescado o mariscos?</p><p>האם הרוטב מכיל חזיר, דגים או פירות ים?</p></div><div class="facts">${data.dictionary.map(([es,he])=>`<div class="fact wide"><label dir="ltr" lang="es">${esc(es)}</label><div>${esc(he)}</div></div>`).join('')}</div><div class="section-note">בולונז, קרבונרה, לזניה וצירים עלולים להכיל חזיר או דגים. אין להסתמך על שם המנה בלבד.</div>`}
function render(){if(mapInstance){mapInstance.remove();mapInstance=null}const parts=(location.hash||'#/home').slice(2).split('/').map(decodeURIComponent),page=parts[0]||'home';let html;switch(page){case 'home':html=home();break;case 'airport':html=place(data.airportId);break;case 'dictionary':html=dictionary();break;case 'routes':html=routes();break;case 'red':case 'blue':html=routePage(page,parts[1]);break;case 'stop':html=stop(parts[1],parts[2]);break;case 'place':html=place(parts[1]);break;case 'attractions':case 'food':case 'football':case 'near':case 'montjuic':case 'churros':html=listing(page,parts[1]);break;case 'search':html=search();break;case 'now':html=now();break;case 'map':html=mapPage();break;default:html=head('המסך לא נמצא')+'<a class="action" href="#/home">חזרה לבית</a>'}app.innerHTML=html;document.querySelector('#bottom').innerHTML=nav.map(([id,label,icon])=>`<a href="#/${id}" class="${(page===id||((page==='red'||page==='blue'||page==='stop')&&id==='routes')||((page==='montjuic'||page==='near'||page==='churros'||page==='football'||page==='place')&&id==='attractions'))?'active':''}"><span class="nav-icon">${svg(icon)}</span>${label}</a>`).join('');document.querySelector('#back').style.visibility=page==='home'?'hidden':'visible';if(page==='search'){document.querySelector('#searchInput').addEventListener('input',updateSearch);updateSearch()}if(page==='now'){document.querySelectorAll('#tripDate,#startTime,#weather,#time,#energy,#nearOnly,#inside,#free,#forChild,#noHills,#noStairs').forEach(e=>e.addEventListener('change',updateNow));updateNow()}if(page==='near'){document.querySelectorAll('#nearTime,#nearType').forEach(e=>e.addEventListener('change',updateNear));updateNear()}if(page==='map')setTimeout(initMap,0);window.scrollTo(0,0)}
const scrollPositions=new Map();let activeHash=location.hash||'#/home';
document.querySelector('#back').addEventListener('click',()=>{if(history.length>1)history.back();else location.hash='#/home'});
window.addEventListener('hashchange',()=>{scrollPositions.set(activeHash,window.scrollY);activeHash=location.hash||'#/home';render();requestAnimationFrame(()=>window.scrollTo(0,scrollPositions.get(activeHash)||0))});
function network(){document.querySelector('#offline').hidden=navigator.onLine}
window.addEventListener('online',network);window.addEventListener('offline',network);network();render();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
