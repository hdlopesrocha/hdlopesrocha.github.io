<template>
  <div class="visual" :class="`v-${visual}`" aria-hidden="true">
    <!-- wireframe : vulkan engine -->
    <svg v-if="visual === 'wireframe'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1">
        <path class="pv-tri" d="M20 120 L90 40 L160 120 Z" />
        <path class="pv-tri" d="M90 40 L160 120 L230 40 Z" opacity="0.7" />
        <path class="pv-tri" d="M160 120 L230 40 L300 120 Z" opacity="0.45" />
        <path d="M20 120 H300" stroke="rgba(148,178,255,0.4)" />
        <circle class="pv-node" cx="90" cy="40" r="3" fill="var(--accent)" stroke="none" />
        <circle class="pv-node" cx="230" cy="40" r="3" fill="var(--accent-2)" stroke="none" />
        <path d="M90 40 L90 14 M230 40 L230 14" stroke="rgba(148,178,255,0.4)" stroke-dasharray="3 3" />
      </g>
      <g font-family="monospace" font-size="8" fill="rgba(147,161,184,0.9)">
        <text x="84" y="12">vk::pipeline</text>
        <text x="224" y="12">compute</text>
      </g>
    </svg>

    <!-- octree : vulkan-engine adaptive SDF octree -->
    <svg v-else-if="visual === 'octree'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      <!-- adaptive quadtree slice: corner SDF signs decide Empty / Solid / Surface;
           only surface cells refine; the amber chain is the QEF surface-nets dual -->
      <path class="oct-solid" d="M14.0 116.0 L26.2 115.9 L28.5 115.4 L30.1 114.4 L31.0 113.3 L31.8 111.7 L33.0 105.3 L34.4 100.8 L35.9 97.3 L37.8 93.9 L40.5 90.0 L43.6 86.6 L47.1 83.7 L51.0 81.1 L51.5 83.3 L52.4 85.3 L53.6 87.1 L55.2 88.7 L57.1 89.9 L59.2 90.7 L61.4 91.0 L63.6 90.9 L66.0 90.2 L68.1 89.1 L70.0 87.5 L71.5 85.5 L72.2 84.0 L72.4 76.1 L79.5 77.2 L83.5 78.5 L88.8 80.7 L91.6 81.1 L94.4 80.0 L99.2 76.1 L103.0 73.9 L107.4 72.5 L112.0 72.0 L117.2 72.6 L122.2 74.5 L126.6 77.6 L130.1 81.5 L132.6 86.3 L133.9 91.7 L134.0 116.0 L142.0 116.0 L142.0 140.0 L14.0 140.0 Z" />
      <path class="oct-solid-cells" d="M46.0 92.0 h16.0 v16.0 h-16.0 Z M62.0 92.0 h16.0 v16.0 h-16.0 Z M14.0 124.0 h16.0 v16.0 h-16.0 Z M30.0 124.0 h16.0 v16.0 h-16.0 Z M46.0 108.0 h32.0 v32.0 h-32.0 Z M78.0 92.0 h16.0 v16.0 h-16.0 Z M94.0 92.0 h16.0 v16.0 h-16.0 Z M110.0 92.0 h16.0 v16.0 h-16.0 Z M78.0 108.0 h32.0 v32.0 h-32.0 Z M110.0 108.0 h16.0 v16.0 h-16.0 Z M110.0 124.0 h16.0 v16.0 h-16.0 Z M126.0 124.0 h16.0 v16.0 h-16.0 Z" />
      <path class="oct-grid" d="M14.0 12.0 L14.0 76.0 M14.0 12.0 L78.0 12.0 M14.0 76.0 L14.0 92.0 M14.0 76.0 L30.0 76.0 M14.0 76.0 L78.0 76.0 M14.0 92.0 L14.0 108.0 M14.0 92.0 L30.0 92.0 M14.0 108.0 L14.0 124.0 M14.0 108.0 L30.0 108.0 M14.0 124.0 L14.0 140.0 M14.0 124.0 L30.0 124.0 M14.0 140.0 L30.0 140.0 M30.0 76.0 L30.0 92.0 M30.0 76.0 L46.0 76.0 M30.0 92.0 L30.0 108.0 M30.0 92.0 L46.0 92.0 M30.0 108.0 L30.0 124.0 M30.0 108.0 L46.0 108.0 M30.0 124.0 L30.0 140.0 M30.0 124.0 L46.0 124.0 M30.0 140.0 L46.0 140.0 M46.0 76.0 L46.0 92.0 M46.0 76.0 L62.0 76.0 M46.0 92.0 L46.0 108.0 M46.0 92.0 L62.0 92.0 M46.0 108.0 L46.0 124.0 M46.0 108.0 L46.0 140.0 M46.0 108.0 L62.0 108.0 M46.0 108.0 L78.0 108.0 M46.0 124.0 L46.0 140.0 M46.0 140.0 L78.0 140.0 M62.0 76.0 L62.0 92.0 M62.0 76.0 L78.0 76.0 M62.0 92.0 L62.0 108.0 M62.0 92.0 L78.0 92.0 M62.0 108.0 L78.0 108.0 M78.0 12.0 L78.0 44.0 M78.0 12.0 L78.0 76.0 M78.0 12.0 L110.0 12.0 M78.0 44.0 L78.0 60.0 M78.0 44.0 L94.0 44.0 M78.0 44.0 L110.0 44.0 M78.0 60.0 L78.0 76.0 M78.0 60.0 L94.0 60.0 M78.0 76.0 L78.0 92.0 M78.0 76.0 L94.0 76.0 M78.0 92.0 L78.0 108.0 M78.0 92.0 L94.0 92.0 M78.0 108.0 L78.0 140.0 M78.0 108.0 L94.0 108.0 M78.0 108.0 L110.0 108.0 M78.0 140.0 L110.0 140.0 M94.0 44.0 L94.0 60.0 M94.0 44.0 L110.0 44.0 M94.0 60.0 L94.0 76.0 M94.0 60.0 L110.0 60.0 M94.0 76.0 L94.0 92.0 M94.0 76.0 L110.0 76.0 M94.0 92.0 L94.0 108.0 M94.0 92.0 L110.0 92.0 M94.0 108.0 L110.0 108.0 M110.0 12.0 L110.0 44.0 M110.0 12.0 L142.0 12.0 M110.0 44.0 L110.0 60.0 M110.0 44.0 L126.0 44.0 M110.0 44.0 L142.0 44.0 M110.0 60.0 L110.0 76.0 M110.0 60.0 L126.0 60.0 M110.0 76.0 L110.0 92.0 M110.0 76.0 L126.0 76.0 M110.0 92.0 L110.0 108.0 M110.0 92.0 L126.0 92.0 M110.0 108.0 L110.0 124.0 M110.0 108.0 L110.0 140.0 M110.0 108.0 L126.0 108.0 M110.0 124.0 L110.0 140.0 M110.0 124.0 L126.0 124.0 M110.0 140.0 L126.0 140.0 M126.0 44.0 L126.0 60.0 M126.0 44.0 L142.0 44.0 M126.0 60.0 L126.0 76.0 M126.0 60.0 L142.0 60.0 M126.0 76.0 L126.0 92.0 M126.0 76.0 L142.0 76.0 M126.0 92.0 L126.0 108.0 M126.0 92.0 L142.0 92.0 M126.0 108.0 L126.0 124.0 M126.0 108.0 L142.0 108.0 M126.0 124.0 L126.0 140.0 M126.0 124.0 L142.0 124.0 M126.0 140.0 L142.0 140.0 M142.0 12.0 L142.0 44.0 M142.0 44.0 L142.0 60.0 M142.0 60.0 L142.0 76.0 M142.0 76.0 L142.0 92.0 M142.0 92.0 L142.0 108.0 M142.0 108.0 L142.0 124.0 M142.0 124.0 L142.0 140.0" />
      <rect class="oct-frame" x="14" y="12" width="128" height="128" />
      <path class="oct-sdf-halo" d="M14.0 116.0 L26.2 115.9 L28.5 115.4 L30.1 114.4 L31.0 113.3 L31.8 111.7 L33.0 105.3 L34.4 100.8 L35.9 97.3 L37.8 93.9 L40.5 90.0 L43.6 86.6 L47.1 83.7 L51.0 81.1 L51.5 83.3 L52.4 85.3 L53.6 87.1 L55.2 88.7 L57.1 89.9 L59.2 90.7 L61.4 91.0 L63.6 90.9 L66.0 90.2 L68.1 89.1 L70.0 87.5 L71.5 85.5 L72.2 84.0 L72.4 76.1 L79.5 77.2 L83.5 78.5 L88.8 80.7 L91.6 81.1 L94.4 80.0 L99.2 76.1 L103.0 73.9 L107.4 72.5 L112.0 72.0 L117.2 72.6 L122.2 74.5 L126.6 77.6 L130.1 81.5 L132.6 86.3 L133.9 91.7 L134.0 116.0 L142.0 116.0" />
      <path class="oct-sdf" d="M14.0 116.0 L26.2 115.9 L28.5 115.4 L30.1 114.4 L31.0 113.3 L31.8 111.7 L33.0 105.3 L34.4 100.8 L35.9 97.3 L37.8 93.9 L40.5 90.0 L43.6 86.6 L47.1 83.7 L51.0 81.1 L51.5 83.3 L52.4 85.3 L53.6 87.1 L55.2 88.7 L57.1 89.9 L59.2 90.7 L61.4 91.0 L63.6 90.9 L66.0 90.2 L68.1 89.1 L70.0 87.5 L71.5 85.5 L72.2 84.0 L72.4 76.1 L79.5 77.2 L83.5 78.5 L88.8 80.7 L91.6 81.1 L94.4 80.0 L99.2 76.1 L103.0 73.9 L107.4 72.5 L112.0 72.0 L117.2 72.6 L122.2 74.5 L126.6 77.6 L130.1 81.5 L132.6 86.3 L133.9 91.7 L134.0 116.0 L142.0 116.0" />
      <path class="oct-dual-halo" d="M22.0 113.8 L31.2 109.8 M31.2 109.8 L35.9 100.0 M35.9 100.0 L42.7 88.5 M42.7 88.5 L54.0 87.5 M54.0 87.5 L70.0 83.7 M70.0 83.7 L86.0 79.2 M86.0 79.2 L97.5 78.5 M97.5 78.5 L105.5 74.0 M105.5 74.0 L116.6 74.0 M116.6 74.0 L124.6 76.7 M124.6 76.7 L129.9 84.7 M129.9 84.7 L131.8 100.0 M131.8 100.0 L135.8 111.9" />
      <path class="oct-dual" d="M22.0 113.8 L31.2 109.8 M31.2 109.8 L35.9 100.0 M35.9 100.0 L42.7 88.5 M42.7 88.5 L54.0 87.5 M54.0 87.5 L70.0 83.7 M70.0 83.7 L86.0 79.2 M86.0 79.2 L97.5 78.5 M97.5 78.5 L105.5 74.0 M105.5 74.0 L116.6 74.0 M116.6 74.0 L124.6 76.7 M124.6 76.7 L129.9 84.7 M129.9 84.7 L131.8 100.0 M131.8 100.0 L135.8 111.9" />
      <g><circle class="oct-dual-dot" cx="105.49" cy="74.05" r="1.5"/> <circle class="oct-dual-dot" cx="116.63" cy="74.05" r="1.5"/> <circle class="oct-dual-dot" cx="42.67" cy="88.49" r="1.5"/> <circle class="oct-dual-dot" cx="35.89" cy="100.00" r="1.5"/> <circle class="oct-dual-dot" cx="54.00" cy="87.49" r="1.5"/> <circle class="oct-dual-dot" cx="70.00" cy="83.68" r="1.5"/> <circle class="oct-dual-dot" cx="22.00" cy="113.83" r="1.5"/> <circle class="oct-dual-dot" cx="31.21" cy="109.83" r="1.5"/> <circle class="oct-dual-dot" cx="86.00" cy="79.21" r="1.5"/> <circle class="oct-dual-dot" cx="97.49" cy="78.53" r="1.5"/> <circle class="oct-dual-dot" cx="124.63" cy="76.74" r="1.5"/> <circle class="oct-dual-dot" cx="129.95" cy="84.74" r="1.5"/> <circle class="oct-dual-dot" cx="131.77" cy="100.00" r="1.5"/> <circle class="oct-dual-dot" cx="135.82" cy="111.86" r="1.5"/></g>
      <rect x="126.00" y="76.00" width="16.00" height="16.00" class="oct-hi"/>
      <g><circle cx="126.00" cy="76.00" r="1.5" class="oct-pos"/> <circle cx="142.00" cy="76.00" r="1.5" class="oct-pos"/> <circle cx="126.00" cy="92.00" r="1.5" class="oct-neg"/> <circle cx="142.00" cy="92.00" r="1.5" class="oct-pos"/></g>

      <g class="oct-label">
        <text x="46" y="47" text-anchor="middle" class="oct-empty">empty</text>
        <text x="94" y="128" text-anchor="middle" class="oct-solid-text">solid</text>
      </g>
      <text x="150" y="80" class="oct-label oct-surface">surface</text>
      <path d="M148 77 L143 84" stroke="var(--accent-bright)" stroke-opacity="0.6" stroke-width="0.7" fill="none" />

      <!-- one surface node: eight corner samples, the zero-set hexagon and the QEF vertex -->
      <text x="216" y="12" class="oct-label">one surface node</text>
      <path class="oct-cube-hidden" d="M214.00 94.00 L236.04 77.76 M236.04 19.76 L236.04 77.76 M236.04 77.76 L294.04 77.76" />
      <path class="oct-cube" d="M214.00 36.00 L272.00 36.00 M214.00 36.00 L214.00 94.00 M214.00 36.00 L236.04 19.76 M272.00 36.00 L272.00 94.00 M272.00 36.00 L294.04 19.76 M214.00 94.00 L272.00 94.00 M272.00 94.00 L294.04 77.76 M236.04 19.76 L294.04 19.76 M294.04 19.76 L294.04 77.76" />
      <polygon class="oct-plane" points="236.04,42.96 259.24,19.76 280.82,29.50 272.00,59.20 237.20,94.00 222.82,87.50" />
      <circle class="oct-cross" cx="236.04" cy="42.96" r="1.4"/><circle class="oct-cross" cx="259.24" cy="19.76" r="1.4"/><circle class="oct-cross" cx="280.82" cy="29.50" r="1.4"/><circle class="oct-cross" cx="272.00" cy="59.20" r="1.4"/><circle class="oct-cross" cx="237.20" cy="94.00" r="1.4"/><circle class="oct-cross" cx="222.82" cy="87.50" r="1.4"/>
      <circle class="oct-neg" cx="214.00" cy="36.00" r="2.2"/><circle class="oct-neg" cx="272.00" cy="36.00" r="2.2"/><circle class="oct-neg" cx="214.00" cy="94.00" r="2.2"/><circle class="oct-pos" cx="272.00" cy="94.00" r="2.2"/><circle class="oct-neg" cx="236.04" cy="19.76" r="2.2"/><circle class="oct-pos" cx="294.04" cy="19.76" r="2.2"/><circle class="oct-pos" cx="236.04" cy="77.76" r="2.2"/><circle class="oct-pos" cx="294.04" cy="77.76" r="2.2"/>
      <circle class="oct-qef-ring" cx="251.35" cy="55.49" r="4.6" />
      <circle class="oct-qef" cx="251.35" cy="55.49" r="2.4" />
      <path class="oct-normal" d="M251.35 55.49 L259.33 59.65"/><polygon class="oct-normal-tip" points="262.88,61.50 258.41,61.42 260.26,57.88"/>
      <text x="244.35" y="52.49" text-anchor="end" class="oct-tiny oct-qef-text">qef</text>
      <text x="264.88" y="59.50" class="oct-tiny oct-qef-text">n</text>

      <g class="oct-label oct-small">
        <circle class="oct-neg" cx="216" cy="103.5" r="2" />
        <text x="221" y="106">d&lt;0</text>
        <circle class="oct-pos" cx="243" cy="103.5" r="2" />
        <text x="248" y="106">d≥0</text>
        <text x="214" y="119">8 corner samples</text>
        <text x="214" y="131" class="oct-qef-text">qef vertex · normal</text>
      </g>

      <text x="160" y="147" text-anchor="middle" class="oct-caption">
        <tspan class="oct-corner-text">f(C_i)</tspan> → <tspan class="oct-empty">empty</tspan> / <tspan class="oct-solid-text">solid</tspan> / <tspan class="oct-surface">surface</tspan> · <tspan class="oct-qef-text">qef dual mesh</tspan>
      </text>
    </svg>

    <!-- sdf-compress : hierarchical SDF compression pipeline -->
    <svg v-else-if="visual === 'sdf-compress'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      <!-- stage 1: adaptive SDF contour -->
      <text x="48" y="17" text-anchor="middle" class="sc-tiny">rabbit.obj → SDF</text>
      <rect x="12" y="28" width="72" height="76" rx="5" class="sc-frame" />
      <path class="sc-grid" d="M30 28 V104 M48 28 V104 M66 28 V104 M12 47 H84 M12 66 H84 M12 85 H84" />
      <path class="sc-contour-halo" d="M20 82 C18 70 26 60 38 60 C44 50 60 50 66 60 C78 62 82 76 74 86 C72 96 58 100 48 94 C38 100 24 94 20 82 Z" />
      <path class="sc-contour" d="M20 82 C18 70 26 60 38 60 C44 50 60 50 66 60 C78 62 82 76 74 86 C72 96 58 100 48 94 C38 100 24 94 20 82 Z" />
      <rect x="46" y="64" width="20" height="20" rx="1.5" class="sc-hi" />
      <g>
        <circle class="sc-neg" cx="48" cy="74" r="1.7" />
        <circle class="sc-neg" cx="62" cy="78" r="1.7" />
        <circle class="sc-neg" cx="42" cy="84" r="1.7" />
        <circle class="sc-neg" cx="56" cy="88" r="1.7" />
        <circle class="sc-pos" cx="18" cy="34" r="1.7" />
        <circle class="sc-pos" cx="78" cy="34" r="1.7" />
        <circle class="sc-pos" cx="78" cy="98" r="1.7" />
        <circle class="sc-pos" cx="18" cy="98" r="1.7" />
      </g>
      <circle class="pv-node sc-node" cx="59" cy="73" r="2.6" />

      <!-- arrow 1 -->
      <g class="pv-flow" fill="none" stroke="var(--accent)" stroke-opacity="0.65" stroke-width="1.1">
        <path d="M90 68 H110" />
        <path d="M105 63 L111 68 L105 73" />
      </g>
      <text x="100" y="55" text-anchor="middle" class="sc-tiny">compress</text>

      <!-- stage 2: learned symbols payload -->
      <text x="153" y="17" text-anchor="middle" class="sc-tiny">.sdfc · 473.4 KB</text>
      <rect x="116" y="28" width="74" height="76" rx="6" class="sc-card" />
      <g class="sc-symbols">
        <rect class="pv-tile sc-sym" x="125" y="40" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="145" y="40" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="165" y="40" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="125" y="60" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="145" y="60" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="165" y="60" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="125" y="80" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="145" y="80" width="16" height="16" rx="3" />
        <rect class="pv-tile sc-sym" x="165" y="80" width="16" height="16" rx="3" />
      </g>

      <!-- arrow 2 -->
      <g class="pv-flow" fill="none" stroke="var(--accent-3)" stroke-opacity="0.65" stroke-width="1.1">
        <path d="M194 68 H214" />
        <path d="M209 63 L215 68 L209 73" />
      </g>

      <!-- stage 3: progressive LOD bars -->
      <text x="264" y="17" text-anchor="middle" class="sc-tiny">per-region LOD</text>
      <rect x="220" y="28" width="88" height="76" rx="6" class="sc-card" />
      <g class="sc-lods">
        <text x="228" y="44" class="sc-lod-label">L0</text>
        <rect class="sc-bar-track" x="242" y="39" width="58" height="5" rx="2.5" />
        <rect class="sc-bar-fill" x="242" y="39" width="10" height="5" rx="2.5" />
        <text x="228" y="55" class="sc-lod-label">L1</text>
        <rect class="sc-bar-track" x="242" y="50" width="58" height="5" rx="2.5" />
        <rect class="sc-bar-fill" x="242" y="50" width="21" height="5" rx="2.5" />
        <text x="228" y="66" class="sc-lod-label">L2</text>
        <rect class="sc-bar-track" x="242" y="61" width="58" height="5" rx="2.5" />
        <rect class="sc-bar-fill" x="242" y="61" width="34" height="5" rx="2.5" />
        <text x="228" y="77" class="sc-lod-label">L3</text>
        <rect class="sc-bar-track" x="242" y="72" width="58" height="5" rx="2.5" />
        <rect class="sc-bar-fill" x="242" y="72" width="47" height="5" rx="2.5" />
        <text x="228" y="88" class="sc-lod-label">L4</text>
        <rect class="sc-bar-track" x="242" y="83" width="58" height="5" rx="2.5" />
        <rect class="sc-bar-fill sc-bar-final" x="242" y="83" width="58" height="5" rx="2.5" />
      </g>

      <text x="48" y="120" text-anchor="middle" class="sc-label">analytical + octree</text>
      <text x="153" y="120" text-anchor="middle" class="sc-label">rabbit-skeleton root</text>
      <text x="264" y="120" text-anchor="middle" class="sc-label">LOD 0 → 5 · 17.30×</text>
      <text x="160" y="142" text-anchor="middle" class="sc-caption">mesh → executable hierarchical SDF → GPU ray march · 25 codecs + 20 measured prototypes</text>
    </svg>

    <!-- timeline : project reports timeline -->
    <svg v-else-if="visual === 'timeline'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <!-- toolbar: search, category chips and language switch -->
      <rect class="tl-bar" x="12" y="14" width="296" height="17" rx="6" />
      <rect class="tl-search" x="18" y="17" width="96" height="11" rx="5.5" />
      <circle cx="25" cy="22.5" r="2.4" fill="none" stroke="var(--accent)" stroke-width="1" />
      <path d="M26.8 24.3l2.1 2.1" stroke="var(--accent)" stroke-width="1" stroke-linecap="round" />
      <text class="tl-ui-text" x="32.5" y="24.9">search reports…</text>
      <rect class="tl-chip" x="120" y="17" width="22" height="11" rx="5.5" />
      <text class="tl-ui-text tl-chip-text" x="131" y="24.9" text-anchor="middle">all</text>
      <rect class="tl-chip tl-chip-active" x="146" y="17" width="32" height="11" rx="5.5" />
      <text class="tl-ui-text tl-chip-text tl-chip-active-text" x="162" y="24.9" text-anchor="middle">audit</text>
      <rect class="tl-chip" x="182" y="17" width="38" height="11" rx="5.5" />
      <text class="tl-ui-text tl-chip-text" x="201" y="24.9" text-anchor="middle">handbook</text>
      <rect class="tl-chip tl-chip-active" x="270" y="17" width="16" height="11" rx="4" />
      <text class="tl-ui-text tl-chip-text tl-chip-active-text" x="278" y="24.9" text-anchor="middle">EN</text>
      <rect class="tl-chip" x="288" y="17" width="16" height="11" rx="4" />
      <text class="tl-ui-text tl-chip-text" x="296" y="24.9" text-anchor="middle">PT</text>

      <!-- date rail -->
      <path class="tl-rail" d="M38 47.5 V114" />
      <text class="tl-date" x="10" y="50">27 Dec</text>
      <text class="tl-date" x="10" y="82">16 Dec</text>
      <text class="tl-date" x="10" y="114">07 Jul</text>
      <circle class="pv-node" cx="38" cy="47.5" r="2.8" fill="var(--accent)" stroke="none" />
      <circle class="pv-node" cx="38" cy="79.5" r="2.8" fill="var(--accent-3)" stroke="none" />
      <circle class="pv-node" cx="38" cy="111.5" r="2.8" fill="var(--accent-4)" stroke="none" />

      <!-- report cards -->
      <g>
        <rect class="tl-card" x="48" y="35" width="150" height="25" rx="5" />
        <rect x="54" y="40" width="28" height="4.6" rx="2.3" fill="var(--accent)" fill-opacity="0.8" />
        <rect x="86" y="40" width="28" height="4.6" rx="2.3" fill="var(--accent-3)" fill-opacity="0.55" />
        <rect class="tl-line-strong" x="54" y="48" width="94" height="3" rx="1.5" />
        <rect class="tl-line" x="54" y="53" width="64" height="2.8" rx="1.4" />
        <rect class="tl-pdf" x="176" y="42.5" width="16" height="10" rx="2" />
        <text class="tl-pdf-text" x="184" y="49.6" text-anchor="middle">PDF</text>

        <rect class="tl-card" x="48" y="67" width="150" height="25" rx="5" />
        <rect x="54" y="72" width="36" height="4.6" rx="2.3" fill="var(--accent-3)" fill-opacity="0.8" />
        <rect x="94" y="72" width="24" height="4.6" rx="2.3" fill="var(--accent-4)" fill-opacity="0.55" />
        <rect class="tl-line-strong" x="54" y="80" width="102" height="3" rx="1.5" />
        <rect class="tl-line" x="54" y="85" width="72" height="2.8" rx="1.4" />
        <rect class="tl-pdf" x="176" y="74.5" width="16" height="10" rx="2" />
        <text class="tl-pdf-text" x="184" y="81.6" text-anchor="middle">PDF</text>

        <rect class="tl-card" x="48" y="99" width="150" height="25" rx="5" />
        <rect x="54" y="104" width="32" height="4.6" rx="2.3" fill="var(--accent-4)" fill-opacity="0.8" />
        <rect x="90" y="104" width="28" height="4.6" rx="2.3" fill="var(--accent-2)" fill-opacity="0.55" />
        <rect class="tl-line-strong" x="54" y="112" width="88" height="3" rx="1.5" />
        <rect class="tl-line" x="54" y="117" width="58" height="2.8" rx="1.4" />
        <rect class="tl-pdf" x="176" y="106.5" width="16" height="10" rx="2" />
        <text class="tl-pdf-text" x="184" y="113.6" text-anchor="middle">PDF</text>
      </g>

      <!-- stacked PDF report preview -->
      <rect class="tl-page tl-page-back" x="218" y="40" width="82" height="84" rx="5" transform="rotate(3 259 82)" />
      <rect class="tl-page tl-page-mid" x="212" y="36" width="84" height="86" rx="5" transform="rotate(-1.5 254 79)" />
      <g transform="rotate(-1.5 254 79)">
        <rect class="tl-page" x="212" y="36" width="84" height="86" rx="5" />
        <path class="tl-fold" d="M278 36h18v18Z" />
        <text class="tl-pdf-big" x="220" y="50">PDF</text>
        <rect class="tl-badge" x="246" y="41" width="24" height="9" rx="4.5" />
        <text class="tl-badge-text" x="258" y="47.6" text-anchor="middle">AUDIT</text>
        <rect class="tl-line-strong" x="220" y="59" width="64" height="4.2" rx="2.1" />
        <rect class="tl-line" x="220" y="67" width="58" height="3.2" rx="1.6" />
        <rect class="tl-line" x="220" y="73" width="62" height="3.2" rx="1.6" />
        <rect class="tl-line" x="220" y="79" width="48" height="3.2" rx="1.6" />
        <rect class="tl-line" x="220" y="88" width="66" height="3" rx="1.5" />
        <rect class="tl-line" x="220" y="94" width="60" height="3" rx="1.5" />
        <rect class="tl-line" x="220" y="100" width="54" height="3" rx="1.5" />
        <rect class="tl-tag" x="220" y="109" width="20" height="8" rx="3" />
        <rect class="tl-tag" x="244" y="109" width="24" height="8" rx="3" />
      </g>

      <text class="tl-caption" x="160" y="135" text-anchor="middle">82 reports · 9 projects · 3654 pages · en / pt</text>
    </svg>

    <!-- gource : git history map -->
    <svg v-else-if="visual === 'gource'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-flow" fill="none" stroke="rgba(148,178,255,0.35)">
        <path d="M62 76 C 92 76 96 44 128 44" />
        <path d="M62 76 C 92 76 96 104 128 104" />
        <path d="M62 76 C 92 76 96 116 124 116" stroke-dasharray="3 4" />
      </g>
      <g class="pv-flow" fill="none" stroke="var(--accent)" stroke-opacity="0.5">
        <path d="M128 44 C 156 44 160 26 190 26" />
        <path d="M128 44 C 156 44 160 58 188 58" />
        <path d="M128 104 C 156 104 160 92 186 92" />
        <path d="M128 104 C 156 104 160 118 184 120" />
      </g>
      <g class="pv-flow" stroke="var(--accent-bright)" stroke-opacity="0.6" stroke-dasharray="2 3" fill="none">
        <path d="M42 32 L190 26" />
        <path d="M42 32 L186 92" />
      </g>
      <circle class="pv-node" cx="42" cy="32" r="5" fill="var(--accent-bright)" stroke="none" />
      <g class="pv-nodes" stroke="none">
        <circle cx="62" cy="76" r="7" fill="var(--accent)" />
        <circle cx="128" cy="44" r="5" fill="var(--accent-2)" fill-opacity="0.9" />
        <circle cx="128" cy="104" r="5" fill="var(--accent-3)" fill-opacity="0.9" />
        <circle cx="190" cy="26" r="8" fill="var(--accent-2)" fill-opacity="0.85" />
        <circle cx="188" cy="58" r="4" fill="var(--accent-2)" fill-opacity="0.55" />
        <circle cx="186" cy="92" r="6" fill="var(--accent-3)" fill-opacity="0.8" />
        <circle cx="184" cy="120" r="3.5" fill="var(--accent-3)" fill-opacity="0.55" />
        <circle cx="124" cy="116" r="4" fill="var(--accent)" fill-opacity="0.5" />
      </g>
      <g font-family="monospace" font-size="8" fill="rgba(147,161,184,0.9)">
        <text x="198" y="29">src/</text>
        <text x="192" y="95">docs/</text>
      </g>
      <text x="14" y="134" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">git history → animated map</text>
    </svg>

    <!-- smoke : sdf volumetric -->
    <svg v-else-if="visual === 'smoke'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="sm1" cx="40%" cy="50%" r="60%">
          <stop offset="0%" stop-color="var(--accent)" stop-color-opacity="0.5" />
          <stop offset="60%" stop-color="var(--accent-2)" stop-color-opacity="0.18" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
        <radialGradient id="sm2" cx="65%" cy="45%" r="55%">
          <stop offset="0%" stop-color="var(--accent-3)" stop-color-opacity="0.45" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
      </defs>
      <rect class="pv-smoke-glow" width="320" height="150" fill="url(#sm1)" />
      <rect class="pv-smoke-glow" width="320" height="150" fill="url(#sm2)" />
      <g class="pv-smoke-rings" fill="none" stroke="rgba(230,241,255,0.35)">
        <ellipse cx="130" cy="75" rx="70" ry="26" stroke-dasharray="4 5" />
        <ellipse cx="130" cy="75" rx="46" ry="16" />
        <ellipse cx="130" cy="75" rx="22" ry="8" stroke="var(--accent)" stroke-opacity="0.7" />
      </g>
      <text x="14" y="138" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">sdf(p) → march → density</text>
    </svg>

    <!-- terrain : lithos predecessor -->
    <svg v-else-if="visual === 'terrain'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <path class="pv-terrain" d="M0 110 L40 78 L80 95 L120 55 L165 82 L210 48 L255 90 L290 66 L320 84 L320 150 L0 150 Z" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-opacity="0.6" />
      <path class="pv-flow" d="M0 122 L60 100 L130 112 L200 88 L270 104 L320 96" fill="none" stroke="var(--accent-2)" stroke-opacity="0.5" stroke-dasharray="5 4" />
      <g class="pv-flow" stroke="rgba(148,178,255,0.25)"><path d="M120 55 V130 M210 48 V130" stroke-dasharray="2 4" /></g>
      <text x="14" y="24" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">surface-nets · octree lod</text>
    </svg>

    <!-- grid : hydrogen vulkan -->
    <svg v-else-if="visual === 'grid'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-grid" stroke="var(--accent-2)" stroke-opacity="0.4" fill="none">
        <path d="M0 110 L320 110" />
        <path d="M40 150 L120 40 M100 150 L160 40 M160 150 L200 40 M220 150 L240 40 M280 150 L280 40" opacity="0.7" />
        <path d="M0 130 L320 125 M0 95 L320 82" opacity="0.4" />
      </g>
      <rect class="pv-node" x="150" y="52" width="60" height="34" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" />
      <text class="pv-twinkle" x="158" y="73" font-family="monospace" font-size="10" fill="var(--accent-bright)">VK_1.3</text>
    </svg>

    <!-- terminal-wave : opencode-talk -->
    <svg v-else-if="visual === 'terminal-wave'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect x="14" y="14" width="170" height="70" rx="6" fill="rgba(5,7,13,0.8)" stroke="rgba(148,178,255,0.35)" />
      <text x="26" y="36" font-family="monospace" font-size="10" fill="var(--accent)">$ opencode talk --voice</text>
      <text x="26" y="54" font-family="monospace" font-size="10" fill="#93a1b8">▸ listening… agent ready</text>
      <text class="pv-cursor" x="26" y="70" font-family="monospace" font-size="10" fill="#e6f1ff">▊</text>
      <g stroke="var(--accent-3)" stroke-width="2" fill="none" stroke-linecap="round">
        <path d="M210 60 v30 M222 50 v50 M234 58 v34 M246 44 v62 M258 56 v38 M270 62 v26 M282 55 v40" class="eq" />
      </g>
    </svg>

    <!-- nostr-pub : serverless Nostr pub — P2P media, marketplace, social, audio, dating & governance -->
    <svg v-else-if="visual === 'nostr-pub'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="np-beer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.92" />
          <stop offset="100%" stop-color="#d97706" stop-opacity="0.75" />
        </linearGradient>
        <radialGradient id="np-foam" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.78" />
        </radialGradient>
      </defs>

      <!-- Nostr broadcast arcs over the pub emblem -->
      <g class="pv-flow" fill="none" stroke="var(--accent-2)" stroke-opacity="0.5" stroke-width="1.1" stroke-dasharray="3 4">
        <path d="M22 86 A 45 45 0 0 1 71 41" />
        <path d="M15 91 A 57 57 0 0 1 76 34" stroke-opacity="0.32" />
        <path d="M8 96 A 69 69 0 0 1 81 27" stroke-opacity="0.18" />
        <path d="M125 86 A 45 45 0 0 0 76 41" stroke-opacity="0.4" />
      </g>

      <!-- pub emblem: beer mug + conversation dots + subtle Bitcoin coin -->
      <g>
        <ellipse cx="73" cy="119" rx="34" ry="6" fill="rgba(251,191,36,0.12)" />
        <path d="M99 66 h9 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-9" fill="none" stroke="#fbbf24" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round" />
        <rect x="44" y="53" width="58" height="64" rx="7" fill="url(#np-beer)" stroke="#fcd34d" stroke-opacity="0.75" stroke-width="1.2" />
        <g fill="#fef3c7" fill-opacity="0.55">
          <circle cx="58" cy="78" r="1.5" />
          <circle cx="61" cy="98" r="1.1" />
          <circle cx="88" cy="84" r="1.2" />
          <circle cx="84" cy="106" r="1.6" />
        </g>

        <!-- conversation dots inside the mug -->
        <g>
          <rect x="58" y="72" width="34" height="20" rx="10" fill="rgba(5,7,13,0.38)" stroke="#fef3c7" stroke-opacity="0.55" stroke-width="1" />
          <path d="M68 92 l-2 5 l7 -5 Z" fill="rgba(5,7,13,0.38)" />
          <circle cx="68" cy="82" r="2" fill="#fef3c7" />
          <circle cx="75" cy="82" r="2" fill="#fef3c7" />
          <circle cx="82" cy="82" r="2" fill="#fef3c7" />
        </g>

        <!-- foam head -->
        <g fill="url(#np-foam)">
          <circle cx="45" cy="56" r="8" />
          <circle cx="57" cy="49" r="9.5" />
          <circle cx="71" cy="50" r="10" />
          <circle cx="85" cy="49" r="9" />
          <circle cx="96" cy="55" r="8" />
          <rect x="43" y="54" width="57" height="9" rx="4.5" />
        </g>
        <path d="M45 56c5 4 12 4 17 1M62 50c6 5 14 5 20 1M82 49c5 4 11 4 15 2" fill="none" stroke="#cbd5e1" stroke-opacity="0.6" stroke-width="1" stroke-linecap="round" />

        <!-- subtle Bitcoin coin -->
        <g>
          <circle cx="115" cy="108" r="13" fill="#0b1220" stroke="#f7931a" stroke-opacity="0.75" stroke-width="1.2" />
          <circle cx="115" cy="108" r="10.6" fill="#f7931a" fill-opacity="0.14" />
          <text x="115" y="113" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#fbbf24">₿</text>
        </g>

        <g>
          <rect x="18" y="112" width="44" height="16" rx="8" fill="rgba(5,7,13,0.82)" stroke="var(--accent-3)" stroke-opacity="0.45" />
          <circle class="pv-twinkle" cx="27" cy="120" r="2.2" fill="var(--accent-3)" />
          <text x="33" y="122.5" font-family="monospace" font-size="6" fill="#c9d6ea">2/3 escrow</text>
        </g>
      </g>

      <!-- feature tiles -->
      <g>
        <g class="pv-tile">
          <rect x="146" y="27" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="156" cy="37" r="2" fill="var(--accent-bright)" />
          <text x="162" y="39.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">p2p · webrtc</text>
        </g>
        <g class="pv-tile">
          <rect x="230" y="27" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="#fbbf24" stroke-opacity="0.42" />
          <circle class="pv-node" cx="240" cy="37" r="2" fill="#fbbf24" />
          <text x="246" y="39.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">market · 2/3</text>
        </g>
        <g class="pv-tile">
          <rect x="146" y="50" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent-3)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="156" cy="60" r="2" fill="var(--accent-3)" />
          <text x="162" y="62.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">social · radio</text>
        </g>
        <g class="pv-tile">
          <rect x="230" y="50" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent-4)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="240" cy="60" r="2" fill="var(--accent-4)" />
          <text x="246" y="62.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">audio · mp4</text>
        </g>
        <g class="pv-tile">
          <rect x="146" y="73" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent-2)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="156" cy="83" r="2" fill="var(--accent-2)" />
          <text x="162" y="85.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">messenger · dm</text>
        </g>
        <g class="pv-tile">
          <rect x="230" y="73" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent-3)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="240" cy="83" r="2" fill="var(--accent-3)" />
          <text x="246" y="85.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">dating · zk</text>
        </g>
        <g class="pv-tile">
          <rect x="146" y="96" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="156" cy="106" r="2" fill="var(--accent)" />
          <text x="162" y="108.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">moderation</text>
        </g>
        <g class="pv-tile">
          <rect x="230" y="96" width="78" height="20" rx="5" fill="rgba(5,7,13,0.78)" stroke="var(--accent-4)" stroke-opacity="0.42" />
          <circle class="pv-node" cx="240" cy="106" r="2" fill="var(--accent-4)" />
          <text x="246" y="108.5" font-family="monospace" font-size="6.5" fill="#c9d6ea">android · api</text>
        </g>
      </g>

      <g font-family="monospace">
        <text x="10" y="14" font-size="8.2" fill="var(--accent-bright)" fill-opacity="0.95">nostr-pub</text>
        <text x="310" y="14" text-anchor="end" font-size="7" fill="rgba(147,161,184,0.9)">#nostr-pub · kind 30069</text>
        <text x="160" y="143" text-anchor="middle" font-size="7" fill="rgba(147,161,184,0.9)">nostr-pub · p2p · market · messenger · audio · dating · moderation</text>
      </g>
    </svg>

    <!-- studio : open-studio local AI workspace -->
    <svg v-else-if="visual === 'studio'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect x="16" y="8" width="288" height="134" rx="8" fill="rgba(5,7,13,0.82)" stroke="rgba(148,178,255,0.35)" />
      <path d="M16 30 H304" stroke="rgba(148,178,255,0.3)" />
      <circle cx="28" cy="19" r="2.6" fill="var(--accent)" opacity="0.85" />
      <circle cx="38" cy="19" r="2.6" fill="var(--accent-2)" opacity="0.85" />
      <circle cx="48" cy="19" r="2.6" fill="var(--accent-3)" opacity="0.85" />
      <text x="60" y="22" font-family="monospace" font-size="8" fill="rgba(147,161,184,0.9)">open-studio · local</text>
      <text x="222" y="22" font-family="monospace" font-size="7" fill="var(--accent-bright)" fill-opacity="0.85">● gateway</text>

      <g class="pv-tile">
        <rect x="26" y="38" width="108" height="24" rx="5" fill="var(--accent)" fill-opacity="0.08" stroke="var(--accent)" stroke-opacity="0.5" />
        <path d="M35 46 h9 v6 h-9 z M41 52 l3 3" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-linejoin="round" />
        <text x="50" y="53" font-family="monospace" font-size="7.5" fill="#c9d6ea">chat</text>
      </g>
      <g class="pv-tile">
        <rect x="142" y="38" width="108" height="24" rx="5" fill="var(--accent-3)" fill-opacity="0.08" stroke="var(--accent-3)" stroke-opacity="0.5" />
        <path d="M151 54 v-8 M155 54 v-12 M159 54 v-5" stroke="var(--accent-3)" stroke-width="1.4" stroke-linecap="round" />
        <text x="166" y="53" font-family="monospace" font-size="7.5" fill="#c9d6ea">audio</text>
      </g>
      <g class="pv-tile">
        <rect x="26" y="67" width="108" height="24" rx="5" fill="var(--accent-2)" fill-opacity="0.08" stroke="var(--accent-2)" stroke-opacity="0.5" />
        <path d="M35 81 l9 -5 v10 z" fill="none" stroke="var(--accent-2)" stroke-width="1.2" stroke-linejoin="round" />
        <text x="50" y="82" font-family="monospace" font-size="7.5" fill="#c9d6ea">video</text>
      </g>
      <g class="pv-tile">
        <rect x="142" y="67" width="108" height="24" rx="5" fill="var(--accent-2)" fill-opacity="0.08" stroke="var(--accent-2)" stroke-opacity="0.5" />
        <rect x="153" y="72" width="4" height="8" rx="2" fill="var(--accent-2)" />
        <path d="M155 82 v3 M151 85 h8" stroke="var(--accent-2)" stroke-width="1.2" stroke-linecap="round" />
        <text x="166" y="82" font-family="monospace" font-size="7.5" fill="#c9d6ea">voice</text>
      </g>
      <g class="pv-tile">
        <rect x="26" y="96" width="108" height="24" rx="5" fill="var(--accent)" fill-opacity="0.08" stroke="var(--accent)" stroke-opacity="0.5" />
        <rect x="35" y="101" width="9" height="9" rx="1.5" fill="none" stroke="var(--accent)" stroke-width="1.1" />
        <path d="M36 109 l3 -4 l2 2 l3 -4" fill="none" stroke="var(--accent)" stroke-width="1.1" stroke-linejoin="round" />
        <text x="50" y="111" font-family="monospace" font-size="7.5" fill="#c9d6ea">images</text>
      </g>
      <g class="pv-tile">
        <rect x="142" y="96" width="108" height="24" rx="5" fill="var(--accent-3)" fill-opacity="0.08" stroke="var(--accent-3)" stroke-opacity="0.5" />
        <path d="M151 102 h5 l2 2 h6 v7 h-13 z" fill="none" stroke="var(--accent-3)" stroke-width="1.1" stroke-linejoin="round" />
        <text x="166" y="111" font-family="monospace" font-size="7.5" fill="#c9d6ea">files</text>
      </g>

      <rect x="258" y="38" width="36" height="82" rx="6" fill="rgba(148,178,255,0.05)" stroke="rgba(148,178,255,0.3)" />
      <circle class="pv-twinkle" cx="276" cy="52" r="3" fill="var(--accent)" />
      <rect x="270" y="66" width="12" height="8" rx="2" fill="none" stroke="var(--accent-2)" stroke-width="1.1" />
      <path d="M270 88 h12 M270 93 h8" stroke="var(--accent-3)" stroke-width="1.3" stroke-linecap="round" />
      <circle cx="276" cy="106" r="4" fill="none" stroke="var(--accent)" stroke-opacity="0.7" stroke-width="1.1" />

      <text x="26" y="132" font-family="monospace" font-size="7" fill="rgba(147,161,184,0.9)">gateway · jobs · shared files</text>
    </svg>

    <!-- waveform : music-ai -->
    <svg v-else-if="visual === 'waveform'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <path class="pv-sine" d="M0 75 Q 20 30 40 75 T 80 75 T 120 75 T 160 75 T 200 75 T 240 75 T 280 75 T 320 75" fill="none" stroke="var(--accent-3)" stroke-width="2" />
      <path class="pv-sine pv-sine-alt" d="M0 75 Q 20 55 40 75 T 80 75 T 120 75 T 160 75 T 200 75 T 240 75 T 280 75 T 320 75" fill="none" stroke="var(--accent)" stroke-opacity="0.7" stroke-width="1.4" />
      <g class="pv-bars" fill="var(--accent-3)" fill-opacity="0.5">
        <rect x="40" y="40" width="4" height="70" rx="2" /><rect x="90" y="52" width="4" height="46" rx="2" />
        <rect x="140" y="34" width="4" height="82" rx="2" /><rect x="190" y="50" width="4" height="50" rx="2" />
        <rect x="240" y="42" width="4" height="66" rx="2" />
      </g>
    </svg>

    <!-- audio3d : spring-campus music visualization (3d + webaudio) -->
    <svg v-else-if="visual === 'audio3d'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-flow" stroke="var(--accent-2)" stroke-opacity="0.4" fill="none">
        <path d="M0 118 H320" />
        <path d="M20 150 L160 118 M70 150 L160 118 M120 150 L160 118 M160 150 L160 118 M200 150 L160 118 M250 150 L160 118 M300 150 L160 118" opacity="0.55" />
      </g>
      <g class="pv-cube" fill="none" stroke="var(--accent)" stroke-opacity="0.7">
        <rect x="36" y="44" width="52" height="52" />
        <rect x="54" y="30" width="52" height="52" opacity="0.8" />
        <path d="M36 44 L54 30 M88 44 L106 30 M36 96 L54 82 M88 96 L106 82" opacity="0.8" />
      </g>
      <circle class="pv-node" cx="54" cy="30" r="3" fill="var(--accent)" stroke="none" />
      <g class="pv-bars">
        <rect x="150" y="112" width="8" height="20" rx="2" fill="var(--accent-3)" fill-opacity="0.65" />
        <rect x="164" y="98" width="8" height="34" rx="2" fill="var(--accent)" fill-opacity="0.65" />
        <rect x="178" y="84" width="8" height="48" rx="2" fill="var(--accent-3)" fill-opacity="0.65" />
        <rect x="192" y="104" width="8" height="28" rx="2" fill="var(--accent)" fill-opacity="0.65" />
        <rect x="206" y="76" width="8" height="56" rx="2" fill="var(--accent-3)" fill-opacity="0.8" />
        <rect x="220" y="92" width="8" height="40" rx="2" fill="var(--accent)" fill-opacity="0.65" />
        <rect x="234" y="68" width="8" height="64" rx="2" fill="var(--accent-3)" fill-opacity="0.8" />
        <rect x="248" y="96" width="8" height="36" rx="2" fill="var(--accent)" fill-opacity="0.65" />
        <rect x="262" y="80" width="8" height="52" rx="2" fill="var(--accent-3)" fill-opacity="0.65" />
        <rect x="276" y="108" width="8" height="24" rx="2" fill="var(--accent)" fill-opacity="0.65" />
        <rect x="290" y="88" width="8" height="44" rx="2" fill="var(--accent-3)" fill-opacity="0.65" />
      </g>
      <text x="14" y="20" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">webAudio → canvas · webgl</text>
    </svg>

    <!-- teashop : mobarrocas tea shop website -->
    <svg v-else-if="visual === 'teashop'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect x="44" y="16" width="232" height="118" rx="8" fill="rgba(5,7,13,0.8)" stroke="rgba(148,178,255,0.35)" />
      <path d="M44 40 H276" stroke="rgba(148,178,255,0.35)" />
      <circle cx="58" cy="28" r="3" fill="var(--accent)" stroke="none" opacity="0.8" />
      <circle cx="70" cy="28" r="3" fill="var(--accent-2)" stroke="none" opacity="0.8" />
      <circle cx="82" cy="28" r="3" fill="var(--accent-3)" stroke="none" opacity="0.8" />
      <rect x="96" y="22" width="150" height="12" rx="6" fill="none" stroke="rgba(148,178,255,0.3)" />
      <text x="104" y="31" font-family="monospace" font-size="8" fill="rgba(147,161,184,0.9)">mobarrocas · shop</text>
      <g class="pv-wobble" fill="none" stroke="var(--accent)" stroke-opacity="0.75" stroke-width="1.5">
        <path d="M120 70 h44 l-6 34 h-32 z" />
        <path d="M164 74 q16 2 12 16 q-3 12 -16 10" />
        <path d="M112 112 H176" stroke="rgba(148,178,255,0.4)" />
      </g>
      <g class="pv-steam" fill="none" stroke="var(--accent-2)" stroke-opacity="0.7" stroke-width="1.5" stroke-linecap="round">
        <path d="M134 62 q-6 -8 0 -16 q6 -8 0 -14" />
        <path d="M148 62 q-6 -8 0 -16 q6 -8 0 -14" opacity="0.6" />
      </g>
      <g class="pv-twinkle" fill="none" stroke="var(--accent-bright)" stroke-opacity="0.7" stroke-width="1.5">
        <rect x="196" y="80" width="34" height="30" rx="3" />
        <path d="M203 80 q0 -12 10 -12 q10 0 10 12" />
      </g>
      <text x="203" y="99" font-family="monospace" font-size="11" fill="var(--accent-bright)">€</text>
      <text x="56" y="126" font-family="monospace" font-size="8" fill="rgba(147,161,184,0.9)">vue · shop · tea</text>
    </svg>

    <!-- spatial : vr -->
    <svg v-else-if="visual === 'spatial'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-orbit" fill="none" stroke="var(--accent-2)" stroke-opacity="0.6">
        <circle cx="160" cy="70" r="46" />
        <circle cx="160" cy="70" r="30" opacity="0.7" />
        <circle cx="160" cy="70" r="14" stroke="var(--accent)" />
      </g>
      <g stroke="rgba(230,241,255,0.5)">
        <path d="M114 70 H70 M250 70 H206 M160 24 V8 M160 132 V116" />
      </g>
      <path d="M120 96 Q160 118 200 96" stroke="var(--accent-3)" fill="none" stroke-width="2" />
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">hmd · spatial audio · 6dof</text>
    </svg>

    <!-- cards -->
    <svg v-else-if="visual === 'cards'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g>
        <rect class="pv-card pv-card-a" x="60" y="30" width="80" height="95" rx="8" fill="#0d1626" stroke="var(--accent-bright)" stroke-opacity="0.6" transform="rotate(-8 100 77)" />
        <rect class="pv-card pv-card-b" x="120" y="26" width="80" height="95" rx="8" fill="#0e1a2e" stroke="var(--accent-2)" stroke-opacity="0.6" />
        <rect class="pv-card pv-card-c" x="180" y="30" width="80" height="95" rx="8" fill="#0b1424" stroke="var(--accent)" stroke-opacity="0.6" transform="rotate(8 220 77)" />
        <text x="137" y="70" font-family="monospace" font-size="16" fill="#e6f1ff">A♠</text>
        <text x="137" y="90" font-family="monospace" font-size="8" fill="#93a1b8">generator</text>
      </g>
    </svg>

    <!-- signal : lora -->
    <svg v-else-if="visual === 'signal'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="var(--accent-3)" stroke-opacity="0.65">
        <path d="M40 110 Q80 110 80 75 Q80 40 120 40" stroke-width="1.6" />
        <circle class="pv-node" cx="40" cy="110" r="4" fill="var(--accent-3)" stroke="none" />
        <circle class="pv-node" cx="120" cy="40" r="4" fill="var(--accent)" stroke="none" />
      </g>
      <g class="pv-signal" stroke="var(--accent)" stroke-opacity="0.5">
        <path d="M120 40 m-14 0 a14 14 0 0 1 28 0" fill="none" />
        <path d="M120 40 m-24 0 a24 24 0 0 1 48 0" fill="none" opacity="0.6" />
        <path d="M120 40 m-34 0 a34 34 0 0 1 68 0" fill="none" opacity="0.35" />
      </g>
      <text x="180" y="120" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">lora · 868mhz · ctl</text>
    </svg>

    <!-- matrix : webgl face of falling digital rain -->
    <svg v-else-if="visual === 'matrix'" ref="matrixSvg" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="150" fill="#020604" />
      <ellipse class="pv-orbit" cx="160" cy="75" rx="52" ry="62" fill="none" stroke="var(--accent)" stroke-opacity="0.35" stroke-width="1.5" />
      <g font-family="monospace" font-size="12" text-anchor="middle">
        <g class="pv-rain" fill="var(--accent)">
          <text x="120" y="34">ﾊ</text><text x="140" y="52">ﾐ</text><text x="160" y="30">ﾋ</text>
          <text x="180" y="50">ｰ</text><text x="200" y="36">ｳ</text><text x="150" y="86">ｼ</text>
          <text x="170" y="104">ﾅ</text><text x="130" y="116">ﾓ</text><text x="190" y="122">ﾊ</text>
        </g>
        <g class="pv-rain" fill="var(--accent)" fill-opacity="0.55">
          <text x="120" y="52">ﾐ</text><text x="140" y="70">ﾋ</text><text x="160" y="48">ｰ</text>
          <text x="180" y="68">ｳ</text><text x="200" y="54">ｼ</text><text x="150" y="104">ﾅ</text>
          <text x="170" y="122">ﾓ</text><text x="130" y="134">ﾊ</text><text x="190" y="140">ﾐ</text>
          <text x="110" y="90">1</text><text x="210" y="96">0</text>
        </g>
        <g class="pv-rain" fill="var(--accent)" fill-opacity="0.28">
          <text x="120" y="70">ﾋ</text><text x="140" y="88">ｰ</text><text x="160" y="66">ｳ</text>
          <text x="180" y="86">ｼ</text><text x="200" y="72">ﾅ</text><text x="150" y="122">ﾓ</text>
          <text x="100" y="60">0</text><text x="220" y="70">1</text><text x="110" y="108">ﾊ</text><text x="210" y="114">ﾐ</text>
        </g>
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">webgl · normal-mapped rain</text>
    </svg>

    <!-- blend : noise-mask texture blending -->
    <svg v-else-if="visual === 'blend'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect x="36" y="18" width="248" height="114" rx="8" fill="none" stroke="rgba(148,178,255,0.3)" />
      <path class="pv-blend" d="M36 76 Q96 96 150 70 Q204 44 284 72" fill="none" stroke="var(--accent)" stroke-opacity="0.25" stroke-width="7" />
      <path class="pv-blend" d="M36 76 Q96 96 150 70 Q204 44 284 72" fill="none" stroke="var(--accent)" stroke-width="1.8" />
      <rect class="pv-blend-box" x="52" y="30" width="70" height="30" rx="4" fill="var(--accent)" fill-opacity="0.10" stroke="var(--accent)" stroke-opacity="0.6" />
      <rect class="pv-blend-box" x="198" y="90" width="70" height="30" rx="4" fill="var(--accent-bright)" fill-opacity="0.08" stroke="var(--accent-bright)" stroke-opacity="0.55" />
      <text x="60" y="49" font-family="monospace" font-size="9" fill="var(--accent-bright)" fill-opacity="0.9">grass</text>
      <text x="210" y="109" font-family="monospace" font-size="9" fill="var(--accent-bright)" fill-opacity="0.9">sand</text>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">glsl · noise-mask blend</text>
    </svg>

    <!-- water : fft-driven wave mesh -->
    <svg v-else-if="visual === 'water'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-bars" fill="var(--accent)" fill-opacity="0.5">
        <rect x="40" y="30" width="5" height="34" rx="2" /><rect x="70" y="22" width="5" height="42" rx="2" />
        <rect x="100" y="36" width="5" height="28" rx="2" /><rect x="130" y="18" width="5" height="46" rx="2" />
        <rect x="160" y="30" width="5" height="34" rx="2" /><rect x="190" y="24" width="5" height="40" rx="2" />
        <rect x="220" y="34" width="5" height="30" rx="2" /><rect x="250" y="20" width="5" height="44" rx="2" />
      </g>
      <g class="pv-waves" fill="none" stroke-linecap="round">
        <path d="M0 96 Q 20 88 40 96 T 80 96 T 120 96 T 160 96 T 200 96 T 240 96 T 280 96 T 320 96" stroke="var(--accent-2)" stroke-opacity="0.8" stroke-width="2" />
        <path d="M0 108 Q 20 100 40 108 T 80 108 T 120 108 T 160 108 T 200 108 T 240 108 T 280 108 T 320 108" stroke="var(--accent)" stroke-opacity="0.5" stroke-width="1.5" />
        <path d="M0 120 Q 20 114 40 120 T 80 120 T 120 120 T 160 120 T 200 120 T 240 120 T 280 120 T 320 120" stroke="var(--accent-2)" stroke-opacity="0.3" stroke-width="1.2" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">fft wave mesh</text>
    </svg>

    <!-- perlin : concentric noise circles -->
    <svg v-else-if="visual === 'perlin'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-rings" fill="none" stroke="var(--accent)" stroke-opacity="0.65">
        <circle cx="160" cy="72" r="14" />
        <circle cx="160" cy="72" r="24" opacity="0.8" stroke-dasharray="6 4" />
        <circle cx="160" cy="72" r="35" opacity="0.6" />
        <circle cx="160" cy="72" r="47" opacity="0.45" stroke-dasharray="3 5" />
        <circle cx="160" cy="72" r="60" opacity="0.3" />
      </g>
      <circle class="pv-node" cx="160" cy="72" r="3.5" fill="var(--accent)" stroke="none" />
      <g class="pv-bars" fill="var(--accent-2)" fill-opacity="0.55">
        <rect x="36" y="60" width="4" height="24" rx="2" /><rect x="272" y="56" width="4" height="32" rx="2" />
        <rect x="52" y="70" width="4" height="16" rx="2" /><rect x="258" y="68" width="4" height="20" rx="2" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">256 perlin circles</text>
    </svg>

    <!-- sphere : fft-displaced wireframe sphere -->
    <svg v-else-if="visual === 'sphere'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-sphere" fill="none" stroke="var(--accent-2)" stroke-opacity="0.65">
        <circle cx="148" cy="72" r="44" />
        <ellipse cx="148" cy="72" rx="44" ry="16" opacity="0.8" />
        <ellipse cx="148" cy="72" rx="16" ry="44" opacity="0.8" stroke="var(--accent)" />
        <ellipse cx="148" cy="72" rx="30" ry="44" opacity="0.4" />
        <path d="M104 72 H192" opacity="0.5" />
      </g>
      <g class="pv-bars" fill="var(--accent)" fill-opacity="0.6">
        <rect x="216" y="96" width="6" height="18" rx="2" /><rect x="228" y="86" width="6" height="28" rx="2" />
        <rect x="240" y="92" width="6" height="22" rx="2" /><rect x="252" y="78" width="6" height="36" rx="2" />
        <rect x="264" y="90" width="6" height="24" rx="2" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">fft sphere verts</text>
    </svg>

    <!-- polar : radial perlin rings -->
    <svg v-else-if="visual === 'polar'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-spin-slow" stroke="var(--accent-3)" stroke-opacity="0.6" fill="none">
        <circle cx="160" cy="72" r="20" />
        <circle cx="160" cy="72" r="34" opacity="0.7" />
        <circle cx="160" cy="72" r="48" opacity="0.45" stroke-dasharray="4 4" />
        <path d="M160 22 V122 M110 72 H210 M125 37 L195 107 M195 37 L125 107" opacity="0.3" />
      </g>
      <g class="pv-twinkle" fill="var(--accent-3)" stroke="none">
        <circle cx="160" cy="52" r="3" opacity="0.9" /><circle cx="180" cy="72" r="3" opacity="0.7" />
        <circle cx="160" cy="92" r="3" opacity="0.5" /><circle cx="140" cy="72" r="3" opacity="0.8" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">128 polar rings</text>
    </svg>

    <!-- spiral : noise-driven spiral -->
    <svg v-else-if="visual === 'spiral'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <path class="pv-spiral" d="M160 72 a5 5 0 0 1 5 5 a10 10 0 0 1 -10 10 a15 15 0 0 1 -15 -15 a20 20 0 0 1 20 -20 a25 25 0 0 1 25 25 a30 30 0 0 1 -30 30 a35 35 0 0 1 -35 -35 a40 40 0 0 1 40 -40" fill="none" stroke="var(--accent-3)" stroke-opacity="0.7" stroke-width="1.6" />
      <circle class="pv-node" cx="160" cy="72" r="3" fill="var(--accent-3)" stroke="none" />
      <g class="pv-bars" fill="var(--accent-3)" fill-opacity="0.5">
        <rect x="252" y="88" width="5" height="26" rx="2" /><rect x="264" y="78" width="5" height="36" rx="2" /><rect x="276" y="92" width="5" height="22" rx="2" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">noise spiral</text>
    </svg>

    <!-- radial : fft-driven radial blur -->
    <svg v-else-if="visual === 'radial'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-spin-fast" stroke="var(--accent-2)" stroke-opacity="0.55" fill="none">
        <path d="M160 72 L160 14 M160 72 L160 130 M160 72 L102 72 M160 72 L218 72 M160 72 L119 31 M160 72 L201 113 M160 72 L201 31 M160 72 L119 113" opacity="0.6" />
        <circle cx="160" cy="72" r="18" stroke="var(--accent)" />
        <circle cx="160" cy="72" r="34" opacity="0.6" stroke-dasharray="5 4" />
        <circle cx="160" cy="72" r="50" opacity="0.35" />
      </g>
      <circle class="pv-node" cx="160" cy="72" r="4" fill="var(--accent-2)" stroke="none" />
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">256-tap radial blur</text>
    </svg>

    <!-- ripple : fft-driven uv ripple -->
    <svg v-else-if="visual === 'ripple'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-ripple" fill="none" stroke="var(--accent)" stroke-opacity="0.65">
        <ellipse cx="160" cy="78" rx="24" ry="9" />
        <ellipse cx="160" cy="78" rx="44" ry="15" opacity="0.55" />
        <ellipse cx="160" cy="78" rx="66" ry="22" opacity="0.35" />
        <ellipse cx="160" cy="78" rx="88" ry="29" opacity="0.2" />
      </g>
      <circle class="pv-drop" cx="160" cy="40" r="5" fill="none" stroke="var(--accent-2)" stroke-opacity="0.8" />
      <path class="pv-drop" d="M160 48 V64" stroke="var(--accent-2)" stroke-opacity="0.5" stroke-dasharray="2 3" />
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">fft ripple</text>
    </svg>

    <!-- rings : spring campus -->
    <svg v-else-if="visual === 'rings'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-rings" fill="none">
        <circle cx="160" cy="72" r="52" stroke="rgba(148,178,255,0.35)" stroke-dasharray="6 5" />
        <circle cx="160" cy="72" r="36" stroke="var(--accent)" stroke-opacity="0.6" />
        <circle cx="160" cy="72" r="20" stroke="var(--accent-2)" stroke-opacity="0.7" />
        <circle cx="160" cy="72" r="5" fill="var(--accent)" stroke="none" />
      </g>
      <text x="14" y="136" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">spring-campus · 2019</text>
    </svg>

    <!-- road : road-copilot — predictive road intelligence & voice co-pilot -->
    <svg v-else-if="visual === 'road'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="rc-road-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent-2)" />
          <stop offset="55%" stop-color="var(--accent-3)" />
          <stop offset="100%" stop-color="var(--accent-4)" />
        </linearGradient>
        <radialGradient id="rc-road-glow" cx="46%" cy="56%" r="62%">
          <stop offset="0%" stop-color="var(--accent-2)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
        <radialGradient id="rc-conf-ring" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stop-color="var(--accent-2)" stop-opacity="0.12" />
          <stop offset="100%" stop-color="var(--accent-2)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="150" fill="url(#rc-road-glow)" />
      <g stroke="rgba(148,178,255,0.09)" fill="none">
        <path d="M0 38 H320 M0 76 H320 M0 114 H320" />
        <path d="M64 0 V150 M128 0 V150 M192 0 V150 M256 0 V150" />
      </g>

      <!-- topographic / route context -->
      <g fill="none" stroke="var(--accent-4)" stroke-opacity="0.22">
        <path d="M8 104 C 44 92 54 116 92 104 C 132 92 128 120 162 110" stroke-dasharray="2 4" />
        <path d="M228 18 C 262 26 276 12 312 22" stroke-dasharray="2 4" />
      </g>

      <!-- road ahead with predictive look-ahead -->
      <path d="M4 130 C 88 130 106 48 176 68 C 232 84 254 38 316 44" fill="none" stroke="#172234" stroke-width="22" stroke-linecap="round" />
      <path d="M4 130 C 88 130 106 48 176 68 C 232 84 254 38 316 44" fill="none" stroke="url(#rc-road-grad)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 10" opacity="0.8" />
      <g class="pv-flow">
        <path d="M4 130 C 88 130 106 48 176 68 C 232 84 254 38 316 44" fill="none" stroke="var(--accent-bright)" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="4 24" />
      </g>

      <!-- upcoming sharp curve marker -->
      <g class="pv-twinkle">
        <circle cx="176" cy="68" r="13" fill="none" stroke="var(--accent-3)" stroke-opacity="0.5" />
        <path d="M176 56 L185 72 H167 Z" fill="rgba(5,7,13,0.85)" stroke="var(--accent-3)" stroke-width="1.2" stroke-linejoin="round" />
        <text x="176" y="69.5" text-anchor="middle" font-family="monospace" font-size="8" font-weight="700" fill="var(--accent-3)">!</text>
        <line x1="176" y1="38" x2="176" y2="55" stroke="var(--accent-3)" stroke-opacity="0.6" />
        <rect x="146" y="23" width="60" height="14" rx="7" fill="rgba(5,7,13,0.82)" stroke="var(--accent-3)" stroke-opacity="0.5" />
        <text x="176" y="32.5" text-anchor="middle" font-family="monospace" font-size="7" fill="#c9d6ea">curve 120 m</text>
      </g>

      <!-- own vehicle with radar look-ahead -->
      <g class="pv-node">
        <circle cx="90" cy="116" r="21" fill="none" stroke="var(--accent-2)" stroke-opacity="0.16" stroke-dasharray="3 5" />
        <circle cx="90" cy="116" r="13" fill="none" stroke="var(--accent-2)" stroke-opacity="0.35" />
        <circle cx="90" cy="116" r="7" fill="rgba(5,7,13,0.9)" stroke="var(--accent-2)" stroke-width="1.4" />
        <circle cx="90" cy="116" r="2.8" fill="var(--accent-bright)" />
      </g>
      <path d="M99 110 C 114 102 126 90 141 78" fill="none" stroke="var(--accent-2)" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 3" />

      <!-- telemetry / confidence HUD -->
      <g>
        <rect x="222" y="50" width="86" height="54" rx="9" fill="rgba(5,7,13,0.86)" stroke="rgba(148,178,255,0.32)" />
        <text x="232" y="64" font-family="monospace" font-size="7" fill="rgba(147,161,184,0.9)">confidence</text>
        <text x="232" y="82" font-family="monospace" font-size="16" font-weight="700" fill="var(--accent-2-bright)">86%</text>
        <text x="232" y="95" font-family="monospace" font-size="6.2" fill="rgba(147,161,184,0.85)">road · risk</text>
        <circle cx="292" cy="68" r="10" fill="url(#rc-conf-ring)" stroke="var(--accent-2)" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="54 9" />
        <text x="292" y="71" text-anchor="middle" font-family="monospace" font-size="6" fill="#c9d6ea">ok</text>
      </g>

      <g>
        <rect x="10" y="48" width="96" height="50" rx="9" fill="rgba(5,7,13,0.86)" stroke="rgba(148,178,255,0.32)" />
        <text x="19" y="62" font-family="monospace" font-size="7" fill="rgba(147,161,184,0.9)">speed · gear</text>
        <text x="19" y="81" font-family="monospace" font-size="17" font-weight="700" fill="var(--accent-bright)">62</text>
        <text x="51" y="81" font-family="monospace" font-size="6.4" fill="rgba(147,161,184,0.9)">km/h</text>
        <text x="19" y="92" font-family="monospace" font-size="6.4" fill="var(--accent-4-bright)">3rd · 2140 rpm</text>
      </g>

      <!-- 11 intelligence systems matrix -->
      <g fill="var(--accent)" fill-opacity="0.55">
        <rect x="234" y="112" width="5" height="5" rx="1" /><rect x="243" y="112" width="5" height="5" rx="1" /><rect x="252" y="112" width="5" height="5" rx="1" />
        <rect x="261" y="112" width="5" height="5" rx="1" /><rect x="270" y="112" width="5" height="5" rx="1" /><rect x="279" y="112" width="5" height="5" rx="1" />
        <rect x="288" y="112" width="5" height="5" rx="1" /><rect x="297" y="112" width="5" height="5" rx="1" />
        <rect x="234" y="121" width="5" height="5" rx="1" fill="var(--accent-3)" /><rect x="243" y="121" width="5" height="5" rx="1" fill="var(--accent-3)" /><rect x="252" y="121" width="5" height="5" rx="1" fill="var(--accent-3)" />
      </g>
      <text x="234" y="137" font-family="monospace" font-size="6" fill="rgba(147,161,184,0.8)">11 systems</text>

      <text x="12" y="19" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">road copilot · predictive look-ahead</text>
      <text x="12" y="145" font-family="monospace" font-size="7.4" fill="rgba(147,161,184,0.9)">obd-ii · offline maps · android auto · 3d replay</text>
    </svg>

    <!-- monuments : sdf-buildings — five ray-marched monuments -->
    <svg v-else-if="visual === 'monuments'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-2)" stop-opacity="0.12" />
          <stop offset="70%" stop-color="var(--accent)" stop-opacity="0.05" />
          <stop offset="100%" stop-color="transparent" />
        </linearGradient>
        <radialGradient id="sb-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--accent-bright)" stop-opacity="0.55" />
          <stop offset="100%" stop-color="var(--accent-bright)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="150" fill="url(#sb-sky)" />
      <circle cx="232" cy="60" r="36" fill="url(#sb-sun)" />
      <circle cx="232" cy="60" r="8" fill="var(--accent-bright)" fill-opacity="0.28" />
      <g stroke="rgba(148,178,255,0.13)" stroke-width="0.6">
        <path d="M0 126 H320" />
        <path d="M0 84 H320 M0 106 H320" stroke-dasharray="2 7" />
      </g>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Pantheon -->
        <g stroke="var(--accent)" stroke-opacity="0.88" stroke-width="1.2">
          <path d="M14 125 H45 M18 125 V113 M40 125 V113 M17 113 H41" />
          <path d="M17 113 L29 106 L41 113" />
          <path d="M22 106 C22 97 36 97 36 106" />
          <circle cx="29" cy="101" r="1.5" fill="var(--accent-bright)" stroke="none" />
        </g>
        <!-- Parthenon -->
        <g stroke="var(--accent-2)" stroke-opacity="0.88" stroke-width="1.1">
          <path d="M58 125 H104 M62 125 V115 M69 125 V115 M76 125 V115 M83 125 V115 M90 125 V115 M97 125 V115 M101 125 V115 M60 115 H102" />
          <path d="M60 115 L81 105 L102 115" />
        </g>
        <!-- Tower of Babel -->
        <g stroke="var(--accent-3)" stroke-opacity="0.88" stroke-width="1.1">
          <path d="M122 125 H162 M127 125 V118 H157 V125 M131 118 V111 H153 V118 M135 111 V104 H149 V111 M138 104 V97 H146 V104 M141 97 V91 H143 V97" />
          <path d="M125 123 L151 97" stroke-dasharray="2 2.5" stroke="var(--accent-bright)" stroke-opacity="0.55" />
          <path d="M142 91 V86" />
        </g>
        <!-- Pharos -->
        <g stroke="var(--accent)" stroke-opacity="0.9" stroke-width="1.1">
          <path d="M190 125 H214 M194 125 L197 107 H207 L210 125 M197 107 H207 M199 107 L200 93 H204 L205 107 M200 93 H204 M200.5 93 V87 H203.5 V93" />
          <path d="M196 89 L186 83 M208 89 L218 83" stroke="var(--accent-bright)" stroke-opacity="0.5" />
          <circle cx="202" cy="90" r="1.8" fill="var(--accent-bright)" stroke="none" class="pv-twinkle" />
        </g>
        <!-- Eiffel Tower -->
        <g stroke="var(--accent-2)" stroke-opacity="0.9" stroke-width="1.15">
          <path d="M252 125 C 258 113 263 97 266 75 H270 C 273 97 278 113 284 125 M262 125 C 265 115 268 105 270 97 C 272 105 275 115 278 125" />
          <path d="M258 113 H278 M262 100 H274 M265 87 H271" />
          <path d="M263 113 L275 100 M275 113 L263 100 M266 100 L272 87 M272 100 L266 87" stroke-width="0.7" stroke-opacity="0.7" />
          <path d="M268 75 V63" />
          <circle cx="268" cy="61" r="1.7" fill="var(--accent-bright)" stroke="none" class="pv-twinkle" />
        </g>
      </g>
      <g font-family="monospace" font-size="6.4" fill="rgba(147,161,184,0.85)">
        <text x="14" y="16">signed distance fields · ray marched</text>
        <text x="14" y="143">pantheon · parthenon · babel · pharos · eiffel</text>
      </g>
    </svg>

    <!-- sky : open-sky — real-time 360° planetarium, VR/AR + Android -->
    <svg v-else-if="visual === 'sky'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="os-glow" cx="50%" cy="48%" r="62%">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24" />
          <stop offset="55%" stop-color="var(--accent-2)" stop-opacity="0.10" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
        <clipPath id="os-clip"><circle cx="160" cy="74" r="50" /></clipPath>
      </defs>
      <rect width="320" height="150" fill="url(#os-glow)" />
      <g class="pv-stars" fill="rgba(230,241,255,0.85)">
        <circle cx="24" cy="24" r="1.1" />
        <circle cx="58" cy="42" r="0.8" opacity="0.65" />
        <circle cx="82" cy="18" r="0.9" opacity="0.75" />
        <circle cx="262" cy="24" r="1.2" />
        <circle cx="292" cy="54" r="0.9" opacity="0.7" />
        <circle cx="282" cy="118" r="1" opacity="0.7" />
        <circle cx="42" cy="118" r="0.9" opacity="0.6" />
        <circle cx="212" cy="14" r="0.8" opacity="0.55" />
        <circle cx="302" cy="92" r="0.8" opacity="0.6" />
        <circle cx="18" cy="78" r="0.8" opacity="0.55" />
      </g>
      <g class="pv-orbit" fill="none">
        <circle cx="160" cy="74" r="50" stroke="var(--accent)" stroke-opacity="0.55" />
        <ellipse cx="160" cy="74" rx="50" ry="17" stroke="var(--accent-2)" stroke-opacity="0.38" />
        <ellipse cx="160" cy="74" rx="21" ry="50" stroke="var(--accent-2)" stroke-opacity="0.3" />
      </g>
      <g clip-path="url(#os-clip)">
        <g class="pv-flow" fill="none" stroke="var(--accent-bright)" stroke-opacity="0.6" stroke-width="0.9">
          <path d="M126 56 L140 45 L154 55 L168 48 L176 62 L190 69" />
          <path d="M140 45 L134 66 L154 55" />
        </g>
        <g fill="var(--accent-bright)">
          <circle class="pv-twinkle" cx="126" cy="56" r="1.6" />
          <circle class="pv-twinkle" cx="140" cy="45" r="1.8" />
          <circle class="pv-twinkle" cx="134" cy="66" r="1.4" />
          <circle class="pv-twinkle" cx="154" cy="55" r="1.7" />
          <circle class="pv-twinkle" cx="168" cy="48" r="1.5" />
          <circle class="pv-twinkle" cx="176" cy="62" r="1.4" />
          <circle class="pv-twinkle" cx="190" cy="69" r="1.6" />
        </g>
        <!-- Saturn with rings -->
        <g class="pv-node">
          <ellipse cx="194" cy="90" rx="8.5" ry="2.8" fill="none" stroke="var(--accent-3)" stroke-width="1" />
          <circle cx="194" cy="90" r="4" fill="var(--accent-3)" fill-opacity="0.72" />
        </g>
        <!-- Moon -->
        <circle class="pv-twinkle" cx="126" cy="86" r="3.4" fill="#e6f1ff" fill-opacity="0.82" />
      </g>
      <!-- local horizon + cardinal points -->
      <path d="M98 110 H222" stroke="rgba(148,178,255,0.45)" stroke-dasharray="3 4" />
      <g font-family="monospace" font-size="7" fill="rgba(147,161,184,0.9)" text-anchor="middle">
        <text x="106" y="121">W</text>
        <text x="142" y="121">N</text>
        <text x="178" y="121">E</text>
        <text x="216" y="121">S</text>
      </g>
      <!-- floating object labels -->
      <g font-family="monospace" font-size="7.5">
        <line x1="194" y1="84" x2="210" y2="70" stroke="var(--accent-3)" stroke-opacity="0.5" />
        <rect x="208" y="58" width="50" height="14" rx="7" fill="rgba(5,7,13,0.78)" stroke="var(--accent-3)" stroke-opacity="0.55" />
        <text x="233" y="67.5" text-anchor="middle" fill="#c9d6ea">Saturn</text>
        <line x1="124" y1="84" x2="106" y2="68" stroke="rgba(148,178,255,0.45)" />
        <rect x="60" y="54" width="46" height="14" rx="7" fill="rgba(5,7,13,0.78)" stroke="rgba(148,178,255,0.45)" />
        <text x="83" y="63.5" text-anchor="middle" fill="#c9d6ea">Moon</text>
      </g>
      <!-- gaze reticle -->
      <g class="pv-twinkle" stroke="var(--accent-bright)" stroke-opacity="0.75" fill="none">
        <circle cx="160" cy="74" r="6" />
        <path d="M160 64 V67 M160 81 V84 M150 74 H153 M167 74 H170" />
      </g>
      <text x="14" y="131" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">360° sky · cardboard vr · ar</text>
    </svg>

    <!-- lotus : amazing-vr — native Android Vulkan instrument -->
    <svg v-else-if="visual === 'lotus'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="av-glow" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32" />
          <stop offset="55%" stop-color="var(--accent-2)" stop-opacity="0.12" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
        <path id="av-petal-o" d="M160 70 C 142 52 144 34 160 22 C 176 34 178 52 160 70 Z" />
        <path id="av-petal-i" d="M160 70 C 152 59 152 45 160 35 C 168 45 168 59 160 70 Z" />
      </defs>
      <rect width="320" height="150" fill="url(#av-glow)" />

      <!-- stereo VR eye panels -->
      <g>
        <rect class="av-lens" x="16" y="38" width="52" height="64" rx="9" />
        <circle class="av-lens-ring" cx="42" cy="70" r="20" />
        <circle class="av-lens-ring" cx="42" cy="70" r="12" stroke-dasharray="2 3" />
        <circle class="av-lens-core" cx="42" cy="70" r="5" />
        <path d="M42 56 V62 M42 78 V84 M28 70 H34 M50 70 H56" fill="none" stroke="var(--accent-bright)" stroke-opacity="0.7" />
        <text x="24" y="49" class="av-tag">L</text>
      </g>
      <g>
        <rect class="av-lens" x="252" y="38" width="52" height="64" rx="9" />
        <circle class="av-lens-ring" cx="278" cy="70" r="20" />
        <circle class="av-lens-ring" cx="278" cy="70" r="12" stroke-dasharray="2 3" />
        <circle class="av-lens-core" cx="278" cy="70" r="5" />
        <path d="M278 56 V62 M278 78 V84 M264 70 H270 M286 70 H292" fill="none" stroke="var(--accent-bright)" stroke-opacity="0.7" />
        <text x="294" y="49" class="av-tag" text-anchor="end">R</text>
      </g>

      <!-- gyro / motion signals feeding the mandala -->
      <g class="pv-flow" fill="none" stroke="var(--accent-3)" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="2 4">
        <path d="M68 54 C 84 48 90 42 102 40" />
        <path d="M252 54 C 236 48 230 42 218 40" />
        <path d="M68 86 C 84 92 90 98 102 100" />
        <path d="M252 86 C 236 92 230 98 218 100" />
      </g>
      <g fill="var(--accent-3)">
        <circle class="pv-twinkle" cx="68" cy="54" r="1.9" />
        <circle class="pv-twinkle" cx="252" cy="54" r="1.9" />
        <circle class="pv-twinkle" cx="68" cy="86" r="1.9" />
        <circle class="pv-twinkle" cx="252" cy="86" r="1.9" />
      </g>

      <!-- orbit rings -->
      <g class="pv-orbit" fill="none">
        <circle cx="160" cy="70" r="55" stroke="var(--accent)" stroke-opacity="0.4" stroke-dasharray="3 5" />
        <ellipse cx="160" cy="70" rx="64" ry="60" stroke="var(--accent-2)" stroke-opacity="0.28" />
      </g>

      <!-- lotus mandala: 8 outer + 8 inner petals (Lotus Mandala core effect) -->
      <g class="pv-spin-slow">
        <g class="av-petal-o">
          <use href="#av-petal-o" />
          <use href="#av-petal-o" transform="rotate(45 160 70)" />
          <use href="#av-petal-o" transform="rotate(90 160 70)" />
          <use href="#av-petal-o" transform="rotate(135 160 70)" />
          <use href="#av-petal-o" transform="rotate(180 160 70)" />
          <use href="#av-petal-o" transform="rotate(225 160 70)" />
          <use href="#av-petal-o" transform="rotate(270 160 70)" />
          <use href="#av-petal-o" transform="rotate(315 160 70)" />
        </g>
        <g class="av-petal-i" transform="rotate(22.5 160 70)">
          <use href="#av-petal-i" />
          <use href="#av-petal-i" transform="rotate(45 160 70)" />
          <use href="#av-petal-i" transform="rotate(90 160 70)" />
          <use href="#av-petal-i" transform="rotate(135 160 70)" />
          <use href="#av-petal-i" transform="rotate(180 160 70)" />
          <use href="#av-petal-i" transform="rotate(225 160 70)" />
          <use href="#av-petal-i" transform="rotate(270 160 70)" />
          <use href="#av-petal-i" transform="rotate(315 160 70)" />
        </g>
      </g>

      <!-- crystal heart -->
      <g>
        <circle class="av-halo" cx="160" cy="70" r="13" />
        <circle class="av-core" cx="160" cy="70" r="6" />
        <circle cx="160" cy="70" r="2.4" fill="#e6f1ff" />
      </g>

      <g class="av-label">
        <text x="14" y="14">amazing-vr · gyro</text>
        <text x="306" y="14" text-anchor="end">android · vulkan 1.1</text>
      </g>
      <text x="160" y="145" text-anchor="middle" class="av-caption">17 effects · stereo vr · 360° / fulldome</text>
    </svg>

    <!-- space : infinity-edge-web — XNA 2013 game ported to WebGL2 -->
    <svg v-else-if="visual === 'space'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <g class="pv-stars" fill="rgba(230,241,255,0.85)">
        <circle cx="30" cy="26" r="1.1" />
        <circle cx="74" cy="16" r="0.8" opacity="0.65" />
        <circle cx="118" cy="34" r="1" opacity="0.8" />
        <circle cx="236" cy="20" r="1.2" />
        <circle cx="284" cy="38" r="0.9" opacity="0.7" />
        <circle cx="262" cy="112" r="1" opacity="0.75" />
        <circle cx="46" cy="112" r="0.9" opacity="0.6" />
        <circle cx="198" cy="18" r="0.7" opacity="0.5" />
        <circle cx="300" cy="84" r="0.8" opacity="0.6" />
        <circle cx="16" cy="72" r="0.8" opacity="0.55" />
      </g>
      <g class="pv-orbit" fill="none">
        <circle cx="160" cy="68" r="54" stroke="var(--accent)" stroke-opacity="0.85" stroke-width="7" />
        <circle cx="160" cy="68" r="34" stroke="rgba(148,178,255,0.4)" />
        <circle cx="160" cy="68" r="19" stroke="rgba(148,178,255,0.3)" />
      </g>
      <g class="pv-ship">
        <ellipse cx="186" cy="108" rx="30" ry="8" fill="rgba(226,232,240,0.16)" />
        <ellipse cx="164" cy="112" rx="18" ry="6" fill="rgba(226,232,240,0.26)" />
        <polygon points="160,84 184,102 160,106 136,102" fill="#cbd5e1" />
        <polygon points="142,102 178,102 160,94" fill="#94a3b8" />
        <circle cx="150" cy="103" r="3.4" fill="var(--accent-2)" opacity="0.35" />
        <circle cx="170" cy="103" r="3.4" fill="var(--accent-2)" opacity="0.35" />
        <circle cx="150" cy="103" r="1.6" fill="var(--accent-2)" />
        <circle cx="170" cy="103" r="1.6" fill="var(--accent-2)" />
      </g>
      <text x="14" y="140" font-family="monospace" font-size="9" fill="rgba(147,161,184,0.9)">xna · 2013 → webgl2</text>
    </svg>

    <!-- paper : readme — offline-first Android PDF reader, FTS5 search and speech -->
    <svg v-else-if="visual === 'paper'" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pr-page" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff8e8" />
          <stop offset="1" stop-color="#eedcb8" />
        </linearGradient>
      </defs>
      <!-- stacked pages -->
      <rect x="28" y="26" width="94" height="104" rx="5" fill="rgba(246,236,214,0.16)" stroke="rgba(148,178,255,0.35)" stroke-width="0.8" transform="rotate(-4 75 78)" />
      <g transform="rotate(2 84 76)">
        <rect x="36" y="22" width="96" height="104" rx="5" fill="url(#pr-page)" />
        <path d="M114 22h18v18Z" fill="#e3c58c" />
        <rect x="46" y="36" width="48" height="5" rx="2" fill="#22314d" fill-opacity="0.82" />
        <rect x="46" y="47" width="68" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="46" y="53" width="62" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="46" y="59" width="66" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="46" y="65" width="54" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="44" y="74" width="72" height="8" rx="2" fill="var(--accent-2)" fill-opacity="0.45" />
        <rect x="46" y="87" width="66" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="46" y="93" width="60" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="46" y="99" width="64" height="2.4" rx="1" fill="#22314d" fill-opacity="0.25" />
        <rect x="44" y="108" width="44" height="8" rx="2" fill="var(--accent)" fill-opacity="0.55" />
      </g>
      <!-- speech badge + waves -->
      <g class="pr-pulse">
        <circle cx="212" cy="58" r="21" fill="var(--accent-2)" fill-opacity="0.16" stroke="var(--accent-2)" stroke-opacity="0.7" />
        <path d="M207 50v16l13-8Z" fill="var(--accent-2-bright)" />
        <path d="M240 50c4.5 4.5 4.5 11.5 0 16M247 44c8 8 8 20 0 28" fill="none" stroke="var(--accent-2)" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.8" />
      </g>
      <!-- search -->
      <g>
        <rect x="176" y="94" width="118" height="22" rx="11" fill="rgba(5,7,13,0.7)" stroke="rgba(148,178,255,0.35)" />
        <circle cx="191" cy="104" r="4.2" fill="none" stroke="var(--accent)" stroke-width="1.4" />
        <path d="M194.2 107.2l4 4" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" />
        <text x="204" y="107.5" class="pr-search-text">fts5 · 27 ms</text>
      </g>
      <g>
        <rect x="176" y="122" width="72" height="16" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(148,178,255,0.25)" />
        <text x="184" y="133" class="pr-chip">pt-PT → en-GB</text>
        <rect x="254" y="122" width="42" height="16" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(148,178,255,0.25)" />
        <text x="262" y="133" class="pr-chip">FTS5</text>
      </g>
      <g class="pr-label">
        <text x="14" y="14">readme · pdf reader</text>
        <text x="306" y="14" text-anchor="end">android · compose</text>
      </g>
      <text x="160" y="145" text-anchor="middle" class="pr-caption">pdfium · pdfbox · ocr · fts5 · tts</text>
    </svg>

    <div class="scan" aria-hidden="true"></div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({ visual: { type: String, default: 'grid' } })

// The Matrix rain gets its symbols replaced while the CSS animation scrolls
// them. Only the matrix variant starts this timer.
const matrixSvg = ref(null)
let matrixTimer = 0
const matrixGlyphs = ['ﾊ', 'ﾐ', 'ﾋ', 'ｰ', 'ｳ', 'ｼ', 'ﾅ', 'ﾓ', 'ﾂ', 'ﾃ', 'ｷ', 'ｸ', '0', '1', '7', '4']

function mutateMatrix() {
  const glyphs = matrixSvg.value?.querySelectorAll('.pv-rain text')
  if (!glyphs?.length) return
  for (const glyph of glyphs) {
    if (Math.random() < 0.38) {
      glyph.textContent = matrixGlyphs[Math.floor(Math.random() * matrixGlyphs.length)]
    }
  }
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (props.visual === 'matrix' && !reduced) {
    matrixTimer = window.setInterval(mutateMatrix, 140)
  }
})
onBeforeUnmount(() => window.clearInterval(matrixTimer))
</script>

<style scoped>
.visual {
  position: relative;
  height: 150px;
  overflow: hidden;
  content-visibility: auto;
  background:
    linear-gradient(rgba(148,178,255,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,178,255,0.06) 1px, transparent 1px),
    radial-gradient(320px 150px at 30% 20%, var(--accent-glow), transparent 70%),
    #070b14;
  background-size: 22px 22px, 22px 22px, cover, cover;
  border-bottom: 1px solid var(--line);
}
.visual svg { width: 100%; height: 100%; display: block; }
.visual::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 68%);
  opacity: calc(0.08 + var(--energy, 0) * 0.22);
  transform: scale(calc(0.9 + var(--kick, 0) * 0.16));
  transition: opacity 70ms linear, transform 70ms linear;
}
.scan {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background: linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--accent) 8%, transparent) 50%, transparent 100%);
  background-size: 100% 46px;
}
.v-wireframe { box-shadow: inset 0 0 60px color-mix(in srgb, var(--accent) 8%, transparent); }
.v-octree { box-shadow: inset 0 0 60px color-mix(in srgb, var(--accent) 8%, transparent); }
.v-lotus { box-shadow: inset 0 0 60px color-mix(in srgb, var(--accent) 8%, transparent); }

