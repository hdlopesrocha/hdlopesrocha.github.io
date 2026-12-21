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
      en: 'Main real-time graphics engine experiment: Vulkan rendering, GPU-driven pipelines and procedural world techniques.',
      pt: 'Principal experiência de motor gráfico em tempo real: renderização Vulkan, pipelines orientados pela GPU e técnicas de mundos procedurais.'
    },
    longDescription: {
      en: 'Flagship engine project exploring modern Vulkan rendering — compute shaders, indirect rendering, SDF and volumetric ideas, octrees, procedural terrain and Surface Nets-style meshing.',
      pt: 'Projecto principal de motor, explorando renderização Vulkan moderna — compute shaders, renderização indirecta, ideias SDF e volumétricas, octrees, terreno procedural e malhas ao estilo Surface Nets.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++20', 'GPU', 'Ray Tracing', 'SDF', 'Octrees', 'Procedural Terrain', 'Surface Nets', 'Compute Shaders', 'Indirect Rendering'],
    featured: true,
    primary: true,
    visual: 'octree',
    created: '2025-12-06',
    updated: '2026-10-12'
  },
  {
    name: 'sdf-compression',
    repo: 'sdf-compression',
    url: 'https://github.com/hdlopesrocha/sdf-compression',
    pages: 'https://hdlopesrocha.github.io/sdf-compression/',
    description: {
      en: 'LOD-aware hierarchical SDF compression: a C++20 / Vulkan framework that compresses triangle meshes into compact, executable signed distance fields — 22 GPU codecs including neural-evolutionary hierarchical analytical SDF, per-octree-LOD neural SDF mimic distillation, its normal-aware variant, its Lipschitz-constrained/eikonal variant, the interpolation-aware Lipschitz extension with an interpolation-optimized 6-LOD cutoff schedule (0/2/3/4/5/6), smoothstep octree blending and minimized adjacent-LOD interpolation errors (0.006525 interpolation mean surface RMS, 0.001547 finest surface RMS, 10.36° normals), and the new Neural evolutionary + all NLM techniques codec (warm-started from the evolved hierarchy: 471.6 KB core, six LODs, finest surface RMS 0.001440, 9.83° normals, continuous interpolation mean surface RMS 0.033659→0.021380, descriptor lip 4.0630), per-region LOD, continuous linear L0→Ln→L0 ping-pong field interpolation with clock-time 1 s transitions, Basic material and Glass 8+8 MP4 loop videos as the default per-material viewer view (44 clips) with selectable LOD frames, certified/empirical error bounds, an interactive editor, a Photosphere & Material Lab and a 22-codec glass 8+8 rendering experiment.',
      pt: 'Compressão SDF hierárquica com LOD: uma framework C++20 / Vulkan que comprime malhas triangulares em campos de distância com sinal executáveis e compactos — 22 codecs GPU incluindo SDF analítico hierárquico neural-evolutivo, destilação neural SDF por LOD de octree, a sua variante normal-aware, a variante Lipschitz/eikonal, a extensão Lipschitz interpolation-aware com agenda de cutoffs de 6 LODs optimizada para interpolação (0/2/3/4/5/6), blending smoothstep na octree e erros minimizados nas interpolações entre LODs adjacentes (RMS médio de superfície na interpolação 0,006525, RMS de superfície no LOD mais fino 0,001547, normais 10,36°), e o novo codec Neural evolutionary + todas as técnicas NLM (warm-start da hierarquia evoluída: 471,6 KB de núcleo, seis LODs, RMS de superfície no LOD mais fino 0,001440, normais 9,83°, RMS médio de superfície na interpolação contínua 0,033659→0,021380, limiar descritor 4,0630), LOD por região, interpolação linear contínua do campo L0→Ln→L0 em ping-pong com transições de 1 s controladas pelo tempo, vídeos MP4 em ciclo para material Basic e Glass 8+8 como vista padrão por material no visualizador (44 clipes) com LODs seleccionáveis, limites de erro certificados/empíricos, um editor interactivo, um Photosphere & Material Lab e uma experiência de renderização em vidro 8+8 para os 22 codecs.'
    },
    longDescription: {
      en: 'Converts rabbit.obj into a versioned .sdfc asset that is sphere-traced directly on the GPU without reconstructing the mesh: LOD 0 is an analytical CSG expression graph, higher LODs add sparse shared-vertex trilinear residuals on an adaptive octree, and compute shaders select LOD per region from screen-space error with hysteresis and temporal transitions. Twenty-two comparable algorithms — dense FP32/FP16 grids, deflate, narrow-band, Haar wavelets, hybrid octree residuals, parent-predicted recursive models, self-optimizing function discovery, a JPEG-inspired learned symbol dictionary, predictive and block-transform codecs, BC4 texture compression, lifting wavelets, tensor trains, adaptive per-region mixed-codec selection, neural-evolutionary hierarchical analytical SDF (standalone NumPy/PyTorch trainer + FLDD type-14 GPU execution without runtime neural inference), the per-octree-LOD neural SDF mimic codec (one compact neural student per octree LOD trained against the original SDF and distilled into an executable analytical FLDD type-14 hierarchy: 345.1 KB core, 23.74× vs grid, 2,049 nodes, six LODs), its normal-aware variant (auxiliary surface-normal student head plus normal-constrained leaf quadratic refits: same 345.1 KB core and six LODs, surface RMS 0.001477, mean normal error 9.63°, IoU 1.0000) its Lipschitz-constrained/eikonal extension (analytic 1-Lipschitz/eikonal student penalties, conservative 1-Lipschitz ellipsoid root, value+normal-gradient+1-Lipschitz hinge refits of all 2,037 residual nodes, linear octree blending and an audited conservative descriptor lip bound: same 345.1 KB core, six LODs, surface RMS 0.004779, max 0.017240, normal 12.70°), the interpolation-aware Lipschitz extension (interpolation-optimized six-LOD cutoff schedule 0/2/3/4/5/6, smoothstep C1 spatial octree blending, coupled adjacent-LOD linear interpolation blend loss during 80-epoch joint student fine-tuning plus four-pass endpoint/interpolation residual refits: continuous validation interpolation mean surface RMS 0.011917→0.006525 (28.3% lower before→after refit on the optimized schedule), mean SDF RMS 0.021797→0.010589 (51.4% lower), finest dense validation surface RMS 0.001547, max 0.007482, normal 10.36°, IoU 0.9983, conservative descriptor lip 2.6315 covering endpoint and interpolated-field gradient audits, same 345.1 KB core / 2,049 nodes / six LODs, no runtime neural inference), the evolutionary all-NLM extension (warm-starts the 2,801-node Neural Evolutionary hierarchy and applies normal-aware 1-Lipschitz/eikonal per-LOD students, coupled adjacent-LOD interpolation fine-tuning, conservative root projection, smoothstep C1 spatial blending, four-pass endpoint/interpolation Lipschitz-hinge residual refits and an audited descriptor lip: 471.6 KB core (17.37× vs grid), 2,801 nodes, six LODs at cutoffs 0/1/2/3/4/5, finest surface RMS 0.001440, max 0.006806, normal 9.83°, IoU 0.9967, continuous interpolation mean surface RMS 0.033659→0.021380 before→after refit (0.025506→0.021380 versus the pure evolved baseline), descriptor lip 4.0630 covering endpoint and interpolated fields, no runtime neural inference) and the independent Evolved Hierarchical SDF Compression (EHSC) strategy (neural geometry scout, composite dictionaries, residual templates, six hard-guard profiles and progressive LODs) — share one GLSL evaluator, validation pipeline and format. The neural-evolutionary trainer includes advanced hybrid optimization (NSGA-II/III/MOEA-D, CMA-ES/DE/Adam/L-BFGS, adaptive mutation bandits, SIREN/hash/ensemble proposals, active learning, multi-fidelity and Q-D archives) and co-fits solid interior/exterior volumes with surface geometry using sign-margin losses and sign-guarded refinement; offspring are evaluated before selection with guaranteed champion elites for monotonic multi-generation improvement. Includes a GLFW/Vulkan/ImGui editor, real-time split/wipe A/B comparison, 48 debug views, a render-only Photosphere & Material Lab with 13 PBR materials, an opaque basic material and realistic dielectric glass refraction/reflection, a glass 8+8 material rendering experiment across all 22 variants, continuous linear LOD field interpolation with clock-time 1 s transitions (editor timeline playback, `sdfc render --lod-time T`, `sdfc query --lod-time T`, `sdfc animate --pingpong` H.264 MP4 export and 44 per-codec loops: Basic material + Glass 8+8, L0→Ln→L0 seamless ping-pong), a unified interactive Vue 3 viewer panel whose default LOD animation view plays the looping video for each material (Basic/Glass switch) with clickable LOD frames that pause the loop and a Play loop button, plus Render / Difference map / LOD map / Material Lab, per-LOD controls and no image grids, 233 automated checks in the current full run, 52 trainer tests and a 191-page consolidated technical report with a 334-image gallery and 44 continuous LOD animation MP4 loops (Basic + Glass 8+8).',
      pt: 'Converte rabbit.obj num activo versionado .sdfc que é ray-marched directamente na GPU sem reconstruir a malha: o LOD 0 é um grafo de expressões CSG analítico, os LODs superiores acrescentam resíduos trilineares esparsos em vértices partilhados sobre uma octree adaptativa, e compute shaders seleccionam o LOD por região a partir do erro em espaço de ecrã com histerese e transições temporais. Vinte e dois algoritmos comparáveis — grelhas densas FP32/FP16, deflate, narrow-band, wavelets Haar, resíduos híbridos em octree, modelos recursivos previstos pelo pai, descoberta automática de funções, um dicionário de símbolos aprendido inspirado em JPEG, codecs preditivos e de transformadas por blocos, compressão de texturas BC4, wavelets lifting, tensor trains, selecção adaptativa multi-codec por região, SDF analítico hierárquico neural-evolutivo (treinador autónomo NumPy/PyTorch + execução GPU FLDD tipo 14 sem inferência neural em runtime), o codec de imitação neural SDF por LOD de octree (um estudante neural compacto por LOD treinado contra o SDF original e destilado numa hierarquia analítica FLDD tipo 14 executável: 345,1 KB de núcleo, 23,74× vs grelha, 2.049 nós, seis LODs), a sua variante normal-aware (cabeça auxiliar de normais de superfície por estudante mais reajuste de resíduos quadráticos nas folhas com restrições de valor e gradiente: o mesmo núcleo de 345,1 KB e seis LODs, RMS de superfície 0,001477, erro normal médio 9,63°, IoU 1,0000) a sua extensão Lipschitz/eikonal (penalizações analíticas 1-Lipschitz/eikonal nos estudantes, raiz conservadora de elipsóides 1-Lipschitz, reajuste com restrições de valor+gradiente normal+Lipschitz dos 2.037 nós residuais, blending linear na octree e limite descritor Lipschitz auditado: o mesmo núcleo de 345,1 KB, seis LODs, RMS de superfície 0,004779, máximo 0,017240, normal 12,70°), a extensão Lipschitz interpolation-aware (agenda de cutoffs de seis LODs optimizada para interpolação 0/2/3/4/5/6, blending espacial smoothstep C1 na octree, perda acoplada de blend linear entre LODs adjacentes em 80 épocas de ajuste conjunto dos estudantes e quatro passes de reajuste de resíduos com restrições de endpoint/interpolação: RMS médio de superfície na interpolação contínua 0,011917→0,006525 (28,3% menor antes→depois do reajuste na agenda optimizada), RMS médio SDF 0,021797→0,010589 (51,4% menor), validação densa no LOD mais fino com RMS de superfície 0,001547, máximo 0,007482, normal 10,36°, IoU 0,9983, descritor Lipschitz conservador 2,6315 cobrindo endpoint e interpolação, mesmo núcleo de 345,1 KB / 2.049 nós / seis LODs, sem inferência neural em runtime), a extensão evolutiva todas-as-técnicas-NLM (warm-start da hierarquia Neural Evolutionary de 2.801 nós e aplicação de estudantes por LOD normal-aware com 1-Lipschitz/eikonal, ajuste fino acoplado de interpolação entre LODs adjacentes, projecção conservadora da raiz, blending espacial smoothstep C1, quatro passes de reajuste de resíduos com restrições endpoint/interpolação e limiar descritor auditado: 471,6 KB de núcleo (17,37× vs grelha), 2.801 nós, seis LODs com cutoffs 0/1/2/3/4/5, RMS de superfície no LOD mais fino 0,001440, máximo 0,006806, normal 9,83°, IoU 0,9967, RMS médio de superfície na interpolação contínua 0,033659→0,021380 antes→depois do reajuste (0,025506→0,021380 versus a linha de base evoluída pura), limiar descritor 4,0630 cobrindo endpoint e interpolação, sem inferência neural em runtime) e a estratégia independente Evolved Hierarchical SDF Compression (EHSC) (scout neural de geometria, dicionários compostos, templates residuais, seis perfis com guardas rígidas e LODs progressivos) — partilham um avaliador GLSL, um pipeline de validação e um formato versionado. O treinador neural-evolutivo inclui optimização híbrida avançada (NSGA-II/III/MOEA-D, CMA-ES/DE/Adam/L-BFGS, bandits de mutação adaptativa, propostas SIREN/hash/ensemble, aprendizagem activa, multi-fidelidade e arquivos Q-D) e co-ajusta volumes sólidos interiores/exteriores com a geometria de superfície usando perdas de margem de sinal e refinamento com guarda de sinal; a descendência é avaliada antes da selecção com elites campeãs garantidas para melhoria multi-geração monótona. Inclui um editor GLFW/Vulkan/ImGui, comparação A/B em tempo real, 48 modos de depuração, um Photosphere & Material Lab apenas de renderização com 13 materiais PBR, material básico opaco e refracção/reflexão realista de vidro dieléctrico, uma experiência de renderização em vidro 8+8 para todas as 22 variantes, interpolação linear contínua do campo LOD com transições de 1 s controladas pelo tempo (reprodução na linha temporal do editor, `sdfc render --lod-time T`, `sdfc query --lod-time T`, exportação H.264 MP4 com `sdfc animate --pingpong` e 44 ciclos por codec: material Basic + Glass 8+8, L0→Ln→L0 em ping-pong sem cortes), um painel de visualização unificado e interactivo em Vue 3 cuja vista padrão LOD animation reproduz o vídeo em ciclo para cada material (alternância Basic/Glass) com LODs clicáveis que pausam o ciclo e botão Play loop, além de Render / Difference map / LOD map / Material Lab, controlos por LOD e sem grelhas de imagens, 233 verificações automáticas na corrida completa actual, 52 testes do treinador e um relatório técnico consolidado de 191 páginas com uma galeria de 334 imagens e 44 ciclos MP4 de interpolação LOD (Basic + Glass 8+8).',
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++20', 'GPU Compute', 'SDF', 'LOD', '22 Codecs', 'Neural Evolutionary + NLM', 'All-NLM Techniques', 'Ray Marching', 'Octrees', 'Symbol Dictionary', 'Neural Evolution', 'Neural LOD Mimic', 'Normal-Aware Distillation', 'Lipschitz Constraints', 'Interpolation-Aware LOD', 'Eikonal Regularization', 'SDF Distillation', 'Hybrid Optimization', 'Solid-Volume Fitting', 'EHSC', 'Glass Rendering', 'LOD Interpolation', 'Ping-Pong MP4 Loops', 'Glass LOD Animation', 'GLSL 450', 'ImGui', 'Vue 3'],
    featured: true,
    visual: 'sdf-compress',
    created: '2026-12-18',
    updated: '2026-12-21'
  },
  {
    name: 'infinity-edge-web',
    repo: 'infinity-edge-web',
    url: 'https://github.com/hdlopesrocha/infinity-edge-web',
    pages: 'https://hdlopesrocha.github.io/infinity-edge-web/',
    apk: 'https://github.com/hdlopesrocha/infinity-edge-web/releases/latest/download/InfinityEdge-latest.apk',
    description: {
      en: 'AI-assisted XNA → web migration of Infinity Edge (2013): the original XNA 4.0 game — C# simulation, 13 AIs, CTF / time-trial rules, compiled XNB models, textures and sounds — running in the browser on Vue 3 + TypeScript + raw WebGL2, now with WebXR VR, a six-stage WebGL2 pipeline, zoom blur and a full GL HUD.',
      pt: 'Migração assistida por IA de XNA → web do Infinity Edge (2013): o jogo original em XNA 4.0 — simulação em C#, 13 IAs, regras de CTF / contra-relógio, modelos XNB compilados, texturas e sons — a correr no navegador com Vue 3 + TypeScript + WebGL2 puro, agora com VR WebXR, um pipeline WebGL2 de seis fases, desfoque de zoom e um HUD GL completo.'
    },
    longDescription: {
      en: 'The 2013 Windows Phone XNA sources and the compiled content-pipeline output were ported piece by piece: an XNB model converter, BasicEffect-exact GLSL shaders, the level / menu XML data and the original physics and AI — rendered by a hand-written WebGL2 engine (no Three.js, no game framework). Now includes WebXR immersive VR (with a split-screen fallback, gyro + drag-look, tap-to-recenter, gaze-dwell menu clicks), a six-stage framebuffer pipeline (sky / models / billboards / blur / UI / final) with zoom blur and deferred depth test, a per-eye WebGL HUD, missile-lock warnings, 16 px UI padding, and HTTPS dev serving.',
      pt: 'Os fontes XNA de 2013 para Windows Phone e a saída compilada do pipeline de conteúdos foram portados peça a peça: um conversor de modelos XNB, shaders GLSL fiéis ao BasicEffect, os dados XML de níveis / menus e a física e IA originais — renderizados por um motor WebGL2 escrito à mão (sem Three.js, sem framework de jogos). Inclui agora VR imersivo WebXR (com uma alternativa de ecrã dividido, giroscópio + arrasto, toque para recentrar, cliques de menu por fixação do olhar), um pipeline de framebuffer de seis fases (céu / modelos / billboards / desfoque / interface / final) com desfoque de zoom e teste de profundidade diferido, um HUD WebGL por olho, avisos de bloqueio de mísseis, 16 px de margem na interface e servidor de desenvolvimento HTTPS.'
    },
    category: 'vr',
    technologies: ['XNA → Web', 'AI-assisted port', 'WebGL2', 'GLSL', 'TypeScript', 'Vue 3', 'Vite', 'XNB Conversion', 'Game AI', 'WebXR VR'],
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
    video: 'https://www.youtube.com/watch?v=qsaNWbTsbjA',
    description: {
      en: 'Browser-based, WebGL-powered reimplementation of Gource: paste a public Git repository URL and watch its history grow into an animated 2D map — directories branching like trees, files as size-scaled circles and authors flying between the files they touch.',
      pt: 'Reimplementação do Gource no navegador com WebGL: cole o URL de um repositório Git público e veja o histórico crescer num mapa 2D animado — pastas a ramificar como árvores, ficheiros como círculos dimensionados e autores a voar entre os ficheiros que tocam.'
    },
    longDescription: {
      en: 'Commit history is read straight from the provider’s REST API in the browser — nothing is cloned, uploaded or built on a server — then rendered by an independently written Three.js renderer with add / modify / delete / rename activity bursts.',
      pt: 'O histórico de commits é lido directamente da API REST do fornecedor no navegador — nada é clonado, enviado ou compilado num servidor — e depois renderizado por um renderizador Three.js escrito de raiz, com surtos de actividade de adição / modificação / eliminação / renomeação.'
    },
    technologies: ['Three.js', 'WebGL', 'TypeScript', 'Vue 3', 'Vite', 'GitHub API'],
    category: 'vr',
    featured: true,
    visual: 'gource',
    created: '2026-10-11',
    updated: '2026-10-12'
  },
  {
    name: 'nostr-webrtc',
    repo: 'nostr-webrtc',
    url: 'https://github.com/hdlopesrocha/nostr-webrtc',
    pages: 'https://hdlopesrocha.github.io/nostr-webrtc/',
    apk: 'https://github.com/hdlopesrocha/nostr-webrtc/releases/latest/download/NostrHall-latest.apk',
    description: {
      en: 'Serverless WebRTC rooms over Nostr relays: create public or password-encrypted offers for video, audio and data — share camera, mic, screen, chat and files, or broadcast — while the offerer becomes the room server, renews offers and relays media between guests.',
      pt: 'Salas WebRTC sem servidor de sinalização sobre relays Nostr: crie ofertas públicas ou cifradas com palavra-passe para vídeo, áudio e dados — partilhe câmara, microfone, ecrã, chat e ficheiros, ou faça difusão — enquanto quem cria a oferta se torna o servidor da sala, renova as ofertas e retransmite média entre convidados.'
    },
    longDescription: {
      en: 'A Vue 3 app plus an open protocol: single-use kind-30069 offers and kind-1069 answers live briefly on relays under a shared hashtag and are deleted (NIP-09) once consumed, while ephemeral kind-20069 signals drive renegotiation. Hosts keep a renewable pool of offer slots, run send-only, receive-and-redistribute or full duplex rooms, and manage a localStorage folder explorer whose shared files are listed as metadata only and streamed over the data channel on request. Includes a live API & Protocol page, the window.NostrWebRTC JavaScript API, a per-client nsec stored in localStorage and a development relay.',
      pt: 'Uma aplicação Vue 3 e um protocolo aberto: ofertas descartáveis kind 30069 e respostas kind 1069 vivem brevemente nos relays sob uma hashtag comum e são apagadas (NIP-09) quando consumidas, enquanto sinais efémeros kind 20069 conduzem a renegociação. O anfitrião mantém um conjunto renovável de ofertas, salas só de envio, de recepção e redistribuição ou totalmente bidireccionais, e gere um explorador de pastas em localStorage cujos ficheiros partilhados são listados apenas como metadados e transmitidos pelo canal de dados quando pedidos. Inclui uma página viva de API e Protocolo, a API JavaScript window.NostrWebRTC, um nsec por cliente guardado em localStorage e um relay de desenvolvimento.'
    },
    category: 'web',
    technologies: ['Vue 3', 'TypeScript', 'WebRTC', 'Nostr', 'NIP-09', 'NIP-16', 'NIP-40', 'AES-256-GCM', 'PBKDF2', 'Data Channels', 'localStorage', 'Vite'],
    featured: true,
    visual: 'nostr-webrtc',
    created: '2026-12-16',
    updated: '2026-12-16'
  },
  {
    name: 'open-sky',
    repo: 'open-sky',
    url: 'https://github.com/hdlopesrocha/open-sky',
    pages: 'https://hdlopesrocha.github.io/open-sky/',
    apk: 'https://github.com/hdlopesrocha/open-sky/releases/latest/download/OpenSkyVR-latest.apk',
    description: {
      en: 'Real-time 360° planetarium web app: point your phone (GPS + gyroscope) at the sky to see NASA’s real all-sky map, live planets, Pluto, moons, JPL asteroids and CelesTrak satellites in their true places — with swipe fallback, Cardboard stereo VR, AR camera passthrough and a signed Android VR/AR app.',
      pt: 'Aplicação web de planetário em tempo real 360°: aponte o telemóvel (GPS + giroscópio) para o céu e veja o mapa real do céu da NASA, planetas, Plutão, luas, asteroides do JPL e satélites CelesTrak nas suas posições verdadeiras — com controlo por toque, VR estéreo Cardboard, passagem da câmara em realidade aumentada e uma app Android VR/AR assinada.'
    },
    longDescription: {
      en: 'Pluto, Moon phases and all planets are computed on-device with Astronomical Engine; asteroids and planetary moons come live from JPL Horizons with a Keplerian fallback; ~270 satellites are propagated with SGP4. The same build includes a self-contained Cardboard stereo renderer with lens pre-distortion and gaze selection, an AR passthrough overlay, and a native Android WebView shell with rotation-vector sensors, offline assets and a signed release build.',
      pt: 'Plutão, as fases da Lua e todos os planetas são calculados no dispositivo com Astronomical Engine; asteroides e luas planetárias vêm em directo do JPL Horizons com uma alternativa kepleriana; ~270 satélites são propagados com SGP4. A mesma build inclui um renderizador VR estéreo Cardboard com pré-distorção de lentes e selecção por olhar, uma sobreposição de realidade aumentada e uma aplicação Android nativa em WebView com sensores de vector de rotação, recursos offline e uma versão assinada.'
    },
    category: 'vr',
    technologies: ['Vue 3', 'TypeScript', 'Three.js', 'WebGL', 'Cardboard VR', 'AR Passthrough', 'Astronomy Engine', 'JPL Horizons', 'CelesTrak', 'Android'],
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
      en: 'Road Copilot — Android navigation and predictive voice co-driver: OpenStreetMap routing, curve and hazard analysis, OBD-II telemetry and diagnostics, gear advice, offline maps and Android Auto, plus 11 local-first intelligence systems for prediction, learning, 3D replay and simulation.',
      pt: 'Road Copilot — navegação Android e co-piloto de voz preditivo: rotas OpenStreetMap, análise de curvas e perigos, telemetria e diagnósticos OBD-II, sugestões de mudança, mapas offline e Android Auto, mais 11 sistemas de inteligência local-first para predição, aprendizagem, replay 3D e simulação.'
    },
    longDescription: {
      en: 'A 27-module Kotlin project with pure-JVM domain engines and a Jetpack Compose app: predictive road look-ahead (250 m–2 km) with coherent curve-sequence guidance while every curve is still announced; personalised driving and vehicle calibration learning; Open-Meteo weather with cached environmental risk prediction and offline geometric fallback; predictive diagnostics; multi-criteria route scoring; local road memory; 3D trip recording and replay; a confidence engine, predictive context engine and co-driver simulator. Includes 196 automated tests, LaTeX documentation and a Vue landing page.',
      pt: 'Um projecto Kotlin de 27 módulos com motores de domínio em JVM puro e uma app Jetpack Compose: antecipação preditiva da estrada (250 m–2 km) com orientação coerente para sequências de curvas mantendo cada curva anunciada; aprendizagem pessoal de condução e calibração do veículo; meteorologia Open-Meteo com previsão de riscos ambientais em cache e análise geométrica offline; diagnósticos preditivos; avaliação multicritério de rotas; memória local de estrada; gravação e replay 3D de viagens; motor de confiança, contexto preditivo e simulador de co-piloto. Inclui 196 testes automatizados, documentação LaTeX e uma landing page Vue.'
    },
    category: 'mobile',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'OpenStreetMap', 'MapLibre', 'OBD-II', 'Android Auto', 'Offline Routing', 'TTS', 'Predictive AI', 'Room', 'Vue 3'],
    featured: true,
    visual: 'road',
    created: '2026-12-16',
    updated: '2026-12-18'
  },
  {
    name: 'sdf-buildings',
    repo: 'sdf-buildings',
    url: 'https://github.com/hdlopesrocha/sdf-buildings',
    pages: 'https://hdlopesrocha.github.io/sdf-buildings/',
    description: {
      en: 'Five real-time ray-marched monuments — the Pantheon, Parthenon, Tower of Babel, Lighthouse of Alexandria and Eiffel Tower — drawn entirely from signed distance fields, with no meshes or textures.',
      pt: 'Cinco monumentos ray-marched em tempo real — o Panteão, o Partenon, a Torre de Babel, o Farol de Alexandria e a Torre Eiffel — desenhados inteiramente a partir de campos de distância com sinal, sem malhas nem texturas.'
    },
    longDescription: {
      en: 'A Vue 3 + WebGL2 app with a landing page and eight camera views per monument. Each scene is one procedural GLSL fragment-shader SDF: the Pantheon’s coffered dome and oculus, the painted Parthenon with its chryselephantine Athena, the ten-stage ziggurat of Babel with helical ramp and lapis-glazed gate, the three-tier Pharos with lantern fire, harbour and gilded Helios, and the 330 m Eiffel Tower with open iron lattice, Champ de Mars, Seine, Trocadéro and Haussmann’s Paris. Includes lazy per-scene shader compilation, temporal accumulation, HDR bloom, ACES tone mapping and traced water reflections.',
      pt: 'Uma aplicação Vue 3 + WebGL2 com landing page e oito vistas de câmara por monumento. Cada cena é um único SDF procedural em fragment shader GLSL: a cúpula com caixotões e óculo do Panteão, o Partenon pintado com a sua Atena criselefantina, o zigurate de dez pisos de Babel com rampa helicoidal e portal em lápis-lazúli, o Farol de três níveis com fogo na lanterna, porto e Hélio dourado, e a Torre Eiffel de 330 m com treliça de ferro, Champ de Mars, Sena, Trocadéro e Paris haussmanniana. Inclui compilação preguiçosa de shaders por cena, acumulação temporal, bloom HDR, tone mapping ACES e reflexões de água traçadas.'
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
      en: 'Two-way voice for OpenCode: talk to the agent (speech-to-text) and let it talk back (text-to-speech) — plus remote session control from Telegram, XMPP and Nostr.',
      pt: 'Voz bidireccional para o OpenCode: fale com o agente (fala-para-texto) e deixe-o responder (texto-para-fala) — além de controlo remoto de sessões via Telegram, XMPP e Nostr.'
    },
    category: 'ai',
    technologies: ['OpenCode Plugin', 'Two-way Voice', 'Whisper STT', 'Neural TTS', 'TypeScript', 'Telegram', 'XMPP', 'Nostr DMs', 'Session API'],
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
      en: 'Private, password-protected AI studio running entirely on your own machine: chat, music, video, voice, subtitles, images, documents and media tools — every model in Docker, behind one gateway, one shared file tree and one global job system.',
      pt: 'Estúdio de IA privado e protegido por palavra-passe, a correr inteiramente na sua máquina: chat, música, vídeo, voz, legendas, imagens, documentos e ferramentas multimédia — todos os modelos em Docker, atrás de um gateway, uma árvore de ficheiros partilhada e um sistema global de tarefas.'
    },
    longDescription: {
      en: 'A single Vue 3 app sits behind an authentication gateway that routes requests to containerised services for chat, ACE-Step music and DJ mixing, video pipelines, OmniVoice / Piper speech, Whisper subtitles, Diffusers images, PDF and document tools, translation, summaries, FFmpeg and yt-dlp. Every long task runs through a persistent job hub with per-component queues, live SSE progress and cancellation, while all services share one file tree.',
      pt: 'Uma única app Vue 3 fica atrás de um gateway de autenticação que encaminha pedidos para serviços contentorizados de chat, música ACE-Step e mistura DJ, pipelines de vídeo, voz OmniVoice / Piper, legendas Whisper, imagens Diffusers, ferramentas de PDF e documentos, tradução, resumos, FFmpeg e yt-dlp. Cada tarefa longa passa por um centro de tarefas persistente com filas por componente, progresso SSE em directo e cancelamento, enquanto todos os serviços partilham uma árvore de ficheiros.'
    },
    category: 'ai',
    technologies: ['Docker', 'Vue 3', 'Python', 'Local LLMs', 'Ollama', 'ACE-Step', 'Whisper', 'Piper TTS', 'Diffusers', 'FFmpeg', 'yt-dlp', 'QVAC'],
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
      en: 'ESP32 LoRa relay control: server node schedules remote relays over 868 MHz with .ics calendar uploads, web dashboard, OLED status and SHA-256 authenticated packets — docs site in Vue 3 + Vite.',
      pt: 'Controlo de relés LoRa com ESP32: o nó servidor agenda relés remotos a 868 MHz com carregamento de calendários .ics, painel web, estado em OLED e pacotes autenticados com SHA-256 — site de documentação em Vue 3 + Vite.'
    },
    category: 'hardware',
    technologies: ['ESP32', 'LoRa', 'Arduino', 'Relays', '.ics Scheduling', 'SHA-256', 'OLED', 'Vue 3'],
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
      en: 'Experimental volumetric smoke built on signed distance fields and ray marching.',
      pt: 'Fumo volumétrico experimental construído com campos de distância com sinal e ray marching.'
    },
    category: 'experimental',
    technologies: ['SDF', 'Ray Marching', 'Procedural Effects', 'Real-time', 'GPU'],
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
      en: 'Earlier Vulkan graphics project and rendering experiment.',
      pt: 'Projecto gráfico Vulkan anterior e experiência de renderização.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'GPU', 'Real-time'],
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
      en: 'Earlier OpenGL engine project and predecessor to the Vulkan engine; procedural / SDF origins.',
      pt: 'Projecto anterior de motor OpenGL e predecessor do motor Vulkan; origens procedurais / SDF.'
    },
    category: 'graphics',
    technologies: ['OpenGL', 'Real-time Graphics', 'Procedural', 'SDF', 'Engine'],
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
      en: 'AI and music experiment: generative / interactive musical ideas.',
      pt: 'Experiência de IA e música: ideias musicais generativas / interactivas.'
    },
    category: 'ai',
    technologies: ['AI', 'Music', 'Generative'],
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
      en: 'Virtual-reality music project: immersive, interactive musical experience.',
      pt: 'Projecto de música em realidade virtual: experiência musical imersiva e interactiva.'
    },
    category: 'vr',
    technologies: ['VR', 'Interactive Music', 'Immersive'],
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
      en: 'Web-based card generation tool.',
      pt: 'Ferramenta web de geração de cartões.'
    },
    category: 'web',
    technologies: ['Web', 'JavaScript', 'Generative UI'],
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
      en: 'HTML presentation about WebGL and the WebAudio API, delivered for CERN at TUHH Hamburg — Spring Campus 2019, with live music-visualization demos.',
      pt: 'Apresentação HTML sobre WebGL e a WebAudio API, apresentada para o CERN na TUHH Hamburgo — Spring Campus 2019, com demos ao vivo de visualização musical.'
    },
    category: 'experimental',
    technologies: ['WebGL', 'Web Audio', 'HTML', 'Presentation', 'CERN', 'TUHH'],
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
      en: 'Audio-reactive WebGL water: an uploaded sound file drives a simplex-noise wave mesh through FFT frequency data, with diffuse and specular shading.',
      pt: 'Água WebGL reactiva ao áudio: um ficheiro de som carregado alimenta uma malha de ondas de ruído simplex através de dados de frequência FFT, com sombreamento difuso e especular.'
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
      en: '2D canvas of 256 Perlin-noise circles pulsing to the FFT spectrum of an uploaded mp3.',
      pt: 'Canvas 2D com 256 círculos de ruído Perlin a pulsar ao ritmo do espectro FFT de um mp3 carregado.'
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
      en: 'Rotating WebGL sphere whose vertices breathe with an mp3’s frequency and waveform data, plus live spectrum charts.',
      pt: 'Esfera WebGL em rotação cujos vértices respiram com os dados de frequência e forma de onda de um mp3, além de gráficos de espectro em directo.'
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
      en: '128 polar Perlin rings on 2D canvas, warped in real time by the spectrum of an uploaded mp3.',
      pt: '128 anéis Perlin polares em canvas 2D, deformados em tempo real pelo espectro de um mp3 carregado.'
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
      en: 'Noise-driven 2D spiral visualizer with live time-domain and frequency charts from an uploaded track.',
      pt: 'Visualizador de espiral 2D com ruído, com gráficos em directo de domínio temporal e frequência a partir de uma faixa carregada.'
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
      en: 'Fullscreen WebGL shader blending grass, sand and dirt textures through an animated simplex-noise mask.',
      pt: 'Shader WebGL de ecrã inteiro que mistura texturas de erva, areia e terra através de uma máscara animada de ruído simplex.'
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
      en: '256-tap WebGL radial blur whose radius is driven by an mp3’s FFT bins mapped from the image center.',
      pt: 'Desfoque radial WebGL de 256 amostras cujo raio é guiado pelas bandas FFT de um mp3, mapeadas a partir do centro da imagem.'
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
      en: 'WebGL ripple effect distorting a background image with noise whose wavelength follows an mp3’s spectrum.',
      pt: 'Efeito de ondulação WebGL que distorce uma imagem de fundo com ruído cujo comprimento de onda segue o espectro de um mp3.'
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
      en: 'WebGL experiment rendering a face formed by Matrix-style digital rain, lit through a normal map with custom GLSL shaders.',
      pt: 'Experiência WebGL que renderiza um rosto formado por chuva digital ao estilo Matrix, iluminado através de um mapa de normais com shaders GLSL personalizados.'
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
      en: 'Website for “Aromas de Guidintesta”: Vue 3 + Bootstrap site with client-side routing, deployed to GitHub Pages.',
      pt: 'Site para “Aromas de Guidintesta”: site em Vue 3 + Bootstrap com routing no cliente, publicado no GitHub Pages.'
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
      en: 'Master thesis (IST, 2015): interactive multi-user video chat with recording, content overlay and collaborative text editor — Kurento mixing, QR detection and operational transforms via ot.js.',
      pt: 'Tese de mestrado (IST, 2015): videochat interactivo multiusador com gravação, sobreposição de conteúdo e editor de texto colaborativo — mistura Kurento, detecção de QR e transformações operacionais via ot.js.'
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
