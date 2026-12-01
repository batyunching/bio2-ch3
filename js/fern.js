/* 實驗 3-2 蕨類構造圖：紙黏土風格（原創繪製） */
(function(){
  'use strict';
  function f(n){ return Math.round(n * 10) / 10; }

  /* 共用的黏土質感：柔和光影、微微凹凸的邊緣、落在紙上的影子 */
  var DEFS = '<svg aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>' +
    '<filter id="clay" x="-10%" y="-10%" width="120%" height="120%">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/>' +
      '<feDropShadow dx="1.5" dy="2.5" stdDeviation="1.6" flood-color="#3B2F2A" flood-opacity=".28"/>' +
    '</filter>' +
    '<filter id="claySoft"><feDropShadow dx="1" dy="1.6" stdDeviation="1" flood-color="#3B2F2A" flood-opacity=".25"/></filter>' +
    '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .16  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
    '<linearGradient id="gLeaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD08A"/><stop offset=".55" stop-color="#5DAE5F"/><stop offset="1" stop-color="#3F8B47"/></linearGradient>' +
    '<linearGradient id="gLeafBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4E3B5"/><stop offset="1" stop-color="#93C78D"/></linearGradient>' +
    '<linearGradient id="gYoung" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8E08E"/><stop offset="1" stop-color="#6FAE4E"/></linearGradient>' +
    '<linearGradient id="gStem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A97A4E"/><stop offset=".5" stop-color="#8A5C34"/><stop offset="1" stop-color="#5E3C20"/></linearGradient>' +
    '<linearGradient id="gSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A173"/><stop offset="1" stop-color="#A47A4F"/></linearGradient>' +
    '<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F7EE"/><stop offset="1" stop-color="#E4EFE2"/></linearGradient>' +
    '<radialGradient id="gSorus" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#D39A5A"/><stop offset=".6" stop-color="#A2652F"/><stop offset="1" stop-color="#6E401C"/></radialGradient>' +
    '<radialGradient id="gCap" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#F2C27E"/><stop offset=".7" stop-color="#C98A3A"/><stop offset="1" stop-color="#8E5A22"/></radialGradient>' +
    '<radialGradient id="gSpore" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF1C9"/><stop offset="1" stop-color="#D9AE5E"/></radialGradient>' +
  '</defs></svg>';

  /* 二次貝茲曲線上的點與切線 */
  function bez(p0, p1, p2, t){
    var u = 1 - t;
    return { x:u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y:u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
      dx:2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), dy:2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]) };
  }
  /* 一片小羽片（長橢圓、基部稍窄、尖端圓鈍），沿 +x 方向 */
  function pinnaPath(L, W){
    return 'M0 0 C' + f(L * .15) + ' ' + f(-W * .95) + ' ' + f(L * .7) + ' ' + f(-W * 1.05) + ' ' + f(L) + ' ' + f(-W * .15) +
      ' C' + f(L * 1.04) + ' ' + f(W * .25) + ' ' + f(L * .7) + ' ' + f(W * .85) + ' ' + f(L * .2) + ' ' + f(W * .7) + ' Z';
  }
  /* 一片一回羽狀複葉：p0 長在地下莖上，前段是沒有羽片的葉柄，之後羽片互生排在葉軸兩側 */
  function frond(p0, p1, p2, maxL, n, opt){
    opt = opt || {};
    var start = opt.start || .26, s = '', pin = '', rach = 'M' + p0[0] + ' ' + p0[1] + ' Q' + p1[0] + ' ' + p1[1] + ' ' + p2[0] + ' ' + p2[1];
    for(var i = 0; i < n; i++){
      var t = start + (1 - start) * (i / n) * .97, b = bez(p0, p1, p2, t), ang = Math.atan2(b.dy, b.dx) * 180 / Math.PI;
      var k = (t - start) / (1 - start), L = maxL * (k < .18 ? .78 + k * 1.2 : 1 - (k - .18) * .92), W = L * .26;
      [1, -1].forEach(function(side, j){
        var off = j ? .5 / n : 0, bb = off ? bez(p0, p1, p2, Math.min(.99, t + (1 - start) * off * .97)) : b;
        var a = Math.atan2(bb.dy, bb.dx) * 180 / Math.PI + side * 62;
        pin += '<g transform="translate(' + f(bb.x) + ' ' + f(bb.y) + ') rotate(' + f(a) + ')"><path d="' + pinnaPath(L, W) + '" fill="url(#gLeaf)" stroke="#2F6B37" stroke-width="1.1"/>' +
          '<path d="M2 0 Q' + f(L * .5) + ' ' + f(-W * .12) + ' ' + f(L * .9) + ' ' + f(-W * .12) + '" stroke="#C8EBB4" stroke-width="1" fill="none" opacity=".8"/></g>';
      });
    }
    var tip = bez(p0, p1, p2, 1);
    s += '<path d="' + rach + '" stroke="#3E6E33" stroke-width="5.5" fill="none" stroke-linecap="round"/>' +
         '<path d="' + rach + '" stroke="#7DBA5F" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    /* 葉柄基部的褐色鱗片 */
    var sc = '';
    for(var m = 0; m < 6; m++){ var q = bez(p0, p1, p2, .02 + m * .022), r = Math.atan2(q.dy, q.dx) * 180 / Math.PI + (m % 2 ? 50 : -50);
      sc += '<path transform="translate(' + f(q.x) + ' ' + f(q.y) + ') rotate(' + f(r) + ')" d="M0 0 q3 -1 6 0 q-3 1 -6 0" fill="#8A5C34" stroke="#5E3C20" stroke-width=".5"/>'; }
    return '<g filter="url(#clay)">' + s + pin + '<circle cx="' + f(tip.x) + '" cy="' + f(tip.y) + '" r="2.6" fill="#7DBA5F" stroke="#2F6B37"/>' + '</g><g>' + sc + '</g>';
  }

  /* 主圖：剖面，地面以上是葉，地面以下是橫走的地下莖和根 */
  function plant(){
    var G = 300;   /* 地面高度 */
    var s = '<svg viewBox="0 0 600 470" role="img" aria-label="蕨類植物的構造：地下莖橫走在土裡，下方長根，上方長出羽狀複葉和捲曲的幼葉">';
    s += '<rect width="600" height="' + G + '" fill="url(#gSky)"/>';
    /* 土壤剖面 */
    s += '<path d="M0 ' + (G - 4) + ' Q80 ' + (G - 12) + ' 160 ' + (G - 3) + ' T320 ' + (G - 5) + ' T480 ' + (G - 2) + ' T600 ' + (G - 8) + ' V470 H0 Z" fill="url(#gSoil)"/>';
    s += '<path d="M0 ' + (G - 4) + ' Q80 ' + (G - 12) + ' 160 ' + (G - 3) + ' T320 ' + (G - 5) + ' T480 ' + (G - 2) + ' T600 ' + (G - 8) + ' V470 H0 Z" filter="url(#grain)" fill="#000"/>';
    s += '<g fill="#B48B5E" stroke="#8C6640" stroke-width="1" filter="url(#claySoft)"><ellipse cx="40" cy="' + (G + 70) + '" rx="12" ry="7"/><ellipse cx="560" cy="' + (G + 120) + '" rx="15" ry="8"/><ellipse cx="470" cy="' + (G + 150) + '" rx="8" ry="5"/><ellipse cx="90" cy="' + (G + 140) + '" rx="10" ry="6"/></g>';
    s += '<path d="M0 ' + (G - 4) + ' Q80 ' + (G - 12) + ' 160 ' + (G - 3) + ' T320 ' + (G - 5) + ' T480 ' + (G - 2) + ' T600 ' + (G - 8) + '" stroke="#7A5634" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<text x="586" y="' + (G + 22) + '" font-size="13" text-anchor="end" fill="#5E3C20" font-weight="700">地面</text>';

    /* 根：從地下莖下側長出的鬚狀根 */
    var roots = '', rx = [128, 165, 205, 248, 290, 335, 375, 418, 455];
    rx.forEach(function(x, i){
      var y0 = G + 52 + Math.sin(x / 40) * 4, d = 'M' + x + ' ' + y0 + ' q' + (i % 2 ? 8 : -10) + ' 30 ' + (i % 3 - 1) * 14 + ' ' + (58 + (i % 3) * 14);
      roots += '<path d="' + d + '" stroke="#7B5A3A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#D8B88A" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      roots += '<path d="M' + (x + (i % 3 - 1) * 5) + ' ' + (y0 + 34) + ' q' + (i % 2 ? 14 : -14) + ' 8 ' + (i % 2 ? 20 : -20) + ' 24" stroke="#C9A877" stroke-width="2" fill="none" stroke-linecap="round"/>';
    });
    s += '<g data-part="root"><g filter="url(#claySoft)">' + roots + '</g></g>';

    /* 地下莖：在土裡橫走的粗莖，前端是生長點 */
    var rh = 'M96 ' + (G + 46) + ' C160 ' + (G + 30) + ' 230 ' + (G + 58) + ' 300 ' + (G + 44) + ' S430 ' + (G + 34) + ' 492 ' + (G + 42);
    var scales = '';
    for(var k = 0; k < 16; k++){ var sx = 108 + k * 24, sy = G + 34 + Math.sin(k * .9) * 5; scales += '<path d="M' + sx + ' ' + sy + ' q4 -7 9 -3" stroke="#5E3C20" stroke-width="1.4" fill="none" stroke-linecap="round"/>'; }
    s += '<g data-part="stem"><g filter="url(#clay)"><path d="' + rh + '" stroke="#5E3C20" stroke-width="26" fill="none" stroke-linecap="round"/><path d="' + rh + '" stroke="url(#gStem)" stroke-width="21" fill="none" stroke-linecap="round"/>' +
      '<path d="M110 ' + (G + 40) + ' C170 ' + (G + 26) + ' 230 ' + (G + 52) + ' 300 ' + (G + 38) + ' S430 ' + (G + 28) + ' 488 ' + (G + 36) + '" stroke="#C9A27A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>' + scales + '</g></g>';

    /* 葉：4 片羽狀複葉，葉柄都從地下莖長出 */
    var leaves = '';
    leaves += frond([150, G + 36], [70, 210], [32, 132], 34, 13);
    leaves += frond([215, G + 42], [176, 150], [148, 28], 40, 16);
    leaves += frond([300, G + 38], [330, 140], [372, 30], 40, 16, { fertile:true });
    leaves += frond([352, G + 36], [392, 200], [446, 118], 29, 11);
    s += '<g data-part="leaf">' + leaves + '</g>';

    /* 捲曲幼葉：從地下莖前端長出，葉柄頂端捲成一圈，表面有褐色細毛 */
    var yx = 478, yb = G + 36;
    var coil = 'M' + yx + ' ' + yb + ' C' + (yx + 4) + ' ' + (yb - 60) + ' ' + (yx - 6) + ' ' + (yb - 110) + ' ' + (yx + 14) + ' ' + (yb - 128);
    s += '<g data-part="young"><g filter="url(#clay)">' +
      '<path d="' + coil + '" stroke="#4E7F35" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + coil + '" stroke="url(#gYoung)" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(' + (yx + 26) + ' ' + (yb - 132) + ')"><circle r="19" fill="#4E7F35"/><circle r="16" fill="url(#gYoung)"/>' +
      '<path d="M-12 4 A13 13 0 1 1 10 6 A9 9 0 1 1 -4 -6 A5 5 0 1 1 3 2" stroke="#4E7F35" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#8A5C34" stroke-width="1.3" stroke-linecap="round"><path d="M-17 -6 l-5 -3"/><path d="M-10 -15 l-3 -5"/><path d="M2 -18 l0 -5"/><path d="M13 -12 l4 -4"/><path d="M18 2 l5 0"/><path d="M11 14 l4 4"/></g></g>' +
      /* 第二支更小的幼葉 */
      '<path d="M' + (yx + 18) + ' ' + yb + ' q6 -26 -4 -44" stroke="#4E7F35" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M' + (yx + 18) + ' ' + yb + ' q6 -26 -4 -44" stroke="url(#gYoung)" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(' + (yx + 8) + ' ' + (yb - 52) + ')"><circle r="10" fill="#4E7F35"/><circle r="8" fill="url(#gYoung)"/><path d="M-5 2 A6 6 0 1 1 4 3 A3 3 0 1 1 -1 -2" stroke="#4E7F35" stroke-width="2" fill="none"/></g>' +
      '</g></g>';

    /* 葉背放大框：把一片羽片翻過來，孢子囊堆排在中肋兩側、靠近葉緣 */
    var cx = 498, cy = 62;
    var sori = '';
    for(var j = 0; j < 7; j++){ var px = -44 + j * 14, w = 1 - Math.abs(j - 3) * .07;
      sori += '<ellipse cx="' + px + '" cy="' + f(-11 * w) + '" rx="4.6" ry="4" fill="url(#gSorus)" stroke="#5A3418" stroke-width=".8"/>' +
              '<ellipse cx="' + px + '" cy="' + f(11 * w) + '" rx="4.6" ry="4" fill="url(#gSorus)" stroke="#5A3418" stroke-width=".8"/>'; }
    var lb = bez([300, G + 38], [330, 140], [372, 30], .66), la = Math.atan2(lb.dy, lb.dx) + 62 * Math.PI / 180, tx = f(lb.x + Math.cos(la) * 24), ty = f(lb.y + Math.sin(la) * 24);
    s += '<g data-part="sori">' +
      '<path d="M' + tx + ' ' + ty + ' L' + (cx - 60) + ' ' + (cy + 30) + '" stroke="#5E3C20" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>' +
      '<circle cx="' + tx + '" cy="' + ty + '" r="9" fill="none" stroke="#5E3C20" stroke-width="1.8" stroke-dasharray="3 3"/>' +
      '<g filter="url(#clay)"><rect x="' + (cx - 86) + '" y="' + (cy - 48) + '" width="172" height="104" rx="18" fill="#FFF8E8" stroke="#8C6640" stroke-width="2"/></g>' +
      '<text x="' + cx + '" y="' + (cy - 30) + '" font-size="13" text-anchor="middle" fill="#5E3C20" font-weight="700">翻過來看：羽片的背面</text>' +
      '<g transform="translate(' + cx + ' ' + (cy + 10) + ')" filter="url(#claySoft)"><path d="M-60 0 C-50 -26 30 -30 62 -4 C66 0 64 4 60 6 C30 30 -48 26 -60 0 Z" fill="url(#gLeafBack)" stroke="#5E8F52" stroke-width="1.4"/>' +
      '<path d="M-64 0 L60 1" stroke="#6E9F5E" stroke-width="2"/>' + sori + '</g>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  /* 放大鏡的三層 */
  function zoom(i){
    var bg = ['#B7DCA8', '#E6F1DC', '#F6F0E1'][i];
    var s = '<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="' + bg + '"/>';
    if(i === 0){
      /* 羽片背面：中肋與側脈，每條側脈末端一個孢子囊堆 */
      s += '<rect width="120" height="120" fill="url(#gLeafBack)"/><path d="M0 60 H120" stroke="#6E9F5E" stroke-width="4"/>';
      for(var k = 0; k < 5; k++){ var x = 10 + k * 24;
        s += '<path d="M' + x + ' 60 Q' + (x + 6) + ' 44 ' + (x + 12) + ' 30 M' + x + ' 60 Q' + (x + 6) + ' 76 ' + (x + 12) + ' 90" stroke="#86B676" stroke-width="2" fill="none"/>' +
             '<g filter="url(#claySoft)"><ellipse cx="' + (x + 10) + '" cy="36" rx="8" ry="7" fill="url(#gSorus)" stroke="#5A3418" stroke-width="1"/><ellipse cx="' + (x + 10) + '" cy="84" rx="8" ry="7" fill="url(#gSorus)" stroke="#5A3418" stroke-width="1"/></g>'; }
      s += '<path d="M0 4 Q60 -6 120 6" stroke="#5E8F52" stroke-width="3" fill="none"/><path d="M0 116 Q60 126 120 114" stroke="#5E8F52" stroke-width="3" fill="none"/>';
    } else if(i === 1){
      /* 一個孢子囊堆：腎形的膜被掀開一半，下面是許多有柄的孢子囊 */
      s += '<rect y="92" width="120" height="28" fill="#C4E3B5"/>';
      var caps = [[30, 56], [44, 46], [60, 42], [76, 46], [90, 56], [38, 68], [54, 62], [70, 62], [84, 70], [60, 76]];
      caps.forEach(function(c){
        s += '<path d="M' + c[0] + ' ' + (c[1] + 7) + ' Q' + ((c[0] + 60) / 2) + ' ' + (c[1] + 24) + ' 60 96" stroke="#8C6E3A" stroke-width="1.6" fill="none"/>';
      });
      s += '<g filter="url(#claySoft)">' + caps.map(function(c){
        return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="8.5" ry="7.5" fill="url(#gCap)" stroke="#6B4318" stroke-width="1"/>' +
          '<path d="M' + (c[0] - 7) + ' ' + (c[1] - 3) + ' Q' + c[0] + ' ' + (c[1] - 10) + ' ' + (c[0] + 7) + ' ' + (c[1] - 3) + '" stroke="#7A4A1A" stroke-width="2.2" fill="none" stroke-dasharray="1.6 1.4"/>';
      }).join('') + '</g>';
      s += '<g filter="url(#clay)"><path d="M10 40 C14 16 52 8 70 22 C58 22 40 28 30 44 Z" fill="#E7D3A4" stroke="#9A7A44" stroke-width="1.2" opacity=".95"/></g>';
      s += '<text x="22" y="16" font-size="8" fill="#6B4318" font-weight="700">膜被</text>';
    } else {
      /* 孢子囊裂開，孢子彈出來 */
      s += '<g filter="url(#clay)"><path d="M26 92 C18 70 26 50 44 46 L50 60 Z" fill="url(#gCap)" stroke="#6B4318" stroke-width="1.2"/><path d="M58 96 C64 76 60 58 52 52 L48 64 Z" fill="url(#gCap)" stroke="#6B4318" stroke-width="1.2"/>' +
           '<path d="M44 46 Q36 30 46 20" stroke="#7A4A1A" stroke-width="3" fill="none" stroke-dasharray="2 1.6" stroke-linecap="round"/></g>' +
           '<path d="M40 110 Q44 100 42 92" stroke="#8C6E3A" stroke-width="2" fill="none"/>';
      var sp = [[62, 34], [74, 26], [86, 38], [78, 50], [96, 22], [100, 48], [68, 16], [90, 64], [104, 34], [82, 12], [58, 46], [108, 60]];
      s += '<g filter="url(#claySoft)">' + sp.map(function(c, k){ return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="5" ry="3.6" transform="rotate(' + (k * 37 % 180) + ' ' + c[0] + ' ' + c[1] + ')" fill="url(#gSpore)" stroke="#9A7A44" stroke-width=".9"/>'; }).join('') + '</g>';
      s += '<g stroke="#B08A55" stroke-width="1" stroke-linecap="round" opacity=".7"><path d="M54 40 l4 -3"/><path d="M60 28 l3 -4"/><path d="M56 52 l5 0"/></g>';
    }
    return s + '</svg>';
  }
  window.FERN = { DEFS:DEFS, plant:plant, zoom:zoom };
})();
