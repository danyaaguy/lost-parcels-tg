import{u as g,t as a,n as T,b as k,f as d,s as $,D as z,C as ra,E as ca,F as ua,G as pa,H as sa,J as ia,g as G,K as ya,L as $a,M as ha,N as j,l as H,O as va,Q as la,S as ba,r as fa,T as U,U as oa,V as ma,X as ga}from"./bootstrapGame-hPw_evaf.js";import{p as c}from"./index-Dufzh6nt.js";import{a as J,b as ka,d as K,e as B,f as N,o as Q,g as P,h as O,i as wa,j as da,k as xa,l as Sa,m as Z,n as Ta,p as aa,q as Ca}from"./telegramShare-t0oyvyh3.js";function R(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ra(s,t,o,u){const l=c.isRewardedAvailable();s.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${g("manager","hero")} ${g("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${T(t)}</div>
      <div class="modal-actions">
        ${l?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${a("collectDoubleAd")} • +${T(t*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${k("ruble","md")} ${a("collectNormal")} (+${T(t)})
        </button>
      </div>
    </div>
  `,m=>{let r=!1;const x=Array.from(m.querySelectorAll("button")),h=f=>{x.forEach(b=>{b.disabled=f})};m.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{r||d.pendingOfflineCoins<=0||(r=!0,h(!0),d.claimOfflineCoins(1),$.playCoins(),s.close(),o())}),m.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(r||d.pendingOfflineCoins<=0)return;r=!0,h(!0);const f=await c.showRewardedVideo();if(m.isConnected){if(d.pendingOfflineCoins<=0){s.close();return}f?(d.claimOfflineCoins(2),$.playRarityFanfare("epic"),s.close(),o()):(r=!1,h(!1),u?.(a("adUnavailable")))}})},{dismissible:!1})}function ta(s){const t="#2B1B12",o="#FFF394",u="#FFE44D",l="#FFAD14",m="#DF8708",r="#FFFDF6",x=(b,e,i,v,w=!1)=>{const S=i*.72,E=v?Math.max(2,i*.14):Math.max(1.8,i*.12),n=w?l:u,y=w?"#EA930C":l,p=i/16,L=v?`<path d="M${(b+3.4*p).toFixed(1)} ${(e-3*p).toFixed(1)} A${(4.4*p).toFixed(1)} ${(4.4*p).toFixed(1)} 0 1 0 ${(b+3.4*p).toFixed(1)} ${(e+3*p).toFixed(1)} M${b.toFixed(1)} ${(e-5.8*p).toFixed(1)} V${(e+5.8*p).toFixed(1)}" fill="none" stroke="${t}" stroke-width="${(2.3*p).toFixed(1)}"/>`:"";return`
      <circle cx="${b}" cy="${(e+E).toFixed(1)}" r="${i}" fill="${m}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${e}" r="${i}" fill="${n}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${e}" r="${S.toFixed(1)}" fill="${y}"/>
      <path d="M${(b-i*.62).toFixed(1)} ${(e-i*.34).toFixed(1)} A${(i*.72).toFixed(1)} ${(i*.72).toFixed(1)} 0 0 1 ${(b+i*.25).toFixed(1)} ${(e-i*.68).toFixed(1)}" fill="none" stroke="${r}" stroke-width="2.2" opacity="0.88"/>
      ${L}
    `},h=(b,e,i,v,w,S=!1)=>{const E=(b-i).toFixed(1),n=(b+i).toFixed(1),y=(e+w).toFixed(1),p=e.toFixed(1),L=`M${E} ${p} V${y} A${i} ${v} 0 0 0 ${n} ${y} V${p} Z`,M=`M${(b+i*.25).toFixed(1)} ${p} V${(e+w+v*.968).toFixed(1)} A${i} ${v} 0 0 0 ${n} ${y} V${p} Z`,q=`M${(b-i*.68).toFixed(1)} ${(e+v*.62).toFixed(1)} V${(e+w+v*.62).toFixed(1)}`,I=S?`
        <ellipse cx="${b}" cy="${p}" rx="${(i*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${l}"/>
        <path d="M${(b-i*.56).toFixed(1)} ${(e-v*.2).toFixed(1)} Q${b} ${(e-v*.78).toFixed(1)} ${(b+i*.44).toFixed(1)} ${(e-v*.26).toFixed(1)}" fill="none" stroke="${r}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${L}" fill="${l}"/>
      <path d="${M}" fill="${m}" opacity="0.72"/>
      <path d="${q}" stroke="${o}" stroke-width="3" opacity="0.7"/>
      <path d="${L}" fill="none" stroke="${t}" stroke-width="2.4"/>
      <ellipse cx="${b}" cy="${p}" rx="${i}" ry="${v}" fill="${u}" stroke="${t}" stroke-width="2.4"/>
      ${I}
    `};let f="";switch(s){case 1:f=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${x(32,27,17,!0,!1)}
      `;break;case 2:f=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${x(40.5,23,13.5,!1,!0)}
        ${x(23.5,30,15.2,!0,!1)}
      `;break;case 3:f=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${h(32,37.5,16,6.2,5.5,!1)}
        ${h(33.2,29.5,16,6.2,5.5,!1)}
        ${h(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:f=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${h(41,38.5,13,5.1,4.8,!1)}
        ${h(41.8,31.5,13,5.1,4.8,!1)}
        ${h(40.5,24.5,13,5.1,4.8,!1)}
        ${h(41.2,17.5,13,5.1,4.8,!0)}
        ${h(22.5,40,12.8,5,4.8,!1)}
        ${h(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:f=`
        <ellipse cx="32" cy="50" rx="21" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        <!-- Soft scalloped gathered sack top -->
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${t}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${t}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${t}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${t}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${u}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${l}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${t}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${h(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:f=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${l}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${l}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${t}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${t}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${l}" stroke="${t}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${l}" stroke="${t}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${u}" stroke="${t}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${r}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${u}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${u}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${t}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${t}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${u}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${t}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${t}" stroke-width="1.7"/>
      `;break;default:return f=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${o}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${u}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${l}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${t}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${t}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${t}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${t}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${t}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${r}" stroke="${t}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${f}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${f}</g></svg>`}function ea(){const s=new Date,t=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,0,0,0),o=Math.max(0,Math.floor((t.getTime()-s.getTime())/1e3)),u=String(Math.floor(o/3600)).padStart(2,"0"),l=String(Math.floor(o%3600/60)).padStart(2,"0"),m=String(o%60).padStart(2,"0");return`${u}:${l}:${m}`}function Ea(s,t,o,u,l){const m=d.canClaimDaily(),r=d.data.dailyStreak%z.length,x=m?r:-1,h=z.map((C,_)=>ra(_,d.data)),f=h[r],b=ca(),e=ua(),i=pa(),v=sa(),w=G[v.topRarity],S=!!l,E=S?ia():0,n=C=>m?C<r:r===0?!0:C<r,y=(C,_)=>{const V=n(_),A=_===x;return`
      <div
        class="daily-cell ${V?"claimed":""} ${A?"today":""}"
        ${A?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${V?k("check","xs"):""}
          <span>${A?a("dailyTodayTag"):`${a("dayLabel")} ${C.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(C.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${T(C.coins)}</div>
          <div class="daily-xray-chip">${k("xray","xs")} <span>+${C.xrayCharges}</span></div>
        </div>
      </div>
    `},p=h.slice(0,6).map(y).join(""),L=h[6],M=n(6),q=x===6,I=`
    <div
      class="daily-cell day7 ${M?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${M?`${k("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${T(L.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${k("xray","xs")} +${L.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${k("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;s.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${g("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${p}
        ${I}
      </div>
      ${u||e?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${g("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${e?e.num:b}</span>
                  ${e?`<span class="shop-active-pill" style="--pill-accent:#23A858">${T(e.totalValue)}</span>`:""}
                  ${i.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${i.current}d</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e?j(e.rarities):a("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${e?`${a("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${w.color}">${H(w.name)}</b>`:`${a("dailyBoxStreakReward")}: ${ya}d = +${$a} ${a("xrayScan")}`}
                </div>
              </div>
              ${e?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${k("share","sm")} ${a("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${S?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${g("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${E}/${ha}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${E>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${E<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${m?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${k("check","md")} ${a("claimBtn")} ${T(f.coins)}
              </button>
              ${c.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${a("collectDoubleAd")} • ${T(f.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${k("check","xs")} <span>${a("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${ea()}</b>
                </div>
              </div>
            `}
      </div>
    </div>
  `,C=>{let _=!1;const V=Array.from(C.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),A=D=>{V.forEach(F=>{F.disabled=D})},X=D=>{const F=d.claimDaily(D);F&&(o(`+${T(F.coins)} • +${F.xrayCharges} ${a("xrayScan")}`),s.close(),F.freeGolden&&t())};C.querySelectorAll('[data-act="claim"]').forEach(D=>{const F=()=>{_||(_=!0,A(!0),X(1))};D.addEventListener("click",F),D.tagName!=="BUTTON"&&D.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),F())})}),C.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(_)return;_=!0,A(!0);const D=await c.showRewardedVideo();if(!C.isConnected){if(D){const F=d.claimDaily(2);F&&(o(`+${T(F.coins)} • +${F.xrayCharges} ${a("xrayScan")}`),F.freeGolden&&t())}return}D?X(2):(_=!1,A(!1),o(a("adUnavailable")))}),C.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{_||($.playClick(),s.close(),u?.())}),C.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{e&&($.playClick(),na(e,o))}),C.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{_||E<=0||($.playClick(),s.close(),l?.())}),C.querySelectorAll('[data-act="close"]').forEach(D=>{D.addEventListener("click",()=>{$.playClick(),s.close()})});const W=C.querySelector('[data-role="daily-timer"]');if(W){const D=window.setInterval(()=>{if(!W.isConnected){window.clearInterval(D);return}if(d.canClaimDaily()){window.clearInterval(D),Ea(s,t,o,u,l);return}W.textContent=ea()},1e3)}})}function na(s,t){const o=T(s.totalValue),u=la(U(),s,o);{const l=s.totalValue>0?oa(`d${s.num}`,s.totalValue):xa;O(u,l),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${s.num}`,location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),t(`+${B} ${a("xrayScan")}!`));return}}function Ba(s,t){const o=T(s.totalValue),u=ga(U(),s,o);{const l=oa(s.seed,Math.max(1,s.totalValue));O(u,l),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${s.seed}`,location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),t(`+${B} ${a("xrayScan")}!`));return}}function Fa(s,t,o){const u=T(t.totalValue),l=j(t.rarities),m=K(),r=sa(t.date),x=G[r.topRarity];s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="web-demo-icon">${g("trophy","xl")}</div>
      <div class="modal-title">${a("dailyBoxDoneTitle")} #${t.num}</div>
      <div class="daily-streak-pill">
        ${a("dailyBoxStreakBadge")}: <b>${t.streak}d</b>${t.streakRewardXray>0?` · +${t.streakRewardXray} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(t.rarities.join(", "))}">${l}</div>
      <div class="daily-result-total">${u}</div>
      <div class="daily-tomorrow-pill">
        ${a("dailyBoxTomorrowHint")} #${r.num}: <b style="color:${x.color}">${H(x.name)}</b>
      </div>
      <div class="daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${k("share","sm")} ${`${a("duelShareBtn")}${N()?` (+${B} ${a("xrayScan")})`:""}`}
        </button>
        ${m?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${k("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,h=>{h.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{$.playClick(),na(t,o)}),h.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{$.playClick();const f=la(U(),t,u).replace(/\n/g," | ");Q(f,a("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${t.num}`,location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),o(`+${B} ${a("xrayScan")}!`)))}),h.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{$.playClick(),s.close()})})})}function Aa(s,t,o){const u=t.dailyNum?`${a("dailyBoxTitle")} #${t.dailyNum}`:va(t.seed);s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="web-demo-icon">${g("trophy","xl")}</div>
      <div class="modal-title">${a("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${R(u)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${a("duelInviteTarget")}</div>
      <div class="daily-result-total">${T(t.targetScore)}</div>
      <div class="daily-result-sub">${a("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${k("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,l=>{l.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{$.playClick(),s.close(),o()}),l.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{$.playClick(),s.close()})})})}function Ma(s,t,o,u){const l=j(t.rarities),m=t.outcome==="win"?a("duelResultWinTitle"):t.outcome==="tie"?a("duelResultTieTitle"):t.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),r=ia()>0,x=t.diff>0?"+":"",h=t.outcome==="win"?"is-win":t.outcome==="loss"?"is-loss":"";s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="web-demo-icon">${g("trophy","xl")}</div>
      <div class="modal-title">${m}</div>
      <div class="daily-streak-pill">
        ${R(t.label)}${t.outcome==="win"?` · ${a("duelResultWinBonus")} +${ba} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(t.rarities.join(", "))}">${l}</div>
      ${t.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${t.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultYou")}</div>
                <div class="duel-score-val">${T(t.totalValue)}</div>
              </div>
              <div class="duel-score-box ${t.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultFriend")}</div>
                <div class="duel-score-val">${T(t.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${h}">${x}${T(t.diff)}</div>
          `:`
            <div class="daily-result-total">${T(t.totalValue)}</div>
            <div class="daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${k("share","sm")} ${`${a("duelShareBtn")}${N()?` (+${B} ${a("xrayScan")})`:""}`}
        </button>
        ${r?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,f=>{f.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{$.playClick(),Ba(t,u)}),f.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{$.playClick(),s.close(),o()}),f.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{$.playClick(),s.close()})})})}async function Ha(s){let t=null,o=null;const u=async()=>{await c.submitWealthScore(d.data.totalEarned,!0);const l=await c.getWealthLeaderboard();if(!t||!t.isConnected)return;const m=l.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:l.map((r,x)=>{const h=r.isPlayer&&r.name==="YOU"?a("playerYou"):r.name||a("playerGuest"),f=R(h),b=x>0?l[x-1].rank:0,e=b>0&&r.rank>b+1?'<div class="lb-divider">• • •</div>':"",i=r.rank===1?" rank-1":r.rank===2?" rank-2":r.rank===3?" rank-3":"";return`${e}
            <div class="lb-row${i}${r.isPlayer?" me":""}">
              <span class="lb-rank">#${r.rank}</span>
              <span class="lb-name">${f}</span>
              <span class="lb-score">${T(r.score)}</span>
            </div>
          `}).join("");if(t.innerHTML=m,o&&o.isConnected)if(c.canSignIn()){o.style.display="flex",o.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const r=o.querySelector('[data-act="sign-in"]');r?.addEventListener("click",async()=>{r.disabled=!0,$.playClick();const x=await c.signIn();!t||!t.isConnected||(x?(t.innerHTML='<div class="modal-hint">…</div>',await u()):r.disabled=!1)})}else o.style.display="none",o.innerHTML=""};s.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${T(d.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,l=>{t=l.querySelector(".lb-list"),o=l.querySelector(".lb-signin-box"),l.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{$.playClick(),s.close()})})}),await u()}function qa(s,t){const o=(e,i,v,w,S)=>{if(!c.isProductVisibleInShop(e))return"";const E=c.hasPurchase(e),n=c.getProductPriceInfo(e),y=n?.currencyIconUrl&&n.value?`<span class="iap-price-val">${R(n.value)}</span><img class="iap-currency-ico" src="${R(n.currencyIconUrl)}" alt="${R(n.currencyCode||"")}" width="19" height="19" decoding="async" />`:R(n?.label||c.getProductPrice(e)),p=!E&&S?.badge?`<span class="shop-bundle-pill">${R(S.badge)}</span>`:"";return`
      <div class="shop-row ${S?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${S?.featured?"is-bundle":""}">${g(i,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${p}
          </div>
          <div class="shop-desc">${w}</div>
        </div>
        <button class="btn ${E?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${e}" ${E?"disabled":""}>
          ${E?`${k("check","sm")} ${a("purchased")}`:y}
        </button>
      </div>
    `};let u=!1,l=!1,m=0;const r="task-64118".trim(),x=!1,h=()=>{if(typeof window>"u")return!1;const i=window.Telegram?.WebApp?.initDataUnsafe?.user,v=i?.id!==void 0&&i?.id!==null?String(i.id):"",w=(i?.username||"").trim().replace(/^@/,"").toLowerCase();return v==="629799294"||w==="danyaaguy"},f=()=>{if(l||!r||typeof window>"u"||h()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const e=window.Telegram?.WebApp;return!!(e&&(e.initData||e.platform&&e.platform!=="unknown"))||x},b=()=>{const e=c.hasPurchase("unlimited_xray"),i=e?"":`
        <div class="shop-row">
          <div class="shop-icon">${g("battery","xl")}</div>
          <div class="shop-info">
            <b>${a("xrayScan")} +3</b>
            <div class="shop-desc">${a("xrayRefillDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-xray">${a("xrayRefillAd")}</button>
        </div>
      `,v=d.data.boosters.auctionTickets,w=ma(d.data),S=w>0?`<span class="shop-active-pill" style="--pill-accent:#F05E1A">${Math.floor(w/60)}:${String(w%60).padStart(2,"0")}</span>`:"",E=[o("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),o("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),n=[o("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),o("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),o("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),o("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),o("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),y=c.isRewardedAvailable(),p=N(),L=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${g("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${p?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${B} ${k("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${p?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${k("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,M=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${g("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${p?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${B} ${k("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${p?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${k("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",q=!Sa(),I=!u&&J()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${g("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${q?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Z} ${k("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${q?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${k("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",C=y?`
        ${i}
        <div class="shop-row">
          <div class="shop-icon">${g("ticket","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("shopTicketTitle")}</b>
              ${v>0?`<span class="shop-active-pill" style="--pill-accent:#FFAD14">×${v}</span>`:""}
            </div>
            <div class="shop-desc">${a("shopTicketDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-ticket">${a("adBadge")} +1</button>
        </div>
        <div class="shop-row">
          <div class="shop-icon">${g("clock","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("shopHappyHourTitle")}</b>
              ${S}
            </div>
            <div class="shop-desc">${a("shopHappyHourDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-happy">${a("adBadge")} ${a("shopHappyHourDuration")}</button>
        </div>
      `:"",_="",V=e?`+2 ${a("shopTicketTitle")}`:`+5 ${a("xrayScan")}`,A=f()?`
        <div class="shop-task-wrap" data-role="adsgram-task-wrap">
          <adsgram-task
            data-block-id="${R(r)}"
            
            class="adsgram-task-card"
          >
            <span slot="reward" class="adsgram-task-reward">${R(V)}</span>
            <div slot="button" class="btn btn-ad adsgram-task-btn">${R(a("shopTaskGo"))}</div>
            <div slot="claim" class="btn btn-primary adsgram-task-btn">${R(a("shopTaskClaim"))}</div>
            <div slot="done" class="btn btn-secondary adsgram-task-btn">${R(a("shopTaskDone"))}</div>
          </adsgram-task>
        </div>
      `:"",X=y||A||L||M||I||_?`
      <div class="shop-section-label">${g("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${A}
        ${_}
        ${I}
        ${L}
        ${M}
        ${C}
      </div>
      `:"";return`
      ${E?`
            <div class="shop-section-label">${g("sparkle","sm")} ${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${E}</div>
          `:""}
      ${n?`
            <div class="shop-section-label">${g("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${n}</div>
          `:""}
      ${X}
    `};s.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${g("shop","lg")} ${a("shopTitle")}</div>
      </div>
      <div class="shop-body" data-role="shop-body">${b()}</div>
      ${`<div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
            ${h()?`<div class="shop-dev-bar">
                    <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                  </div>`:""}`}
    </div>
  `,e=>{let i=!1;const v=e.querySelector('[data-role="shop-body"]'),w=()=>{v&&(v.innerHTML=b(),E())},S=n=>{i=n,e.querySelectorAll(".shop-body button").forEach(y=>{y.dataset.buy?y.disabled=n||c.hasPurchase(y.dataset.buy):y.disabled=n})},E=()=>{if(v){v.querySelectorAll("[data-buy]").forEach(n=>{n.addEventListener("click",async()=>{if(i)return;const y=n.dataset.buy;S(!0),await c.buyProduct(y)?y==="pack_boost"?(d.refillXray(8),d.grantAuctionTicket(2),$.playRarityFanfare("epic"),c.haptic("success"),t.onToast(`+8 ${a("xrayScan")} • +2 ${a("shopTicketTitle")}!`),t.onUpdated(),e.isConnected&&(i=!1,w())):y==="pack_golden"?(d.refillXray(10),d.grantAuctionTicket(3),d.queueGoldenCrate(1),$.playRarityFanfare("legendary"),c.haptic("success"),t.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")}!`),t.onUpdated(),e.isConnected&&s.close(),t.onGoldenGranted?.()):(d.onIapPurchased(),$.playRarityFanfare("legendary"),t.onToast(`${a("purchased")}!`),t.onUpdated(),e.isConnected&&s.close()):e.isConnected&&S(!1)})});{const n=v.querySelector('[data-role="adsgram-task-wrap"]'),y=n?.querySelector("adsgram-task");if(n&&y){const p=()=>{l=!0,n.remove()};y.addEventListener("reward",()=>{const L=Date.now();if(L-m<1500)return;m=L;const M=c.hasPurchase("unlimited_xray")?`+2 ${a("shopTicketTitle")}`:`+5 ${a("xrayScan")}`;c.hasPurchase("unlimited_xray")?d.grantAuctionTicket(2):d.refillXray(5),$.playRarityFanfare("epic"),c.haptic("success"),c.trackEvent("ad_task_reward",{block_id:r}),t.onToast(`${a("shopTaskToast")}: ${M}!`),t.onUpdated()}),y.addEventListener("onBannerNotFound",p),y.addEventListener("bannerNotFound",p),y.addEventListener("onError",p),y.addEventListener("error",p),y.addEventListener("tooLongSession",p)}v.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{i||($.playClick(),O(Ca(U())),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),t.onToast(`+${B} ${a("xrayScan")}!`),t.onUpdated(),w()))}),v.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{i||($.playClick(),Q(da(U()),a("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),t.onToast(`+${B} ${a("xrayScan")}!`),t.onUpdated(),w())))}),v.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(i)return;$.playClick(),Ta(()=>{u=!0,c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),aa()&&(d.refillXray(Z),$.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),e.isConnected&&w()})&&c.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})})}v.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(i)return;S(!0),await c.showRewardedVideo()?(d.refillXray(3),$.playUpgrade(),t.onToast(`+3 ${a("xrayScan")}`),t.onUpdated(),e.isConnected&&s.close()):e.isConnected&&(t.onToast(a("adUnavailable")),S(!1))}),v.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(i)return;S(!0),await c.showRewardedVideo()?(d.grantAuctionTicket(1),$.playRarityFanfare("rare"),t.onToast(`+1 ${a("shopTicketTitle")}!`),t.onUpdated(),e.isConnected&&(i=!1,w())):e.isConnected&&(t.onToast(a("adUnavailable")),S(!1))}),v.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(i)return;S(!0),await c.showRewardedVideo()?(d.activateHappyHour(),$.playRarityFanfare("epic"),t.onToast(`${a("shopHappyHourTitle")} +25%!`),t.onUpdated(),e.isConnected&&(i=!1,w())):e.isConnected&&(t.onToast(a("adUnavailable")),S(!1))})}};E(),e.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{$.playClick(),s.close()})});{J()&&ka(y=>{(y==="unsupported"||y==="added")&&(u=!0,y==="added"&&aa()&&(d.refillXray(Z),$.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),e.isConnected&&w())}),e.querySelectorAll("[data-legal]").forEach(y=>{y.addEventListener("click",p=>{const L=window.Telegram?.WebApp;typeof L?.openLink=="function"&&(p.preventDefault(),L.openLink(y.href))})});const n=e.querySelector('[data-act="dev-reset"]');if(n){let y=!1,p=null;n.addEventListener("click",async()=>{if(!i){if($.playClick(),!y){y=!0,n.classList.add("is-armed"),n.textContent="Точно сбросить? Нажми ещё раз",p!==null&&window.clearTimeout(p),p=window.setTimeout(()=>{y=!1,n.isConnected&&(n.classList.remove("is-armed"),n.textContent="Сбросить прогресс (Dev)")},5e3);return}p!==null&&window.clearTimeout(p),S(!0),n.disabled=!0,n.textContent="Сбрасываю...",await d.resetProgressForDev(),window.location.reload()}})}}})}function Ua(s,t,o,u){const l=G[t.rarity],m=t.rarity==="common"?"museumHintCommon":t.rarity==="rare"||t.rarity==="epic"?"museumHintMid":"museumHintHigh",r=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');s.open(`
    <div class="modal-card exhibit-modal" style="--rar:${l.color}; --rar-glow:${l.glow}; --hall-color:${o.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${g(o.icon,"sm")}
        <span>${H(o.name)}</span>
      </div>

      <div class="exhibit-stage ${u?"is-owned":"is-locked"} ${t.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${fa(t,{size:118})}</div>
      </div>

      <div class="exhibit-title">${u?H(t.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${l.darkText?"rar-dark":""}" style="background:${l.color}">${H(l.name)}</span>
        <span class="exhibit-status-pill ${u?"is-owned":"is-locked"}">
          ${u?`${k("check","xs")} ${a("museumCollectedTag")}`:`${k("lock","xs")} ${a("museumLockedTag")}`}
        </span>
      </div>

      ${u?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${T(t.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${r}</div>
            </div>
            ${K()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${k("share","sm")} ${a("tgShareBtn")}${N()?` +${B}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${k("sparkle","sm")} ${a("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${k("share","sm")} ${a("tgShareBtn")}${N()?` (+${B} ${a("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${a(m)}</div>`}
    </div>
  `,x=>{if(u){const h=x.querySelector('[data-act="tg-share-exhibit"]'),f=x.querySelector('[data-act="tg-story-exhibit"]'),b=()=>{h&&(h.innerHTML=`${k("share","sm")} ${a("tgShareBtn")}`)};h?.addEventListener("click",()=>{$.playClick(),O(wa(U(),H(t.name),H(l.name),T(t.baseValue))),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${t.rarity}`,location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),b())}),f?.addEventListener("click",()=>{$.playClick(),Q(da(U(),H(t.name),H(l.name),T(t.baseValue)),a("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${t.rarity}`,location_id:d.data.currentLocation}),P()&&(d.refillXray(B),$.playUpgrade(),b()))})}x.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{$.playClick(),s.close()})})})}function Pa(s){}export{Ea as showDailyModal,Fa as showDailyParcelResultModal,Aa as showDuelInviteModal,Ma as showDuelResultModal,Ha as showLeaderboardModal,Ua as showMuseumExhibitModal,Ra as showOfflineModal,qa as showShopModal,Pa as showWebDemoLimitModal};
