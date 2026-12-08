import{u as k,t as a,n as C,b as f,f as n,s as r,D as J,C as ca,E as ua,F as pa,G as ya,H as ia,J as la,g as G,K as $a,L as ba,M as ha,N as j,l as H,O as va,Q as oa,S as ma,r as fa,T as U,U as da,V as ga,X as ka}from"./bootstrapGame-ns7ggIsH.js";import{p as o}from"./index-iZ0W74cE.js";import{a as aa,b as wa,d as K,e as _,f as V,o as Q,g as I,h as O,i as xa,j as na,k as Sa,l as Ca,m as Z,n as Ea,p as ea,q as Ta}from"./telegramShare-_SyMSZZP.js";function R(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fa(s,e,l,y){const d=o.isRewardedAvailable();s.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${k("manager","hero")} ${k("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${C(e)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${f("video","sm")} ${a("collectDoubleAd")} (+${C(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${f("ruble","md")} ${a("collectNormal")} (+${C(e)})
        </button>
      </div>
    </div>
  `,g=>{let c=!1;const w=Array.from(g.querySelectorAll("button")),b=m=>{w.forEach(h=>{h.disabled=m})};g.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{c||n.pendingOfflineCoins<=0||(c=!0,b(!0),n.claimOfflineCoins(1),r.playCoins(),s.close(),l())}),g.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(c||n.pendingOfflineCoins<=0)return;c=!0,b(!0);const m=await o.showRewardedVideo();if(g.isConnected){if(n.pendingOfflineCoins<=0){s.close();return}m?(n.claimOfflineCoins(2),r.playRarityFanfare("epic"),s.close(),l()):(c=!1,b(!1),y?.(a("adUnavailable")))}})},{dismissible:!1})}function ta(s){const e="#2B1B12",l="#FFF394",y="#FFE44D",d="#FFAD14",g="#DF8708",c="#FFFDF6",w=(h,t,i,v,S=!1)=>{const x=i*.72,T=v?Math.max(2,i*.14):Math.max(1.8,i*.12),u=S?d:y,p=S?"#EA930C":d,$=i/16,L=v?`<path d="M${(h+3.4*$).toFixed(1)} ${(t-3*$).toFixed(1)} A${(4.4*$).toFixed(1)} ${(4.4*$).toFixed(1)} 0 1 0 ${(h+3.4*$).toFixed(1)} ${(t+3*$).toFixed(1)} M${h.toFixed(1)} ${(t-5.8*$).toFixed(1)} V${(t+5.8*$).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*$).toFixed(1)}"/>`:"";return`
      <circle cx="${h}" cy="${(t+T).toFixed(1)}" r="${i}" fill="${g}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${t}" r="${i}" fill="${u}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${t}" r="${x.toFixed(1)}" fill="${p}"/>
      <path d="M${(h-i*.62).toFixed(1)} ${(t-i*.34).toFixed(1)} A${(i*.72).toFixed(1)} ${(i*.72).toFixed(1)} 0 0 1 ${(h+i*.25).toFixed(1)} ${(t-i*.68).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.2" opacity="0.88"/>
      ${L}
    `},b=(h,t,i,v,S,x=!1)=>{const T=(h-i).toFixed(1),u=(h+i).toFixed(1),p=(t+S).toFixed(1),$=t.toFixed(1),L=`M${T} ${$} V${p} A${i} ${v} 0 0 0 ${u} ${p} V${$} Z`,A=`M${(h+i*.25).toFixed(1)} ${$} V${(t+S+v*.968).toFixed(1)} A${i} ${v} 0 0 0 ${u} ${p} V${$} Z`,M=`M${(h-i*.68).toFixed(1)} ${(t+v*.62).toFixed(1)} V${(t+S+v*.62).toFixed(1)}`,P=x?`
        <ellipse cx="${h}" cy="${$}" rx="${(i*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(h-i*.56).toFixed(1)} ${(t-v*.2).toFixed(1)} Q${h} ${(t-v*.78).toFixed(1)} ${(h+i*.44).toFixed(1)} ${(t-v*.26).toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${L}" fill="${d}"/>
      <path d="${A}" fill="${g}" opacity="0.72"/>
      <path d="${M}" stroke="${l}" stroke-width="3" opacity="0.7"/>
      <path d="${L}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${h}" cy="${$}" rx="${i}" ry="${v}" fill="${y}" stroke="${e}" stroke-width="2.4"/>
      ${P}
    `};let m="";switch(s){case 1:m=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${w(32,27,17,!0,!1)}
      `;break;case 2:m=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${w(40.5,23,13.5,!1,!0)}
        ${w(23.5,30,15.2,!0,!1)}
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
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${e}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${e}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${e}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${e}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${y}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${d}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${b(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:m=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${d}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${d}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${d}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${d}" stroke="${e}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${y}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${c}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${y}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return m=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${l}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${y}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${d}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${e}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${e}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${e}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${e}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${e}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${e}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${e}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${c}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}function sa(){const s=new Date,e=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,0,0,0),l=Math.max(0,Math.floor((e.getTime()-s.getTime())/1e3)),y=String(Math.floor(l/3600)).padStart(2,"0"),d=String(Math.floor(l%3600/60)).padStart(2,"0"),g=String(l%60).padStart(2,"0");return`${y}:${d}:${g}`}function _a(s,e,l,y,d){const g=n.canClaimDaily(),c=n.data.dailyStreak%J.length,w=g?c:-1,b=J.map((E,F)=>ca(F,n.data)),m=b[c],h=ua(),t=pa(),i=ya(),v=ia(),S=G[v.topRarity],x=!!d,T=x?la():0,u=E=>g?E<c:c===0?!0:E<c,p=(E,F)=>{const N=u(F),q=F===w;return`
      <div
        class="daily-cell ${N?"claimed":""} ${q?"today":""}"
        ${q?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${N?f("check","xs"):""}
          <span>${q?a("dailyTodayTag"):`${a("dayLabel")} ${E.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(E.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${C(E.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${E.xrayCharges}</span></div>
        </div>
      </div>
    `},$=b.slice(0,6).map(p).join(""),L=b[6],A=u(6),M=w===6,P=`
    <div
      class="daily-cell day7 ${A?"claimed":""} ${M?"today":""}"
      ${M?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${A?`${f("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${M?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${C(L.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${f("xray","xs")} +${L.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;s.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${k("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${$}
        ${P}
      </div>
      ${y||t?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${k("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${t?t.num:h}</span>
                  ${t?`<span class="shop-active-pill" style="--pill-accent:#23A858">${C(t.totalValue)}</span>`:""}
                  ${i.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${i.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${t?j(t.rarities):a("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${t?`${a("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${S.color}">${H(S.name)}</b>`:`${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${$a}${a("dayShortSuffix")} = +${ba} ${f("xray","xs")}</span>`}
                </div>
              </div>
              ${t?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${f("share","sm")} ${a("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${x?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${k("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${T}/${ha}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${T>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${T<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${g?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${a("claimBtn")} ${C(m.coins)}
              </button>
              ${o.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${f("video","sm")} ${a("collectDoubleAd")} (${C(m.coins*2)})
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
        ${o.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,E=>{let F=!1;const N=Array.from(E.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),q=B=>{N.forEach(D=>{D.disabled=B})},z=B=>{const D=n.claimDaily(B);D&&(l(`+${C(D.coins)} • +${D.xrayCharges} ${a("xrayScan")}`),s.close(),D.freeGolden&&e())};E.querySelectorAll('[data-act="claim"]').forEach(B=>{const D=()=>{F||(F=!0,q(!0),z(1))};B.addEventListener("click",D),B.tagName!=="BUTTON"&&B.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),D())})}),E.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(F)return;F=!0,q(!0);const B=await o.showRewardedVideo();if(!E.isConnected){if(B){const D=n.claimDaily(2);D&&(l(`+${C(D.coins)} • +${D.xrayCharges} ${a("xrayScan")}`),D.freeGolden&&e())}return}B?z(2):(F=!1,q(!1),l(a("adUnavailable")))}),E.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{F||(r.playClick(),s.close(),y?.())}),E.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{t&&(r.playClick(),ra(t,l))}),E.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{F||T<=0||(r.playClick(),s.close(),d?.())});const X=E.querySelector('[data-act="tg-remind"]');X?.addEventListener("click",async()=>{if(F)return;X.disabled=!0,r.playClick();const B=await o.requestBotReminders();E.isConnected&&(B?(n.refillXray(1),r.playUpgrade(),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:n.data.currentLocation}),l(a("tgRemindEnabledToast")),X.remove()):X.disabled=!1)}),E.querySelectorAll('[data-act="close"]').forEach(B=>{B.addEventListener("click",()=>{r.playClick(),s.close()})});const W=E.querySelector('[data-role="daily-timer"]');if(W){const B=window.setInterval(()=>{if(!W.isConnected){window.clearInterval(B);return}if(n.canClaimDaily()){window.clearInterval(B),_a(s,e,l,y,d);return}W.textContent=sa()},1e3)}})}function ra(s,e){const l=C(s.totalValue),y=oa(U(),s,l);{const d=s.totalValue>0?da(`d${s.num}`,s.totalValue):Sa;O(y,d),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${s.num}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Ba(s,e){const l=C(s.totalValue),y=ka(U(),s,l);{const d=da(s.seed,Math.max(1,s.totalValue));O(y,d),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${s.seed}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Aa(s,e,l){const y=C(e.totalValue),d=j(e.rarities),g=K(),c=ia(e.date),w=G[c.topRarity];s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="web-demo-icon">${k("trophy","xl")}</div>
      <div class="modal-title">${a("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-pill">
        ${a("dailyBoxStreakBadge")}: <b>${e.streak}${a("dayShortSuffix")}</b>${e.streakRewardXray>0?` · +${e.streakRewardXray} ${f("xray","xs")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(e.rarities.join(", "))}">${d}</div>
      <div class="daily-result-total">${y}</div>
      <div class="daily-tomorrow-pill">
        ${a("dailyBoxTomorrowHint")} #${c.num}: <b style="color:${w.color}">${H(w.name)}</b>
      </div>
      <div class="daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${g?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${o.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,b=>{b.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{r.playClick(),ra(e,l)});{b.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{r.playClick();const h=oa(U(),e,y).replace(/\n/g," | ");Q(h,a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),l(`+${_} ${a("xrayScan")}!`)))});const m=b.querySelector('[data-act="tg-remind"]');m?.addEventListener("click",async()=>{m.disabled=!0,r.playClick();const h=await o.requestBotReminders();b.isConnected&&(h?(n.refillXray(1),r.playUpgrade(),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:n.data.currentLocation}),l(a("tgRemindEnabledToast")),m.remove()):m.disabled=!1)})}b.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{r.playClick(),s.close()})})})}function Ha(s,e,l){const y=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:va(e.seed);s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="web-demo-icon">${k("trophy","xl")}</div>
      <div class="modal-title">${a("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${R(y)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${a("duelInviteTarget")}</div>
      <div class="daily-result-total">${C(e.targetScore)}</div>
      <div class="daily-result-sub">${a("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{r.playClick(),s.close(),l()}),d.querySelectorAll('[data-act="close"]').forEach(g=>{g.addEventListener("click",()=>{r.playClick(),s.close()})})})}function Ma(s,e,l,y){const d=j(e.rarities),g=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),c=la()>0,w=e.diff>0?"+":"",b=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="web-demo-icon">${k("trophy","xl")}</div>
      <div class="modal-title">${g}</div>
      <div class="daily-streak-pill">
        ${R(e.label)}${e.outcome==="win"?` · ${a("duelResultWinBonus")} +${ma} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(e.rarities.join(", "))}">${d}</div>
      ${e.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultYou")}</div>
                <div class="duel-score-val">${C(e.totalValue)}</div>
              </div>
              <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultFriend")}</div>
                <div class="duel-score-val">${C(e.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${b}">${w}${C(e.diff)}</div>
          `:`
            <div class="daily-result-total">${C(e.totalValue)}</div>
            <div class="daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${f("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${c?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,m=>{m.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{r.playClick(),Ba(e,y)}),m.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{r.playClick(),s.close(),l()}),m.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{r.playClick(),s.close()})})})}async function qa(s){let e=null,l=null;const y=async()=>{await o.submitWealthScore(n.data.totalEarned,!0);const d=await o.getWealthLeaderboard();if(!e||!e.isConnected)return;const g=d.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:d.map((c,w)=>{const b=c.isPlayer&&c.name==="YOU"?a("playerYou"):c.name||a("playerGuest"),m=R(b),h=w>0?d[w-1].rank:0,t=h>0&&c.rank>h+1?'<div class="lb-divider">• • •</div>':"",i=c.rank===1?" rank-1":c.rank===2?" rank-2":c.rank===3?" rank-3":"";return`${t}
            <div class="lb-row${i}${c.isPlayer?" me":""}">
              <span class="lb-rank">#${c.rank}</span>
              <span class="lb-name">${m}</span>
              <span class="lb-score">${C(c.score)}</span>
            </div>
          `}).join("");if(e.innerHTML=g,l&&l.isConnected)if(o.canSignIn()){l.style.display="flex",l.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const c=l.querySelector('[data-act="sign-in"]');c?.addEventListener("click",async()=>{c.disabled=!0,r.playClick();const w=await o.signIn();!e||!e.isConnected||(w?(e.innerHTML='<div class="modal-hint">…</div>',await y()):c.disabled=!1)})}else l.style.display="none",l.innerHTML=""};s.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${C(n.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,d=>{e=d.querySelector(".lb-list"),l=d.querySelector(".lb-signin-box"),d.querySelectorAll('[data-act="close"]').forEach(g=>{g.addEventListener("click",()=>{r.playClick(),s.close()})})}),await y()}function Ua(s,e){const l=(t,i,v,S,x)=>{if(!o.isProductVisibleInShop(t))return"";const T=o.hasPurchase(t),u=o.getProductPriceInfo(t),p=u?.currencyIconUrl&&u.value?`<span class="iap-price-val">${R(u.value)}</span><img class="iap-currency-ico" src="${R(u.currencyIconUrl)}" alt="${R(u.currencyCode||"")}" width="19" height="19" decoding="async" />`:R(u?.label||o.getProductPrice(t)),$=!T&&x?.badge?`<span class="shop-bundle-pill">${R(x.badge)}</span>`:"";return`
      <div class="shop-row ${x?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${x?.featured?"is-bundle":""}">${k(i,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${$}
          </div>
          <div class="shop-desc">${S}</div>
        </div>
        <button class="btn ${T?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${t}" ${T?"disabled":""}>
          ${T?`${f("check","sm")} ${a("purchased")}`:p}
        </button>
      </div>
    `};let y=!1,d=!1,g=0;const c="task-64118".trim(),w=!1,b=()=>{if(typeof window>"u")return!1;const i=window.Telegram?.WebApp?.initDataUnsafe?.user,v=i?.id!==void 0&&i?.id!==null?String(i.id):"",S=(i?.username||"").trim().replace(/^@/,"").toLowerCase();return v==="629799294"||S==="danyaaguy"},m=()=>{if(d||!c||typeof window>"u"||b()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const t=window.Telegram?.WebApp;return!!(t&&(t.initData||t.platform&&t.platform!=="unknown"))||w},h=()=>{const t=o.hasPurchase("unlimited_xray");t||`${k("battery","xl")}${a("xrayScan")}${a("xrayRefillDesc")}${f("video","sm")}`;const i=ga(n.data);i>0&&`${Math.floor(i/60)}${String(i%60).padStart(2,"0")}`;const v=[l("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),l("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),S=[l("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),l("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),l("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),l("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),l("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join("");o.isRewardedAvailable();const x=V(),T=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${x?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${x?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,u=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${x?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${x?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",p=!Ca(),$=!y&&aa()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${p?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Z} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${p?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",L="",A="",M=t?`${a("shopHappyHourTitle")} +25%`:`+5 ${a("xrayScan")}`,P=m()?`
        <div class="shop-task-wrap" data-role="adsgram-task-wrap">
          <adsgram-task
            data-block-id="${R(c)}"
            
            class="adsgram-task-card"
          >
            <span slot="reward" class="adsgram-task-reward">${R(M)}</span>
            <div slot="button" class="btn btn-ad adsgram-task-btn">${R(a("shopTaskGo"))}</div>
            <div slot="claim" class="btn btn-primary adsgram-task-btn">${R(a("shopTaskClaim"))}</div>
            <div slot="done" class="btn btn-secondary adsgram-task-btn">${R(a("shopTaskDone"))}</div>
          </adsgram-task>
        </div>
      `:"",E=P||T||u||$||A?`
      <div class="shop-section-label">${k("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${P}
        ${A}
        ${$}
        ${T}
        ${u}
        ${L}
      </div>
      `:"";return`
      ${v?`
            <div class="shop-section-label">${k("sparkle","sm")} ${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${v}</div>
          `:""}
      ${S?`
            <div class="shop-section-label">${k("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${S}</div>
          `:""}
      ${E}
    `};s.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${k("shop","lg")} ${a("shopTitle")}</div>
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
  `,t=>{let i=!1;const v=t.querySelector('[data-role="shop-body"]'),S=()=>{v&&(v.innerHTML=h(),T())},x=u=>{i=u,t.querySelectorAll(".shop-body button").forEach(p=>{p.dataset.buy?p.disabled=u||o.hasPurchase(p.dataset.buy):p.disabled=u})},T=()=>{if(v){v.querySelectorAll("[data-buy]").forEach(u=>{u.addEventListener("click",async()=>{if(i)return;const p=u.dataset.buy;x(!0),await o.buyProduct(p)?p==="pack_boost"?(n.refillXray(8),n.activateHappyHour(10*6e4),r.playRarityFanfare("epic"),o.haptic("success"),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),t.isConnected&&(i=!1,S())):p==="pack_golden"?(n.refillXray(10),n.activateHappyHour(15*6e4),n.queueGoldenCrate(1),r.playRarityFanfare("legendary"),o.haptic("success"),e.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")} • ${a("shopHappyHourTitle")}!`),e.onUpdated(),t.isConnected&&s.close(),e.onGoldenGranted?.()):(n.onIapPurchased(),r.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),t.isConnected&&s.close()):t.isConnected&&x(!1)})});{const u=v.querySelector('[data-role="adsgram-task-wrap"]'),p=u?.querySelector("adsgram-task");if(u&&p){const $=()=>{d=!0,u.remove()};p.addEventListener("reward",()=>{const L=Date.now();if(L-g<1500)return;g=L;const A=o.hasPurchase("unlimited_xray")?`${a("shopHappyHourTitle")} +25%`:`+5 ${a("xrayScan")}`;o.hasPurchase("unlimited_xray")?n.activateHappyHour(5*6e4):n.refillXray(5),r.playRarityFanfare("epic"),o.haptic("success"),o.trackEvent("ad_task_reward",{block_id:c}),e.onToast(`${a("shopTaskToast")}: ${A}!`),e.onUpdated()}),p.addEventListener("onBannerNotFound",$),p.addEventListener("bannerNotFound",$),p.addEventListener("onError",$),p.addEventListener("error",$),p.addEventListener("tooLongSession",$)}v.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{i||(r.playClick(),O(Ta(U())),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),S()))}),v.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{i||(r.playClick(),Q(na(U()),a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),S())))}),v.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(i)return;r.playClick(),Ea(()=>{y=!0,o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),ea()&&(n.refillXray(Z),r.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),t.isConnected&&S()})&&o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})})}v.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(i)return;x(!0),await o.showRewardedVideo()?(n.refillXray(3),r.playUpgrade(),e.onToast(`+3 ${a("xrayScan")}`),e.onUpdated(),t.isConnected&&s.close()):t.isConnected&&(e.onToast(a("adUnavailable")),x(!1))}),v.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(i)return;x(!0),await o.showRewardedVideo()?(n.activateHappyHour(),r.playRarityFanfare("epic"),e.onToast(`${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),t.isConnected&&(i=!1,S())):t.isConnected&&(e.onToast(a("adUnavailable")),x(!1))})}};T(),t.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",()=>{r.playClick(),s.close()})});{aa()&&wa(p=>{(p==="unsupported"||p==="added")&&(y=!0,p==="added"&&ea()&&(n.refillXray(Z),r.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),t.isConnected&&S())}),t.querySelectorAll("[data-legal]").forEach(p=>{p.addEventListener("click",$=>{const L=window.Telegram?.WebApp;typeof L?.openLink=="function"&&($.preventDefault(),L.openLink(p.href))})});const u=t.querySelector('[data-act="dev-reset"]');if(u){let p=!1,$=null;u.addEventListener("click",async()=>{if(!i){if(r.playClick(),!p){p=!0,u.classList.add("is-armed"),u.textContent="Точно сбросить? Нажми ещё раз",$!==null&&window.clearTimeout($),$=window.setTimeout(()=>{p=!1,u.isConnected&&(u.classList.remove("is-armed"),u.textContent="Сбросить прогресс (Dev)")},5e3);return}$!==null&&window.clearTimeout($),x(!0),u.disabled=!0,u.textContent="Сбрасываю...",await n.resetProgressForDev(),window.location.reload()}})}}})}function Ia(s,e,l,y){const d=G[e.rarity],g=e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",c=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');s.open(`
    <div class="modal-card exhibit-modal" style="--rar:${d.color}; --rar-glow:${d.glow}; --hall-color:${l.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${k(l.icon,"sm")}
        <span>${H(l.name)}</span>
      </div>

      <div class="exhibit-stage ${y?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${fa(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${y?H(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${d.darkText?"rar-dark":""}" style="background:${d.color}">${H(d.name)}</span>
      </div>

      ${y?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${C(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${c}</div>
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
  `,w=>{if(y){const b=w.querySelector('[data-act="tg-share-exhibit"]'),m=w.querySelector('[data-act="tg-story-exhibit"]'),h=()=>{b&&(b.innerHTML=`${f("share","sm")} ${a("tgShareBtn")}`)};b?.addEventListener("click",()=>{r.playClick(),O(xa(U(),H(e.name),H(d.name),C(e.baseValue))),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),h())}),m?.addEventListener("click",()=>{r.playClick(),Q(na(U(),H(e.name),H(d.name),C(e.baseValue)),a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),h()))})}w.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{r.playClick(),s.close()})})})}function Pa(s){}export{_a as showDailyModal,Aa as showDailyParcelResultModal,Ha as showDuelInviteModal,Ma as showDuelResultModal,qa as showLeaderboardModal,Ia as showMuseumExhibitModal,Fa as showOfflineModal,Ua as showShopModal,Pa as showWebDemoLimitModal};
