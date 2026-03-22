import React, { useState, useRef, useCallback } from "react";

if (typeof document !== "undefined") {
  const l = document.createElement("link");
  l.href = "https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap";
  l.rel = "stylesheet";
  document.head.appendChild(l);
}

const OUTFIT_COLORS = [
  { id:"pk", label:"ピンク",   h:"#FFB6C1", d:"#D87090" },
  { id:"mn", label:"ミント",   h:"#B5EAD7", d:"#70B898" },
  { id:"lv", label:"むらさき", h:"#D8C0F0", d:"#9870C0" },
  { id:"sk", label:"みずいろ", h:"#B0DCF0", d:"#60A0C8" },
  { id:"yw", label:"きいろ",   h:"#FFF0A0", d:"#C0A020" },
  { id:"pc", label:"オレンジ", h:"#FFD5A8", d:"#D08040" },
  { id:"wh", label:"しろ",     h:"#F8F5FF", d:"#B0A8C8" },
  { id:"ry", label:"ベリー",   h:"#FFAAC0", d:"#C05878" },
  { id:"rd", label:"あか",     h:"#FF9090", d:"#C03838" },
  { id:"nv", label:"ネイビー", h:"#8090C8", d:"#283880" },
];
const OUTFIT_STYLES = [
  { id:"frilly",   label:"フリルドレス" },
  { id:"casual",   label:"カジュアル"   },
  { id:"sailor",   label:"セーラー服"   },
  { id:"princess", label:"プリンセス"   },
  { id:"sporty",   label:"スポーティ"   },
  { id:"lolita",   label:"ロリータ"     },
  { id:"witch",    label:"まじょ"       },
  { id:"kimono",   label:"きもの"       },
  { id:"maid",     label:"メイド"       },
  { id:"fairy",    label:"ようせい"     },
];
const SHOE_STYLES = [
  { id:"sneaker",   label:"スニーカー"     },
  { id:"loafer",    label:"ローファー"     },
  { id:"boots",     label:"ブーツ"         },
  { id:"heels",     label:"ヒール"         },
  { id:"maryjane",  label:"メリージェーン" },
  { id:"ballet",    label:"バレエ"         },
  { id:"kneeboots", label:"ニーハイ"       },
  { id:"sandal",    label:"サンダル"       },
];
const SHOE_COLORS = [
  { id:"wh", label:"しろ",     h:"#F5F5F8", d:"#C0B8D0" },
  { id:"bk", label:"くろ",     h:"#3A3844", d:"#1A1820" },
  { id:"br", label:"ちゃいろ", h:"#A07050", d:"#704830" },
  { id:"pk", label:"ピンク",   h:"#FFB6C8", d:"#D87090" },
  { id:"rd", label:"あか",     h:"#E05050", d:"#A02828" },
  { id:"wn", label:"ワイン",   h:"#C06080", d:"#803050" },
  { id:"bl", label:"あお",     h:"#5088D0", d:"#2858A0" },
  { id:"lv", label:"むらさき", h:"#B090D8", d:"#7858A8" },
];
const ACCESSORIES = [
  { id:"none",      label:"なし",       icon:"✕"  },
  { id:"ribbon",    label:"リボン",     icon:"🎀" },
  { id:"crown",     label:"ティアラ",   icon:"👑" },
  { id:"glasses",   label:"めがね",     icon:"👓" },
  { id:"star",      label:"スター",     icon:"⭐" },
  { id:"flower",    label:"おはな",     icon:"🌸" },
  { id:"catears",   label:"ねこみ",     icon:"🐱" },
  { id:"bunnyears", label:"うさみ",     icon:"🐰" },
  { id:"witchhat",  label:"まじょぼう", icon:"🪄" },
  { id:"headphone", label:"ヘッドホン", icon:"🎵" },
];
const BACKGROUNDS = [
  { id:"pink",    label:"おはな",     stops:[["#FFE8F8","0%"],["#FFCCE8","100%"]] },
  { id:"sky",     label:"そら",       stops:[["#D8EEFF","0%"],["#AACCFF","100%"]] },
  { id:"night",   label:"よぞら",     stops:[["#100840","0%"],["#200C70","100%"]] },
  { id:"forest",  label:"もり",       stops:[["#D8FFE8","0%"],["#A0EEC4","100%"]] },
  { id:"candy",   label:"キャンディ", stops:[["#FFD4F4","0%"],["#F4D4FF","50%"],["#D4F4FF","100%"]] },
  { id:"sunset",  label:"ゆうやけ",   stops:[["#FFE0A0","0%"],["#FF9060","50%"],["#FF6080","100%"]] },
  { id:"rainbow", label:"にじ",       stops:[["#FFD4F4","0%"],["#D4D4FF","33%"],["#D4FFD4","66%"],["#FFDBD4","100%"]] },
  { id:"ocean",   label:"うみ",       stops:[["#80D8FF","0%"],["#0088CC","100%"]] },
];
const TABS = [
  { id:"outfit_style", label:"おふく"     },
  { id:"outfit_color", label:"ふくのいろ" },
  { id:"shoe_style",   label:"くつ"       },
  { id:"shoe_color",   label:"くつのいろ" },
  { id:"accessory",    label:"アクセ"     },
  { id:"background",   label:"はいけい"   },
];

