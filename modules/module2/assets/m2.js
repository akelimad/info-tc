/* Module 2 — moteurs d'exercices partagés (QCM + choix d'outil) */
(function(){
  'use strict';
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function normalizeAnswer(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ')}
  function mount(sel){var n=document.querySelector(sel);if(!n)throw new Error('M2: montage introuvable '+sel);return n}
  function head(cfg){
    return '<div class="m2-head"><div><div class="m2-title">'+esc(cfg.title)+'</div>'+
      (cfg.intro?'<div class="m2-sub">'+esc(cfg.intro)+'</div>':'')+'</div>'+
      (cfg.back?'<a class="m2-link" href="'+cfg.back+'">⬅ Séquence</a>':'')+'</div>';
  }
  function badge(score,total,pass){
    var r=score/total;
    if(r>=.9)return '🥇 Excellent — maîtrise complète';
    if(r>=pass/total)return '🥈 Objectif atteint — bravo !';
    if(r>=.5)return '🥉 Presque — revois les explications puis retente';
    return '📘 À retravailler avec le professeur';
  }

  /* QCM texte : cfg = {mount,title,intro,back,questions:[{q,choices,answer,why}],pass} */
  function quiz(cfg){
    var root=mount(cfg.mount), Q=cfg.questions, i=0, score=0, wrong=[], locked=false;
    var keys=['A','B','C','D','E','F'];
    var hasFill=Q.some(function(question){return question.type==='fill'});
    function start(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">🧪</div>'+
        '<p class="m2-hint" style="margin:.8rem 0 1.2rem">'+Q.length+' questions · '+(hasFill?'QCM et trous à compléter':'QCM')+' · correction expliquée après chaque réponse.<br>Réussite attendue : '+cfg.pass+'/'+Q.length+'.</p>'+
        '<button class="m2-btn primary" id="m2-go">Commencer l\'exercice ➔</button></div>';
      root.querySelector('#m2-go').onclick=function(){i=0;score=0;wrong=[];ask()};
    }
    function ask(){
      locked=false;
      var q=Q[i];
      root.innerHTML=head(cfg)+
        '<div class="m2-panel"><div class="m2-row"><div class="m2-progress m2-spread"><i style="width:'+(i/Q.length*100)+'%"></i></div>'+
        '<span class="m2-count">Question '+(i+1)+' / '+Q.length+'</span></div>'+
        '<div class="m2-q">'+esc(q.q)+'</div><div class="m2-choices" id="m2-ch"></div><div id="m2-fb"></div></div>';
      var box=root.querySelector('#m2-ch');
      if(q.type==='fill'){
        var form=document.createElement('form');form.className='m2-fill-form';
        var input=document.createElement('input');input.type='text';input.className='m2-input';
        input.id='m2-answer';input.name='answer';input.required=true;input.autocomplete='off';
        input.placeholder='Écris le mot manquant';input.autocapitalize='off';input.spellcheck=false;
        input.setAttribute('aria-label','Réponse à compléter');
        var submit=document.createElement('button');submit.className='m2-btn primary';
        submit.type='submit';submit.textContent='Valider';
        form.append(input,submit);
        form.onsubmit=function(event){event.preventDefault();answer(input.value)};
        box.appendChild(form);
      }else{
        q.choices.forEach(function(c,k){
          var b=document.createElement('button');b.className='m2-choice';b.type='button';
          b.innerHTML='<span class="k">'+keys[k]+'</span><span>'+esc(c)+'</span>';
          b.onclick=function(){answer(k)};box.appendChild(b);
        });
      }
    }
    function answer(value){
      if(locked)return;locked=true;
      var q=Q[i], ok;
      if(q.type==='fill'){
        var accepted=q.accepted||[q.answer];
        var submitted=normalizeAnswer(value);
        ok=accepted.some(function(answer){return normalizeAnswer(answer)===submitted});
        root.querySelectorAll('.m2-fill-form input,.m2-fill-form button').forEach(function(control){control.disabled=true});
      }else{
        ok=value===q.answer;
        var btns=root.querySelectorAll('.m2-choice');
        btns.forEach(function(b,n){b.disabled=true;if(n===q.answer)b.classList.add('correct');else if(n===value)b.classList.add('wrong')});
      }
      if(ok)score++;else wrong.push(q.q);
      var expected=q.type==='fill'&&!ok?'<br>Réponse attendue : <strong>'+esc(q.answer)+'</strong>.':'';
      root.querySelector('#m2-fb').innerHTML='<div class="m2-feedback '+(ok?'ok':'no')+'"><b>'+(ok?'✔ Bonne réponse.':'✘ Pas tout à fait.')+'</b> '+esc(q.why)+expected+'</div>'+
        '<div class="m2-row" style="margin-top:1rem"><span class="m2-spread"></span><button class="m2-btn primary" id="m2-next">'+(i===Q.length-1?'Voir mon résultat ➔':'Question suivante ➔')+'</button></div>';
      root.querySelector('#m2-next').onclick=function(){i++;i<Q.length?ask():result()};
      root.querySelector('#m2-next').focus();
    }
    function result(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">'+(score>=cfg.pass?'🎯':'📚')+'</div>'+
        '<p class="m2-tag" style="margin:.8rem 0 .4rem">Résultat</p>'+
        '<div class="m2-score">'+score+' / '+Q.length+'</div>'+
        '<p class="m2-hint" style="margin:.7rem 0">'+esc(badge(score,Q.length,cfg.pass))+'</p>'+
        (wrong.length?'<ul class="m2-recap" style="text-align:left"><li>À revoir : '+wrong.map(esc).join('</li><li>À revoir : ')+'</li></ul>':'')+
        '<div class="m2-row" style="margin-top:1.4rem;justify-content:center"><button class="m2-btn" id="m2-again">↺ Recommencer</button>'+
        '<a class="m2-btn primary" href="'+(cfg.back||'index.html')+'">Retour à la séquence</a></div></div>';
      root.querySelector('#m2-again').onclick=start;
    }
    document.onkeydown=function(e){
      if(root.querySelector('#m2-ch')===null)return;
      if(locked&&e.key==='Enter'){var n=root.querySelector('#m2-next');if(n)n.click();return}
      if(!Q[i].choices)return;
      var v=parseInt(e.key,10);if(!isNaN(v)&&v>=1&&v<=Q[i].choices.length){var b=root.querySelectorAll('.m2-choice')[v-1];if(b)b.click()}
    };
    start();
  }

  /* Choix d'un outil / d'un graphique : cfg.items = [{q,hint,options:[{pic,label,sub,ok,why}]}] */
  function pick(cfg){
    var root=mount(cfg.mount), It=cfg.items, i=0, score=0, wrong=[], locked=false;
    function start(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">🛠️</div>'+
        '<p class="m2-hint" style="margin:.8rem 0 1.2rem">'+It.length+' situations concrètes. Pour chacune, choisis le bon outil.<br>Réussite attendue : '+cfg.pass+'/'+It.length+'.</p>'+
        '<button class="m2-btn primary" id="m2-go">Commencer ➔</button></div>';
      root.querySelector('#m2-go').onclick=function(){i=0;score=0;wrong=[];ask()};
    }
    function ask(){
      locked=false;var it=It[i];
      root.innerHTML=head(cfg)+
        '<div class="m2-panel"><div class="m2-row"><div class="m2-progress m2-spread"><i style="width:'+(i/It.length*100)+'%"></i></div>'+
        '<span class="m2-count">Situation '+(i+1)+' / '+It.length+'</span></div>'+
        '<div class="m2-q">'+esc(it.q)+'</div>'+
        (it.hint?'<p class="m2-hint" style="margin:-.4rem 0 1rem">'+esc(it.hint)+'</p>':'')+
        '<div class="m2-options" id="m2-op"></div><div id="m2-fb"></div></div>';
      var box=root.querySelector('#m2-op');
      it.options.forEach(function(o){
        var b=document.createElement('button');b.className='m2-opt';b.type='button';
        b.innerHTML='<span class="pic">'+esc(o.pic)+'</span><span><strong>'+esc(o.label)+'</strong>'+(o.sub?'<span class="sub">'+esc(o.sub)+'</span>':'')+'</span>';
        b.onclick=function(){answer(o,b)};box.appendChild(b);
      });
    }
    function answer(o,btn){
      if(locked)return;locked=true;
      if(o.ok)score++;else wrong.push(It[i].q);
      btn.classList.add(o.ok?'correct':'wrong');
      var good=null;root.querySelectorAll('.m2-opt').forEach(function(b,n){b.disabled=true;if(It[i].options[n].ok)good=b});
      if(good&&!o.ok)good.classList.add('correct');
      root.querySelector('#m2-fb').innerHTML='<div class="m2-feedback '+(o.ok?'ok':'no')+'"><b>'+(o.ok?'✔ Exact.':'✘ Pas le bon outil.')+'</b> '+esc(o.why)+'</div>'+
        '<div class="m2-row" style="margin-top:1rem"><span class="m2-spread"></span><button class="m2-btn primary" id="m2-next">'+(i===It.length-1?'Voir mon résultat ➔':'Situation suivante ➔')+'</button></div>';
      root.querySelector('#m2-next').onclick=function(){i++;i<It.length?ask():result()};
      root.querySelector('#m2-next').focus();
    }
    function result(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">'+(score>=cfg.pass?'🏅':'📖')+'</div>'+
        '<p class="m2-tag" style="margin:.8rem 0 .4rem">Résultat</p><div class="m2-score">'+score+' / '+It.length+'</div>'+
        '<p class="m2-hint" style="margin:.7rem 0">'+esc(badge(score,It.length,cfg.pass))+'</p>'+
        (wrong.length?'<ul class="m2-recap" style="text-align:left"><li>'+wrong.map(esc).join('</li><li>')+'</li></ul>':'')+
        '<div class="m2-row" style="margin-top:1.4rem;justify-content:center"><button class="m2-btn" id="m2-again">↺ Recommencer</button>'+
        '<a class="m2-btn primary" href="'+(cfg.back||'index.html')+'">Retour à la séquence</a></div></div>';
      root.querySelector('#m2-again').onclick=start;
    }
    start();
  }

  window.M2={quiz:quiz,pick:pick,esc:esc};
})();
