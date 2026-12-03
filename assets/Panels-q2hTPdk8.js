import{b as $,o as Z,l as w,n as et,L as ht,u as H,t as m,s as O,G as pt,a as kt,k as U,H as ft,J as st,K as X,M as yt,U as J,N as gt,f as ut,r as xt,I as $t,O as wt}from"./bootstrapGame-B12dxmPX.js";import"./index-Cfju39pt.js";const j=[{id:"garage",x:84,y:336,districtTint:"#F9ECDA",labelAlign:"left"},{id:"pickup",x:268,y:286,districtTint:"#EBF5FB",labelAlign:"right"},{id:"customs",x:80,y:176,districtTint:"#EEF0FA",labelAlign:"left"},{id:"auction_house",x:278,y:134,districtTint:"#F9ECF2",labelAlign:"right"},{id:"secret_vault",x:168,y:64,districtTint:"#E8F6EE",labelAlign:"center"}],z=["M 84 336 C 122 340, 154 370, 175 322 S 198 284, 268 286","M 268 286 C 244 270, 225 255, 211 232 S 174 174, 80 176","M 80 176 C 106 134, 128 134, 158 148 S 198 132, 278 134","M 278 134 C 280 88, 236 64, 168 64"],t="#2B1B12",ot="#2B1B12";function mt(c){if(c<=0)return"";let y=z[0];for(let p=1;p<Math.min(c,z.length);p++)y+=" "+z[p].replace(/^M\s+[\d.-]+\s+[\d.-]+\s+/,"");return y}function h(c,y,p=1,i="round"){return i==="pine"?`
      <g transform="translate(${c}, ${y}) scale(${p})">
        <ellipse cx="0" cy="4.5" rx="7" ry="2.6" fill="rgba(32, 68, 46, 0.2)"/>
        <rect x="-1.6" y="0" width="3.2" height="5" rx="1" fill="#7D5838"/>
        <polygon points="0,-13 7.5,-2 -7.5,-2" fill="#3D7D5C" stroke="#285940" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="0,-19 6,-8 -6,-8" fill="#509973" stroke="#285940" stroke-width="1.2" stroke-linejoin="round"/>
      </g>
    `:`
    <g transform="translate(${c}, ${y}) scale(${p})">
      <ellipse cx="0" cy="5.5" rx="8.5" ry="3" fill="rgba(46, 84, 38, 0.18)"/>
      <rect x="-1.8" y="0" width="3.6" height="5.5" rx="1" fill="#8C623E"/>
      <circle cx="-4" cy="-3.5" r="5.6" fill="#75B85B" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="4.2" cy="-3" r="5.2" fill="#68A84F" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="0" cy="-7" r="6.2" fill="#88CC6B" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="-1.5" cy="-8.8" r="2.1" fill="#B5E693" opacity="0.7"/>
    </g>
  `}function tt(c,y,p=1){return`
    <g transform="translate(${c}, ${y}) scale(${p})">
      <ellipse cx="0" cy="3.2" rx="7.5" ry="2.4" fill="rgba(46, 84, 38, 0.16)"/>
      <circle cx="-3.6" cy="0.5" r="3.8" fill="#6BB352" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="3.8" cy="0.8" r="3.4" fill="#61A44A" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="0" cy="-1.6" r="4.4" fill="#82C964" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="-1.2" cy="-2.8" r="1.4" fill="#B8EA98" opacity="0.72"/>
    </g>
  `}function q(c,y,p,i="#FFF8E8"){return`
    <g transform="translate(${c}, ${y})">
      <ellipse cx="0" cy="8.5" rx="13" ry="4" fill="rgba(72, 54, 34, 0.14)"/>
      <rect x="-10" y="-2" width="20" height="10" rx="2" fill="${i}" stroke="#9B8265" stroke-width="1.3"/>
      <polygon points="-12,-1.5 0,-10 12,-1.5" fill="${p}" stroke="#875940" stroke-width="1.3" stroke-linejoin="round"/>
      <rect x="-6.5" y="1" width="4" height="4" rx="0.8" fill="#BAE6FD" stroke="#8C7A66" stroke-width="0.9"/>
      <rect x="2" y="2" width="4.2" height="6" rx="0.8" fill="#C99663" stroke="#8C7A66" stroke-width="0.9"/>
    </g>
  `}function _(c,y,p,i=22,f=10){return`
    <g transform="translate(${c}, ${y})">
      <rect x="1.5" y="2" width="${i}" height="${f}" rx="2" fill="rgba(43, 55, 72, 0.18)"/>
      <rect x="0" y="0" width="${i}" height="${f}" rx="2" fill="${p}" stroke="#52627A" stroke-width="1.2"/>
      <line x1="${i*.28}" y1="1.5" x2="${i*.28}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
      <line x1="${i*.54}" y1="1.5" x2="${i*.54}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
      <line x1="${i*.78}" y1="1.5" x2="${i*.78}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
    </g>
  `}function Ft(c,y){const p=y?'opacity="0.74" filter="saturate(0.32)"':"";let i="";switch(c){case"garage":i=`
        <ellipse cx="0" cy="20" rx="25" ry="4.5" fill="rgba(43,27,18,0.18)"/>
        <!-- Brick chimney behind right roof slope -->
        <rect x="10" y="-21" width="7" height="13" rx="1.8" fill="#D97136" stroke="${t}" stroke-width="1.9"/>
        <rect x="8.8" y="-22" width="9.4" height="3.2" rx="1.2" fill="#B85823" stroke="${t}" stroke-width="1.6"/>
        <!-- Main warm cream garage wall + lower brick wainscot -->
        <clipPath id="lm-garage-wall"><rect x="-23" y="-6" width="46" height="26" rx="4"/></clipPath>
        <g clip-path="url(#lm-garage-wall)">
          <rect x="-23" y="-6" width="46" height="26" fill="#FFF7E4"/>
          <!-- Terracotta brick lower wainscot matching Garage interior -->
          <rect x="-23" y="9" width="46" height="11" fill="#DF9562"/>
          <line x1="-23" y1="13" x2="23" y2="13" stroke="#B87042" stroke-width="1"/>
          <line x1="-23" y1="17" x2="23" y2="17" stroke="#B87042" stroke-width="1"/>
          <line x1="-18" y1="9" x2="-18" y2="13" stroke="#B87042" stroke-width="1"/>
          <line x1="18" y1="9" x2="18" y2="13" stroke="#B87042" stroke-width="1"/>
          <!-- Roof eaves cast shadow -->
          <rect x="-23" y="-6" width="46" height="5" fill="rgba(43,27,18,0.14)"/>
        </g>
        <rect x="-23" y="-6" width="46" height="26" rx="4" fill="none" stroke="${t}" stroke-width="2.2"/>
        <!-- Wide ribbed roller door (clean horizontal slats & handle, no small windows) -->
        <rect x="-15" y="1" width="30" height="19" rx="2.5" fill="#F2D2A7" stroke="${t}" stroke-width="1.9"/>
        <rect x="-14" y="1.8" width="28" height="3.2" rx="1" fill="rgba(43,27,18,0.14)"/>
        <!-- Evenly spaced horizontal roller slats & brass handle -->
        <line x1="-14.5" y1="6.2" x2="14.5" y2="6.2" stroke="#9C7146" stroke-width="1.25"/>
        <line x1="-14.5" y1="10.2" x2="14.5" y2="10.2" stroke="#9C7146" stroke-width="1.25"/>
        <line x1="-14.5" y1="14.2" x2="14.5" y2="14.2" stroke="#9C7146" stroke-width="1.25"/>
        <line x1="-14.5" y1="17.8" x2="14.5" y2="17.8" stroke="#9C7146" stroke-width="1.15"/>
        <rect x="-3.5" y="15.8" width="7" height="2" rx="1" fill="#FFE44D" stroke="${t}" stroke-width="1"/>
        <!-- Warm overhanging orange gable roof with sunlit left facet -->
        <polygon points="-28,-3.5 0,-22.5 28,-3.5 25.5,-0.5 -25.5,-0.5" fill="#FF8A1F" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="-24.5,-3.8 0,-20 0,-3.8" fill="#FFB257" opacity="0.62"/>
        <rect x="-25.5" y="-3.5" width="51" height="2.8" fill="#D96610" opacity="0.55"/>
        <polygon points="-28,-3.5 0,-22.5 28,-3.5 25.5,-0.5 -25.5,-0.5" fill="none" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
      `;break;case"pickup":i=`
        <ellipse cx="0" cy="20" rx="26" ry="4.5" fill="rgba(43,27,18,0.18)"/>
        <!-- Roof parcel signboard on twin posts -->
        <line x1="-8" y1="-13" x2="-8" y2="-10" stroke="${t}" stroke-width="2.2"/>
        <line x1="8" y1="-13" x2="8" y2="-10" stroke="${t}" stroke-width="2.2"/>
        <rect x="-15.5" y="-24" width="31" height="12" rx="4" fill="#0A92E6" stroke="${t}" stroke-width="2"/>
        <rect x="-13.5" y="-22.2" width="27" height="3.2" rx="1.5" fill="#52D0FF" opacity="0.55"/>
        <!-- Cute miniature parcel box icon inside roof sign -->
        <rect x="-11" y="-21.2" width="8.8" height="6.8" rx="1.4" fill="#F2A45A" stroke="${t}" stroke-width="1.3"/>
        <rect x="-7.6" y="-21.2" width="2.2" height="3.4" fill="#FFE44D"/>
        <rect x="0.5" y="-20" width="10.5" height="2.2" rx="1.1" fill="#FFFDF6"/>
        <rect x="0.5" y="-16.4" width="7.5" height="2" rx="1" fill="#BAE6FD"/>
        <!-- Main white-cream retail storefront -->
        <rect x="-24" y="-10" width="48" height="30" rx="4.5" fill="#FFFDF6" stroke="${t}" stroke-width="2.2"/>
        <rect x="-22.5" y="15.5" width="45" height="3.5" rx="1.5" fill="#DDF3FF"/>
        <!-- Soft cast shadow under scalloped awning -->
        <rect x="-22.8" y="-1.5" width="45.6" height="4.2" fill="rgba(43,27,18,0.13)"/>
        <!-- Display window with stacked mini parcels & diagonal glass sheen -->
        <clipPath id="lm-pickup-win"><rect x="-18.5" y="3" width="17.5" height="12" rx="2.5"/></clipPath>
        <g clip-path="url(#lm-pickup-win)">
          <rect x="-18.5" y="3" width="17.5" height="12" fill="#9CE0FF"/>
          <!-- Mini stacked parcel silhouettes inside shop window -->
          <rect x="-16" y="10.5" width="6.5" height="4.8" rx="1" fill="#E6A15C" stroke="${t}" stroke-width="0.9" opacity="0.85"/>
          <rect x="-9" y="11.5" width="5.5" height="3.8" rx="1" fill="#F5C37F" stroke="${t}" stroke-width="0.9" opacity="0.85"/>
          <!-- Crisp white glass reflection streaks -->
          <polygon points="-16,3 -11,3 -18.5,11 -18.5,6.5" fill="rgba(255,255,255,0.68)"/>
          <polygon points="-8,3 -5.5,3 -14.5,14 -17,14" fill="rgba(255,255,255,0.45)"/>
        </g>
        <rect x="-18.5" y="3" width="17.5" height="12" rx="2.5" fill="none" stroke="${t}" stroke-width="1.7"/>
        <rect x="-20" y="14.8" width="20.5" height="2.4" rx="1.1" fill="#E0F2FE" stroke="${t}" stroke-width="1.3"/>
        <!-- Sunny entrance door with frosted upper pane & handle -->
        <rect x="3.5" y="3" width="14.5" height="17" rx="2.5" fill="#FFE047" stroke="${t}" stroke-width="1.8"/>
        <rect x="6" y="5.2" width="9.5" height="6.2" rx="1.4" fill="#DDF3FF" stroke="${t}" stroke-width="1.2"/>
        <line x1="7.5" y1="6.8" x2="10.5" y2="10" stroke="#FFFDF6" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="6.8" cy="14" r="1.4" fill="${t}"/>
        <!-- Neat 5-stripe scalloped Pop-Craft awning -->
        <clipPath id="lm-pickup-awning">
          <path d="M-26,-11 H26 L27,-2 A4.5,4 0 0,1 18,-2 A4.5,4 0 0,1 9,-2 A4.5,4 0 0,1 0,-2 A4.5,4 0 0,1 -9,-2 A4.5,4 0 0,1 -18,-2 A4.5,4 0 0,1 -27,-2 Z"/>
        </clipPath>
        <g clip-path="url(#lm-pickup-awning)">
          <rect x="-27" y="-11" width="54" height="13" fill="#38BDF8"/>
          <polygon points="-18,-11 -9,-11 -9,2 -18,2" fill="#FFFDF6"/>
          <polygon points="0,-11 9,-11 9,2 0,2" fill="#FFFDF6"/>
          <polygon points="18,-11 27,-11 27,2 18,2" fill="#FFFDF6"/>
          <rect x="-27" y="-11" width="54" height="2.6" fill="rgba(255,255,255,0.4)"/>
          <rect x="-27" y="-2.4" width="54" height="4" fill="rgba(10,146,230,0.22)"/>
        </g>
        <path d="M-26,-11 H26 L27,-2 A4.5,4 0 0,1 18,-2 A4.5,4 0 0,1 9,-2 A4.5,4 0 0,1 0,-2 A4.5,4 0 0,1 -9,-2 A4.5,4 0 0,1 -18,-2 A4.5,4 0 0,1 -27,-2 Z" fill="none" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>
      `;break;case"customs":i=`
        <ellipse cx="0" cy="20" rx="27" ry="4.5" fill="rgba(43,27,18,0.18)"/>
        <!-- Port Gantry Crane rising behind right side -->
        <!-- Vertical truss mast -->
        <rect x="14.5" y="-24" width="6.5" height="38" rx="1.5" fill="#FFAD14" stroke="${t}" stroke-width="1.9"/>
        <line x1="15" y1="-19" x2="20.5" y2="-14" stroke="${t}" stroke-width="1.2"/>
        <line x1="20.5" y1="-14" x2="15" y2="-9" stroke="${t}" stroke-width="1.2"/>
        <line x1="15" y1="-9" x2="20.5" y2="-4" stroke="${t}" stroke-width="1.2"/>
        <!-- Horizontal crane boom + red counterweight + hanging cable & hook -->
        <line x1="-11" y1="-20" x2="-11" y2="-11.5" stroke="${t}" stroke-width="1.6"/>
        <path d="M-13,-11.5 C-13,-8.5 -8.5,-8.5 -9.5,-11" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="-14" y="-21.5" width="6" height="3.2" rx="1" fill="#475569" stroke="${t}" stroke-width="1.3"/>
        <rect x="-20" y="-25.2" width="44" height="5" rx="1.8" fill="#FFC83D" stroke="${t}" stroke-width="1.9"/>
        <line x1="-13" y1="-25" x2="-10" y2="-20.5" stroke="${t}" stroke-width="1.1"/>
        <line x1="-4" y1="-25" x2="-1" y2="-20.5" stroke="${t}" stroke-width="1.1"/>
        <line x1="5" y1="-25" x2="8" y2="-20.5" stroke="${t}" stroke-width="1.1"/>
        <!-- Red counterweight & amber beacon -->
        <rect x="20.5" y="-26" width="6.5" height="6.4" rx="1.4" fill="#E6224C" stroke="${t}" stroke-width="1.7"/>
        <circle cx="17.8" cy="-27.2" r="2.3" fill="#FFE44D" stroke="${t}" stroke-width="1.3"/>
        <!-- Corrugated steel Customs Hangar body -->
        <clipPath id="lm-customs-body">
          <path d="M-25,20 V-3 C-25,-13.5 18,-13.5 18,-3 V20 Z"/>
        </clipPath>
        <g clip-path="url(#lm-customs-body)">
          <rect x="-25" y="-14" width="44" height="34" fill="#5A97E8"/>
          <path d="M-25,-14 H19 V-4 C8,-8 -14,-8 -25,-4 Z" fill="#93C5FD" opacity="0.68"/>
          <!-- Corrugated steel roof ribs -->
          <line x1="-17" y1="-13" x2="-17" y2="2" stroke="rgba(30,58,108,0.22)" stroke-width="1.4"/>
          <line x1="-8" y1="-14" x2="-8" y2="2" stroke="rgba(30,58,108,0.22)" stroke-width="1.4"/>
          <line x1="1" y1="-14" x2="1" y2="2" stroke="rgba(30,58,108,0.22)" stroke-width="1.4"/>
          <line x1="10" y1="-13" x2="10" y2="2" stroke="rgba(30,58,108,0.22)" stroke-width="1.4"/>
        </g>
        <path d="M-25,20 V-3 C-25,-13.5 18,-13.5 18,-3 V20 Z" fill="none" stroke="${t}" stroke-width="2.2"/>
        <!-- Recessed cargo bay with half-raised shutter & warm interior glow -->
        <rect x="-18.5" y="1" width="30" height="18" rx="2.2" fill="#2A3342" stroke="${t}" stroke-width="1.8"/>
        <rect x="-17.5" y="2" width="28" height="6" fill="#94A3B8"/>
        <line x1="-17.5" y1="5" x2="10.5" y2="5" stroke="#475569" stroke-width="1.1"/>
        <line x1="-17.5" y1="8" x2="10.5" y2="8" stroke="${t}" stroke-width="1.5"/>
        <!-- Warm dock light + mini crate silhouette inside bay -->
        <rect x="-11" y="9.5" width="9" height="6" rx="1" fill="#E39A50" stroke="${t}" stroke-width="1.1"/>
        <rect x="0" y="10.5" width="7" height="5" rx="1" fill="#F5C37F" stroke="${t}" stroke-width="1.1"/>
        <!-- Crisp yellow-black hazard loading bumper -->
        <clipPath id="lm-customs-bumper"><rect x="-26" y="14" width="47" height="6" rx="2"/></clipPath>
        <g clip-path="url(#lm-customs-bumper)">
          <rect x="-26" y="14" width="47" height="6" fill="#FFE44D"/>
          <polygon points="-22,14 -16,14 -12,20 -18,20" fill="${t}"/>
          <polygon points="-10,14 -4,14 0,20 -6,20" fill="${t}"/>
          <polygon points="2,14 8,14 12,20 6,20" fill="${t}"/>
          <polygon points="14,14 20,14 24,20 18,20" fill="${t}"/>
        </g>
        <rect x="-26" y="14" width="47" height="6" rx="2" fill="none" stroke="${t}" stroke-width="1.8"/>
      `;break;case"auction_house":i=`
        <ellipse cx="0" cy="20" rx="28" ry="4.5" fill="rgba(43,27,18,0.18)"/>
        <!-- Gleaming classical golden dome & finial -->
        <path d="M-14.5,-13 C-14.5,-25.5 14.5,-25.5 14.5,-13 Z" fill="#F5B316" stroke="${t}" stroke-width="2.1"/>
        <path d="M-9.5,-13.5 C-9.5,-21 -3,-23 0,-23.5 C-3.5,-21 -5.5,-17.5 -5.5,-13.5 Z" fill="#FFF3A8" opacity="0.72"/>
        <line x1="0" y1="-24.5" x2="0" y2="-13.5" stroke="#B87708" stroke-width="1.2" opacity="0.6"/>
        <circle cx="0" cy="-25.5" r="3" fill="#FFE44D" stroke="${t}" stroke-width="1.7"/>
        <!-- Deep velvet burgundy classical facade -->
        <rect x="-24" y="-8" width="48" height="24" rx="2" fill="#A6183A" stroke="${t}" stroke-width="2.2"/>
        <rect x="-23" y="-7.5" width="46" height="4.2" fill="rgba(43,10,18,0.32)"/>
        <!-- Grand glowing golden arched portal in center -->
        <path d="M-6.8,15.5 V5.5 A6.8,6.8 0 0,1 6.8,5.5 V15.5 Z" fill="#FFE68C" stroke="${t}" stroke-width="1.8"/>
        <path d="M-4.6,15.5 V6.2 A4.6,4.6 0 0,1 4.6,6.2 V15.5 Z" fill="#F5B316" opacity="0.55"/>
        <line x1="0" y1="0" x2="0" y2="15.5" stroke="${t}" stroke-width="1.3"/>
        <circle cx="-1.8" cy="10" r="1" fill="${t}"/>
        <circle cx="1.8" cy="10" r="1" fill="${t}"/>
        <!-- 4 crisp ivory columns with capitals & bases flanking the entrance -->
        ${[-19.5,-11.8,7.6,15.3].map(f=>`
          <rect x="${f}" y="-6.2" width="4.2" height="20.4" fill="#FFFDF6" stroke="${t}" stroke-width="1.4"/>
          <rect x="${f-1}" y="-7.6" width="6.2" height="2.4" rx="0.8" fill="#FFF3D6" stroke="${t}" stroke-width="1.2"/>
          <rect x="${f-1}" y="13.2" width="6.2" height="2.3" rx="0.8" fill="#FFF3D6" stroke="${t}" stroke-width="1.2"/>
        `).join("")}
        <!-- Golden triangular pediment with recessed tympanum & emblem -->
        <polygon points="-28.5,-7.5 0,-19 28.5,-7.5" fill="#FFE252" stroke="${t}" stroke-width="2.1" stroke-linejoin="round"/>
        <polygon points="-19,-9.5 0,-16.2 19,-9.5" fill="#E39B12" opacity="0.55"/>
        <circle cx="0" cy="-12.2" r="2.2" fill="#FFFDF6" stroke="${t}" stroke-width="1.2"/>
        <!-- Two-tier marble entrance steps -->
        <rect x="-25.5" y="14.5" width="51" height="3.2" rx="1.2" fill="#FFF6E0" stroke="${t}" stroke-width="1.6"/>
        <rect x="-28" y="17.2" width="56" height="3.4" rx="1.5" fill="#F0DFBC" stroke="${t}" stroke-width="1.8"/>
      `;break;case"secret_vault":i=`
        <ellipse cx="0" cy="20" rx="28" ry="4.5" fill="rgba(43,27,18,0.2)"/>
        <!-- Top security scanner cowl + glowing emerald dome -->
        <circle cx="0" cy="-23.5" r="6.5" fill="rgba(66, 232, 121, 0.28)"/>
        <rect x="-11" y="-22.5" width="22" height="5" rx="2" fill="#364440" stroke="${t}" stroke-width="1.8"/>
        <circle cx="0" cy="-23.8" r="3.4" fill="#42E879" stroke="${t}" stroke-width="1.7"/>
        <circle cx="-1" cy="-24.8" r="1.1" fill="#FFFDF6"/>
        <!-- Beveled titanium armored bunker body -->
        <clipPath id="lm-vault-body">
          <path d="M-27,20 L-22,-10 L-11,-19 H11 L22,-10 L27,20 Z"/>
        </clipPath>
        <g clip-path="url(#lm-vault-body)">
          <rect x="-28" y="-20" width="56" height="40" fill="#50615C"/>
          <!-- Sunlit left armor chamfer + shaded right armor chamfer -->
          <polygon points="-27,20 -22,-10 -11,-19 -14,20" fill="#718780"/>
          <polygon points="27,20 22,-10 11,-19 14,20" fill="#3A4743"/>
          <rect x="-14" y="-19" width="28" height="4" fill="#829992" opacity="0.5"/>
          <!-- Armored rivets -->
          <circle cx="-18" cy="-8" r="1.3" fill="#A3B8B2"/>
          <circle cx="18" cy="-8" r="1.3" fill="#2A3431"/>
          <circle cx="-21" cy="12" r="1.3" fill="#A3B8B2"/>
          <circle cx="21" cy="12" r="1.3" fill="#2A3431"/>
        </g>
        <path d="M-27,20 L-22,-10 L-11,-19 H11 L22,-10 L27,20 Z" fill="none" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Subtle twin emerald status strips on bunker shoulders -->
        <rect x="-19.5" y="-2" width="3" height="8" rx="1.2" fill="#42E879" stroke="${t}" stroke-width="1.1"/>
        <rect x="16.5" y="-2" width="3" height="8" rx="1.2" fill="#42E879" stroke="${t}" stroke-width="1.1"/>
        <!-- Signature heavy circular steel bank-vault door with 3-spoke locking wheel -->
        <circle cx="0" cy="4" r="13.2" fill="#2A3633" stroke="${t}" stroke-width="2.1"/>
        <circle cx="0" cy="4" r="10.4" fill="#495C57" stroke="#42E879" stroke-width="1.7"/>
        <!-- Steel vault face + metallic sheen -->
        <circle cx="0" cy="4" r="8.2" fill="#687D77" stroke="${t}" stroke-width="1.4"/>
        <path d="M-5.5,0 A7,7 0 0,1 3.5,-2.5" fill="none" stroke="#A7BCB6" stroke-width="1.7" stroke-linecap="round" opacity="0.75"/>
        <!-- Heavy right-side vault hinge block -->
        <rect x="10.2" y="-0.8" width="4.4" height="9.6" rx="1.5" fill="#7D918B" stroke="${t}" stroke-width="1.5"/>
        <!-- Spoked Captain's Vault Locking Wheel (replaces medical '+'!) -->
        <circle cx="0" cy="4" r="5.2" fill="none" stroke="#E2EBE8" stroke-width="2"/>
        <circle cx="0" cy="4" r="5.2" fill="none" stroke="${t}" stroke-width="0.9"/>
        <line x1="0" y1="4" x2="0" y2="-1.2" stroke="#E2EBE8" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="0" y1="4" x2="4.5" y2="6.6" stroke="#E2EBE8" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="0" y1="4" x2="-4.5" y2="6.6" stroke="#E2EBE8" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Central glowing emerald biometric lock hub -->
        <circle cx="0" cy="4" r="2.6" fill="#42E879" stroke="${t}" stroke-width="1.3"/>
        <circle cx="-0.7" cy="3.2" r="0.8" fill="#FFFDF6"/>
        <!-- Armored base step -->
        <rect x="-28" y="16.8" width="56" height="3.8" rx="1.6" fill="#3A4743" stroke="${t}" stroke-width="1.8"/>
      `;break}return`<g ${p}>${i}</g>`}function bt(c,y,p){let i=$.data.currentLocation;const f=new Set($.data.unlockedLocations),T=$.data.currentLocation;let B=0;for(;B+1<j.length&&f.has(j[B].id)&&f.has(j[B+1].id);)B++;const S=mt(B),r=Math.max(6,B*3.4),o=e=>f.has(j[e].id)&&f.has(j[e+1].id),s=z.map((e,n)=>{const l=o(n);return`
      <path d="${e}" fill="none" stroke="${l?"rgba(54, 72, 34, 0.22)":"rgba(72, 58, 36, 0.14)"}" stroke-width="${l?17:13}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0, ${l?2.6:1.8})"/>
    `}).join("")+z.map((e,n)=>o(n)?`
        <!-- 3D Raised Embankment Ledge -->
        <path d="${e}" fill="none" stroke="${t}" stroke-width="13.8" stroke-linecap="round" transform="translate(0, 1.9)"/>
        <!-- Crisp Ink Outer Outline -->
        <path d="${e}" fill="none" stroke="${t}" stroke-width="13.4" stroke-linecap="round"/>
        <!-- Warm Cream-Stone Curbs / Road Shoulders -->
        <path d="${e}" fill="none" stroke="#F4E7CC" stroke-width="10.2" stroke-linecap="round"/>
        <!-- Cozy Warm Slate-Mocha Asphalt Surface -->
        <path d="${e}" fill="none" stroke="#645C61" stroke-width="7.2" stroke-linecap="round"/>
        <!-- Sunlit Domed Road Crown Highlight -->
        <path d="${e}" fill="none" stroke="#82797E" stroke-width="3.3" stroke-linecap="round" opacity="0.62" transform="translate(0, -1)"/>
        <!-- Smooth Animated Golden Center Lane Dashes (5+6=11, animates -22px for seamless loop) -->
        <path
          d="${e}"
          fill="none"
          stroke="#FFE44D"
          stroke-width="1.85"
          stroke-dasharray="5 6"
          stroke-linecap="round"
          class="map-road-flow"
        />
      `:`
          <path d="${e}" fill="none" stroke="#8F7B5E" stroke-width="10.4" stroke-linecap="round" opacity="0.64" transform="translate(0, 1.2)"/>
          <path d="${e}" fill="none" stroke="#A69070" stroke-width="9.8" stroke-linecap="round" opacity="0.72"/>
          <path d="${e}" fill="none" stroke="#E8DAB9" stroke-width="6.8" stroke-linecap="round"/>
          <path d="${e}" fill="none" stroke="#F5EDD8" stroke-width="3" stroke-linecap="round" opacity="0.72" transform="translate(0, -0.8)"/>
          <path d="${e}" fill="none" stroke="#B59E7C" stroke-width="1.7" stroke-dasharray="4 6" stroke-linecap="round" opacity="0.78"/>
        `).join(""),d=S?`
        <g class="map-courier-van" pointer-events="none">
          <animateMotion dur="${r.toFixed(1)}s" repeatCount="indefinite" rotate="auto">
            <mpath href="#unlockedRouteMotion"/>
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="${r.toFixed(1)}s" repeatCount="indefinite"/>
          <rect x="-7" y="-3.2" width="14" height="8.2" rx="3" fill="rgba(43,27,18,0.22)"/>
          <rect x="-7" y="-4.5" width="14" height="9" rx="3" fill="#FFFDF6" stroke="${t}" stroke-width="1.6"/>
          <rect x="-5.5" y="-3.2" width="7.2" height="6.4" rx="1.4" fill="#FFE44D"/>
          <rect x="2.6" y="-3" width="3" height="6" rx="1" fill="#38BDF8" stroke="${t}" stroke-width="1"/>
        </g>
      `:"",a=j.map(e=>{const n=Z(e.id),l=f.has(e.id),F=T===e.id,g=i===e.id,x=!l&&$.canUnlockLocation(e.id)&&$.data.money>=n.unlockCost,A=F?"url(#npGradActive)":l?"url(#npGradUnlocked)":x?"url(#npGradGold)":"url(#npGradLocked)",L=F?"#0D8238":l?"#E6D4B4":x?"#C77406":"#D5C3A3",P=F?"#FFFDF6":l||x?ot:"#7A604E",N=F?`
          <g transform="translate(27, -21)">
            <ellipse cx="0" cy="14" rx="5.5" ry="2" fill="rgba(43,27,18,0.22)"/>
            <g class="map-pin-bob">
              <path d="M0,12 C-7.5,4 -10.5,-2 -10.5,-7 A10.5,10.5 0 1,1 10.5,-7 C10.5,-2 7.5,4 0,12 Z" fill="#E6224C" stroke="${t}" stroke-width="2.1"/>
              <path d="M-6.8,-9 A7,7 0 0,1 -1.5,-13.5" fill="none" stroke="#FF8CA3" stroke-width="1.9" stroke-linecap="round"/>
              <circle cx="0" cy="-7" r="4.2" fill="#FFE44D" stroke="${t}" stroke-width="1.3"/>
              <circle cx="-1.1" cy="-8.2" r="1.2" fill="#FFFDF6"/>
            </g>
          </g>
        `:l?"":`
            <g transform="translate(27, -18)">
              <g data-lock-pulse class="${x?"map-lock-pulse":""}">
                <circle data-lock-circle cx="0" cy="0" r="11" fill="${x?"#FFE44D":"#EFE2C8"}" stroke="${t}" stroke-width="2" filter="url(#mapBadgeShadow)"/>
                <path d="M-6.5,-5.5 A7.8,7.8 0 0,1 3.5,-7.5" fill="none" stroke="rgba(255,253,246,0.75)" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M-3.4,-1 V-3.6 C-3.4,-6.2 3.4,-6.2 3.4,-3.6 V-1" fill="none" stroke="${t}" stroke-width="2"/>
                <rect data-lock-body x="-5.2" y="-1" width="10.4" height="7.6" rx="2" fill="${x?"#FFAD14":"#D9C3A3"}" stroke="${t}" stroke-width="1.7"/>
                <circle cx="0" cy="2.6" r="1.3" fill="${t}"/>
              </g>
            </g>
          `,M=w(n.name),D=Math.min(162,Math.max(84,M.length*7.5+24)),it=e.labelAlign==="left"?-D/2+8:e.labelAlign==="right"?-D/2-12:-D/2,rt=l?"":et(n.unlockCost),K=Math.max(82,Math.round(rt.length*6.2+20)),dt=l?"":`
          <g transform="translate(${it+D/2-K/2}, 49)" filter="url(#mapBadgeShadow)">
            <rect x="0" y="0" width="${K}" height="18" rx="9" fill="#FFFDF6" stroke="${t}" stroke-width="1.8"/>
            <text data-price-text x="${K/2}" y="9.1" text-anchor="middle" dominant-baseline="central" font-size="9.4" font-weight="900" fill="${x?"#A35706":"#7A604E"}">${rt}</text>
          </g>
        `,lt=`np-clip-${e.id}`;return`
        <g
          class="map-node ${g?"selected":""} ${x?"can-unlock":""}"
          transform="translate(${e.x}, ${e.y})"
          data-map-loc="${e.id}"
          role="button"
          tabindex="0"
          aria-label="${M}"
        >
          <!-- Selection Beacon Ring (unified warm Pop-Craft gold across all locations!) -->
          <ellipse
            class="map-sel-ring"
            cx="0"
            cy="14"
            rx="44"
            ry="18.5"
            fill="rgba(255, 228, 77, 0.28)"
            stroke="#D98200"
            stroke-width="2.4"
            style="display:${g?"":"none"}"
          />
          <!-- Grounded 3D Beveled District Pedestal -->
          <ellipse cx="0" cy="17.5" rx="37" ry="14" fill="rgba(43,27,18,0.2)"/>
          <ellipse
            data-ped-rim
            cx="0"
            cy="16"
            rx="36"
            ry="13.5"
            fill="${g?"#E09A12":"#C9B799"}"
            stroke="${t}"
            stroke-width="2"
          />
          <ellipse
            data-ped-top
            data-tint="${e.districtTint}"
            cx="0"
            cy="13.5"
            rx="36"
            ry="13"
            fill="${g?"#FFE44D":e.districtTint}"
            stroke="${t}"
            stroke-width="${g?"2.3":"1.9"}"
          />
          <ellipse cx="0" cy="13.5" rx="28" ry="9" fill="#FFFDF6" opacity="0.65"/>

          <g class="map-landmark-art" transform="translate(0, -1) scale(1.02)">
            ${Ft(e.id,!l)}
          </g>
          ${N}

          <!-- Tactile Pop-Craft Name Plate with True Curved Bottom Inset & Soft Feathered Shadow -->
          <g transform="translate(${it}, 24)" filter="url(#mapBadgeShadow)">
            <clipPath id="${lt}">
              <rect x="0" y="0" width="${D}" height="22" rx="11"/>
            </clipPath>
            <g clip-path="url(#${lt})">
              <rect data-plate-ledge x="0" y="0" width="${D}" height="22" rx="11" fill="${L}"/>
              <rect data-plate-fill x="0" y="-5.4" width="${D}" height="24.8" rx="11" fill="${A}"/>
            </g>
            <rect x="0" y="0" width="${D}" height="22" rx="11" fill="none" stroke="${t}" stroke-width="2"/>
            <text
              data-plate-text
              x="${D/2}"
              y="10.5"
              text-anchor="middle"
              dominant-baseline="central"
              font-size="10.6"
              font-weight="900"
              fill="${P}"
            >${M}</text>
          </g>
          ${dt}
        </g>
      `}).join(""),u=e=>{const n=Z(e),l=f.has(e),F=T===e,x=$.canUnlockLocation(e)&&$.data.money>=n.unlockCost,A=Object.entries(n.parcelWeights).filter(([,P])=>P>0).map(([P])=>{const N=kt[P],M=w(N.name);return`<span class="map-tier-dot" style="--tier-color:${N.badgeColor}" title="${M}"><span class="tier-dot"></span><span class="map-tier-label">${M}</span></span>`}).join("");let L="";return F?L=`<button class="btn btn-secondary btn-disabled loc-btn" type="button" disabled>${U("check","sm")} ${m("locActive")}</button>`:l?L=`<button class="btn btn-primary loc-btn" type="button" data-act="go">${U("parcel","sm")} ${m("locSelect")}</button>`:L=`<button class="btn ${x?"btn-gold":"btn-secondary btn-disabled"} loc-btn" type="button" data-act="go">${U("lock","sm")} ${et(n.unlockCost)}</button>`,`
      <div class="map-detail-top">
        <div class="map-detail-info">
          <div class="loc-name">${w(n.name)}</div>
          <div class="loc-sub">${w(n.subtitle)}</div>
          <div class="loc-stats">
            <span class="loc-stat">${H("ruble","sm")} ×${ft(n.valueMultiplier,2)}</span>
            <span class="loc-stat loc-stat-luck">${H("clover","sm")} ${st(Math.round(n.rarityBonus*100),{signed:!0})}</span>
          </div>
        </div>
        ${L}
      </div>
      <div class="map-tiers-row">${A}</div>
    `},b=Z(i);c.innerHTML=`
      <div class="location-map-shell">
        <div class="map-canvas-card">
          <div class="map-top-badge">
            ${H("map","sm")} <span>${m("locationsTitle")} (${$.data.unlockedLocations.length}/${ht.length})</span>
          </div>

          <svg class="location-map-svg" viewBox="2 4 356 394" preserveAspectRatio="xMidYMid meet" aria-label="${m("locationsTitle")}">
            <defs>
              <linearGradient id="meadowTerrain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#CBE3B8"/>
                <stop offset="42%" stop-color="#D7ECAF"/>
                <stop offset="100%" stop-color="#E7F2BE"/>
              </linearGradient>
              <linearGradient id="riverWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#4AC5FA"/>
                <stop offset="55%" stop-color="#35B2F2"/>
                <stop offset="100%" stop-color="#69D4FF"/>
              </linearGradient>
              <linearGradient id="mountainRidge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#5B8672"/>
                <stop offset="65%" stop-color="#75A388"/>
                <stop offset="100%" stop-color="#96BF9A"/>
              </linearGradient>
              <filter id="mapBadgeShadow" x="-12%" y="-25%" width="124%" height="185%">
                <feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#2B1B12" flood-opacity="0.22"/>
              </filter>
              <linearGradient id="npGradActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#3AE274"/>
                <stop offset="100%" stop-color="#16BA52"/>
              </linearGradient>
              <linearGradient id="npGradUnlocked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FFFDF6"/>
                <stop offset="100%" stop-color="#FBF2DF"/>
              </linearGradient>
              <linearGradient id="npGradGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FFE44D"/>
                <stop offset="100%" stop-color="#FFAD14"/>
              </linearGradient>
              <linearGradient id="npGradLocked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#F5EBDA"/>
                <stop offset="100%" stop-color="#E9DBC1"/>
              </linearGradient>
              ${S?`<path id="unlockedRouteMotion" d="${S}"/>`:""}
            </defs>

            <!-- ==================== LAYER 0: SUNLIT POP-CRAFT VALLEY TERRAIN ==================== -->
            <rect x="-720" y="-180" width="1800" height="780" fill="url(#meadowTerrain)"/>

            <!-- Soft rolling meadow hill contours -->
            <path d="M-720,350 Q-40,316 140,348 T1080,320 L1080,620 L-720,620 Z" fill="#D4E8A3" opacity="0.72"/>
            <path d="M-720,295 Q60,268 230,296 T1080,256 L1080,380 L-720,400 Z" fill="#EBF6CA" opacity="0.58"/>
            <path d="M-720,120 Q80,152 240,118 T1080,140 L1080,210 L-720,240 Z" fill="#C7E2AC" opacity="0.55"/>

            <!-- ==================== LAYER 1: 5 DISTINCT ILLUSTRATED CITY BIOMES ==================== -->
            <!-- 1) NORTH MOUNTAIN FORTRESS (Secret Vault rocky ridge & pine forest) -->
            <g>
              <!-- Outer lush foothill terrace -->
              <path d="M26,114 Q96,26 168,18 Q242,26 312,114 Q238,100 168,104 Q98,100 26,114 Z" fill="#89B38F"/>
              <!-- Main faceted rocky mountain peak behind vault -->
              <path d="M64,100 L108,34 L142,44 L168,10 L200,42 L234,32 L276,100 Q168,88 64,100 Z" fill="url(#mountainRidge)" stroke="#486E5C" stroke-width="1.8" stroke-linejoin="round"/>
              <!-- Sunlit rock facet highlights -->
              <polygon points="168,10 142,44 164,54 182,34" fill="#A4C9B3" opacity="0.62"/>
              <polygon points="108,34 86,68 118,70 130,48" fill="#9AC2AC" opacity="0.45"/>
              <polygon points="234,32 214,60 240,70 256,62" fill="#517A67" opacity="0.45"/>
              <!-- Pine forest flanking the fortress & mountain hairpin -->
              ${h(56,94,.92,"pine")}
              ${h(76,104,.82,"pine")}
              ${h(100,78,.78,"pine")}
              ${h(242,58,.8,"pine")}
              ${h(292,86,.9,"pine")}
              ${h(310,102,.76,"pine")}
              ${h(26,84,.85,"pine")}
            </g>

            <!-- 2) WEST HARBOR DOCKYARD (Bounded Pop-Craft concrete quay + mini shipping containers) -->
            <g>
              <path d="M-24,154 L150,154 Q166,154 164,174 L156,228 Q154,240 138,242 L-16,256 Q-36,257 -36,238 L-36,170 Q-36,154 -24,154 Z" fill="#DCE5EE" stroke="#9AAABF" stroke-width="1.8"/>
              <path d="M-20,162 L144,162 Q154,162 153,174 L147,222 Q145,230 134,232 L-14,245 Q-26,246 -26,234 L-26,174 Q-26,162 -20,162 Z" fill="#E8EFF5" opacity="0.65"/>
              <!-- Mini stacked shipping containers -->
              ${_(12,162,"#E07A5F",24,10)}
              ${_(16,151,"#F2CC6B",20,9)}
              ${_(10,180,"#6B9FD4",26,10)}
              ${_(118,160,"#7CB59A",22,9)}
              <!-- Widescreen flanking valley scenery (trees & cozy hillside cottages beyond mobile frame) -->
              ${h(-64,178,.92,"pine")}
              ${h(-92,198,.84,"round")}
              ${h(-148,214,.95,"pine")}
              ${q(-118,326,"#E3844E")}
              ${h(-84,340,.86,"round")}
              ${h(-156,344,.9,"round")}
              ${h(-56,104,.82,"pine")}
              ${h(412,134,.88,"round")}
              ${h(446,154,.78,"pine")}
              ${q(428,286,"#5AAEE0")}
              ${h(394,314,.86,"round")}
              ${h(468,304,.92,"round")}
              ${h(512,140,.85,"round")}
              ${h(530,266,.9,"round")}
            </g>

            <!-- 3) NORTH-EAST HISTORIC PLAZA (Auction House sandstone square + fountain + cypresses) -->
            <g>
              <rect x="206" y="106" width="150" height="86" rx="28" fill="#F4E7CA" stroke="#D5BF94" stroke-width="1.8"/>
              <ellipse cx="272" cy="142" rx="52" ry="28" fill="#FBF3DF" stroke="#E0CCA2" stroke-width="1.4"/>
              <!-- Miniature turquoise plaza fountain -->
              <g transform="translate(332, 164)">
                <ellipse cx="0" cy="2" rx="11" ry="6.5" fill="rgba(72,54,34,0.14)"/>
                <ellipse cx="0" cy="0" rx="10.5" ry="6" fill="#E8DAC0" stroke="#A6906F" stroke-width="1.3"/>
                <ellipse cx="0" cy="-0.5" rx="7.5" ry="4" fill="#7DD3FC"/>
                <circle cx="0" cy="-1.5" r="2" fill="#FFFDF6"/>
              </g>
              <!-- Neat manicured park trees around plaza -->
              ${h(224,124,.72,"round")}
              ${h(336,124,.82,"round")}
              ${h(324,190,.74,"round")}
            </g>

            <!-- 4) SOUTH-EAST RESIDENTIAL QUARTER (Pickup neighborhood blocks, homes & pocket park) -->
            <g>
              <rect x="210" y="256" width="146" height="118" rx="22" fill="#F1E4C6" stroke="#D4C09A" stroke-width="1.7"/>
              <rect x="220" y="264" width="126" height="102" rx="16" fill="#F7EED8" opacity="0.72"/>
              ${q(328,286,"#5AAEE0")}
              ${q(326,336,"#E8836B")}
              ${q(244,368,"#E6B35A")}
              ${h(186,272,.74,"round")}
              ${h(342,314,.75,"round")}
            </g>

            <!-- 5) SOUTH-WEST SUBURBS (Garage cozy green yard, cottages, trees & roadside hedges) -->
            <g>
              <ellipse cx="92" cy="348" rx="74" ry="40" fill="#EBF4C3" stroke="#C5DA92" stroke-width="1.6"/>
              ${q(28,320,"#E3844E")}
              ${q(160,376,"#D97B4A")}
              ${h(34,362,.88,"round")}
              ${h(56,304,.76,"round")}
              ${h(142,314,.76,"round")}
              ${h(196,362,.82,"round")}
              ${tt(150,330,.86)}
              ${tt(182,166,.85)}
              ${tt(284,244,.84)}
            </g>

            <!-- ==================== LAYER 2: LIVING HARBOR RIVER & CARGO BARGE ==================== -->
            <!-- Warm sandy riverbank bed -->
            <path
              d="M-620,286 C-340,282 16,272 96,262 C156,254 218,228 280,210 C360,188 640,188 980,182"
              fill="none"
              stroke="#E6D2A8"
              stroke-width="40"
              stroke-linecap="round"
            />
            <!-- River bank contour edge -->
            <path
              d="M-620,286 C-340,282 16,272 96,262 C156,254 218,228 280,210 C360,188 640,188 980,182"
              fill="none"
              stroke="#5A94B8"
              stroke-width="34"
              stroke-linecap="round"
              opacity="0.7"
            />
            <!-- Rich turquoise water channel -->
            <path
              d="M-620,286 C-340,282 16,272 96,262 C156,254 218,228 280,210 C360,188 640,188 980,182"
              fill="none"
              stroke="url(#riverWater)"
              stroke-width="30"
              stroke-linecap="round"
            />
            <!-- Sunlit shallow center current shimmer -->
            <path
              d="M-620,284 C-340,280 16,270 96,260 C156,252 218,226 280,208 C360,186 640,186 980,180"
              fill="none"
              stroke="#9CE2FF"
              stroke-width="11"
              stroke-linecap="round"
              opacity="0.52"
            />
            <!-- Gently drifting animated water ripple dashes -->
            <path
              class="map-water-flow"
              d="M-600,285 C-320,281 40,268 98,261 C158,253 220,227 282,209 C350,190 620,187 960,183"
              fill="none"
              stroke="#FFFFFF"
              stroke-width="2"
              stroke-dasharray="10 18"
              stroke-linecap="round"
              opacity="0.72"
            />

            <!-- Cute Mini Cargo Barge bobbing peacefully in the western harbor -->
            <g transform="translate(114, 258) rotate(-10)">
              <g class="map-barge-bob">
                <path d="M-19,2 C-15,5.5 14,5.5 19,2" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="2" stroke-linecap="round"/>
                <path d="M-16,-3 H12 L17,1 L13,5 H-15 L-17,1 Z" fill="#52627A" stroke="${t}" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="-12" y="-6.5" width="9" height="5" rx="1" fill="#F05E1A" stroke="${t}" stroke-width="1.2"/>
                <rect x="-2" y="-6.5" width="9" height="5" rx="1" fill="#FFE44D" stroke="${t}" stroke-width="1.2"/>
                <rect x="8" y="-5.5" width="4.5" height="4" rx="1" fill="#FFFDF6" stroke="${t}" stroke-width="1.1"/>
              </g>
            </g>

            <!-- ==================== LAYER 3: COURIER ROUTES, ALIGNED BRIDGE & VAN ==================== -->
            ${s}

            <!-- Pop-Craft Timber & Stone Bridge aligned perpendicularly to river & Route Segment 1 at (211.3, 231.9) -->
            <g transform="translate(211.3, 231.9) rotate(58.7)">
              <!-- Soft down-right cast shadow onto water -->
              <rect x="-18" y="-10.5" width="36" height="22" rx="4" fill="rgba(20, 56, 82, 0.28)" transform="translate(4, -1)"/>
              <!-- Stone bank abutments anchoring into both sandy riverbanks -->
              <rect x="-22" y="-11.5" width="6.5" height="23" rx="2" fill="#E3D5BC" stroke="${t}" stroke-width="1.8"/>
              <rect x="15.5" y="-11.5" width="6.5" height="23" rx="2" fill="#E3D5BC" stroke="${t}" stroke-width="1.8"/>
              <!-- Wooden plank deck with warm sunlit plank highlight -->
              <rect x="-17" y="-9.5" width="34" height="19" rx="3" fill="#E39A50" stroke="${t}" stroke-width="2"/>
              <rect x="-15.5" y="-7.5" width="31" height="5.5" rx="1.5" fill="#F2B46E" opacity="0.55"/>
              <line x1="-10" y1="-9.5" x2="-10" y2="9.5" stroke="${t}" stroke-width="1.3" opacity="0.55"/>
              <line x1="-3.5" y1="-9.5" x2="-3.5" y2="9.5" stroke="${t}" stroke-width="1.3" opacity="0.55"/>
              <line x1="3.5" y1="-9.5" x2="3.5" y2="9.5" stroke="${t}" stroke-width="1.3" opacity="0.55"/>
              <line x1="10" y1="-9.5" x2="10" y2="9.5" stroke="${t}" stroke-width="1.3" opacity="0.55"/>
              <!-- Side timber safety guardrails -->
              <rect x="-18.5" y="-11.5" width="37" height="3.2" rx="1.5" fill="#F5C37F" stroke="${t}" stroke-width="1.5"/>
              <rect x="-18.5" y="8.3" width="37" height="3.2" rx="1.5" fill="#F5C37F" stroke="${t}" stroke-width="1.5"/>
            </g>

            <!-- Live Animated Mini Courier Delivery Van on Unlocked Highway -->
            ${d}

            <!-- ==================== LAYER 4: INTERACTIVE LANDMARKS ==================== -->
            ${a}

            <!-- Crisp Pop-Craft Compass Rose (top-right corner) -->
            <g transform="translate(328, 34)">
              <circle cx="0" cy="2.5" r="17" fill="rgba(43,27,18,0.16)"/>
              <circle cx="0" cy="0" r="17" fill="#F2E2C2" stroke="${t}" stroke-width="2.1"/>
              <circle cx="0" cy="0" r="13.5" fill="#FFFDF6" stroke="#D5BF94" stroke-width="1.2"/>
              <path d="M-9,-7 A11.5,11.5 0 0,1 6,-9.5" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="2" stroke-linecap="round"/>
              <!-- Cardinal ticks -->
              <line x1="0" y1="-13.5" x2="0" y2="-11" stroke="${t}" stroke-width="1.4" stroke-linecap="round"/>
              <line x1="0" y1="11" x2="0" y2="13.5" stroke="${t}" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
              <line x1="-13.5" y1="0" x2="-11" y2="0" stroke="${t}" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
              <line x1="11" y1="0" x2="13.5" y2="0" stroke="${t}" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
              <!-- Compass needle -->
              <polygon points="0,-10.5 3.6,0 0,2.2 -3.6,0" fill="#E6224C" stroke="${t}" stroke-width="1.3" stroke-linejoin="round"/>
              <polygon points="0,10.5 3.6,0 0,-2.2 -3.6,0" fill="#E8D8B8" stroke="${t}" stroke-width="1.3" stroke-linejoin="round"/>
              <circle cx="0" cy="0" r="2.5" fill="#FFE44D" stroke="${t}" stroke-width="1.2"/>
            </g>
          </svg>
        </div>

        <!-- Docked Selected Location Inspector Card (updated in-place without resetting SVG animations!) -->
        <div class="map-detail-card" style="--loc-accent:${b.themeAccent}">
          ${u(i)}
        </div>
      </div>
    `;const v=c.querySelector(".map-detail-card"),R=Array.from(c.querySelectorAll("[data-map-loc]")),G=e=>{i=e;const n=Z(i);for(const l of R){const F=l.dataset.mapLoc===i;l.classList.toggle("selected",F);const g=l.querySelector(".map-sel-ring");g&&(g.style.display=F?"":"none");const x=l.querySelector("[data-ped-rim]");x&&x.setAttribute("fill",F?"#E09A12":"#C9B799");const A=l.querySelector("[data-ped-top]");A&&(A.setAttribute("fill",F?"#FFE44D":A.dataset.tint||"#FFFDF6"),A.setAttribute("stroke-width",F?"2.3":"1.9"))}v&&(v.style.setProperty("--loc-accent",n.themeAccent),v.innerHTML=u(i))};for(const e of R){const n=()=>{const l=e.dataset.mapLoc;l&&l!==i&&(O.playClick(),G(l))};e.addEventListener("click",n),e.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),n())})}v?.addEventListener("click",e=>{if(e.target?.closest('[data-act="go"]'))if($.unlockOrSelectLocation(i))p();else if($.canUnlockLocation(i))O.playError(),y(m("notEnoughCoins"));else{O.playError();const l=pt(i);y(l?`${m("locLockedPrev")} ${w(l.name)}`:m("locLockedPrev"))}});const E=()=>{for(const e of R){const n=e.dataset.mapLoc;if(!n)continue;const l=Z(n);if(f.has(n))continue;const g=$.canUnlockLocation(n)&&$.data.money>=l.unlockCost;e.classList.toggle("can-unlock",g);const x=e.querySelector("[data-plate-ledge]");x&&x.setAttribute("fill",g?"#C77406":"#D5C3A3");const A=e.querySelector("[data-plate-fill]");A&&A.setAttribute("fill",g?"url(#npGradGold)":"url(#npGradLocked)");const L=e.querySelector("[data-plate-text]");L&&L.setAttribute("fill",g?ot:"#7A604E");const P=e.querySelector("[data-lock-pulse]");P&&P.classList.toggle("map-lock-pulse",g);const N=e.querySelector("[data-lock-circle]");N&&N.setAttribute("fill",g?"#FFE44D":"#EFE2C8");const M=e.querySelector("[data-lock-body]");M&&M.setAttribute("fill",g?"#FFAD14":"#D9C3A3");const D=e.querySelector("[data-price-text]");D&&D.setAttribute("fill",g?"#A35706":"#7A604E")}v&&(v.innerHTML=u(i))},C=c.querySelector(".map-canvas-card"),I=c.querySelector(".location-map-svg"),V=356,Y=394,at=180,nt=201,ct=1.16,W=()=>{if(!C||!I)return;const e=C.clientWidth,n=C.clientHeight;if(e<=0||n<=0)return;const l=Math.min(e/V,n/Y),F=Math.min(ct,l),g=e/F,x=n/F,A=at-g/2,L=nt-x/2;I.setAttribute("viewBox",`${A.toFixed(1)} ${L.toFixed(1)} ${g.toFixed(1)} ${x.toFixed(1)}`)};W();let Q=null;return typeof ResizeObserver<"u"&&C&&(Q=new ResizeObserver(W),Q.observe(C)),window.addEventListener("resize",W),{refresh:E,destroy:()=>{Q?.disconnect(),Q=null,window.removeEventListener("resize",W)}}}function Ct(c,y){const p=new Set($.data.collectionIds);let i="all";const f=X.map(s=>{const d=yt(s.id),a=d.filter(u=>p.has(u.id)).length;return{col:s,items:d,haveCount:a,complete:a===d.length}}),T=()=>(i==="all"?f:f.filter(d=>d.col.id===i)).map(({col:d,items:a,haveCount:u,complete:b})=>{const v=Math.round(u/Math.max(1,a.length)*100),R=a.map(E=>{const C=p.has(E.id),I=ut[E.rarity],V=E.rarity==="mythic",Y=V?58:48;return`
              <button
                type="button"
                class="museum-slot ${C?"owned":"locked"} ${V?"is-mythic":""}"
                style="--rar:${I.color}; --rar-glow:${I.glow}"
                data-exhibit-id="${E.id}"
                title="${C?w(E.name):w(I.name)}"
              >
                <span class="museum-slot-bar"></span>
                <div class="museum-slot-art">
                  ${xt(E,{size:Y})}
                </div>
                ${V?`
                      <div class="museum-mythic-meta">
                        <span class="museum-masterpiece-tag">${U("star","xs")} ${m("museumMasterpiece")}</span>
                        <div class="museum-slot-name">
                          ${C?w(E.name):`<span class="museum-rar-hint" style="color:${I.color}">${w(I.name)} • ???</span>`}
                        </div>
                      </div>
                    `:`<div class="museum-slot-name">${C?w(E.name):"???"}</div>`}
              </button>
            `}).join(""),G=m("museumSetReward").replace("{pct}",`<b>${st(d.setBonusPct,{signed:!0})}</b>`);return`
          <section class="museum-collection ${b?"complete":""}" style="--hall-color:${d.color}">
            <div class="museum-col-head">
              <span class="hall-ico-badge">${H(d.icon,"md")}</span>
              <div class="hall-title-stack">
                <div class="hall-top-row">
                  <b>${w(d.name)}</b>
                  <span class="hall-count-pill ${b?"is-done":""}">${u}/${a.length}</span>
                </div>
                <div class="hall-progress-row">
                  <div class="hall-progress-track">
                    <div class="hall-progress-fill" style="width:${v}%"></div>
                  </div>
                  <span class="hall-set-note ${b?"is-done":""}">
                    ${b?U("check","xs"):""}<span>${G}</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="museum-grid">${R}</div>
          </section>
        `}).join(""),B=()=>{const s=`
      <button type="button" class="hall-filter-chip ${i==="all"?"active":""}" data-hall="all">
        <span>${m("museumAll")}</span>
        <span class="hall-filter-num">${p.size}/${gt.length}</span>
      </button>
    `,d=f.map(({col:a,items:u,haveCount:b,complete:v})=>`
        <button
          type="button"
          class="hall-filter-chip ${i===a.id?"active":""} ${v?"is-done":""}"
          style="--hall-color:${a.color}"
          data-hall="${a.id}"
          title="${w(a.name)}"
        >
          ${H(a.icon,"sm")}
          <span class="hall-filter-name">${w(a.name)}</span>
          <span class="hall-filter-num">${b}/${u.length}</span>
        </button>
      `).join("");return s+d};c.innerHTML=`
    <div class="museum-shell">
      <div class="panel-header-card">
        <div class="panel-title">${H("museum","lg")} ${m("museumTitle")}</div>
      </div>

      <div class="museum-filter-bar" role="tablist">${B()}</div>

      <div class="panel-scroll museum-halls-host">${T()}</div>
    </div>
  `;const S=c.querySelector(".museum-filter-bar"),r=c.querySelector(".museum-halls-host"),o=()=>{r?.querySelectorAll("[data-exhibit-id]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.exhibitId;if(!d)return;const a=$t[d];if(!a)return;const u=X.find(b=>b.id===a.collection)||X[0];O.playClick(),y(a,u,p.has(a.id))})})};(()=>{S?.querySelectorAll("[data-hall]").forEach(s=>{s.addEventListener("click",()=>{const d=s.dataset.hall||"all";d!==i&&(O.playClick(),i=d,S.querySelectorAll("[data-hall]").forEach(a=>{a.classList.toggle("active",a.dataset.hall===i)}),s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),r&&(r.innerHTML=T(),r.scrollTop=0,o()))})})})(),o()}function Dt(c,y){const p=r=>{const o=$.data.upgrades[r.id],k=o>=r.maxLevel,s=wt(r.id,o),d=$.data.money>=s,a=Math.round(o/r.maxLevel*100);return{lv:o,isMax:k,cost:s,canAfford:d,pct:a}},i=(r,o)=>r.milestones.filter(k=>k.level>0&&k.level<r.maxLevel).map(k=>{const s=Math.round(k.level/r.maxLevel*1e3)/10;return`<span class="upgrade-bar-tick ${o>=k.level?"is-hit":""}" data-tick-lv="${k.level}" style="left:${s}%"></span>`}).join(""),f=(r,o)=>r?`${U("check","xs")}<span>${m("maxLevel")}</span>`:`${U("arrowUp","xs")}<span>${et(o)}</span>`,T=(r,o)=>!r.milestones||r.milestones.length===0?"":r.milestones.map(k=>{const s=o>=k.level;return`
          <span class="upgrade-ms-chip ${s?"is-unlocked":""}">
            ${s?U("check","xs"):`<span class="ms-lv">${m("levelShort")}${k.level}</span>`}
            <span>${w(k.label)}</span>
          </span>
        `}).join(""),B=J.map(r=>{const{lv:o,isMax:k,cost:s,canAfford:d,pct:a}=p(r);return`
      <div
        class="upgrade-card ${k?"is-maxed":d?"is-affordable":""}"
        data-upgrade-card="${r.id}"
      >
        <div class="upgrade-main">
          <div class="upgrade-head-row">
            <div class="upgrade-icon">${H(r.icon,"lg")}</div>
            <div class="upgrade-info">
              <div class="upgrade-top">
                <b>${w(r.name)}</b>
                <span class="upgrade-lv ${k?"is-max":""}" data-role="lv">${m("levelShort")} ${o}/${r.maxLevel}</span>
              </div>
              <div class="upgrade-desc">${w(r.desc)}</div>
            </div>
          </div>
          <div class="upgrade-action-row">
            <div class="upgrade-bar-wrap">
              <div class="upgrade-bar">
                <div class="upgrade-bar-fill" data-role="bar" style="width:${a}%"></div>
                ${i(r,o)}
              </div>
            </div>
            <button
              class="btn ${k?"btn-maxed":d?"btn-primary":"btn-secondary btn-disabled"} upgrade-btn"
              type="button"
              data-upgrade="${r.id}"
              ${k?"disabled":""}
            >
              ${f(k,s)}
            </button>
          </div>
        </div>
        <div class="upgrade-milestones" data-role="milestones">${T(r,o)}</div>
      </div>
    `}).join("");c.innerHTML=`
    <div class="upgrades-shell">
      <div class="panel-header-card">
        <div class="panel-title">${H("upgrade","lg")} ${m("upgradesTitle")}</div>
      </div>
      <div class="panel-scroll">
        <div class="upgrade-list">${B}</div>
      </div>
    </div>
  `;const S=()=>{for(const r of J){const o=c.querySelector(`[data-upgrade-card="${r.id}"]`);if(!o)continue;const{lv:k,isMax:s,cost:d,canAfford:a,pct:u}=p(r);o.classList.toggle("is-maxed",s),o.classList.toggle("is-affordable",!s&&a);const b=o.querySelector('[data-role="lv"]');b&&(b.textContent=`${m("levelShort")} ${k}/${r.maxLevel}`,b.classList.toggle("is-max",s));const v=o.querySelector('[data-role="bar"]');v&&(v.style.width=`${u}%`),o.querySelectorAll("[data-tick-lv]").forEach(E=>{const C=Number(E.dataset.tickLv||0);E.classList.toggle("is-hit",k>=C)});const R=o.querySelector('[data-role="milestones"]');R&&(R.innerHTML=T(r,k));const G=o.querySelector("[data-upgrade]");G&&(G.className=`btn ${s?"btn-maxed":a?"btn-primary":"btn-secondary btn-disabled"} upgrade-btn`,G.disabled=s,G.innerHTML=f(s,d))}};return c.querySelectorAll("[data-upgrade]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.upgrade,k=$.data.upgrades[o];if($.buyUpgrade(o)){const s=$.data.upgrades[o],a=J.find(u=>u.id===o)?.milestones.find(u=>u.level===s&&k<u.level);a&&(O.playRarityFanfare("rare"),y(`${w(a.label)}!`,"star")),S()}else O.playError(),y(m("notEnoughCoins"))})}),{refresh:S}}function Lt(c,y,p){return bt(c,y,p)}export{Lt as renderLocationsPanel,Ct as renderMuseumPanel,Dt as renderUpgradesPanel};
