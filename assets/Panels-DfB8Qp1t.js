import{b as x,o as O,l as $,n as Y,L as it,u as I,t as w,s as N,G as rt,a as lt,k as P,H as ot,J as tt,K as Q,M as st,U as W,N as at,f as nt,r as ct,I as dt,O as ht}from"./bootstrapGame-tMVbBh6U.js";import"./index-Avmay3b6.js";const q=[{id:"garage",x:84,y:336,districtTint:"#F9ECDA",labelAlign:"left"},{id:"pickup",x:268,y:286,districtTint:"#EBF5FB",labelAlign:"right"},{id:"customs",x:80,y:176,districtTint:"#EEF0FA",labelAlign:"left"},{id:"auction_house",x:278,y:134,districtTint:"#F9ECF2",labelAlign:"right"},{id:"secret_vault",x:168,y:64,districtTint:"#E8F6EE",labelAlign:"center"}],j=["M 84 336 C 122 340, 154 370, 175 322 S 198 284, 268 286","M 268 286 C 244 270, 225 255, 211 232 S 174 174, 80 176","M 80 176 C 106 134, 128 134, 158 148 S 198 132, 278 134","M 278 134 C 280 88, 236 64, 168 64"],t="#2B1B12",J="#2B1B12";function pt(h){if(h<=0)return"";let y=j[0];for(let p=1;p<Math.min(h,j.length);p++)y+=" "+j[p].replace(/^M\s+[\d.-]+\s+[\d.-]+\s+/,"");return y}function d(h,y,p=1,i="round"){return i==="pine"?`
      <g transform="translate(${h}, ${y}) scale(${p})">
        <ellipse cx="0" cy="4.5" rx="7" ry="2.6" fill="rgba(32, 68, 46, 0.2)"/>
        <rect x="-1.6" y="0" width="3.2" height="5" rx="1" fill="#7D5838"/>
        <polygon points="0,-13 7.5,-2 -7.5,-2" fill="#3D7D5C" stroke="#285940" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="0,-19 6,-8 -6,-8" fill="#509973" stroke="#285940" stroke-width="1.2" stroke-linejoin="round"/>
      </g>
    `:`
    <g transform="translate(${h}, ${y}) scale(${p})">
      <ellipse cx="0" cy="5.5" rx="8.5" ry="3" fill="rgba(46, 84, 38, 0.18)"/>
      <rect x="-1.8" y="0" width="3.6" height="5.5" rx="1" fill="#8C623E"/>
      <circle cx="-4" cy="-3.5" r="5.6" fill="#75B85B" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="4.2" cy="-3" r="5.2" fill="#68A84F" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="0" cy="-7" r="6.2" fill="#88CC6B" stroke="#4D8538" stroke-width="1.2"/>
      <circle cx="-1.5" cy="-8.8" r="2.1" fill="#B5E693" opacity="0.7"/>
    </g>
  `}function z(h,y,p=1){return`
    <g transform="translate(${h}, ${y}) scale(${p})">
      <ellipse cx="0" cy="3.2" rx="7.5" ry="2.4" fill="rgba(46, 84, 38, 0.16)"/>
      <circle cx="-3.6" cy="0.5" r="3.8" fill="#6BB352" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="3.8" cy="0.8" r="3.4" fill="#61A44A" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="0" cy="-1.6" r="4.4" fill="#82C964" stroke="#487D36" stroke-width="1.1"/>
      <circle cx="-1.2" cy="-2.8" r="1.4" fill="#B8EA98" opacity="0.72"/>
    </g>
  `}function U(h,y,p,i="#FFF8E8"){return`
    <g transform="translate(${h}, ${y})">
      <ellipse cx="0" cy="8.5" rx="13" ry="4" fill="rgba(72, 54, 34, 0.14)"/>
      <rect x="-10" y="-2" width="20" height="10" rx="2" fill="${i}" stroke="#9B8265" stroke-width="1.3"/>
      <polygon points="-12,-1.5 0,-10 12,-1.5" fill="${p}" stroke="#875940" stroke-width="1.3" stroke-linejoin="round"/>
      <rect x="-6.5" y="1" width="4" height="4" rx="0.8" fill="#BAE6FD" stroke="#8C7A66" stroke-width="0.9"/>
      <rect x="2" y="2" width="4.2" height="6" rx="0.8" fill="#C99663" stroke="#8C7A66" stroke-width="0.9"/>
    </g>
  `}function V(h,y,p,i=22,f=10){return`
    <g transform="translate(${h}, ${y})">
      <rect x="1.5" y="2" width="${i}" height="${f}" rx="2" fill="rgba(43, 55, 72, 0.18)"/>
      <rect x="0" y="0" width="${i}" height="${f}" rx="2" fill="${p}" stroke="#52627A" stroke-width="1.2"/>
      <line x1="${i*.28}" y1="1.5" x2="${i*.28}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
      <line x1="${i*.54}" y1="1.5" x2="${i*.54}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
      <line x1="${i*.78}" y1="1.5" x2="${i*.78}" y2="${f-1.5}" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>
    </g>
  `}function kt(h,y){const p=y?'opacity="0.74" filter="saturate(0.32)"':"";let i="";switch(h){case"garage":i=`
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
      `;break}return`<g ${p}>${i}</g>`}function ft(h,y,p){let i=x.data.currentLocation;const f=new Set(x.data.unlockedLocations),M=x.data.currentLocation;let D=0;for(;D+1<q.length&&f.has(q[D].id)&&f.has(q[D+1].id);)D++;const L=pt(D),r=Math.max(6,D*3.4),o=e=>f.has(q[e].id)&&f.has(q[e+1].id),s=j.map((e,n)=>{const l=o(n);return`
      <path d="${e}" fill="none" stroke="${l?"rgba(54, 72, 34, 0.22)":"rgba(72, 58, 36, 0.14)"}" stroke-width="${l?17:13}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0, ${l?2.6:1.8})"/>
    `}).join("")+j.map((e,n)=>o(n)?`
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
        `).join(""),c=L?`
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
      `:"",a=q.map(e=>{const n=O(e.id),l=f.has(e.id),F=M===e.id,u=i===e.id,m=!l&&x.canUnlockLocation(e.id)&&x.data.money>=n.unlockCost,C=F?"url(#npGradActive)":l?"url(#npGradUnlocked)":m?"url(#npGradGold)":"url(#npGradLocked)",B=F?"#0D8238":l?"#E6D4B4":m?"#C77406":"#D5C3A3",G=F?"#FFFDF6":l||m?J:"#7A604E",H=F?`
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
              <g data-lock-pulse class="${m?"map-lock-pulse":""}">
                <circle data-lock-circle cx="0" cy="0" r="11" fill="${m?"#FFE44D":"#EFE2C8"}" stroke="${t}" stroke-width="2" filter="url(#mapBadgeShadow)"/>
                <path d="M-6.5,-5.5 A7.8,7.8 0 0,1 3.5,-7.5" fill="none" stroke="rgba(255,253,246,0.75)" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M-3.4,-1 V-3.6 C-3.4,-6.2 3.4,-6.2 3.4,-3.6 V-1" fill="none" stroke="${t}" stroke-width="2"/>
                <rect data-lock-body x="-5.2" y="-1" width="10.4" height="7.6" rx="2" fill="${m?"#FFAD14":"#D9C3A3"}" stroke="${t}" stroke-width="1.7"/>
                <circle cx="0" cy="2.6" r="1.3" fill="${t}"/>
              </g>
            </g>
          `,S=$(n.name),A=Math.min(162,Math.max(84,S.length*7.5+24)),_=e.labelAlign==="left"?-A/2+8:e.labelAlign==="right"?-A/2-12:-A/2,K=l?"":Y(n.unlockCost),Z=Math.max(82,Math.round(K.length*6.2+20)),et=l?"":`
          <g transform="translate(${_+A/2-Z/2}, 49)" filter="url(#mapBadgeShadow)">
            <rect x="0" y="0" width="${Z}" height="18" rx="9" fill="#FFFDF6" stroke="${t}" stroke-width="1.8"/>
            <text data-price-text x="${Z/2}" y="9.1" text-anchor="middle" dominant-baseline="central" font-size="9.4" font-weight="900" fill="${m?"#A35706":"#7A604E"}">${K}</text>
          </g>
        `,X=`np-clip-${e.id}`;return`
        <g
          class="map-node ${u?"selected":""} ${m?"can-unlock":""}"
          transform="translate(${e.x}, ${e.y})"
          data-map-loc="${e.id}"
          role="button"
          tabindex="0"
          aria-label="${S}"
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
            style="display:${u?"":"none"}"
          />
          <!-- Grounded 3D Beveled District Pedestal -->
          <ellipse cx="0" cy="17.5" rx="37" ry="14" fill="rgba(43,27,18,0.2)"/>
          <ellipse
            data-ped-rim
            cx="0"
            cy="16"
            rx="36"
            ry="13.5"
            fill="${u?"#E09A12":"#C9B799"}"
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
            fill="${u?"#FFE44D":e.districtTint}"
            stroke="${t}"
            stroke-width="${u?"2.3":"1.9"}"
          />
          <ellipse cx="0" cy="13.5" rx="28" ry="9" fill="#FFFDF6" opacity="0.65"/>

          <g class="map-landmark-art" transform="translate(0, -1) scale(1.12)">
            ${kt(e.id,!l)}
          </g>
          ${H}

          <!-- Tactile Pop-Craft Name Plate with True Curved Bottom Inset & Soft Feathered Shadow -->
          <g transform="translate(${_}, 24)" filter="url(#mapBadgeShadow)">
            <clipPath id="${X}">
              <rect x="0" y="0" width="${A}" height="22" rx="11"/>
            </clipPath>
            <g clip-path="url(#${X})">
              <rect data-plate-ledge x="0" y="0" width="${A}" height="22" rx="11" fill="${B}"/>
              <rect data-plate-fill x="0" y="-5.4" width="${A}" height="24.8" rx="11" fill="${C}"/>
            </g>
            <rect x="0" y="0" width="${A}" height="22" rx="11" fill="none" stroke="${t}" stroke-width="2"/>
            <text
              data-plate-text
              x="${A/2}"
              y="10.5"
              text-anchor="middle"
              dominant-baseline="central"
              font-size="10.6"
              font-weight="900"
              fill="${G}"
            >${S}</text>
          </g>
          ${et}
        </g>
      `}).join(""),g=e=>{const n=O(e),l=f.has(e),F=M===e,m=x.canUnlockLocation(e)&&x.data.money>=n.unlockCost,C=Object.entries(n.parcelWeights).filter(([,G])=>G>0).map(([G])=>{const H=lt[G],S=$(H.name);return`<span class="map-tier-dot" style="--tier-color:${H.badgeColor}" title="${S}"><span class="tier-dot"></span><span class="map-tier-label">${S}</span></span>`}).join("");let B="";return F?B=`<button class="btn btn-secondary btn-disabled loc-btn" type="button" disabled>${P("check","sm")} ${w("locActive")}</button>`:l?B=`<button class="btn btn-primary loc-btn" type="button" data-act="go">${P("parcel","sm")} ${w("locSelect")}</button>`:B=`<button class="btn ${m?"btn-gold":"btn-secondary btn-disabled"} loc-btn" type="button" data-act="go">${P("lock","sm")} ${Y(n.unlockCost)}</button>`,`
      <div class="map-detail-top">
        <div class="map-detail-info">
          <div class="loc-name">${$(n.name)}</div>
          <div class="loc-sub">${$(n.subtitle)}</div>
          <div class="loc-stats">
            <span class="loc-stat">${I("ruble","sm")} ×${ot(n.valueMultiplier,2)}</span>
            <span class="loc-stat loc-stat-luck">${I("clover","sm")} ${tt(Math.round(n.rarityBonus*100),{signed:!0})}</span>
          </div>
        </div>
        ${B}
      </div>
      <div class="map-tiers-row">${C}</div>
    `},b=O(i);h.innerHTML=`
      <div class="location-map-shell">
        <div class="map-canvas-card">
          <div class="map-top-badge">
            ${I("map","sm")} <span>${w("locationsTitle")} (${x.data.unlockedLocations.length}/${it.length})</span>
          </div>

          <svg class="location-map-svg" viewBox="2 4 356 394" preserveAspectRatio="xMidYMid meet" aria-label="${w("locationsTitle")}">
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
              ${L?`<path id="unlockedRouteMotion" d="${L}"/>`:""}
            </defs>

            <!-- ==================== LAYER 0: SUNLIT POP-CRAFT VALLEY TERRAIN ==================== -->
            <rect x="-620" y="-80" width="1600" height="570" fill="url(#meadowTerrain)"/>

            <!-- Soft rolling meadow hill contours -->
            <path d="M-620,350 Q-40,316 140,348 T980,320 L980,490 L-620,490 Z" fill="#D4E8A3" opacity="0.72"/>
            <path d="M-620,295 Q60,268 230,296 T980,256 L980,360 L-620,380 Z" fill="#EBF6CA" opacity="0.58"/>
            <path d="M-620,120 Q80,152 240,118 T980,140 L980,210 L-620,240 Z" fill="#C7E2AC" opacity="0.55"/>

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
              ${d(56,94,.92,"pine")}
              ${d(76,104,.82,"pine")}
              ${d(100,78,.78,"pine")}
              ${d(242,58,.8,"pine")}
              ${d(292,86,.9,"pine")}
              ${d(310,102,.76,"pine")}
              ${d(26,84,.85,"pine")}
            </g>

            <!-- 2) WEST HARBOR DOCKYARD (Bounded Pop-Craft concrete quay + mini shipping containers) -->
            <g>
              <path d="M-24,154 L150,154 Q166,154 164,174 L156,228 Q154,240 138,242 L-16,256 Q-36,257 -36,238 L-36,170 Q-36,154 -24,154 Z" fill="#DCE5EE" stroke="#9AAABF" stroke-width="1.8"/>
              <path d="M-20,162 L144,162 Q154,162 153,174 L147,222 Q145,230 134,232 L-14,245 Q-26,246 -26,234 L-26,174 Q-26,162 -20,162 Z" fill="#E8EFF5" opacity="0.65"/>
              <!-- Mini stacked shipping containers -->
              ${V(12,162,"#E07A5F",24,10)}
              ${V(16,151,"#F2CC6B",20,9)}
              ${V(10,180,"#6B9FD4",26,10)}
              ${V(118,160,"#7CB59A",22,9)}
              <!-- Widescreen flanking valley scenery (trees & cozy hillside cottages beyond mobile frame) -->
              ${d(-64,178,.92,"pine")}
              ${d(-92,198,.84,"round")}
              ${d(-148,214,.95,"pine")}
              ${U(-118,326,"#E3844E")}
              ${d(-84,340,.86,"round")}
              ${d(-156,344,.9,"round")}
              ${d(-56,104,.82,"pine")}
              ${d(412,134,.88,"round")}
              ${d(446,154,.78,"pine")}
              ${U(428,286,"#5AAEE0")}
              ${d(394,314,.86,"round")}
              ${d(468,304,.92,"round")}
              ${d(512,140,.85,"round")}
              ${d(530,266,.9,"round")}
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
              ${d(224,124,.72,"round")}
              ${d(336,124,.82,"round")}
              ${d(324,190,.74,"round")}
            </g>

            <!-- 4) SOUTH-EAST RESIDENTIAL QUARTER (Pickup neighborhood blocks, homes & pocket park) -->
            <g>
              <rect x="210" y="256" width="146" height="118" rx="22" fill="#F1E4C6" stroke="#D4C09A" stroke-width="1.7"/>
              <rect x="220" y="264" width="126" height="102" rx="16" fill="#F7EED8" opacity="0.72"/>
              ${U(328,286,"#5AAEE0")}
              ${U(326,336,"#E8836B")}
              ${U(244,368,"#E6B35A")}
              ${d(186,272,.74,"round")}
              ${d(342,314,.75,"round")}
            </g>

            <!-- 5) SOUTH-WEST SUBURBS (Garage cozy green yard, cottages, trees & roadside hedges) -->
            <g>
              <ellipse cx="92" cy="348" rx="74" ry="40" fill="#EBF4C3" stroke="#C5DA92" stroke-width="1.6"/>
              ${U(28,320,"#E3844E")}
              ${U(160,376,"#D97B4A")}
              ${d(34,362,.88,"round")}
              ${d(56,304,.76,"round")}
              ${d(142,314,.76,"round")}
              ${d(196,362,.82,"round")}
              ${z(150,330,.86)}
              ${z(182,166,.85)}
              ${z(284,244,.84)}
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
            ${c}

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
          ${g(i)}
        </div>
      </div>
    `;const v=h.querySelector(".map-detail-card"),T=Array.from(h.querySelectorAll("[data-map-loc]")),R=e=>{i=e;const n=O(i);for(const l of T){const F=l.dataset.mapLoc===i;l.classList.toggle("selected",F);const u=l.querySelector(".map-sel-ring");u&&(u.style.display=F?"":"none");const m=l.querySelector("[data-ped-rim]");m&&m.setAttribute("fill",F?"#E09A12":"#C9B799");const C=l.querySelector("[data-ped-top]");C&&(C.setAttribute("fill",F?"#FFE44D":C.dataset.tint||"#FFFDF6"),C.setAttribute("stroke-width",F?"2.3":"1.9"))}v&&(v.style.setProperty("--loc-accent",n.themeAccent),v.innerHTML=g(i))};for(const e of T){const n=()=>{const l=e.dataset.mapLoc;l&&l!==i&&(N.playClick(),R(l))};e.addEventListener("click",n),e.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),n())})}return v?.addEventListener("click",e=>{if(e.target?.closest('[data-act="go"]'))if(x.unlockOrSelectLocation(i))p();else if(x.canUnlockLocation(i))N.playError(),y(w("notEnoughCoins"));else{N.playError();const l=rt(i);y(l?`${w("locLockedPrev")} ${$(l.name)}`:w("locLockedPrev"))}}),{refresh:()=>{for(const e of T){const n=e.dataset.mapLoc;if(!n)continue;const l=O(n);if(f.has(n))continue;const u=x.canUnlockLocation(n)&&x.data.money>=l.unlockCost;e.classList.toggle("can-unlock",u);const m=e.querySelector("[data-plate-ledge]");m&&m.setAttribute("fill",u?"#C77406":"#D5C3A3");const C=e.querySelector("[data-plate-fill]");C&&C.setAttribute("fill",u?"url(#npGradGold)":"url(#npGradLocked)");const B=e.querySelector("[data-plate-text]");B&&B.setAttribute("fill",u?J:"#7A604E");const G=e.querySelector("[data-lock-pulse]");G&&G.classList.toggle("map-lock-pulse",u);const H=e.querySelector("[data-lock-circle]");H&&H.setAttribute("fill",u?"#FFE44D":"#EFE2C8");const S=e.querySelector("[data-lock-body]");S&&S.setAttribute("fill",u?"#FFAD14":"#D9C3A3");const A=e.querySelector("[data-price-text]");A&&A.setAttribute("fill",u?"#A35706":"#7A604E")}v&&(v.innerHTML=g(i))}}}function ut(h,y){const p=new Set(x.data.collectionIds);let i="all";const f=Q.map(s=>{const c=st(s.id),a=c.filter(g=>p.has(g.id)).length;return{col:s,items:c,haveCount:a,complete:a===c.length}}),M=()=>(i==="all"?f:f.filter(c=>c.col.id===i)).map(({col:c,items:a,haveCount:g,complete:b})=>{const v=Math.round(g/Math.max(1,a.length)*100),T=a.map(E=>{const e=p.has(E.id),n=nt[E.rarity],l=E.rarity==="mythic",F=l?58:48;return`
              <button
                type="button"
                class="museum-slot ${e?"owned":"locked"} ${l?"is-mythic":""}"
                style="--rar:${n.color}; --rar-glow:${n.glow}"
                data-exhibit-id="${E.id}"
                title="${e?$(E.name):$(n.name)}"
              >
                <span class="museum-slot-bar"></span>
                <div class="museum-slot-art">
                  ${ct(E,{size:F})}
                </div>
                ${l?`
                      <div class="museum-mythic-meta">
                        <span class="museum-masterpiece-tag">${P("star","xs")} ${w("museumMasterpiece")}</span>
                        <div class="museum-slot-name">
                          ${e?$(E.name):`<span class="museum-rar-hint" style="color:${n.color}">${$(n.name)} • ???</span>`}
                        </div>
                      </div>
                    `:`<div class="museum-slot-name">${e?$(E.name):"???"}</div>`}
              </button>
            `}).join(""),R=w("museumSetReward").replace("{pct}",`<b>${tt(c.setBonusPct,{signed:!0})}</b>`);return`
          <section class="museum-collection ${b?"complete":""}" style="--hall-color:${c.color}">
            <div class="museum-col-head">
              <span class="hall-ico-badge">${I(c.icon,"md")}</span>
              <div class="hall-title-stack">
                <div class="hall-top-row">
                  <b>${$(c.name)}</b>
                  <span class="hall-count-pill ${b?"is-done":""}">${g}/${a.length}</span>
                </div>
                <div class="hall-progress-row">
                  <div class="hall-progress-track">
                    <div class="hall-progress-fill" style="width:${v}%"></div>
                  </div>
                  <span class="hall-set-note ${b?"is-done":""}">
                    ${b?P("check","xs"):""}<span>${R}</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="museum-grid">${T}</div>
          </section>
        `}).join(""),D=()=>{const s=`
      <button type="button" class="hall-filter-chip ${i==="all"?"active":""}" data-hall="all">
        <span>${w("museumAll")}</span>
        <span class="hall-filter-num">${p.size}/${at.length}</span>
      </button>
    `,c=f.map(({col:a,items:g,haveCount:b,complete:v})=>`
        <button
          type="button"
          class="hall-filter-chip ${i===a.id?"active":""} ${v?"is-done":""}"
          style="--hall-color:${a.color}"
          data-hall="${a.id}"
          title="${$(a.name)}"
        >
          ${I(a.icon,"sm")}
          <span class="hall-filter-name">${$(a.name)}</span>
          <span class="hall-filter-num">${b}/${g.length}</span>
        </button>
      `).join("");return s+c};h.innerHTML=`
    <div class="museum-shell">
      <div class="panel-header-card">
        <div class="panel-title">${I("museum","lg")} ${w("museumTitle")}</div>
      </div>

      <div class="museum-filter-bar" role="tablist">${D()}</div>

      <div class="panel-scroll museum-halls-host">${M()}</div>
    </div>
  `;const L=h.querySelector(".museum-filter-bar"),r=h.querySelector(".museum-halls-host"),o=()=>{r?.querySelectorAll("[data-exhibit-id]").forEach(s=>{s.addEventListener("click",()=>{const c=s.dataset.exhibitId;if(!c)return;const a=dt[c];if(!a)return;const g=Q.find(b=>b.id===a.collection)||Q[0];N.playClick(),y(a,g,p.has(a.id))})})};(()=>{L?.querySelectorAll("[data-hall]").forEach(s=>{s.addEventListener("click",()=>{const c=s.dataset.hall||"all";c!==i&&(N.playClick(),i=c,L.querySelectorAll("[data-hall]").forEach(a=>{a.classList.toggle("active",a.dataset.hall===i)}),s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),r&&(r.innerHTML=M(),r.scrollTop=0,o()))})})})(),o()}function xt(h,y){const p=r=>{const o=x.data.upgrades[r.id],k=o>=r.maxLevel,s=ht(r.id,o),c=x.data.money>=s,a=Math.round(o/r.maxLevel*100);return{lv:o,isMax:k,cost:s,canAfford:c,pct:a}},i=(r,o)=>r.milestones.filter(k=>k.level>0&&k.level<r.maxLevel).map(k=>{const s=Math.round(k.level/r.maxLevel*1e3)/10;return`<span class="upgrade-bar-tick ${o>=k.level?"is-hit":""}" data-tick-lv="${k.level}" style="left:${s}%"></span>`}).join(""),f=(r,o)=>r?`${P("check","xs")}<span>${w("maxLevel")}</span>`:`${P("arrowUp","xs")}<span>${Y(o)}</span>`,M=(r,o)=>!r.milestones||r.milestones.length===0?"":r.milestones.map(k=>{const s=o>=k.level;return`
          <span class="upgrade-ms-chip ${s?"is-unlocked":""}">
            ${s?P("check","xs"):`<span class="ms-lv">${w("levelShort")}${k.level}</span>`}
            <span>${$(k.label)}</span>
          </span>
        `}).join(""),D=W.map(r=>{const{lv:o,isMax:k,cost:s,canAfford:c,pct:a}=p(r);return`
      <div
        class="upgrade-card ${k?"is-maxed":c?"is-affordable":""}"
        data-upgrade-card="${r.id}"
      >
        <div class="upgrade-main">
          <div class="upgrade-head-row">
            <div class="upgrade-icon">${I(r.icon,"lg")}</div>
            <div class="upgrade-info">
              <div class="upgrade-top">
                <b>${$(r.name)}</b>
                <span class="upgrade-lv ${k?"is-max":""}" data-role="lv">${w("levelShort")} ${o}/${r.maxLevel}</span>
              </div>
              <div class="upgrade-desc">${$(r.desc)}</div>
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
              class="btn ${k?"btn-maxed":c?"btn-primary":"btn-secondary btn-disabled"} upgrade-btn"
              type="button"
              data-upgrade="${r.id}"
              ${k?"disabled":""}
            >
              ${f(k,s)}
            </button>
          </div>
        </div>
        <div class="upgrade-milestones" data-role="milestones">${M(r,o)}</div>
      </div>
    `}).join("");h.innerHTML=`
    <div class="upgrades-shell">
      <div class="panel-header-card">
        <div class="panel-title">${I("upgrade","lg")} ${w("upgradesTitle")}</div>
      </div>
      <div class="panel-scroll">
        <div class="upgrade-list">${D}</div>
      </div>
    </div>
  `;const L=()=>{for(const r of W){const o=h.querySelector(`[data-upgrade-card="${r.id}"]`);if(!o)continue;const{lv:k,isMax:s,cost:c,canAfford:a,pct:g}=p(r);o.classList.toggle("is-maxed",s),o.classList.toggle("is-affordable",!s&&a);const b=o.querySelector('[data-role="lv"]');b&&(b.textContent=`${w("levelShort")} ${k}/${r.maxLevel}`,b.classList.toggle("is-max",s));const v=o.querySelector('[data-role="bar"]');v&&(v.style.width=`${g}%`),o.querySelectorAll("[data-tick-lv]").forEach(E=>{const e=Number(E.dataset.tickLv||0);E.classList.toggle("is-hit",k>=e)});const T=o.querySelector('[data-role="milestones"]');T&&(T.innerHTML=M(r,k));const R=o.querySelector("[data-upgrade]");R&&(R.className=`btn ${s?"btn-maxed":a?"btn-primary":"btn-secondary btn-disabled"} upgrade-btn`,R.disabled=s,R.innerHTML=f(s,c))}};return h.querySelectorAll("[data-upgrade]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.upgrade,k=x.data.upgrades[o];if(x.buyUpgrade(o)){const s=x.data.upgrades[o],a=W.find(g=>g.id===o)?.milestones.find(g=>g.level===s&&k<g.level);a&&(N.playRarityFanfare("rare"),y(`${$(a.label)}!`,"star")),L()}else N.playError(),y(w("notEnoughCoins"))})}),{refresh:L}}function $t(h,y,p){return ft(h,y,p)}export{$t as renderLocationsPanel,ut as renderMuseumPanel,xt as renderUpgradesPanel};
