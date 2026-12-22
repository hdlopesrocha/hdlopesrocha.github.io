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
      en: 'Flagship C++23 Vulkan engine: octree SDF raymarched terrain and water, true raymarched displacement, procedural CSG materials and texture studio, dynamic weather, real-world Lisbon and Madeira scenes and a headless agent API.',
      pt: 'Motor Vulkan principal em C++23: terreno e água ray-marched por octree SDF, deslocamento real ray-marched, materiais CSG procedurais e estúdio de texturas, clima dinâmico, cenas reais de Lisboa e Madeira e uma API de agente headless.'
    },
    longDescription: {
      en: 'Flagship C++23 engine built on modern Vulkan with runtime 1.4/1.3 feature detection. Terrain and water are ray-marched from an octree SDF with true raymarched displacement, LOD-locked SDF sun shadows and no shadow maps; rasterization adds instanced vegetation, effects and a shared ImGui/editor layer. Scenes span procedural and real-world worlds including Lisbon and Madeira, dynamic materials, weather and seasons, volumetric clouds, aurora, a full SDF primitive library, font-to-SDF 3D text, a GPU Procedural SDF Texture Studio, surface-following texture mapping, and a headless HTTP/WebSocket agent server for live scene control.',
      pt: 'Motor principal em C++23 construído sobre Vulkan moderno com detecção de funcionalidades 1.4/1.3 em runtime. Terreno e água são ray-marched a partir de um SDF octree com deslocamento real ray-marched, sombras solares SDF bloqueadas ao LOD e sem shadow maps; a rasterização acrescenta vegetação instanciada, efeitos e uma camada partilhada ImGui/editor. As cenas incluem mundos procedurais e reais como Lisboa e Madeira, materiais dinâmicos, clima e estações, nuvens volumétricas, aurora, biblioteca completa de primitivas SDF, texto 3D font-to-SDF, Procedural SDF Texture Studio na GPU, mapeamento de texturas surface-following e um servidor de agente HTTP/WebSocket headless para controlo de cena em directo.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++23', 'GPU', 'Ray Tracing', 'SDF', 'Octrees', 'Procedural Terrain', 'Surface Nets', 'Compute Shaders', 'Indirect Rendering'],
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
      en: 'LOD-aware hierarchical SDF compression: a C++20 / Vulkan framework that compresses triangle meshes into compact, executable signed distance fields — 24 GPU codecs including neural-evolutionary hierarchical analytical SDF, per-octree-LOD neural SDF mimic distillation, its normal-aware, Lipschitz-constrained/eikonal and interpolation-aware extensions (smoothstep octree blending, minimized adjacent-LOD interpolation errors), the Neural evolutionary + all NLM techniques codec, the Neural evolutionary + mixed-shape NLM codec (17-primitive LOD-0 root using all nine basic SDF primitive types with optimized non-uniform scale and quaternion rotations), and the new Neural evolutionary + rabbit-skeleton NLM codec (evolved octree warm start + detailed 69-joint/68-bone rabbit skeleton with a 19-vertebra vertebral column, five rib pairs, skull/jaw/snout, two ears, forelimbs, hindlimbs and tail, stored head/shoulder/elbow/wrist/hip/knee/hock pose rotations and 11 animation rules; 25 shapes anchored around bones using all nine basic SDF primitive types with 24 non-unit scales and 24 rotated quaternions; 473.4 KB core, 17.30× vs grid, six LODs, finest surface RMS 0.001323, max 0.007760, 10.08° normals, coarse LOD 0 surface RMS 0.010341, continuous interpolation mean surface RMS 0.090009→0.007101 before→after refit and 0.025506→0.007101 vs evolved baseline, descriptor lip 3.6118; color-coded skeleton overlay drawn in basic renders and embedded in both Basic and Glass 8+8 videos; 3629.60 ms finest / 13858.14 ms glass 8+8), per-region LOD, continuous linear L0→Ln→L0 ping-pong field interpolation with 1 s transitions, Basic material and Glass 8+8 MP4 loop videos as the default per-material viewer view (48 clips) with selectable LOD frames, certified/empirical error bounds, an interactive editor, a Photosphere & Material Lab and a 24-codec glass 8+8 rendering experiment.',
      pt: 'Compressão SDF hierárquica com LOD: uma framework C++20 / Vulkan que comprime malhas triangulares em campos de distância com sinal executáveis e compactos — 24 codecs GPU incluindo SDF analítico hierárquico neural-evolutivo, destilação neural SDF por LOD de octree, as suas variantes normal-aware, Lipschitz/eikonal e interpolation-aware (blending smoothstep na octree, erros minimizados nas interpolações entre LODs adjacentes), o codec Neural evolutionary + todas as técnicas NLM, o codec Neural evolutionary + NLM de formas mistas (raiz LOD-0 de 17 primitivas usando todos os nove tipos básicos de SDF com escala não-uniforme e rotações de quaternião optimizadas) e o novo codec Neural evolutionary + NLM de esqueleto de coelho (warm-start da octree evoluída + esqueleto detalhado de 69 juntas/68 ossos com coluna vertebral de 19 vértebras, cinco pares de costelas, crânio/mandíbula/focinho, duas orelhas, membros anteriores, membros posteriores e cauda, com rotações da cabeça, ombros, cotovelos, pulsos, ancas, joelhos e artelhos e 11 regras de animação; 25 formas ancoradas em torno dos ossos usando todos os nove tipos básicos de SDF com 24 escalas não unitárias e 24 quaterniões rodados; 473,4 KB de núcleo, 17,30× vs grelha, seis LODs, RMS de superfície no LOD mais fino 0,001323, máximo 0,007760, normais 10,08°, RMS de superfície no LOD 0 0,010341, RMS médio de superfície na interpolação contínua 0,090009→0,007101 antes→depois do reajuste e 0,025506→0,007101 vs linha de base evoluída, limiar descritor 3,6118; overlay do esqueleto codificado por cores desenhado nos renders básicos e embutido nos vídeos Basic e Glass 8+8; 3629,60 ms no LOD mais fino / 13858,14 ms glass 8+8), LOD por região, interpolação linear contínua do campo L0→Ln→L0 em ping-pong com transições de 1 s, vídeos MP4 em ciclo para material Basic e Glass 8+8 como vista padrão por material no visualizador (48 clipes) com LODs seleccionáveis, limites de erro certificados/empíricos, um editor interactivo, um Photosphere & Material Lab e uma experiência de renderização em vidro 8+8 para os 24 codecs.'
    },
    longDescription: {
      en: 'Converts rabbit.obj into a versioned .sdfc asset that is sphere-traced directly on the GPU without reconstructing the mesh: LOD 0 is an analytical CSG expression graph, higher LODs add sparse shared-vertex trilinear residuals on an adaptive octree, and compute shaders select LOD per region from screen-space error with hysteresis and temporal transitions. Twenty-four comparable algorithms — dense FP32/FP16 grids, deflate, narrow-band, Haar wavelets, hybrid octree residuals, parent-predicted recursive models, self-optimizing function discovery, a JPEG-inspired learned symbol dictionary, predictive and block-transform codecs, BC4 texture compression, lifting wavelets, tensor trains, adaptive per-region mixed-codec selection, neural-evolutionary hierarchical analytical SDF (standalone NumPy/PyTorch trainer + FLDD type-14 GPU execution without runtime neural inference), the per-octree-LOD neural SDF mimic codec (one compact neural student per octree LOD trained against the original SDF and distilled into an executable analytical FLDD type-14 hierarchy: 345.1 KB core, 23.74× vs grid, 2,049 nodes, six LODs), its normal-aware variant (auxiliary surface-normal student head plus normal-constrained leaf quadratic refits: same 345.1 KB core and six LODs, surface RMS 0.001477, mean normal error 9.63°, IoU 1.0000), its Lipschitz-constrained/eikonal extension (analytic 1-Lipschitz/eikonal student penalties, conservative 1-Lipschitz ellipsoid root, value+normal-gradient+1-Lipschitz hinge refits of all 2,037 residual nodes, linear octree blending and an audited conservative descriptor lip bound: same 345.1 KB core, six LODs, surface RMS 0.004779, max 0.017240, normal 12.70°), the interpolation-aware Lipschitz extension (interpolation-optimized six-LOD cutoff schedule 0/2/3/4/5/6, smoothstep C1 spatial octree blending, coupled adjacent-LOD linear interpolation blend loss during 80-epoch joint student fine-tuning plus four-pass endpoint/interpolation residual refits: continuous validation interpolation mean surface RMS 0.011917→0.006525 (28.3% lower before→after refit on the optimized schedule), mean SDF RMS 0.021797→0.010589 (51.4% lower), finest dense validation surface RMS 0.001547, max 0.007482, normal 10.36°, IoU 0.9983, conservative descriptor lip 2.6315 covering endpoint and interpolated-field gradient audits, same 345.1 KB core / 2,049 nodes / six LODs, no runtime neural inference), the evolutionary all-NLM extension (warm-starts the 2,801-node Neural Evolutionary octree and distills an NLM multi-ellipsoid LOD-0 root; normal-aware 1-Lipschitz/eikonal per-LOD students trained 300 epochs, 120-epoch coupled adjacent-LOD fine-tuning, conservative 8-ellipsoid root projection, smoothstep C1 octree blending at delta 0.08, six-pass endpoint/interpolation Lipschitz-hinge residual refits on 90,000 surface + 45,000 near + 42,000 lattice/domain probes and an audited descriptor lip: 472.1 KB core (17.35× vs grid), 2,801 nodes, 2,815 instructions, 8 root primitives, six LODs at cutoffs 0/1/2/3/4/5, finest surface RMS 0.001244, max 0.009887, normal 9.67°, IoU 1.0000, continuous interpolation mean surface RMS 0.094379→0.009563 before→after refit (0.025506→0.009563 surface and 0.029240→0.022883 SDF versus the pure evolved baseline), descriptor lip 6.8820 covering endpoints and interpolated fields, no runtime neural inference), the mixed-shape evolutionary all-NLM extension (17-primitive LOD-0 root using all nine basic SDF primitive types with optimized non-uniform scale and quaternion rotations; 20,000 deterministic hill-climb iterations; conservative root projection; 300-epoch normal-aware 1-Lipschitz/eikonal students; 120-epoch coupled fine-tuning; smoothstep C1 blending at delta 0.08; six-pass endpoint/interpolation residual refits on 90,000 surface + 45,000 near + 42,000 lattice/domain probes; finest surface RMS 0.001441, max 0.008127, normal 12.94°, IoU 1.0000, coarse LOD 0 RMS 0.010257, continuous interpolation mean surface RMS 0.091667→0.007069 before→after refit and 0.025506→0.007069 vs evolved baseline; descriptor lip 4.1806; 2828.75/1889.59 ms finest/auto-LOD and 9878.38 ms glass 8+8; 803.23 s CPU training), the rabbit-skeleton evolutionary all-NLM extension (detailed 69-joint/68-bone articulated rabbit skeleton with 19-vertebra vertebral column, five rib pairs, skull/jaw/snout, two 3-joint ears, forelimbs, hindlimbs and tail; stored head yaw/pitch/roll pose rotation plus shoulder/elbow/wrist and hip/knee/hock pose quaternions and 11 animation rules; 25 bone-anchored shapes using all nine basic SDF primitive types with 24 non-unit scales and 24 rotated quaternions refined by 12,000 deterministic hill-climb iterations within a 0.12 anchor radius; conservative root projection; 300-epoch normal-aware 1-Lipschitz/eikonal students; 120-epoch coupled fine-tuning; smoothstep C1 blending; six-pass endpoint/interpolation residual refits; descriptor lip 3.6118; 473.4 KB core, 17.30× vs grid, 2,801 nodes, 2,849 instructions, 25 root primitives, six LODs, finest surface RMS 0.001323, max 0.007760, 10.08° normals, IoU 0.9983, coarse LOD 0 surface RMS 0.010341, continuous interpolation mean surface RMS 0.090009→0.007101 before→after refit and 0.025506→0.007101 vs evolved baseline; basic ray time 3629.60 ms finest / 2450.73 ms auto-LOD / 13858.14 ms glass 8+8; skeleton.json + skeleton.overlay drawn onto basic renders and embedded in Basic and Glass 8+8 videos; 815.67 s CPU training) and the independent Evolved Hierarchical SDF Compression (EHSC) strategy (neural geometry scout, composite dictionaries, residual templates, six hard-guard profiles and progressive LODs) — share one GLSL evaluator, validation pipeline and format. The neural-evolutionary trainer includes advanced hybrid optimization (NSGA-II/III/MOEA-D, CMA-ES/DE/Adam/L-BFGS, adaptive mutation bandits, SIREN/hash/ensemble proposals, active learning, multi-fidelity and Q-D archives) and co-fits solid interior/exterior volumes with surface geometry using sign-margin losses and sign-guarded refinement; offspring are evaluated before selection with guaranteed champion elites for monotonic multi-generation improvement. Includes a GLFW/Vulkan/ImGui editor, real-time split/wipe A/B comparison, 48 debug views, a render-only Photosphere & Material Lab with 13 PBR materials, an opaque basic material and realistic dielectric glass refraction/reflection, a glass 8+8 material rendering experiment across all 24 variants, continuous linear LOD field interpolation with clock-time 1 s transitions (editor timeline playback, `sdfc render --lod-time T`, `sdfc query --lod-time T`, `sdfc animate --pingpong` H.264 MP4 export and 48 per-codec loops: Basic material + Glass 8+8, L0→Ln→L0 seamless ping-pong), a unified interactive Vue 3 viewer panel whose default LOD animation view plays the looping video for each material (Basic/Glass switch) with clickable LOD frames that pause the loop and a Play loop button, plus Render / Difference map / LOD map / Material Lab, per-LOD controls and no image grids, 241 automated checks in the current full run, 54 trainer tests and a 188-page unified scientific paper (one title, abstract, table of contents and bibliography, with all specialist designs/benchmarks integrated as internal sections) with a 378-image gallery and 48 continuous LOD animation MP4 loops (Basic + Glass 8+8), including the rabbit-skeleton codec\'s color-coded skeleton overlay in basic renders and both video materials.',
      pt: 'Converte rabbit.obj num activo versionado .sdfc que é ray-marched directamente na GPU sem reconstruir a malha: o LOD 0 é um grafo de expressões CSG analítico, os LODs superiores acrescentam resíduos trilineares esparsos em vértices partilhados sobre uma octree adaptativa, e compute shaders seleccionam o LOD por região a partir do erro em espaço de ecrã com histerese e transições temporais. Vinte e quatro algoritmos comparáveis — grelhas densas FP32/FP16, deflate, narrow-band, wavelets Haar, resíduos híbridos em octree, modelos recursivos previstos pelo pai, descoberta automática de funções, um dicionário de símbolos aprendido inspirado em JPEG, codecs preditivos e de transformadas por blocos, compressão de texturas BC4, wavelets lifting, tensor trains, selecção adaptativa multi-codec por região, SDF analítico hierárquico neural-evolutivo (treinador autónomo NumPy/PyTorch + execução GPU FLDD tipo 14 sem inferência neural em runtime), o codec de imitação neural SDF por LOD de octree (um estudante neural compacto por LOD treinado contra o SDF original e destilado numa hierarquia analítica FLDD tipo 14 executável: 345,1 KB de núcleo, 23,74× vs grelha, 2.049 nós, seis LODs), a sua variante normal-aware (cabeça auxiliar de normais de superfície por estudante mais reajuste de resíduos quadráticos nas folhas com restrições de valor e gradiente: o mesmo núcleo de 345,1 KB e seis LODs, RMS de superfície 0,001477, erro normal médio 9,63°, IoU 1,0000), a sua extensão Lipschitz/eikonal (penalizações analíticas 1-Lipschitz/eikonal nos estudantes, raiz conservadora de elipsóides 1-Lipschitz, reajuste com restrições de valor+gradiente normal+Lipschitz dos 2.037 nós residuais, blending linear na octree e limite descritor Lipschitz auditado: o mesmo núcleo de 345,1 KB, seis LODs, RMS de superfície 0,004779, máximo 0,017240, normal 12,70°), a extensão Lipschitz interpolation-aware (agenda de cutoffs de seis LODs optimizada para interpolação 0/2/3/4/5/6, blending espacial smoothstep C1 na octree, perda acoplada de blend linear entre LODs adjacentes em 80 épocas de ajuste conjunto dos estudantes e quatro passes de reajuste de resíduos com restrições de endpoint/interpolação: RMS médio de superfície na interpolação contínua 0,011917→0,006525 (28,3% menor antes→depois do reajuste na agenda optimizada), RMS médio SDF 0,021797→0,010589 (51,4% menor), validação densa no LOD mais fino com RMS de superfície 0,001547, máximo 0,007482, normal 10,36°, IoU 0,9983, descritor Lipschitz conservador 2,6315 cobrindo endpoint e interpolação, mesmo núcleo de 345,1 KB / 2.049 nós / seis LODs, sem inferência neural em runtime), a extensão evolutiva todas-as-técnicas-NLM (warm-start da octree Neural Evolutionary de 2.801 nós e destilação de uma raiz NLM multi-elipsóide LOD-0; estudantes por LOD normal-aware com 1-Lipschitz/eikonal treinados 300 épocas, 120 épocas de ajuste fino acoplado de interpolação entre LODs adjacentes, projecção conservadora da raiz de 8 elipsóides, blending espacial smoothstep C1 com delta 0,08, seis passes de reajuste de resíduos com restrições endpoint/interpolação e 1-Lipschitz sobre 90.000 amostras de superfície + 45.000 próximas + 42.000 de rede/domínio e limiar descritor auditado: 472,1 KB de núcleo (17,35× vs grelha), 2.801 nós, 2.815 instruções, 8 primitivas na raiz, seis LODs com cutoffs 0/1/2/3/4/5, RMS de superfície no LOD mais fino 0,001244, máximo 0,009887, normal 9,67°, IoU 1,0000, RMS médio de superfície na interpolação contínua 0,094379→0,009563 antes→depois do reajuste (0,025506→0,009563 superfície e 0,029240→0,022883 SDF versus a linha de base evoluída pura), limiar descritor 6,8820 cobrindo endpoint e interpolação, sem inferência neural em runtime), a extensão evolutiva todas-as-técnicas-NLM de formas mistas (raiz LOD-0 de 17 primitivas usando todos os nove tipos básicos de SDF com escala não-uniforme e rotações de quaternião optimizadas; 20.000 iterações determinísticas de hill-climb; projecção conservadora da raiz; estudantes normal-aware com 1-Lipschitz/eikonal treinados 300 épocas; 120 épocas de ajuste fino acoplado; blending espacial smoothstep C1 com delta 0,08; seis passes de reajuste de resíduos endpoint/interpolação sobre 90.000 amostras de superfície + 45.000 próximas + 42.000 de rede/domínio; RMS de superfície no LOD mais fino 0,001441, máximo 0,008127, normal 12,94°, IoU 1,0000, RMS no LOD 0 0,010257, RMS médio de superfície na interpolação contínua 0,091667→0,007069 antes→depois do reajuste e 0,025506→0,007069 vs linha de base evoluída; limiar descritor 4,1806; 2828,75/1889,59 ms no LOD mais fino/auto-LOD e 9878,38 ms glass 8+8; 803,23 s de treino CPU), a extensão evolutiva todas-as-técnicas-NLM de esqueleto de coelho (esqueleto articulado detalhado de 69 juntas/68 ossos com coluna vertebral de 19 vértebras, cinco pares de costelas, crânio/mandíbula/focinho, duas orelhas de 3 juntas, membros anteriores, membros posteriores e cauda; rotação da cabeça em yaw/pitch/roll armazenada mais quaterniões de pose de ombro/cotovelo/pulso e anca/joelho/artelho e 11 regras de animação; 25 formas ancoradas em ossos usando todos os nove tipos básicos de SDF com 24 escalas não unitárias e 24 quaterniões rodados refinados por 12.000 iterações determinísticas de hill-climb dentro de um raio de âncora de 0,12; projecção conservadora da raiz; estudantes normal-aware com 1-Lipschitz/eikonal treinados 300 épocas; 120 épocas de ajuste fino acoplado; blending smoothstep C1; seis passes de reajuste de resíduos endpoint/interpolação; limiar descritor 3,6118; 473,4 KB de núcleo, 17,30× vs grelha, 2.801 nós, 2.849 instruções, 25 primitivas na raiz, seis LODs, RMS de superfície no LOD mais fino 0,001323, máximo 0,007760, normais 10,08°, IoU 0,9983, RMS de superfície no LOD 0 0,010341, RMS médio de superfície na interpolação contínua 0,090009→0,007101 antes→depois do reajuste e 0,025506→0,007101 vs linha de base evoluída; tempo de ray básico 3629,60 ms no LOD mais fino / 2450,73 ms auto-LOD / 13858,14 ms glass 8+8; skeleton.json + skeleton.overlay desenhados nos renders básicos e embutidos nos vídeos Basic e Glass 8+8; 815,67 s de treino CPU) e a estratégia independente Evolved Hierarchical SDF Compression (EHSC) (scout neural de geometria, dicionários compostos, templates residuais, seis perfis com guardas rígidas e LODs progressivos) — partilham um avaliador GLSL, um pipeline de validação e um formato versionado. O treinador neural-evolutivo inclui optimização híbrida avançada (NSGA-II/III/MOEA-D, CMA-ES/DE/Adam/L-BFGS, bandits de mutação adaptativa, propostas SIREN/hash/ensemble, aprendizagem activa, multi-fidelidade e arquivos Q-D) e co-ajusta volumes sólidos interiores/exteriores com a geometria de superfície usando perdas de margem de sinal e refinamento com guarda de sinal; a descendência é avaliada antes da selecção com elites campeãs garantidas para melhoria multi-geração monótona. Inclui um editor GLFW/Vulkan/ImGui, comparação A/B em tempo real, 48 modos de depuração, um Photosphere & Material Lab apenas de renderização com 13 materiais PBR, material básico opaco e refracção/reflexão realista de vidro dieléctrico, uma experiência de renderização em vidro 8+8 para todas as 24 variantes, interpolação linear contínua do campo LOD com transições de 1 s controladas pelo tempo (reprodução na linha temporal do editor, `sdfc render --lod-time T`, `sdfc query --lod-time T`, exportação H.264 MP4 com `sdfc animate --pingpong` e 48 ciclos por codec: material Basic + Glass 8+8, L0→Ln→L0 em ping-pong sem cortes), um painel de visualização unificado e interactivo em Vue 3 cuja vista padrão LOD animation reproduz o vídeo em ciclo para cada material (alternância Basic/Glass) com LODs clicáveis que pausam o ciclo e botão Play loop, além de Render / Difference map / LOD map / Material Lab, controlos por LOD e sem grelhas de imagens, 241 verificações automáticas na corrida completa actual, 54 testes do treinador e um relatório técnico consolidado de 200 páginas com uma galeria de 378 imagens e 48 ciclos MP4 de interpolação LOD (Basic + Glass 8+8), incluindo o overlay do esqueleto codificado por cores do codec de esqueleto de coelho nos renders básicos e em ambos os materiais de vídeo.'
    },
    category: 'graphics',
    technologies: ['Vulkan', 'C++20', 'GPU Compute', 'SDF', 'LOD', '24 Codecs', 'Neural Evolutionary + NLM', 'Mixed-Shape NLM', 'Rabbit-Skeleton NLM', 'Skeleton Overlay', 'Scale & Rotation Root', 'All-NLM Techniques', 'Ray Marching', 'Octrees', 'Symbol Dictionary', 'Neural Evolution', 'Neural LOD Mimic', 'Normal-Aware Distillation', 'Lipschitz Constraints', 'Interpolation-Aware LOD', 'Eikonal Regularization', 'SDF Distillation', 'Hybrid Optimization', 'Solid-Volume Fitting', 'EHSC', 'Glass Rendering', 'LOD Interpolation', 'Ping-Pong MP4 Loops', 'Glass LOD Animation', 'GLSL 450', 'ImGui', 'Vue 3'],
    featured: true,
    visual: 'sdf-compress',
    created: '2026-12-18',
    updated: '2026-12-22'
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
    video: 'https://www.youtube.com/watch?v=qsaNWbTsbjA',
    description: {
      en: 'Browser-based WebGL reimplementation of Gource: load one or more Git repositories and watch their histories grow as an animated 3D map of lit spheres sized by file size, with author trails, background music, VR/head tracking and deterministic 60 fps video export.',
      pt: 'Reimplementação WebGL do Gource no navegador: carregue um ou mais repositórios Git e veja o histórico crescer num mapa 3D animado de esferas iluminadas dimensionadas pelo tamanho dos ficheiros, com trilhos de autores, música de fundo, VR/head tracking e exportação de vídeo determinística a 60 fps.'
    },
    longDescription: {
      en: 'Repository history is read in the browser from GitHub/GitLab REST APIs with two-level memory/IndexedDB caching, rate-limit budgeting and no cloning or server. An independently written Three.js renderer shows one or more projects side by side as instanced lit spheres sized by real file size, tree branches, author avatars, activity bursts, panels, minimaps and heatmaps. Includes deterministic 60 fps WebCodecs video export to WebM/VP9 or MP4/H.264 with mixed Opus/AAC background music, live capture, VR/3D spheres, gamepad and head-tracking support.',
      pt: 'O histórico dos repositórios é lido no navegador através das APIs REST GitHub/GitLab, com cache em dois níveis memória/IndexedDB, gestão de rate limits e sem clonagem nem servidor. Um renderizador Three.js escrito de raiz mostra um ou mais projectos lado a lado como esferas iluminadas instanciadas dimensionadas pelo tamanho real dos ficheiros, ramos de árvores, avatares de autores, surtos de actividade, painéis, minimapas e heatmaps. Inclui exportação determinística de vídeo a 60 fps via WebCodecs para WebM/VP9 ou MP4/H.264 com música de fundo Opus/AAC, captura em directo, esferas VR/3D, gamepad e head tracking.'
    },
    technologies: ['Three.js', 'WebGL', 'TypeScript', 'Vue 3', 'Vite', 'GitHub API', 'WebCodecs', 'Web Audio', 'VR'],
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
      en: 'Nostr Hall — serverless P2P WebRTC rooms, a self-custodial Bitcoin marketplace and an encrypted messenger on Nostr: share video, audio, screen and files, chat and call over NIP-04 DMs, and settle 2-of-2 Bitcoin escrow directly between buyer and seller.',
      pt: 'Nostr Hall — salas P2P WebRTC sem servidor, um mercado Bitcoin auto-custodiado e um mensageiro cifrado sobre Nostr: partilhe vídeo, áudio, ecrã e ficheiros, converse e faça chamadas por DMs NIP-04 e liquide escrow Bitcoin 2-of-2 directamente entre comprador e vendedor.'
    },
    longDescription: {
      en: 'A Vue 3 + TypeScript app and open Nostr protocol: single-use kind-30069 offers, kind-1069 answers and ephemeral kind-20069 renegotiation signals drive serverless multi-guest WebRTC rooms with AES-256-GCM password encryption, NIP-09 deletion and NIP-40 expiry. Nostr Hall adds product catalogues, encrypted stores and images (kinds 30070/30071), a cart and orders (kind 30072), a self-custodial 2-of-2 P2WSH Bitcoin escrow flow (kinds 30073/1074), NIP-04 Messenger with 1:1 calls, live location sharing, NIP-56 community moderation, an Android WebView app, an API & Protocol page and the window.NostrHall/window.NostrWebRTC JavaScript API.',
      pt: 'Uma aplicação Vue 3 + TypeScript e protocolo aberto sobre Nostr: ofertas descartáveis kind 30069, respostas kind 1069 e sinais efémeros kind 20069 alimentam salas WebRTC sem servidor para vários convidados, com cifra por palavra-passe AES-256-GCM, eliminação NIP-09 e expiração NIP-40. O Nostr Hall acrescenta catálogos de produtos, lojas e imagens cifradas (kinds 30070/30071), carrinho e encomendas (kind 30072), escrow Bitcoin auto-custodiado 2-of-2 P2WSH (kinds 30073/1074), Messenger NIP-04 com chamadas 1:1, partilha de localização em tempo real, moderação comunitária NIP-56, app Android WebView, página de API & Protocolo e a API JavaScript window.NostrHall/window.NostrWebRTC.'
    },
    category: 'web',
    technologies: ['Vue 3', 'TypeScript', 'WebRTC', 'Nostr', 'Bitcoin Escrow', 'NIP-04', 'NIP-09', 'NIP-16', 'NIP-40', 'NIP-56', 'AES-256-GCM', 'PBKDF2', 'OpenStreetMap', 'Android'],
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
      en: 'Road Copilot — Android navigation and predictive voice co-driver: OpenStreetMap routing, curve and hazard analysis, OBD-II telemetry and diagnostics, gear advice, 53 European offline map packs, Android Auto, 48 European languages and 11 local-first intelligence systems.',
      pt: 'Road Copilot — navegação Android e co-piloto de voz preditivo: rotas OpenStreetMap, análise de curvas e perigos, telemetria e diagnósticos OBD-II, sugestões de mudança, 53 pacotes de mapas offline europeus, Android Auto, 48 línguas europeias e 11 sistemas de inteligência local-first.'
    },
    longDescription: {
      en: 'A 27-module Kotlin project with pure-JVM domain engines and a Jetpack Compose app: 244 automated tests across 37 test classes, LaTeX documentation and a Vue 3 landing page. It combines OSM/MapLibre navigation, 48 European languages, predictive road look-ahead and voice guidance (250 m–2 km), road/hazard geometry, OBD-II telemetry and diagnostics, 249-vehicle gear advice, driving profiles, offline routing with 53 European map packs, Android Auto, GPX routes and eleven local-first intelligence systems spanning predictive context, weather risk, driving-profile learning, 3D trip replay and a co-driver simulator.',
      pt: 'Projecto Kotlin de 27 módulos com motores de domínio em JVM puro e uma app Jetpack Compose: 244 testes automatizados em 37 classes de teste, documentação LaTeX e landing page em Vue 3. Combina navegação OSM/MapLibre, 48 línguas europeias, antecipação preditiva da estrada e voz (250 m–2 km), geometria de estradas e perigos, telemetria e diagnósticos OBD-II, sugestões de mudança para 249 veículos, perfis de condução, encaminhamento offline com 53 pacotes de mapas europeus, Android Auto, rotas GPX e onze sistemas de inteligência local-first que incluem contexto preditivo, risco meteorológico, aprendizagem de condução, replay 3D de viagens e simulador de co-piloto.'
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