/* paper : readme — offline-first Android PDF reader, FTS5 search and speech */
.pr-label { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.95); }
.pr-caption { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.9); }
.pr-search-text { font-family: monospace; font-size: 8px; fill: rgba(230,241,255,0.92); }
.pr-chip { font-family: monospace; font-size: 6.5px; fill: var(--accent-bright); fill-opacity: 0.9; }
.pr-pulse { transform-origin: 212px 58px; animation: pv-rings calc(var(--motion-speed, 2.4s) * 2.2) ease-in-out infinite; }

/* lotus : amazing-vr — native Vulkan instrument, stereo VR and lotus mandala */
.av-lens { fill: rgba(5,7,13,0.78); stroke: var(--accent); stroke-opacity: 0.55; stroke-width: 1; }
.av-lens-ring { fill: none; stroke: var(--accent-3); stroke-opacity: 0.6; stroke-width: 0.9; }
.av-lens-core { fill: var(--accent-3); fill-opacity: 0.85; }
.av-petal-o use { fill: var(--accent); fill-opacity: 0.11; stroke: var(--accent-bright); stroke-opacity: 0.62; stroke-width: 0.9; }
.av-petal-i use { fill: var(--accent-2); fill-opacity: 0.18; stroke: var(--accent-2-bright); stroke-opacity: 0.78; stroke-width: 0.8; }
.av-halo { fill: var(--accent-2); fill-opacity: 0.2; }
.av-core { fill: var(--accent-2-bright); fill-opacity: 0.9; }
.av-label { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.95); }
.av-tag { font-family: monospace; font-size: 6.5px; fill: var(--accent-bright); fill-opacity: 0.85; }
.av-caption { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.9); }

