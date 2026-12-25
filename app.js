"use strict";
(() => {
  const cfg=window.LUMA_CONFIG||{};
  const DATA=window.LUMA_CONTENT||{ru:{categories:[],features:[],updates:[]},en:{categories:[],features:[],updates:[]}};
  const I18N={
    ru:{
      nav:["Главная","Возможности","База знаний","Обновления","Скачать"],menu:"Открыть меню",closeMenu:"Закрыть меню",navigation:"Навигация",language:"Язык",skip:"К содержимому",
      hero1:"Твоя активность.",hero2:"В центре внимания.",heroDesc:"Luma связывает приложения Windows с Discord и оставляет контроль у тебя.",downloadWin:"Скачать для Windows",readKb:"База знаний",appScreenshot:"Реальный интерфейс Luma",release:"Версия",platform:"Windows x64",
      storyTitle:"Переключайся между приложениями, не между статусами.",storyDesc:"Настрой профили однажды: Luma выберет нужную активность или оставит вручную заданную.",seeFeatures:"Все возможности",viewGuide:"Читать руководство",
      kbPreviewTitle:"Разберись с любой настройкой.",kbPreviewDesc:"Подробные инструкции о профилях, Discord, Codex, таймерах и поведении окна.",allGuides:"Открыть базу знаний",
      kbTitle:"База знаний",kbDesc:"От первого запуска до тонкой настройки. Найди объяснение каждого элемента Luma.",searchPlaceholder:"Поиск по базе знаний…",searchLabel:"Поиск по базе знаний",clear:"Очистить поиск",
      quick:"Часто ищут:",chips:["Discord","Codex","Профиль","Анимации"],popular:"Популярные инструкции",guides:"Все разделы",guideCount:n=>n+" "+pluralRu(n,"статья","статьи","статей"),minutes:n=>n+" мин",
      resultCount:n=>n+" "+pluralRu(n,"результат","результата","результатов"),noResult:"Ничего не найдено",noResultDesc:"Попробуй другое название кнопки, например Discord, Codex или Profile.",reset:"Сбросить поиск",results:"Результаты поиска",
      helpTitle:"Не получилось настроить Luma?",helpDesc:"Начни с раздела о частых неполадках. Там собраны решения для Discord, профилей и запуска.",help:"Устранение неполадок",
      backKb:"Все инструкции",contents:"В этой статье",sections:n=>n+" "+pluralRu(n,"раздел","раздела","разделов"),note:"Важно",previous:"Предыдущая статья",next:"Следующая статья",notFound:"Статья не найдена",
      featuresTitle:"Возможности Luma",featuresDesc:"Настрой собственную активность, выбирай профили и управляй тем, что видно в Discord.",screensTitle:"Интерфейс Luma",screens:["Профили приложений","Редактор профиля","Настройки","Пружинная анимация окна"],
      updatesTitle:"Что нового",updatesDesc:"Изменения в выпущенных версиях Luma.",latest:"Текущая версия",updatesEmpty:"Журнал изменений пока недоступен.",
      downloadTitle:"Скачать Luma",downloadDesc:"Локальное приложение Windows для управления активностью и Discord Rich Presence.",portable:"Портативный EXE",portableDesc:"Не требует установки. Запусти файл и настрой приложения, которые хочешь показывать.",getFile:"Скачать Luma.exe",unavailable:"Ссылка готовится",pending:"Публичная ссылка на выпуск ещё не подтверждена. После публикации здесь появится скачивание.",releasePage:"Страница релиза",
      file:"Файл",size:"Размер",check:"SHA-256",system:"Система",copy:"Копировать",copied:"Скопировано",copyError:"Не удалось скопировать. Выдели значение вручную.",setupTitle:"Первый запуск",setupSteps:["Скачай Luma.exe для Windows x64 и запусти его.","Открой Discord Desktop, если хочешь делиться активностью.","В Luma открой Settings, включи Share activity on Discord и сохрани изменения.","Выбери или создай профиль приложения. Проверь Discord preview на Overview."],
      idTitle:"Публичный Application ID Luma",idDesc:"Уже задан в новых установках. При необходимости вставь его в Global application ID или нажми Use Luma ID.",startGuide:"Подробные инструкции",requirement:"Windows 10/11, x64",
      footerDesc:"Локальный менеджер активности Windows. Независимое приложение, не связанное с Discord или OpenAI.",footerNav:"Продукт",footerDocs:"Документация",footerVersion:"Версия сайта для Luma",footerLegal:"© 2026 Luma",loading:"Документация готовится.",quickGuide:"Краткое руководство",openScreenshot:"Открыть скриншот"
    },
    en:{
      nav:["Home","Features","Knowledge base","Updates","Download"],menu:"Open menu",closeMenu:"Close menu",navigation:"Navigation",language:"Language",skip:"Skip to content",
      hero1:"Your activity.",hero2:"In focus.",heroDesc:"Luma connects Windows apps to Discord while keeping you in control.",downloadWin:"Download for Windows",readKb:"Knowledge base",appScreenshot:"Actual Luma interface",release:"Version",platform:"Windows x64",
      storyTitle:"Switch apps, not your status.",storyDesc:"Set up your profiles once. Luma picks the right activity or keeps your manual selection.",seeFeatures:"Explore features",viewGuide:"Read the guide",
      kbPreviewTitle:"Understand every setting.",kbPreviewDesc:"Detailed guides to profiles, Discord, Codex, timers and window behavior.",allGuides:"Open knowledge base",
      kbTitle:"Knowledge base",kbDesc:"From your first launch to detailed configuration. Find an explanation of every Luma control.",searchPlaceholder:"Search the knowledge base…",searchLabel:"Search knowledge base",clear:"Clear search",
      quick:"Popular searches:",chips:["Discord","Codex","Profile","Animation"],popular:"Popular guides",guides:"All categories",guideCount:n=>n+" "+(n===1?"article":"articles"),minutes:n=>n+" min",
      resultCount:n=>n+" "+(n===1?"result":"results"),noResult:"No results found",noResultDesc:"Try another control name, such as Discord, Codex or Profile.",reset:"Clear search",results:"Search results",
      helpTitle:"Having trouble with Luma?",helpDesc:"Start with troubleshooting for Discord, profiles and launch issues.",help:"Troubleshooting",
      backKb:"All guides",contents:"In this article",sections:n=>n+" "+(n===1?"section":"sections"),note:"Important",previous:"Previous article",next:"Next article",notFound:"Article not found",
      featuresTitle:"What Luma can do",featuresDesc:"Make activity your own, select profiles and control what Discord displays.",screensTitle:"Inside Luma",screens:["Application profiles","Profile editor","Settings","Spring window animation"],
      updatesTitle:"What's new",updatesDesc:"Changes across Luma releases.",latest:"Current version",updatesEmpty:"Release notes are not available yet.",
      downloadTitle:"Download Luma",downloadDesc:"A local Windows activity manager with configurable Discord Rich Presence.",portable:"Portable EXE",portableDesc:"No installation required. Run the file and set up the applications you want to show.",getFile:"Download Luma.exe",unavailable:"Download pending",pending:"The public release link has not been verified yet. The download will appear here after publication.",releasePage:"Release page",
      file:"File",size:"Size",check:"SHA-256",system:"System",copy:"Copy",copied:"Copied",copyError:"Couldn't copy. Select and copy the value manually.",setupTitle:"First launch",setupSteps:["Download Luma.exe for Windows x64 and run it.","Open Discord Desktop if you want to share activity.","In Luma, open Settings, enable Share activity on Discord and save changes.","Choose or create an application profile. Check Discord preview on Overview."],
      idTitle:"Luma public Application ID",idDesc:"Already set for new installs. Enter it in Global application ID or select Use Luma ID if you need to restore it.",startGuide:"Read the setup guides",requirement:"Windows 10/11, x64",
      footerDesc:"Local Windows activity manager. Independent from Discord and OpenAI.",footerNav:"Product",footerDocs:"Documentation",footerVersion:"Website for Luma",footerLegal:"© 2026 Luma",loading:"Documentation is being prepared.",quickGuide:"Quick start guide",openScreenshot:"Open screenshot"
    }
  };
  function pluralRu(n,a,b,c){const m=n%10,k=n%100;return m===1&&k!==11?a:m>=2&&m<=4&&(k<12||k>14)?b:c;}
  const icons={
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>', arrow:'<path d="m9 18 6-6-6-6"/>',
    external:'<path d="M13 5h6v6m0-6-9 9M19 13v6H5V5h6"/>',
    book:'<path d="M4 5h6c1.1 0 2 .9 2 2v13c0-1.1-.9-2-2-2H4zm16 0h-6c-1.1 0-2 .9-2 2v13c0-1.1.9-2 2-2h6z"/>',
    start:'<path d="M8 6v12l10-6z"/>',
    grid:'<rect x="4" y="4" width="6" height="6" rx="1.4"/><rect x="14" y="4" width="6" height="6" rx="1.4"/><rect x="4" y="14" width="6" height="6" rx="1.4"/><rect x="14" y="14" width="6" height="6" rx="1.4"/>',
    discord:'<path d="M4 6.5 8.7 5l.8 1.5a15 15 0 0 1 5 0l.8-1.5L20 6.5c1.6 3.2 2.1 6.3 1.6 10.5l-4.8 2-1.1-1.8m-7.4 0L7.2 19l-4.8-2C1.9 12.8 2.4 9.7 4 6.5M8.6 13h.1m6.7 0h.1M6 15.4c3.5 2 8.5 2 12 0"/>',
    codex:'<path d="m5 7 5 5-5 5m8 0h6"/>',
    monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="m9.5 3-.6 2.4-2 .9L4.8 5l-2.2 3.8 1.8 1.7v3L2.6 15l2.2 3.8 2.1-1.2 2 .9.6 2.5h5l.6-2.5 2-.9 2.1 1.2 2.2-3.8-1.8-1.5v-3l1.8-1.7L19.2 5l-2.1 1.3-2-.9L14.5 3z"/>',
    lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5.1 2.2c-1.3 1.1-2.1 1.5-2.1 3.1m0 3h.01"/>',
    check:'<path d="m5 12 4 4L19 6"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  const categoryIcons={start:"start",applications:"grid",discord:"discord",codex:"codex",desktop:"monitor",help:"help"};
  const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+(icons[name]||icons.book)+'</svg>';
  const $=selector=>document.querySelector(selector);
  const esc=value=>String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const routeNames=["home","features","kb","updates","download"];
  let lang=detectLanguage(),lastSearch="",focusSearch=false,toastTimer,cleanupDemo=null;
  function detectLanguage(){
    const query=new URLSearchParams(location.search).get("lang");
    if(query==="en"||query==="ru")return query;
    try{const saved=localStorage.getItem("luma-site-language");if(saved==="en"||saved==="ru")return saved;}catch{}
    return /^(ru|uk)/i.test(navigator.language)?"ru":"en";
  }
  const strings=()=>I18N[lang],data=()=>DATA[lang]||DATA.en;
  const categories=()=>data().categories||[];
  const articles=()=>categories().flatMap(category=>(category.articles||[]).map(article=>({...article,category})));
  const articleUrl=article=>"#article/"+encodeURIComponent(article.id);
  const route=()=>{let hash=location.hash.slice(1)||"home";try{hash=decodeURIComponent(hash)}catch{}return hash;};
  function go(page){
    if(route()===page){render();return;}
    location.hash=page;
  }
  function language(code){
    if(!I18N[code]||lang===code)return;lang=code;lastSearch="";
    try{localStorage.setItem("luma-site-language",lang)}catch{}
    const url=new URL(location.href);if(url.searchParams.has("lang")){url.searchParams.set("lang",lang);history.replaceState(null,"",url);}
    render(false);
  }
  const link=(href,label,cls="",extra="")=>'<a class="'+cls+'" href="'+esc(href)+'" '+extra+'>'+esc(label)+'</a>';
  const button=(href,label,name,primary=true)=>'<a class="button '+(primary?"button-primary":"button-quiet")+'" href="'+esc(href)+'">'+(name?icon(name):"")+esc(label)+'</a>';
  function header(current){
    const i=strings();document.documentElement.lang=lang;
    $("#skip-link").textContent=i.skip;
    const nav=$("#site-nav");nav.setAttribute("aria-label",i.navigation);
    const rebuild=nav.dataset.lang!==lang;
    if(rebuild){
      nav.dataset.lang=lang;
      nav.innerHTML=routeNames.map((name,n)=>'<a class="'+(name==="download"?"nav-download":"")+'" href="#'+name+'">'+esc(i.nav[n])+'</a>').join("");
    }
    for(const a of nav.querySelectorAll("a")){if(a.getAttribute("href")==="#"+current)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}
    $("#header-download").textContent=i.nav[4];$("#header-download").setAttribute("aria-current",current==="download"?"page":"false");
    $(".language-switch").setAttribute("aria-label",i.language);
    document.querySelectorAll("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===lang)));
    closeMenu();window.LUMA_MOTION?.updateNav(nav,rebuild);
  }
  function closeMenu(animate=false){const toggle=$("#menu-toggle"),nav=$("#site-nav");if(window.LUMA_MOTION)window.LUMA_MOTION.menu(nav,false,animate);else nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label",strings().menu)}
  function footer(){
    const i=strings();
    $("#site-footer").innerHTML='<div class="container"><div class="footer-inner"><div class="footer-brand"><a class="brand" href="#home"><img src="assets/mark.png" alt="" width="32" height="32"><span>Luma</span></a><p class="footer-text">'+esc(i.footerDesc)+'</p></div><div class="footer-group"><h3>'+esc(i.footerNav)+'</h3>'+["home","features","updates","download"].map(name=>link("#"+name,i.nav[routeNames.indexOf(name)])).join("")+'</div><div class="footer-group"><h3>'+esc(i.footerDocs)+'</h3>'+link("#kb",i.readKb)+link(helpUrl(),i.help)+link("guide-"+lang+"/",i.quickGuide)+'</div></div><div class="footer-bottom"><span>'+esc(i.footerLegal)+'</span><span>'+esc(i.footerVersion)+" "+esc(cfg.version||"1.0.8")+'</span></div></div>';
  }
  function helpUrl(){const help=categories().find(c=>c.id==="help");return help?.articles?.length?articleUrl(help.articles[0]):"#kb";}
  function startUrl(){const start=categories().find(c=>c.id==="start");return start?.articles?.length?articleUrl(start.articles[0]):"#kb";}
  function pageHero(title,desc){return '<section class="page-hero"><div class="container"><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div></section>';}
  function screenshot(src,caption,lazy=false){
    return '<button type="button" class="screenshot-trigger" data-screenshot="'+esc(src)+'" data-caption="'+esc(caption)+'" aria-label="'+esc(strings().openScreenshot+": "+caption)+'"><img '+(lazy?'loading="lazy" ':"")+'src="'+esc(src)+'" width="1120" height="790" alt="'+esc(caption)+'"><span class="screenshot-zoom" aria-hidden="true">'+icon("search")+'</span></button>';
  }
  function demoSection(inner=false){
    return window.LUMA_DEMO?.mount?'<section class="section"><div '+(inner?'':'class="container" ')+'id="wobble-demo"></div></section>':"";
  }
  function home(){
    const i=strings(),features=(data().features||[]).slice(0,3),pop=popularArticles().slice(0,3);
    return '<section class="home-hero"><div class="container"><div class="hero-copy"><h1>'+esc(i.hero1)+'<br>'+esc(i.hero2)+'</h1><p>'+esc(i.heroDesc)+'</p><div class="hero-actions">'+button("#download",i.downloadWin,"download")+button("#kb",i.readKb,"book",false)+'</div></div><figure class="hero-product">'+screenshot("assets/01-overview.png",i.appScreenshot)+'<figcaption class="hero-caption"><span>'+esc(i.appScreenshot)+'</span><span>'+esc(i.release+" "+(cfg.version||"1.0.8")+" / "+i.platform)+'</span></figcaption></figure></div></section>'+
      '<section class="section"><div class="container story"><div><h2>'+esc(i.storyTitle)+'</h2><p>'+esc(i.storyDesc)+'</p><div class="feature-lines">'+features.map(f=>'<div class="feature-line">'+icon(f.icon||"grid")+'<div><h3>'+esc(f.title)+'</h3><p>'+esc(f.summary)+'</p></div></div>').join("")+'</div><a class="quiet-link" href="#features">'+esc(i.seeFeatures)+icon("arrow")+'</a></div><figure class="story-image">'+screenshot("assets/02-applications.png",i.screens[0],true)+'</figure></div></section>'+demoSection()+
      '<section class="section"><div class="container kb-preview"><div><h2>'+esc(i.kbPreviewTitle)+'</h2><p>'+esc(i.kbPreviewDesc)+'</p><a class="quiet-link" href="#kb">'+esc(i.allGuides)+icon("arrow")+'</a></div><div><ul class="article-list">'+pop.map(a=>'<li>'+articleRow(a,false)+'</li>').join("")+'</ul></div></div></section>';
  }
  function popularArticles(){
    const result=[];
    for(const id of ["start","discord","applications"]){const category=categories().find(c=>c.id===id);if(category?.articles?.length)result.push({...category.articles[0],category});}
    if(result.length<3)for(const a of articles())if(!result.some(b=>b.id===a.id)&&result.length<3)result.push(a);
    return result;
  }
  function articleRow(a,summary=true,query=""){
    const i=strings(),title=query?highlight(a.title,query):esc(a.title);
    const description=query?highlight(a.excerpt||a.summary,query):esc(a.summary);
    return '<a class="article-link" href="'+articleUrl(a)+'"><div><strong>'+title+'</strong>'+(summary?'<p>'+description+'</p>':'')+'</div><small>'+esc(i.minutes(a.minutes||1))+'</small>'+icon("arrow")+'</a>';
  }
  function popularCard(a){
    return '<a class="popular-card" href="'+articleUrl(a)+'">'+icon(categoryIcons[a.category.id]||"book")+'<strong>'+esc(a.title)+'</strong><p>'+esc(a.summary)+'</p><small>'+esc(strings().minutes(a.minutes||1))+'</small></a>';
  }
  function categoryBlock(c){
    return '<section class="category"><div class="category-head"><div class="category-icon">'+icon(categoryIcons[c.id]||"book")+'</div><div><h3>'+esc(c.title)+'</h3><p>'+esc(c.description)+'</p></div></div><ul class="article-list">'+(c.articles||[]).map(a=>'<li>'+articleRow({...a,category:c})+'</li>').join("")+'</ul></section>';
  }
  function kbIndex(){
    const i=strings(),all=articles();
    return '<section class="page-hero kb-hero"><div class="container"><h1>'+esc(i.kbTitle)+'</h1><p>'+esc(i.kbDesc)+'</p><form class="search-form" role="search" id="kb-search-form" data-filled="false">'+icon("search")+'<input id="kb-search" type="search" autocomplete="off" aria-label="'+esc(i.searchLabel)+'" placeholder="'+esc(i.searchPlaceholder)+'"><kbd aria-hidden="true">/</kbd><button type="button" class="clear-search" id="clear-search" aria-label="'+esc(i.clear)+'">'+icon("x")+'</button></form><div class="quick-search"><span>'+esc(i.quick)+'</span>'+i.chips.map(q=>'<button class="chip" type="button" data-query="'+esc(q)+'">'+esc(q)+'</button>').join("")+'</div></div></section>'+
      '<section class="kb-body"><div class="container"><div id="kb-default"><div class="popular-title"><h2>'+esc(i.popular)+'</h2><span>'+esc(i.guideCount(all.length))+'</span></div><div class="popular-grid">'+popularArticles().map(popularCard).join("")+'</div><div class="kb-heading"><h2>'+esc(i.guides)+'</h2><p>'+esc(i.guideCount(all.length))+'</p></div><div class="category-grid">'+categories().map(categoryBlock).join("")+'</div>'+(!all.length?'<div class="empty-state"><p>'+esc(i.loading)+'</p></div>':'')+'</div><div id="search-results" class="search-results" hidden></div><div class="help-band"><div><h3>'+esc(i.helpTitle)+'</h3><p>'+esc(i.helpDesc)+'</p></div>'+button(helpUrl(),i.help,"help",false)+'</div></div></section>';
  }
  function words(q){return q.toLocaleLowerCase(lang).trim().split(/\s+/).filter(Boolean)}
  function gather(a){
    return [a.title,a.summary,a.category.title,...(a.sections||[]).flatMap(s=>[s.heading,...paragraphs(s.text),...(s.steps||[]),s.note||""])].filter(Boolean).join(" ").toLocaleLowerCase(lang);
  }
  function paragraphs(text){return Array.isArray(text)?text:typeof text==="string"?text.split(/\n\s*\n/):[];}
  function highlight(value,q){
    const term=words(q).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).filter(Boolean);
    if(!term.length)return esc(value);
    const regex=new RegExp("("+term.join("|")+")","gi");
    return String(value||"").split(regex).map((p,n)=>n%2?"<mark>"+esc(p)+"</mark>":esc(p)).join("");
  }
  function search(q){
    lastSearch=q;const input=$("#kb-search"),form=$("#kb-search-form"),defaultView=$("#kb-default"),results=$("#search-results");
    if(!input||!results)return;
    const wasResults=!results.hidden;form.dataset.filled=String(Boolean(q.trim()));
    const terms=words(q);
    if(!terms.length){defaultView.hidden=false;results.hidden=true;results.innerHTML="";if(wasResults)window.LUMA_MOTION?.searchSwap(defaultView);return;}
    defaultView.hidden=true;results.hidden=false;
    const ranked=articles().map(a=>{
      const hay=gather(a);if(!terms.every(t=>hay.includes(t)))return null;
      const title=a.title.toLocaleLowerCase(lang),summary=(a.summary||"").toLocaleLowerCase(lang);
      const score=terms.reduce((n,t)=>n+(title.includes(t)?6:0)+(summary.includes(t)?3:0),0);
      let excerpt=a.summary;
      if(!terms.some(t=>summary.includes(t))){
        const section=(a.sections||[]).find(s=>terms.some(t=>[s.heading,...paragraphs(s.text),...(s.steps||[]),s.note||""].join(" ").toLocaleLowerCase(lang).includes(t)));
        if(section){const text=[...paragraphs(section.text),...(section.steps||[]),section.note||""].find(p=>terms.some(t=>String(p).toLocaleLowerCase(lang).includes(t)))||section.heading;
          const ix=terms.reduce((best,t)=>{const n=String(text).toLocaleLowerCase(lang).indexOf(t);return n<0?best:Math.min(best,n)},Infinity),start=Math.max(0,(Number.isFinite(ix)?ix:0)-35);
          excerpt=section.heading+": "+(start?"…":"")+String(text).slice(start,start+200)+(String(text).length>start+200?"…":"");
        }
      }
      return {...a,score,excerpt};
    }).filter(Boolean).sort((a,b)=>b.score-a.score);
    const i=strings();results.innerHTML='<h2>'+esc(i.results)+'</h2><p class="result-count" role="status">'+esc(i.resultCount(ranked.length))+'</p>'+
      (ranked.length?'<ul class="article-list">'+ranked.map(a=>'<li>'+articleRow(a,true,q)+'</li>').join("")+'</ul>':'<div class="empty-state"><h3>'+esc(i.noResult)+'</h3><p>'+esc(i.noResultDesc)+'</p><button class="button button-quiet" type="button" data-reset-search>'+esc(i.reset)+'</button></div>');
    if(!wasResults)window.LUMA_MOTION?.searchSwap(results);
  }
  function setupSearch(){
    const input=$("#kb-search"),form=$("#kb-search-form");
    if(!input)return;
    form.addEventListener("submit",event=>{event.preventDefault();search(input.value)});
    input.addEventListener("input",()=>search(input.value));
    input.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();input.value="";search("");input.focus();}});
    if(lastSearch){input.value=lastSearch;search(lastSearch)}
    if(focusSearch){focusSearch=false;requestAnimationFrame(()=>input.focus())}
  }
  function rich(text){
    const raw=String(text??"");let out="",from=0;
    for(const match of raw.matchAll(/https:\/\/[^\s<>"')]+/g)){
      const full=match[0].replace(/[.,;!?]+$/,""),start=match.index;
      out+=esc(raw.slice(from,start))+'<a href="'+esc(full)+'" target="_blank" rel="noopener noreferrer">'+esc(full)+'</a>';
      from=start+full.length;
    }
    return out+esc(raw.slice(from));
  }
  function articlePage(id){
    const i=strings(),all=articles(),index=all.findIndex(a=>a.id===id),a=all[index];
    if(!a)return pageHero(i.notFound,i.noResultDesc)+'<div class="container section">'+button("#kb",i.backKb,"book",false)+'</div>';
    const sections=a.sections||[],sidebar='<aside class="kb-sidebar" aria-label="'+esc(i.guides)+'"><a class="quiet-link back-link" href="#kb">'+esc(i.backKb)+'</a>'+categories().map(c=>'<div class="sidebar-category"><h3>'+esc(c.title)+'</h3>'+c.articles.map(item=>'<a href="'+articleUrl(item)+'" '+(item.id===id?'aria-current="page"':'')+'>'+esc(item.title)+'</a>').join("")+'</div>').join("")+'</aside>';
    const toc=sections.length>1?'<nav class="toc" aria-label="'+esc(i.contents)+'"><h3>'+esc(i.contents)+'</h3>'+sections.map((s,n)=>'<button type="button" data-section="s-'+n+'">'+esc(s.heading)+'</button>').join("")+'</nav>':'';
    const content=sections.map((s,n)=>'<section class="guide-section" id="s-'+n+'"><h2>'+esc(s.heading)+'</h2>'+paragraphs(s.text).map(p=>'<p>'+rich(p)+'</p>').join("")+(s.steps?.length?'<ol>'+s.steps.map(p=>'<li>'+rich(p)+'</li>').join("")+'</ol>':'')+(s.note?'<aside class="note"><strong>'+esc(i.note)+'</strong>'+rich(s.note)+'</aside>':'')+'</section>').join("");
    const prev=all[index-1],next=all[index+1],related=(prev||next)?'<nav class="related-nav">'+(prev?'<a href="'+articleUrl(prev)+'"><small>'+esc(i.previous)+'</small><strong>'+esc(prev.title)+'</strong></a>':'')+(next?'<a href="'+articleUrl(next)+'"><small>'+esc(i.next)+'</small><strong>'+esc(next.title)+'</strong></a>':'')+'</nav>':'';
    return '<div class="container article-layout">'+sidebar+'<article class="article-page"><div class="breadcrumb"><a href="#kb">'+esc(i.kbTitle)+'</a>'+icon("arrow")+'<span>'+esc(a.category.title)+'</span></div><h1>'+esc(a.title)+'</h1><p class="article-lede">'+esc(a.summary)+'</p><div class="article-meta"><span>'+icon("clock")+esc(i.minutes(a.minutes||1))+'</span><span>'+icon("book")+esc(i.sections(sections.length))+'</span></div>'+toc+content+related+'</article></div>';
  }
  function featuresPage(){
    const i=strings(),feature=data().features||[],screens=["02-applications.png","06-profile-editor.png","04-settings.png","20-sheet-drag.png"];
    return pageHero(i.featuresTitle,i.featuresDesc)+'<section class="features-body"><div class="container"><div class="feature-grid">'+feature.map(f=>'<div class="feature-detail"><div class="category-icon">'+icon(f.icon||"book")+'</div><div><h3>'+esc(f.title)+'</h3><p>'+esc(f.summary)+'</p></div></div>').join("")+'</div>'+demoSection(true)+'<section class="section"><div class="section-header"><h2>'+esc(i.screensTitle)+'</h2><a class="quiet-link" href="#kb">'+esc(i.allGuides)+icon("arrow")+'</a></div><div class="screenshot-gallery">'+screens.map((src,n)=>'<figure class="gallery-item">'+screenshot("assets/"+src,i.screens[n],true)+'<figcaption>'+esc(i.screens[n])+'</figcaption></figure>').join("")+'</div></section>'+button("#download",i.downloadWin,"download")+'</div></section>';
  }
  function date(value){
    const d=new Date(value+"T12:00:00Z");if(Number.isNaN(d.getTime()))return value;
    return new Intl.DateTimeFormat(lang,{dateStyle:"long",timeZone:"UTC"}).format(d);
  }
  function updatesPage(){
    const i=strings(),updates=data().updates||[];
    return pageHero(i.updatesTitle,i.updatesDesc)+'<section class="updates-body"><div class="container timeline">'+(updates.length?updates.map((u,n)=>'<article class="release"><div class="release-meta"><strong>v'+esc(String(u.version).replace(/^v/,""))+'</strong><time datetime="'+esc(u.date)+'">'+esc(date(u.date))+'</time></div><div class="release-content"><h2>'+esc(u.title)+'</h2><p>'+esc(u.summary)+'</p><ul>'+(u.items||[]).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+(!n?'<a class="quiet-link" href="#download">'+esc(i.nav[4])+icon("arrow")+'</a>':'')+'</div></article>').join(""):'<div class="empty-state">'+esc(i.updatesEmpty)+'</div>')+'</div></section>';
  }
  function copyButton(value){return '<button type="button" data-copy="'+esc(value)+'" aria-label="'+esc(strings().copy)+'" title="'+esc(strings().copy)+'">'+esc(strings().copy)+'</button>';}
  function downloadPage(){
    const i=strings(),published=cfg.published===true&&/^https:\/\/github\.com\//.test(cfg.downloadUrl||""),size=Number(cfg.bytes||0)/1048576;
    const download=published?button(cfg.downloadUrl,i.getFile,"download"):'<button type="button" class="button button-primary" disabled>'+icon("download")+esc(i.unavailable)+'</button>';
    return pageHero(i.downloadTitle,i.downloadDesc)+'<section class="download-body"><div class="container download-grid"><section class="download-card"><div class="mark-wrap"><img src="assets/mark.png" alt="" width="64" height="64"><div><h2>Luma '+esc(cfg.version||"1.0.8")+'</h2><p>'+esc(i.portable+" / "+i.platform)+'</p></div></div><p>'+esc(i.portableDesc)+'</p>'+download+(published&&cfg.releasePage?'<a class="quiet-link" href="'+esc(cfg.releasePage)+'" target="_blank" rel="noopener noreferrer">'+esc(i.releasePage)+icon("external")+'</a>':'<p class="status">'+esc(i.pending)+'</p>')+'<dl class="file-details"><div><dt>'+esc(i.file)+'</dt><dd>'+esc(cfg.fileName||"Luma.exe")+'</dd></div><div><dt>'+esc(i.size)+'</dt><dd>'+esc(size?size.toLocaleString(lang,{maximumFractionDigits:1})+" MiB":"—")+'</dd></div><div><dt>'+esc(i.system)+'</dt><dd>'+esc(i.requirement)+'</dd></div><div><dt>'+esc(i.check)+'</dt><dd class="copy-row"><code>'+esc(cfg.sha256||"")+'</code>'+copyButton(cfg.sha256||"")+'</dd></div></dl></section><section class="setup-card"><h2>'+esc(i.setupTitle)+'</h2><ol>'+i.setupSteps.map(step=>'<li>'+esc(step)+'</li>').join("")+'</ol><div class="id-box"><h3>'+esc(i.idTitle)+'</h3><p>'+esc(i.idDesc)+'</p><div class="copy-row"><code>'+esc(cfg.appId||"1585979049178566841")+'</code>'+copyButton(cfg.appId||"1585979049178566841")+'</div></div>'+button(startUrl(),i.startGuide,"book",false)+'</section></div></section>';
  }
  function render(scroll=true){
    window.LUMA_MOTION?.beforeRender();cleanupDemo?.();cleanupDemo=null;
    const r=route(),i=strings(),isArticle=r.startsWith("article/"),current=isArticle?"kb":routeNames.includes(r)?r:"kb";
    clearTimeout(toastTimer);$("#toast").classList.remove("show");
    header(current);
    let body,title;
    if(isArticle){body=articlePage(r.slice(8));title=articles().find(a=>a.id===r.slice(8))?.title||i.notFound}
    else{
      const pages={home,features:featuresPage,kb:kbIndex,updates:updatesPage,download:downloadPage};
      body=pages[current]();title=i.nav[routeNames.indexOf(current)];
    }
    $("#main").innerHTML=body;document.title=current==="home"?(lang==="ru"?"Luma - Discord Rich Presence для Windows | Скачать и настроить":"Luma - Discord Rich Presence for Windows | Download and guides"):title+" - Luma";footer();setupSearch();
    if(scroll){$("#main").focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"});}
    const demo=$("#wobble-demo");if(demo&&window.LUMA_DEMO?.mount)cleanupDemo=window.LUMA_DEMO.mount(demo,lang);
    window.LUMA_MOTION?.enter($("#main"));
  }
  async function copy(value){
    if(!value)return;
    let ok=false;
    try{await navigator.clipboard.writeText(value);ok=true}catch{
      const field=document.createElement("textarea");field.value=value;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();
      try{ok=document.execCommand("copy")}catch{}field.remove();
    }
    toast(ok?strings().copied:strings().copyError);
  }
  function toast(message){const node=$("#toast");node.textContent=message;node.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove("show"),2200)}
  document.addEventListener("click",event=>{
    const target=event.target.closest("button,a");if(!target)return;
    if(target.id==="menu-toggle"){const nav=$("#site-nav"),open=!nav.classList.contains("open");if(!open){closeMenu(true);return;}if(window.LUMA_MOTION)window.LUMA_MOTION.menu(nav,true);else nav.classList.add("open");target.setAttribute("aria-expanded","true");target.setAttribute("aria-label",strings().closeMenu);return;}
    if(target.dataset.screenshot){window.LUMA_MOTION?.openLightbox(target,lang);return;}
    if(target.dataset.lang){language(target.dataset.lang);return;}
    if(target.dataset.query!==undefined){const field=$("#kb-search");if(field){field.value=target.dataset.query;search(field.value);field.focus()}return;}
    if(target.id==="clear-search"||target.hasAttribute("data-reset-search")){const field=$("#kb-search");if(field){field.value="";search("");field.focus()}return;}
    if(target.dataset.section){document.getElementById(target.dataset.section)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return;}
    if(target.dataset.copy!==undefined){copy(target.dataset.copy);return;}
    if(target.matches('.site-nav a,.brand,.button[href^="#"],.quiet-link[href^="#"]'))closeMenu();
  });
  document.addEventListener("keydown",event=>{
    const editable=event.target instanceof Element&&event.target.matches("input,textarea,select,[contenteditable]");
    if(event.key==="/"&&!editable&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();if(route()==="kb")$("#kb-search")?.focus();else{focusSearch=true;go("kb")}}
    if(event.key==="Escape"&&$("#site-nav").classList.contains("open")){closeMenu(true);$("#menu-toggle").focus()}
  });
  window.addEventListener("hashchange",()=>render());
  $("#skip-link").addEventListener("click",event=>{event.preventDefault();$("#main").focus();$("#main").scrollIntoView()});
  render(false);
})();
