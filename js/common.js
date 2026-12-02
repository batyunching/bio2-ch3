/* =========================================================
   下冊 第3章 形形色色的生物｜紙劇場島 — 共用程式（P3）
   每個頁面：<body data-page="home" data-root="./">（games/ 內的頁面 data-root="../"）
   帳號與雲端同步由總入口的 account.js 負責（data-chapter="b2ch3" data-prefix="b2ch3."）
   ========================================================= */
(function(){
  'use strict';
  var PORTAL_URL = 'https://batyunching.github.io/bio/';

  /* ★ 首頁的學生使用教學影片：影片做好後，把 YouTube 影片 ID 填在這裡（例如 'C9_CNaRMflA'）。空白時首頁會顯示「影片準備中」。 */
  var VIDEO_ID = '6PAY9LVNk64';

  /* ---------- 六座舞台與任務：南一版 下冊 第3章 形形色色的生物 ---------- */
  var UNITS = {
    '3-1': { n:1, name:'認識古代的生物',       place:'化石翻頁時光廊', page:'unit3-1.html', icon:'st_fossil', pages:'p.72–75', badge:'化石貼紙' },
    '3-2': { n:2, name:'生物的命名與分類',     place:'標籤博物館',     page:'unit3-2.html', icon:'st_label',  pages:'p.76–81', badge:'標籤貼紙' },
    '3-3': { n:3, name:'原核生物界和原生生物界', place:'顯微水滴劇場',   page:'unit3-3.html', icon:'st_drop',   pages:'p.82–85', badge:'水滴貼紙' },
    '3-4': { n:4, name:'真菌界',               place:'孢子霧谷',       page:'unit3-4.html', icon:'st_spore',  pages:'p.86–87', badge:'孢子貼紙' },
    '3-5': { n:5, name:'植物界',               place:'摺頁植物園',     page:'unit3-5.html', icon:'st_plant',  pages:'p.88–94', badge:'蕨葉貼紙' },
    '3-6': { n:6, name:'動物界',               place:'剪影動物大遊行', page:'unit3-6.html', icon:'st_animal', pages:'p.95–',   badge:'剪影貼紙' }
  };
  var CONCEPTS = [
    { id:'3-1-c1', unit:'3-1', t:'化石怎麼形成' },
    { id:'3-1-c2', unit:'3-1', t:'化石的種類' },
    { id:'3-1-c3', unit:'3-1', t:'地層與化石的先後' },
    { id:'3-1-c4', unit:'3-1', t:'古代的生物' },
    { id:'3-1-c5', unit:'3-1', t:'滅絕與現生生物' },
    { id:'3-2-c1', unit:'3-2', t:'為什麼要分類' },
    { id:'3-2-c2', unit:'3-2', t:'分類階層' },
    { id:'3-2-c3', unit:'3-2', t:'二名法與學名' },
    { id:'3-2-c4', unit:'3-2', t:'二分檢索表' },
    { id:'3-2-c5', unit:'3-2', t:'五界分類總覽' },
    { id:'3-3-c1', unit:'3-3', t:'原核細胞' },
    { id:'3-3-c2', unit:'3-3', t:'細菌和人的關係' },
    { id:'3-3-c3', unit:'3-3', t:'單細胞的原生生物' },
    { id:'3-3-c4', unit:'3-3', t:'藻類' },
    { id:'3-3-c5', unit:'3-3', t:'病毒' },
    { id:'3-4-c1', unit:'3-4', t:'真菌的特徵' },
    { id:'3-4-c2', unit:'3-4', t:'菌絲與孢子' },
    { id:'3-4-c3', unit:'3-4', t:'酵母菌、黴菌、蕈類' },
    { id:'3-4-c4', unit:'3-4', t:'真菌和生活' },
    { id:'3-4-c5', unit:'3-4', t:'有害的真菌' },
    { id:'3-5-c1', unit:'3-5', t:'蘚苔植物' },
    { id:'3-5-c2', unit:'3-5', t:'蕨類植物' },
    { id:'3-5-c3', unit:'3-5', t:'裸子植物' },
    { id:'3-5-c4', unit:'3-5', t:'被子植物' },
    { id:'3-5-c5', unit:'3-5', t:'雙子葉與單子葉' },
    { id:'3-6-c1', unit:'3-6', t:'無脊椎與脊椎動物' },
    { id:'3-6-c2', unit:'3-6', t:'刺絲胞、扁形、軟體、環節動物' },
    { id:'3-6-c3', unit:'3-6', t:'節肢與棘皮動物' },
    { id:'3-6-c4', unit:'3-6', t:'魚類與兩生類' },
    { id:'3-6-c5', unit:'3-6', t:'爬蟲類、鳥類、哺乳類' },
    { id:'3-6-c6', unit:'3-6', t:'脊椎動物五大類比較' }
  ];
  var CARDS = {};
  CONCEPTS.forEach(function(c){ (CARDS[c.unit] = CARDS[c.unit] || []).push(c.id); });
  function unitOf(id){ return id.split('-c')[0]; }

  /* ---------- localStorage（b2ch3. 開頭的資料會由 account.js 同步到雲端） ---------- */
  var PREFIX = 'b2ch3.';
  var store = {
    get: function(key, fallback){
      try{ var v = localStorage.getItem(PREFIX + key); return v === null ? fallback : JSON.parse(v); }
      catch(e){ return fallback; }
    },
    set: function(key, val){ try{ localStorage.setItem(PREFIX + key, JSON.stringify(val)); return true; }catch(e){ return false; } },
    remove: function(key){ try{ localStorage.removeItem(PREFIX + key); }catch(e){} }
  };

  /* ---------- 學習進度 ---------- */
  var progress = {
    done: function(){ return store.get('understood', []); },
    mark: function(id, on){
      var list = progress.done().filter(function(x){ return x !== id; });
      if(on !== false) list.push(id);
      store.set('understood', list);
    },
    isDone: function(id){ return progress.done().indexOf(id) >= 0; },
    unit: function(u){
      var all = CARDS[u] || [], d = progress.done();
      return { done:all.filter(function(id){ return d.indexOf(id) >= 0; }).length, total:all.length };
    },
    total: function(){ var t = 0, n = 0; Object.keys(CARDS).forEach(function(u){ var p = progress.unit(u); t += p.total; n += p.done; }); return { done:n, total:t }; }
  };

  /* ---------- 標籤點數與導覽員等級 ---------- */
  function levelOf(p){ return Math.min(99, Math.floor((1 + Math.sqrt(1 + 8 * p / 30)) / 2)); }
  var tags = {
    pts: function(){ return store.get('tags', 0); },
    lv: function(){ return levelOf(tags.pts()); },
    add: function(n, why){
      var before = tags.lv(), v = tags.pts() + (n || 0);
      store.set('tags', v); paintLv();
      if(why) toast('標籤點數 +' + n + '　' + why);
      if(levelOf(v) > before){ sound.play('lv'); setTimeout(function(){ toast('導覽員等級提升！ LV ' + levelOf(v)); }, 1500); }
      return v;
    }
  };
  function paintLv(){ var el = document.getElementById('lvVal'); if(el) el.textContent = tags.lv(); }
  function rewardOnce(key, n, why){
    var got = store.get('rewards', []);
    if(got.indexOf(key) >= 0) return false;
    got.push(key); store.set('rewards', got); tags.add(n, why); return true;
  }

  /* ---------- 貼紙徽章（15 枚） ---------- */
  var badges = {
    list: function(){ return store.get('badges', []); },
    has: function(id){ return badges.list().indexOf(id) >= 0; },
    add: function(id, name){
      var l = badges.list(); if(l.indexOf(id) >= 0) return false;
      l.push(id); store.set('badges', l); sound.play('win');
      setTimeout(function(){ toast('啪！貼上貼紙：' + name); }, 900);
      return true;
    }
  };
  var BADGE_LIST = [
    { id:'unit-3-1', name:'化石貼紙', how:'3-1 收工挑戰通過', color:'#C98A3A', text:'化' },
    { id:'unit-3-2', name:'標籤貼紙', how:'3-2 收工挑戰通過', color:'#E8613C', text:'名' },
    { id:'unit-3-3', name:'水滴貼紙', how:'3-3 收工挑戰通過', color:'#2FA3B5', text:'滴' },
    { id:'unit-3-4', name:'孢子貼紙', how:'3-4 收工挑戰通過', color:'#8D6BC2', text:'菌' },
    { id:'unit-3-5', name:'蕨葉貼紙', how:'3-5 收工挑戰通過', color:'#4FA36B', text:'植' },
    { id:'unit-3-6', name:'剪影貼紙', how:'3-6 收工挑戰通過', color:'#3E7CC9', text:'動' },
    { id:'lab',      name:'觀察達人', how:'實驗台兩個實驗完成', color:'#8C6239', text:'察' },
    { id:'explore',  name:'卷軸學者', how:'讀完科學漫遊卷軸', color:'#B08A55', text:'卷' },
    { id:'mender',   name:'補紙達人', how:'在補紙小舖補好第一個迷思', color:'#7D6A5C', text:'補' },
    { id:'g-keyrun', name:'岔路高手', how:'檢索表岔路跑酷 100 分以上', color:'#E8913C', text:'岔' },
    { id:'g-sticker',name:'學名大師', how:'學名糾錯工坊 100 分以上', color:'#D9A21B', text:'學' },
    { id:'g-casting',name:'選角導演', how:'五界舞台選角大會 100 分以上', color:'#E36FA0', text:'界' },
    { id:'g-popup',  name:'立體書通', how:'植物立體書闖關 100 分以上', color:'#357A4C', text:'書' },
    { id:'g-shadow', name:'剪影神探', how:'動物剪影猜猜看 100 分以上', color:'#295B9C', text:'影' },
    { id:'bingo',    name:'賓果高手', how:'在形形色色賓果連成一條線', color:'#B54C7B', text:'賓' }
  ];

  /* ---------- 作答紀錄（給補紙小舖與老師的迷思排行） ---------- */
  function record(conceptId, correct, myth, qid, src){
    var m = store.get('mastery', {});
    var r = m[conceptId] || { n:0, ok:0 };
    r.n++; if(correct) r.ok++;
    m[conceptId] = r; store.set('mastery', m);
    var a = store.get('answers', []);
    a.push({ q: qid || '', c: conceptId, ok: correct ? 1 : 0, m: (!correct && myth) ? myth : '', s: src || '', t: Date.now() });
    if(a.length > 600) a = a.slice(a.length - 600);
    store.set('answers', a);
  }
  var wrongBook = {
    list: function(){ return store.get('wrongbook', []); },
    add: function(id){ var l = wrongBook.list(); if(l.indexOf(id) < 0){ l.push(id); store.set('wrongbook', l); } },
    remove: function(id){ store.set('wrongbook', wrongBook.list().filter(function(x){ return x !== id; })); }
  };

  /* ---------- 原創音效（瀏覽器即時合成，預設關閉）：紙張「刷」、貼紙「啪」 ---------- */
  var actx = null;
  var sound = {
    on: function(){ return store.get('sound', false); },
    play: function(kind){
      if(!sound.on()) return;
      try{
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        var t = actx.currentTime;
        if(kind === 'paper' || kind === 'stick'){
          var len = kind === 'paper' ? .2 : .06, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
          for(var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * .45;
          var src = actx.createBufferSource(), f = actx.createBiquadFilter(), g0 = actx.createGain();
          f.type = kind === 'paper' ? 'highpass' : 'lowpass'; f.frequency.value = kind === 'paper' ? 1800 : 900; g0.gain.value = kind === 'paper' ? .22 : .6;
          src.buffer = buf; src.connect(f); f.connect(g0); g0.connect(actx.destination); src.start(t); return;
        }
        var seq = { sel:[[600, .05]], ok:[[587, .08],[880, .14]], ng:[[247, .1],[185, .18]], lv:[[587, .08],[740, .08],[880, .08],[1175, .22]], win:[[698, .1],[880, .1],[1175, .26]], pop:[[380, .07]] }[kind] || [[440, .05]];
        seq.forEach(function(n){
          var o = actx.createOscillator(), g = actx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(n[0], t);
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.14, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + n[1]);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + n[1] + .03); t += n[1];
        });
      }catch(e){}
    }
  };

  /* ---------- 背景音樂（原創，Web Audio 即時合成；遊戲頁使用，可開關） ----------
     輕快的音樂盒旋律：C – Am – F – G 四小節循環，每一輪旋律稍有變化。 */
  var bgm = (function(){
    var playing = false, timerId = 0, nextT = 0, step = 0, master = null, armed = false;
    var BPM = 92, E = 60 / BPM / 2;                      /* 八分音符長度 */
    var CH = [[48, [60, 64, 67, 72]], [45, [57, 60, 64, 69]], [41, [53, 57, 60, 65]], [43, [55, 59, 62, 67]]];
    var PENTA = [0, 2, 4, 7, 9];
    function hz(m){ return 440 * Math.pow(2, (m - 69) / 12); }
    function on(){ return store.get('bgm', true); }
    function note(m, t, dur, vol, type){
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'triangle'; o.frequency.setValueAtTime(hz(m), t);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
    }
    function rnd(n){ var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
    function schedule(){
      while(nextT < actx.currentTime + .25){
        var bar = Math.floor(step / 8), pos = step % 8, ch = CH[bar % 4], round = Math.floor(bar / 4);
        if(pos === 0 || pos === 4) note(ch[0], nextT, E * 3.6, .16, 'sine');                          /* 低音 */
        if(pos === 2 || pos === 6) note(ch[1][(pos / 2 + bar) % 3], nextT, E * 1.6, .045, 'sine');     /* 輕輕的和弦 */
        var r = rnd(bar * 8 + pos + round * 101);
        if(pos % 2 === 0 || r > .62){                                                                  /* 音樂盒旋律 */
          var root = ch[1][0] + 12, p = PENTA[Math.floor(rnd(step * 7 + round) * 5)];
          var m = (pos === 0) ? ch[1][Math.floor(r * 3)] + 12 : root + p - (p > 7 ? 12 : 0);
          note(m, nextT, E * (pos === 0 ? 3 : 1.8), pos === 0 ? .075 : .055, 'triangle');
        }
        if(pos === 3 || pos === 7) note(96, nextT, .05, .012, 'square');                               /* 小小的木魚聲 */
        nextT += E; step++;
      }
    }
    function start(){
      if(playing || !on()) return;
      try{
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if(actx.state === 'suspended') actx.resume();
        if(!master){ master = actx.createGain(); var lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; master.connect(lp); lp.connect(actx.destination); }
        master.gain.cancelScheduledValues(actx.currentTime); master.gain.setValueAtTime(.0001, actx.currentTime); master.gain.exponentialRampToValueAtTime(.5, actx.currentTime + 1.2);
        playing = true; nextT = actx.currentTime + .1; timerId = setInterval(schedule, 60); paintBtn();
      }catch(e){}
    }
    function stop(){
      if(!playing) return; playing = false; clearInterval(timerId);
      try{ master.gain.cancelScheduledValues(actx.currentTime); master.gain.setValueAtTime(master.gain.value, actx.currentTime); master.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + .4); }catch(e){}
      paintBtn();
    }
    function toggle(){ store.set('bgm', !on()); if(on()) start(); else stop(); paintBtn(); toast(on() ? '🎵 背景音樂開啟' : '背景音樂關閉'); }
    function paintBtn(){ document.querySelectorAll('.bgm-btn').forEach(function(b){ b.setAttribute('aria-pressed', on()); b.textContent = on() ? '🎵 音樂：開' : '🔇 音樂：關'; }); }
    /* 遊戲頁呼叫：放一顆開關，第一次點畫面時開始播放（瀏覽器規定要先有點擊） */
    function arm(holder){
      if(holder){ var b = document.createElement('button'); b.type = 'button'; b.className = 'icon-btn bgm-btn'; holder.appendChild(b); b.addEventListener('click', function(e){ e.stopPropagation(); toggle(); }); paintBtn(); }
      if(armed) return; armed = true;
      var kick = function(){ document.removeEventListener('pointerdown', kick); document.removeEventListener('keydown', kick); start(); };
      document.addEventListener('pointerdown', kick); document.addEventListener('keydown', kick);
      document.addEventListener('visibilitychange', function(){ if(document.hidden) stop(); else if(on() && armed) start(); });
    }
    return { on:on, start:start, stop:stop, toggle:toggle, arm:arm, isPlaying:function(){ return playing; } };
  })();

  /* ---------- 對話框（紙偶說話） ----------
     P3.talk(el, [ {who:'清哥', t:'……', mood:'wow'}, … ], onDone) */
  var FACES = { '清哥':'qingge', '籤籤':'qianqian', '卷卷館長':'juanjuan', '亂貼怪':'luantie', '小泡泡':'pao', '波吉博士':'pogi' };
  function talk(el, script, onDone){
    el.classList.add('talk');
    el.innerHTML = '<div class="face"></div><div class="bubble" tabindex="0" role="button" aria-live="polite"><span class="who"></span><span class="say"></span><div class="choice"></div><span class="next" aria-hidden="true">▼ 點一下翻頁</span></div>';
    var face = el.querySelector('.face'), bub = el.querySelector('.bubble'), who = el.querySelector('.who'), say = el.querySelector('.say'), ch = el.querySelector('.choice'), nx = el.querySelector('.next');
    var queue = script.slice(), cur = null, ended = false, lastFace = '';
    function finish(){ nx.style.visibility = 'hidden'; bub.style.cursor = 'default'; if(!ended){ ended = true; if(onDone) onDone(); } }
    function step(){
      if(!queue.length) return finish();
      cur = queue.shift();
      if(cur.run) cur.run();
      var f = cur.face || FACES[cur.who] || '', key = f + (cur.mood || '');
      if(key !== lastFace){
        face.innerHTML = f && window.PAPER ? PAPER.svg(f, 70, { mood:cur.mood }) : '';
        face.classList.remove('flip'); void face.offsetWidth; face.classList.add('flip');
        lastFace = key;
      }
      who.textContent = cur.who || '';
      say.innerHTML = cur.t; sound.play('paper');
      ch.innerHTML = '';
      nx.style.visibility = (cur.choice || !queue.length) ? 'hidden' : '';
      if(!queue.length && !cur.choice) finish();
      if(cur.choice){
        ch.innerHTML = '<ul class="menu">' + cur.choice.map(function(c, i){ return '<li><button type="button" class="btn small" data-i="' + i + '">' + c.t + '</button></li>'; }).join('') + '</ul>';
        ch.querySelectorAll('button').forEach(function(b){
          b.addEventListener('click', function(e){
            e.stopPropagation(); sound.play('sel');
            var c = cur.choice[Number(b.getAttribute('data-i'))]; ch.innerHTML = ''; cur = null;
            if(c.go) c.go();
            queue = (c.say || []).concat(queue); step();
          });
        });
      }
    }
    function advance(){ if(ended || (cur && cur.choice)) return; step(); }
    bub.addEventListener('click', function(e){ if(e.target.closest('button, a')) return; advance(); });
    bub.addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && e.target === bub){ e.preventDefault(); advance(); } });
    step();
  }

  /* ---------- 導覽列 ---------- */
  var NAV = [
    { page:'home',     href:'index.html',       label:'紙劇場島' },
    { page:'3-1',      href:'unit3-1.html',     label:'3-1 化石翻頁時光廊' },
    { page:'3-2',      href:'unit3-2.html',     label:'3-2 標籤博物館' },
    { page:'3-3',      href:'unit3-3.html',     label:'3-3 顯微水滴劇場' },
    { page:'3-4',      href:'unit3-4.html',     label:'3-4 孢子霧谷' },
    { page:'3-5',      href:'unit3-5.html',     label:'3-5 摺頁植物園' },
    { page:'3-6',      href:'unit3-6.html',     label:'3-6 剪影動物大遊行' },
    { page:'lab',      href:'lab.html',         label:'實驗台' },
    { page:'explore',  href:'explore.html',     label:'科學漫遊卷軸' },
    { page:'mindmap',  href:'mindmap.html',     label:'分類大圖鑑' },
    { page:'quiz',     href:'quiz.html',        label:'挑戰舞台' },
    { page:'analysis', href:'analysis.html',    label:'補紙小舖' },
    { page:'games',    href:'games/index.html', label:'紙片遊樂場' }
  ];
  /* ★ 已開放的頁面（每完成一頁就加進來；沒開放的頁面在選單與地圖上會顯示「製作中」） */
  var READY = ['index.html', 'unit3-1.html', 'unit3-2.html', 'unit3-3.html', 'unit3-4.html', 'unit3-5.html', 'unit3-6.html', 'games/index.html', 'games/keyrun.html', 'games/sticker.html', 'games/casting.html', 'quiz.html', 'analysis.html', 'mindmap.html', 'lab.html', 'explore.html', 'games/popup.html', 'games/shadow.html', 'games/bingo.html', 'teacher.html'];
  function isReady(href){ return READY.indexOf(href) >= 0; }
  function buildNav(){
    var body = document.body, root = body.getAttribute('data-root') || './', current = body.getAttribute('data-page') || '';
    var nav = document.createElement('nav'); nav.className = 'topnav'; nav.setAttribute('aria-label', '主選單');
    nav.innerHTML =
      '<a class="brand" href="' + root + 'index.html">' + (window.PAPER ? PAPER.svg('qingge', 34, { cls:'cut' }) : '') + '<span><small>PAPER THEATER ISLE</small>第3章 形形色色的生物</span></a>' +
      '<button class="icon-btn hamburger" aria-label="開啟選單" aria-expanded="false">☰ 選單</button>' +
      '<div class="links">' + NAV.map(function(n){ return isReady(n.href) ? '<a href="' + root + n.href + '"' + (n.page === current ? ' class="active" aria-current="page"' : '') + '>' + n.label + '</a>' : '<span class="soon" title="製作中">' + n.label + '</span>'; }).join('') + '</div>' +
      '<div class="tools">' +
        '<span class="icon-btn" style="display:inline-flex;align-items:center;cursor:default" title="導覽員等級（完成任務可得標籤點數）">LV <b id="lvVal" style="margin-left:4px">' + tags.lv() + '</b></span>' +
        '<button class="icon-btn" id="btnSound" title="音效（預設關閉）" aria-pressed="false">♪ 音效</button>' +
        '<button class="icon-btn" id="btnSize" title="字級：標準／大／特大">字級 <span id="sizeVal"></span></button>' +
        '<button class="icon-btn" id="btnMotion" title="關閉動畫" aria-pressed="false">停止動畫</button>' +
        '<button class="icon-btn" id="btnProjector" title="投影模式（去掉紙張紋理、字放大）" aria-pressed="false">☀ 投影</button>' +
      '</div>';
    body.insertBefore(nav, body.firstChild);
    var ham = nav.querySelector('.hamburger');
    ham.addEventListener('click', function(){ var o = nav.classList.toggle('open'); ham.setAttribute('aria-expanded', o); ham.textContent = o ? '✕ 關閉' : '☰ 選單'; });
    function bindToggle(id, key, cls, msgOn, msgOff){
      var b = nav.querySelector('#' + id);
      function sync(){ b.setAttribute('aria-pressed', !!store.get(key, false)); }
      b.addEventListener('click', function(){
        var on = !store.get(key, false); store.set(key, on);
        if(cls) document.documentElement.classList.toggle(cls, on);
        sync(); sound.play('sel'); toast(on ? msgOn : msgOff);
      });
      sync();
    }
    bindToggle('btnSound', 'sound', null, '♪ 音效開啟', '音效關閉');
    bindToggle('btnMotion', 'noMotion', 'reduce-motion', '動畫已關閉', '動畫已開啟');
    bindToggle('btnProjector', 'projector', 'projector', '☀ 投影模式：字放大、去掉紙張紋理', '已回到平板模式');
    var bs = nav.querySelector('#btnSize'), SZ = ['', '標準', '大', '特大'];
    function syncSize(){ nav.querySelector('#sizeVal').textContent = SZ[store.get('size', 2)]; }
    bs.addEventListener('click', function(){ var n = store.get('size', 2) % 3 + 1; store.set('size', n); applySize(); syncSize(); sound.play('sel'); toast('字級：' + SZ[n]); });
    syncSize();
    if(window.BIO_ACCOUNT && BIO_ACCOUNT.ready) BIO_ACCOUNT.ready.then(function(){
      paintLv(); applySize(); syncSize(); applyFlags();
      if(!BIO_ACCOUNT.isTeacher) return;
      var a = document.createElement('a'); a.href = root + 'teacher.html'; a.textContent = '導演室';
      if(current === 'teacher'){ a.className = 'active'; a.setAttribute('aria-current', 'page'); }
      nav.querySelector('.links').appendChild(a);
    }, function(){});
  }
  function applyFlags(){
    var h = document.documentElement;
    h.classList.toggle('projector', !!store.get('projector', false));
    h.classList.toggle('reduce-motion', !!store.get('noMotion', false));
  }
  function applySize(){ var h = document.documentElement, n = store.get('size', 2); h.classList.remove('size-1', 'size-3'); if(n !== 2) h.classList.add('size-' + n); }
  applyFlags(); applySize();

  /* ---------- 翻頁轉場：進入頁面時，上一頁像立體書一樣翻走；點站內連結時翻回來再換頁 ---------- */
  function motionOff(){ return document.documentElement.classList.contains('reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function pageTurnIn(){
    if(motionOff()) return;
    var pt = document.createElement('div'); pt.className = 'page-turn'; pt.innerHTML = '<i></i>';
    document.body.appendChild(pt); setTimeout(function(){ pt.remove(); }, 800);
  }
  function bindPageTurn(){
    document.addEventListener('click', function(e){
      var a = e.target.closest('a[href]');
      if(!a || e.defaultPrevented || a.target || e.ctrlKey || e.metaKey || e.shiftKey || motionOff()) return;
      var href = a.getAttribute('href');
      if(!href || href.charAt(0) === '#' || /^(https?:|mailto:)/.test(href) || !/\.html(#.*)?$/.test(href)) return;
      e.preventDefault(); sound.play('paper');
      var pt = document.createElement('div'); pt.className = 'page-turn out'; pt.innerHTML = '<i></i>';
      document.body.appendChild(pt);
      setTimeout(function(){ location.href = a.href; }, 420);
    });
  }

  /* ---------- 小工具 ---------- */
  var toastTimer;
  function toast(msg){
    var t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
  }
  function shuffle(arr){ var a = arr.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
  function $(id){ return document.getElementById(id); }

  document.addEventListener('DOMContentLoaded', function(){ buildNav(); pageTurnIn(); bindPageTurn(); });
  window.addEventListener('pageshow', function(e){ if(e.persisted){ var o = document.querySelector('.page-turn.out'); if(o) o.remove(); } });

  window.P3 = {
    PORTAL_URL:PORTAL_URL, VIDEO_ID:VIDEO_ID, READY:READY, isReady:isReady, NAV:NAV, UNITS:UNITS, CONCEPTS:CONCEPTS, CARDS:CARDS, unitOf:unitOf,
    store:store, progress:progress, tags:tags, rewardOnce:rewardOnce, badges:badges, BADGE_LIST:BADGE_LIST,
    record:record, wrongBook:wrongBook, sound:sound, bgm:bgm, talk:talk, toast:toast, shuffle:shuffle, esc:esc, $:$
  };
})();
