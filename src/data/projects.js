// Central project catalogue. Cards are rendered dynamically from this file.
// Keep descriptions conservative: only what can be inferred from the repo
// name / brief, without inventing private implementation details.
// created / updated (ISO dates) mirror each repo's GitHub created_at / pushed_at;
// they are the fallback date stamps when the live GitHub API is unreachable.
// Human-readable text is localized as { en, pt } and resolved with localize().

export const GITHUB_USER = 'hdlopesrocha'
export const GITHUB_PROFILE = 'https://github.com/hdlopesrocha'

export const CATEGORIES = {
  graphics: { label: { en: 'Graphics', pt: 'Gráficos' }, class: 'cat-graphics' },
  ai: { label: { en: 'AI', pt: 'IA' }, class: 'cat-ai' },
  vr: { label: { en: 'VR', pt: 'VR' }, class: 'cat-vr' },
  web: { label: { en: 'Web', pt: 'Web' }, class: 'cat-web' },
  hardware: { label: { en: 'Hardware', pt: 'Hardware' }, class: 'cat-hardware' },
  mobile: { label: { en: 'Mobile', pt: 'Móvel' }, class: 'cat-mobile' },
  thesis: { label: { en: 'Thesis', pt: 'Tese' }, class: 'cat-thesis' },
  experimental: { label: { en: 'Experimental', pt: 'Experimental' }, class: 'cat-experimental' }
}