/* octree : adaptive SDF octree + surface-nets dual */
.oct-solid { fill: var(--accent); fill-opacity: 0.10; }
.oct-solid-cells { fill: var(--accent); fill-opacity: 0.055; }
.oct-grid { fill: none; stroke: rgba(148,178,255,0.28); stroke-width: 0.7; }
.oct-frame { fill: none; stroke: rgba(148,178,255,0.4); stroke-width: 0.8; }
.oct-sdf-halo { fill: none; stroke: var(--accent); stroke-opacity: 0.18; stroke-width: 5; stroke-linecap: round; }
.oct-sdf { fill: none; stroke: var(--accent-bright); stroke-width: 1.6; stroke-linecap: round; }
.oct-dual-halo { fill: none; stroke: var(--warn); stroke-opacity: 0.22; stroke-width: 3.4; stroke-linecap: round; }
.oct-dual { fill: none; stroke: var(--warn); stroke-width: 1.1; stroke-linecap: round; }
.oct-dual-dot { fill: var(--warn); }
.oct-hi { fill: var(--accent-4); fill-opacity: 0.06; stroke: var(--accent-4-bright); stroke-width: 1; stroke-dasharray: 2.5 2; }
.oct-neg { fill: var(--accent); }
.oct-pos { fill: #070b14; stroke: var(--accent-4); stroke-width: 1; }
.oct-label { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.95); }
.oct-small { font-size: 7.5px; }
.oct-empty { fill: var(--accent-4); }
.oct-solid-text { fill: var(--accent-3); }
.oct-surface { fill: var(--accent-bright); }
.oct-cube-hidden { fill: none; stroke: rgba(148,178,255,0.18); stroke-width: 0.7; stroke-dasharray: 2 2; }
.oct-cube { fill: none; stroke: rgba(148,178,255,0.5); stroke-width: 0.8; }
.oct-plane { fill: var(--accent); fill-opacity: 0.13; stroke: var(--accent); stroke-width: 1; }
.oct-cross { fill: var(--accent-2-bright); }
.oct-qef-ring { fill: none; stroke: var(--warn); stroke-opacity: 0.35; stroke-width: 0.8; }
.oct-qef { fill: var(--warn); }
.oct-normal { stroke: var(--warn); stroke-opacity: 0.8; stroke-width: 0.9; fill: none; }
.oct-normal-tip { fill: var(--warn); fill-opacity: 0.9; }
.oct-tiny { font-family: monospace; font-size: 7px; }
.oct-qef-text { fill: var(--warn); }
.oct-caption { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.9); }
.oct-corner-text { fill: var(--accent-4); }

