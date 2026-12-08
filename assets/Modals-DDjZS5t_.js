import{u as w,t,n as T,b as g,f as n,s as r,D as J,C as ct,E as ut,F as pt,G as yt,H as st,J as lt,g as G,K as $t,L as bt,M as ht,N as j,l as M,O as vt,Q as ot,S as mt,r as ft,T as U,U as nt,V as gt,X as kt}from"./bootstrapGame-DBBgOIvW.js";import{p as l}from"./index-Dbpvq9ah.js";import{a as tt,b as wt,d as K,e as _,f as V,o as Q,g as I,h as O,i as xt,j as dt,k as St,l as Tt,m as Z,n as Ct,p as et,q as Et}from"./telegramShare-t0oyvyh3.js";function R(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ft(i,e,o,p){const d=l.isRewardedAvailable();i.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${w("manager","hero")} ${w("ruble","hero")}</div>
      <div class="modal-title">${t("offlineTitle")}</div>
      <div class="modal-desc">${t("offlineDesc")}</div>
      <div class="modal-big-amount">+${T(e)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${t("collectDoubleAd")} • +${T(e*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${g("ruble","md")} ${t("collectNormal")} (+${T(e)})
        </button>
      </div>
    </div>
  `,f=>{let u=!1;const x=Array.from(f.querySelectorAll("button")),b=m=>{x.forEach(h=>{h.disabled=m})};f.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{u||n.pendingOfflineCoins<=0||(u=!0,b(!0),n.claimOfflineCoins(1),r.playCoins(),i.close(),o())}),f.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(u||n.pendingOfflineCoins<=0)return;u=!0,b(!0);const m=await l.showRewardedVideo();if(f.isConnected){if(n.pendingOfflineCoins<=0){i.close();return}m?(n.claimOfflineCoins(2),r.playRarityFanfare("epic"),i.close(),o()):(u=!1,b(!1),p?.(t("adUnavailable")))}})},{dismissible:!1})}function at(i){const e="#2B1B12",o="#FFF394",p="#FFE44D",d="#FFAD14",f="#DF8708",u="#FFFDF6",x=(h,a,s,v,S=!1)=>{const k=s*.72,E=v?Math.max(2,s*.14):Math.max(1.8,s*.12),c=S?d:p,y=S?"#EA930C":d,$=s/16,L=v?`<path d="M${(h+3.4*$).toFixed(1)} ${(a-3*$).toFixed(1)} A${(4.4*$).toFixed(1)} ${(4.4*$).toFixed(1)} 0 1 0 ${(h+3.4*$).toFixed(1)} ${(a+3*$).toFixed(1)} M${h.toFixed(1)} ${(a-5.8*$).toFixed(1)} V${(a+5.8*$).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*$).toFixed(1)}"/>`:"";return`
      <circle cx="${h}" cy="${(a+E).toFixed(1)}" r="${s}" fill="${f}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${a}" r="${s}" fill="${c}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${h}" cy="${a}" r="${k.toFixed(1)}" fill="${y}"/>
      <path d="M${(h-s*.62).toFixed(1)} ${(a-s*.34).toFixed(1)} A${(s*.72).toFixed(1)} ${(s*.72).toFixed(1)} 0 0 1 ${(h+s*.25).toFixed(1)} ${(a-s*.68).toFixed(1)}" fill="none" stroke="${u}" stroke-width="2.2" opacity="0.88"/>
      ${L}
    `},b=(h,a,s,v,S,k=!1)=>{const E=(h-s).toFixed(1),c=(h+s).toFixed(1),y=(a+S).toFixed(1),$=a.toFixed(1),L=`M${E} ${$} V${y} A${s} ${v} 0 0 0 ${c} ${y} V${$} Z`,A=`M${(h+s*.25).toFixed(1)} ${$} V${(a+S+v*.968).toFixed(1)} A${s} ${v} 0 0 0 ${c} ${y} V${$} Z`,q=`M${(h-s*.68).toFixed(1)} ${(a+v*.62).toFixed(1)} V${(a+S+v*.62).toFixed(1)}`,P=k?`
        <ellipse cx="${h}" cy="${$}" rx="${(s*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(h-s*.56).toFixed(1)} ${(a-v*.2).toFixed(1)} Q${h} ${(a-v*.78).toFixed(1)} ${(h+s*.44).toFixed(1)} ${(a-v*.26).toFixed(1)}" fill="none" stroke="${u}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${L}" fill="${d}"/>
      <path d="${A}" fill="${f}" opacity="0.72"/>
      <path d="${q}" stroke="${o}" stroke-width="3" opacity="0.7"/>
      <path d="${L}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${h}" cy="${$}" rx="${s}" ry="${v}" fill="${p}" stroke="${e}" stroke-width="2.4"/>
      ${P}
    `};let m="";switch(i){case 1:m=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${p}" stroke="${e}" stroke-width="2.2"/>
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
        <circle cx="32" cy="21.8" r="6.5" fill="${p}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${u}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${p}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${p}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${p}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return m=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${o}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${p}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${u}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}function it(){const i=new Date,e=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1,0,0,0),o=Math.max(0,Math.floor((e.getTime()-i.getTime())/1e3)),p=String(Math.floor(o/3600)).padStart(2,"0"),d=String(Math.floor(o%3600/60)).padStart(2,"0"),f=String(o%60).padStart(2,"0");return`${p}:${d}:${f}`}function _t(i,e,o,p,d){const f=n.canClaimDaily(),u=n.data.dailyStreak%J.length,x=f?u:-1,b=J.map((C,F)=>ct(F,n.data)),m=b[u],h=ut(),a=pt(),s=yt(),v=st(),S=G[v.topRarity],k=!!d,E=k?lt():0,c=C=>f?C<u:u===0?!0:C<u,y=(C,F)=>{const N=c(F),H=F===x;return`
      <div
        class="daily-cell ${N?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${N?g("check","xs"):""}
          <span>${H?t("dailyTodayTag"):`${t("dayLabel")} ${C.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${at(C.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${T(C.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${C.xrayCharges}</span></div>
        </div>
      </div>
    `},$=b.slice(0,6).map(y).join(""),L=b[6],A=c(6),q=x===6,P=`
    <div
      class="daily-cell day7 ${A?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${at(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${A?`${g("check","xs")} `:""}${t("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${t("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${T(L.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${g("xray","xs")} +${L.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${g("parcel","xs")} ${t("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;i.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${w("gift","lg")} ${t("dailyTitle")}</div>
        <div class="daily-subtitle">${t("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${$}
        ${P}
      </div>
      ${p||a?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${w("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${t("dailyBoxTitle")} #${a?a.num:h}</span>
                  ${a?`<span class="shop-active-pill" style="--pill-accent:#23A858">${T(a.totalValue)}</span>`:""}
                  ${s.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${t("dailyBoxStreakBadge")} ${s.current}d</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${a?j(a.rarities):t("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${a?`${t("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${S.color}">${M(S.name)}</b>`:`${t("dailyBoxStreakReward")}: ${$t}d = +${bt} ${t("xrayScan")}`}
                </div>
              </div>
              ${a?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${g("share","sm")} ${t("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${t("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${k?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${w("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${t("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${E}/${ht}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${E>0?t("duelCardDesc"):t("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${E<=0?"disabled":""}>
                ${t("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${f?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${t("claimBtn")} ${T(m.coins)}
              </button>
              ${l.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${t("collectDoubleAd")} • ${T(m.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${g("check","xs")} <span>${t("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${t("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${it()}</b>
                </div>
              </div>
            `}
        ${l.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${t("tgRemindBtn")}
              </button>`:""}
      </div>
    </div>
  `,C=>{let F=!1;const N=Array.from(C.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=B=>{N.forEach(D=>{D.disabled=B})},z=B=>{const D=n.claimDaily(B);D&&(o(`+${T(D.coins)} • +${D.xrayCharges} ${t("xrayScan")}`),i.close(),D.freeGolden&&e())};C.querySelectorAll('[data-act="claim"]').forEach(B=>{const D=()=>{F||(F=!0,H(!0),z(1))};B.addEventListener("click",D),B.tagName!=="BUTTON"&&B.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),D())})}),C.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(F)return;F=!0,H(!0);const B=await l.showRewardedVideo();if(!C.isConnected){if(B){const D=n.claimDaily(2);D&&(o(`+${T(D.coins)} • +${D.xrayCharges} ${t("xrayScan")}`),D.freeGolden&&e())}return}B?z(2):(F=!1,H(!1),o(t("adUnavailable")))}),C.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{F||(r.playClick(),i.close(),p?.())}),C.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{a&&(r.playClick(),rt(a,o))}),C.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{F||E<=0||(r.playClick(),i.close(),d?.())});const X=C.querySelector('[data-act="tg-remind"]');X?.addEventListener("click",async()=>{if(F)return;X.disabled=!0,r.playClick();const B=await l.requestBotReminders();C.isConnected&&(B?(n.refillXray(1),r.playUpgrade(),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:n.data.currentLocation}),o(t("tgRemindEnabledToast")),X.remove()):X.disabled=!1)}),C.querySelectorAll('[data-act="close"]').forEach(B=>{B.addEventListener("click",()=>{r.playClick(),i.close()})});const W=C.querySelector('[data-role="daily-timer"]');if(W){const B=window.setInterval(()=>{if(!W.isConnected){window.clearInterval(B);return}if(n.canClaimDaily()){window.clearInterval(B),_t(i,e,o,p,d);return}W.textContent=it()},1e3)}})}function rt(i,e){const o=T(i.totalValue),p=ot(U(),i,o);{const d=i.totalValue>0?nt(`d${i.num}`,i.totalValue):St;O(p,d),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${i.num}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e(`+${_} ${t("xrayScan")}!`));return}}function Bt(i,e){const o=T(i.totalValue),p=kt(U(),i,o);{const d=nt(i.seed,Math.max(1,i.totalValue));O(p,d),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${i.seed}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e(`+${_} ${t("xrayScan")}!`));return}}function At(i,e,o){const p=T(e.totalValue),d=j(e.rarities),f=K(),u=st(e.date),x=G[u.topRarity];i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${t("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-pill">
        ${t("dailyBoxStreakBadge")}: <b>${e.streak}d</b>${e.streakRewardXray>0?` · +${e.streakRewardXray} ${t("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(e.rarities.join(", "))}">${d}</div>
      <div class="daily-result-total">${p}</div>
      <div class="daily-tomorrow-pill">
        ${t("dailyBoxTomorrowHint")} #${u.num}: <b style="color:${x.color}">${M(x.name)}</b>
      </div>
      <div class="daily-result-sub">${t("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${g("share","sm")} ${`${t("duelShareBtn")}${V()?` (+${_} ${t("xrayScan")})`:""}`}
        </button>
        ${f?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${g("sparkle","sm")} ${t("tgStoryTitle")}
              </button>`:""}
        ${l.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${t("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${t("closeBtn")}</button>
      </div>
    </div>
    `,b=>{b.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{r.playClick(),rt(e,o)});{b.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{r.playClick();const h=ot(U(),e,p).replace(/\n/g," | ");Q(h,t("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),o(`+${_} ${t("xrayScan")}!`)))});const m=b.querySelector('[data-act="tg-remind"]');m?.addEventListener("click",async()=>{m.disabled=!0,r.playClick();const h=await l.requestBotReminders();b.isConnected&&(h?(n.refillXray(1),r.playUpgrade(),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:n.data.currentLocation}),o(t("tgRemindEnabledToast")),m.remove()):m.disabled=!1)})}b.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{r.playClick(),i.close()})})})}function Mt(i,e,o){const p=e.dailyNum?`${t("dailyBoxTitle")} #${e.dailyNum}`:vt(e.seed);i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${t("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${R(p)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${t("duelInviteTarget")}</div>
      <div class="daily-result-total">${T(e.targetScore)}</div>
      <div class="daily-result-sub">${t("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${g("parcel","md")} ${t("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${t("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{r.playClick(),i.close(),o()}),d.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{r.playClick(),i.close()})})})}function qt(i,e,o,p){const d=j(e.rarities),f=e.outcome==="win"?t("duelResultWinTitle"):e.outcome==="tie"?t("duelResultTieTitle"):e.outcome==="loss"?t("duelResultLossTitle"):t("duelResultNewTitle"),u=lt()>0,x=e.diff>0?"+":"",b=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="web-demo-icon">${w("trophy","xl")}</div>
      <div class="modal-title">${f}</div>
      <div class="daily-streak-pill">
        ${R(e.label)}${e.outcome==="win"?` · ${t("duelResultWinBonus")} +${mt} ${t("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${R(e.rarities.join(", "))}">${d}</div>
      ${e.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${t("duelResultYou")}</div>
                <div class="duel-score-val">${T(e.totalValue)}</div>
              </div>
              <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${t("duelResultFriend")}</div>
                <div class="duel-score-val">${T(e.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${b}">${x}${T(e.diff)}</div>
          `:`
            <div class="daily-result-total">${T(e.totalValue)}</div>
            <div class="daily-result-sub">${t("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${g("share","sm")} ${`${t("duelShareBtn")}${V()?` (+${_} ${t("xrayScan")})`:""}`}
        </button>
        ${u?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${t("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${t("closeBtn")}</button>
      </div>
    </div>
    `,m=>{m.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{r.playClick(),Bt(e,p)}),m.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{r.playClick(),i.close(),o()}),m.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{r.playClick(),i.close()})})})}async function Ht(i){let e=null,o=null;const p=async()=>{await l.submitWealthScore(n.data.totalEarned,!0);const d=await l.getWealthLeaderboard();if(!e||!e.isConnected)return;const f=d.length===0?`<div class="modal-hint">${t("leaderboardEmpty")}</div>`:d.map((u,x)=>{const b=u.isPlayer&&u.name==="YOU"?t("playerYou"):u.name||t("playerGuest"),m=R(b),h=x>0?d[x-1].rank:0,a=h>0&&u.rank>h+1?'<div class="lb-divider">• • •</div>':"",s=u.rank===1?" rank-1":u.rank===2?" rank-2":u.rank===3?" rank-3":"";return`${a}
            <div class="lb-row${s}${u.isPlayer?" me":""}">
              <span class="lb-rank">#${u.rank}</span>
              <span class="lb-name">${m}</span>
              <span class="lb-score">${T(u.score)}</span>
            </div>
          `}).join("");if(e.innerHTML=f,o&&o.isConnected)if(l.canSignIn()){o.style.display="flex",o.innerHTML=`
          <div class="modal-hint">${t("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${t("signInBtn")}</button>
        `;const u=o.querySelector('[data-act="sign-in"]');u?.addEventListener("click",async()=>{u.disabled=!0,r.playClick();const x=await l.signIn();!e||!e.isConnected||(x?(e.innerHTML='<div class="modal-hint">…</div>',await p()):u.disabled=!1)})}else o.style.display="none",o.innerHTML=""};i.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="modal-title">${w("trophy","lg")} ${t("leaderboardTitle")}</div>
      <div class="lb-self-worth">${t("netWorth")}: <b>${T(n.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,d=>{e=d.querySelector(".lb-list"),o=d.querySelector(".lb-signin-box"),d.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{r.playClick(),i.close()})})}),await p()}function Ut(i,e){const o=(a,s,v,S,k)=>{if(!l.isProductVisibleInShop(a))return"";const E=l.hasPurchase(a),c=l.getProductPriceInfo(a),y=c?.currencyIconUrl&&c.value?`<span class="iap-price-val">${R(c.value)}</span><img class="iap-currency-ico" src="${R(c.currencyIconUrl)}" alt="${R(c.currencyCode||"")}" width="19" height="19" decoding="async" />`:R(c?.label||l.getProductPrice(a)),$=!E&&k?.badge?`<span class="shop-bundle-pill">${R(k.badge)}</span>`:"";return`
      <div class="shop-row ${k?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${k?.featured?"is-bundle":""}">${w(s,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${$}
          </div>
          <div class="shop-desc">${S}</div>
        </div>
        <button class="btn ${E?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${a}" ${E?"disabled":""}>
          ${E?`${g("check","sm")} ${t("purchased")}`:y}
        </button>
      </div>
    `};let p=!1,d=!1,f=0;const u="task-64118".trim(),x=!1,b=()=>{if(typeof window>"u")return!1;const s=window.Telegram?.WebApp?.initDataUnsafe?.user,v=s?.id!==void 0&&s?.id!==null?String(s.id):"",S=(s?.username||"").trim().replace(/^@/,"").toLowerCase();return v==="629799294"||S==="danyaaguy"},m=()=>{if(d||!u||typeof window>"u"||b()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const a=window.Telegram?.WebApp;return!!(a&&(a.initData||a.platform&&a.platform!=="unknown"))||x},h=()=>{const a=l.hasPurchase("unlimited_xray");a||`${w("battery","xl")}${t("xrayScan")}${t("xrayRefillDesc")}${t("xrayRefillAd")}`,n.data.boosters.auctionTickets;const s=gt(n.data);s>0&&`${Math.floor(s/60)}${String(s%60).padStart(2,"0")}`;const v=[o("pack_boost","xray",t("iapPackBoostTitle"),t("iapPackBoostDesc"),{badge:t("iapPackBoostBadge")}),o("pack_golden","gift",t("iapPackGoldenTitle"),t("iapPackGoldenDesc"),{featured:!0,badge:t("iapPackGoldenBadge")})].filter(Boolean).join(""),S=[o("tycoon_bundle","crown",t("iapTycoonBundleTitle"),t("iapTycoonBundleDesc"),{featured:!0,badge:t("iapBundleBadge")}),o("no_ads","noAds",t("iapNoAdsTitle"),t("iapNoAdsDesc")),o("vip_pass","star",t("iapVipPassTitle"),t("iapVipPassDesc")),o("master_pass","polisher",t("iapMasterPassTitle"),t("iapMasterPassDesc")),o("unlimited_xray","xray",t("iapXrayTitle"),t("iapXrayDesc"))].filter(Boolean).join("");l.isRewardedAvailable();const k=V(),E=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgShareInviteTitle")}</b>
              ${k?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${k?t("tgShareInviteDescBonus"):t("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${t("tgShareBtn")}</button>
        </div>
        `,c=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgStoryTitle")}</b>
              ${k?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${k?t("tgStoryDescBonus"):t("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${t("tgStoryBtn")}</button>
        </div>
        `:"",y=!Tt(),$=!p&&tt()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${w("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgHomeTitle")}</b>
              ${y?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Z} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${y?t("tgHomeDescBonus"):t("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${t("tgHomeBtn")}</button>
        </div>
        `:"",L="",A="",q=a?`+2 ${t("shopTicketTitle")}`:`+5 ${t("xrayScan")}`,P=m()?`
        <div class="shop-task-wrap" data-role="adsgram-task-wrap">
          <adsgram-task
            data-block-id="${R(u)}"
            
            class="adsgram-task-card"
          >
            <span slot="reward" class="adsgram-task-reward">${R(q)}</span>
            <div slot="button" class="btn btn-ad adsgram-task-btn">${R(t("shopTaskGo"))}</div>
            <div slot="claim" class="btn btn-primary adsgram-task-btn">${R(t("shopTaskClaim"))}</div>
            <div slot="done" class="btn btn-secondary adsgram-task-btn">${R(t("shopTaskDone"))}</div>
          </adsgram-task>
        </div>
      `:"",C=P||E||c||$||A?`
      <div class="shop-section-label">${w("gift","sm")} ${t("shopSecBonuses")}</div>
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
            <div class="shop-section-label">${w("sparkle","sm")} ${t("shopSecQuickPacks")}</div>
            <div class="shop-list">${v}</div>
          `:""}
      ${S?`
            <div class="shop-section-label">${w("crown","sm")} ${t("shopSecPremium")}</div>
            <div class="shop-list">${S}</div>
          `:""}
      ${C}
    `};i.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${w("shop","lg")} ${t("shopTitle")}</div>
      </div>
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
  `,a=>{let s=!1;const v=a.querySelector('[data-role="shop-body"]'),S=()=>{v&&(v.innerHTML=h(),E())},k=c=>{s=c,a.querySelectorAll(".shop-body button").forEach(y=>{y.dataset.buy?y.disabled=c||l.hasPurchase(y.dataset.buy):y.disabled=c})},E=()=>{if(v){v.querySelectorAll("[data-buy]").forEach(c=>{c.addEventListener("click",async()=>{if(s)return;const y=c.dataset.buy;k(!0),await l.buyProduct(y)?y==="pack_boost"?(n.refillXray(8),n.grantAuctionTicket(2),r.playRarityFanfare("epic"),l.haptic("success"),e.onToast(`+8 ${t("xrayScan")} • +2 ${t("shopTicketTitle")}!`),e.onUpdated(),a.isConnected&&(s=!1,S())):y==="pack_golden"?(n.refillXray(10),n.grantAuctionTicket(3),n.queueGoldenCrate(1),r.playRarityFanfare("legendary"),l.haptic("success"),e.onToast(`${t("goldenShort")} + 10 ${t("xrayScan")}!`),e.onUpdated(),a.isConnected&&i.close(),e.onGoldenGranted?.()):(n.onIapPurchased(),r.playRarityFanfare("legendary"),e.onToast(`${t("purchased")}!`),e.onUpdated(),a.isConnected&&i.close()):a.isConnected&&k(!1)})});{const c=v.querySelector('[data-role="adsgram-task-wrap"]'),y=c?.querySelector("adsgram-task");if(c&&y){const $=()=>{d=!0,c.remove()};y.addEventListener("reward",()=>{const L=Date.now();if(L-f<1500)return;f=L;const A=l.hasPurchase("unlimited_xray")?`+2 ${t("shopTicketTitle")}`:`+5 ${t("xrayScan")}`;l.hasPurchase("unlimited_xray")?n.grantAuctionTicket(2):n.refillXray(5),r.playRarityFanfare("epic"),l.haptic("success"),l.trackEvent("ad_task_reward",{block_id:u}),e.onToast(`${t("shopTaskToast")}: ${A}!`),e.onUpdated()}),y.addEventListener("onBannerNotFound",$),y.addEventListener("bannerNotFound",$),y.addEventListener("onError",$),y.addEventListener("error",$),y.addEventListener("tooLongSession",$)}v.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{s||(r.playClick(),O(Et(U())),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e.onToast(`+${_} ${t("xrayScan")}!`),e.onUpdated(),S()))}),v.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{s||(r.playClick(),Q(dt(U()),t("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),e.onToast(`+${_} ${t("xrayScan")}!`),e.onUpdated(),S())))}),v.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(s)return;r.playClick(),Ct(()=>{p=!0,l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),et()&&(n.refillXray(Z),r.playUpgrade(),e.onToast(t("tgHomeAddedToast")),e.onUpdated()),a.isConnected&&S()})&&l.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})})}v.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(s)return;k(!0),await l.showRewardedVideo()?(n.refillXray(3),r.playUpgrade(),e.onToast(`+3 ${t("xrayScan")}`),e.onUpdated(),a.isConnected&&i.close()):a.isConnected&&(e.onToast(t("adUnavailable")),k(!1))}),v.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(s)return;k(!0),await l.showRewardedVideo()?(n.grantAuctionTicket(1),r.playRarityFanfare("rare"),e.onToast(`+1 ${t("shopTicketTitle")}!`),e.onUpdated(),a.isConnected&&(s=!1,S())):a.isConnected&&(e.onToast(t("adUnavailable")),k(!1))}),v.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(s)return;k(!0),await l.showRewardedVideo()?(n.activateHappyHour(),r.playRarityFanfare("epic"),e.onToast(`${t("shopHappyHourTitle")} +25%!`),e.onUpdated(),a.isConnected&&(s=!1,S())):a.isConnected&&(e.onToast(t("adUnavailable")),k(!1))})}};E(),a.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{r.playClick(),i.close()})});{tt()&&wt(y=>{(y==="unsupported"||y==="added")&&(p=!0,y==="added"&&et()&&(n.refillXray(Z),r.playUpgrade(),e.onToast(t("tgHomeAddedToast")),e.onUpdated()),a.isConnected&&S())}),a.querySelectorAll("[data-legal]").forEach(y=>{y.addEventListener("click",$=>{const L=window.Telegram?.WebApp;typeof L?.openLink=="function"&&($.preventDefault(),L.openLink(y.href))})});const c=a.querySelector('[data-act="dev-reset"]');if(c){let y=!1,$=null;c.addEventListener("click",async()=>{if(!s){if(r.playClick(),!y){y=!0,c.classList.add("is-armed"),c.textContent="Точно сбросить? Нажми ещё раз",$!==null&&window.clearTimeout($),$=window.setTimeout(()=>{y=!1,c.isConnected&&(c.classList.remove("is-armed"),c.textContent="Сбросить прогресс (Dev)")},5e3);return}$!==null&&window.clearTimeout($),k(!0),c.disabled=!0,c.textContent="Сбрасываю...",await n.resetProgressForDev(),window.location.reload()}})}}})}function It(i,e,o,p){const d=G[e.rarity],f=e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",u=t("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');i.open(`
    <div class="modal-card exhibit-modal" style="--rar:${d.color}; --rar-glow:${d.glow}; --hall-color:${o.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${w("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${w(o.icon,"sm")}
        <span>${M(o.name)}</span>
      </div>

      <div class="exhibit-stage ${p?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ft(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${p?M(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${d.darkText?"rar-dark":""}" style="background:${d.color}">${M(d.name)}</span>
        <span class="exhibit-status-pill ${p?"is-owned":"is-locked"}">
          ${p?`${g("check","xs")} ${t("museumCollectedTag")}`:`${g("lock","xs")} ${t("museumLockedTag")}`}
        </span>
      </div>

      ${p?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${t("estValue")}: <b>${T(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${u}</div>
            </div>
            ${K()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${g("share","sm")} ${t("tgShareBtn")}${V()?` +${_}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${g("sparkle","sm")} ${t("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${g("share","sm")} ${t("tgShareBtn")}${V()?` (+${_} ${t("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${t(f)}</div>`}
    </div>
  `,x=>{if(p){const b=x.querySelector('[data-act="tg-share-exhibit"]'),m=x.querySelector('[data-act="tg-story-exhibit"]'),h=()=>{b&&(b.innerHTML=`${g("share","sm")} ${t("tgShareBtn")}`)};b?.addEventListener("click",()=>{r.playClick(),O(xt(U(),M(e.name),M(d.name),T(e.baseValue))),l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),h())}),m?.addEventListener("click",()=>{r.playClick(),Q(dt(U(),M(e.name),M(d.name),T(e.baseValue)),t("tgStoryWidgetName"))&&(l.haptic("success"),l.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),I()&&(n.refillXray(_),r.playUpgrade(),h()))})}x.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{r.playClick(),i.close()})})})}function Pt(i){}export{_t as showDailyModal,At as showDailyParcelResultModal,Mt as showDuelInviteModal,qt as showDuelResultModal,Ht as showLeaderboardModal,It as showMuseumExhibitModal,Ft as showOfflineModal,Ut as showShopModal,Pt as showWebDemoLimitModal};
