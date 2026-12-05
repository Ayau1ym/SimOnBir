const $=s=>document.querySelector(s),LI={kz:0,ru:1,en:2},KEY='9d86808b-4195-41bf-9385-3b1774a340ff',ART=[65.4922,44.8194];
const rnd=(a,b)=>Math.floor(a+Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const D={
tag:['Күнделікті серуеніңді қаланы цифрландыруға қосқан үлеске айналдыр','Преврати ежедневную прогулку во вклад в развитие цифровизации города','Turn your daily walk into a contribution to city digitalization'],
login:['Кіру','Войти','Sign in'],user:['Логин','Логин','Login'],pass:['Құпиясөз','Пароль','Password'],name:['Атыңыз','Ваше имя','Your name'],pos:['Лауазымы','Должность','Position'],
demo:['Демо-аккаунттар (1 рет басу)','Демо-аккаунты (1 клик)','Demo accounts (1 click)'],dc:['Тұрғын','Житель','Resident'],dp:['ТОП-қатысушы','ТОП-участник','Top user'],da:['Әкімшілік','Админ','Admin'],
avatar:['Аватар таңдаңыз','Выберите аватар','Pick an avatar'],bad:['Қате логин немесе құпиясөз','Неверный логин или пароль','Wrong login or password'],
map:['Карта','Карта','Map'],pool:['Локациялар','Локации','Places'],feed:['Network','Network','Network'],me:['Кабинет','Кабинет','Profile'],dash:['Аналитика','Аналитика','Analytics'],
free:['Бос','Свободно','Free'],bk:['Брондалған','Забронировано','Booked'],book:['Брондау','Забронировать','Book'],mine:['Сіздің брондауыңыз','Ваша бронь','Yours'],
pooltitle:['Бүгінгі 50 локация','50 локаций дня','Today’s 50 locations'],poolhint:['Бірінші сандандырған адамға +30 SimCoins','Первооткрывателю локации +30 SimCoins','First digitiser gets +30 SimCoins'],
scan:['Объектіні сандандыру','Оцифровка объекта','Digitise an object'],preset:['Сынақ фотосы: Өнер орталығы','Тестовое фото: Өнер орталығы','Test photo: Өнер орталығы'],
upload:['Өз фотоңызды жүктеу','Загрузить своё фото','Upload your photo'],geo:['Геопозиция (2GIS)','Геопозиция (2GIS)','Location (2GIS)'],run:['3D құрастыру','Собрать 3D','Build 3D'],
s1:['Фотоны талдау','Анализ фото','Analysing the photo'],s2:['Геопозицияға байлау','Привязка к геопозиции','Geo-anchoring'],s3:['3D-меш қайта құру','Реконструкция 3D-меша','Rebuilding the 3D mesh'],s4:['Жеке картаға қосу','Добавление на личную карту','Adding to your map'],
addimp:['3D-жақсартуларды таңдаңыз','Выберите 3D-улучшения','Choose 3D improvements'],cmt:['Қала мәселесі туралы пікір (міндетті емес)','Комментарий о проблеме (необязательно)','Comment about the problem (optional)'],
apply:['Қолдану және жіберу','Применить и отправить улучшения','Apply and submit improvements'],
invite:['AI пікірі жақсартуларды жібергеннен кейін шығады. 3D-жақсартуды таңдаңыз немесе жағдайды сипаттаңыз.','AI-фидбек появится после отправки улучшений. Выберите 3D-улучшения и/или опишите ситуацию.','AI feedback appears after you submit. Pick 3D improvements and/or describe the situation.'],
ai:['AI-агенттер сараптамасы','Вердикт AI-агентов','AI agents’ verdict'],earned:['Алынды','Начислено','Earned'],pub:['Лентаға жарияланды','Опубликовано в ленте','Posted to the feed'],
streak:['Серия','Стрик','Streak'],days:['күн','дн.','days'],like:['Қолдау','Поддержать','Support'],prop:['Өз 3D-жақсартуымды ұсыну','Предложить своё 3D-улучшение','Suggest my 3D improvement'],
on2gis:['2GIS картасында ашу','Открыть на 2GIS','Open on 2GIS'],indep:['Тәуелсіздікке 35 жыл!','Тәуелсіздікке 35 жыл!','Тәуелсіздікке 35 жыл!'],
indsub:['Мақтан тұтамыз, қаланы бірге құрамыз','Гордимся и строим город вместе','Proud, and building the city together'],
heat:['Мәселелер жылу картасы','Тепловая карта проблем','Problem heatmap'],csv:['CSV экспорты','Экспорт CSV','Export CSV'],
top:['Қаланың топ-мәселелері · AI Civic Aggregator','Топ-проблемы города · AI Civic Aggregator','Top city issues · AI Civic Aggregator'],rec:['Ұсыныс','Рекомендация','Recommendation'],
sum:['Қаланың басты ауыртпалығы','Главная боль города','Top city pain'],rew:['Сыйлықтар витринасы','Витрина наград','Rewards'],exch:['Айырбастау','Обменять','Redeem'],
need:['SimCoins жеткіліксіз','Недостаточно SimCoins','Not enough SimCoins'],needs:['50 күндік серия қажет','Нужен стрик 50 дней','Needs a 50-day streak'],ok:['Сәтті!','Готово!','Done!'],
battle:['Аптаның баттлы: Сол жағалау vs Орталық','Баттл недели: Левый берег vs Центр','Battle of the week: Left bank vs Center'],rating:['Қалалық рейтинг','Городской рейтинг','City leaderboard'],
sw:['Рөлді ауыстыру','Сменить роль','Switch role'],objs:['Объектілер','Объекты','Objects'],impr:['Жақсартулар','Улучшения','Improvements'],
fv:['Full View: барлық тұрғындардың объектілері','Full View: объекты всех жителей','Full View: all residents’ objects'],mine0:['Картаңыз бос — + басып бірінші объектіні сандандырыңыз','Ваша карта пуста — нажмите + и оцифруйте первый объект','Your map is empty — tap + to digitise your first object'],
bonus:['Серия бонусы','Бонус за стрик','Streak bonus'],meet:['Урбанистермен кездесу','Встреча с урбанистами и депутатами','Meet urbanists & deputies'],
merch:['Мерч жинағы','Мерч-набор','Merch set'],tech:['Техника','Техника','Gadgets'],aud:['Аудит','Аудит','Audit'],
llm:['Ашық LLM (Pollinations)','Открытая LLM (Pollinations)','Open LLM (Pollinations)'],all:['Барлығы','Всего','Total'],view3:['Картадан көру','Показать на карте','Show on map'],
sources:['Ашық деректер: 2GIS, OpenStreetMap, Sentinel-2/KazSat (жол картасы)','Открытые данные: 2GIS, OpenStreetMap, Sentinel-2/KazSat (дорожная карта)','Open data: 2GIS, OpenStreetMap, Sentinel-2/KazSat (roadmap)']};
const t=k=>D[k][LI[S.lang]];
const IMP={zebra:{i:'🚦',n:['Жаяу жол + бағдаршам','Переход + светофор','Crossing + signal'],r:['Жоспарға көтерілген өткелдер мен қауіпсіздік аралдарын енгізу','Включить в план приподнятые переходы и островки безопасности','Add raised crossings and refuge islands to the plan'],lo:28,hi:46},
light:{i:'💡',n:['Жарықтандыру','Освещение','Lighting'],r:['Жаяу бағыттарда жарықтандыруды күшейту','Усилить освещение пешеходных маршрутов','Upgrade lighting on pedestrian routes'],lo:18,hi:35},
ramp:{i:'♿',n:['Пандус','Пандус','Ramp'],r:['Қоғамдық ғимараттарда пандус аудиті','Аудит пандусов у общественных зданий','Audit ramps at public buildings'],lo:62,hi:84},
tree:{i:'🌳',n:['Ағаштар','Деревья','Trees'],r:['Көлеңкелі аллеялар мен көгалдандыру бағдарламасы','Программа теневых аллей и озеленения','Shade-alley and greening programme'],lo:19,hi:31},
bench:{i:'🪑',n:['Орындықтар','Скамейки','Benches'],r:['Серуен бағыттарына орындықтар орнату','Установить скамейки на пешеходных маршрутах','Install benches on walking routes'],lo:14,hi:27}};
const FR={zebra:['Кіреберістегі бағдаршамды өткел жаяу жүргінші мен көлік қақтығысы қаупін шамамен {n}% төмендетеді (Vision Zero қағидаты).','Переход со светофором у входной группы снижает риск конфликта пешеход–автомобиль на ~{n}% (принцип Vision Zero).','A signalised crossing at the entrance cuts pedestrian–vehicle conflict risk by ~{n}% (Vision Zero).'],
light:['Жарықтандыру кешкі көрінуді арттырады: байқау қашықтығы шамамен +{n}%.','Освещение повышает вечернюю видимость пешеходов: дальность обнаружения ≈ +{n}%.','Lighting improves evening visibility: pedestrian detection distance ≈ +{n}%.'],
ramp:['Пандус кіруді қозғалысы шектеулі топтарға ашады: қолжетімділік аудан тұрғындарының ~{n}% дейін артады.','Пандус открывает вход маломобильным группам: доступность вырастает до ~{n}% жителей района.','A ramp opens the entrance to people with reduced mobility, lifting access to ~{n}% of nearby residents.'],
tree:['Ағаштар көлеңке беріп, жылу аралы әсерін азайтады: кіре беріс көлеңкесі +{n}%.','Деревья дают тень и снижают эффект теплового острова: затенение входной зоны +{n}%.','Trees add shade and reduce the heat-island effect: entrance shade coverage +{n}%.'],
bench:['Орындықтар қарттарға демалуға мүмкіндік береді: бағыттың жайлылығы +{n}%.','Скамейки дают точки отдыха пожилым: комфортность маршрута +{n}%.','Benches give older people rest points: route comfort +{n}%.']};
const CB={vl:['«Өткел + жарық» байламы кешкі негізгі тәуекелді жабады: жүргізуші жаяу жүргіншіні алдын ала байқайды.','Связка «переход + освещение» закрывает главный вечерний риск: водитель замечает пешехода заранее.','The crossing + lighting pair closes the main evening risk: drivers see pedestrians earlier.'],
ab:['«Пандус + орындық» байламы қарттар мен арбасы бар ата-аналарға толық қолжетімді маршрут жасайды.','Связка «пандус + скамейки» создаёт полноценный маршрут для пожилых и родителей с колясками.','Ramp + benches form a complete route for older people and parents with strollers.']};
const KW=[{re:/темн|освещ|фонар|ночь|қараңғы|жарық|dark|light|night/i,t:['Пікірде кешкі қараңғылық аталған — бұл жарықтандыру жақсартуының басымдығын көтереді.','В комментарии отмечена вечерняя темнота — это поднимает приоритет освещения.','Your comment flags evening darkness — that raises the lighting priority.']},
{re:/жар|тень|ыстық|көлеңке|heat|shade|hot/i,t:['Ыстық пен көлеңке туралы ескертпе жылу аралын азайту қажеттігін растайды.','Замечание о жаре и тени подтверждает необходимость снижать тепловой остров.','The heat/shade remark confirms the need to cut the heat-island effect.']},
{re:/коляск|пожил|пандус|мүгедек|қарт|wheel|elder|stroller/i,t:['Доступ мәселесі халықтың осал топтарына әсер етеді — бұл инклюзивтілік көрсеткішін арттырады.','Вопрос доступности затрагивает уязвимые группы — это повышает вес инклюзивности.','The accessibility remark affects vulnerable groups, increasing the inclusivity weight.']},
{re:/переход|машин|скорост|жол|көлік|cross|car|speed/i,t:['Көлік жылдамдығы мен өткелдер Vision Zero үшін басты көрсеткіш болып табылады.','Скорость транспорта и переходы — ключевые показатели Vision Zero.','Vehicle speed and crossings are key Vision Zero indicators.']}];
const INTRO=[['«{o}» объектісі бойынша талдау.','«{o}» нүктесін агенттер талдады.','«{o}» бойынша сараптамалық баға.'],['Разбор по объекту «{o}».','Агенты проанализировали «{o}».','Экспертная оценка точки «{o}».'],['Assessment of “{o}”.','Agents analysed “{o}”.','Expert review of “{o}”.']];
const V3=['Танылды: Өнер орталығы, сенімділік {n}%. 3D-меш құрылды: колоннада, баспалдақ, жарықшам.','Распознано: Өнер орталығы, уверенность {n}%. Построен 3D-меш: колоннада, ступени, маяк.','Recognised: Өнер орталығы, confidence {n}%. 3D mesh built: colonnade, steps, beacon.'];
const CV=['Өтінім «{c}» кластеріне жатқызылды: тұрғындардан осыған ұқсас {k} сигнал бар.','Обращение отнесено к кластеру «{c}»: уже {k} похожих сигналов от жителей.','Filed under cluster “{c}”: {k} similar resident signals so far.'];
const NT=['Пікір қабылданды және азаматтық мәселелер қатарына енгізілді; нақты нәтиже үшін 3D-жақсартуды қосыңыз.','Комментарий принят и учтён в картине проблем; для расчёта эффекта добавьте 3D-улучшение.','Comment accepted into the issue picture; add a 3D improvement for effect estimates.'];
const AG={a1:['👁️','Vision-3D Agent'],a2:['🚸','Vision Zero Safety Agent'],a3:['🌿','Urban Comfort & Ecology Agent'],a4:['🗂️','Civic Aggregator Agent'],llm:['🧠','LLM']};
const U={citizen11:{pw:'syr2026',role:'c',streak:4,coins:1250,n:'citizen11'},pro_kyzylorda:{pw:'vision0',role:'c',streak:52,coins:14800,n:'pro_kyzylorda'},admin_akim:{pw:'orda2026',role:'a',streak:0,coins:0,n:'admin_akim'}};
const S={lang:'ru',user:null,tab:'map',av:1,booked:{},heat:false,bump:{},demo:'citizen11'};
const TY=[['Мектеп','Школа','School'],['Емхана','Поликлиника','Clinic'],['Дүкен','Магазин','Shop'],['Аялдама','Остановка','Bus stop'],['Саябақ','Парк','Park'],['Аула','Двор','Courtyard'],['Мешіт','Мечеть','Mosque'],['Көпір','Мост','Bridge'],['Базар','Рынок','Market'],['Кітапхана','Библиотека','Library']];
const DI=[['Орталық','Центр','Center'],['Сол жағалау','Левый берег','Left bank'],['Солтүстік','Север','North'],['Оңтүстік','Юг','South'],['Жаңақорған жолы','Тракт Жанакорган','Zhanakorgan rd']];
const POOL=Array.from({length:50},(_,i)=>({id:'p'+i,n:TY[i%10].map((x,j)=>x+' · '+DI[i%5][j]),lng:65.485+(i%10)*.0042,lat:44.833+Math.floor(i/10)*.0075,by:i%7==3?'resident'+i:null}));
const AVA=['assets/avatar1.png','assets/avatar2.png','assets/avatar3.png'];
let OBJ=[];
function gen(tags,cmt,o,k,art){const ns={},iv=rnd(0,2),conf=rnd(92,98),out={};tags.forEach(x=>ns[x]=rnd(IMP[x].lo,IMP[x].hi));
for(const l of['kz','ru','en']){const i=LI[l],rows=[],it=INTRO[i][iv].replace('{o}',o[i]),kw=KW.filter(K=>K.re.test(cmt||'')).map(K=>K.t[i]);
if(art)rows.push(['a1',V3[i].replace('{n}',conf)]);
const vz=tags.filter(x=>x=='zebra'||x=='light'),uc=tags.filter(x=>x!='zebra'&&x!='light');let first=true;
if(vz.length){let s=(first?it+' ':'')+vz.map(x=>FR[x][i].replace('{n}',ns[x])).join(' ');first=false;if(vz.length==2)s+=' '+CB.vl[i];rows.push(['a2',s])}
if(uc.length){let s=(first?it+' ':'')+uc.map(x=>FR[x][i].replace('{n}',ns[x])).join(' ');first=false;if(uc.includes('ramp')&&uc.includes('bench'))s+=' '+CB.ab[i];rows.push(['a3',s])}
if(!tags.length)rows.push(['a3',it+' '+NT[i]]);
kw.forEach(x=>rows.push(['a3',x]));
const c=tags.length?IMP[tags[0]].n[i]:['Өзге','Прочее','Other'][i];rows.push(['a4',CV[i].replace('{c}',c).replace('{k}',k)]);out[l]=rows}return out}
const cnt=tag=>OBJ.filter(o=>o.tags.includes(tag)).length;
const seed=(id,n,lng,lat,owner,tags,likes,cmt)=>OBJ.push({id,n,lng,lat,owner,tags,likes,cmt,ts:Date.now()-likes*3e6,v:gen(tags,cmt,n,rnd(6,18),false)});
seed('s1',['Сырдария жағалауы','Набережная Сырдарьи','Syr Darya embankment'],65.509,44.848,'citizen11',['light','bench'],12,'вечером темно, мало скамеек');
seed('s2',['«Керуен» СО','ТЦ «Керуен»','Keruen Mall'],65.515,44.852,'citizen11',['zebra'],19,'нет перехода, машины гонят');
seed('s3',['№12 мектеп','Школа №12','School No.12'],65.504,44.844,'aqerke_k',['zebra','light'],31,'дети переходят дорогу в темноте');
seed('s4',['Орталық алаң','Центральная площадь','Central square'],65.51,44.85,'dias_urban',['tree','ramp'],24,'жара, нет тени и пандуса');
seed('s5',['№3 емхана','Поликлиника №3','Clinic No.3'],65.498,44.839,'pro_kyzylorda',['ramp','bench'],40,'пожилым тяжело, нет пандуса');
seed('s6',['Абай саябағы','Парк Абая','Abay park'],65.52,44.858,'madina_07',['tree','light'],17,'');
S.mineIds=()=>OBJ.filter(o=>o.owner==S.user.n);
let LB=[['pro_kyzylorda',14800],['aqerke_k',9100],['dias_urban',6420],['madina_07',3880],['citizen11',1250]];
let MAP=null,MK=[];
function toast(m){const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.x);toast.x=setTimeout(()=>e.style.display='none',3200)}
/* ---------- login ---------- */
function loginView(){const L=S.lang;$('#login').style.display='flex';$('#login').innerHTML=`<div class="card lw"><div style="text-align:right">${langSw()}</div><img class="m" src="assets/mascot-hero.png" alt=""><h1>SimOnBir</h1><p>${t('tag')}</p>
<div class="demos"><button class="o" onclick="demo('citizen11')">${t('dc')}</button><button class="o" onclick="demo('pro_kyzylorda')">${t('dp')}</button><button class="o" onclick="demo('admin_akim')">${t('da')}</button></div>
<div class="mut" style="font-size:12px;margin-bottom:6px">${t('demo')}</div>
<div class="f"><input id="lu" placeholder="${t('user')}" value="${S.demo?S.demo:''}"><input id="lp" type="password" placeholder="${t('pass')}" value="${S.demo?U[S.demo].pw:''}"><input id="ln" placeholder="${t('name')}" value="${S.nm||''}">${S.demo=='admin_akim'?`<input id="lq" placeholder="${t('pos')}" value="${S.ps||['Қала әкімі','Аким города','City akim'][LI[L]]}">`:''}</div>
<p style="margin-top:10px">${t('avatar')}</p><div class="avs">${AVA.map((a,i)=>`<img src="${a}" class="${S.av==i?'on':''}" onclick="S.av=${i};keep();loginView()">`).join('')}</div>
<p id="err" style="color:#b3261e;min-height:18px"></p><button style="width:100%" onclick="doLogin()">${t('login')}</button></div>`}
function keep(){S.nm=$('#ln')?.value;S.ps=$('#lq')?.value;S.demo=$('#lu')?.value}
function demo(u){S.demo=u;S.nm=S.nm||u;loginView()}
function doLogin(){const u=$('#lu').value.trim(),a=U[u];if(!a||a.pw!=$('#lp').value){$('#err').textContent=t('bad');return}
S.user={...a,name:u,disp:$('#ln').value.trim()||u,pos:$('#lq')?.value||'',av:S.av};S.tab=a.role=='a'?'map':'map';S.bump={};$('#login').style.display='none';$('#app').style.display='flex';boot()}
function langSw(){return`<span class="lang">${['kz','ru','en'].map(l=>`<button class="${S.lang==l?'on':''}" onclick="setLang('${l}')">${l.toUpperCase()}</button>`).join('')}</span>`}
function setLang(l){keep();S.lang=l;document.documentElement.lang=l=='kz'?'kk':l;if(S.user){boot(true)}else loginView()}
function logout(){S.user=null;$('#app').style.display='none';SC=null;loginView()}
/* ---------- map ---------- */
function initMap(){if(MAP||!window.mapgl)return;try{MAP=new mapgl.Map('map',{center:ART,zoom:16,pitch:55,rotation:-20,key:KEY})}catch(e){MAP=null}}
function mk(lat,lng,html,fn){const el=document.createElement('div');el.innerHTML=html;el.className='mk';if(fn)el.onclick=fn;
if(MAP){const m=new mapgl.HtmlMarker(MAP,{coordinates:[lng,lat],html:el});return{d:()=>m.destroy()}}
const m=$('#map');m.classList.add('fb');el.style.left=((lng-65.47)/.07*100)+'%';el.style.top=((44.875-lat)/.05*100)+'%';m.appendChild(el);return{d:()=>el.remove()}}
function drawMap(){MK.forEach(m=>m.d());MK=[];const adm=S.user.role=='a',list=adm?OBJ:OBJ.filter(o=>o.owner==S.user.name);
list.forEach(o=>{const a=!!o.art;if(adm&&S.heat)MK.push(mk(o.lat,o.lng,`<i class="halo" style="width:${70+o.tags.length*45}px;height:${70+o.tags.length*45}px"></i>`));
MK.push(mk(o.lat,o.lng,`<div class="bld ${a?'art':''}" title="${o.n[LI[S.lang]]}"><b>${a?'🏛️':'🏢'}</b><small>${o.n[LI[S.lang]]}</small></div>`,()=>toast(o.n[LI[S.lang]]+' · '+o.tags.map(x=>IMP[x].n[LI[S.lang]]).join(', '))));
o.tags.forEach((x,i)=>MK.push(mk(o.lat+.00022*(i%2?1:-1),o.lng+.0003*(i+1)*(i%2?1:-1),`<span class="im ${x}">${IMP[x].i}</span>`)))});
if(!adm&&!list.length)$('#hud').insertAdjacentHTML('beforeend',`<span class="chip" id="empty">${t('mine0')}</span>`)}
function fly(o){S.tab='map';render();if(MAP)MAP.setCenter([o.lng,o.lat]);}
/* ---------- shell ---------- */
function boot(keepTab){initMap();render()}
function render(){const u=S.user,adm=u.role=='a',L=LI[S.lang];
$('#hl').innerHTML=`<span class="row">${langSw()}<span class="chip">${adm?'🛡️':'🪙'} ${adm?(u.pos||''):u.coins.toLocaleString('en-US').replace(/,/g,' ')}</span>${adm?'':`<span class="chip"><span class="fire">🔥</span>${u.streak}</span>`}<img class="av" src="${AVA[u.av]}"><button class="o" onclick="logout()" style="padding:6px 10px">⇄ ${t('sw')}</button></span>`;
const tabs=adm?[['map','🗺️','map'],['pool','📍','pool'],['feed','💬','feed'],['dash','📊','dash'],['me','👤','me']]:[['map','🗺️','map'],['pool','📍','pool'],['scan','＋','scan'],['feed','💬','feed'],['me','👤','me']];
$('#nav').innerHTML=tabs.map(([k,i,l])=>k=='scan'?`<button class="plus" onclick="go('scan')">＋</button>`:`<button class="${S.tab==k?'on':''}" onclick="go('${k}')"><span>${i}</span>${t(l)}</button>`).join('');
$('#hud').innerHTML=S.tab=='map'?`<span class="chip">${adm?t('fv'):'🗺️ '+t('objs')+': '+OBJ.filter(o=>o.owner==u.name).length}</span>${adm?`<button onclick="S.heat=!S.heat;drawMap();render()">${S.heat?'🔥 ':''}${t('heat')}</button>`:''}`:'';
const v=$('#view');v.style.display=S.tab=='map'?'none':'block';
if(S.tab!='map')v.innerHTML='<div>'+({pool:poolV,scan:scanV,feed:feedV,me:meV,dash:dashV}[S.tab])()+'</div>';
drawMap()}
function go(x){S.tab=x;if(x=='scan'&&!SC)SC={st:0};render()}
/* ---------- pool ---------- */
function poolV(){const L=LI[S.lang];return`<h2>${t('pooltitle')}</h2><p class="mut">${t('poolhint')}</p><div class="grid">${POOL.map(p=>{const b=S.booked[p.id]||p.by,me=S.booked[p.id]==S.user.name;return`<div class="card"><h3>${p.n[L]}</h3><div class="row"><span class="tag ${b?'bk':'free'}">${me?t('mine'):b?t('bk'):t('free')}</span><span class="sp" style="flex:1"></span>${b?'':`<button onclick="book('${p.id}')">${t('book')}</button>`}</div></div>`}).join('')}</div>`}
function book(id){S.booked[id]=S.user.name;S.user.coins+=30;toast('+30 SimCoins');render()}
/* ---------- scan + AI ---------- */
let SC=null;
function scanV(){const L=LI[S.lang];if(!SC)SC={st:0};
if(SC.st==0)return`<h2>${t('scan')}</h2><div class="card"><div class="row" style="align-items:flex-start"><img id="pv" src="assets/art-center.png" style="width:100%;max-width:420px;border-radius:12px"><div style="flex:1;min-width:200px"><h3>${t('preset')}</h3><p class="mut">📍 ${t('geo')}: 44.8194, 65.4922</p><input type="file" accept="image/*" onchange="pvw(this)"><p class="mut" style="font-size:12px">${t('upload')}</p><button onclick="runScan()" style="width:100%">${t('run')}</button></div></div><p class="mut" style="font-size:12px">${t('sources')}</p></div>`;
if(SC.st==1)return`<h2>${t('scan')}</h2><div class="card"><div class="ag">${['a1','a2','a3','a4'].map(k=>`<div class="${SC.ag>=+k[1]?'on':''}">${AG[k][0]}<br>${AG[k][1]}</div>`).join('')}</div><ul class="prog">${['s1','s2','s3','s4'].map((s,i)=>`<li class="${SC.sub>=i?'on':''}">${SC.sub>=i?'✔':'○'} ${t(s)}</li>`).join('')}</ul><div class="bar"><i style="width:${(SC.sub+1)*25}%"></i></div></div>`;
if(SC.st==2)return`<h2>🏛️ Өнер орталығы</h2><div class="card"><h3>${t('addimp')}</h3><div class="row">${Object.keys(IMP).map(k=>`<button class="imp ${SC.imps.has(k)?'on':''}" onclick="tg('${k}')">${IMP[k].i} ${IMP[k].n[L]}</button>`).join('')}</div><p></p><textarea id="cm" rows="3" placeholder="${t('cmt')}" oninput="SC.cmt=this.value;chk()">${SC.cmt||''}</textarea><div class="vr" style="border-color:#c8d3e8;background:#f6f8fc;color:var(--mut)">ℹ️ ${t('invite')}</div><button id="ap" onclick="applyImp()" ${SC.imps.size||SC.cmt?'':'disabled'} style="width:100%">${t('apply')}</button></div>`;
if(SC.st==3)return`<h2>${t('ai')}</h2><div class="card"><div class="ag">${['a1','a2','a3','a4'].map(k=>`<div class="${SC.ag>=+k[1]?'on':''}">${AG[k][0]}<br>${AG[k][1]}</div>`).join('')}</div><div class="bar"><i style="width:${SC.ag*25}%"></i></div></div>`;
const o=SC.obj;return`<h2>${t('ai')}</h2><div class="card">${rowsH(o)}<div class="row" style="margin-top:10px"><span class="tag">${t('earned')}: +${SC.gain} SimCoins</span><span class="tag">🔥 ${t('streak')} ${S.user.streak} ${t('days')}</span>${SC.bn?`<span class="tag">${t('bonus')} +${SC.bn}</span>`:''}</div><p class="mut">✅ ${t('pub')}</p><div class="row"><button onclick="fly(SC.obj)">${t('view3')}</button><button class="o" onclick="go('feed')">${t('feed')}</button><button class="o" onclick="SC=null;go('scan')">＋</button></div></div>`}
function rowsH(o){const L=S.lang;return(o.v[L]||[]).map(([a,x])=>`<div class="vr"><b>${AG[a][0]} ${AG[a][1]}</b>${x}</div>`).join('')+(o.llm?`<div class="vr"><b>${AG.llm[0]} ${t('llm')}</b>${o.llm}</div>`:'')}
function pvw(i){const f=i.files[0];if(f)$('#pv').src=URL.createObjectURL(f)}
function tg(k){SC.imps.has(k)?SC.imps.delete(k):SC.imps.add(k);SC.cmt=$('#cm')?.value||SC.cmt;render()}
function chk(){const b=$('#ap');if(b)b.disabled=!(SC.imps.size||SC.cmt)}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function runScan(){SC={st:1,sub:0,ag:1,imps:new Set(),cmt:''};render();for(let i=0;i<4;i++){SC.sub=i;SC.ag=i+1;render();await sleep(875)}
const o={id:'u'+Date.now(),n:['Өнер орталығы','Өнер орталығы (Центр искусств)','Өнер орталығы (Arts Center)'],lng:ART[0],lat:ART[1],owner:S.user.name,tags:[],likes:0,cmt:'',art:true,ts:Date.now(),v:null,draft:true};
OBJ.push(o);SC.obj=o;SC.st=2;SC.ag=0;if(S.tab=='scan')render();else drawMap()}
async function llm(prompt){try{const c=new AbortController();setTimeout(()=>c.abort(),6500);const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(prompt)+'?model=openai',{signal:c.signal});if(!r.ok)return'';const x=(await r.text()).trim();return x.length>700?x.slice(0,700):x}catch(e){return''}}
async function applyImp(){const o=SC.obj,tags=[...SC.imps],cmt=($('#cm')?.value||SC.cmt||'').trim();SC.st=3;SC.ag=0;render();
const ln={kz:'Kazakh',ru:'Russian',en:'English'}[S.lang],pr=`You are an urbanist. In ${ln}, in 2 short sentences, assess these city improvements at the Arts Center (Öner Ortalygy) in Kyzylorda: ${tags.join(', ')||'none'}. Resident comment: ${cmt||'none'}. Mention Vision Zero if crossing or lighting is involved. Plain text, no markdown.`;
const p=llm(pr);for(let i=1;i<=4;i++){SC.ag=i;if(S.tab=='scan')render();await sleep(450)}
o.tags=tags;o.cmt=cmt;o.draft=false;o.ts=Date.now();o.v=gen(tags,cmt,o.n,cnt(tags[0]||'x')+1,true);const x=await p;if(x)o.llm=x;
const u=S.user;let gain=30+tags.length*40+(tags.includes('zebra')&&tags.includes('light')?25:0)+(tags.includes('ramp')&&tags.includes('bench')?25:0),bn=0;
if(!S.bump[u.name]){S.bump[u.name]=1;u.streak++;bn={5:100,10:250,50:1000}[u.streak]||0}
u.coins+=gain+bn;SC.gain=gain;SC.bn=bn;SC.st=4;if(S.tab=='scan')render();toast('+'+(gain+bn)+' SimCoins · 🔥 '+u.streak)}
/* ---------- feed ---------- */
function feedV(){const L=LI[S.lang];const posts=OBJ.filter(o=>!o.draft&&o.v).sort((a,b)=>b.ts-a.ts);
return`<div class="ban"><img src="assets/mascot-hero.png" alt=""><div><h2>🇰🇿 ${t('indep')}</h2><div>${t('indsub')}</div><button onclick="S.ind=(S.ind||0)+1;render()">👍 ${t('like')} · ${248+(S.ind||0)}</button></div></div>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${posts.map(o=>`<div class="card post"><div class="row" style="margin-bottom:8px"><img class="av" src="${o.owner==S.user.name?AVA[S.user.av]:AVA[(o.owner.length)%3]}"><b>${o.owner}</b><span class="tag">🔥 ${o.owner==S.user.name?S.user.streak:rnd(3,60)}</span></div>
${o.art?`<img class="ph" src="assets/art-center.png">`:`<div class="ph0">${o.tags.map(x=>IMP[x].i).join(' ')||'🏢'}</div>`}<h3 style="margin-top:8px">${o.n[L]}</h3><div class="row">${o.tags.map(x=>`<span class="tag">${IMP[x].i} ${IMP[x].n[L]}</span>`).join('')}</div>${o.cmt?`<p class="mut">“${o.cmt}”</p>`:''}${rowsH(o)}
<div class="row"><button class="o" onclick="lk('${o.id}')">👍 ${o.likes}</button><button class="o" onclick="fly(OBJ.find(z=>z.id=='${o.id}'))">📍 ${t('on2gis')}</button></div>
<details style="margin-top:8px"><summary style="cursor:pointer;color:var(--p);font-weight:700">${t('prop')}</summary><div class="row" style="margin-top:6px">${Object.keys(IMP).filter(k=>!o.tags.includes(k)).map(k=>`<button class="imp" onclick="sugg('${o.id}','${k}')">${IMP[k].i}</button>`).join('')}</div></details></div>`).join('')}</div>`}
function lk(id){OBJ.find(o=>o.id==id).likes++;render()}
function sugg(id,k){const o=OBJ.find(z=>z.id==id);o.tags.push(k);o.v=gen(o.tags,o.cmt,o.n,cnt(k),!!o.art);o.llm='';S.user.coins+=15;toast('+15 SimCoins');render()}
/* ---------- profile ---------- */
const RW=[['merch','assets/merch.png',2000],['tech','assets/tech.png',9000],['meet','assets/mascot-sheet.png',0]];
function meV(){const u=S.user,L=LI[S.lang],lb=LB.map(x=>x[0]==u.name&&u.role=='c'?[x[0],u.coins]:x).sort((a,b)=>b[1]-a[1]);
const ms=[5,10,50];return`<h2><img class="av" src="${AVA[u.av]}" style="width:44px;height:44px;vertical-align:middle"> ${u.disp}${u.pos?' · '+u.pos:''}</h2>
${u.role=='c'?`<div class="grid"><div class="card"><div class="mut">${t('streak')}</div><div style="font-size:44px;font-weight:800"><span class="fire" style="font-size:${34+Math.min(u.streak,50)*.4}px">🔥</span> ${u.streak} <span style="font-size:15px">${t('days')}</span></div><div class="row" style="margin-top:6px">${ms.map(m=>`<span class="tag" style="${u.streak>=m?'background:#fff1d6;color:#a86a00':'opacity:.6'}">🔥 ${m}</span>`).join('')}</div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,u.streak/50*100)}%"></i></div></div>
<div class="card"><div class="mut">SimCoins</div><div style="font-size:40px;font-weight:800">🪙 ${u.coins.toLocaleString('en-US').replace(/,/g,' ')}</div><div class="mut">${t('objs')}: ${OBJ.filter(o=>o.owner==u.name).length} · ${t('impr')}: ${OBJ.filter(o=>o.owner==u.name).reduce((a,o)=>a+o.tags.length,0)}</div></div>
<div class="card"><h3>${t('rating')}</h3>${lb.map((x,i)=>`<div class="row"><b>${i+1}</b><span style="flex:1">${x[0]}</span>🪙 ${x[1]}</div>`).join('')}</div>
<div class="card"><h3>⚔️ ${t('battle')}</h3><div class="row"><span>54%</span><div class="bar" style="flex:1"><i style="width:54%"></i></div><span>46%</span></div></div></div>
<h2>${t('rew')}</h2><div class="grid">${RW.map(([k,im,c])=>`<div class="card"><img src="${im}" style="width:100%;height:130px;object-fit:contain"><h3>${t(k)}</h3><div class="row"><span class="tag">${c?'🪙 '+c:'🔥 50'}</span><span style="flex:1"></span><button onclick="redeem('${k}',${c})">${t('exch')}</button></div></div>`).join('')}</div>`:`<div class="card"><p>${t('fv')} · ${t('objs')}: ${OBJ.length}</p></div>`}`}
function redeem(k,c){const u=S.user;if(k=='meet'){if(u.streak<50)return toast(t('needs'))}else if(u.coins<c)return toast(t('need'));else u.coins-=c;toast('🎉 '+t('ok'));render()}
/* ---------- admin dashboard ---------- */
function dashV(){const L=LI[S.lang],tot=OBJ.reduce((a,o)=>a+o.tags.length,0)||1,rows=Object.keys(IMP).map(k=>[k,cnt(k)]).sort((a,b)=>b[1]-a[1]),top=rows[0];
return`<h2>${t('top')}</h2><div class="card"><div class="row"><span class="tag">${t('objs')}: ${OBJ.length}</span><span class="tag">${t('impr')}: ${tot}</span><button onclick="csv()" class="o">⬇ ${t('csv')}</button></div>
<div class="ag">${['a1','a2','a3','a4'].map(k=>`<div class="on">${AG[k][0]}<br>${AG[k][1]}</div>`).join('')}</div>
<div class="vr"><b>${t('sum')}</b>${IMP[top[0]].n[L]} — ${Math.round(top[1]/tot*100)}%. ${t('rec')}: ${IMP[top[0]].r[L]}.</div>
${rows.map(([k,n])=>`<div style="margin:10px 0"><div class="row"><span style="flex:1"><b>${IMP[k].i} ${IMP[k].n[L]}</b> · ${Math.round(n/tot*100)}% (${n})</span></div><div class="bar"><i style="width:${n/tot*100}%"></i></div><div class="mut" style="font-size:12px">${t('rec')}: ${IMP[k].r[L]}</div></div>`).join('')}</div>`}
function csv(){const r=[['id','name','lat','lng','owner','tags','likes','comment']].concat(OBJ.map(o=>[o.id,o.n[1],o.lat,o.lng,o.owner,o.tags.join('|'),o.likes,(o.cmt||'').replace(/"/g,"'")]));
const b=new Blob(['\ufeff'+r.map(x=>x.map(c=>`"${c}"`).join(',')).join('\n')],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='simonbir_city_issues.csv';a.click()}
loginView();