/* sdf-compress : adaptive SDF -> learned symbols -> progressive LODs */
.sc-frame { fill: rgba(5,7,13,0.65); stroke: var(--line-strong); stroke-width: 1; }
.sc-grid { fill: none; stroke: rgba(148,178,255,0.22); stroke-width: 0.6; }
.sc-contour-halo { fill: var(--accent); fill-opacity: 0.06; stroke: var(--accent); stroke-opacity: 0.22; stroke-width: 4; stroke-linejoin: round; }
.sc-contour { fill: none; stroke: var(--accent-bright); stroke-width: 1.6; stroke-linejoin: round; }
.sc-hi { fill: var(--accent-4); fill-opacity: 0.08; stroke: var(--accent-4-bright); stroke-width: 0.9; stroke-dasharray: 2.5 2; }
.sc-neg { fill: var(--accent); }
.sc-pos { fill: #070b14; stroke: var(--accent-4); stroke-width: 1; }
.sc-node { fill: var(--accent-bright); }
.sc-card { fill: rgba(5,7,13,0.55); stroke: rgba(148,178,255,0.35); stroke-width: 1; }
.sc-sym { stroke: var(--accent-bright); stroke-opacity: 0.45; stroke-width: 0.8; }
.sc-symbols .sc-sym:nth-child(3n+1) { fill: var(--accent); fill-opacity: 0.14; }
.sc-symbols .sc-sym:nth-child(3n+2) { fill: var(--accent-3); fill-opacity: 0.13; }
.sc-symbols .sc-sym:nth-child(3n) { fill: var(--accent-4); fill-opacity: 0.13; }
.sc-symbols .sc-sym:nth-child(5) { fill: var(--accent-bright); fill-opacity: 0.3; stroke: var(--accent-bright); stroke-opacity: 0.8; }
.sc-bar-track { fill: rgba(148,178,255,0.12); }
.sc-bar-fill { fill: var(--accent-3); fill-opacity: 0.75; transform-box: fill-box; transform-origin: left center; }
.sc-bar-final { fill: var(--accent-bright); fill-opacity: 0.95; }
.sc-lod-label { font-family: monospace; font-size: 6.5px; fill: rgba(147,161,184,0.95); }
.sc-tiny { font-family: monospace; font-size: 6.8px; fill: rgba(147,161,184,0.92); }
.sc-label { font-family: monospace; font-size: 7.5px; fill: rgba(230,241,255,0.88); }
.sc-caption { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.9); }