function Outfit({ style, h, d }: { style: string; h: string; d: string }) {
  switch (style) {
    case "frilly": return (<g>
      <path d="M72,140 Q64,154 66,184 Q71,200 100,202 Q129,200 134,184 Q136,154 128,140 Z" fill={h}/>
      <path d="M66,182 Q42,208 40,256 Q48,272 100,274 Q152,272 160,256 Q158,208 134,182 Z" fill={h}/>
      <path d="M40,256 Q54,270 68,264 Q80,270 88,263 Q94,270 106,263 Q112,270 122,264 Q134,270 160,256" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M80,140 Q100,150 120,140 L117,156 Q100,163 83,156 Z" fill="rgba(255,255,255,0.85)"/>
    </g>);
    case "casual": return (<g>
      <path d="M72,140 Q64,156 66,196 Q71,210 100,212 Q129,210 134,196 Q136,156 128,140 Z" fill={h}/>
      <path d="M80,140 Q100,148 120,140 L118,150 Q100,156 82,150 Z" fill="rgba(255,255,255,0.7)"/>
      <path d="M66,206 Q58,238 60,270 L82,272 L84,220 L116,220 L118,272 L140,270 Q142,238 134,206 Z" fill={d}/>
    </g>);
    case "sailor": return (<g>
      <path d="M72,140 Q64,156 66,197 Q71,208 100,210 Q129,208 134,197 Q136,156 128,140 Z" fill="rgba(248,248,255,0.95)"/>
      <path d="M72,140 L100,170 L128,140 L122,138 L100,163 L78,138 Z" fill={h}/>
      <path d="M66,206 Q54,232 52,268 Q62,278 100,279 Q138,278 148,268 Q146,232 134,206 Z" fill={h}/>
      <path d="M87,166 L100,174 L113,166 L111,170 L100,177 L89,170 Z" fill={d}/>
    </g>);
    case "princess": return (<g>
      <path d="M72,140 Q64,154 66,180 Q71,194 100,196 Q129,194 134,180 Q136,154 128,140 Z" fill={h}/>
      <path d="M66,188 Q32,216 26,266 Q36,284 100,286 Q164,284 174,266 Q168,216 134,188 Z" fill={h}/>
      <path d="M34,254 Q67,270 100,266 Q133,270 166,254 Q160,278 100,282 Q40,278 34,254 Z" fill={d} opacity="0.5"/>
      <path d="M80,140 Q100,150 120,140 L118,154 Q100,160 82,154 Z" fill="rgba(255,255,255,0.8)"/>
      <circle cx="100" cy="158" r="3.5" fill="#FFD700" opacity="0.9"/>
    </g>);
    case "sporty": return (<g>
      <path d="M72,140 Q64,156 66,194 Q71,205 100,207 Q129,205 134,194 Q136,156 128,140 Z" fill={h}/>
      <path d="M66,167 Q100,170 134,167 L134,175 Q100,178 66,175 Z" fill="rgba(255,255,255,0.6)"/>
      <path d="M68,201 Q62,234 64,256 L86,256 L88,218 L112,218 L114,256 L136,256 Q138,234 132,201 Z" fill={d}/>
    </g>);
    case "lolita": return (<g>
      <path d="M72,140 Q64,154 66,182 Q71,198 100,200 Q129,198 134,182 Q136,154 128,140 Z" fill={h}/>
      <path d="M66,180 Q50,208 48,252 Q58,268 100,270 Q142,268 152,252 Q150,208 134,180 Z" fill="rgba(255,255,255,0.85)"/>
      <path d="M66,180 Q52,208 50,247 Q60,260 100,262 Q140,260 150,247 Q148,208 134,180 Z" fill={h} opacity="0.75"/>
      <path d="M50,247 Q64,260 78,255 Q88,260 94,253 Q100,260 106,253 Q112,260 122,255 Q136,260 150,247" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="3" strokeLinecap="round"/>
      <path d="M80,140 Q100,150 120,140 L118,152 Q100,158 82,152 Z" fill="rgba(255,255,255,0.85)"/>
    </g>);
    case "witch": return (<g>
      <path d="M72,140 Q64,154 66,190 Q71,203 100,205 Q129,203 134,190 Q136,154 128,140 Z" fill={d}/>
      <path d="M80,140 L72,154 L86,148 L100,140 L114,148 L128,154 L120,140 Z" fill={h}/>
      <path d="M66,190 Q48,224 50,265 Q60,279 100,281 Q140,279 150,265 Q152,224 134,190 Z" fill={d}/>
      <rect x="67" y="176" width="66" height="13" rx="5" fill={h} opacity="0.88"/>
    </g>);
    case "kimono": return (<g>
      <path d="M42,150 Q28,160 30,207 Q36,220 62,214 L68,180 Z" fill={h}/>
      <path d="M158,150 Q172,160 170,207 Q164,220 138,214 L132,180 Z" fill={h}/>
      <path d="M68,140 Q55,170 58,292 Q65,309 100,311 Q135,309 142,292 Q145,170 132,140 Z" fill={h}/>
      <path d="M80,140 L96,200 L100,206 L104,200 L120,140 L100,154 Z" fill={d}/>
      <rect x="62" y="190" width="76" height="27" rx="5" fill={d}/>
    </g>);
    case "maid": return (<g>
      <path d="M72,140 Q64,154 66,192 Q71,205 100,207 Q129,205 134,192 Q136,154 128,140 Z" fill={d}/>
      <path d="M66,192 Q54,226 56,270 Q65,283 100,285 Q135,283 144,270 Q146,226 134,192 Z" fill={d}/>
      <path d="M84,152 Q100,158 116,152 L120,202 Q110,212 100,212 Q90,212 80,202 Z" fill="rgba(255,255,255,0.93)"/>
      <path d="M78,204 Q88,218 100,218 Q112,218 122,204 L128,268 Q118,279 100,280 Q82,279 72,268 Z" fill="rgba(255,255,255,0.9)"/>
      <path d="M72,265 Q81,276 91,271 Q98,278 104,271 Q110,278 118,271 Q128,278 138,265" fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth="3.5" strokeLinecap="round"/>
    </g>);
    case "fairy": return (<g>
      <path d="M66,158 Q28,134 24,168 Q20,194 63,192 Z" fill={h + "CC"}/>
      <path d="M134,158 Q172,134 176,168 Q180,194 137,192 Z" fill={h + "CC"}/>
      <path d="M72,140 Q64,156 66,182 Q71,196 100,198 Q129,196 134,182 Q136,156 128,140 Z" fill={h}/>
      <path d="M66,182 Q50,208 52,246 Q60,258 100,260 Q140,258 148,246 Q150,208 134,182 Z" fill={h}/>
      <path d="M52,242 Q100,258 148,242" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="3" strokeLinecap="round"/>
    </g>);
    default: return null;
  }
}

