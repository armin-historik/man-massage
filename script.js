document.querySelector('.menu')?.addEventListener('click',()=>{const n=document.querySelector('.links');n.classList.toggle('open');document.querySelector('.menu').setAttribute('aria-expanded',String(n.classList.contains('open')))});

;(()=>{
const entry=/^\/(?:index\.html|(?:en|el|es|fr|hr|hu|it|mk|pl|pt|sq|sr|tr|uk|nl|sk|cs|ar|zh|he|ru|ta|fa)\/(?:index\.html)?)?$/.test(location.pathname);
if(!entry && location.pathname!=='/datenschutz.html')return;
const id='G-MG6MJQL45Z', key='mm_analytics_choice_v1', lang=(document.documentElement.lang||'de').split('-')[0];
const labels={
ta:["விருப்பத்திற்குரிய பார்வையாளர் புள்ளிவிவரங்கள்","உங்கள் ஒப்புதலுடன் பார்வையாளர் எண்ணிக்கை, தோராயமான இருப்பிடம் மற்றும் பக்கத்தின் மொழியை அறிய Google Analytics பயன்படுத்துகிறோம். ஒப்புதல் அளிக்காமலும் முன்பதிவு செய்யலாம்.","ஏற்கவும்","நிராகரிக்கவும்","புள்ளிவிவர அமைப்புகள்","தனியுரிமைக் கொள்கை"],
fa:["آمار بازدید اختیاری","با رضایت شما از Google Analytics برای شمارش بازدیدها، موقعیت تقریبی و زبان صفحه استفاده می‌کنیم. بدون رضایت نیز می‌توانید وقت رزرو کنید.","پذیرفتن","رد کردن","تنظیمات آمار","حریم خصوصی"],
ru:['Необязательная статистика посещений','С твоего согласия мы используем Google Analytics для подсчёта посещений, определения приблизительного местоположения и языка страницы. Записаться можно и без согласия.','Принять','Отклонить','Настройки статистики','Конфиденциальность'],
he:['סטטיסטיקת ביקורים אופציונלית','בהסכמתך אנו משתמשים ב-Google Analytics למדידת מספר הביקורים, המיקום המשוער ושפת העמוד. ניתן לקבוע תור גם ללא הסכמה.','הסכמה','סירוב','הגדרות סטטיסטיקה','מדיניות פרטיות'],
zh:["可选的访客统计","经你同意后，我们使用 Google Analytics 统计访问次数、大致位置和页面语言。即使不同意，也可以预约。","同意","拒绝","统计设置","隐私政策"],
ar:["إحصاءات الزوار الاختيارية","بموافقتك نستخدم Google Analytics لقياس عدد الزيارات والموقع التقريبي ولغة الصفحة. يمكنك الحجز دون الموافقة.","موافقة","رفض","إعدادات الإحصاءات","الخصوصية"],
de:['Freiwillige Besucherstatistik','Mit deiner Zustimmung verwenden wir Google Analytics für Besucherzahlen, ungefähre Herkunft und Sprachversion. Die Buchung funktioniert auch ohne Zustimmung.','Zustimmen','Ablehnen','Analyse-Einstellungen','Datenschutz'],
en:['Optional visitor statistics','With your permission we use Google Analytics for visitor counts, approximate location and language version. Booking works without consent.','Accept','Decline','Analytics settings','Privacy'],
tr:['İsteğe bağlı ziyaretçi istatistikleri','Onayınızla ziyaretçi sayısı, yaklaşık konum ve dil sürümü için Google Analytics kullanıyoruz. Onay olmadan da rezervasyon yapabilirsiniz.','Kabul et','Reddet','Analiz ayarları','Gizlilik'],
fr:['Statistiques facultatives','Avec votre accord, Google Analytics mesure les visites, la localisation approximative et la langue. La réservation reste possible sans accord.','Accepter','Refuser','Paramètres statistiques','Confidentialité'],
it:['Statistiche facoltative','Con il tuo consenso usiamo Google Analytics per visite, posizione approssimativa e lingua. Puoi prenotare anche senza consenso.','Accetta','Rifiuta','Impostazioni statistiche','Privacy'],
es:['Estadísticas opcionales','Con tu permiso usamos Google Analytics para visitas, ubicación aproximada e idioma. Puedes reservar sin aceptar.','Aceptar','Rechazar','Ajustes de estadísticas','Privacidad'],
pt:['Estatísticas opcionais','Com a sua autorização usamos Google Analytics para visitas, localização aproximada e idioma. Pode reservar sem aceitar.','Aceitar','Recusar','Definições de estatísticas','Privacidade'],
sq:['Statistika opsionale','Me pëlqimin tuaj përdorim Google Analytics për vizitat, vendndodhjen e përafërt dhe gjuhën. Rezervimi funksionon edhe pa pëlqim.','Prano','Refuzo','Cilësimet e statistikave','Privatësia'],
hr:['Neobavezna statistika','Uz vaš pristanak koristimo Google Analytics za posjete, približnu lokaciju i jezik. Rezervacija je moguća i bez pristanka.','Prihvati','Odbij','Postavke statistike','Privatnost'],
sr:['Opciona statistika','Uz vaš pristanak koristimo Google Analytics za posete, približnu lokaciju i jezik. Rezervacija je moguća i bez pristanka.','Prihvati','Odbij','Podešavanja statistike','Privatnost'],
hu:['Opcionális statisztika','Hozzájárulásoddal a Google Analytics a látogatásokat, a hozzávetőleges helyet és a nyelvet méri. Foglalni hozzájárulás nélkül is lehet.','Elfogadom','Elutasítom','Statisztikai beállítások','Adatvédelem'],
pl:['Opcjonalne statystyki','Za zgodą używamy Google Analytics do pomiaru wizyt, przybliżonej lokalizacji i języka. Rezerwacja jest możliwa bez zgody.','Akceptuję','Odrzucam','Ustawienia statystyk','Prywatność'],
nl:['Optionele statistieken','Met toestemming gebruiken we Google Analytics voor bezoeken, geschatte locatie en taal. Boeken kan ook zonder toestemming.','Accepteren','Weigeren','Statistiekinstellingen','Privacy'],
cs:['Volitelné statistiky','Se souhlasem používáme Google Analytics pro návštěvy, přibližnou polohu a jazyk. Rezervace funguje i bez souhlasu.','Přijmout','Odmítnout','Nastavení statistik','Soukromí'],
sk:['Voliteľné štatistiky','So súhlasom používame Google Analytics na návštevy, približnú polohu a jazyk. Rezervácia funguje aj bez súhlasu.','Prijať','Odmietnuť','Nastavenia štatistík','Súkromie'],
el:['Προαιρετικά στατιστικά','Με τη συγκατάθεσή σας χρησιμοποιούμε Google Analytics για επισκέψεις, κατά προσέγγιση τοποθεσία και γλώσσα. Η κράτηση λειτουργεί και χωρίς συγκατάθεση.','Αποδοχή','Απόρριψη','Ρυθμίσεις στατιστικών','Απόρρητο'],
mk:['Изборна статистика','Со ваша согласност користиме Google Analytics за посети, приближна локација и јазик. Резервацијата е можна и без согласност.','Прифати','Одбиј','Поставки за статистика','Приватност'],
uk:['Необов’язкова статистика','За вашою згодою використовуємо Google Analytics для підрахунку відвідувань, приблизного місцезнаходження та мови. Бронювання можливе без згоди.','Прийняти','Відхилити','Налаштування статистики','Конфіденційність']
};
const notices={
  "de": "Für Besucherzahlen, ungefähre Herkunft und Sprachversion verwenden wir Google Analytics. In der Schweiz erfolgt die Messung automatisch, andernorts ohne Analyse-Cookies, sofern du nicht zustimmst. Du kannst die Messung hier jederzeit vollständig deaktivieren.",
  "en": "We use Google Analytics for visitor counts, approximate location and language version. Measurement is automatic in Switzerland; elsewhere it is cookieless unless you opt in. You can disable measurement entirely here at any time.",
  "ta": "பார்வையாளர் எண்ணிக்கை, தோராயமான இருப்பிடம் மற்றும் பக்க மொழியை அறிய Google Analytics பயன்படுத்துகிறோம். சுவிட்சர்லாந்தில் அளவீடு தானாக நடைபெறும்; மற்ற இடங்களில் உங்கள் ஒப்புதல் இல்லாமல் பகுப்பாய்வு குக்கீகள் பயன்படுத்தப்படாது. இங்கே எப்போது வேண்டுமானாலும் அளவீட்டை முழுமையாக முடக்கலாம்.",
  "fa": "برای شمارش بازدیدها، موقعیت تقریبی و زبان صفحه از Google Analytics استفاده می‌کنیم. در سوئیس اندازه‌گیری خودکار است و در سایر کشورها بدون رضایت شما از کوکی‌های تحلیلی استفاده نمی‌شود. می‌توانید در هر زمان اندازه‌گیری را در اینجا کاملاً غیرفعال کنید.",
  "ru": "Мы используем Google Analytics для подсчёта посещений, приблизительного местоположения и языка страницы. В Швейцарии измерение выполняется автоматически, в других странах — без аналитических cookie, если вы не согласились на их использование. Здесь можно в любой момент полностью отключить измерение.",
  "he": "אנו משתמשים ב-Google Analytics למדידת מספר הביקורים, המיקום המשוער ושפת העמוד. בשווייץ המדידה אוטומטית; במקומות אחרים לא נעשה שימוש בעוגיות ניתוח ללא הסכמתך. אפשר להשבית את המדידה לחלוטין כאן בכל עת.",
  "zh": "我们使用 Google Analytics 统计访问量、大致位置和页面语言。在瑞士自动统计；其他地区未经同意不使用分析 Cookie。你可以随时在此完全关闭统计。",
  "ar": "نستخدم Google Analytics لقياس عدد الزيارات والموقع التقريبي ولغة الصفحة. القياس تلقائي في سويسرا، وفي الأماكن الأخرى لا نستخدم ملفات تعريف ارتباط التحليلات دون موافقتك. يمكنك إيقاف القياس تماماً هنا في أي وقت.",
  "tr": "Ziyaretçi sayısı, yaklaşık konum ve dil sürümü için Google Analytics kullanıyoruz. İsviçre’de ölçüm otomatiktir; diğer yerlerde onayınız olmadan analiz çerezleri kullanılmaz. Ölçümü buradan istediğiniz zaman tamamen kapatabilirsiniz.",
  "fr": "Nous utilisons Google Analytics pour mesurer les visites, la localisation approximative et la langue. La mesure est automatique en Suisse ; ailleurs, aucun cookie d’analyse n’est utilisé sans ton accord. Tu peux désactiver entièrement la mesure ici à tout moment.",
  "it": "Usiamo Google Analytics per contare le visite, la posizione approssimativa e la lingua. In Svizzera la misurazione è automatica; altrove non usiamo cookie analitici senza il tuo consenso. Puoi disattivare completamente la misurazione qui in qualsiasi momento.",
  "es": "Usamos Google Analytics para contar visitas, ubicación aproximada e idioma. En Suiza la medición es automática; en otros lugares no usamos cookies de análisis sin tu consentimiento. Puedes desactivar por completo la medición aquí en cualquier momento.",
  "pt": "Usamos Google Analytics para contar visitas, localização aproximada e idioma. Na Suíça, a medição é automática; noutros locais não usamos cookies de análise sem o teu consentimento. Podes desativar totalmente a medição aqui a qualquer momento.",
  "sq": "Përdorim Google Analytics për numrin e vizitave, vendndodhjen e përafërt dhe gjuhën. Në Zvicër matja është automatike; gjetkë nuk përdorim cookie analitike pa pëlqimin tënd. Matjen mund ta çaktivizosh plotësisht këtu në çdo kohë.",
  "hr": "Google Analytics koristimo za broj posjeta, približnu lokaciju i jezik. U Švicarskoj je mjerenje automatsko; drugdje ne koristimo analitičke kolačiće bez vašeg pristanka. Mjerenje možete ovdje potpuno isključiti u bilo kojem trenutku.",
  "sr": "Google Analytics koristimo za broj poseta, približnu lokaciju i jezik. U Švajcarskoj je merenje automatsko; drugde ne koristimo analitičke kolačiće bez vašeg pristanka. Merenje možete ovde potpuno isključiti u bilo kom trenutku.",
  "hu": "A Google Analytics segítségével mérjük a látogatások számát, a hozzávetőleges helyet és az oldal nyelvét. Svájcban a mérés automatikus; máshol hozzájárulás nélkül nem használunk analitikai sütiket. A mérést itt bármikor teljesen kikapcsolhatod.",
  "pl": "Korzystamy z Google Analytics, aby mierzyć liczbę wizyt, przybliżoną lokalizację i język. W Szwajcarii pomiar odbywa się automatycznie; gdzie indziej nie używamy analitycznych plików cookie bez Twojej zgody. Możesz tutaj w każdej chwili całkowicie wyłączyć pomiar.",
  "nl": "We gebruiken Google Analytics voor bezoekersaantallen, geschatte locatie en taal. In Zwitserland is de meting automatisch; elders gebruiken we geen analytische cookies zonder jouw toestemming. Je kunt de meting hier op elk moment volledig uitschakelen.",
  "cs": "Google Analytics používáme pro počet návštěv, přibližnou polohu a jazyk. Ve Švýcarsku je měření automatické; jinde bez souhlasu nepoužíváme analytické cookies. Měření zde můžeš kdykoli zcela vypnout.",
  "sk": "Google Analytics používame na meranie počtu návštev, približnej polohy a jazyka. Vo Švajčiarsku je meranie automatické; inde bez súhlasu nepoužívame analytické cookies. Meranie môžeš tu kedykoľvek úplne vypnúť.",
  "el": "Χρησιμοποιούμε το Google Analytics για τον αριθμό επισκέψεων, την κατά προσέγγιση τοποθεσία και τη γλώσσα. Στην Ελβετία η μέτρηση είναι αυτόματη· αλλού δεν χρησιμοποιούμε cookies ανάλυσης χωρίς συγκατάθεση. Μπορείς να απενεργοποιήσεις πλήρως τη μέτρηση εδώ ανά πάσα στιγμή.",
  "mk": "Користиме Google Analytics за број на посети, приближна локација и јазик. Во Швајцарија мерењето е автоматско; на друго место не користиме аналитички колачиња без согласност. Мерењето можеш целосно да го исклучиш тука во секое време.",
  "uk": "Ми використовуємо Google Analytics для підрахунку відвідувань, приблизного місцезнаходження та мови. У Швейцарії вимірювання автоматичне; в інших країнах без згоди не використовуємо аналітичні файли cookie. Тут можна будь-коли повністю вимкнути вимірювання."
};
const t=[...(labels[lang]||labels.en)];t[1]=notices[lang]||notices.en;let choice;try{choice=localStorage.getItem(key)}catch(e){return}
let started=false;
const privacySignal=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
function gtag(){window.dataLayer.push(arguments)}
function start(){
 if(!entry||started||choice==='no'||privacySignal)return;
 started=true;window['ga-disable-'+id]=false;window.dataLayer=window.dataLayer||[];
 const blockedAds={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
 gtag('consent','default',{...blockedAds,analytics_storage:'denied'});
 gtag('consent','default',{...blockedAds,analytics_storage:'granted',region:['CH']});
 if(choice==='yes')gtag('consent','update',{...blockedAds,analytics_storage:'granted'});
 gtag('set','url_passthrough',false);
 gtag('set','ads_data_redaction',true);
 gtag('js',new Date());
 const safe='https://man-massage.ch/'+(lang==='de'?'':lang+'/');
 gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safe,page_referrer:'',page_title:'MAN-MASSAGE',cookie_expires:86400,cookie_update:false});
 gtag('event','page_view',{page_location:safe,page_referrer:'',page_title:'MAN-MASSAGE'});
 const s=document.createElement('script');s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
}
const panel=document.createElement('section');panel.setAttribute('aria-label',t[0]);panel.style.cssText='padding:16px;margin:12px auto;max-width:900px;border:1px solid #aaa;border-radius:8px;background:#fff;color:#222;font:16px/1.5 system-ui';const heading=document.createElement('strong');heading.textContent=t[0];const p=document.createElement('p');p.textContent=t[1];panel.append(heading,p);
function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:9px 14px;margin:4px;border:1px solid #555;border-radius:5px;background:#fff;color:#222;cursor:pointer;font:inherit';b.addEventListener('click',fn);return b}
function save(v){try{localStorage.setItem(key,v)}catch(e){return}choice=v;panel.hidden=true;if(v==='yes'){if(started&&!privacySignal)gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});else start();}else{window['ga-disable-'+id]=true;for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const d of ['', ';domain=man-massage.ch',';domain=.man-massage.ch'])document.cookie=n+'=;Max-Age=0;path=/'+d}}if(started)location.reload()}}
panel.append(button(t[2],()=>save('yes')),button(t[3],()=>save('no')));const privacy=document.createElement('a');privacy.href='/datenschutz.html';privacy.textContent=t[5];privacy.style.margin='8px';panel.append(privacy);const settings=button(t[4],()=>{panel.hidden=!panel.hidden;if(!panel.hidden)panel.scrollIntoView({block:'nearest'})});const footer=document.querySelector('footer')||document.body;footer.append(settings);footer.before(panel);panel.hidden=choice==='yes'||choice==='no';if(choice!=='no')start();
})();