/* timeline : project reports timeline, filters and PDF preview */
.tl-bar { fill: rgba(5,7,13,0.75); stroke: rgba(148,178,255,0.35); stroke-width: 0.9; }
.tl-search { fill: rgba(148,178,255,0.07); stroke: rgba(148,178,255,0.28); stroke-width: 0.7; }
.tl-chip { fill: rgba(148,178,255,0.06); stroke: rgba(148,178,255,0.22); stroke-width: 0.7; }
.tl-chip-active { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); stroke-opacity: 0.7; }
.tl-ui-text { font-family: monospace; font-size: 6px; fill: rgba(147,161,184,0.95); }
.tl-chip-text { font-size: 5.4px; }
.tl-chip-active-text { fill: var(--accent-bright); }
.tl-rail { fill: none; stroke: rgba(148,178,255,0.35); stroke-width: 1; stroke-dasharray: 2 3; }
.tl-date { font-family: monospace; font-size: 6px; fill: rgba(147,161,184,0.9); }
.tl-card { fill: rgba(13,19,32,0.9); stroke: rgba(148,178,255,0.32); stroke-width: 0.8; }
.tl-line-strong { fill: rgba(230,241,255,0.68); }
.tl-line { fill: rgba(147,161,184,0.34); }
.tl-pdf { fill: var(--accent); fill-opacity: 0.13; stroke: var(--accent); stroke-opacity: 0.6; stroke-width: 0.8; }
.tl-pdf-text { font-family: monospace; font-size: 5px; font-weight: 700; fill: var(--accent-bright); }
.tl-page { fill: #0d1626; stroke: rgba(148,178,255,0.42); stroke-width: 0.8; }
.tl-page-back { fill: rgba(13,19,32,0.55); stroke: rgba(148,178,255,0.22); }
.tl-page-mid { fill: rgba(13,19,32,0.78); stroke: rgba(148,178,255,0.3); }
.tl-fold { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.5; stroke-width: 0.6; }
.tl-pdf-big { font-family: monospace; font-size: 8px; font-weight: 700; fill: var(--accent-bright); }
.tl-badge { fill: var(--accent-3); fill-opacity: 0.18; stroke: var(--accent-3); stroke-opacity: 0.6; stroke-width: 0.6; }
.tl-badge-text { font-family: monospace; font-size: 4.8px; fill: var(--accent-3-bright); }
.tl-tag { fill: rgba(148,178,255,0.08); stroke: rgba(148,178,255,0.3); stroke-width: 0.6; }
.tl-caption { font-family: monospace; font-size: 8px; fill: rgba(147,161,184,0.9); }

/* Every shape below gets its own music-driven motion. */
.pv-tri,
.pv-node,
.pv-nodes circle,
.pv-smoke-glow,
.pv-smoke-rings,
.pv-terrain,
.pv-grid,
.pv-cube,
.pv-wobble,
.pv-steam,
.pv-card,
.pv-signal,
.pv-blend,
.pv-blend-box,
.pv-orbit,
.pv-sphere,
.pv-spin-slow,
.pv-spiral,
.pv-spin-fast,
.pv-ripple,
.pv-drop,
.pv-stars,
.pv-ship,
.pv-rings,
.pv-tile,
.pv-sine,
.pv-waves,
.pv-rain text {
  transform-box: fill-box;
  transform-origin: center;
}
.pv-bars rect {
  transform-box: fill-box;
  transform-origin: center bottom;
}

@media (prefers-reduced-motion: no-preference) {
  .visual svg {
    transform-origin: 50% 50%;
    animation: pv-breathe calc(var(--motion-speed, 2.4s) * 3.2) ease-in-out infinite alternate;
  }
  .scan {
    animation: pv-scan calc(var(--motion-speed, 2.4s) * 2.6) linear infinite;
  }
  .eq {
    animation: eq calc(var(--motion-speed, 2.4s) * 0.8) ease-in-out infinite alternate;
  }

  .pv-tri {
    animation: pv-float-y calc(var(--motion-speed, 2.4s) * 2.6) ease-in-out infinite alternate;
  }
  .pv-tri:nth-of-type(2) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.7); }
  .pv-tri:nth-of-type(3) { animation-delay: calc(var(--motion-speed, 2.4s) * -1.3); }

  .pv-node {
    animation: pv-node-pop calc(var(--motion-speed, 2.4s) * 1.6) ease-in-out infinite;
  }
  .pv-nodes circle {
    animation: pv-node-pop calc(var(--motion-speed, 2.4s) * 2) ease-in-out infinite;
  }
  .pv-nodes circle:nth-child(2n) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.7); }
  .pv-nodes circle:nth-child(3n) { animation-delay: calc(var(--motion-speed, 2.4s) * -1.1); }

  .pv-flow path {
    stroke-dasharray: 4 6;
    animation: pv-flow calc(var(--motion-speed, 2.4s) * 2) linear infinite;
  }

  .pv-smoke-glow {
    animation: pv-smoke-glow calc(var(--motion-speed, 2.4s) * 4) ease-in-out infinite alternate;
  }
  .pv-smoke-glow:nth-of-type(2) { animation-delay: calc(var(--motion-speed, 2.4s) * -1.8); }
  .pv-smoke-rings {
    animation: pv-float-y calc(var(--motion-speed, 2.4s) * 3.4) ease-in-out infinite alternate;
  }

  .pv-terrain {
    transform-origin: center bottom;
    animation: pv-terrain calc(var(--motion-speed, 2.4s) * 3.6) ease-in-out infinite alternate;
  }
  .pv-grid {
    animation: pv-float-x calc(var(--motion-speed, 2.4s) * 5) ease-in-out infinite alternate;
  }

  .pv-cursor { animation: pv-blink 1s steps(2, jump-none) infinite; }

  .pv-sine {
    animation: pv-sine calc(var(--motion-speed, 2.4s) * 3.6) ease-in-out infinite alternate;
  }
  .pv-sine-alt {
    animation-direction: alternate-reverse;
    animation-delay: calc(var(--motion-speed, 2.4s) * -1.2);
  }
  .pv-waves {
    animation: pv-sine calc(var(--motion-speed, 2.4s) * 3.2) ease-in-out infinite alternate;
  }

  .pv-bars rect {
    animation: pv-bar calc(var(--motion-speed, 2.4s) * 1.2) ease-in-out infinite alternate;
  }
  .pv-bars rect:nth-child(2n) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.4); }
  .pv-bars rect:nth-child(3n) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.8); }

  .pv-cube {
    animation: pv-cube calc(var(--motion-speed, 2.4s) * 3.4) ease-in-out infinite alternate;
  }
  .pv-wobble {
    animation: pv-wobble calc(var(--motion-speed, 2.4s) * 2.8) ease-in-out infinite alternate;
  }
  .pv-steam {
    animation: pv-steam calc(var(--motion-speed, 2.4s) * 2.6) ease-in-out infinite;
  }

  .pv-card {
    animation: pv-card calc(var(--motion-speed, 2.4s) * 2.8) ease-in-out infinite alternate;
  }
  .pv-card-a { animation-delay: calc(var(--motion-speed, 2.4s) * -0.4); }
  .pv-card-b { animation-delay: calc(var(--motion-speed, 2.4s) * -0.9); }
  .pv-card-c { animation-delay: calc(var(--motion-speed, 2.4s) * -1.4); }

  .pv-signal {
    animation: pv-signal calc(var(--motion-speed, 2.4s) * 1.6) ease-in-out infinite;
  }

  .pv-rain text {
    animation: pv-rain calc(var(--motion-speed, 2.4s) * 2.4) linear infinite;
  }
  .pv-rain text:nth-child(2n) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.6); }
  .pv-rain text:nth-child(3n) { animation-delay: calc(var(--motion-speed, 2.4s) * -1.2); }
  .pv-rain:nth-of-type(2) text { animation-duration: calc(var(--motion-speed, 2.4s) * 3.2); }
  .pv-rain:nth-of-type(3) text { animation-duration: calc(var(--motion-speed, 2.4s) * 4.1); }

  .pv-blend {
    animation: pv-float-x calc(var(--motion-speed, 2.4s) * 2.6) ease-in-out infinite alternate;
  }
  .pv-blend-box {
    animation: pv-node-pop calc(var(--motion-speed, 2.4s) * 2) ease-in-out infinite;
  }

  .pv-orbit {
    animation: pv-orbit calc(var(--motion-speed, 2.4s) * 3.2) ease-in-out infinite alternate;
  }
  .pv-spin-slow,
  .pv-sphere,
  .pv-spiral,
  .pv-spin-fast {
    animation: pv-spin linear infinite;
  }
  .pv-spin-slow { animation-duration: calc(var(--motion-speed, 2.4s) * 16); }
  .pv-sphere { animation-duration: calc(var(--motion-speed, 2.4s) * 22); }
  .pv-spiral { animation-duration: calc(var(--motion-speed, 2.4s) * 14); animation-direction: reverse; }
  .pv-spin-fast { animation-duration: calc(var(--motion-speed, 2.4s) * 8); }

  .pv-rings {
    animation: pv-rings calc(var(--motion-speed, 2.4s) * 2.6) ease-in-out infinite;
  }
  .pv-ripple {
    animation: pv-ripple calc(var(--motion-speed, 2.4s) * 2.4) ease-out infinite;
  }
  .pv-drop {
    animation: pv-drop calc(var(--motion-speed, 2.4s) * 2) ease-in infinite;
  }
  .pv-stars {
    animation: pv-stars calc(var(--motion-speed, 2.4s) * 3.2) ease-in-out infinite alternate;
  }
  .pv-ship {
    animation: pv-ship calc(var(--motion-speed, 2.4s) * 3) ease-in-out infinite alternate;
  }
  .pv-twinkle {
    animation: pv-twinkle calc(var(--motion-speed, 2.4s) * 1.8) ease-in-out infinite;
  }
  .pv-tile {
    animation: pv-tile calc(var(--motion-speed, 2.4s) * 2.8) ease-in-out infinite alternate;
  }
  .pv-tile:nth-child(2n) { animation-delay: calc(var(--motion-speed, 2.4s) * -0.9); }
  .pv-tile:nth-child(3n) { animation-delay: calc(var(--motion-speed, 2.4s) * -1.5); }

  .sc-bar-fill {
    animation: sc-bar calc(var(--motion-speed, 2.4s) * 1.8) ease-in-out infinite alternate;
  }
  .sc-bar-final { animation-delay: calc(var(--motion-speed, 2.4s) * -1.1); }
}