function Shoes({ style, h, d }: { style: string; h: string; d: string }) {
  const sh = "rgba(255,255,255,0.3)";
  switch (style) {
    case "sneaker": return (<g>
      <rect x="64" y="276" width="35" height="13" rx="6" fill={d}/>
      <rect x="65" y="272" width="33" height="12" rx="5" fill={h}/>
      <rect x="65" y="278" width="33" height="2"  rx="1" fill="rgba(255,255,255,0.5)"/>
      <ellipse cx="73" cy="273" rx="5" ry="3" fill="rgba(255,255,255,0.55)"/>
      <rect x="98" y="276" width="35" height="13" rx="6" fill={d}/>
      <rect x="99" y="272" width="33" height="12" rx="5" fill={h}/>
      <rect x="99" y="278" width="33" height="2"  rx="1" fill="rgba(255,255,255,0.5)"/>
      <ellipse cx="126" cy="273" rx="5" ry="3" fill="rgba(255,255,255,0.55)"/>
    </g>);
    case "loafer": return (<g>
      <path d="M65,288 Q66,276 83,274 Q97,273 98,282 Q97,289 83,289 Q68,289 65,288 Z" fill={d}/>
      <path d="M66,287 Q67,276 83,275 Q96,274 97,281 Q96,288 83,288 Q68,288 66,287 Z" fill={h}/>
      <ellipse cx="73" cy="277" rx="4" ry="2" fill={sh}/>
      <path d="M99,288 Q100,276 117,274 Q131,273 132,282 Q131,289 117,289 Q102,289 99,288 Z" fill={d}/>
      <path d="M100,287 Q101,276 117,275 Q130,274 131,281 Q130,288 117,288 Q102,288 100,287 Z" fill={h}/>
      <ellipse cx="107" cy="277" rx="4" ry="2" fill={sh}/>
    </g>);
    case "boots": return (<g>
      <rect x="68" y="255" width="28" height="30" rx="5" fill={h}/>
      <rect x="65" y="278" width="34" height="10" rx="5" fill={d}/>
      <rect x="67" y="277" width="30" height="9"  rx="4" fill={h}/>
      <ellipse cx="74" cy="261" rx="4" ry="2.5" fill={sh}/>
      <rect x="102" y="255" width="28" height="30" rx="5" fill={h}/>
      <rect x="99"  y="278" width="34" height="10" rx="5" fill={d}/>
      <rect x="101" y="277" width="30" height="9"  rx="4" fill={h}/>
      <ellipse cx="108" cy="261" rx="4" ry="2.5" fill={sh}/>
    </g>);
    case "heels": return (<g>
      <path d="M66,289 Q67,278 80,275 Q93,274 96,280 L96,289 Z" fill={d}/>
      <path d="M67,288 Q68,278 80,275 Q92,274 95,280 L95,288 Z" fill={h}/>
      <rect x="93" y="280" width="4" height="10" rx="2" fill={d}/>
      <ellipse cx="76" cy="278" rx="5" ry="2.5" fill={sh}/>
      <path d="M100,289 Q101,278 114,275 Q127,274 130,280 L130,289 Z" fill={d}/>
      <path d="M101,288 Q102,278 114,275 Q126,274 129,280 L129,288 Z" fill={h}/>
      <rect x="127" y="280" width="4" height="10" rx="2" fill={d}/>
      <ellipse cx="110" cy="278" rx="5" ry="2.5" fill={sh}/>
    </g>);
    case "maryjane": return (<g>
      <path d="M66,288 Q66,276 83,274 Q97,274 97,283 Q96,289 83,289 Q68,289 66,288 Z" fill={d}/>
      <path d="M67,287 Q67,276 83,275 Q96,275 96,282 Q95,288 83,288 Q68,288 67,287 Z" fill={h}/>
      <rect x="74" y="274" width="22" height="4" rx="2" fill={d}/>
      <ellipse cx="74" cy="278" rx="5" ry="3" fill={sh}/>
      <path d="M100,288 Q100,276 117,274 Q131,274 131,283 Q130,289 117,289 Q102,289 100,288 Z" fill={d}/>
      <path d="M101,287 Q101,276 117,275 Q130,275 130,282 Q129,288 117,288 Q102,288 101,287 Z" fill={h}/>
      <rect x="108" y="274" width="22" height="4" rx="2" fill={d}/>
      <ellipse cx="108" cy="278" rx="5" ry="3" fill={sh}/>
    </g>);
    case "ballet": return (<g>
      <path d="M66,288 Q67,278 83,276 Q96,276 97,283 Q96,289 83,289 Q68,289 66,288 Z" fill={d}/>
      <path d="M67,287 Q68,278 83,277 Q95,277 96,282 Q95,288 83,288 Q68,288 67,287 Z" fill={h}/>
      <path d="M76,275 Q74,269 76,266" fill="none" stroke={d} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M90,275 Q92,269 90,266" fill="none" stroke={d} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M100,288 Q101,278 117,276 Q130,276 131,283 Q130,289 117,289 Q102,289 100,288 Z" fill={d}/>
      <path d="M101,287 Q102,278 117,277 Q129,277 130,282 Q129,288 117,288 Q102,288 101,287 Z" fill={h}/>
      <path d="M110,275 Q108,269 110,266" fill="none" stroke={d} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M124,275 Q126,269 124,266" fill="none" stroke={d} strokeWidth="1.8" strokeLinecap="round"/>
    </g>);
    case "kneeboots": return (<g>
      <rect x="69"  y="225" width="26" height="58" rx="6" fill={h}/>
      <rect x="65"  y="278" width="34" height="10" rx="5" fill={d}/>
      <rect x="67"  y="277" width="30" height="9"  rx="4" fill={h}/>
      <ellipse cx="76"  cy="231" rx="5" ry="3" fill={sh}/>
      <rect x="103" y="225" width="26" height="58" rx="6" fill={h}/>
      <rect x="99"  y="278" width="34" height="10" rx="5" fill={d}/>
      <rect x="101" y="277" width="30" height="9"  rx="4" fill={h}/>
      <ellipse cx="110" cy="231" rx="5" ry="3" fill={sh}/>
    </g>);
    case "sandal": return (<g>
      <rect x="66"  y="281" width="32" height="7" rx="3" fill={h}/>
      <rect x="72"  y="273" width="6"  height="10" rx="3" fill={h}/>
      <rect x="83"  y="273" width="6"  height="10" rx="3" fill={h}/>
      <path d="M68,277 Q83,274 98,277" fill="none" stroke={h} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="100" y="281" width="32" height="7" rx="3" fill={h}/>
      <rect x="106" y="273" width="6"  height="10" rx="3" fill={h}/>
      <rect x="117" y="273" width="6"  height="10" rx="3" fill={h}/>
      <path d="M102,277 Q117,274 132,277" fill="none" stroke={h} strokeWidth="2.5" strokeLinecap="round"/>
    </g>);
    default: return null;
  }
}

