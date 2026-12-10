import{f as c,D as J,C as fe,E as he,F as me,G as ge,H as ie,J as le,t as e,n as S,b as w,K as ke,L as we,M as xe,u as f,s as v,N as de,O as Se,g as j,l as D,r as _e,Q as A,S as ne,T as Te,U as Ce}from"./bootstrapGame-COfpk-OH.js";import{p as d}from"./index-BW7GNfoM.js";import{a as Z,b as T,d as P,o as K,e as M,f as G,g as Ee,h as re,i as ee,j as Be,k as Le,l as Re,m as Y,n as De,p as ae,q as Fe}from"./telegramShare-YH9fZykd.js";function g(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function V(t,a=!1){return t.map(l=>{const n=j[l];return`<span class="rar-tag ${a?"is-compact":""} ${n.darkText?"rar-dark":""}" style="background:${n.color}">${D(n.name)}</span>`}).join("")}function ce(t){const a=j[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${D(a.name)}</b></span>`}function Ge(t,a,l,n){const r=d.isRewardedAvailable();t.open(`
    <div class="modal-card offline-modal" role="dialog" aria-modal="true">
      <div class="modal-emoji">${f("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${e("offlineTitle")}</div>
        <div class="modal-desc">${e("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${S(a)}</div>
      <div class="modal-actions">
        ${r?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${w("video","sm")} ${e("collectDoubleAd")} (+${S(a*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${e("collectNormal")}
        </button>
      </div>
    </div>
  `,h=>{let o=!1;const u=Array.from(h.querySelectorAll("button")),i=p=>{u.forEach(b=>{b.disabled=p})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{o||c.pendingOfflineCoins<=0||(o=!0,i(!0),c.claimOfflineCoins(1),v.playCoins(),t.close(),l())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(o||c.pendingOfflineCoins<=0)return;o=!0,i(!0);const p=await d.showRewardedVideo("offline_double");if(h.isConnected){if(c.pendingOfflineCoins<=0){t.close();return}p?(c.claimOfflineCoins(2),v.playRarityFanfare("epic"),t.close(),l()):(o=!1,i(!1),n?.(e("adUnavailable")))}})},{dismissible:!1})}function te(t){const a="#2B1B12",l="#FFF394",n="#FFE44D",r="#FFAD14",h="#DF8708",o="#FFFDF6",u=(b,y,s,$,k=!1)=>{const m=s*.72,L=$?Math.max(2,s*.14):Math.max(1.8,s*.12),F=k?r:n,R=k?"#EA930C":r,_=s/16,U=$?`<path d="M${(b+3.4*_).toFixed(1)} ${(y-3*_).toFixed(1)} A${(4.4*_).toFixed(1)} ${(4.4*_).toFixed(1)} 0 1 0 ${(b+3.4*_).toFixed(1)} ${(y+3*_).toFixed(1)} M${b.toFixed(1)} ${(y-5.8*_).toFixed(1)} V${(y+5.8*_).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*_).toFixed(1)}"/>`:"";return`
      <circle cx="${b}" cy="${(y+L).toFixed(1)}" r="${s}" fill="${h}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${y}" r="${s}" fill="${F}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${y}" r="${m.toFixed(1)}" fill="${R}"/>
      <path d="M${(b-s*.62).toFixed(1)} ${(y-s*.34).toFixed(1)} A${(s*.72).toFixed(1)} ${(s*.72).toFixed(1)} 0 0 1 ${(b+s*.25).toFixed(1)} ${(y-s*.68).toFixed(1)}" fill="none" stroke="${o}" stroke-width="2.2" opacity="0.88"/>
      ${U}
    `},i=(b,y,s,$,k,m=!1)=>{const L=(b-s).toFixed(1),F=(b+s).toFixed(1),R=(y+k).toFixed(1),_=y.toFixed(1),U=`M${L} ${_} V${R} A${s} ${$} 0 0 0 ${F} ${R} V${_} Z`,q=`M${(b+s*.25).toFixed(1)} ${_} V${(y+k+$*.968).toFixed(1)} A${s} ${$} 0 0 0 ${F} ${R} V${_} Z`,O=`M${(b-s*.68).toFixed(1)} ${(y+$*.62).toFixed(1)} V${(y+k+$*.62).toFixed(1)}`,x=m?`
        <ellipse cx="${b}" cy="${_}" rx="${(s*.64).toFixed(1)}" ry="${($*.56).toFixed(1)}" fill="${r}"/>
        <path d="M${(b-s*.56).toFixed(1)} ${(y-$*.2).toFixed(1)} Q${b} ${(y-$*.78).toFixed(1)} ${(b+s*.44).toFixed(1)} ${(y-$*.26).toFixed(1)}" fill="none" stroke="${o}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${U}" fill="${r}"/>
      <path d="${q}" fill="${h}" opacity="0.72"/>
      <path d="${O}" stroke="${l}" stroke-width="3" opacity="0.7"/>
      <path d="${U}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${b}" cy="${_}" rx="${s}" ry="${$}" fill="${n}" stroke="${a}" stroke-width="2.4"/>
      ${x}
    `};let p="";switch(t){case 1:p=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${u(32,27,17,!0,!1)}
      `;break;case 2:p=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${u(40.5,23,13.5,!1,!0)}
        ${u(23.5,30,15.2,!0,!1)}
      `;break;case 3:p=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${i(32,37.5,16,6.2,5.5,!1)}
        ${i(33.2,29.5,16,6.2,5.5,!1)}
        ${i(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:p=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${i(41,38.5,13,5.1,4.8,!1)}
        ${i(41.8,31.5,13,5.1,4.8,!1)}
        ${i(40.5,24.5,13,5.1,4.8,!1)}
        ${i(41.2,17.5,13,5.1,4.8,!0)}
        ${i(22.5,40,12.8,5,4.8,!1)}
        ${i(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:p=`
        <ellipse cx="32" cy="50" rx="21" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        <!-- Soft scalloped gathered sack top -->
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${a}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${a}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${a}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${a}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${n}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${r}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${i(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:p=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${r}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${r}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${r}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${r}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${n}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${o}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${n}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${n}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${n}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return p=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${l}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${n}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${r}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${a}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${a}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${a}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${a}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${a}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${a}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${a}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${o}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}function se(){const t=new Date,a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,0,0),l=Math.max(0,Math.floor((a.getTime()-t.getTime())/1e3)),n=String(Math.floor(l/3600)).padStart(2,"0"),r=String(Math.floor(l%3600/60)).padStart(2,"0"),h=String(l%60).padStart(2,"0");return`${n}:${r}:${h}`}function Ae(t,a,l,n,r){const h=c.canClaimDaily(),o=c.data.dailyStreak%J.length,u=h?o:-1,i=J.map((x,B)=>fe(B,c.data)),p=i[o],b=he(),y=me(),s=ge(),$=ie(),k=!!r,m=k?le():0,L=x=>h?x<o:o===0?!0:x<o,F=(x,B)=>{const X=L(B),H=B===u;return`
      <div
        class="daily-cell ${X?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${H?e("dailyTodayTag"):`${e("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${te(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${S(x.coins)}</div>
          <div class="daily-xray-chip">${w("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},R=i.slice(0,6).map(F).join(""),_=i[6],U=L(6),q=u===6,O=`
    <div
      class="daily-cell day7 ${U?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${te(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${e("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${S(_.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${w("xray","xs")} +${_.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${w("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${f("gift","lg")} ${e("dailyTitle")}</div>
        <div class="daily-subtitle">${e("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${R}
        ${O}
      </div>
      ${n||y?y?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${f("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${e("dailyBoxTitle")} #${y.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${g(y.rarities.join(", "))}">
                    ${V(y.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${e("dailyBoxTomorrowHint")} #${$.num}:</span> ${ce($.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${w("share","sm")} ${e("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${f("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("dailyBoxTitle")} #${b}</span>
                  ${s.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${s.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${e("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${e("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ke}${e("dayShortSuffix")} = +${we} ${w("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${k?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${f("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${m}/${xe}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${m>0?e("duelCardDesc"):e("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${m<=0?"disabled":""}>
                ${e("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${h?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${w("check","md")} ${e("claimBtn")} ${S(p.coins)}
              </button>
              ${d.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${w("video","sm")} ${e("collectDoubleAd")} (${S(p.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${e("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${se()}</b>
                </div>
              </div>
            `}
        ${d.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${w("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,x=>{let B=!1;const X=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=C=>{X.forEach(E=>{E.disabled=C})},z=C=>{const E=c.claimDaily(C);E&&(l(`+${S(E.coins)} • +${E.xrayCharges} ${e("xrayScan")}`),t.close(),E.freeGolden&&a())};x.querySelectorAll('[data-act="claim"]').forEach(C=>{const E=()=>{B||(B=!0,H(!0),z(1))};C.addEventListener("click",E),C.tagName!=="BUTTON"&&C.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),E())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(B)return;B=!0,H(!0);const C=await d.showRewardedVideo("daily_double");if(!x.isConnected){if(C){const E=c.claimDaily(2);E&&(l(`+${S(E.coins)} • +${E.xrayCharges} ${e("xrayScan")}`),E.freeGolden&&a())}return}C?z(2):(B=!1,H(!1),l(e("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{B||(v.playClick(),t.close(),n?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{y&&(v.playClick(),ue(y,l))}),x.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{B||m<=0||(v.playClick(),t.close(),r?.())});const I=x.querySelector('[data-act="tg-remind"]');I?.addEventListener("click",async()=>{if(B)return;I.disabled=!0,v.playClick();const C=await d.requestBotReminders();x.isConnected&&(C?(c.refillXray(1),v.playUpgrade(),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:c.data.currentLocation}),l(e("tgRemindEnabledToast")),I.remove()):I.disabled=!1)}),x.querySelectorAll('[data-act="close"]').forEach(C=>{C.addEventListener("click",()=>{v.playClick(),t.close()})});const N=x.querySelector('[data-role="daily-timer"]');if(N){const C=window.setInterval(()=>{if(!N.isConnected){window.clearInterval(C);return}if(c.canClaimDaily()){window.clearInterval(C),Ae(t,a,l,n,r);return}N.textContent=se()},1e3)}})}function ue(t,a){const l=S(t.totalValue),n=de(A(),t,l);{const r=t.totalValue>0?ne(`d${t.num}`,t.totalValue):Le;G(n,r),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),a(`+${T} ${e("xrayScan")}!`));return}}function He(t,a){const l=S(t.totalValue),n=Te(A(),t,l);{const r=ne(t.seed,Math.max(1,t.totalValue));G(n,r),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),a(`+${T} ${e("xrayScan")}!`));return}}function Oe(t,a,l){const n=S(a.totalValue),r=Z(),h=ie(a.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${e("dailyBoxStreakBadge")}: <b>${a.streak}${e("dayShortSuffix")}</b>
        </div>
        ${a.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${a.streakRewardXray} ${e("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${n}</div>
        <div class="daily-result-rarities" aria-label="${g(a.rarities.join(", "))}">
          ${V(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${h.num}:</span> ${ce(h.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${w("share","sm")} ${`${e("duelShareBtn")}${P()?` (+${T} ${e("xrayScan")})`:""}`}
        </button>
        ${r?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${w("sparkle","sm")} ${e("tgStoryTitle")}
              </button>`:""}
        ${d.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${w("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,o=>{o.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{v.playClick(),ue(a,l)});{o.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{v.playClick();const i=de(A(),a,n).replace(/\n/g," | ");K(i,e("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),l(`+${T} ${e("xrayScan")}!`)))});const u=o.querySelector('[data-act="tg-remind"]');u?.addEventListener("click",async()=>{u.disabled=!0,v.playClick();const i=await d.requestBotReminders();o.isConnected&&(i?(c.refillXray(1),v.playUpgrade(),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:c.data.currentLocation}),l(e("tgRemindEnabledToast")),u.remove()):u.disabled=!1)})}o.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",()=>{v.playClick(),t.close()})})})}function Xe(t,a,l){const n=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("duelInviteTitle")}</div>
      ${n?`<div class="daily-streak-pill">${g(n)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${e("duelInviteTarget")}</div>
        <div class="daily-result-total">${S(a.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${e("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${w("parcel","md")} ${e("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,r=>{r.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{v.playClick(),t.close(),l()}),r.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{v.playClick(),t.close()})})})}function Ne(t,a,l,n){const r=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),h=le()>0,o=a.diff>0?"+":"",u=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${r}</div>
      ${a.outcome==="win"?`<div class="daily-streak-pill">${e("duelResultWinBonus")} +${Se} ${e("xrayScan")}</div>`:""}
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${g(a.rarities.join(", "))}">
                ${V(a.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${a.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultYou")}</div>
                  <div class="duel-score-val">${S(a.totalValue)}</div>
                </div>
                <div class="duel-score-box ${a.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultFriend")}</div>
                  <div class="duel-score-val">${S(a.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${u}">${o}${S(a.diff)}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${S(a.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${g(a.rarities.join(", "))}">
                ${V(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${w("share","sm")} ${`${e("duelShareBtn")}${P()?` (+${T} ${e("xrayScan")})`:""}`}
        </button>
        ${h?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,i=>{i.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{v.playClick(),He(a,n)}),i.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{v.playClick(),t.close(),l()}),i.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{v.playClick(),t.close()})})})}async function We(t){let a=null,l=null;const n=async()=>{await d.submitWealthScore(c.data.totalEarned,!0);const r=await d.getWealthLeaderboard();if(!a||!a.isConnected)return;const h=r.length===0?`<div class="modal-hint">${e("leaderboardEmpty")}</div>`:r.map((o,u)=>{const i=o.isPlayer&&o.name==="YOU"?e("playerYou"):o.name||e("playerGuest"),p=g(i),b=u>0?r[u-1].rank:0,y=b>0&&o.rank>b+1?'<div class="lb-divider">• • •</div>':"",s=o.rank===1?" rank-1":o.rank===2?" rank-2":o.rank===3?" rank-3":"";return`${y}
            <div class="lb-row${s}${o.isPlayer?" me":""}">
              <span class="lb-rank">#${o.rank}</span>
              <span class="lb-name">${p}</span>
              <span class="lb-score">${S(o.score)}</span>
            </div>
          `}).join("");if(a.innerHTML=h,l&&l.isConnected)if(d.canSignIn()){l.style.display="flex",l.innerHTML=`
          <div class="modal-hint">${e("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${e("signInBtn")}</button>
        `;const o=l.querySelector('[data-act="sign-in"]');o?.addEventListener("click",async()=>{o.disabled=!0,v.playClick();const u=await d.signIn();!a||!a.isConnected||(u?(a.innerHTML='<div class="modal-hint">…</div>',await n()):o.disabled=!1)})}else l.style.display="none",l.innerHTML=""};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("leaderboardTitle")}</div>
      <div class="modal-scroll-body lb-scroll">
        <div class="lb-list"><div class="modal-hint">…</div></div>
      </div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,r=>{a=r.querySelector(".lb-list"),l=r.querySelector(".lb-signin-box"),r.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{v.playClick(),t.close()})})}),await n()}const Me=["ru","en","tr","es","de","fr","pt","ko"];function oe(){return ye()}const Ue="lpe_tg_task_done_day_v1";let pe=!1;function qe(){return new Date().toISOString().slice(0,10)}function ye(){if(typeof window>"u")return!1;const a=window.Telegram?.WebApp?.initDataUnsafe?.user,l=a?.id!==void 0&&a?.id!==null?String(a.id):"",n=(a?.username||"").trim().replace(/^@/,"").toLowerCase();return l==="629799294"||n==="danyaaguy"}function Q(){return{blockId:"task-64118".trim(),debug:!1}}function ve(t=!1){const{blockId:a,debug:l}=Q();if(t||pe||!a||typeof window>"u"||ye()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const n=window.Telegram?.WebApp;return!!(n&&(n.initData||n.platform&&n.platform!=="unknown"))||l}function be(){const{blockId:t}=Q();return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${g(t)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${g(e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${g(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${g(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${g(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function $e(t,a){const l=t.querySelector('[data-role="adsgram-task-wrap"]'),n=l?.querySelector("adsgram-task");if(!l||!n)return;const{blockId:r}=Q();let h=0;const o=()=>{pe=!0;const p=l.closest('[data-role="adsgram-task-section"]');p?p.remove():l.remove(),a.onUnavailable?.(),a.onUpdated()};n.addEventListener("reward",()=>{const p=Date.now();if(!(p-h<1500)){h=p;try{localStorage.setItem(Ue,qe())}catch{}c.queueGoldenCrate(1),v.playRarityFanfare("legendary"),d.haptic("success"),d.trackEvent("ad_task_reward",{block_id:r,source:a.source,reward:"golden_crate"}),a.onToast(`${e("shopTaskToast")}: ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()}});let u=!1;const i=p=>{u||(u=!0,d.trackEvent("ad_task_error",{block_id:r,source:a.source,reason:p.slice(0,32)})),o()};n.addEventListener("onBannerNotFound",()=>i("banner_not_found")),n.addEventListener("bannerNotFound",()=>i("banner_not_found")),n.addEventListener("onError",()=>i("sdk_error")),n.addEventListener("error",()=>i("sdk_error")),n.addEventListener("tooLongSession",()=>i("too_long_session"))}function Ye(t,a){const l=(o,u,i,p,b)=>{if(!d.isProductVisibleInShop(o))return"";const y=d.hasPurchase(o),s=d.getProductPriceInfo(o),$=s?.currencyIconUrl&&s.value?`<span class="iap-price-val">${g(s.value)}</span><img class="iap-currency-ico" src="${g(s.currencyIconUrl)}" alt="${g(s.currencyCode||"")}" width="19" height="19" decoding="async" />`:s?.currencyCode==="XTR"&&s.value?`<span class="iap-price-val">${g(s.value)}</span>${f("tgStar",19,"iap-star-ico")}`:g(s?.label||d.getProductPrice(o)),k=!y&&b?.badge?`<span class="shop-bundle-pill">${g(b.badge)}</span>`:"";return`
      <div class="shop-row ${b?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${b?.featured?"is-bundle":""}">${f(u,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${i}</b>
            ${k}
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn ${y?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${o}" ${y?"disabled":""}>
          ${y?`${w("check","sm")} ${e("purchased")}`:$}
        </button>
      </div>
    `};let n=!1,r=!1;const h=()=>{d.hasPurchase("unlimited_xray")||`${f("battery","xl")}${e("xrayScan")}${e("xrayRefillDesc")}${w("video","sm")}`;const u=Ce(c.data);u>0&&`${Math.floor(u/60)}${String(u%60).padStart(2,"0")}`;const i=[l("pack_boost","xray",e("iapPackBoostTitle"),e("iapPackBoostDesc"),{badge:e("iapPackBoostBadge")}),l("pack_golden","gift",e("iapPackGoldenTitle"),e("iapPackGoldenDesc"),{badge:e("iapPackGoldenBadge")}),l("pack_mega","crown",e("iapPackMegaTitle"),e("iapPackMegaDesc"),{featured:!0,badge:e("iapPackMegaBadge")})].filter(Boolean).join(""),p=[l("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")}),l("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),l("vip_pass","star",e("iapVipPassTitle"),e("iapVipPassDesc")),l("master_pass","polisher",e("iapMasterPassTitle"),e("iapMasterPassDesc")),l("unlimited_xray","xray",e("iapXrayTitle"),e("iapXrayDesc"))].filter(Boolean).join("");d.isRewardedAvailable();const b=P(),y=`
        <div class="shop-row">
          <div class="shop-icon">${f("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgShareInviteTitle")}</b>
              ${b?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${T} ${w("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${b?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${w("share","sm")} ${e("tgShareBtn")}</button>
        </div>
        `,s=Z()?`
        <div class="shop-row">
          <div class="shop-icon">${f("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgStoryTitle")}</b>
              ${b?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${T} ${w("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${b?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${w("sparkle","sm")} ${e("tgStoryBtn")}</button>
        </div>
        `:"",$=!Re(),k=!n&&ee()?`
        <div class="shop-row">
          <div class="shop-icon">${f("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${$?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Y} ${w("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${$?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${w("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",m="",L="",F=ve(r)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${e("shopSecFreeTask")}</div>
        <div class="shop-list">${be()}</div>
      </div>
      `:"",R=y||s||k||L?`
      <div class="shop-section-label">${e("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${k}
        ${y}
        ${s}
        ${m}
      </div>
      `:"";return`
      ${F}
      ${i?`
            <div class="shop-section-label">${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${i}</div>
          `:""}
      ${p?`
            <div class="shop-section-label">${e("shopSecPremium")}</div>
            <div class="shop-list">${p}</div>
          `:""}
      ${R}
    `};t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${f("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body shop-scroll">
      <div class="shop-body" data-role="shop-body">${h()}</div>
      <div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
      ${oe()&&a.devActions?`<details class="shop-dev-panel">
              <summary class="shop-dev-summary">Dev QA Tools</summary>
              <div class="shop-dev-content">
                <div class="shop-dev-group-title">Ресурсы</div>
                <div class="shop-dev-grid">
                  <button class="shop-dev-btn" type="button" data-dev="coins-10k">+10 тыс. ₵</button>
                  <button class="shop-dev-btn" type="button" data-dev="coins-10m">+10 млн ₵</button>
                  <button class="shop-dev-btn" type="button" data-dev="xray-10">+10 Рентген</button>
                  <button class="shop-dev-btn" type="button" data-dev="happy-hour">Счастливый час</button>
                </div>

                <div class="shop-dev-group-title">Тест механик</div>
                <div class="shop-dev-grid">
                  <button class="shop-dev-btn" type="button" data-dev="tier-golden">Золотой ящик</button>
                  <button class="shop-dev-btn" type="button" data-dev="tier-lacquer">Лаковая шкатулка</button>
                  <button class="shop-dev-btn" type="button" data-dev="tier-safe">Сейф</button>
                  <button class="shop-dev-btn" type="button" data-dev="phase-restore">Чистка + Апгрейд</button>
                  <button class="shop-dev-btn" type="button" data-dev="phase-trade">Прилавок / Аукцион</button>
                  <button class="shop-dev-btn" type="button" data-dev="offline-modal">Оффлайн-доход</button>
                </div>

                <div class="shop-dev-group-title">Пресеты прогресса</div>
                <div class="shop-dev-grid">
                  <button class="shop-dev-btn" type="button" data-dev="preset-tokyo-ready">Готов к Токио</button>
                  <button class="shop-dev-btn" type="button" data-dev="preset-all-locs">Всё (10/10)</button>
                  <button class="shop-dev-btn" type="button" data-dev="max-upgrades">Апгрейды МАКС</button>
                  <button class="shop-dev-btn" type="button" data-dev="reset-daily">Сброс дня / дуэли</button>
                </div>

                <div class="shop-dev-group-title">Язык (QA)</div>
                <div class="shop-dev-langs">
                  ${Me.map(o=>`<button class="shop-dev-lang-btn ${A()===o?"is-active":""}" type="button" data-dev-lang="${o}">${o.toUpperCase()}</button>`).join("")}
                </div>

                <div class="shop-dev-bar">
                  <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                </div>
              </div>
            </details>`:""}
      </div>
    </div>
  `,o=>{let u=!1;const i=o.querySelector('[data-role="shop-body"]'),p=()=>{i&&(i.innerHTML=h(),y())},b=s=>{u=s,o.querySelectorAll(".shop-body button").forEach($=>{$.dataset.buy?$.disabled=s||d.hasPurchase($.dataset.buy):$.disabled=s})},y=()=>{i&&(i.querySelectorAll("[data-buy]").forEach(s=>{s.addEventListener("click",async()=>{if(u)return;const $=s.dataset.buy;b(!0),await d.buyProduct($)?$==="pack_boost"?(c.refillXray(8),c.activateHappyHour(10*6e4),v.playRarityFanfare("epic"),d.haptic("success"),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),o.isConnected&&(u=!1,p())):$==="pack_golden"?(c.refillXray(12),c.activateHappyHour(20*6e4),c.queueGoldenCrate(2),v.playRarityFanfare("legendary"),d.haptic("success"),a.onToast(`2× ${e("goldenShort")} + 12 ${e("xrayScan")} • ${e("shopHappyHourTitle")}!`),a.onUpdated(),o.isConnected&&t.close(),a.onGoldenGranted?.()):$==="pack_mega"?(c.refillXray(25),c.activateHappyHour(60*6e4),c.queueGoldenCrate(5),v.playRarityFanfare("mythic"),d.haptic("success"),a.onToast(`5× ${e("goldenShort")} + 25 ${e("xrayScan")} • 60m +25%!`),a.onUpdated(),o.isConnected&&t.close(),a.onGoldenGranted?.()):(c.onIapPurchased(),v.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),o.isConnected&&t.close()):o.isConnected&&b(!1)})}),$e(i,{source:"shop",onUnavailable:()=>{r=!0},onRewarded:()=>{o.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),i.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{u||(v.playClick(),G(Fe(A())),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),a.onToast(`+${T} ${e("xrayScan")}!`),a.onUpdated(),p()))}),i.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{u||(v.playClick(),K(re(A()),e("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),a.onToast(`+${T} ${e("xrayScan")}!`),a.onUpdated(),p())))}),i.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(u)return;v.playClick(),De(()=>{n=!0,d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:c.data.currentLocation}),ae()&&(c.refillXray(Y),v.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),o.isConnected&&p()})&&d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:c.data.currentLocation})}),i.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(u)return;b(!0),await d.showRewardedVideo("shop_xray")?(c.refillXray(3),v.playUpgrade(),a.onToast(`+3 ${e("xrayScan")}`),a.onUpdated(),o.isConnected&&t.close()):o.isConnected&&(a.onToast(e("adUnavailable")),b(!1))}),i.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(u)return;b(!0),await d.showRewardedVideo("shop_happy_hour")?(c.activateHappyHour(),v.playRarityFanfare("epic"),a.onToast(`${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),o.isConnected&&(u=!1,p())):o.isConnected&&(a.onToast(e("adUnavailable")),b(!1))}))};if(y(),o.querySelectorAll('[data-act="close"]').forEach(s=>{s.addEventListener("click",()=>{v.playClick(),t.close()})}),ee()&&Be(s=>{(s==="unsupported"||s==="added")&&(n=!0,s==="added"&&ae()&&(c.refillXray(Y),v.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),o.isConnected&&p())}),o.querySelectorAll("[data-legal]").forEach(s=>{s.addEventListener("click",$=>{const k=window.Telegram?.WebApp;typeof k?.openLink=="function"&&($.preventDefault(),k.openLink(s.href))})}),oe()&&a.devActions){const s=a.devActions;o.querySelectorAll("[data-dev]").forEach(k=>{k.addEventListener("click",()=>{if(u)return;v.playClick();const m=k.dataset.dev;m==="coins-10k"?s.addCoins(1e4):m==="coins-10m"?s.addCoins(1e7):m==="xray-10"?s.addXray(10):m==="happy-hour"?(s.activateHappyHour(),p()):m==="tier-golden"?(t.close(),s.spawnTier("golden")):m==="tier-lacquer"?(t.close(),s.spawnTier("lacquer")):m==="tier-safe"?(t.close(),s.spawnTier("safe")):m==="phase-restore"?(t.close(),s.launchRestoreUpgrade()):m==="phase-trade"?(t.close(),s.launchVipTrade()):m==="offline-modal"?(s.triggerOffline(),t.close()):m==="preset-tokyo-ready"?(t.close(),s.presetReadyForTokyo()):m==="preset-all-locs"?(t.close(),s.presetAllLocations()):m==="max-upgrades"?(s.maxUpgrades(),t.close()):m==="reset-daily"&&(s.resetDailyCooldowns(),p())})}),o.querySelectorAll("[data-dev-lang]").forEach(k=>{k.addEventListener("click",()=>{if(u)return;const m=k.dataset.devLang;m&&(v.playClick(),t.close(),s.setLanguage(m))})});const $=o.querySelector('[data-act="dev-reset"]');if($){let k=!1,m=null;$.addEventListener("click",async()=>{if(!u){if(v.playClick(),!k){k=!0,$.classList.add("is-armed"),$.textContent="Точно сбросить? Нажми ещё раз",m!==null&&window.clearTimeout(m),m=window.setTimeout(()=>{k=!1,$.isConnected&&($.classList.remove("is-armed"),$.textContent="Сбросить прогресс (Dev)")},5e3);return}m!==null&&window.clearTimeout(m),b(!0),$.disabled=!0,$.textContent="Сбрасываю...",await c.resetProgressForDev(),window.location.reload()}})}}})}function je(t,a){const l=d.isProductVisibleInShop("pack_boost")&&!d.hasPurchase("pack_boost"),n=ve(!1);if(!l&&!n)return!1;const r=d.getProductPriceInfo("pack_boost"),h=r?.currencyIconUrl&&r.value?`<span class="iap-price-val">${g(r.value)}</span><img class="iap-currency-ico" src="${g(r.currencyIconUrl)}" alt="${g(r.currencyCode||"")}" width="19" height="19" decoding="async" />`:r?.currencyCode==="XTR"&&r.value?`<span class="iap-price-val">${g(r.value)}</span>${f("tgStar",19,"iap-star-ico")}`:g(r?.label||d.getProductPrice("pack_boost")),o=l?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${f("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${g(e("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${h}
        </button>
      </div>
    `:"",u=n?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${l?`<div class="starter-offer-or">${g(e("starterOfferOrFree"))}</div>`:""}
        ${be()}
      </div>
    `:"";return d.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${l?"iap":"noiap"}_${n?"task":"notask"}`,location_id:c.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${f("sparkle","lg")} ${e("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      </div>
      ${o}
      ${u}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,i=>{let p=!1;const b=i.querySelector('[data-act="buy-starter"]');b?.addEventListener("click",async()=>{if(p)return;p=!0,b.disabled=!0,await d.buyProduct("pack_boost")?(c.refillXray(8),c.activateHappyHour(10*6e4),v.playRarityFanfare("epic"),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:c.data.currentLocation}),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),i.isConnected&&t.close()):i.isConnected&&(p=!1,b.disabled=!1)}),$e(i,{source:"starter_offer",onUnavailable:()=>{!l&&i.isConnected&&t.close()},onRewarded:()=>{i.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),i.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{p||(v.playClick(),t.close())})})}),!0}function Ze(t,a){const l=d.isProductVisibleInShop("tycoon_bundle")&&!d.hasPurchase("tycoon_bundle"),n=d.isProductVisibleInShop("pack_mega");if(!l&&!n)return!1;const r=u=>{const i=d.getProductPriceInfo(u);return i?.currencyIconUrl&&i.value?`<span class="iap-price-val">${g(i.value)}</span><img class="iap-currency-ico" src="${g(i.currencyIconUrl)}" alt="${g(i.currencyCode||"")}" width="19" height="19" decoding="async" />`:i?.currencyCode==="XTR"&&i.value?`<span class="iap-price-val">${g(i.value)}</span>${f("tgStar",19,"iap-star-ico")}`:g(i?.label||d.getProductPrice(u))},h=l?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${f("crown","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapTycoonBundleTitle")}</b>
            <span class="shop-bundle-pill">${g(e("iapBundleBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapTycoonBundleDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="tycoon_bundle">
          ${r("tycoon_bundle")}
        </button>
      </div>
    `:"",o=n?`
      <div class="shop-row">
        <div class="shop-icon">${f("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackMegaTitle")}</b>
            <span class="shop-bundle-pill">${g(e("iapPackMegaBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackMegaDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="pack_mega">
          ${r("pack_mega")}
        </button>
      </div>
    `:"";return d.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_shown",target_id:`${l?"tycoon":"notycoon"}_${n?"mega":"nomega"}`,location_id:c.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${f("crown","lg")} ${e("tycoonOfferTitle")}</div>
        <div class="starter-offer-sub">${e("tycoonOfferSub")}</div>
      </div>
      ${h}
      ${o}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,u=>{let i=!1;const p=Array.from(u.querySelectorAll("[data-buy-offer]")),b=y=>{i=y,p.forEach(s=>{s.disabled=y})};p.forEach(y=>{y.addEventListener("click",async()=>{if(i)return;const s=y.dataset.buyOffer;b(!0),await d.buyProduct(s)?(s==="pack_mega"?(c.refillXray(25),c.activateHappyHour(60*6e4),c.queueGoldenCrate(5),v.playRarityFanfare("mythic"),d.haptic("success"),a.onToast(`5× ${e("goldenShort")} + 25 ${e("xrayScan")} • 60m +25%!`),a.onUpdated(),u.isConnected&&t.close(),a.onGoldenGranted?.()):(c.onIapPurchased(),v.playRarityFanfare("mythic"),d.haptic("success"),a.onToast(`${e("purchased")}!`),a.onUpdated(),u.isConnected&&t.close()),d.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:s,location_id:c.data.currentLocation})):u.isConnected&&b(!1)})}),u.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{i||(v.playClick(),t.close())})})}),!0}function Ke(t,a,l,n){const r=j[a.rarity],o=!n&&l.cityId==="tokyo"?"museumHintTokyo":a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",u=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${r.color}; --rar-glow:${r.glow}; --hall-color:${l.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${f(l.icon,"sm")}
        <span>${D(l.name)}</span>
      </div>

      <div class="exhibit-stage ${n?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${_e(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${n?D(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${r.darkText?"rar-dark":""}" style="background:${r.color}">${D(r.name)}</span>
      </div>

      ${n?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${S(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${u}</div>
            </div>
            ${Z()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${w("share","sm")} ${e("tgShareBtn")}${P()?` +${T}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${w("sparkle","sm")} ${e("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${w("share","sm")} ${e("tgShareBtn")}${P()?` (+${T} ${e("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${e(o)}</div>`}
    </div>
  `,i=>{if(n){const p=i.querySelector('[data-act="tg-share-exhibit"]'),b=i.querySelector('[data-act="tg-story-exhibit"]'),y=()=>{p&&(p.innerHTML=`${w("share","sm")} ${e("tgShareBtn")}`)};p?.addEventListener("click",()=>{v.playClick(),G(Ee(A(),D(a.name),D(r.name),S(a.baseValue))),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),y())}),b?.addEventListener("click",()=>{v.playClick(),K(re(A(),D(a.name),D(r.name),S(a.baseValue)),e("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:c.data.currentLocation}),M()&&(c.refillXray(T),v.playUpgrade(),y()))})}i.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{v.playClick(),t.close()})})})}function Qe(t){v.playRarityFanfare("mythic"),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${f("torii",38)}</div>
        <div class="modal-title">${e("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${e("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${f("map","md")}</span>
          <span>${e("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${f("museum","md")}</span>
          <span>${e("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${f("sparkle","md")}</span>
          <span>${e("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${w("parcel","sm")} ${e("tokyoWelcomeBtn")}
      </button>
    </div>
  `,a=>{a.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{v.playClick(),t.close()})})})}function ze(t){}export{oe as isDevToolsEnabled,Ae as showDailyModal,Oe as showDailyParcelResultModal,Xe as showDuelInviteModal,Ne as showDuelResultModal,We as showLeaderboardModal,Ke as showMuseumExhibitModal,Ge as showOfflineModal,Ye as showShopModal,je as showStarterOfferModal,Qe as showTokyoWelcomeModal,Ze as showTycoonOfferModal,ze as showWebDemoLimitModal};
