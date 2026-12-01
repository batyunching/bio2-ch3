/* =========================================================
   紙片遊樂場：班級排行榜＋遊戲共用小工具（BOARD、GAME）
   雲端：leaderboards/b2ch3-<遊戲>/<班級>/<班級-座號> = { s:分數, at:時間 }
   沒登入（例如在自己電腦雙擊開啟）時只記錄個人最高分。
   ========================================================= */
(function(){
  'use strict';
  function acct(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.user ? BIO_ACCOUNT : null; }
  function db(){ return window.firebase && firebase.database ? firebase.database() : null; }
  function ready(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.ready ? BIO_ACCOUNT.ready.catch(function(){}) : Promise.resolve(); }

  var BOARD = {
    best: function(game){ return P3.store.get('best-' + game, 0); },
    submit: function(game, score){
      score = Math.max(0, Math.min(9999, Math.round(score)));
      var prev = BOARD.best(game), isNew = score > prev;
      if(isNew) P3.store.set('best-' + game, score);
      var plays = P3.store.get('plays', {}); plays[game] = (plays[game] || 0) + 1; P3.store.set('plays', plays);
      return ready().then(function(){
        var A = acct(), D = db(); if(!A || !A.sid || !D || !isNew) return isNew;
        var cls = A.sid.split('-')[0];
        return D.ref('leaderboards/b2ch3-' + game + '/' + cls + '/' + A.sid).set({ s:score, at:firebase.database.ServerValue.TIMESTAMP }).then(function(){ return isNew; }, function(){ return isNew; });
      });
    },
    top: function(game, el, cls){
      el.innerHTML = '<li class="dim">讀取中…</li>';
      return ready().then(function(){
        var A = acct(), D = db(); cls = cls || (A && A.sid ? A.sid.split('-')[0] : '');
        if(!A || !D || !cls){ el.innerHTML = '<li class="dim">登入學生帳號後，就能看到全班排行榜。你的最高分：<b>' + BOARD.best(game) + '</b></li>'; return; }
        return D.ref('leaderboards/b2ch3-' + game + '/' + cls).orderByChild('s').limitToLast(10).get().then(function(s){
          var v = s.val() || {}, ids = Object.keys(v).sort(function(a, b){ return v[b].s - v[a].s; });
          el.innerHTML = ids.length ? ids.map(function(id, i){ var me = A.sid === id; return '<li' + (me ? ' class="me"' : '') + '><span>' + (i === 0 ? '👑 ' : (i + 1) + '. ') + parseInt(id.split('-')[1], 10) + ' 號' + (me ? '（我）' : '') + '</span><b>' + v[id].s + '</b></li>'; }).join('') : '<li class="dim">還沒有人上榜，快來當第一名！</li>';
        }, function(){ el.innerHTML = '<li class="dim">排行榜暫時讀不到（請老師確認資料庫規則）。</li>'; });
      });
    }
  };

  /* 遊戲清單（遊樂場入口頁、徽章都用這份） */
  var GAMES = [
    { id:'keyrun',  href:'keyrun.html',  name:'檢索表岔路跑酷', sub:'3-2、實驗 3-1，複習全章', badge:'g-keyrun',  icon:'sp_tree',  color:'#E8913C', how:'清哥在紙片舞台上奔跑，每個岔路都是檢索表的一題。' },
    { id:'sticker', href:'sticker.html', name:'學名糾錯工坊',   sub:'3-2 命名與分類',         badge:'g-sticker', icon:'st_label', color:'#D9A21B', how:'判斷學名標籤寫得對不對，再說出對在哪裡、錯在哪裡，複習二名法的寫法。' },
    { id:'casting', href:'casting.html', name:'五界舞台選角大會', sub:'3-3～3-6 五界',         badge:'g-casting', icon:'st_drop',  color:'#E36FA0', how:'生物紙偶上台試鏡，把它們送到正確的界舞台。' },
    { id:'popup',   href:'popup.html',   name:'植物立體書闖關', sub:'3-5、實驗 3-2',           badge:'g-popup',   icon:'st_plant', color:'#357A4C', how:'每翻一頁長出一個構造，判斷植物停在哪一頁。' },
    { id:'shadow',  href:'shadow.html',  name:'動物剪影猜猜看', sub:'3-6 動物界',             badge:'g-shadow',  icon:'st_animal',color:'#295B9C', how:'布幕後的剪影慢慢露出線索，越早猜對分數越高。' },
    { id:'bingo',   href:'bingo.html',   name:'形形色色賓果',   sub:'全班一起玩',             badge:'bingo',     icon:'sp_park',  color:'#B54C7B', how:'老師開房間，全班在平板上同時玩關鍵詞賓果。' }
  ];
  function gameInfo(id){ return GAMES.filter(function(g){ return g.id === id; })[0]; }

  /* 遊戲結束：送分數、發徽章、顯示排行榜 */
  function finish(opt){
    var g = gameInfo(opt.game), score = Math.round(opt.score), el = opt.el;
    var badge = P3.BADGE_LIST.filter(function(b){ return b.id === g.badge; })[0];
    var earned = score >= 100 && P3.badges.add(g.badge, badge.name);
    if(score > 0) P3.rewardOnce('game-' + g.id, 15, '第一次玩完「' + g.name + '」');
    el.hidden = false;
    el.innerHTML = '<div class="end-card"><div class="end-score"><span class="dim">本回合分數</span><b>' + score + '</b><span class="dim" id="endBest"></span></div>' +
      '<div class="end-msg"><div id="endTalk"></div>' + (opt.extra || '') +
      '<div class="btns mt"><button class="btn" id="endAgain">▶ 再玩一次</button><a class="btn ghost" href="index.html">◀ 回遊樂場</a></div></div>' +
      (score >= 100 || P3.badges.has(g.badge) ? '<div class="end-badge"><span class="pop-in" style="display:inline-block">' + PAPER.svg('sticker', 96, { color:badge.color, text:badge.text }) + '</span><small>' + badge.name + '</small></div>' : '') + '</div>';
    P3.talk(el.querySelector('#endTalk'), [{ who:opt.who || '卷卷館長', mood:score >= 100 ? 'wow' : 'happy', t:(opt.msg || '') + (earned ? '<br><b>啪！得到「' + badge.name + '」貼紙！</b>' : score < 100 && !P3.badges.has(g.badge) ? '<br>拿到 100 分以上就能得到「' + badge.name + '」貼紙。' : '') }]);
    el.querySelector('#endAgain').addEventListener('click', function(){ el.hidden = true; if(opt.again) opt.again(); });
    BOARD.submit(g.id, score).then(function(isNew){
      var b = el.querySelector('#endBest'); if(b) b.innerHTML = isNew ? '🎉 新的個人紀錄！' : '個人最高分：' + BOARD.best(g.id);
      if(opt.board) BOARD.top(g.id, opt.board);
    });
    el.scrollIntoView({ behavior:'smooth', block:'center' });
  }

  /* 遊戲頁頂端：標題、說明、排行榜 */
  function hero(el, id, extra){
    var g = gameInfo(id);
    el.innerHTML = '<div class="game-hero"><span class="cut gh-ic">' + PAPER.svg(g.icon, 84) + '</span>' +
      '<div><span class="gh-code">紙片遊樂場｜' + g.sub + '</span><h1>' + g.name + '</h1><p>' + (extra || g.how) + '</p></div>' +
      '<div class="gh-board"><h3>班級排行榜</h3><ol class="board" id="lb"></ol></div></div>';
    BOARD.top(id, el.querySelector('#lb'));
    var mh = document.createElement('div'); mh.className = 'bgm-holder'; el.querySelector('.game-hero > div:nth-child(2)').appendChild(mh); P3.bgm.arm(mh);
    return el.querySelector('#lb');
  }

  function lifeHtml(n, max){ var s = ''; for(var k = 0; k < (max || 3); k++) s += '<i class="' + (k < n ? '' : 'lost') + '"></i>'; return '<span class="lives" title="備用標籤">' + s + '</span>'; }

  window.BOARD = BOARD;
  window.GAME = { list:GAMES, info:gameInfo, finish:finish, hero:hero, lifeHtml:lifeHtml };
})();
