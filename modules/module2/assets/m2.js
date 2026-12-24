/* Module 2 — moteurs d'exercices partagés (QCM, choix d'outil, gamification) */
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

  /* ===== Gamification partagée (confettis, encouragements, XP, série) ===== */
  function reduceMotion(){return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}
  function buzz(pattern){if(navigator.vibrate){try{navigator.vibrate(pattern)}catch(e){}}}
  function confettiBurst(){
    if(reduceMotion())return;
    var canvas=document.createElement('canvas');
    canvas.className='m2-confetti-canvas';
    var dpr=Math.min(window.devicePixelRatio||1,2), W=window.innerWidth, H=window.innerHeight;
    canvas.width=W*dpr;canvas.height=H*dpr;
    canvas.style.width=W+'px';canvas.style.height=H+'px';
    document.body.appendChild(canvas);
    var ctx=canvas.getContext('2d');
    if(!ctx){canvas.remove();return}
    ctx.scale(dpr,dpr);
    var colors=['#e8b923','#4cc38a','#f2f2f2','#56ccf2','#f2994a'];
    var cx=W/2, cy=H*.24, parts=[];
    for(var i=0;i<85;i++){
      var ang=Math.PI*2*Math.random(), sp=2.5+Math.random()*6.5;
      parts.push({x:cx,y:cy,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp-3.2,w:4+Math.random()*5,h:7+Math.random()*7,rot:Math.random()*Math.PI,vr:(Math.random()-.5)*.32,color:colors[(Math.random()*colors.length)|0],life:0});
    }
    var last=performance.now(), dur=1.35;
    (function frame(now){
      var dt=Math.min((now-last)/16.67,2.2);last=now;
      ctx.clearRect(0,0,W,H);
      var alive=false;
      for(var i=0;i<parts.length;i++){
        var p=parts[i];
        p.life+=dt*.016;
        if(p.life>dur)continue;
        alive=true;
        p.vy+=.22*dt;p.vx*=Math.pow(.985,dt);
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
        ctx.globalAlpha=Math.max(0,Math.min(1,(dur-p.life)/.35));
        ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();
      }
      if(alive)requestAnimationFrame(frame);else canvas.remove();
    })(last);
  }
  var CHEERS=[
    {emoji:'👏',text:'Bravo !'},
    {emoji:'👍',text:'Bien joué !'},
    {emoji:'🎉',text:'Excellent !'},
    {emoji:'🌟',text:'Super !'},
    {emoji:'👏',text:'Continue comme ça !'},
    {emoji:'💪',text:'Tu assures !'},
    {emoji:'🚀',text:'Génial !'},
    {emoji:'🏅',text:'Quel talent !'}
  ];
  var FINAL_CHEERS=[
    {emoji:'🏆',text:'Félicitations !'},
    {emoji:'🎉',text:'Activité terminée !'},
    {emoji:'🌟',text:'Bravo, tout est réussi !'}
  ];
  var cheerLast=-1;
  function showCheer(opts){
    opts=opts||{};
    var old=document.querySelectorAll('.m2-cheer');
    for(var j=0;j<old.length;j++)old[j].remove();
    var pick;
    if(opts.text)pick={emoji:opts.emoji||(opts.final?'🏆':'🌟'),text:opts.text};
    else{
      var pool=opts.final?FINAL_CHEERS:CHEERS;
      var idx=Math.floor(Math.random()*pool.length);
      if(pool.length>1&&idx===cheerLast)idx=(idx+1)%pool.length;
      cheerLast=idx;pick=pool[idx];
    }
    var sub=opts.sub||'';
    var icons=['👏','👍','⭐','🎉','✨','💫'], parts='';
    for(var i=0;i<7;i++){
      var ang=(Math.PI*2/7)*i-.4+(Math.random()*.4), dist=72+Math.random()*42;
      var dx=Math.round(Math.cos(ang)*dist), dy=Math.round(Math.sin(ang)*dist*.75-10), rot=Math.round(Math.random()*80-40);
      parts+='<span class="m2-cheer-p" style="--dx:'+dx+'px;--dy:'+dy+'px;--rot:'+rot+'deg;--i:'+i+'">'+icons[i%icons.length]+'</span>';
    }
    var box=document.createElement('div');
    box.className='m2-cheer';
    box.setAttribute('aria-live','polite');
    box.setAttribute('aria-atomic','true');
    box.innerHTML='<div class="m2-cheer-particles" aria-hidden="true">'+parts+'</div>'+
      '<div class="m2-cheer-card"><span class="m2-cheer-emoji" aria-hidden="true">'+pick.emoji+'</span>'+
      '<span class="m2-cheer-text">'+esc(pick.text)+'</span>'+
      (sub?'<span class="m2-cheer-sub">'+esc(sub)+'</span>':'')+'</div>';
    document.body.appendChild(box);
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},1800);
  }
  function popEl(el,cls){
    if(!el)return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function(){el.classList.remove(cls)},1300);
  }
  function gamify(){
    var st={xp:0,streak:0,bestStreak:0,lastGain:0};
    function hudHtml(pop){
      return '<span class="m2-chip m2-xp-chip m2-gm-xp'+(pop?' just-gained':'')+'">⭐ <b>'+st.xp+'</b> XP</span>'+
        '<span class="m2-chip m2-streak-chip m2-gm-streak'+(pop?' m2-pop':'')+'" style="'+(st.streak>=2?'':'display:none')+'">🔥 Série ×'+st.streak+'</span>';
    }
    function updateHud(scope){
      scope=scope||document;
      var xs=scope.querySelectorAll('.m2-gm-xp b');
      for(var i=0;i<xs.length;i++)xs[i].textContent=st.xp;
      var ss=scope.querySelectorAll('.m2-gm-streak');
      for(var j=0;j<ss.length;j++){
        ss[j].textContent='🔥 Série ×'+st.streak;
        ss[j].style.display=st.streak>=2?'':'none';
      }
    }
    function correct(opts){
      opts=opts||{};
      st.streak++;
      if(st.streak>st.bestStreak)st.bestStreak=st.streak;
      var gain=opts.gain==null?(10+(st.streak>=2?5:0)):opts.gain;
      st.xp+=gain;st.lastGain=gain;
      var final=!!opts.final;
      var sub=opts.sub||((final?'Activité terminée':'Bonne réponse')+' · +'+gain+' XP ⭐'+(st.streak>=2?' · 🔥 Série ×'+st.streak:''));
      showCheer({final:final,sub:sub});
      confettiBurst();buzz([18,25,18]);
      var scope=opts.scope||document;
      updateHud(scope);
      popEl(scope.querySelector('.m2-gm-xp'),'just-gained');
      var sk=scope.querySelector('.m2-gm-streak');
      if(sk&&st.streak>=2)popEl(sk,'m2-pop');
      return gain;
    }
    function wrong(opts){
      opts=opts||{};
      st.streak=0;
      var scope=opts.scope||document;
      updateHud(scope);
      if(opts.shakeEl)popEl(opts.shakeEl,'m2-anim-shake');
      buzz(35);
    }
    function finish(opts){
      opts=opts||{};
      if(opts.ok===false){
        showCheer({emoji:'💪',text:opts.text||'Continue, tu progresses !',sub:opts.sub||''});
        buzz(18);
      }else{
        showCheer({final:true,sub:opts.sub||''});
        confettiBurst();buzz([18,25,18]);
      }
    }
    function reset(){st.xp=0;st.streak=0;st.bestStreak=0;st.lastGain=0;updateHud(document)}
    function summaryHtml(){
      return '<p class="m2-hint" style="margin:.2rem 0 .6rem">⭐ '+st.xp+' XP gagnés'+(st.bestStreak>=2?' · 🔥 Meilleure série ×'+st.bestStreak:'')+'</p>';
    }
    return {hudHtml:hudHtml,updateHud:updateHud,correct:correct,wrong:wrong,finish:finish,reset:reset,summaryHtml:summaryHtml};
  }
  function feedbackHtml(msg){
    if(!msg)return '';
    var anim=msg.anim;if(msg.anim)msg.anim=false;
    var kind=msg.ok===true?'ok':(msg.ok===false?'no':'');
    var cls='m2-feedback'+(kind?' '+kind:'')+(anim?(msg.ok?' m2-anim-success':' m2-anim-shake'):'');
    var chip=msg.ok===true?'<span class="m2-okchip'+(anim?' m2-pop':'')+'">✓ '+esc(msg.badge||'Bien joué')+'</span>':'';
    return '<div class="'+cls+'">'+chip+esc(msg.text)+'</div>';
  }

  /* QCM texte : cfg = {mount,title,intro,back,questions:[{q,choices,answer,why}],pass} */
  function quiz(cfg){
    var root=mount(cfg.mount), Q=cfg.questions, i=0, score=0, wrong=[], locked=false;
    var gm=gamify();
    var keys=['A','B','C','D','E','F'];
    var hasFill=Q.some(function(question){return question.type==='fill'});
    function start(){
      gm.reset();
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
        '<span class="m2-count">Question '+(i+1)+' / '+Q.length+'</span>'+gm.hudHtml()+'</div>'+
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
      root.querySelector('#m2-fb').innerHTML='<div class="m2-feedback '+(ok?'ok m2-anim-success':'no m2-anim-shake')+'">'+
        (ok?'<span class="m2-okchip m2-pop">✓ Bonne réponse</span>':'<b>✘ Pas tout à fait.</b> ')+esc(q.why)+expected+'</div>'+
        '<div class="m2-row" style="margin-top:1rem"><span class="m2-spread"></span><button class="m2-btn primary" id="m2-next">'+(i===Q.length-1?'Voir mon résultat ➔':'Question suivante ➔')+'</button></div>';
      if(ok)gm.correct({scope:root});else gm.wrong({scope:root});
      root.querySelector('#m2-next').onclick=function(){i++;i<Q.length?ask():result()};
      root.querySelector('#m2-next').focus();
    }
    function result(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">'+(score>=cfg.pass?'🎯':'📚')+'</div>'+
        '<p class="m2-tag" style="margin:.8rem 0 .4rem">Résultat</p>'+
        '<div class="m2-score">'+score+' / '+Q.length+'</div>'+
        '<p class="m2-hint" style="margin:.7rem 0">'+esc(badge(score,Q.length,cfg.pass))+'</p>'+
        gm.summaryHtml()+
        (wrong.length?'<ul class="m2-recap" style="text-align:left"><li>À revoir : '+wrong.map(esc).join('</li><li>À revoir : ')+'</li></ul>':'')+
        '<div class="m2-row" style="margin-top:1.4rem;justify-content:center"><button class="m2-btn" id="m2-again">↺ Recommencer</button>'+
        '<a class="m2-btn primary" href="'+(cfg.back||'index.html')+'">Retour à la séquence</a></div></div>';
      root.querySelector('#m2-again').onclick=start;
      gm.finish({ok:score>=cfg.pass,sub:score+' / '+Q.length+' bonnes réponses'});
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
    var gm=gamify();
    function start(){
      gm.reset();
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
        '<span class="m2-count">Situation '+(i+1)+' / '+It.length+'</span>'+gm.hudHtml()+'</div>'+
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
      root.querySelector('#m2-fb').innerHTML='<div class="m2-feedback '+(o.ok?'ok m2-anim-success':'no m2-anim-shake')+'">'+
        (o.ok?'<span class="m2-okchip m2-pop">✓ Bonne réponse</span>':'<b>✘ Pas le bon outil.</b> ')+esc(o.why)+'</div>'+
        '<div class="m2-row" style="margin-top:1rem"><span class="m2-spread"></span><button class="m2-btn primary" id="m2-next">'+(i===It.length-1?'Voir mon résultat ➔':'Situation suivante ➔')+'</button></div>';
      if(o.ok)gm.correct({scope:root});else gm.wrong({scope:root});
      root.querySelector('#m2-next').onclick=function(){i++;i<It.length?ask():result()};
      root.querySelector('#m2-next').focus();
    }
    function result(){
      root.innerHTML=head(cfg)+
        '<div class="m2-panel m2-center"><div class="m2-big-emoji">'+(score>=cfg.pass?'🏅':'📖')+'</div>'+
        '<p class="m2-tag" style="margin:.8rem 0 .4rem">Résultat</p><div class="m2-score">'+score+' / '+It.length+'</div>'+
        '<p class="m2-hint" style="margin:.7rem 0">'+esc(badge(score,It.length,cfg.pass))+'</p>'+
        gm.summaryHtml()+
        (wrong.length?'<ul class="m2-recap" style="text-align:left"><li>'+wrong.map(esc).join('</li><li>')+'</li></ul>':'')+
        '<div class="m2-row" style="margin-top:1.4rem;justify-content:center"><button class="m2-btn" id="m2-again">↺ Recommencer</button>'+
        '<a class="m2-btn primary" href="'+(cfg.back||'index.html')+'">Retour à la séquence</a></div></div>';
      root.querySelector('#m2-again').onclick=start;
      gm.finish({ok:score>=cfg.pass,sub:score+' / '+It.length+' bonnes réponses'});
    }
    start();
  }

  window.M2={quiz:quiz,pick:pick,esc:esc,gamify:gamify,feedback:feedbackHtml};
})();