export const projects = [
  {
    name: 'vulkan-engine',
    repo: 'vulkan-engine',
    url: 'https://github.com/hdlopesrocha/vulkan-engine',
    description: {
      en: 'Flagship C++23 Vulkan engine: octree SDF raymarched terrain and water, true raymarched displacement, procedural CSG materials and texture studio, dynamic weather, real-world Lisbon and Madeira scenes, procedural human anatomy, locomotion, social interaction, voice and speech, and a headless agent API.',
      pt: 'Motor Vulkan principal em C++23: terreno e água ray-marched por octree SDF, deslocamento real ray-marched, materiais CSG procedurais e estúdio de texturas, clima dinâmico, cenas reais de Lisboa e Madeira, anatomia humana procedural, locomoção, interacção social, voz e fala, e uma API de agente headless.'
    },
    longDescription: {
      en: 'Flagship C++23 engine built on modern Vulkan with runtime 1.4/1.3 feature detection. Terrain and water are ray-marched from an octree SDF with true raymarched displacement, LOD-locked SDF sun shadows and no shadow maps; rasterization adds instanced vegetation, effects and a shared ImGui/editor layer. Scenes span procedural and real-world worlds including Lisbon and Madeira, dynamic materials, weather and seasons, volumetric clouds, aurora, a full SDF primitive library, font-to-SDF 3D text, a GPU Procedural SDF Texture Studio, surface-following texture mapping, procedural human anatomy, locomotion, object interaction, social nonverbal communication and voice/speech lip synchronization, and a headless HTTP/WebSocket agent server for live scene control.',
      pt: 'Motor principal em C++23 construído sobre Vulkan moderno com detecção de funcionalidades 1.4/1.3 em runtime. Terreno e água são ray-marched a partir de um SDF octree com deslocamento real ray-marched, sombras solares SDF bloqueadas ao LOD e sem shadow maps; a rasterização acrescenta vegetação instanciada, efeitos e uma camada partilhada ImGui/editor. As cenas incluem mundos procedurais e reais como Lisboa e Madeira, materiais dinâmicos, clima e estações, nuvens volumétricas, aurora, biblioteca completa de primitivas SDF, texto 3D font-to-SDF, Procedural SDF Texture Studio na GPU, mapeamento de texturas surface-following, anatomia humana procedural, locomoção, interacção com objectos, comunicação social não verbal e voz/fala com sincronização labial, e um servidor de agente HTTP/WebSocket headless para controlo de cena em directo.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++23', 'GPU', 'Ray Tracing', 'SDF', 'Octrees', 'Procedural Terrain', 'Surface Nets', 'Compute Shaders', 'Indirect Rendering'],
    featured: true,
    primary: true,
    visual: 'octree',
    created: '2025-12-06',
    updated: '2026-12-28'
  },
  {
    name: 'sdf-compression',
    repo: 'sdf-compression',
    url: 'https://github.com/hdlopesrocha/sdf-compression',
    pages: 'https://hdlopesrocha.github.io/sdf-compression/',
    description: {
      en: 'LOD-aware hierarchical SDF compression: a Vulkan/C++20 framework with 24 GPU codecs, 13 measured research-prototype algorithms, continuous LOD interpolation, continuous-time rigid/similarity motion and an interactive viewer.',
      pt: 'Compressão SDF hierárquica com LOD: uma framework Vulkan/C++20 com 24 codecs GPU, 13 algoritmos de investigação medidos, interpolação contínua de LOD, movimento contínuo rígido/similaridade no tempo e visualizador interactivo.'
    },
    longDescription: {
      en: 'Compresses meshes into versioned .sdfc assets sphere-traced directly on the GPU, with per-region adaptive-octree LODs, 24 codecs sharing one GLSL evaluator, a Vulkan/ImGui editor, continuous LOD interpolation, a continuous-time motion ABI prototype, and a Vue 3 viewer. Includes implemented and measured prototypes for all 13 follow-on design reports (CASL, MESP, GLDCL, CPSR, HRRC, SAIT, PRDL, SDF-IR, OER, SRHP, TACP, MVT, XDF), 63 result figures, 2 GPU motion clips, raw JSON measurements and a 213-page unified PDF.',
      pt: 'Comprime malhas em activos .sdfc versionados ray-marched directamente na GPU, com LODs por região numa octree adaptativa, 24 codecs sobre um avaliador GLSL, editor Vulkan/ImGui, interpolação contínua de LOD, um protótipo de movimento contínuo no tempo e visualizador Vue 3. Inclui protótipos implementados e medidos para os 13 relatórios de concepção seguintes (CASL, MESP, GLDCL, CPSR, HRRC, SAIT, PRDL, SDF-IR, OER, SRHP, TACP, MVT, XDF), 63 figuras de resultados, 2 clipes de movimento em GPU, medições JSON em bruto e um artigo unificado de 213 páginas.',
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++20', 'GPU Compute', 'SDF', 'LOD', '24 Codecs', '13 Measured Prototypes', 'Continuous-Time Motion'],
    featured: true,
    visual: 'sdf-compress',
    created: '2026-12-18',
    updated: '2026-12-27'
  },
  {
    name: 'timeline',
    repo: 'timeline',
    url: 'https://github.com/hdlopesrocha/timeline',
    pages: 'https://hdlopesrocha.github.io/timeline/',
    description: {
      en: 'Project Reports — Timeline: local archive and Vue 3 timeline viewer for 115 PDF reports, audits, specifications, handbooks and research papers across nine projects, with search, project/category filters, ordering and an English/Portuguese interface.',
      pt: 'Project Reports — Timeline: arquivo local e visualizador em linha temporal em Vue 3 para 115 relatórios PDF, auditorias, especificações, manuais e artigos de investigação de nove projectos, com pesquisa, filtros por projecto e categoria, ordenação e interface em inglês e português.'
    },
    longDescription: {
      en: 'A static Vue 3 + Vite application indexing 115 dated PDF reports (7,021 pages) copied into reports/ without touching the originals, spanning Vulkan Engine, Road Copilot, Neural SDF, Terrain SDF Learning, PDF Reader, Infinity Edge, SDF Compression, Soccer 3D and Vibe Sessions. A JSON manifest drives a filterable timeline grouped by day; search covers titles, summaries, statuses, sources and tags, categories combine Handbook, Audit, Implementation, Specification and Research, and the English/European Portuguese (pre-AO90) interface stores the choice locally and mirrors it in the URL hash. Pushing main builds and publishes the self-contained site to GitHub Pages.',
      pt: 'Uma aplicação estática em Vue 3 + Vite que indexa 115 relatórios PDF datados (7 021 páginas) copiados para reports/ sem alterar os originais, abrangendo Vulkan Engine, Road Copilot, Neural SDF, Terrain SDF Learning, PDF Reader, Infinity Edge, SDF Compression, Soccer 3D e Vibe Sessions. Um manifesto JSON alimenta uma linha temporal filtrável agrupada por dia; a pesquisa cobre títulos, resumos, estados, fontes e etiquetas, as categorias combinam Handbook, Audit, Implementation, Specification e Research, e a interface em inglês e português europeu (pré-AO90) guarda a escolha localmente e espelha-a no hash do URL. Um push para main compila e publica o site autónomo no GitHub Pages.'
    },
    category: 'web',
    technologies: ['Vue 3', 'Vite', 'JavaScript', 'PDF Archive', 'JSON Manifest', 'Search & Filters', 'i18n', 'GitHub Pages'],
    featured: true,
    visual: 'timeline',
    created: '2026-12-27',
    updated: '2026-12-28'
  },
  {
    name: 'infinity-edge-web',
    repo: 'infinity-edge-web',
    url: 'https://github.com/hdlopesrocha/infinity-edge-web',
    pages: 'https://hdlopesrocha.github.io/infinity-edge-web/',
    apk: 'https://github.com/hdlopesrocha/infinity-edge-web/releases/latest/download/InfinityEdge-latest.apk',
    description: {
      en: 'Browser recreation of Infinity Edge (2013): the XNA 4.0 space combat game rebuilt on Vue 3 + TypeScript + raw WebGL2, with C++/WASM shared simulation, WebXR VR, Lightning wallet, multiplayer over WebRTC + Nostr rooms and a native Android Vulkan shell.',
      pt: 'Recriação no navegador do Infinity Edge (2013): o jogo de combate espacial em XNA 4.0 reconstruído em Vue 3 + TypeScript + WebGL2 puro, com simulação partilhada em C++/WASM, VR WebXR, carteira Lightning, multijogador por WebRTC + salas Nostr e app Android nativa em Vulkan.'
    },
    longDescription: {
      en: 'The 2013 Windows Phone XNA sources and compiled content-pipeline output were ported piece by piece: an XNB model converter, BasicEffect-exact GLSL shaders, XML level/menu data and original physics/AI rendered by a hand-written WebGL2 engine, with every menu painted into the GL frame. The shared C++ simulation compiles to WebAssembly and also runs as an authoritative C++17 server; browser-hosted and dedicated multiplayer rooms use WebRTC data channels with Nostr signalling, chat, voice and team selection. It also ships a native Android GameActivity/Vulkan build, WebXR VR with gaze-dwell menus, NIP-47 Lightning wallet integration with shop and bets, NIP-78 high scores, a hash-based route system and deterministic visual/e2e test tooling.',
      pt: 'Os fontes XNA de 2013 para Windows Phone e a saída compilada do pipeline de conteúdos foram portados peça a peça: conversor de modelos XNB, shaders GLSL fiéis ao BasicEffect, dados XML de níveis/menus e física/IA originais renderizados por um motor WebGL2 escrito à mão, com todos os menus desenhados no frame GL. A simulação C++ partilhada compila para WebAssembly e corre também como servidor autoritativo C++17; salas multijogador alojadas no navegador ou dedicadas usam canais de dados WebRTC com sinalização Nostr, chat, voz e selecção de equipas. Inclui ainda build Android nativa GameActivity/Vulkan, VR WebXR com cliques por fixação do olhar, carteira Lightning NIP-47 com loja e apostas, pontuações NIP-78, rotas por hash e ferramentas de testes visuais/e2e determinísticos.'
    },
    category: 'vr',
    technologies: ['WebGL2', 'GLSL', 'TypeScript', 'Vue 3', 'Vite', 'WebAssembly', 'WebRTC', 'Nostr', 'WebXR VR', 'Android', 'Lightning'],
    featured: true,
    visual: 'space',
    created: '2026-10-14',
    updated: '2026-10-17'
  },
  {
    name: 'web-gource',
    repo: 'web-gource',
    url: 'https://github.com/hdlopesrocha/web-gource',
    pages: 'https://hdlopesrocha.github.io/web-gource/',
    apk: 'https://github.com/hdlopesrocha/web-gource/releases/latest/download/WebGource-latest.apk',
    video: 'https://www.youtube.com/watch?v=qsaNWbTsbjA',
    description: {
      en: 'Browser-based WebGL reimplementation of Gource: load one or more Git repositories and watch their histories grow as an animated 3D map of lit spheres sized by file size, with author trails, duration-matched music, WebXR 6DoF VR/AR, page AR, head tracking, deterministic 60 fps video export and a native Android app.',
      pt: 'Reimplementação WebGL do Gource no navegador: carregue um ou mais repositórios Git e veja o histórico crescer num mapa 3D animado de esferas iluminadas dimensionadas pelo tamanho dos ficheiros, com trilhos de autores, música ajustada à duração, WebXR 6DoF VR/AR, AR na página, head tracking, exportação de vídeo determinística a 60 fps e app Android.'
    },
    longDescription: {
      en: 'Repository history is read in the browser from GitHub/GitLab REST APIs with two-level memory/IndexedDB caching, rate-limit budgeting and no cloning or server. An independently written Three.js renderer shows one or more projects side by side as instanced lit spheres sized by real file size, tree branches, author avatars, activity bursts, panels, minimaps and heatmaps. Includes deterministic 60 fps WebCodecs video export to WebM/VP9 or MP4/H.264 with mixed Opus/AAC background music, live capture, duration-matched MP3 uploads, WebXR immersive VR/AR with 6DoF physical locomotion and play-area boundaries, page AR camera passthrough, VR/3D spheres, gamepad and head-tracking support. A native Android WebView APK bundles the same offline web build with runtime camera/microphone permissions, rotation-vector gyroscope head tracking, gyroscope-tracked side-by-side stereo VR fallback, optional native ARCore floor-tracked AR behind the transparent scene, MP3 document picker, chunked Downloads export and fullscreen; WebXR remains available in WebXR-capable browsers.',
      pt: 'O histórico dos repositórios é lido no navegador através das APIs REST GitHub/GitLab, com cache em dois níveis memória/IndexedDB, gestão de rate limits e sem clonagem nem servidor. Um renderizador Three.js escrito de raiz mostra um ou mais projectos lado a lado como esferas iluminadas instanciadas dimensionadas pelo tamanho real dos ficheiros, ramos de árvores, avatares de autores, surtos de actividade, painéis, minimapas e heatmaps. Inclui exportação determinística de vídeo a 60 fps via WebCodecs para WebM/VP9 ou MP4/H.264 com música de fundo Opus/AAC, captura em directo, upload de MP3 ajustado à duração, WebXR imersivo VR/AR com locomoção física 6DoF e limites de área, passagem da câmara em AR na página, esferas VR/3D, gamepad e head tracking. Um APK Android nativo em WebView inclui o mesmo build web offline com permissões de câmara/microfone, head tracking por vector de rotação, fallback de VR estéreo com giroscópio, AR opcional com ARCore nativo ancorado no chão atrás da cena transparente, selector de MP3, exportação em blocos para Downloads e ecrã inteiro; WebXR continua disponível em navegadores compatíveis.'
    },
    technologies: ['Three.js', 'WebGL', 'TypeScript', 'Vue 3', 'Vite', 'GitHub API', 'WebCodecs', 'Web Audio', 'WebXR', 'ARCore', 'AR', 'VR', 'Android'],
    category: 'vr',
    featured: true,
    visual: 'gource',
    created: '2026-10-11',
    updated: '2026-12-28'
  },
  {
    name: 'nostr-pub',
    repo: 'nostr-pub',
    url: 'https://github.com/hdlopesrocha/nostr-pub',
    pages: 'https://hdlopesrocha.github.io/nostr-pub/',
    apk: 'https://github.com/hdlopesrocha/nostr-pub/releases/latest/download/NostrHall-latest.apk',
    description: {
      en: 'Nostr Pub 🍻 — serverless P2P WebRTC pubs, a self-custodial 2-of-3 Bitcoin escrow marketplace, encrypted NIP-17 Messenger with calls, interoperable Nostr social client, radio and recordable live audio rooms, privacy-first Dating with OPRF private matching, relay-only games (Chess, Damas, Sueca, Moedinha), unified moderation/governance and an Android APK.',
      pt: 'Nostr Pub 🍻 — pubs P2P WebRTC sem servidor, mercado com escrow Bitcoin 2-of-3 auto-custodiado, Messenger NIP-17 cifrado com chamadas, cliente social Nostr interoperável, rádio e salas de áudio em directo com gravação MP4, Dating privado com correspondência OPRF, jogos relay-only (xadrez, damas, sueca, Moedinha), moderação/governação unificadas e APK Android.'
    },
    longDescription: {
      en: 'Nostr Pub (formerly Nostr WebRTC / Nostr Hall) is a Vue 3 + Vite + TypeScript app and open Nostr protocol: single-use kind-30069 offers, kind-1069 answers and ephemeral kind-20069 signals drive serverless multi-guest WebRTC pubs with AES-256-GCM/PBKDF2 password encryption, NIP-09 deletion and NIP-40 expiry, duplex/broadcast/relay modes, a localStorage file manager with chunked downloads, and camera, microphone and screen sharing. It adds public or password-encrypted stores and images (kinds 30070/30071), hierarchical categories (30074), a cross-store product catalogue, multi-seller cart and immutable orders, non-custodial 2-of-3 P2WSH Bitcoin escrow with real-time chain tracking and arbitration (kinds 30073/1074), NIP-17 private Messenger with legacy NIP-04 and NIP-02 contacts, 1:1 audio/video calls, private pub invitations and live OpenStreetMap location sharing, an interoperable Nostr social client with Subscriptions/Global kind-1 feeds, NIP-02 follows, reactions, reposts, articles, lists, zaps, NIP-50 search and NIP-92/Blossom or chunked kind-30077 media, private discussion rooms, radio stations, on-chain-verified post donations (30080), and live post audio rooms with speaker policies, active-speaker detection, an encrypted P2P audio relay tree and MP4 recording. It also includes privacy-first zero-knowledge range-proof 18+ Dating with RFC 9497 OPRF private Love matching, a relay-only games platform (Chess, Portuguese Damas, Sueca and Moedinha; kinds 30100/1080/1081/1082 with private NIP-59 invitations and hands), unified scoped moderation and governance across posts, stores, products, profiles, Dating and escrow (kinds 30095/1076 with escrow quorum), a Buy me a beer LNURL/Silent Payments page, an Android WebView APK with native bridges and background call alerts, API & Developer documentation, and the window.NostrPub JavaScript API (with NostrHall/NostrWebRTC aliases).',
      pt: 'Nostr Pub (antigo Nostr WebRTC / Nostr Hall) é uma aplicação Vue 3 + Vite + TypeScript e um protocolo aberto sobre Nostr: ofertas descartáveis kind 30069, respostas kind 1069 e sinais efémeros kind 20069 alimentam pubs WebRTC sem servidor para vários convidados, com cifra por palavra-passe AES-256-GCM/PBKDF2, eliminação NIP-09 e expiração NIP-40, modos duplex/broadcast/relay, gestor de ficheiros em localStorage com descarregamentos em blocos e partilha de câmara, microfone e ecrã. Acrescenta lojas e imagens públicas ou cifradas por palavra-passe (kinds 30070/30071), categorias hierárquicas (30074), catálogo de produtos entre lojas, carrinho multi-vendedor e encomendas imutáveis, escrow Bitcoin 2-of-3 P2WSH auto-custodiado com rastreio on-chain em tempo real e arbitragem (kinds 30073/1074), Messenger NIP-17 privado com compatibilidade NIP-04 e contactos NIP-02, chamadas 1:1 de áudio/vídeo, convites privados para pubs e partilha de localização em tempo real no OpenStreetMap, cliente social Nostr interoperável com feeds kind-1 Subscriptions/Global, follows NIP-02, reacções, reposts, artigos, listas, zaps, pesquisa NIP-50 e multimédia NIP-92/Blossom ou em blocos kind-30077, salas de discussão privadas, estações de rádio, doações em posts verificadas on-chain (30080) e salas de áudio associadas a posts com políticas de oradores, detecção de orador activo, árvore de retransmissão P2P cifrada e gravação MP4. Inclui ainda Dating 18+ privado com provas zero-knowledge e correspondência privada de Loves via OPRF RFC 9497, uma plataforma de jogos relay-only (xadrez, Damas portuguesas, Sueca e Moedinha; kinds 30100/1080/1081/1082 com convites e mãos privados NIP-59), moderação e governação unificadas com escopos sobre posts, lojas, produtos, perfis, Dating e escrow (kinds 30095/1076 e quórum de escrow), página Buy me a beer com LNURL/Silent Payments, APK Android em WebView com pontes nativas e alertas de chamadas em segundo plano, documentação de API & Developer e a API JavaScript window.NostrPub (com aliases NostrHall/NostrWebRTC).'
    },
    category: 'web',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'WebRTC', 'Nostr', 'Bitcoin 2-of-3 Escrow', 'P2WSH Multisig', 'NIP-04', 'NIP-17', 'NIP-44', 'NIP-56', 'NIP-59', 'RFC 9497 OPRF', 'AES-256-GCM', 'PBKDF2', 'Web Audio', 'P2P Relay Tree', 'MP4 Recording', 'Zero-Knowledge Proofs', 'OpenStreetMap', 'Android'],
    featured: true,
    visual: 'nostr-pub',
    created: '2026-12-23',
    updated: '2026-12-28'
  },
  {
    name: 'open-sky',
    repo: 'open-sky',
    url: 'https://github.com/hdlopesrocha/open-sky',
    pages: 'https://hdlopesrocha.github.io/open-sky/',
    apk: 'https://github.com/hdlopesrocha/open-sky/releases/latest/download/OpenSkyVR-latest.apk',
    description: {
      en: 'Real-time 360° planetarium: point your phone at the sky to see NASA’s all-sky map, live planets, Pluto, moons, JPL asteroids and CelesTrak satellites in their true places — with 88 constellations, Cardboard stereo VR, AR camera passthrough and a native Android app.',
      pt: 'Planetário 360° em tempo real: aponte o telemóvel para o céu e veja o mapa real do céu da NASA, planetas, Plutão, luas, asteroides do JPL e satélites CelesTrak nas suas posições verdadeiras — com 88 constelações, VR estéreo Cardboard, passagem da câmara em AR e app Android nativa.'
    },
    longDescription: {
      en: 'A complete 360° celestial sphere from zenith to nadir: NASA’s 8K/6K all-sky map, 337 named stars, 88 IAU constellations, 110 Messier objects and the Magellanic Clouds, with on-device Astronomical Engine positions for the Sun, Moon, planets and Pluto; JPL Horizons asteroids and moons with Keplerian fallback; and ~270 CelesTrak satellites propagated with SGP4. Includes Cardboard stereo VR with lens pre-distortion and gaze selection, live AR camera passthrough, a native Android WebView app, secure HTTPS tooling, layered offline fallbacks, and no accounts, analytics or build-time API keys.',
      pt: 'Uma esfera celeste completa de 360° do zénite ao nadir: mapa all-sky da NASA em 8K/6K, 337 estrelas nomeadas, 88 constelações IAU, 110 objectos Messier e as Nuvens de Magalhães, com posições no dispositivo via Astronomical Engine para o Sol, Lua, planetas e Plutão; asteroides e luas do JPL Horizons com fallback kepleriano; e ~270 satélites CelesTrak propagados com SGP4. Inclui VR estéreo Cardboard com pré-distorção de lentes e selecção por olhar, passagem da câmara AR em directo, app Android nativa em WebView, ferramentas HTTPS seguras, fallbacks offline em camadas e sem contas, analítica ou chaves de API em build.'
    },
    category: 'vr',
    technologies: ['Vue 3', 'TypeScript', 'Three.js', 'WebGL', 'Cardboard VR', 'AR Passthrough', 'Astronomy Engine', 'JPL Horizons', 'CelesTrak', 'SGP4', 'Android'],
    featured: true,
    visual: 'sky',
    created: '2026-12-16',
    updated: '2026-12-16'
  },
  {
    name: 'Amazing',
    repo: 'amazing-vr',
    url: 'https://github.com/hdlopesrocha/amazing-vr',
    pages: 'https://hdlopesrocha.github.io/amazing-vr/',
    apk: 'https://github.com/hdlopesrocha/amazing-vr/releases/latest/download/amazing-latest.apk',
    description: {
      en: 'Amazing — native Android Vulkan 1.1 instrument: 17 real-time effects including all ten Creative Frontiers, microphone and picked-music reactivity with bass/mid/high tuning for all 17 effects, stereo VR with a world-space 3D gaze-driven scene menu (a Vulkan panel fixed in the scene, 17 thumbnails + live settings), 360° and fulldome output, signed release and a Vue 3 showcase.',
      pt: 'Amazing — instrumento nativo Android em Vulkan 1.1: 17 efeitos em tempo real incluindo as dez Creative Frontiers, reactividade ao microfone e à música escolhida com afinação por graves/médios/agudos em todos os 17 efeitos, VR estéreo com menu de cenas 3D no espaço guiado pelo olhar (painel Vulkan fixo na cena, 17 miniaturas + definições em directo), saída 360° e fulldome, versão assinada e montra em Vue 3.'
    },
    longDescription: {
      en: 'Hand-written C++20 + raw Vulkan 1.1 renderer with a Java platform layer and GLSL 450 shaders: mesh particles, ribbons, sprites, ray-marched frontiers, an HDR post-process chain (bloom, exposure, depth, LUT, fader, mirror), 12 Color Stories, rotation-vector / gyroscope / accelerometer motion modulation, live audio band tuning for every scene, phone-HMD stereo VR with lens pre-distortion and a world-space 3D Vulkan scene-menu panel, and six-face cubemap capture for 360° equirectangular and fulldome output. Distributed as a signed, zipaligned release build with a Vue 3 + Vite showcase and download site on GitHub Pages.',
      pt: 'Renderizador escrito à mão em C++20 + Vulkan 1.1 puro, com camada de plataforma em Java e shaders GLSL 450: partículas em malha, fitas, sprites, frontiers ray-marched, cadeia de pós-processamento HDR (bloom, exposição, profundidade, LUT, fader, espelho), 12 Color Stories, modulação por vector de rotação / giroscópio / acelerómetro, VR estéreo de telemóvel em HMD com pré-distorção de lentes e captura de cubemap de seis faces para saída 360° equirectangular e fulldome. Distribuído como versão assinada e zipaligned, com montra e site de descarregamento em Vue 3 + Vite no GitHub Pages.'
    },
    category: 'vr',
    technologies: ['Vulkan 1.1', 'C++20', 'Android', 'GLSL', 'Stereo VR', '360° / Fulldome', 'Gyroscope / Motion', 'Post-processing', 'Vue 3 + Vite'],
    featured: true,
    visual: 'lotus',
    created: '2026-12-18',
    updated: '2026-12-19'
  },
  {
    name: 'PDF Reader',
    repo: 'readme',
    url: 'https://github.com/hdlopesrocha/readme',
    pages: 'https://hdlopesrocha.github.io/readme/',
    apk: 'https://github.com/hdlopesrocha/readme/releases/latest/download/PDFReader-latest.apk',
    description: {
      en: 'PDF Reader — offline-first native Android PDF reader: PDFium tile rendering, PDFBox text and document-structure analysis, ML Kit OCR, incremental text-to-speech with strict pt-PT / en-US / en-GB voices over Media3, SQLite FTS5 search, highlights and bookmarks, plus Browse storage to explore existing folders on internal storage and SD cards — with no INTERNET permission.',
      pt: 'PDF Reader — leitor de PDF nativo para Android, offline-first: renderização por tiles com PDFium, extracção de texto e análise de estrutura com PDFBox, OCR com ML Kit, texto-para-fala incremental com vozes estritas pt-PT / en-US / en-GB sobre Media3, pesquisa SQLite FTS5, destaques e marcadores, e Browse storage para explorar pastas existentes no armazenamento interno e cartões SD — sem permissão de INTERNET.'
    },
    longDescription: {
      en: 'An 18-module Kotlin / Jetpack Compose / Material 3 app following Clean Architecture and MVVM: lazy PDFium sessions with PdfRenderer fallback, a 512 px multi-level tile cache and bounded prefetch, glyph-geometry word reconstruction for letter-spaced headings, body-font and two-column structure analysis (EN/PT), cached on-device OCR, sentence-chunked TTS with a lossless speech → display → PDF map, strict voice resolution, Room on bundled SQLite with real FTS5 + bm25, annotations and bookmarks, a SAF folder picker plus an optional Browse storage mode (file:// tree grants, existing folders and removable SD card volumes with All files access), and a P0–P5 priority coordinator behind WorkManager workers. Verified by 74 JVM tests and 34 instrumented tests on Android 15 (including Compose storage-browser flows on a virtual SD card); signed release APK, Vue 3 showcase and three LaTeX reports.',
      pt: 'Uma aplicação de 18 módulos em Kotlin / Jetpack Compose / Material 3 segundo Clean Architecture e MVVM: sessões PDFium preguiçosas com alternativa PdfRenderer, cache de tiles multi-nível de 512 px e pré-carregamento limitado, reconstrução de palavras por geometria de glifos para títulos espaçados, análise de estrutura por fonte e duas colunas (EN/PT), OCR local em cache, TTS por frases com mapa sem perdas fala → ecrã → PDF, resolução estrita de vozes, Room sobre SQLite integrado com FTS5 + bm25 real, anotações e marcadores, selector de pastas SAF e um modo Browse storage opcional (grants de árvore file://, pastas existentes e cartões SD removíveis com acesso a todos os ficheiros), e um coordenador de prioridades P0–P5 atrás de workers WorkManager. Verificado por 74 testes JVM e 34 testes instrumentados em Android 15 (incluindo fluxos Compose de navegação de armazenamento num cartão SD virtual); APK assinado, montra em Vue 3 e três relatórios LaTeX.'
    },
    category: 'mobile',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'Material 3', 'PDFium', 'PDFBox', 'ML Kit OCR', 'Incremental TTS', 'Media3', 'SQLite FTS5', 'SAF', 'SD card browsing', 'WorkManager', 'Hilt', 'Vue 3'],
    featured: true,
    visual: 'paper',
    created: '2026-12-18',
    updated: '2026-12-19'
  },
  {
    name: 'road-copilot',
    repo: 'road-copilot',
    url: 'https://github.com/hdlopesrocha/road-copilot',
    pages: 'https://hdlopesrocha.github.io/road-copilot/',
    apk: 'https://github.com/hdlopesrocha/road-copilot/releases/latest/download/RoadCopilot-latest.apk',
    description: {
      en: 'Road Copilot — Android navigation and predictive voice co-driver: OpenStreetMap routing with dirt-road rally mode, Rally Co-Driver pace notes, 3D drive, pedestrian and mirrored windshield-HUD modes, curve and hazard analysis, OBD-II telemetry and diagnostics, gear advice, 53 European offline map packs, Android Auto, 48 European languages and 11 local-first intelligence systems.',
      pt: 'Road Copilot — navegação Android e co-piloto de voz preditivo: rotas OpenStreetMap com modo rally em caminhos de terra, apelos de ritmo Rally Co-Driver, modos de condução 3D, pedestre e HUD espelhado no para-brisas, análise de curvas e perigos, telemetria e diagnósticos OBD-II, sugestões de mudança, 53 pacotes de mapas offline europeus, Android Auto, 48 línguas europeias e 11 sistemas de inteligência local-first.'
    },
    longDescription: {
      en: 'A 27-module Kotlin project with pure-JVM domain engines and a Jetpack Compose app: 353 automated tests across 50 test classes, LaTeX documentation and a Vue 3 landing page. It combines OSM/MapLibre navigation with dirt-road Rally routing, 48 European languages, predictive road look-ahead and movement-gated voice guidance (250 m–2 km), Rally Co-Driver pace notes, drive/pedestrian/windshield-HUD modes, road/hazard geometry, OBD-II telemetry and diagnostics, 249-vehicle gear advice, driving profiles, offline routing with 53 European map packs, Android Auto, GPX routes and eleven local-first intelligence systems spanning predictive context, weather risk, driving-profile learning, 3D trip replay and a co-driver simulator.',
      pt: 'Projecto Kotlin de 27 módulos com motores de domínio em JVM puro e uma app Jetpack Compose: 353 testes automatizados em 50 classes de teste, documentação LaTeX e landing page em Vue 3. Combina navegação OSM/MapLibre com encaminhamento rally em caminhos de terra, 48 línguas europeias, antecipação preditiva da estrada e voz condicionada ao movimento (250 m–2 km), apelos de ritmo Rally Co-Driver, modos de condução/pedestre/HUD espelhado, geometria de estradas e perigos, telemetria e diagnósticos OBD-II, sugestões de mudança para 249 veículos, perfis de condução, encaminhamento offline com 53 pacotes de mapas europeus, Android Auto, rotas GPX e onze sistemas de inteligência local-first que incluem contexto preditivo, risco meteorológico, aprendizagem de condução, replay 3D de viagens e simulador de co-piloto.'
    },
    category: 'mobile',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'OpenStreetMap', 'MapLibre', 'OBD-II', 'Android Auto', 'Offline Routing', 'TTS', 'Predictive AI', 'Room', 'Vue 3'],
    featured: true,
    visual: 'road',
    created: '2026-12-16',
    updated: '2026-12-28'
  },
  {
    name: 'sdf-buildings',
    repo: 'sdf-buildings',
    url: 'https://github.com/hdlopesrocha/sdf-buildings',
    pages: 'https://hdlopesrocha.github.io/sdf-buildings/',
    description: {
      en: 'Five real-time ray-marched monuments — the Pantheon, Parthenon, Tower of Babel, Lighthouse of Alexandria and Eiffel Tower — drawn entirely from signed distance fields, with procedural surroundings and water reflections, and no meshes or textures.',
      pt: 'Cinco monumentos ray-marched em tempo real — o Panteão, o Partenon, a Torre de Babel, o Farol de Alexandria e a Torre Eiffel — desenhados inteiramente a partir de campos de distância com sinal, com envolventes procedurais e reflexões na água, sem malhas nem texturas.'
    },
    longDescription: {
      en: 'A Vue 3 + WebGL2 app with a landing page and eight camera views per monument plus shareable camera and sunlight links. Each scene is one procedural GLSL fragment-shader SDF: the Pantheon’s coffered dome and oculus in its Piazza della Rotonda, the painted Parthenon with its chryselephantine Athena, the ten-stage ziggurat of Babel with helical ramp and lapis-glazed gate, the three-tier Pharos with lantern fire and harbour, and the 330 m Eiffel Tower with open iron lattice, Champ de Mars, Seine and Haussmann’s Paris. Rendering uses on-demand shader compilation, temporal accumulation, HDR bloom, ACES tone mapping and traced water reflections.',
      pt: 'Uma aplicação Vue 3 + WebGL2 com landing page e oito vistas de câmara por monumento, além de links partilháveis de câmara e luz solar. Cada cena é um único SDF procedural em fragment shader GLSL: a cúpula com caixotões e óculo do Panteão na sua Piazza della Rotonda, o Partenon pintado com a sua Atena criselefantina, o zigurate de dez pisos de Babel com rampa helicoidal e portal em lápis-lazúli, o Farol de três níveis com fogo na lanterna e porto, e a Torre Eiffel de 330 m com treliça de ferro, Champ de Mars, Sena e Paris haussmanniana. A renderização usa compilação de shaders a pedido, acumulação temporal, bloom HDR, tone mapping ACES e reflexões de água traçadas.'
    },
    category: 'graphics',
    technologies: ['WebGL2', 'GLSL', 'SDF', 'Ray Marching', 'Vue 3', 'Procedural Rendering', 'Fragment Shaders', 'Vite'],
    featured: true,
    visual: 'monuments',
    created: '2026-12-09',
    updated: '2026-12-17'
  },
  {
    name: 'opencode-talk',
    repo: 'opencode-talk',
    url: 'https://github.com/hdlopesrocha/opencode-talk',
    pages: 'https://hdlopesrocha.github.io/opencode-talk/',
    description: {
      en: 'Voice and remote control for OpenCode: local Whisper speech-to-text, neural spoken replies, editable transcripts and prompt polish, plus Telegram forum-topic sessions, XMPP, Nostr encrypted DMs, voice notes and agent screenshots.',
      pt: 'Voz e controlo remoto para OpenCode: fala-para-texto local com Whisper, respostas faladas neurais, transcrições editáveis e polimento de prompts, além de sessões em tópicos de fórum Telegram, XMPP, DMs cifradas Nostr, notas de voz e capturas do agente.'
    },
    category: 'ai',
    technologies: ['OpenCode Plugin', 'Two-way Voice', 'faster-whisper STT', 'edge-tts', 'TypeScript', 'Telegram', 'XMPP', 'Nostr DMs', 'Session API'],
    featured: true,
    visual: 'terminal-wave',
    created: '2026-10-07',
    updated: '2026-10-11'
  },
  {
    name: 'open-studio',
    repo: 'open-studio',
    url: 'https://github.com/hdlopesrocha/open-studio',
    description: {
      en: 'Private, password-protected local AI studio: chat, ACE-Step music and DJ mixing, video pipelines, OmniVoice/Piper speech, Whisper subtitles, images, documents, translation, summaries, FFmpeg, yt-dlp and QVAC — every model in Docker, behind one gateway, shared file tree and central job hub.',
      pt: 'Estúdio de IA local privado e protegido por palavra-passe: chat, música ACE-Step e mistura DJ, pipelines de vídeo, voz OmniVoice/Piper, legendas Whisper, imagens, documentos, tradução, resumos, FFmpeg, yt-dlp e QVAC — todos os modelos em Docker, atrás de um gateway, árvore de ficheiros partilhada e hub central de tarefas.'
    },
    longDescription: {
      en: 'A single Vue 3 app sits behind a password gateway that routes requests to Dockerised services for chat, ACE-Step music and DJ mixing, video pipelines, OmniVoice/Piper speech, Whisper subtitles, Diffusers/ComfyUI/QVAC images, PDF/OCR documents, OPUS-MT translation, T5 summaries, FFmpeg and yt-dlp. Every long task runs through a persistent central job hub with per-component queues, live SSE progress and cancellation, while all services share one file tree, model catalogue and service manager.',
      pt: 'Uma única app Vue 3 fica atrás de um gateway com palavra-passe que encaminha pedidos para serviços Docker de chat, música ACE-Step e mistura DJ, pipelines de vídeo, voz OmniVoice/Piper, legendas Whisper, imagens Diffusers/ComfyUI/QVAC, documentos PDF/OCR, tradução OPUS-MT, resumos T5, FFmpeg e yt-dlp. Cada tarefa longa passa por um hub central de tarefas persistente com filas por componente, progresso SSE em directo e cancelamento, enquanto todos os serviços partilham uma árvore de ficheiros, catálogo de modelos e gestor de serviços.'
    },
    category: 'ai',
    technologies: ['Docker', 'Vue 3', 'Python', 'Local LLMs', 'Ollama', 'ACE-Step', 'OmniVoice', 'Whisper', 'Piper TTS', 'Diffusers', 'ComfyUI', 'FFmpeg', 'yt-dlp', 'QVAC'],
    featured: true,
    visual: 'studio',
    created: '2026-11-11',
    updated: '2026-11-13'
  },
  {
    name: 'lora-control',
    repo: 'lora-control',
    url: 'https://github.com/hdlopesrocha/lora-control',
    pages: 'https://hdlopesrocha.github.io/lora-control/',
    description: {
      en: 'ESP32 LoRa relay control: a server node schedules remote relays over 868 MHz with .ics calendar uploads, recurrence rules, web dashboard, OLED status, GPS broadcast and SHA-256 authenticated packets — with a Vue 3 docs site.',
      pt: 'Controlo de relés LoRa com ESP32: um nó servidor agenda relés remotos a 868 MHz com calendários .ics, regras de recorrência, painel web, estado em OLED, difusão GPS e pacotes autenticados com SHA-256 — com site de documentação em Vue 3.'
    },
    category: 'hardware',
    technologies: ['ESP32', 'LoRa', 'Arduino', 'Relays', '.ics Scheduling', 'SHA-256', 'GPS', 'OLED', 'Vue 3'],
    featured: false,
    visual: 'signal',
    created: '2024-08-17',
    updated: '2026-10-11'
  },
  {
    name: 'sdf-smoke',
    repo: 'sdf-smoke',
    url: 'https://github.com/hdlopesrocha/sdf-smoke',
    pages: 'https://hdlopesrocha.github.io/sdf-smoke/',
    description: {
      en: 'Real-time WebGL SDF raymarcher: a looping bullet carves a rippling shock cone through a Perlin-billow smoke volume with heat shimmer, scattering, ground reflections and live shader controls; also includes sphere and cube shatter modes.',
      pt: 'Raymarcher SDF em WebGL em tempo real: uma bala em loop abre um cone de choque ondulado num volume de fumo com billows de Perlin, cintilação térmica, scattering, reflexões no solo e controlos de shader em tempo real; inclui também modos de estilhaçamento de esfera e cubo.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'GLSL', 'SDF', 'Ray Marching', 'Volume Rendering', 'Perlin Noise'],
    featured: true,
    visual: 'smoke',
    created: '2026-10-05',
    updated: '2026-10-06'
  },
  {
    name: 'hydrogen-vulkan',
    repo: 'hydrogen-vulkan',
    url: 'https://github.com/hdlopesrocha/hydrogen-vulkan',
    description: {
      en: 'Earlier Vulkan physics-engine experiment: add and delete cube or sphere matter in real time, with multiple textures and a simple rendered test scene.',
      pt: 'Experiência anterior de motor físico em Vulkan: adicione e remova matéria em cubos ou esferas em tempo real, com múltiplas texturas e uma cena de teste simples.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++', 'Physics Engine', 'Real-time'],
    featured: false,
    visual: 'grid',
    created: '2021-06-30',
    updated: '2024-12-08'
  },
  {
    name: 'lithos-engine',
    repo: 'lithos-engine',
    url: 'https://github.com/hdlopesrocha/lithos-engine',
    description: {
      en: 'OpenGL physics and rendering engine (predecessor to the Vulkan engine): SDF terrain, Surface Nets, GPU tessellation with LOD, triplanar/parallax mapping, soft shadows, Perlin world generation, continuous-LOD vegetation and Dear ImGui tools.',
      pt: 'Motor físico e de renderização OpenGL (predecessor do motor Vulkan): terreno SDF, Surface Nets, tesselação GPU com LOD, mapeamento triplanar/parallax, sombras suaves, geração de mundo com Perlin, vegetação com LOD contínuo e ferramentas Dear ImGui.'
    },
    category: 'graphics',
    technologies: ['C++', 'OpenGL', 'GLSL', 'SDF', 'Surface Nets', 'Dear ImGui', 'Procedural Terrain'],
    featured: false,
    visual: 'terrain',
    created: '2024-12-09',
    updated: '2025-12-24'
  },
  {
    name: 'music-ai',
    repo: 'music-ai',
    url: 'https://github.com/hdlopesrocha/music-ai',
    pages: 'https://hdlopesrocha.github.io/music-ai/',
    description: {
      en: 'AI Music Style Database: a public music-classification site where a local track is analysed by an OpenCode agent, validated against a controlled style catalogue and opened as a public GitHub PR database entry — no account required.',
      pt: 'Base de dados pública de estilos musicais: um site onde uma faixa local é analisada por um agente OpenCode, validada contra um catálogo controlado de estilos e submetida como entrada da base de dados via Pull Request público no GitHub — sem conta necessária.'
    },
    category: 'ai',
    technologies: ['Vue 3', 'TypeScript', 'OpenCode', 'GitHub App', 'MusicBrainz', 'Vite'],
    featured: false,
    visual: 'waveform',
    created: '2026-10-04',
    updated: '2026-10-04'
  },
  {
    name: 'vrMusic',
    repo: 'vrMusic',
    url: 'https://github.com/hdlopesrocha/vrMusic',
    pages: 'https://hdlopesrocha.github.io/vrMusic/',
    video: 'https://www.youtube.com/watch?v=DSdHLLsvcnM',
    description: {
      en: 'Audio-reactive WebVR visual instrument: load a track or use the microphone to drive a custom WebGL engine where FFT data warps 3D geometries, glTF models and 2D post-effects with per-effect transition controls, plus VR and cube-map modes.',
      pt: 'Instrumento visual WebVR reactivo ao áudio: carregue uma faixa ou use o microfone para alimentar um motor WebGL próprio onde dados FFT deformam geometrias 3D, modelos glTF e efeitos 2D com controlos de transição por efeito, além de modos VR e cube map.'
    },
    category: 'vr',
    technologies: ['WebGL', 'WebVR', 'Web Audio', 'FFT', 'GLSL', 'Three.js', 'Vue'],
    featured: false,
    visual: 'spatial',
    created: '2020-04-15',
    updated: '2025-09-18'
  },
  {
    name: 'card-generator',
    repo: 'card-generator',
    url: 'https://github.com/hdlopesrocha/card-generator',
    pages: 'https://hdlopesrocha.github.io/card-generator/',
    description: {
      en: 'Standalone client-side game card generator built with Vue 3, TypeScript and Vite: create, edit, preview, print and export trading/strategy cards with zone themes, artwork library, PDF/CSV export, seven languages and local IndexedDB storage — no server or account.',
      pt: 'Gerador de cartões de jogo autónomo no cliente com Vue 3, TypeScript e Vite: crie, edite, pré-visualize, imprima e exporte cartões de troca/estratégia com temas de zona, biblioteca de imagens, exportação PDF/CSV, sete línguas e armazenamento local IndexedDB — sem servidor nem conta.'
    },
    category: 'web',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'IndexedDB', 'pdf-lib', 'CSV', 'i18n'],
    featured: false,
    visual: 'cards',
    created: '2026-09-30',
    updated: '2026-10-07'
  },
  {
    name: 'spring-campus-2019',
    repo: 'spring-campus-2019',
    url: 'https://github.com/hdlopesrocha/spring-campus-2019',
    pages: 'https://hdlopesrocha.github.io/spring-campus-2019/dist/spring/',
    description: {
      en: 'Angular presentation about WebGL and the Web Audio API delivered for CERN at TUHH Hamburg during Spring Campus 2019, with live music-visualization demos.',
      pt: 'Apresentação Angular sobre WebGL e a Web Audio API apresentada para o CERN na TUHH Hamburgo no Spring Campus 2019, com demos ao vivo de visualização musical.'
    },
    category: 'experimental',
    technologies: ['Angular', 'WebGL', 'Web Audio', 'HTML', 'Presentation', 'CERN', 'TUHH'],
    featured: false,
    visual: 'audio3d',
    created: '2019-05-13',
    updated: '2025-09-18'
  },
  {
    name: 'spring-webgl',
    repo: 'spring-webgl',
    url: 'https://github.com/hdlopesrocha/spring-webgl',
    pages: 'https://hdlopesrocha.github.io/spring-webgl/',
    description: {
      en: 'Audio-reactive WebGL water: an uploaded sound file drives a simplex-noise wave mesh through FFT frequency data, rendered with diffuse and specular lighting.',
      pt: 'Água WebGL reactiva ao áudio: um ficheiro de som carregado alimenta uma malha de ondas de ruído simplex através de dados de frequência FFT, renderizada com iluminação difusa e especular.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'GLSL', 'Web Audio', 'JavaScript', 'Simplex Noise'],
    featured: false,
    visual: 'water',
    created: '2019-06-02',
    updated: '2019-09-18'
  },
  {
    name: 'water-perlin-music',
    repo: 'water-perlin-music',
    url: 'https://github.com/hdlopesrocha/water-perlin-music',
    pages: 'https://hdlopesrocha.github.io/water-perlin-music/',
    description: {
      en: '2D canvas visualizer with 256 Perlin-noise circles pulsing to the FFT spectrum of a local audio file.',
      pt: 'Visualizador em canvas 2D com 256 círculos de ruído Perlin a pulsar ao ritmo do espectro FFT de um ficheiro de áudio local.'
    },
    category: 'experimental',
    technologies: ['Canvas 2D', 'Web Audio', 'Perlin Noise', 'JavaScript'],
    featured: false,
    visual: 'perlin',
    created: '2019-04-01',
    updated: '2019-04-01'
  },
  {
    name: 'music-sphere',
    repo: 'music-sphere',
    url: 'https://github.com/hdlopesrocha/music-sphere',
    pages: 'https://hdlopesrocha.github.io/music-sphere/',
    description: {
      en: 'Rotating WebGL sphere whose vertices breathe with an audio file’s frequency and waveform data, accompanied by live spectrum charts.',
      pt: 'Esfera WebGL em rotação cujos vértices respiram com os dados de frequência e forma de onda de um ficheiro de áudio, acompanhada por gráficos de espectro em directo.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'Web Audio', 'JavaScript'],
    featured: false,
    visual: 'sphere',
    created: '2019-09-16',
    updated: '2019-09-16'
  },
  {
    name: 'polar-perlin-music',
    repo: 'polar-perlin-music',
    url: 'https://github.com/hdlopesrocha/polar-perlin-music',
    pages: 'https://hdlopesrocha.github.io/polar-perlin-music/',
    description: {
      en: '128 polar Perlin rings on a 2D canvas, warped in real time by the spectrum of a local audio file.',
      pt: '128 anéis Perlin polares em canvas 2D, deformados em tempo real pelo espectro de um ficheiro de áudio local.'
    },
    category: 'experimental',
    technologies: ['Canvas 2D', 'Web Audio', 'Perlin Noise', 'JavaScript'],
    featured: false,
    visual: 'polar',
    created: '2019-03-31',
    updated: '2019-03-31'
  },
  {
    name: 'spiral-viz',
    repo: 'spiral-viz',
    url: 'https://github.com/hdlopesrocha/spiral-viz',
    pages: 'https://hdlopesrocha.github.io/spiral-viz/',
    description: {
      en: 'Noise-driven 2D spiral visualizer with live time-domain and frequency charts from a local audio track.',
      pt: 'Visualizador de espiral 2D com ruído, com gráficos em directo de domínio temporal e frequência a partir de uma faixa de áudio local.'
    },
    category: 'experimental',
    technologies: ['Canvas 2D', 'Web Audio', 'Perlin Noise', 'JavaScript'],
    featured: false,
    visual: 'spiral',
    created: '2019-09-16',
    updated: '2019-09-16'
  },
  {
    name: 'texture-blend',
    repo: 'texture-blend',
    url: 'https://github.com/hdlopesrocha/texture-blend',
    pages: 'https://hdlopesrocha.github.io/texture-blend/',
    description: {
      en: 'Fullscreen WebGL shader blending grass, sand and dirt textures through an animated simplex-noise mask with live uniform controls.',
      pt: 'Shader WebGL de ecrã inteiro que mistura texturas de erva, areia e terra através de uma máscara animada de ruído simplex com controlos de uniforms em tempo real.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'GLSL', 'Simplex Noise', 'JavaScript'],
    featured: false,
    visual: 'blend',
    created: '2019-09-18',
    updated: '2019-09-18'
  },
  {
    name: 'radial-blur',
    repo: 'radial-blur',
    url: 'https://github.com/hdlopesrocha/radial-blur',
    pages: 'https://hdlopesrocha.github.io/radial-blur/',
    description: {
      en: '256-tap WebGL radial blur whose radius is driven by the FFT bins of a local audio file, mapped outward from the image centre.',
      pt: 'Desfoque radial WebGL de 256 amostras cujo raio é guiado pelas bandas FFT de um ficheiro de áudio local, mapeadas a partir do centro da imagem.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'GLSL', 'Web Audio', 'JavaScript'],
    featured: false,
    visual: 'radial',
    created: '2019-06-12',
    updated: '2019-06-12'
  },
  {
    name: 'ripple-viz',
    repo: 'ripple-viz',
    url: 'https://github.com/hdlopesrocha/ripple-viz',
    pages: 'https://hdlopesrocha.github.io/ripple-viz/',
    description: {
      en: 'WebGL ripple effect distorting a background image with noise whose wavelength follows the spectrum of a local audio file.',
      pt: 'Efeito de ondulação WebGL que distorce uma imagem de fundo com ruído cujo comprimento de onda segue o espectro de um ficheiro de áudio local.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'GLSL', 'Web Audio', 'Simplex Noise'],
    featured: false,
    visual: 'ripple',
    created: '2019-06-08',
    updated: '2019-06-08'
  },
  {
    name: 'matrix-face',
    repo: 'matrix-face',
    url: 'https://github.com/hdlopesrocha/matrix-face',
    pages: 'https://hdlopesrocha.github.io/matrix-face/',
    description: {
      en: 'WebGL experiment rendering a face formed by Matrix-style digital rain, illuminated through a generated normal map with custom GLSL shaders.',
      pt: 'Experiência WebGL que renderiza um rosto formado por chuva digital ao estilo Matrix, iluminado através de um mapa de normais gerado com shaders GLSL personalizados.'
    },
    category: 'graphics',
    technologies: ['WebGL', 'GLSL', 'JavaScript', 'Normal Maps'],
    featured: false,
    visual: 'matrix',
    created: '2021-02-19',
    updated: '2021-02-20'
  },
  {
    name: 'mobarrocas',
    repo: 'mobarrocas',
    url: 'https://github.com/hdlopesrocha/mobarrocas',
    pages: 'https://hdlopesrocha.github.io/mobarrocas/',
    description: {
      en: 'Website for “Aromas de Guidintesta”: a Vue 3 + Bootstrap site with client-side routing, deployed to GitHub Pages.',
      pt: 'Site para “Aromas de Guidintesta”: um site em Vue 3 + Bootstrap com routing no cliente, publicado no GitHub Pages.'
    },
    category: 'web',
    technologies: ['Vue 3', 'vue-router', 'Bootstrap', 'JavaScript'],
    featured: false,
    visual: 'teashop',
    created: '2022-12-20',
    updated: '2026-10-11'
  },
  {
    name: {
      en: 'Master Thesis — Interactive Multi-User Video Chat',
      pt: 'Tese de Mestrado — Videochat Interactivo Multiusador'
    },
    repo: 'ist168621',
    url: 'https://github.com/hdlopesrocha/ist168621',
    video: 'https://www.youtube.com/watch?v=TWfbcBKbseA',
    description: {
      en: 'Master thesis (IST, 2015): interactive multi-user video chat with recording, content overlay and a collaborative text editor — Kurento mixing, QR detection and operational transforms via ot.js.',
      pt: 'Tese de mestrado (IST, 2015): videochat interactivo multiusador com gravação, sobreposição de conteúdo e editor de texto colaborativo — mistura Kurento, detecção de QR e transformações operacionais através de ot.js.'
    },
    category: 'thesis',
    technologies: ['Kurento', 'WebRTC', 'JavaScript', 'ot.js', 'QR Detection'],
    featured: true,
    visual: 'rings',
    created: '2015-02-28',
    updated: '2017-02-22'
  }
]

export function projectByRepo(repo) {
  return projects.find((p) => p.repo === repo)
}