@keyframes pv-breathe {
  from { transform: scale(1); }
  to { transform: scale(1.014); }
}
@keyframes pv-scan {
  from { background-position: 0 0; }
  to { background-position: 0 46px; }
}
@keyframes eq { from { transform: scaleY(0.85); } to { transform: scaleY(1.08); } }
@keyframes pv-float-x {
  from { translate: -3px 0; }
  to { translate: 3px 0; }
}
@keyframes pv-float-y {
  from { translate: 0 1px; }
  to { translate: 0 -3px; }
}
@keyframes pv-node-pop {
  0%, 100% { scale: 1; opacity: 0.65; }
  50% { scale: calc(1.12 + var(--kick, 0) * 0.3); opacity: 1; }
}
@keyframes pv-flow {
  to { stroke-dashoffset: -20; }
}
@keyframes pv-smoke-glow {
  from { scale: 0.97; opacity: 0.55; }
  to { scale: calc(1.03 + var(--kick, 0) * 0.04); opacity: 1; }
}
@keyframes pv-terrain {
  from { scale: 1.04 1; translate: -3px 1px; }
  to { scale: 1.04 1; translate: 3px -2px; }
}
@keyframes pv-blink {
  50% { opacity: 0; }
}
@keyframes pv-sine {
  from { translate: -4px 0; }
  to { translate: 4px 0; }
}
@keyframes pv-bar {
  from { scale: 1 0.45; }
  to { scale: 1 calc(0.82 + var(--kick, 0) * 0.45); }
}
@keyframes pv-cube {
  from { translate: 0 1px; rotate: -1deg; }
  to { translate: 2px -3px; rotate: 2deg; }
}
@keyframes pv-wobble {
  from { rotate: -1.5deg; }
  to { rotate: 1.5deg; }
}
@keyframes pv-steam {
  0% { translate: 0 2px; opacity: 0.25; }
  55% { opacity: 0.9; }
  100% { translate: 0 -7px; opacity: 0; }
}
@keyframes pv-card {
  from { translate: 0 3px; rotate: -3deg; scale: 0.96 1; }
  to { translate: 0 -3px; rotate: 3deg; scale: 1.04 1; }
}
@keyframes pv-signal {
  0%, 100% { scale: 0.94; opacity: 0.45; }
  50% { scale: calc(1.06 + var(--snare, 0) * 0.1); opacity: 1; }
}
@keyframes pv-rain {
  0% { translate: 0 -16px; opacity: 0; }
  16%, 82% { opacity: 1; }
  100% { translate: 0 22px; opacity: 0; }
}
@keyframes pv-orbit {
  from { scale: 0.97; }
  to { scale: calc(1.03 + var(--kick, 0) * 0.03); }
}
@keyframes pv-spin {
  to { rotate: 360deg; }
}
@keyframes pv-rings {
  0%, 100% { scale: 0.96; opacity: 0.65; }
  50% { scale: calc(1.04 + var(--kick, 0) * 0.05); opacity: 1; }
}
@keyframes pv-ripple {
  0% { scale: 0.9; opacity: 0.9; }
  100% { scale: calc(1.14 + var(--kick, 0) * 0.08); opacity: 0; }
}
@keyframes pv-drop {
  0% { translate: 0 -10px; opacity: 0; }
  20% { opacity: 1; }
  100% { translate: 0 18px; opacity: 0; }
}
@keyframes pv-stars {
  from { opacity: 0.4; translate: 0 0; }
  to { opacity: 1; translate: 0 -2px; }
}
@keyframes pv-ship {
  from { translate: -5px 2px; rotate: -3deg; }
  to { translate: 5px -2px; rotate: 3deg; }
}
@keyframes pv-twinkle {
  0%, 100% { opacity: 0.35; }
  50% { opacity: calc(0.7 + var(--snare, 0) * 0.3); }
}
@keyframes pv-tile {
  from { translate: 0 1px; opacity: 0.72; }
  to { translate: 0 -2px; opacity: 1; }
}
@keyframes sc-bar {
  from { scale: 0.72 1; opacity: 0.72; }
  to { scale: 1 1; opacity: 1; }
}
</style>
