import{u as w,t as a,n as T,b as f,f as d,s as r,D as J,C as ca,E as ua,F as ya,G as pa,H as ia,J as la,g as G,K as $a,L as ba,M as ha,N as j,l as M,O as va,Q as oa,S as ma,r as fa,T as U,U as da,V as ga,X as ka}from"./bootstrapGame-CItawOD4.js";import{p as l}from"./index-B8IdcWc9.js";import{a as aa,b as wa,d as K,e as _,f as V,o as Q,g as I,h as O,i as xa,j as na,k as Sa,l as Ta,m as Z,n as Ca,p as ta,q as Ea}from"./telegramShare-t0oyvyh3.js";function R(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fa(s,t,o,y){const n=l.isRewardedAvailable();s.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${w("manager","hero")} ${w("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${T(t)}</div>
      <div class="modal-actions">
        ${n?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${a("collectDoubleAd")} • +${T(t*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${f("ruble","md")} ${a("collectNormal")} (+${T(t)})
        </button>
      </div>
    </div>
  `,g=>{let u=!1;const x=Array.from(g.querySelectorAll("button")),b=m=>{x.forEach(h=>{h.disabled=m})};g.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{u||d.pendingOfflineCoins<=0||(u=!0,b(!0),d.claimOfflineCoins(1),r.playCoins(),s.close(),o())}),g.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(u||d.pendingOfflineCoins<=0)return;u=!0,b(!0);const m=await l.showRewardedVideo();if(g.isConnected){if(d.pendingOfflineCoins<=0){s.close();return}m?(d.claimOfflineCoins(2),r.playRarityFanfare("epic"),s.close(),o()):(u=!1,b(!1),y?.(a("adUnavailable")))}})},{dismissible:!1})}function ea(s){const t="#2B1B12",o="#FFF394",y="#FFE44D",n="#FFAD14",g="#DF8708",u="#FFFDF6",x=(h,e,i,v,S=!1)=>{const k=i*.72,E=v?Math.max(2,i*.14):Math.max(1.8,i*.12),c=S?n:y,p=S?"#EA930C":n,$=i/16,L=v?`<path d="M${(h+3.4*$).toFixed(1)} ${(e-3*$).toFixed(1)} A${(4.4*$).toFixed(1)} ${(4.4*$).toFixed(1)} 0 1 0 ${(h+3.4*$).toFixed(1)} ${(e+3*$).toFixed(1)} M${h.toFixed(1)} ${(e-5.8*$).toFixed(1)} V${(e+5.8*$).toFixed(1)}" fill="none" stroke="${t}" stroke-width="${(2.3*$).toFixed(1)}"/>`:"";return`
      <circle cx="${h}" cy="${(e+E).toFixed(1)}" r="${i}" fill="${g}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${e}" r="${i}" fill="${c}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${e}" r="${k.toFixed(1)}" fill="${p}"/>
      <path d="M${(h-i*.62).toFixed(1)} ${(e-i*.34).toFixed(1)} A${(i*.72).toFixed(1)} ${(i*.72).toFixed(1)} 0 0 1 ${(h+i*.25).toFixed(1)} ${(e-i*.68).toFixed(1)}" fill="none" stroke="${u}" stroke-width="2.2" opacity="0.88"/>
      ${L}
    `},b=(h,e,i,v,S,k=!1)=>{const E=(h-i).toFixed(1),c=(h+i).toFixed(1),p=(e+S).toFixed(1),$=e.toFixed(1),L=`M${E} ${$} V${p} A${i} ${v} 0 0 0 ${c} ${p} V${$} Z`,A=`M${(h+i*.25).toFixed(1)} ${$} V${(e+S+v*.968).toFixed(1)} A${i} ${v} 0 0 0 ${c} ${p} V${$} Z`,q=`M${(h-i*.68).toFixed(1)} ${(e+v*.62).toFixed(1)} V${(e+S+v*.62).toFixed(1)}`,P=k?`
        <ellipse cx="${h}" cy="${$}" rx="${(i*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${n}"/>
        <path d="M${(h-i*.56).toFixed(1)} ${(e-v*.2).toFixed(1)} Q${h} ${(e-v*.78).toFixed(1)} ${(h+i*.44).toFixed(1)} ${(e-v*.26).toFixed(1)}" fill="none" stroke="${u}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${L}" fill="${n}"/>
      <path d="${A}" fill="${g}" opacity="0.72"/>
      <path d="${q}" stroke="${o}" stroke-width="3" opacity="0.7"/>
      <path d="${L}" fill="none" stroke="${t}" stroke-width="2.4"/>
      <ellipse cx="${h}" cy="${$}" rx="${i}" ry="${v}" fill="${y}" stroke="${t}" stroke-width="2.4"/>
      ${P}
    `};let m="";switch(s){case 1:m=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${x(32,27,17,!0,!1)}
      `;break;case 2:m=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${x(40.5,23,13.5,!1,!0)}
        ${x(23.5,30,15.2,!0,!1)}
      `;break;case 3:m=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${b(32,37.5,16,6.2,5.5,!1)}
        ${b(33.2,29.5,16,6.2,5.5,!1)}
        ${b(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:m=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${b(41,38.5,13,5.1,4.8,!1)}
        ${b(41.8,31.5,13,5.1,4.8,!1)}
        ${b(40.5,24.5,13,5.1,4.8,!1)}
        ${b(41.2,17.5,13,5.1,4.8,!0)}
        ${b(22.5,40,12.8,5,4.8,!1)}
        ${b(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:m=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${y}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${n}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${t}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${b(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:m=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${n}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${n}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${t}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${t}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${n}" stroke="${t}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${n}" stroke="${t}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${y}" stroke="${t}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${u}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${t}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${t}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${y}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${t}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${t}" stroke-width="1.7"/>
      `;break;default:return m=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${o}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${y}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${n}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${u}" stroke="${t}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}function sa(){const s=new Date,t=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,0,0,0),o=Math.max(0,Math.floor((t.getTime()-s.getTime())/1e3)),y=String(Math.floor(o/3600)).padStart(2,"0"),n=String(Math.floor(o%3600/60)).padStart(2,"0"),g=String(o%60).padStart(2,"0");return`${y}:${n}:${g}`}function _a(s,t,o,y,n){const g=d.canClaimDaily(),u=d.data.dailyStreak%J.length,x=g?u:-1,b=J.map((C,F)=>ca(F,d.data)),m=b[u],h=ua(),e=ya(),i=pa(),v=ia(),S=G[v.topRarity],k=!!n,E=k?la():0,c=C=>g?C<u:u===0?!0:C<u,p=(C,F)=>{const N=c(F),H=F===x;return`
      <div
        class="daily-cell ${N?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${N?f("check","xs"):""}
          <span>${H?a("dailyTodayTag"):`${a("dayLabel")} ${C.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ea(C.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${T(C.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${C.xrayCharges}</span></div>
        </div>
      </div>
    `},$=b.slice(0,6).map(p).join(""),L=b[6],A=c(6),q=x===6,P=`
    <div
      class="daily-cell day7 ${A?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ea(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${A?`${f("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${T(L.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${f("xray","xs")} +${L.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;s.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${w("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${$}
        ${P}
      </div>
      ${y||e?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${w("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${e?e.num:h}</span>
                  ${e?`<span class="shop-active-pill" style="--pill-accent:#23A858">${T(e.totalValue)}</span>`:""}
                  ${i.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${i.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e?j(e.rarities):a("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${e?`${a("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${S.color}">${M(S.name)}</b>`:`${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${$a}${a("dayShortSuffix")} = +${ba} ${f("xray","xs")}</span>`}
                </div>
              </div>
              ${e?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${f("share","sm")} ${a("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${k?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${w("trophy","lg")}</div>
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
        ${g?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${a("claimBtn")} ${T(m.coins)}
              </button>
              ${l.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${a("collectDoubleAd")} • ${T(m.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${f("check","xs")} <span>${a("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${sa()}</b>
                </div>
              </div>
            `}
        ${l.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,C=>{let F=!1;const N=Array.from(C.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=B=>{N.forEach(D=>{D.disabled=B})},z=B=>{const D=d.claimDaily(B);D&&(o(`+${T(D.coins)} • +${D.xrayCharges} ${a("xrayScan")}`),s.close(),D.freeGolden&&t())};C.querySelectorAll('[data-act="claim"]').forEach(B=>{const D=()=>{F||(F=!0,H(!0),z(1))};B.addEventListener("click",D),B.tagName!=="BUTTON"&&B.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),D())})}),C.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(F)return;F=!0,H(!0);const B=await l.showRewardedVideo();if(!C.isConnected){if(B){const D=d.claimDaily(2);D&&(o(`+${T(D.coins)} • +${D.xrayCharges} ${a("xrayScan")}`),D.freeGolden&&t())}return}B?z(2):(F=!1,H(!1),o(a("adUnavailable")))}),C.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{F||(r.playClick(),s.close(),y?.())}),C.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{e&&(r.playClick(),ra(e,o))}),C.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{F||E<=0||(r.playClick(),s.close(),n?.())});const X=C.querySelector('[data-act="tg-remind"]');X?.addEventListener("click",async()=>{if(F)return;X.disabled=!0,r.playClick();const B=await l.requestBotReminders();C.isConnected&&(B?(d.refillXray(1),r.playUpgrade(),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:d.data.currentLocation}),o(a("tgRemindEnabledToast")),X.remove()):X.disabled=!1)}),C.querySelectorAll('[data-act="close"]').forEach(B=>{B.addEventListener("click",()=>{r.playClick(),s.close()})});const W=C.querySelector('[data-role="daily-timer"]');if(W){const B=window.setInterval(()=>{if(!W.isConnected){window.clearInterval(B);return}if(d.canClaimDaily()){window.clearInterval(B),_a(s,t,o,y,n);return}W.textContent=sa()},1e3)}})}function ra(s,t){const o=T(s.totalValue),y=oa(U(),s,o);{const n=s.totalValue>0?da(`d${s.num}`,s.totalValue):Sa;O(y,n),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${s.num}`,location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),t(`+${_} ${a("xrayScan")}!`));return}}function Ba(s,t){const o=T(s.totalValue),y=ka(U(),s,o);{const n=da(s.seed,Math.max(1,s.totalValue));O(y,n),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${s.seed}`,location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),t(`+${_} ${a("xrayScan")}!`));return}}function Aa(s,t,o){const y=T(t.totalValue),n=j(t.rarities),g=K(),u=ia(t.date),x=G[u.topRarity];s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${a("dailyBoxDoneTitle")} #${t.num}</div>
      <div class="daily-streak-pill">
        ${a("dailyBoxStreakBadge")}: <b>${t.streak}${a("dayShortSuffix")}</b>${t.streakRewardXray>0?` · +${t.streakRewardXray} ${f("xray","xs")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(t.rarities.join(", "))}">${n}</div>
      <div class="daily-result-total">${y}</div>
      <div class="daily-tomorrow-pill">
        ${a("dailyBoxTomorrowHint")} #${u.num}: <b style="color:${x.color}">${M(x.name)}</b>
      </div>
      <div class="daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${g?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${l.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,b=>{b.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{r.playClick(),ra(t,o)});{b.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{r.playClick();const h=oa(U(),t,y).replace(/\n/g," | ");Q(h,a("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${t.num}`,location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),o(`+${_} ${a("xrayScan")}!`)))});const m=b.querySelector('[data-act="tg-remind"]');m?.addEventListener("click",async()=>{m.disabled=!0,r.playClick();const h=await l.requestBotReminders();b.isConnected&&(h?(d.refillXray(1),r.playUpgrade(),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:d.data.currentLocation}),o(a("tgRemindEnabledToast")),m.remove()):m.disabled=!1)})}b.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{r.playClick(),s.close()})})})}function Ma(s,t,o){const y=t.dailyNum?`${a("dailyBoxTitle")} #${t.dailyNum}`:va(t.seed);s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${a("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${R(y)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${a("duelInviteTarget")}</div>
      <div class="daily-result-total">${T(t.targetScore)}</div>
      <div class="daily-result-sub">${a("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,n=>{n.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{r.playClick(),s.close(),o()}),n.querySelectorAll('[data-act="close"]').forEach(g=>{g.addEventListener("click",()=>{r.playClick(),s.close()})})})}function qa(s,t,o,y){const n=j(t.rarities),g=t.outcome==="win"?a("duelResultWinTitle"):t.outcome==="tie"?a("duelResultTieTitle"):t.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),u=la()>0,x=t.diff>0?"+":"",b=t.outcome==="win"?"is-win":t.outcome==="loss"?"is-loss":"";s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${g}</div>
      <div class="daily-streak-pill">
        ${R(t.label)}${t.outcome==="win"?` · ${a("duelResultWinBonus")} +${ma} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(t.rarities.join(", "))}">${n}</div>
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
            <div class="duel-diff-pill ${b}">${x}${T(t.diff)}</div>
          `:`
            <div class="daily-result-total">${T(t.totalValue)}</div>
            <div class="daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${f("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${u?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,m=>{m.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{r.playClick(),Ba(t,y)}),m.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{r.playClick(),s.close(),o()}),m.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{r.playClick(),s.close()})})})}async function Ha(s){let t=null,o=null;const y=async()=>{await l.submitWealthScore(d.data.totalEarned,!0);const n=await l.getWealthLeaderboard();if(!t||!t.isConnected)return;const g=n.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:n.map((u,x)=>{const b=u.isPlayer&&u.name==="YOU"?a("playerYou"):u.name||a("playerGuest"),m=R(b),h=x>0?n[x-1].rank:0,e=h>0&&u.rank>h+1?'<div class="lb-divider">• • •</div>':"",i=u.rank===1?" rank-1":u.rank===2?" rank-2":u.rank===3?" rank-3":"";return`${e}
            <div class="lb-row${i}${u.isPlayer?" me":""}">
              <span class="lb-rank">#${u.rank}</span>
              <span class="lb-name">${m}</span>
              <span class="lb-score">${T(u.score)}</span>
            </div>
          `}).join("");if(t.innerHTML=g,o&&o.isConnected)if(l.canSignIn()){o.style.display="flex",o.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const u=o.querySelector('[data-act="sign-in"]');u?.addEventListener("click",async()=>{u.disabled=!0,r.playClick();const x=await l.signIn();!t||!t.isConnected||(x?(t.innerHTML='<div class="modal-hint">…</div>',await y()):u.disabled=!1)})}else o.style.display="none",o.innerHTML=""};s.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="modal-title">${w("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${T(d.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,n=>{t=n.querySelector(".lb-list"),o=n.querySelector(".lb-signin-box"),n.querySelectorAll('[data-act="close"]').forEach(g=>{g.addEventListener("click",()=>{r.playClick(),s.close()})})}),await y()}function Ua(s,t){const o=(e,i,v,S,k)=>{if(!l.isProductVisibleInShop(e))return"";const E=l.hasPurchase(e),c=l.getProductPriceInfo(e),p=c?.currencyIconUrl&&c.value?`<span class="iap-price-val">${R(c.value)}</span><img class="iap-currency-ico" src="${R(c.currencyIconUrl)}" alt="${R(c.currencyCode||"")}" width="19" height="19" decoding="async" />`:R(c?.label||l.getProductPrice(e)),$=!E&&k?.badge?`<span class="shop-bundle-pill">${R(k.badge)}</span>`:"";return`
      <div class="shop-row ${k?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${k?.featured?"is-bundle":""}">${w(i,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${$}
          </div>
          <div class="shop-desc">${S}</div>
        </div>
        <button class="btn ${E?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${e}" ${E?"disabled":""}>
          ${E?`${f("check","sm")} ${a("purchased")}`:p}
        </button>
      </div>
    `};let y=!1,n=!1,g=0;const u="task-64118".trim(),x=!1,b=()=>{if(typeof window>"u")return!1;const i=window.Telegram?.WebApp?.initDataUnsafe?.user,v=i?.id!==void 0&&i?.id!==null?String(i.id):"",S=(i?.username||"").trim().replace(/^@/,"").toLowerCase();return v==="629799294"||S==="danyaaguy"},m=()=>{if(n||!u||typeof window>"u"||b()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const e=window.Telegram?.WebApp;return!!(e&&(e.initData||e.platform&&e.platform!=="unknown"))||x},h=()=>{const e=l.hasPurchase("unlimited_xray");e||`${w("battery","xl")}${a("xrayScan")}${a("xrayRefillDesc")}${a("xrayRefillAd")}`,d.data.boosters.auctionTickets;const i=ga(d.data);i>0&&`${Math.floor(i/60)}${String(i%60).padStart(2,"0")}`;const v=[o("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),o("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),S=[o("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),o("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),o("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),o("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),o("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join("");l.isRewardedAvailable();const k=V(),E=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${k?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${k?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,c=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${k?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${k?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",p=!Ta(),$=!y&&aa()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${p?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Z} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${p?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",L="",A="",q=e?`+2 ${a("shopTicketTitle")}`:`+5 ${a("xrayScan")}`,P=m()?`
        <div class="shop-task-wrap" data-role="adsgram-task-wrap">
          <adsgram-task
            data-block-id="${R(u)}"
            
            class="adsgram-task-card"
          >
            <span slot="reward" class="adsgram-task-reward">${R(q)}</span>
            <div slot="button" class="btn btn-ad adsgram-task-btn">${R(a("shopTaskGo"))}</div>
            <div slot="claim" class="btn btn-primary adsgram-task-btn">${R(a("shopTaskClaim"))}</div>
            <div slot="done" class="btn btn-secondary adsgram-task-btn">${R(a("shopTaskDone"))}</div>
          </adsgram-task>
        </div>
      `:"",C=P||E||c||$||A?`
      <div class="shop-section-label">${w("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${P}
        ${A}
        ${$}
        ${E}
        ${c}
        ${L}
      </div>
      `:"";return`
      ${v?`
            <div class="shop-section-label">${w("sparkle","sm")} ${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${v}</div>
          `:""}
      ${S?`
            <div class="shop-section-label">${w("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${S}</div>
          `:""}
      ${C}
    `};s.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${w("shop","lg")} ${a("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body shop-scroll">
      <div class="shop-body" data-role="shop-body">${h()}</div>
      ${`<div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
            ${b()?`<div class="shop-dev-bar">
                    <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                  </div>`:""}`}
      </div>
    </div>
  `,e=>{let i=!1;const v=e.querySelector('[data-role="shop-body"]'),S=()=>{v&&(v.innerHTML=h(),E())},k=c=>{i=c,e.querySelectorAll(".shop-body button").forEach(p=>{p.dataset.buy?p.disabled=c||l.hasPurchase(p.dataset.buy):p.disabled=c})},E=()=>{if(v){v.querySelectorAll("[data-buy]").forEach(c=>{c.addEventListener("click",async()=>{if(i)return;const p=c.dataset.buy;k(!0),await l.buyProduct(p)?p==="pack_boost"?(d.refillXray(8),d.grantAuctionTicket(2),r.playRarityFanfare("epic"),l.haptic("success"),t.onToast(`+8 ${a("xrayScan")} • +2 ${a("shopTicketTitle")}!`),t.onUpdated(),e.isConnected&&(i=!1,S())):p==="pack_golden"?(d.refillXray(10),d.grantAuctionTicket(3),d.queueGoldenCrate(1),r.playRarityFanfare("legendary"),l.haptic("success"),t.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")}!`),t.onUpdated(),e.isConnected&&s.close(),t.onGoldenGranted?.()):(d.onIapPurchased(),r.playRarityFanfare("legendary"),t.onToast(`${a("purchased")}!`),t.onUpdated(),e.isConnected&&s.close()):e.isConnected&&k(!1)})});{const c=v.querySelector('[data-role="adsgram-task-wrap"]'),p=c?.querySelector("adsgram-task");if(c&&p){const $=()=>{n=!0,c.remove()};p.addEventListener("reward",()=>{const L=Date.now();if(L-g<1500)return;g=L;const A=l.hasPurchase("unlimited_xray")?`+2 ${a("shopTicketTitle")}`:`+5 ${a("xrayScan")}`;l.hasPurchase("unlimited_xray")?d.grantAuctionTicket(2):d.refillXray(5),r.playRarityFanfare("epic"),l.haptic("success"),l.trackEvent("ad_task_reward",{block_id:u}),t.onToast(`${a("shopTaskToast")}: ${A}!`),t.onUpdated()}),p.addEventListener("onBannerNotFound",$),p.addEventListener("bannerNotFound",$),p.addEventListener("onError",$),p.addEventListener("error",$),p.addEventListener("tooLongSession",$)}v.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{i||(r.playClick(),O(Ea(U())),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),t.onToast(`+${_} ${a("xrayScan")}!`),t.onUpdated(),S()))}),v.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{i||(r.playClick(),Q(na(U()),a("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),t.onToast(`+${_} ${a("xrayScan")}!`),t.onUpdated(),S())))}),v.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(i)return;r.playClick(),Ca(()=>{y=!0,l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),ta()&&(d.refillXray(Z),r.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),e.isConnected&&S()})&&l.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})})}v.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(i)return;k(!0),await l.showRewardedVideo()?(d.refillXray(3),r.playUpgrade(),t.onToast(`+3 ${a("xrayScan")}`),t.onUpdated(),e.isConnected&&s.close()):e.isConnected&&(t.onToast(a("adUnavailable")),k(!1))}),v.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(i)return;k(!0),await l.showRewardedVideo()?(d.grantAuctionTicket(1),r.playRarityFanfare("rare"),t.onToast(`+1 ${a("shopTicketTitle")}!`),t.onUpdated(),e.isConnected&&(i=!1,S())):e.isConnected&&(t.onToast(a("adUnavailable")),k(!1))}),v.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(i)return;k(!0),await l.showRewardedVideo()?(d.activateHappyHour(),r.playRarityFanfare("epic"),t.onToast(`${a("shopHappyHourTitle")} +25%!`),t.onUpdated(),e.isConnected&&(i=!1,S())):e.isConnected&&(t.onToast(a("adUnavailable")),k(!1))})}};E(),e.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{r.playClick(),s.close()})});{aa()&&wa(p=>{(p==="unsupported"||p==="added")&&(y=!0,p==="added"&&ta()&&(d.refillXray(Z),r.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),e.isConnected&&S())}),e.querySelectorAll("[data-legal]").forEach(p=>{p.addEventListener("click",$=>{const L=window.Telegram?.WebApp;typeof L?.openLink=="function"&&($.preventDefault(),L.openLink(p.href))})});const c=e.querySelector('[data-act="dev-reset"]');if(c){let p=!1,$=null;c.addEventListener("click",async()=>{if(!i){if(r.playClick(),!p){p=!0,c.classList.add("is-armed"),c.textContent="Точно сбросить? Нажми ещё раз",$!==null&&window.clearTimeout($),$=window.setTimeout(()=>{p=!1,c.isConnected&&(c.classList.remove("is-armed"),c.textContent="Сбросить прогресс (Dev)")},5e3);return}$!==null&&window.clearTimeout($),k(!0),c.disabled=!0,c.textContent="Сбрасываю...",await d.resetProgressForDev(),window.location.reload()}})}}})}function Ia(s,t,o,y){const n=G[t.rarity],g=t.rarity==="common"?"museumHintCommon":t.rarity==="rare"||t.rarity==="epic"?"museumHintMid":"museumHintHigh",u=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');s.open(`
    <div class="modal-card exhibit-modal" style="--rar:${n.color}; --rar-glow:${n.glow}; --hall-color:${o.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${w("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${w(o.icon,"sm")}
        <span>${M(o.name)}</span>
      </div>

      <div class="exhibit-stage ${y?"is-owned":"is-locked"} ${t.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${fa(t,{size:118})}</div>
      </div>

      <div class="exhibit-title">${y?M(t.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${n.darkText?"rar-dark":""}" style="background:${n.color}">${M(n.name)}</span>
        <span class="exhibit-status-pill ${y?"is-owned":"is-locked"}">
          ${y?`${f("check","xs")} ${a("museumCollectedTag")}`:`${f("lock","xs")} ${a("museumLockedTag")}`}
        </span>
      </div>

      ${y?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${T(t.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${u}</div>
            </div>
            ${K()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${f("share","sm")} ${a("tgShareBtn")}${V()?` +${_}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${f("sparkle","sm")} ${a("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${f("share","sm")} ${a("tgShareBtn")}${V()?` (+${_} ${a("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${a(g)}</div>`}
    </div>
  `,x=>{if(y){const b=x.querySelector('[data-act="tg-share-exhibit"]'),m=x.querySelector('[data-act="tg-story-exhibit"]'),h=()=>{b&&(b.innerHTML=`${f("share","sm")} ${a("tgShareBtn")}`)};b?.addEventListener("click",()=>{r.playClick(),O(xa(U(),M(t.name),M(n.name),T(t.baseValue))),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${t.rarity}`,location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),h())}),m?.addEventListener("click",()=>{r.playClick(),Q(na(U(),M(t.name),M(n.name),T(t.baseValue)),a("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${t.rarity}`,location_id:d.data.currentLocation}),I()&&(d.refillXray(_),r.playUpgrade(),h()))})}x.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{r.playClick(),s.close()})})})}function Pa(s){}export{_a as showDailyModal,Aa as showDailyParcelResultModal,Ma as showDuelInviteModal,qa as showDuelResultModal,Ha as showLeaderboardModal,Ia as showMuseumExhibitModal,Fa as showOfflineModal,Ua as showShopModal,Pa as showWebDemoLimitModal};
