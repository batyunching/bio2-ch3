/* =========================================================
   單元頁共用（P3U）：任務卡、自我檢核 3 題、收工挑戰、分類箱、階層排序、學名貼紙、檢索表岔路
   任務 HTML：<section class="card quest" id="3-2-c1" data-id="3-2-c1">…<button class="btn got"></button></section>
   ========================================================= */
(function(){
  'use strict';
  var $ = P3.$;

  function badgeInfo(u){ return P3.BADGE_LIST.filter(function(x){ return x.id === 'unit-' + u; })[0]; }
  function refreshMini(){
    var el = document.querySelector('[data-unit-progress]'); if(!el) return;
    var u = el.getAttribute('data-unit-progress'), p = P3.progress.unit(u);
    el.querySelector('i').style.width = (p.total ? p.done / p.total * 100 : 0) + '%';
    var t = document.querySelector('[data-unit-progress-text]'); if(t) t.textContent = p.done + ' / ' + p.total;
    var b = document.querySelector('[data-unit-badge]');
    if(b){ var info = badgeInfo(u), has = P3.badges.has('unit-' + u);
      b.innerHTML = '<span class="stickers" style="display:inline-block"><span class="st' + (has ? '' : ' off') + '">' + PAPER.svg('sticker', 52, { color:info.color, text:info.text }) + '</span></span><span class="dim" style="font-size:.82rem">' + (has ? '已得到「' + info.name + '」' : '通過收工挑戰得到「' + info.name + '」') + '</span>'; }
  }

  /* ---------- 任務卡 ---------- */
  function initQuests(){
    document.querySelectorAll('.quest').forEach(function(q){
      var id = q.getAttribute('data-id'), btn = q.querySelector('.got'), st = q.querySelector('.q-state');
      var title = (q.querySelector('.q-head h2') || {}).textContent || '';
      function hasCheck(){ return !!(window.SELFCHECK && SELFCHECK[id] && SELFCHECK[id].length >= 3); }
      function paint(){
        var on = P3.progress.isDone(id);
        q.classList.toggle('done', on);
        if(st) st.textContent = on ? '★ 已貼回標籤' : '☆ 未完成';
        if(btn) btn.textContent = on ? '★ 已通過（再挑戰一次）' : '✔ 我會了！檢核 3 題';
      }
      function pass(){
        var first = !P3.progress.isDone(id);
        P3.progress.mark(id, true); paint(); refreshMini();
        if(first) P3.rewardOnce('card-' + id, 10, '任務完成：' + title);
        var p = P3.progress.unit(P3.unitOf(id));
        if(p.done === p.total) setTimeout(function(){ P3.toast('這座舞台的任務全部完成！可以做收工挑戰了'); }, 1200);
      }
      if(btn) btn.addEventListener('click', function(){ if(!hasCheck()){ pass(); return; } openCheck(id, title, pass); });
      q._paint = paint; paint();
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if(h){ var t = document.getElementById(h); if(t) setTimeout(function(){ t.scrollIntoView({ block:'start' }); }, 300); }
    refreshMini();
    if(window.BIO_ACCOUNT && BIO_ACCOUNT.ready) BIO_ACCOUNT.ready.then(function(){ setTimeout(function(){
      refreshMini(); document.querySelectorAll('.quest').forEach(function(q){ if(q._paint) q._paint(); });
    }, 300); }, function(){});
  }

  /* ---------- 彈出視窗 ---------- */
  var ov = null, lastFocus = null;
  function overlay(){
    if(!ov){
      ov = document.createElement('div'); ov.className = 'overlay'; ov.hidden = true;
      ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true"><button class="icon-btn x" aria-label="關閉">✕</button><div class="ov-body"></div></div>';
      document.body.appendChild(ov);
      ov.querySelector('.x').addEventListener('click', closeOv);
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !ov.hidden) closeOv(); });
    }
    lastFocus = document.activeElement;
    var main = document.querySelector('main');
    ov.className = 'overlay ' + (main ? main.className.replace('wrap', '') : '');
    ov.hidden = false; document.body.style.overflow = 'hidden'; P3.sound.play('paper');
    var d = ov.querySelector('.dlg'); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = '';
    return ov.querySelector('.ov-body');
  }
  function closeOv(){ if(!ov) return; ov.hidden = true; document.body.style.overflow = ''; if(lastFocus && lastFocus.focus) lastFocus.focus(); }

  function optionsHtml(q){
    var order = P3.shuffle(q.o.map(function(t, k){ return k; }));
    return '<ul class="opts">' + order.map(function(k){ return '<li><button type="button" data-k="' + k + '">' + q.o[k] + '</button></li>'; }).join('') + '</ul>';
  }

  /* ---------- 自我檢核：隨機 3 題，全對才算完成 ---------- */
  function openCheck(id, title, onPass){
    var body = overlay(), qs, i, score, results, pool = SELFCHECK[id];
    function dots(){ return '<div class="dots">' + qs.map(function(q, k){ return '<span class="' + (k < results.length ? (results[k] ? 'ok' : 'ng') : (k === i ? 'cur' : '')) + '"></span>'; }).join('') + '</div>'; }
    function start(){ qs = P3.shuffle(pool).slice(0, 3); i = 0; score = 0; results = []; render(); }
    function render(){
      if(i >= qs.length){
        var ok = score === qs.length;
        body.innerHTML = '<p class="dim">任務檢核｜' + P3.esc(title) + '</p>' + dots() +
          '<div id="ckTalk"></div>' +
          '<div class="btns mt">' + (ok ? '<button class="btn" data-act="close">▶ 好</button>' : '<button class="btn ghost" data-act="close">回任務看重點</button><button class="btn" data-act="again">▶ 再挑戰一次</button>') + '</div>';
        P3.talk($('ckTalk'), [{ who:ok ? '籤籤' : '清哥', mood:ok ? 'wow' : 'oops', t:ok ? '<b>3 題全對！啪～標籤貼回去了！</b>得到 10 點標籤點數，地圖上的進度也會增加。' : '答對 ' + score + ' / 3。要 3 題全對才算完成，回去看一下重點再來！' }]);
        P3.sound.play(ok ? 'win' : 'ng');
        if(ok) onPass();
        var b;
        if((b = body.querySelector('[data-act="close"]'))){ b.addEventListener('click', closeOv); b.focus(); }
        if((b = body.querySelector('[data-act="again"]'))) b.addEventListener('click', start);
        return;
      }
      var q = qs[i];
      body.innerHTML = '<p class="dim">任務檢核｜' + P3.esc(title) + '</p>' + dots() +
        '<h3>第 ' + (i + 1) + ' / 3 題</h3><p style="font-size:1.05rem;font-weight:700">' + q.q + '</p>' + optionsHtml(q) +
        '<div class="fb" aria-live="polite"></div><div class="exp-box" hidden></div>' +
        '<div class="btns mt"><button class="btn" data-act="next" hidden>' + (i === 2 ? '▶ 看結果' : '▶ 下一題') + '</button></div>';
      var answered = false;
      body.querySelectorAll('[data-k]').forEach(function(b){
        b.addEventListener('click', function(){
          if(answered) return; answered = true;
          var k = Number(b.getAttribute('data-k')), ok = k === q.a;
          b.classList.add(ok ? 'ok' : 'ng');
          if(!ok) body.querySelector('[data-k="' + q.a + '"]').classList.add('ok');
          var fb = body.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'ng'); fb.textContent = ok ? '○ 答對了！' : '✕ 答錯了，正確答案已標出。';
          P3.sound.play(ok ? 'ok' : 'ng');
          var ex = body.querySelector('.exp-box'); ex.hidden = false; ex.textContent = q.e;
          results.push(ok); if(ok) score++;
          P3.record(id, ok, q.m ? q.m[k] : '', id + '-s' + pool.indexOf(q), 'check');
          body.querySelector('.dots').outerHTML = dots();
          var nx = body.querySelector('[data-act="next"]'); nx.hidden = false; nx.focus();
          nx.addEventListener('click', function(){ i++; render(); });
        });
      });
    }
    start();
  }

  /* ---------- 收工挑戰：卷卷館長出 5 題，答對 4 題得到舞台貼紙；3 張備用標籤＝可以錯的次數 ---------- */
  function finale(opts){
    var body = overlay(), qs, i, right, lives;
    var U = P3.UNITS[opts.unit], info = badgeInfo(opts.unit);
    function lifeHtml(){ var s = ''; for(var k = 0; k < 3; k++) s += '<i class="' + (k < lives ? '' : 'lost') + '"></i>'; return '<span class="lives" title="備用標籤">' + s + '</span>'; }
    function head(){ return '<div class="boss-bar"><div class="cut">' + PAPER.svg('juanjuan', 56) + '</div><div style="flex:1"><b>收工挑戰｜' + U.place + '</b><div class="meter" style="margin-top:4px"><i style="width:' + (right / 4 * 100) + '%"></i></div><span class="dim" style="font-size:.8rem">答對 ' + right + ' / 4 題就過關</span></div>' + lifeHtml() + '</div>'; }
    function start(){ qs = P3.shuffle(opts.pool).slice(0, 5); i = 0; right = 0; lives = 3; ask(); }
    function ask(){
      if(right >= 4) return win();
      if(lives <= 0 || i >= qs.length) return lose();
      var q = qs[i];
      body.innerHTML = head() + '<p class="dim" style="margin-top:12px">第 ' + (i + 1) + ' 題</p><p style="font-size:1.05rem;font-weight:700">' + q.q + '</p>' + optionsHtml(q) + '<div class="fb" aria-live="polite"></div><div class="exp-box" hidden></div><div class="btns mt"><button class="btn" data-act="go" hidden>▶ 下一題</button></div>';
      var done = false;
      body.querySelectorAll('[data-k]').forEach(function(b){
        b.addEventListener('click', function(){
          if(done) return; done = true;
          var k = Number(b.getAttribute('data-k')), ok = k === q.a;
          b.classList.add(ok ? 'ok' : 'ng'); if(!ok) body.querySelector('[data-k="' + q.a + '"]').classList.add('ok');
          P3.record(q.c, ok, q.m ? q.m[k] : '', q.id || '', 'finale');
          if(!ok && q.id) P3.wrongBook.add(q.id);
          if(ok) right++; else lives--;
          P3.sound.play(ok ? 'ok' : 'ng');
          body.querySelector('.boss-bar').outerHTML = head();
          var fb = body.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'ng'); fb.textContent = ok ? '○ 答對！又貼回一張標籤' : '✕ 用掉一張備用標籤';
          var ex = body.querySelector('.exp-box'); ex.hidden = false; ex.textContent = q.e;
          var go = body.querySelector('[data-act="go"]'); go.hidden = false; go.focus();
          go.addEventListener('click', function(){ i++; ask(); });
        });
      });
    }
    function win(){
      var first = P3.badges.add('unit-' + opts.unit, info.name);
      body.innerHTML = head() + '<div class="mt" style="text-align:center"><span class="pop-in" style="display:inline-block">' + PAPER.svg('sticker', 120, { color:info.color, text:info.text }) + '</span></div><div class="mt" id="fnTalk"></div><div class="btns mt"><button class="btn" data-act="close">▶ 回到' + U.place + '</button><a class="btn ghost" href="index.html">回紙劇場島地圖</a></div>';
      P3.talk($('fnTalk'), [{ who:'卷卷館長', mood:'wow', t:'<b>收工！</b>' + (first ? '你得到了「' + info.name + '」，地圖上的舞台會亮起來！' : '貼紙已經有了，複習得很扎實！') }]);
      if(first) P3.rewardOnce('badge-' + opts.unit, 30, '收工挑戰過關');
      body.querySelector('[data-act="close"]').addEventListener('click', closeOv);
      refreshMini();
    }
    function lose(){
      body.innerHTML = head() + '<div class="mt" id="fnTalk"></div><div class="btns mt"><button class="btn" data-act="again">▶ 再做一次</button><button class="btn ghost" data-act="close">回去複習</button></div>';
      P3.talk($('fnTalk'), [{ who:'亂貼怪', t:'嘿嘿，備用標籤用完囉～答錯的題目已經放進「挑戰舞台」的錯題本，複習一下再來挑戰我！' }]);
      body.querySelector('[data-act="again"]').addEventListener('click', start);
      body.querySelector('[data-act="close"]').addEventListener('click', closeOv);
    }
    start();
  }

  /* ---------- 分類箱：先點卡片，再點箱子 ---------- */
  function classify(el, items, bins, onDone, opt){
    opt = opt || {};
    el.innerHTML = '<div class="chips pool">' + P3.shuffle(items).map(function(it){ return '<button type="button" class="chip" data-bin="' + it.bin + '"' + (it.why ? ' data-why="' + P3.esc(it.why) + '"' : '') + '>' + it.t + '</button>'; }).join('') + '</div>' +
      '<div class="bins">' + bins.map(function(b){ return '<div class="bin" role="button" tabindex="0" data-id="' + b.id + '"><h4>' + b.name + '</h4><div class="chips"></div></div>'; }).join('') + '</div>' +
      '<div class="fb" aria-live="polite">' + (opt.tip || '把卡片拖進箱子，或先點卡片、再點箱子。') + '</div>';
    var picked = null, left = items.length, miss = 0, fb = el.querySelector('.fb');
    el.querySelectorAll('.pool .chip').forEach(function(c){
      c.addEventListener('click', function(){
        if(picked) picked.classList.remove('picked');
        picked = picked === c ? null : c; if(picked){ picked.classList.add('picked'); P3.sound.play('sel'); }
        el.querySelectorAll('.bin').forEach(function(b){ b.classList.toggle('hot', !!picked); });
      });
    });
    function drop(b){
      if(!picked) return;
      var ok = picked.getAttribute('data-bin').split('|').indexOf(b.getAttribute('data-id')) >= 0;
      if(ok){
        picked.classList.remove('picked'); picked.classList.add('ok'); picked.disabled = true;
        b.querySelector('.chips').appendChild(picked); left--; P3.sound.play('stick');
        fb.className = 'fb ok'; fb.textContent = '○ 啪！貼對了。' + (picked.getAttribute('data-why') || '') + (left ? '（還剩 ' + left + ' 張）' : '　全部分類完成！');
        picked = null; el.querySelectorAll('.bin').forEach(function(x){ x.classList.remove('hot'); });
        if(!left && onDone) onDone(miss);
      } else {
        miss++; var p = picked; p.classList.remove('ng'); void p.offsetWidth; p.classList.add('ng'); P3.sound.play('ng');
        fb.className = 'fb ng'; fb.textContent = '✕ 不是這一箱，再想想。' + (opt.hint ? opt.hint(p.textContent) || '' : '');
        setTimeout(function(){ p.classList.remove('ng'); }, 400);
      }
    }
    el.querySelectorAll('.pool .chip').forEach(function(c){
      dragDrop(c, { targets:'.bin', onStart:function(){ if(picked && picked !== c) picked.classList.remove('picked'); picked = c; c.classList.add('picked'); },
        onDrop:function(b){ if(el.contains(b)) drop(b); }, onCancel:function(){ c.classList.remove('picked'); picked = null; } });
    });
    el.querySelectorAll('.bin').forEach(function(b){
      b.addEventListener('click', function(){ drop(b); });
      b.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); drop(b); } });
    });
  }

  /* ---------- 拖放小工具（滑鼠、觸控筆、手指都能用；用 Pointer Events） ----------
     dragDrop(item, { targets:'.bin', onDrop:function(target){…} })
     移動超過 6px 才算拖曳；沒有移動就當作一般的「點一下」 */
  function dragDrop(item, opt){
    var sx, sy, ghost = null, active = false, id = null;
    item.classList.add('draggable');
    item.addEventListener('pointerdown', function(e){
      if(item.disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
      sx = e.clientX; sy = e.clientY; id = e.pointerId; active = false;
      try{ item.setPointerCapture(id); }catch(err){}
    });
    item.addEventListener('pointermove', function(e){
      if(e.pointerId !== id) return;
      if(!active){
        if(Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 6) return;
        active = true;
        var r = item.getBoundingClientRect();
        ghost = item.cloneNode(true); ghost.className += ' ghost'; ghost.removeAttribute('id');
        ghost.style.width = r.width + 'px'; ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
        ghost._dx = sx - r.left; ghost._dy = sy - r.top;
        document.body.appendChild(ghost); item.classList.add('lifted'); P3.sound.play('sel');
        if(opt.onStart) opt.onStart();
      }
      e.preventDefault();
      ghost.style.left = (e.clientX - ghost._dx) + 'px'; ghost.style.top = (e.clientY - ghost._dy) + 'px';
      var hit = targetAt(e.clientX, e.clientY);
      document.querySelectorAll(opt.targets).forEach(function(t){ t.classList.toggle('over', t === hit); });
    });
    function targetAt(x, y){ var el = document.elementFromPoint(x, y); return el ? el.closest(opt.targets) : null; }
    function end(e){
      if(e.pointerId !== id) return; id = null;
      if(!active) return;
      active = false; item.classList.remove('lifted');
      var hit = targetAt(e.clientX, e.clientY);
      document.querySelectorAll(opt.targets).forEach(function(t){ t.classList.remove('over'); });
      if(ghost){ ghost.remove(); ghost = null; }
      item._justDragged = true; setTimeout(function(){ item._justDragged = false; }, 60);
      if(hit && opt.onDrop) opt.onDrop(hit); else if(opt.onCancel) opt.onCancel();
    }
    item.addEventListener('pointerup', end);
    item.addEventListener('pointercancel', end);
    /* 拖完後瀏覽器會補一個 click，不要讓它變成「點一下」 */
    item.addEventListener('click', function(e){ if(item._justDragged){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  }

  /* ---------- 階層排序：用 ▲▼ 或直接拖曳標籤排成正確順序 ---------- */
  function ladder(el, answer, onDone, opt){
    opt = opt || {};
    var cur = P3.shuffle(answer); if(cur.join() === answer.join()) cur.reverse();
    function solvedNow(){ return cur.join() === answer.join(); }
    function after(){ if(solvedNow()){ P3.sound.play('win'); render(); if(onDone) onDone(); } else render(); }
    function render(){
      var solved = solvedNow();
      el.innerHTML = '<ol class="ladder' + (solved ? ' solved' : '') + '">' + cur.map(function(t, i){ return '<li data-i="' + i + '">' + (solved ? '' : '<span class="grip" aria-hidden="true">⠿</span>') + '<span class="t">' + t + '</span>' + (solved ? '' : '<button type="button" data-up="' + i + '" aria-label="' + t + ' 往上">▲</button><button type="button" data-dn="' + i + '" aria-label="' + t + ' 往下">▼</button>') + '</li>'; }).join('') + '</ol>' +
        '<div class="fb ' + (solved ? 'ok' : '') + '" aria-live="polite">' + (solved ? '○ 排好了！' + (opt.done || '由大到小：' + answer.join(' ＞ ')) : (opt.tip || '按住標籤拖曳，或用 ▲▼ 移動，把階層由「最大」排到「最小」。')) + '</div>';
      el.querySelectorAll('[data-up],[data-dn]').forEach(function(b){
        b.addEventListener('click', function(){
          var i = Number(b.getAttribute('data-up') || b.getAttribute('data-dn')), j = b.hasAttribute('data-up') ? i - 1 : i + 1;
          if(j < 0 || j >= cur.length) return;
          var t = cur[i]; cur[i] = cur[j]; cur[j] = t; P3.sound.play('paper'); after();
        });
      });
      if(!solved) el.querySelectorAll('.ladder li').forEach(function(li){ sortDrag(li); });
    }
    /* 拖曳排序：拿起標籤，經過其他標籤時即時換位置，放開後檢查 */
    function sortDrag(li){
      var list = li.parentNode, id = null, grabDy = 0, sy = 0, moving = false;
      li.addEventListener('pointerdown', function(e){
        if(e.target.closest('button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
        id = e.pointerId; sy = e.clientY; moving = false;
        grabDy = e.clientY - li.getBoundingClientRect().top;
        try{ li.setPointerCapture(id); }catch(err){}
      });
      li.addEventListener('pointermove', function(e){
        if(e.pointerId !== id) return;
        if(!moving){ if(Math.abs(e.clientY - sy) < 5) return; moving = true; li.classList.add('dragging'); P3.sound.play('sel'); }
        e.preventDefault();
        li.style.transform = '';
        var others = Array.prototype.filter.call(list.children, function(x){ return x !== li; }), before = null;
        for(var k = 0; k < others.length; k++){ var r = others[k].getBoundingClientRect(); if(e.clientY < r.top + r.height / 2){ before = others[k]; break; } }
        if(before !== li.nextSibling || (!before && li !== list.lastElementChild)){ list.insertBefore(li, before); }
        var top = li.getBoundingClientRect().top;
        li.style.transform = 'translateY(' + (e.clientY - grabDy - top) + 'px) rotate(-1.5deg)';
      });
      function end(e){
        if(e.pointerId !== id) return; id = null;
        if(!moving) return; moving = false;
        li.classList.remove('dragging'); li.style.transform = '';
        cur = Array.prototype.map.call(list.children, function(x){ return x.querySelector('.t').textContent; });
        P3.sound.play('paper'); after();
      }
      li.addEventListener('pointerup', end);
      li.addEventListener('pointercancel', end);
    }
    render();
  }

  /* ---------- 學名貼紙：選兩張貼紙拼成正確學名 ---------- */
  function sciName(el, rounds, onDone){
    var r = 0;
    function render(){
      if(r >= rounds.length){ el.innerHTML = '<div class="fb ok">○ 全部拼對了！記住：<b>屬名</b>第一個字母大寫、<b>種小名</b>全部小寫，印刷時用<i>斜體</i>。</div>'; if(onDone) onDone(); return; }
      var R = rounds[r], slots = [null, null];
      el.innerHTML = '<div class="sci"><div class="target"><b style="font-size:1.15rem">' + R.name + '</b><span class="dim">的學名是？（' + (r + 1) + ' / ' + rounds.length + '）</span></div>' +
        '<div class="slots"><div class="slot" data-s="0">屬名</div><div class="slot" data-s="1">種小名</div></div>' +
        '<div class="chips pile">' + P3.shuffle(R.pile).map(function(p){ return '<button type="button" class="chip" data-v="' + p + '">' + p + '</button>'; }).join('') + '</div>' +
        '<div class="btns"><button type="button" class="btn small" data-act="check">✔ 貼好了，檢查</button><button type="button" class="btn small ghost" data-act="clear">撕下重貼</button></div>' +
        '<div class="fb" aria-live="polite">把貼紙拖到位置上，或點貼紙依序貼到「屬名」「種小名」。</div></div>';
      var fb = el.querySelector('.fb');
      function paint(){ el.querySelectorAll('.slot').forEach(function(s, k){ s.textContent = slots[k] || (k ? '種小名' : '屬名'); s.classList.toggle('filled', !!slots[k]); s.classList.toggle('ital', !!slots[k]); }); }
      function place(c, k){
        if(slots[k]){ var old = el.querySelector('.pile .chip[data-v="' + slots[k] + '"]'); if(old){ old.disabled = false; old.style.opacity = ''; } }
        slots[k] = c.getAttribute('data-v'); c.disabled = true; c.style.opacity = .35; P3.sound.play('stick'); paint();
      }
      el.querySelectorAll('.pile .chip').forEach(function(c){
        c.addEventListener('click', function(){
          var k = slots[0] ? (slots[1] ? -1 : 1) : 0; if(k < 0) return;
          place(c, k);
        });
        dragDrop(c, { targets:'.slot', onDrop:function(s){ if(el.contains(s)) place(c, Number(s.getAttribute('data-s'))); } });
      });
      el.querySelector('.slots').addEventListener('click', function(e){
        var s = e.target.closest('.slot'); if(!s) return; var k = Number(s.getAttribute('data-s')); if(!slots[k]) return;
        var b = el.querySelector('.pile .chip[data-v="' + slots[k] + '"]'); if(b){ b.disabled = false; b.style.opacity = ''; }
        slots[k] = null; paint();
      });
      el.querySelector('[data-act="clear"]').addEventListener('click', function(){ render(); });
      el.querySelector('[data-act="check"]').addEventListener('click', function(){
        if(!slots[0] || !slots[1]){ fb.className = 'fb ng'; fb.textContent = '兩個位置都要貼上貼紙喔。'; return; }
        if(slots[0] === R.ans[0] && slots[1] === R.ans[1]){
          P3.sound.play('ok'); fb.className = 'fb ok'; fb.innerHTML = '○ 正確！<i>' + R.ans.join(' ') + '</i>　' + (R.note || '');
          setTimeout(function(){ r++; render(); }, 1700);
        } else {
          P3.sound.play('ng'); fb.className = 'fb ng';
          var g = slots[0], s2 = slots[1];
          fb.textContent = '✕ ' + (g.charAt(0) !== g.charAt(0).toUpperCase() ? '屬名第一個字母要大寫。' : s2.charAt(0) !== s2.charAt(0).toLowerCase() ? '種小名要全部小寫。' : g.toLowerCase() === R.ans[1] ? '順序反了：屬名在前、種小名在後。' : '這不是' + R.name + '的學名，再想想。');
        }
      });
    }
    render();
  }

  /* ---------- 檢索表岔路：拿著標本卡，一步一步選路 ---------- */
  function keyWalk(el, key, specimens, onDone){
    var queue = P3.shuffle(specimens), cur, node, trail, finished = 0;
    function next(){
      if(!queue.length){ el.innerHTML = '<div class="fb ok">○ ' + specimens.length + ' 張標本卡都找到名字了！這就是<b>二分檢索表</b>的用法：每一步只比較一組相對的特徵。</div>'; if(onDone) onDone(); return; }
      cur = queue.shift(); node = '1'; trail = []; render();
    }
    function render(){
      var n = key[node];
      el.innerHTML = '<div class="key"><div class="spec">' + (cur.icon ? '<span class="cut">' + cur.icon + '</span>' : '') + '<div><span class="dim" style="font-size:.8rem">標本卡 ' + (finished + 1) + ' / ' + specimens.length + '</span><br><b>' + cur.name + '</b><div style="font-size:.88rem">' + cur.desc + '</div></div></div>' +
        '<div class="step">第 ' + node + ' 組：哪一條符合這張標本卡？</div>' +
        '<div class="fork"><button type="button" data-k="a"><b>' + node + 'a</b>' + n.a[0] + '</button><button type="button" data-k="b"><b>' + node + 'b</b>' + n.b[0] + '</button></div>' +
        '<div class="trail">' + trail.map(function(t){ return '<span>' + t + '</span>'; }).join('→') + '</div><div class="fb" aria-live="polite"></div></div>';
      el.querySelectorAll('.fork button').forEach(function(b){
        b.addEventListener('click', function(){
          var k = b.getAttribute('data-k'), go = n[k][1], right = cur.path[node] === k;
          var fb = el.querySelector('.fb');
          if(!right){ b.classList.remove('ng'); void b.offsetWidth; b.classList.add('ng'); P3.sound.play('ng'); fb.className = 'fb ng'; fb.textContent = '✕ 被紙門彈回來了！' + (cur.why && cur.why[node] ? cur.why[node] : '再看一次標本卡的特徵。'); return; }
          P3.sound.play('paper'); trail.push(node + k);
          if(key[go]){ node = go; render(); }
          else { finished++; P3.sound.play('ok'); fb.className = 'fb ok'; el.querySelector('.fork').innerHTML = '<div class="fb ok" style="grid-column:1/-1">○ 走到終點：<b>' + go + '</b>！標籤貼回去了。</div>'; setTimeout(next, 1500); }
        });
      });
    }
    next();
  }


  /* ---------- 是非印章：一句一句判斷，蓋 ○ 或 ✕；答錯的句子會排到後面再考一次 ---------- */
  function tf(el, items, onDone){
    var queue = P3.shuffle(items), total = items.length, right = 0, miss = 0;
    function render(){
      if(!queue.length){ el.innerHTML = '<div class="fb ok">○ ' + total + ' 句都判斷正確了！' + (miss ? '（中途錯了 ' + miss + ' 次，錯的觀念要記得）' : '一次全對！') + '</div>'; if(onDone) onDone(miss); return; }
      var it = queue[0];
      el.innerHTML = '<div class="tf"><div class="dim" style="font-size:.8rem">第 ' + (right + 1) + ' / ' + total + ' 句</div><p class="tf-q">' + it.t + '</p>' +
        '<div class="tf-btns"><button type="button" class="stamp o" data-v="1" aria-label="正確">○</button><button type="button" class="stamp x" data-v="0" aria-label="錯誤">✕</button></div>' +
        '<div class="fb" aria-live="polite">這句話對嗎？蓋上 ○ 或 ✕ 印章。</div></div>';
      el.querySelectorAll('.stamp').forEach(function(b){
        b.addEventListener('click', function(){
          if(el._lock) return; el._lock = true;
          var ok = (b.getAttribute('data-v') === '1') === !!it.a, fb = el.querySelector('.fb');
          b.classList.add(ok ? 'ok' : 'ng'); P3.sound.play(ok ? 'stick' : 'ng');
          fb.className = 'fb ' + (ok ? 'ok' : 'ng');
          fb.innerHTML = (ok ? '○ 判斷正確！' : '✕ 判斷錯了，這句話是' + (it.a ? '「對的」' : '「錯的」') + '。') + (it.why ? '<br>' + it.why : '');
          queue.shift(); if(ok) right++; else { miss++; queue.push(it); }
          var nx = document.createElement('button'); nx.type = 'button'; nx.className = 'btn small mt'; nx.textContent = queue.length ? '▶ 下一句' : '▶ 完成';
          fb.after(nx); nx.focus({ preventScroll:true });
          nx.addEventListener('click', function(){ el._lock = false; render(); });
        });
      });
    }
    render();
  }

  window.P3U = { tf:tf, dragDrop:dragDrop, initQuests:initQuests, finale:finale, classify:classify, ladder:ladder, sciName:sciName, keyWalk:keyWalk, refreshMini:refreshMini, overlay:overlay, closeOv:closeOv };
})();
