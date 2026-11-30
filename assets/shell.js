(function(){
  'use strict';
  var scriptUrl=document.currentScript.src;
  var root=scriptUrl.replace(/assets\/shell\.js.*$/,'');
  var A='modules/module1/';
  var B='modules/module2/';
  var SITE=[
    {t:'Module 1 · Systèmes informatiques',p:A+'index.html',seqs:[
      {t:'Séquence 1 · Information, donnée, traitement',p:A+'seq1_tp/index.html',items:[
        ['Codage et unités de l’information',A+'seq1_tp/conv_unité-mesure.html'],
        ['TP de la séquence',A+'seq1_tp/tp_module1_systeme_info_version_classe.html']]},
      {t:'Séquence 2 · Schéma fonctionnel et connectique',p:A+'seq2_tp/index.html',items:[
        ['Nommer les périphériques',A+'seq2_tp/Names_challenge_peripheriques_podium.html',1],
        ['Schéma fonctionnel',A+'seq2_tp/challenge_peripheriques_podium.html',1],
        ['Câbles et ports',A+'seq2_tp/challenge_cables_ports_podium.html',1],
        ['Simulateur de câblage',A+'seq2_tp/simulateur_cablage_pc.html',1]]},
      {t:'Séquence 3 · Unité centrale',p:A+'seq3_tp/index.html',items:[['Bientôt',A+'seq3_tp/index.html',0,1]]}]},
    {t:'Module 2 · Logiciels et systèmes',p:B+'index.html',seqs:[
      {t:'Séquence 1 · Système d’exploitation',p:B+'seq1_os/index.html',items:[
        ['Rôle du SE (QCM)',B+'seq1_os/quiz_role_os.html',1],
        ['Bureau et fenêtres',B+'seq1_os/interface_graphique.html',1],
        ['Explorateur de fichiers',B+'seq1_os/arborescence.html',1],
        ['Raccourcis clavier',B+'seq1_os/raccourcis_fichiers.html',1],
        ['Extensions et logiciels',B+'seq1_os/extensions.html',1]]},
      {t:'Séquence 2 · Traitement de texte (Word)',p:B+'seq2_word/index.html',items:[
        ['Simulateur de ruban',B+'seq2_word/ruban_word.html',1],
        ['Raccourcis clavier',B+'seq2_word/raccourcis.html',1],
        ['Chasse au bon outil',B+'seq2_word/mise_en_page.html',1]]},
      {t:'Séquence 3 · Tableur (Excel)',p:B+'seq3_excel/index.html',items:[
        ['Mini-tableur : formules',B+'seq3_excel/formules.html',1],
        ['Références $A$1',B+'seq3_excel/references.html',1],
        ['Choisir un graphique',B+'seq3_excel/graphiques.html',1]]}]},
    {t:'Module 3 · Algorithmique et Python',p:'modules/module3/index.html',soon:1},
    {t:'Module 4 · Réseaux et Internet',p:'modules/module4/index.html',soon:1}
  ];

  function localPath(path){
    return decodeURIComponent(path).replace(/\\/g,'/').replace(/^\/+|\/+$/g,'');
  }
  var currentPath=localPath(location.pathname);
  var rootPath=localPath(new URL(root,location.href).pathname);
  if(rootPath&&currentPath.indexOf(rootPath+'/')===0)currentPath=currentPath.slice(rootPath.length+1);
  if(currentPath===rootPath||!currentPath)currentPath='index.html';

  var currentModule=null,currentSequence=null,currentItem=null,inGame=false;
  SITE.forEach(function(module){
    if(currentPath===module.p)currentModule=module;
    (module.seqs||[]).forEach(function(sequence){
      if(currentPath===sequence.p){currentModule=module;currentSequence=sequence}
      sequence.items.forEach(function(item){
        if(currentPath===item[1]&&item[1]!==sequence.p){
          currentModule=module;currentSequence=sequence;currentItem=item;
          inGame=!!item[2];
        }
      });
    });
  });
  var pageTitle=currentItem?currentItem[0]:
    currentSequence?currentSequence.t:
    currentModule?currentModule.t:
    document.title.split(/[-–|]/)[0].trim();
  var backPath=currentItem?currentSequence.p:
    currentSequence?currentModule.p:
    currentModule?'index.html':null;

  var bar=document.createElement('nav');
  bar.id='shell';bar.setAttribute('aria-label','Navigation principale');
  bar.innerHTML='<div class="shell-top">'+
    '<a class="shell-brand" href="'+root+'index.html" aria-label="TC-info — Accueil">'+
      '<span class="shell-brand-mark" aria-hidden="true">TC</span><span class="shell-brand-name">TC-info</span></a>'+
    '<div class="shell-actions"><button class="shell-menu-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="module-nav">Modules</button>'+
      '<div class="module-nav" id="module-nav" aria-label="Modules"></div>'+
      '<button class="shell-theme" id="theme-toggle" type="button"></button>'+
      '<button class="shell-fullscreen" id="fs" type="button" title="Plein écran" aria-label="Plein écran">⛶</button>'+
    '</div></div><div class="shell-breadcrumbs" aria-label="Fil d’Ariane"></div>';
  var crumbs=bar.querySelector('.shell-breadcrumbs');

  function addCrumb(label,href,isCurrent){
    if(crumbs.childNodes.length){
      var separator=document.createElement('span');
      separator.className='crumb-separator';separator.setAttribute('aria-hidden','true');
      separator.textContent='/';crumbs.appendChild(separator);
    }
    if(isCurrent){
      var current=document.createElement('b');current.textContent=label;crumbs.appendChild(current);
    }else{
      var link=document.createElement('a');link.href=href;link.textContent=label;crumbs.appendChild(link);
    }
  }
  if(backPath){
    var back=document.createElement('a');back.className='shell-back';
    back.href=root+backPath;back.textContent='← Retour';crumbs.appendChild(back);
  }
  addCrumb('Accueil',root+'index.html',!currentModule);
  if(currentModule){
    if(currentItem||currentSequence)addCrumb(currentModule.t.split(' · ')[0],root+currentModule.p,false);
    else addCrumb(currentModule.t.split(' · ')[0],'',true);
    if(currentSequence){
      if(currentItem)addCrumb(currentSequence.t,root+currentSequence.p,false);
      else addCrumb(currentSequence.t,'',true);
    }
    if(currentItem)addCrumb(pageTitle,'',true);
  }

  var moduleNav=bar.querySelector('.module-nav');
  SITE.forEach(function(module,index){
    var menu=document.createElement('div');
    menu.className='module-menu'+(module===currentModule?' current':'')+(module.soon?' soon':'');
    var toggle=document.createElement('button');
    toggle.type='button';toggle.className='module-toggle';
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-controls','module-submenu-'+index);
    toggle.appendChild(document.createTextNode(module.t.split(' · ')[0]));
    var submenu=document.createElement('div');submenu.className='module-submenu';submenu.id='module-submenu-'+index;
    var moduleLink=document.createElement('a');
    moduleLink.className='module-home-link'+(module.soon?' soon':'');
    moduleLink.href=root+module.p;moduleLink.textContent='Tout le module · '+module.t.split(' · ').slice(1).join(' · ');
    submenu.appendChild(moduleLink);
    (module.seqs||[]).forEach(function(sequence){
      var group=document.createElement('section');group.className='module-submenu-group';
      var heading=document.createElement('a');heading.className='module-sequence-link';
      heading.href=root+sequence.p;heading.textContent=sequence.t;
      if(sequence===currentSequence)heading.classList.add('here');
      group.appendChild(heading);
      sequence.items.forEach(function(item){
        var link=document.createElement('a');
        link.href=root+item[1];link.textContent=item[0];
        if(item===currentItem)link.classList.add('here');
        if(item[3])link.classList.add('soon');
        group.appendChild(link);
      });
      submenu.appendChild(group);
    });
    if(module.soon){
      var note=document.createElement('p');note.className='module-soon-note';
      note.textContent='Contenu bientôt disponible';submenu.appendChild(note);
    }
    menu.append(toggle,submenu);moduleNav.appendChild(menu);
    toggle.onclick=function(event){
      event.stopPropagation();
      var opening=!menu.classList.contains('open');
      moduleNav.querySelectorAll('.module-menu.open').forEach(function(other){
        other.classList.remove('open');
        other.querySelector('.module-toggle').setAttribute('aria-expanded','false');
      });
      menu.classList.toggle('open',opening);
      toggle.setAttribute('aria-expanded',String(opening));
    };
  });

  var theme='dark';
  try{
    theme=localStorage.getItem('tc-info-theme')==='light'?'light':'dark';
  }catch(error){
    console.warn('Le thème ne peut pas être mémorisé dans ce navigateur.',error);
  }
  document.documentElement.dataset.theme=theme;
  var themeToggle=bar.querySelector('#theme-toggle');
  function updateThemeButton(){
    var isDark=document.documentElement.dataset.theme!=='light';
    themeToggle.innerHTML=(isDark?'☀':'☾')+' <span>'+(isDark?'Mode clair':'Mode sombre')+'</span>';
    themeToggle.setAttribute('aria-label',isDark?'Activer le mode clair':'Activer le mode sombre');
    themeToggle.setAttribute('aria-pressed',String(!isDark));
    themeToggle.title=isDark?'Activer le mode clair':'Activer le mode sombre';
  }
  updateThemeButton();
  themeToggle.onclick=function(){
    theme=document.documentElement.dataset.theme==='light'?'dark':'light';
    document.documentElement.dataset.theme=theme;
    updateThemeButton();
    try{
      localStorage.setItem('tc-info-theme',theme);
    }catch(error){
      console.warn('Le thème est appliqué mais ne peut pas être mémorisé.',error);
    }
  };

  function closeMenus(){
    moduleNav.querySelectorAll('.module-menu.open').forEach(function(menu){
      menu.classList.remove('open');
      menu.querySelector('.module-toggle').setAttribute('aria-expanded','false');
    });
  }
  function init(){
    document.body.classList.add('has-shell');
    document.body.prepend(bar);
    var navToggle=bar.querySelector('#nav-toggle');
    navToggle.onclick=function(event){
      event.stopPropagation();
      var open=!moduleNav.classList.contains('open');
      moduleNav.classList.toggle('open',open);
      navToggle.setAttribute('aria-expanded',String(open));
    };
    document.addEventListener('click',function(event){
      if(!bar.contains(event.target)){
        closeMenus();moduleNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
      }
    });
    document.addEventListener('keydown',function(event){
      if(event.key==='Escape'){
        closeMenus();moduleNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
      }
    });
    bar.querySelector('#fs').onclick=function(){
      if(document.fullscreenElement)document.exitFullscreen();
      else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();
    };
    if(inGame)document.addEventListener('click',function(event){
      var link=event.target.closest&&event.target.closest('#shell a[href]');
      if(link&&new URL(link.href,location.href).pathname!==location.pathname&&
        !confirm('Quitter cette activité ? Ta progression en cours sera perdue.'))event.preventDefault();
    },true);
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