function Accessory({ type }: { type: string }) {
  switch (type) {
    case "ribbon": return (<g>
      <path d="M75,46 Q87,34 100,40 Q113,34 125,46 Q113,53 100,49 Q87,53 75,46 Z" fill="#FF5888"/>
      <circle cx="100" cy="46" r="5.5" fill="#FF88B0"/>
    </g>);
    case "crown": return (<g>
      <path d="M73,42 L78,22 L90,34 L100,18 L110,34 L122,22 L127,42 Z" fill="#FFD700"/>
      <rect x="73" y="40" width="54" height="9" rx="3" fill="#FFD700"/>
      <circle cx="100" cy="26" r="3.5" fill="#FF70A0"/>
      <circle cx="82"  cy="34" r="2.5" fill="#80C0FF"/>
      <circle cx="118" cy="34" r="2.5" fill="#80C0FF"/>
    </g>);
    case "glasses": return (<g>
      <circle cx="82"  cy="82" r="14" fill="rgba(180,210,255,0.18)" stroke="#88AADD" strokeWidth="2.5"/>
      <circle cx="118" cy="82" r="14" fill="rgba(180,210,255,0.18)" stroke="#88AADD" strokeWidth="2.5"/>
      <line x1="96"  y1="82" x2="104" y2="82"  stroke="#88AADD" strokeWidth="2.2"/>
      <line x1="68"  y1="84" x2="60"  y2="88"  stroke="#88AADD" strokeWidth="2.2"/>
      <line x1="132" y1="84" x2="140" y2="88"  stroke="#88AADD" strokeWidth="2.2"/>
    </g>);
    case "star": return (<g>
      <path d="M100,22 L104,34 L118,34 L107,42 L111,54 L100,46 L89,54 L93,42 L82,34 L96,34 Z" fill="#FFD700"/>
    </g>);
    case "flower": return (<g>
      {[0,60,120,180,240,300].map(a => {
        const r = a*Math.PI/180;
        const cx = 100 + Math.cos(r)*12;
        const cy = 36  + Math.sin(r)*12;
        return <ellipse key={a} cx={cx} cy={cy} rx="6" ry="4.5" fill="#FFB8E0" transform={`rotate(${a} ${cx} ${cy})`}/>;
      })}
      <circle cx="100" cy="36" r="7" fill="#FFE840"/>
    </g>);
    case "catears": return (<g>
      <path d="M64,52 L70,28 L86,49 Z" fill="#CC5070"/>
      <path d="M67,51 L71,34 L83,49 Z" fill="#FFB8C8"/>
      <path d="M136,52 L130,28 L114,49 Z" fill="#CC5070"/>
      <path d="M133,51 L129,34 L117,49 Z" fill="#FFB8C8"/>
    </g>);
    case "bunnyears": return (<g>
      <ellipse cx="80"  cy="26" rx="9" ry="25" fill="#F0D0E0" transform="rotate(-8 80 26)"/>
      <ellipse cx="80"  cy="26" rx="5" ry="17" fill="#FFB8C8" transform="rotate(-8 80 26)"/>
      <ellipse cx="120" cy="26" rx="9" ry="25" fill="#F0D0E0" transform="rotate(8 120 26)"/>
      <ellipse cx="120" cy="26" rx="5" ry="17" fill="#FFB8C8" transform="rotate(8 120 26)"/>
    </g>);
    case "witchhat": return (<g>
      <ellipse cx="100" cy="44" rx="38" ry="9" fill="#1A0E30"/>
      <path d="M78,46 L100,8 L122,46 Z" fill="#1A0E30"/>
      <path d="M79,40 Q100,50 121,40 L120,47 Q100,57 80,47 Z" fill="#B040E0"/>
    </g>);
    case "headphone": return (<g>
      <path d="M58,78 Q66,36 134,36 Q142,36 142,78" fill="none" stroke="#3040A0" strokeWidth="7" strokeLinecap="round"/>
      <ellipse cx="56"  cy="82" rx="14" ry="16" fill="#3040A0"/>
      <ellipse cx="56"  cy="82" rx="9"  ry="11" fill="#5060D0"/>
      <ellipse cx="144" cy="82" rx="14" ry="16" fill="#3040A0"/>
      <ellipse cx="144" cy="82" rx="9"  ry="11" fill="#5060D0"/>
    </g>);
    default: return null;
  }
}

