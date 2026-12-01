/* =========================================================
   下冊 第3章 形形色色的生物｜紙劇場島 — 原創紙片素材（PAPER）
   所有角色、地點、貼紙都由本程式繪製成 SVG，全部是原創設計，
   沒有使用任何既有遊戲的角色、名稱、道具、圖片或音樂。
   用法：PAPER.svg('qingge', 120, { mood:'wow', cls:'sway', label:'清哥' })
   ========================================================= */
(function(){
  'use strict';
  var INK = '#3B2F2A';
  var uid = 0;

  function shadow(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .16) + '" fill="#3B2F2A" opacity=".16"/>'; }
  function eyes(x1, x2, y, r, mood){
    if(mood === 'oops') return '<path d="M' + (x1 - r) + ' ' + y + ' l' + r * 2 + ' 0 M' + (x2 - r) + ' ' + y + ' l' + r * 2 + ' 0" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    var e = function(x){ return '<ellipse class="eye" cx="' + x + '" cy="' + y + '" rx="' + r * .8 + '" ry="' + r + '" fill="' + INK + '"/><circle cx="' + (x + r * .3) + '" cy="' + (y - r * .35) + '" r="' + r * .32 + '" fill="#fff"/>'; };
    return e(x1) + e(x2);
  }
  function mouth(cx, cy, mood, w){
    w = w || 8;
    if(mood === 'wow') return '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="' + w * .45 + '" ry="' + w * .6 + '" fill="#8E2F25"/>';
    if(mood === 'oops') return '<path d="M' + (cx - w) + ' ' + (cy + 4) + ' q' + w + ' -6 ' + w * 2 + ' 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    return '<path d="M' + (cx - w) + ' ' + cy + ' q' + w + ' ' + w + ' ' + w * 2 + ' 0" stroke="' + INK + '" stroke-width="2.6" fill="#E9806E" stroke-linecap="round"/>';
  }
  function blush(x1, x2, y){ return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="5.5" ry="3.2" fill="#F28C8C" opacity=".55"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="5.5" ry="3.2" fill="#F28C8C" opacity=".55"/>'; }
  /* 紙膠帶小片 */
  function tape(x, y, w, h, rot){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#FFE9A8" opacity=".85" transform="rotate(' + (rot || -8) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')"/>'; }

  var S = {};

  /* ---------- 主角：清哥（會翻面的筆記本紙精靈，夾著迴紋針、耳朵上夾鉛筆、拿放大鏡） ---------- */
  S.qingge = function(o){
    var m = o.mood;
    var lines = '';
    for(var y = 56; y <= 104; y += 10) lines += '<line x1="33" y1="' + y + '" x2="87" y2="' + y + '" stroke="#9DC3E6" stroke-width="1.4"/>';
    return { vb:'0 0 120 140', inner:
      shadow(60, 134, 34) +
      /* 腳 */
      '<path d="M50 112 L46 128 M70 112 L74 128" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="43" cy="130" rx="8" ry="4.5" fill="#E8613C"/><ellipse cx="77" cy="130" rx="8" ry="4.5" fill="#E8613C"/>' +
      /* 左手 */
      '<path d="M31 80 Q20 86 16 96" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="15" cy="98" r="5" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2"/>' +
      /* 身體：一張摺角的筆記紙 */
      '<path d="M30 36 Q30 30 36 30 H76 L90 44 V110 Q90 116 84 116 H36 Q30 116 30 110 Z" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.4"/>' +
      lines + '<line x1="40" y1="34" x2="40" y2="113" stroke="#E58B8B" stroke-width="1.6"/>' +
      '<path d="M76 30 V40 Q76 44 80 44 H90 Z" fill="#E6DCC6" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      /* 迴紋針天線 */
      '<path d="M48 42 V16 a6 6 0 0 1 12 0 V36 a3.2 3.2 0 0 1 -6.4 0 V20" stroke="#8C9AA6" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      /* 耳朵上的鉛筆 */
      '<g transform="rotate(-28 28 46)"><rect x="14" y="42" width="26" height="7" rx="1.5" fill="#F7C548" stroke="' + INK + '" stroke-width="1.6"/><path d="M40 42 L48 45.5 L40 49 Z" fill="#F3D9B1" stroke="' + INK + '" stroke-width="1.4"/><rect x="10" y="42" width="5" height="7" fill="#E58B8B" stroke="' + INK + '" stroke-width="1.4"/></g>' +
      /* 臉 */
      eyes(52, 70, 66, 5.4, m) + blush(46, 76, 76) + mouth(61, 78, m, 7) +
      /* 右手拿放大鏡 */
      '<path d="M89 82 Q98 80 102 72" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<line x1="103" y1="70" x2="97" y2="80" stroke="#8C6239" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="108" cy="60" r="10" fill="#CFE8F7" fill-opacity=".85" stroke="#8C6239" stroke-width="3.5"/><path d="M103 56 q3 -4 7 -3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'
    };
  };

  /* ---------- 夥伴：籤籤（標籤貼紙摺成的小鳥） ---------- */
  S.qianqian = function(o){
    var m = o.mood;
    return { vb:'0 0 120 120', inner:
      shadow(58, 112, 30) +
      '<path d="M48 96 L44 108 M64 96 L68 108" stroke="#E8913C" stroke-width="3.5" stroke-linecap="round"/>' +
      /* 尾巴：撕開的貼紙底紙 */
      '<path d="M22 70 Q4 60 8 42 Q18 54 30 56 Z" fill="#fff" stroke="#C9BFA8" stroke-width="2"/>' +
      /* 身體：圓角標籤 */
      '<rect x="22" y="34" width="72" height="62" rx="16" fill="#F7C548" stroke="' + INK + '" stroke-width="2.4" transform="rotate(-6 58 65)"/>' +
      '<circle cx="84" cy="44" r="4" fill="#FFFEF6" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M84 40 Q92 22 104 20" stroke="#E8613C" stroke-width="2" fill="none"/>' +
      /* 翅膀：小吊牌 */
      '<path d="M34 70 L52 62 L60 74 L42 84 Z" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2"/><text x="47" y="77" font-size="8" font-weight="700" fill="#E8613C" text-anchor="middle" transform="rotate(-24 47 74)">Aa</text>' +
      /* 嘴 */
      '<path d="M92 58 L108 62 L92 68 Z" fill="#E8913C" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      eyes(68, 82, 54, 4.4, m) + '<ellipse cx="86" cy="66" rx="4.5" ry="2.6" fill="#F28C8C" opacity=".6"/>' +
      (m === 'wow' ? '<ellipse cx="96" cy="64" rx="2.5" ry="3" fill="#8E2F25"/>' : '')
    };
  };

  /* ---------- 導師：卷卷館長（卷軸捲成的貓頭鷹，戴單片眼鏡） ---------- */
  S.juanjuan = function(o){
    var m = o.mood, belly = '';
    for(var y = 84; y <= 108; y += 8) belly += '<line x1="46" y1="' + y + '" x2="74" y2="' + y + '" stroke="#B08A55" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>';
    return { vb:'0 0 120 132', inner:
      shadow(60, 126, 36) +
      '<path d="M50 118 v8 M70 118 v8" stroke="#E8913C" stroke-width="4" stroke-linecap="round"/>' +
      /* 身體：攤開的卷軸 */
      '<rect x="28" y="30" width="64" height="90" rx="14" fill="#EBD3A5" stroke="' + INK + '" stroke-width="2.4"/>' +
      /* 上方卷軸＝耳羽 */
      '<rect x="20" y="22" width="80" height="16" rx="8" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="20" cy="30" r="9" fill="#B08A55" stroke="' + INK + '" stroke-width="2.2"/><circle cx="20" cy="30" r="3.5" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<circle cx="100" cy="30" r="9" fill="#B08A55" stroke="' + INK + '" stroke-width="2.2"/><circle cx="100" cy="30" r="3.5" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      belly +
      /* 翅膀 */
      '<path d="M28 70 Q12 86 22 106 Q30 96 30 84 Z" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M92 70 Q108 86 98 106 Q90 96 90 84 Z" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.2"/>' +
      /* 大眼睛 */
      '<circle cx="47" cy="56" r="12" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.2"/><circle cx="73" cy="56" r="12" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.2"/>' +
      (m === 'oops' ? '<path d="M41 57 h12 M67 57 h12" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
        : '<circle cx="48" cy="57" r="5" fill="' + INK + '"/><circle cx="74" cy="57" r="5" fill="' + INK + '"/><circle cx="50" cy="55" r="1.8" fill="#fff"/><circle cx="76" cy="55" r="1.8" fill="#fff"/>') +
      /* 單片眼鏡＋鏈子 */
      '<circle cx="73" cy="56" r="14.5" fill="none" stroke="#D9A21B" stroke-width="3"/><path d="M86 62 Q94 80 88 96" stroke="#D9A21B" stroke-width="1.6" fill="none" stroke-dasharray="2 2"/>' +
      '<path d="M54 68 L60 78 L66 68 Z" fill="#E8913C" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      (m === 'wow' ? '<circle cx="60" cy="84" r="3" fill="#8E2F25"/>' : '')
    };
  };

  /* ---------- 搗蛋鬼：亂貼怪（一團透明膠帶球，身上黏滿貼錯的標籤） ---------- */
  S.luantie = function(o){
    var m = o.mood;
    return { vb:'0 0 120 120', inner:
      shadow(60, 112, 34) +
      '<circle cx="60" cy="62" r="42" fill="#D7EAF3" fill-opacity=".9" stroke="#8FB3C6" stroke-width="2.4"/>' +
      '<path d="M22 50 Q60 30 98 52 M20 72 Q60 92 100 70 M40 24 Q30 62 46 100 M80 24 Q92 62 74 102" stroke="#A9C9DA" stroke-width="7" fill="none" opacity=".75"/>' +
      '<path d="M30 40 q8 -10 18 -12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>' +
      /* 貼錯的標籤 */
      '<g transform="rotate(-18 30 84)"><rect x="12" y="76" width="34" height="16" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><text x="29" y="88" font-size="10" font-weight="700" text-anchor="middle" fill="#E8613C">？？</text></g>' +
      '<g transform="rotate(22 92 86)"><rect x="76" y="78" width="32" height="15" rx="3" fill="#F7C548" stroke="' + INK + '" stroke-width="1.6"/><text x="92" y="89" font-size="10" font-weight="700" text-anchor="middle" fill="' + INK + '">×</text></g>' +
      '<g transform="rotate(10 86 30)"><rect x="74" y="22" width="26" height="13" rx="3" fill="#9FD3A8" stroke="' + INK + '" stroke-width="1.6"/></g>' +
      /* 臉：歪歪的眼睛、調皮笑 */
      '<circle cx="48" cy="58" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="49" cy="59" r="2.6" fill="' + INK + '"/>' +
      '<circle cx="72" cy="55" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="70" cy="56" r="3.2" fill="' + INK + '"/>' +
      (m === 'oops' ? '<path d="M50 76 q10 -8 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        : '<path d="M46 72 q14 12 28 -2" stroke="' + INK + '" stroke-width="2.6" fill="#fff" stroke-linecap="round"/><path d="M54 76 v4 M62 76 v4" stroke="' + INK + '" stroke-width="1.6"/>')
    };
  };

  /* ---------- 客串：小泡泡（第1章角色的紙偶版，下面有竹籤） ---------- */
  S.pao = function(o){
    var m = o.mood;
    return { vb:'0 0 120 140', inner:
      '<rect x="57" y="100" width="6" height="38" rx="2" fill="#C9A46A" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M60 30 C90 28 104 48 102 72 C100 96 82 106 60 106 C36 106 18 96 18 72 C18 46 32 32 60 30Z" fill="#6CC07A" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="82" cy="88" r="8" fill="#8A5BC4" stroke="' + INK + '" stroke-width="1.6"/>' +
      eyes(47, 73, 62, 5.4, m) + blush(38, 82, 74) + mouth(60, 72, m, 8) +
      '<path d="M36 36 L60 8 L82 34 Z" fill="#F7C548" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><circle cx="60" cy="9" r="4.5" fill="#E86A5C" stroke="' + INK + '" stroke-width="1.6"/>' +
      tape(52, 98, 16, 9, 6)
    };
  };
  /* ---------- 客串：波吉博士（紙偶版顯微鏡博士） ---------- */
  S.pogi = function(o){
    return { vb:'0 0 120 140', inner:
      '<rect x="57" y="110" width="6" height="28" rx="2" fill="#C9A46A" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<rect x="28" y="92" width="64" height="22" rx="6" fill="#B98A55" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<rect x="40" y="56" width="15" height="40" rx="4" fill="#8C6239" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="30" y="64" width="60" height="11" rx="3" fill="#B98A55" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="56" y="18" width="22" height="44" rx="6" fill="#5AB4E5" stroke="' + INK + '" stroke-width="2.2" transform="rotate(14 67 40)"/>' +
      '<rect x="62" y="4" width="16" height="18" rx="4" fill="#2F86B8" stroke="' + INK + '" stroke-width="2" transform="rotate(14 70 13)"/>' +
      '<circle cx="66" cy="38" r="10" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      (o.mood === 'oops' ? '<path d="M61 38 h10" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="66" cy="38" r="4" fill="' + INK + '"/><circle cx="67.5" cy="36.5" r="1.4" fill="#fff"/>') +
      '<circle cx="47" cy="70" r="4.5" fill="#F7C548" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M54 104 q6 5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    };
  };

  /* ---------- 地點圖示：迷你紙舞台（拱形布幕＋裡面的主角道具） ---------- */
  function stage(color, inside){
    return '<path d="M14 108 V34 Q60 6 106 34 V108 Z" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M22 104 V40 Q60 18 98 40 V104 Z" fill="' + color + '" opacity=".16"/>' + inside +
      '<path d="M14 34 Q30 54 20 108 H14 Z M106 34 Q90 54 100 108 H106 Z" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M14 34 Q60 6 106 34 Q96 42 84 34 Q72 44 60 34 Q48 44 36 34 Q24 42 14 34 Z" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="8" y="104" width="104" height="10" rx="3" fill="#C9A46A" stroke="' + INK + '" stroke-width="2"/>';
  }
  S.st_fossil = function(){ /* 3-1 化石：三葉蟲與菊石 */
    return { vb:'0 0 120 120', inner: stage('#C98A3A',
      '<ellipse cx="60" cy="74" rx="20" ry="26" fill="#D9C3A0" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M48 58 q12 -8 24 0 M44 68 h32 M42 78 h36 M44 88 h32 M50 96 h20 M60 50 v48" stroke="' + INK + '" stroke-width="1.8" fill="none"/>' +
      '<circle cx="54" cy="56" r="2.4" fill="' + INK + '"/><circle cx="66" cy="56" r="2.4" fill="' + INK + '"/>') };
  };
  S.st_label = function(){ /* 3-2 命名與分類：吊牌 */
    return { vb:'0 0 120 120', inner: stage('#E8613C',
      '<path d="M40 60 L70 52 L84 84 L54 92 Z" fill="#F7C548" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="64" r="4" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><path d="M48 62 Q40 46 52 40" stroke="' + INK + '" stroke-width="1.8" fill="none"/>' +
      '<text x="66" y="80" font-size="12" font-style="italic" font-weight="700" fill="' + INK + '" text-anchor="middle" transform="rotate(-15 66 76)">Aa</text>') };
  };
  S.st_drop = function(){ /* 3-3 原核與原生：水滴裡的草履蟲 */
    return { vb:'0 0 120 120', inner: stage('#2FA3B5',
      '<path d="M60 44 Q80 70 80 82 A20 20 0 0 1 40 82 Q40 70 60 44 Z" fill="#CFEFF3" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<ellipse cx="60" cy="82" rx="12" ry="6" fill="#9FD3A8" stroke="' + INK + '" stroke-width="1.6" transform="rotate(-20 60 82)"/>' +
      '<path d="M48 84 l-3 2 M50 79 l-3 -2 M70 80 l3 -2 M72 85 l3 2" stroke="' + INK + '" stroke-width="1.4"/>') };
  };
  S.st_spore = function(){ /* 3-4 真菌：寫實的香菇（褐色菌傘），孢子飄散 */
    return { vb:'0 0 120 120', inner: stage('#8D6BC2',
      '<path d="M54 76 Q52 92 50 100 H70 Q68 92 66 76 Z" fill="#F3E6CF" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M34 78 Q36 52 60 50 Q84 52 86 78 Q60 70 34 78 Z" fill="#8C5A35" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M44 66 q4 -6 10 -8 M70 60 q6 2 8 8" stroke="#B98A55" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="34" cy="56" r="2" fill="#8D6BC2"/><circle cx="88" cy="50" r="2" fill="#8D6BC2"/><circle cx="80" cy="42" r="1.6" fill="#8D6BC2"/><circle cx="40" cy="46" r="1.6" fill="#8D6BC2"/>') };
  };
  S.st_plant = function(){ /* 3-5 植物：蕨葉 */
    var leaves = '';
    for(var i = 0; i < 5; i++){ var y = 54 + i * 9, w = 16 - i * 2.2; leaves += '<path d="M60 ' + y + ' q-' + w + ' -2 -' + (w + 4) + ' 6 q' + (w - 2) + ' 2 ' + (w + 4) + ' -6 Z M60 ' + y + ' q' + w + ' -2 ' + (w + 4) + ' 6 q-' + (w - 2) + ' 2 -' + (w + 4) + ' -6 Z" fill="#4FA36B" stroke="' + INK + '" stroke-width="1.4"/>'; }
    return { vb:'0 0 120 120', inner: stage('#4FA36B',
      '<path d="M60 102 V50 q0 -8 6 -8" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + leaves) };
  };
  S.st_animal = function(){ /* 3-6 動物：魚與鳥的剪影 */
    return { vb:'0 0 120 120', inner: stage('#3E7CC9',
      '<path d="M36 82 Q50 66 66 76 L78 68 L76 82 L78 96 L66 88 Q50 98 36 82 Z" fill="#3B2F2A"/>' +
      '<path d="M52 56 q8 -8 16 -2 q6 -8 14 -4 q-6 2 -8 8 q-10 4 -22 -2 Z" fill="#3B2F2A"/>') };
  };
  /* 複習與延伸地點 */
  S.sp_lab = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<rect x="18" y="82" width="84" height="22" rx="4" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.2"/><path d="M26 104 v8 M94 104 v8" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M44 40 h14 v14 l12 24 a4 4 0 0 1 -4 6 h-26 a4 4 0 0 1 -4 -6 l12 -24 Z" fill="#CFEFF3" stroke="' + INK + '" stroke-width="2.2"/><path d="M38 72 h28" stroke="#2FA3B5" stroke-width="5"/>' +
      '<circle cx="84" cy="62" r="12" fill="#CFE8F7" stroke="#8C6239" stroke-width="3.5"/><line x1="76" y1="72" x2="68" y2="82" stroke="#8C6239" stroke-width="5" stroke-linecap="round"/>' };
  };
  S.sp_scroll = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<rect x="26" y="30" width="68" height="70" fill="#F3E6CF" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<rect x="18" y="22" width="84" height="12" rx="6" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.2"/><rect x="18" y="96" width="84" height="12" rx="6" fill="#C9A46A" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M36 48 h48 M36 60 h40 M36 72 h46 M36 84 h30" stroke="#B08A55" stroke-width="3" stroke-linecap="round"/>' };
  };
  S.sp_tree = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<path d="M20 26 h38 q2 0 2 4 V104 q-2 -4 -6 -4 H20 Z M100 26 h-38 q-2 0 -2 4 V104 q2 -4 6 -4 H100 Z" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M40 88 V70 M40 70 L30 56 M40 70 L50 56 M80 88 V64 M80 64 L72 50 M80 64 L88 50 M80 72 L94 62" stroke="#4FA36B" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="30" cy="54" r="5" fill="#E8613C"/><circle cx="50" cy="54" r="5" fill="#F7C548"/><circle cx="72" cy="48" r="5" fill="#2FA3B5"/><circle cx="88" cy="48" r="5" fill="#8D6BC2"/><circle cx="94" cy="60" r="5" fill="#3E7CC9"/>' };
  };
  S.sp_challenge = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<path d="M44 20 L52 58 M76 20 L68 58" stroke="#E8613C" stroke-width="10"/>' +
      '<circle cx="60" cy="74" r="26" fill="#F7C548" stroke="' + INK + '" stroke-width="2.4"/><circle cx="60" cy="74" r="18" fill="none" stroke="#C9961C" stroke-width="3" stroke-dasharray="4 3"/>' +
      '<text x="60" y="81" font-size="20" font-weight="700" text-anchor="middle" fill="' + INK + '">★</text>' };
  };
  S.sp_mend = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<rect x="22" y="36" width="56" height="64" rx="4" fill="#FFFEF6" stroke="' + INK + '" stroke-width="2.2" transform="rotate(-6 50 68)"/>' +
      '<path d="M30 60 l14 6 l-6 10 l16 4" stroke="#E58B8B" stroke-width="2" fill="none" stroke-dasharray="3 3"/>' +
      '<rect x="40" y="64" width="40" height="12" fill="#FFE9A8" opacity=".9" transform="rotate(20 60 70)"/>' +
      '<circle cx="90" cy="38" r="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="38" r="6" fill="#E6DCC6"/>' };
  };
  S.sp_park = function(){
    var spokes = '';
    for(var i = 0; i < 8; i++){ var a = i * Math.PI / 4, x = 60 + Math.cos(a) * 30, y = 52 + Math.sin(a) * 30; spokes += '<line x1="60" y1="52" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + (x - 6).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" width="12" height="10" rx="2" fill="' + ['#E8613C', '#F7C548', '#2FA3B5', '#4FA36B'][i % 4] + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<circle cx="60" cy="52" r="30" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + spokes +
      '<path d="M60 52 L42 104 M60 52 L78 104" stroke="' + INK + '" stroke-width="3"/><circle cx="60" cy="52" r="5" fill="#E36FA0" stroke="' + INK + '" stroke-width="1.6"/>' };
  };
  S.sp_director = function(){
    return { vb:'0 0 120 120', inner: shadow(60, 110, 38) +
      '<rect x="24" y="52" width="72" height="48" rx="4" fill="#3B2F2A"/><path d="M24 52 L30 34 L96 40 L92 52 Z" fill="#fff" stroke="#3B2F2A" stroke-width="2.2"/>' +
      '<path d="M40 36 l-6 16 M56 37 l-6 16 M72 38 l-6 15 M88 40 l-5 12" stroke="#3B2F2A" stroke-width="5"/>' +
      '<text x="60" y="84" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">3-1</text>' };
  };

  /* ---------- 貼紙徽章（白邊＋右下角翹起） ---------- */
  S.sticker = function(o){
    var c = o.color || '#E8613C', t = o.text || '★';
    return { vb:'0 0 100 100', inner:
      '<path d="M50 6 L61 16 L76 13 L80 28 L94 35 L88 50 L94 65 L80 72 L76 87 L61 84 L50 94 L39 84 L24 87 L20 72 L6 65 L12 50 L6 35 L20 28 L24 13 L39 16 Z" fill="#fff" stroke="#D8CDB8" stroke-width="1.5"/>' +
      '<path d="M50 14 L59 22 L71 20 L74 32 L86 38 L81 50 L86 62 L74 68 L71 80 L59 78 L50 86 L41 78 L29 80 L26 68 L14 62 L19 50 L14 38 L26 32 L29 20 L41 22 Z" fill="' + c + '"/>' +
      '<circle cx="50" cy="50" r="22" fill="#fff" fill-opacity=".22"/>' +
      '<text x="50" y="' + (t.length > 1 ? 57 : 59) + '" font-size="' + (t.length > 1 ? 20 : 26) + '" font-weight="700" text-anchor="middle" fill="#fff" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + t + '</text>' +
      '<path d="M74 87 L80 72 L94 65 Q86 84 74 87 Z" fill="#F3EBDA" stroke="#D8CDB8" stroke-width="1.2"/>'
    };
  };

  /* ---------- 首頁：紙劇場島（攤開的立體書） ---------- */
  function islandMap(){
    var W = 1000, H = 640, s = '';
    s += '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" style="width:100%;height:100%;display:block">';
    s += '<defs><linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".47" stop-color="#000" stop-opacity=".14"/><stop offset=".5" stop-color="#000" stop-opacity=".22"/><stop offset=".53" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>' +
         '<pattern id="sea" width="60" height="22" patternUnits="userSpaceOnUse"><path d="M0 14 q15 -10 30 0 t30 0" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none"/></pattern></defs>';
    /* 書皮與書頁 */
    s += '<rect x="6" y="10" width="988" height="624" rx="22" fill="#9C5B3B"/>';
    s += '<path d="M24 24 Q260 8 498 30 V620 Q260 600 24 616 Z" fill="#FBF6EA"/><path d="M502 30 Q740 8 976 24 V616 Q740 600 502 620 Z" fill="#FBF6EA"/>';
    /* 海（剪紙波浪邊） */
    s += '<path d="M40 70 Q260 50 498 72 V604 Q260 588 40 600 Z M502 72 Q740 50 960 70 V600 Q740 588 502 604 Z" fill="#8CCBE0"/>';
    s += '<path d="M40 70 Q260 50 498 72 V604 Q260 588 40 600 Z M502 72 Q740 50 960 70 V600 Q740 588 502 604 Z" fill="url(#sea)"/>';
    /* 島（兩層紙板，前層錯開形成厚度） */
    var isl = 'M110 210 Q140 120 280 130 Q420 96 520 128 Q660 100 800 136 Q920 150 900 270 Q940 380 880 470 Q820 560 640 540 Q520 580 380 548 Q220 566 140 480 Q70 400 110 300 Z';
    s += '<path d="' + isl + '" fill="#C9A46A" transform="translate(6 10)"/>';
    s += '<path d="' + isl + '" fill="#BFE0A6" stroke="#3B2F2A" stroke-width="2.5"/>';
    s += '<path d="M190 250 Q320 200 470 240 Q560 220 640 250" stroke="#E9DFC6" stroke-width="40" fill="none" stroke-linecap="round" opacity=".7"/>';
    /* 路徑（虛線） */
    s += '<path d="M150 230 C260 170 330 250 420 210 S600 180 700 220 S860 260 850 330 S700 420 600 410 S420 460 330 430 S170 380 180 330" stroke="#9C5B3B" stroke-width="5" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>';
    /* 紙樹、紙雲 */
    function tree(x, y, c){ return '<g><rect x="' + (x - 3) + '" y="' + y + '" width="6" height="18" fill="#8C6239"/><path d="M' + (x - 16) + ' ' + (y + 4) + ' L' + x + ' ' + (y - 30) + ' L' + (x + 16) + ' ' + (y + 4) + ' Z" fill="' + c + '" stroke="#3B2F2A" stroke-width="1.6"/></g>'; }
    s += tree(250, 300, '#4FA36B') + tree(275, 312, '#6CC07A') + tree(760, 290, '#4FA36B') + tree(620, 480, '#6CC07A') + tree(470, 330, '#4FA36B') + tree(500, 340, '#6CC07A');
    function cloud(x, y){ return '<path d="M' + x + ' ' + y + ' q0 -20 22 -18 q10 -16 30 -6 q22 -4 22 18 Z" fill="#fff" stroke="#3B2F2A" stroke-width="1.6"/>'; }
    s += cloud(70, 110) + cloud(850, 104) + cloud(560, 600 - 30);
    /* 中央摺線 */
    s += '<rect x="460" y="20" width="80" height="606" fill="url(#fold)"/>';
    s += '</svg>';
    return s;
  }

  /* ---------- 輸出 ---------- */
  function svg(name, size, o){
    o = o || {};
    if(name === 'island') return islandMap();
    var f = S[name]; if(!f) return '';
    var r = f(o), vb = r.vb.split(' '), w = size || 100, h = Math.round(w * vb[3] / vb[2]);
    var label = o.label ? ' role="img" aria-label="' + o.label + '"' : ' aria-hidden="true"';
    return '<svg class="pp ' + (o.cls || '') + '" viewBox="' + r.vb + '" width="' + w + '" height="' + h + '"' + label + '>' + r.inner + '</svg>';
  }
  window.PAPER = { svg:svg, names:Object.keys(S) };
})();