function Sparkle({ active }: { active: boolean }) {
  const pts = [{x:"12%",y:"8%",s:18,d:0},{x:"82%",y:"12%",s:14,d:0.1},{x:"6%",y:"68%",s:16,d:0.15},{x:"86%",y:"62%",s:12,d:0.05}];
  if (!active) return null;
  return (
    <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
      {pts.map((p,i) => (
        <div key={i} style={{position:"absolute",left:p.x,top:p.y,fontSize:p.s,opacity:0,
          animation:`spk 0.6s ease ${p.d}s forwards`}}>✨</div>
      ))}
    </div>
  );
}

function Btn({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{
      border: selected ? "3px solid #FF80A8" : "3px solid transparent",
      background: selected ? "linear-gradient(135deg,rgba(255,128,168,0.2),rgba(192,128,255,0.2))" : "rgba(255,255,255,0.85)",
      borderRadius:14, cursor:"pointer", padding:0,
      transform: selected ? "scale(1.06)" : "scale(1)",
      transition:"all 0.18s cubic-bezier(.34,1.56,.64,1)",
      boxShadow: selected ? "0 4px 14px rgba(255,128,168,0.4)" : "0 2px 6px rgba(0,0,0,0.07)",
    }}>{children}</button>
  );
}

export default function DressUpGame() {
  const [charImage,    setCharImage]    = useState<string | null>(null);
  const [outfitStyle,  setOutfitStyle]  = useState("frilly");
  const [outfitColor,  setOutfitColor]  = useState("pk");
  const [shoeStyle,    setShoeStyle]    = useState("maryjane");
  const [shoeColor,    setShoeColor]    = useState("wh");
  const [accessory,    setAccessory]    = useState("ribbon");
  const [bg,           setBg]           = useState("pink");
  const [tab,          setTab]          = useState("outfit_style");
  const [sparkle,      setSparkle]      = useState(false);
  const [saving,       setSaving]       = useState(false);
  const [saved,        setSaved]        = useState(false);
  const [dragging,     setDragging]     = useState(false);
  const [overlayY,     setOverlayY]     = useState(0);
  const [overlayScale, setOverlayScale] = useState(100);
  const [showAdj,      setShowAdj]      = useState(false);

  const stageRef  = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const oc    = OUTFIT_COLORS.find(c => c.id === outfitColor) || OUTFIT_COLORS[0];
  const sc    = SHOE_COLORS.find(c => c.id === shoeColor)     || SHOE_COLORS[0];
  const bgObj = BACKGROUNDS.find(b => b.id === bg)            || BACKGROUNDS[0];

  function pick(val: string, setter: (v: string) => void) {
    setter(val);
    setSparkle(true);
    setTimeout(() => setSparkle(false), 700);
  }

  const handleFile = useCallback((file: File | null | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = e => setCharImage((e.target as FileReader).result as string);
    reader.readAsDataURL(file);
  }, []);

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  async function handleSave() {
    if (saving) return;
    setSaving(true);
    try {
      const SW = 440, SH = 726;
      const canvas = document.createElement("canvas");
      canvas.width = SW; canvas.height = SH;
      const ctx = canvas.getContext("2d")!;

      if (charImage) {
        await new Promise<void>(resolve => {
          const img = new Image();
          img.onload = () => {
            const s = Math.max(SW / img.naturalWidth, SH / img.naturalHeight);
            ctx.drawImage(img,
              (SW - img.naturalWidth  * s) / 2,
              (SH - img.naturalHeight * s) / 2,
              img.naturalWidth * s, img.naturalHeight * s);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = charImage;
        });
      } else {
        const grad = ctx.createLinearGradient(0, 0, SW * 0.6, SH);
        bgObj.stops.forEach(([color, offset]) =>
          grad.addColorStop(parseFloat(offset) / 100, color));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, SW, SH);
      }

      const overlaySvg = (stageRef.current as HTMLDivElement)?.querySelector(".overlay-svg");
      if (overlaySvg) {
        await new Promise<void>(resolve => {
          const str  = new XMLSerializer().serializeToString(overlaySvg);
          const blob = new Blob([str], { type:"image/svg+xml" });
          const url  = URL.createObjectURL(blob);
          const img  = new Image();
          img.onload = () => {
            const s  = overlayScale / 100;
            const ty = overlayY * 2;
            ctx.save();
            ctx.translate(SW / 2, SH / 2 + ty);
            ctx.scale(s, s);
            ctx.drawImage(img, -SW / 2, -SH / 2, SW, SH);
            ctx.restore();
            URL.revokeObjectURL(url);
            resolve();
          };
          img.onerror = () => { URL.revokeObjectURL(url); resolve(); };
          img.src = url;
        });
      }

      canvas.toBlob(pngBlob => {
        if (!pngBlob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pngBlob);
        a.download = "kawaii-coord.png";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => document.body.removeChild(a), 100);
      }, "image/png");

      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  }

  const tabConfig = {
    outfit_style: { items:OUTFIT_STYLES, selected:outfitStyle, setter:setOutfitStyle },
    outfit_color: { items:OUTFIT_COLORS, selected:outfitColor, setter:setOutfitColor },
    shoe_style:   { items:SHOE_STYLES,   selected:shoeStyle,   setter:setShoeStyle   },
    shoe_color:   { items:SHOE_COLORS,   selected:shoeColor,   setter:setShoeColor   },
    accessory:    { items:ACCESSORIES,   selected:accessory,   setter:setAccessory   },
    background:   { items:BACKGROUNDS,   selected:bg,          setter:setBg          },
  };
  const { items, selected, setter } = (tabConfig as Record<string, typeof tabConfig[keyof typeof tabConfig]>)[tab];

  function renderItem(item: Record<string, unknown>) {
    const label  = item.label  as string;
    const h      = item.h      as string | undefined;
    const d      = item.d      as string | undefined;
    const icon   = item.icon   as string | undefined;
    const stops  = item.stops  as string[][] | undefined;

    if (tab === "outfit_color" || tab === "shoe_color") return (
      <div style={{textAlign:"center",padding:"8px 4px"}}>
        <div style={{width:34,height:24,borderRadius:8,background:h,margin:"0 auto 5px",
          border:`3px solid ${d}`,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}/>
        <div style={{fontSize:10,fontWeight:800,color:"#9060A0"}}>{label}</div>
      </div>
    );
    if (tab === "background" && stops) {
      const f = stops[0][0];
      const l = stops[stops.length - 1][0];
      return (
        <div style={{textAlign:"center",padding:"8px 4px"}}>
          <div style={{width:34,height:24,borderRadius:8,margin:"0 auto 5px",
            background:`linear-gradient(160deg,${f},${l})`,
            border:"3px solid rgba(255,255,255,0.9)",boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}/>
          <div style={{fontSize:10,fontWeight:800,color:"#9060A0"}}>{label}</div>
        </div>
      );
    }
    if (tab === "accessory") return (
      <div style={{textAlign:"center",padding:"8px 4px"}}>
        <div style={{fontSize:22,marginBottom:4}}>{icon}</div>
        <div style={{fontSize:10,fontWeight:800,color:"#9060A0"}}>{label}</div>
      </div>
    );
    return (
      <div style={{textAlign:"center",padding:"8px 4px"}}>
        <div style={{fontSize:20,marginBottom:4}}>{tab === "outfit_style" ? "👗" : "👟"}</div>
        <div style={{fontSize:10,fontWeight:800,color:"#9060A0"}}>{label}</div>
      </div>
    );
  }

  const saveBg = saved   ? "linear-gradient(135deg,#60C890,#30A870)"
    : saving ? "linear-gradient(135deg,#DDB8D0,#C8B0E0)"
    :          "linear-gradient(135deg,#FF70A0,#C070FF)";

  const overlayTransform =
    `translate(-50%, calc(-50% + ${overlayY}px)) scale(${overlayScale / 100})`;

  return (
    <div style={{fontFamily:"'Nunito',sans-serif",minHeight:"100vh",
      background:"linear-gradient(135deg,#FFF0F8,#F2F0FF,#F0FFF8)",
      display:"flex",flexDirection:"column",alignItems:"center",
      padding:"14px 12px 20px",boxSizing:"border-box"}}>

      <style>{`
        @keyframes spk  { 0%{opacity:0;transform:scale(.4) rotate(-20deg)} 60%{opacity:1;transform:scale(1.3) rotate(10deg)} 100%{opacity:0;transform:scale(1.6) rotate(20deg)} }
        @keyframes bob  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes glow { 0%,100%{filter:drop-shadow(0 0 8px #FF80A8)} 50%{filter:drop-shadow(0 0 18px #C080FF)} }
        @keyframes pulse{ 0%,100%{opacity:.7} 50%{opacity:1} }
      `}</style>

      <div style={{fontSize:22,fontWeight:900,marginBottom:10,letterSpacing:2,
        background:"linear-gradient(90deg,#FF70A0,#C070FF,#70C0FF)",
        WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
        animation:"glow 3s ease infinite"}}>
        ✨ きせかえあそび ✨
      </div>

      {/* Stage */}
      <div ref={stageRef}
        onDrop={onDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        style={{width:220,height:363,borderRadius:24,overflow:"hidden",
          position:"relative",marginBottom:8,flexShrink:0,
          animation:"bob 3.5s ease-in-out infinite",
          boxShadow: dragging
            ? "0 0 0 4px #FF80A8,0 8px 40px rgba(180,100,220,.4)"
            : "0 8px 40px rgba(180,100,220,.3),0 2px 10px rgba(0,0,0,.08)",
          border: dragging ? "3px solid #FF80A8" : "3px solid rgba(255,255,255,.85)",
          transition:"box-shadow .2s,border .2s"}}>

        {charImage ? (
          <img src={charImage} alt=""
            style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
        ) : (
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}
            viewBox="0 0 220 363" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bgG" x1="0%" y1="0%" x2="60%" y2="100%">
                {bgObj.stops.map(([c,o],i) => <stop key={i} offset={o} stopColor={c}/>)}
              </linearGradient>
            </defs>
            <rect width="220" height="363" fill="url(#bgG)"/>
          </svg>
        )}

        <div style={{position:"absolute",top:"50%",left:"50%",
          width:"100%",height:"100%",
          transform:overlayTransform,
          transformOrigin:"center center",
          pointerEvents:"none"}}>
          <svg className="overlay-svg" style={{width:"100%",height:"100%"}}
            viewBox="0 0 200 330" xmlns="http://www.w3.org/2000/svg">
            <Outfit style={outfitStyle} h={oc.h} d={oc.d}/>
            <Shoes  style={shoeStyle}   h={sc.h} d={sc.d}/>
            <Accessory type={accessory}/>
          </svg>
        </div>

        {!charImage && (
          <div style={{position:"absolute",bottom:10,left:"50%",
            transform:"translateX(-50%)",
            background:"rgba(255,255,255,.82)",borderRadius:12,
            padding:"4px 10px",fontSize:10,fontWeight:800,
            color:"#C080D8",whiteSpace:"nowrap",pointerEvents:"none",
            animation:"pulse 2s infinite"}}>
            📁 下のボタンで画像をえらぼう
          </div>
        )}

        <Sparkle active={sparkle}/>
      </div>

      {/* Buttons row */}
      <div style={{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap",justifyContent:"center"}}>
        <input ref={fileInput} type="file" accept="image/*"
          onChange={e => handleFile(e.target.files?.[0])} style={{display:"none"}}/>

        <button onClick={() => (fileInput.current as HTMLInputElement)?.click()} style={{
          background:"linear-gradient(135deg,#FF90C0,#C090F0)",
          border:"none",borderRadius:20,padding:"9px 16px",
          fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:900,
          color:"white",cursor:"pointer",
          boxShadow:"0 4px 14px rgba(200,100,200,.35)"}}>
          📁 えらぶ
        </button>

        {charImage && (
          <button onClick={() => setCharImage(null)} style={{
            background:"rgba(255,255,255,.85)",border:"2px solid #FFAAD0",
            borderRadius:20,padding:"9px 12px",
            fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,
            color:"#D080A8",cursor:"pointer"}}>
            🔄 もどす
          </button>
        )}

        {charImage && (
          <button onClick={() => setShowAdj(v => !v)} style={{
            background: showAdj
              ? "linear-gradient(135deg,#C0A0FF,#A080E0)"
              : "rgba(255,255,255,.85)",
            border: showAdj ? "none" : "2px solid #C0A0FF",
            borderRadius:20,padding:"9px 12px",
            fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,
            color: showAdj ? "white" : "#9070C8",cursor:"pointer"}}>
            ⚙️ 位置
          </button>
        )}

        <button onClick={handleSave} disabled={saving||saved} style={{
          background:saveBg,border:"none",borderRadius:20,padding:"9px 18px",
          fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:900,
          color:"white",cursor:(saving||saved)?"default":"pointer",
          boxShadow:"0 4px 14px rgba(255,100,170,.4)",transition:"background .3s"}}>
          {saving ? "⌛ ほぞん中…" : saved ? "✅ できたよ！" : "📸 ほぞん"}
        </button>
      </div>

      {/* Adjust sliders */}
      {showAdj && (
        <div style={{background:"rgba(255,255,255,.92)",borderRadius:18,
          padding:"12px 16px",marginBottom:10,
          width:"100%",maxWidth:360,boxSizing:"border-box",
          boxShadow:"0 4px 16px rgba(180,120,240,.2)"}}>
          <div style={{fontSize:11,fontWeight:900,color:"#9060B0",marginBottom:8}}>
            ⚙️ ふくの位置・おおきさ
          </div>
          {[
            { label:"上下",   min:-80, max:80,  val:overlayY,     set:setOverlayY,     suffix:"",  reset:0   },
            { label:"大きさ", min:50,  max:150, val:overlayScale, set:setOverlayScale, suffix:"%", reset:100 },
          ].map(({ label, min, max, val, set, suffix, reset }) => (
            <div key={label}
              style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <span style={{fontSize:11,fontWeight:800,color:"#B080C8",minWidth:38}}>
                {label}
              </span>
              <input type="range" min={min} max={max} value={val}
                onChange={e => set(Number(e.target.value))} style={{flex:1}}/>
              <span style={{fontSize:11,fontWeight:800,color:"#9060A0",minWidth:34}}>
                {val > 0 && !suffix ? "+" : ""}{val}{suffix}
              </span>
              <button onClick={() => set(reset)} style={{
                fontSize:10,fontWeight:800,color:"#B090C8",
                background:"rgba(200,160,240,.15)",
                border:"1.5px solid #D0B0F0",borderRadius:8,
                padding:"2px 7px",cursor:"pointer"}}>
                リセット
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:5,
        background:"rgba(255,255,255,.75)",borderRadius:22,padding:"5px 6px",
        marginBottom:10,maxWidth:380,width:"100%",
        boxShadow:"0 3px 14px rgba(200,140,240,.18)"}}>
        {TABS
          .filter(t => !(charImage && t.id === "background"))
          .map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            border:"none",cursor:"pointer",padding:"6px 10px",borderRadius:16,
            fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,whiteSpace:"nowrap",
            background: tab===t.id ? "linear-gradient(135deg,#FF80A8,#C080FF)" : "transparent",
            color: tab===t.id ? "white" : "#B080C8",
            boxShadow: tab===t.id ? "0 2px 8px rgba(255,128,168,.4)" : "none",
            transition:"all .2s"}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Item grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,
        width:"100%",maxWidth:360,
        background:"rgba(255,255,255,.78)",borderRadius:22,padding:12,
        boxShadow:"0 4px 20px rgba(200,140,240,.14)",
        boxSizing:"border-box",maxHeight:240,overflowY:"auto"}}>
        {items.map(item => (
          <Btn key={item.id} selected={selected===item.id}
            onClick={() => pick(item.id, setter)}>
            {renderItem(item)}
          </Btn>
        ))}
      </div>

      <div style={{marginTop:10,fontSize:11,color:"#C8A0D8",fontWeight:800,
        textAlign:"center",lineHeight:1.7}}>
        {charImage
          ? "⚙️ 位置ボタンでふくの場所を調整してね 💕"
          : "📁 えらぶ でAI生成キャラをアップしよう 💕"}
      </div>
    </div>
  );
}
