(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const products = {
    headphones: {
      name: 'Unbreakable Learning Headphones',
      code: 'H',
      image: 'assets/renders/headphones-flexlock.png',
      alt: 'Concept render of the learning headphones with a released sealed earcup and replaceable armour',
      components: [
        { id:'H01', name:'Continuous Flex Headband', category:'Primary structure', description:'A hinge-free spring structure distributes bending loads across the crown instead of concentrating them at a folding joint.', material:'301 / 17-7PH spring strip candidate + TPE overmould', load:'Repeated opening, torsion and child handling', test:'Nonlinear FEA + instrumented flex-cycle rig', service:'Factory-replaceable band module', maturity:42, status:'PROTOTYPE TARGET', x:49, y:18 },
        { id:'H02', name:'FlexLock™ Release Joint', category:'Overload protection', description:'A keyed detent releases the sealed earcup when torque exceeds the normal-use window, then accepts a single correct click-back orientation.', material:'POM/PA carrier + stainless detent + silicone damper', load:'Candidate release window 1.1–1.5 N·m', test:'Torque sweep, abuse cycles and child-force study', service:'Replaceable latch cartridge', maturity:38, status:'CALCULATION TARGET', x:75, y:38 },
        { id:'H03', name:'Floating Yoke', category:'Load transfer', description:'The yoke allows controlled cup articulation and steers overload into FlexLock rather than the shell or driver frame.', material:'GF30 polyamide candidate + rounded metal pin', load:'Clamp, twist and asymmetric impact', test:'FEA + three-axis load rig', service:'Tool-replaceable module', maturity:36, status:'PROTOTYPE TARGET', x:67, y:48 },
        { id:'H04', name:'Snap-Back Impact Armour', category:'Impact protection', description:'Large external armour segments deflect or disengage under an awkward impact, protecting the sealed inner pod without producing choking-sized fragments.', material:'PC-ABS carrier + 60–70A TPE bumper candidate', load:'Routine drops, edge strikes and abrasion', test:'IEC 60068 screening + custom multi-face drops', service:'Tool-free oversized replacement', maturity:44, status:'PROTOTYPE TARGET', x:25, y:67 },
        { id:'H05', name:'Washable Cushion Ring', category:'Human interface', description:'A keyed twist-click cushion ring supports cleaning and replacement without opening the electronics enclosure.', material:'Closed-cell foam + wipeable knit/TPU skin', load:'Compression, sweat, cleaning and pull', test:'Compression set, wipe chemistry and retention', service:'User-replaceable hygiene part', maturity:48, status:'MATERIAL SCREEN', x:38, y:61 },
        { id:'H06', name:'36 mm Speech Driver', category:'Electroacoustics', description:'The driver and front volume are tuned for VexSpark™ speech intelligibility rather than exaggerated bass.', material:'PEN diaphragm candidate + copper coil + NdFeB motor', load:'Acoustic excursion and mechanical shock', test:'HATS/coupler response, THD and rub/buzz', service:'Sealed pod replacement', maturity:31, status:'ACOUSTIC TARGET', x:64, y:64 },
        { id:'H07', name:'DSP + Hardware Limiter', category:'Safety electronics', description:'A calibrated DSP path tracks dose and enforces output independently of the mobile App volume control.', material:'Low-power audio SoC + calibrated gain chain', load:'Codec changes, faults and maximum digital input', test:'EN 50332 methods + fault injection', service:'Signed firmware / board service', maturity:46, status:'ARCHITECTURE SET', x:73, y:62 },
        { id:'H08', name:'Protected 800 mAh Cell', category:'Energy system', description:'The battery sits inside a crush-isolated sealed cup zone with protection, temperature sensing and charge-current control.', material:'Certified Li-ion pouch candidate + rigid shield', load:'Charge, drop, crush and thermal abuse', test:'IEC 62133-2, UN 38.3 and product abuse', service:'Authorised replacement only', maturity:26, status:'CELL NOT SELECTED', x:28, y:61 },
        { id:'H09', name:'Private Voice Microphones', category:'Interaction', description:'Optional beamforming microphones support VexSpark™ interaction with a physical mute control and visible capture state.', material:'MEMS pair + acoustic mesh + hardware switch', load:'Speech capture, wind and liquid splash', test:'SNR, privacy state and ingress tests', service:'Sealed pod replacement', maturity:28, status:'OPTIONAL MODULE', x:77, y:70 },
        { id:'H10', name:'USB-C + Secure Dock Interface', category:'Power and service', description:'Protected USB-C and classroom dock contacts provide controlled charging, diagnostics and firmware recovery.', material:'Reinforced connector + sealed contact insert', load:'Insertion cycles, cable trips and liquid exposure', test:'Cycle, pull, ESD, ingress and common-charger review', service:'Replaceable I/O insert', maturity:41, status:'PROTOTYPE TARGET', x:80, y:76 }
      ]
    },
    buds: {
      name: 'Unbreakable Learning Buds',
      code: 'B',
      image: 'assets/renders/learning-buds.png',
      alt: 'Concept render of retained open-fit learning buds with flexible hooks and a rugged charging case',
      components: [
        { id:'B01', name:'Retained Flex Neckband', category:'Primary structure', description:'The short one-piece neckband keeps both pods together, reducing loose-part loss while carrying power and data in a protected flex path.', material:'Silicone/TPE over flexible FPC and aramid restraint', load:'Tension, torsion, knotting and sweat', test:'Repeated bend, tensile and chemical wipe tests', service:'Whole assembly replacement', maturity:39, status:'PROTOTYPE TARGET', x:48, y:22 },
        { id:'B02', name:'Reboundable Ear Hook', category:'Human interface', description:'A broad soft hook retains the pod without a deep canal seal and rebounds after deformation.', material:'Skin-contact silicone over superelastic core candidate', load:'Fit, pull, twist and repeated deformation', test:'Anthropometric fit panel + cycle rig', service:'Integrated, no loose hook', maturity:30, status:'FIT STUDY REQUIRED', x:30, y:54 },
        { id:'B03', name:'Directional Open-Fit Pod', category:'Acoustic geometry', description:'The near-ear outlet aims speech toward the pinna while leaving the canal open; use in noisy spaces requires careful dose validation.', material:'Sealed PC-ABS pod + hydrophobic mesh', load:'Position variation, sweat and abrasion', test:'Head/torso simulator + fit variation sweep', service:'Sealed pod module', maturity:27, status:'ACOUSTIC CONCEPT', x:25, y:68 },
        { id:'B04', name:'Near-Ear Micro Driver', category:'Electroacoustics', description:'A compact driver uses speech-weighted tuning and per-unit calibration to maintain intelligibility at the lowest practical exposure.', material:'Composite micro-diaphragm + micro motor', load:'Excursion, occlusion variation and drop', test:'HATS/coupler mapping + THD', service:'Sealed pod replacement', maturity:23, status:'DRIVER NOT SELECTED', x:35, y:70 },
        { id:'B05', name:'DSP + Output Limiter', category:'Safety electronics', description:'The same protected listening policy used by the headphones is calibrated for the less predictable open-fit acoustic path.', material:'LE Audio SoC + calibrated amplifier', load:'Maximum input, codec and pairing faults', test:'Dose model correlation + fault injection', service:'Signed firmware', maturity:42, status:'ARCHITECTURE SET', x:71, y:66 },
        { id:'B06', name:'Neckband Battery Module', category:'Energy system', description:'Keeping the principal battery away from the ear reduces pod mass and gives the enclosure more room for mechanical protection.', material:'Protected 300 mAh Li-ion candidate', load:'Bend isolation, charge and impact', test:'IEC 62133-2, UN 38.3 and flex abuse', service:'Authorised assembly replacement', maturity:24, status:'CELL NOT SELECTED', x:50, y:31 },
        { id:'B07', name:'Protected Charge Contacts', category:'Power interface', description:'Recessed low-voltage contacts engage only inside the keyed case pocket and are isolated from audio operation.', material:'Gold-plated spring contacts + silicone seal', load:'Contamination, cycles and misalignment', test:'Contact resistance, salt/sweat and ESD', service:'Case insert replacement', maturity:35, status:'PROTOTYPE TARGET', x:76, y:74 },
        { id:'B08', name:'Rugged Charging Case', category:'Storage and charging', description:'The latched case protects the retained buds, manages charge and provides a large item for accountable classroom storage.', material:'PC-ABS shell + TPE bumper + USB-C', load:'Drops, latch pulls and bag compression', test:'Drop, crush, hinge/latch cycle and ingress', service:'Replaceable case / bumper', maturity:40, status:'PROTOTYPE TARGET', x:78, y:25 },
        { id:'B09', name:'Private Voice Microphone', category:'Interaction', description:'A local microphone path is disabled by default and exposes both physical and software mute state.', material:'MEMS microphone + hydrophobic mesh', load:'Speech, wind and splash', test:'SNR, mute-path and privacy verification', service:'Sealed pod replacement', maturity:25, status:'OPTIONAL MODULE', x:66, y:73 },
        { id:'B10', name:'Diversity RF Path', category:'Wireless', description:'Antenna placement across the retained assembly supports head-shadow resilience while limiting unnecessary transmit power.', material:'Printed antenna + matching network', load:'Body loading and classroom coexistence', test:'OTA chamber, coexistence and RF exposure', service:'Board-level', maturity:22, status:'RF DESIGN OPEN', x:61, y:38 }
      ]
    }
  };

  const softwareModules = {
    vexspark: { id:'MODULE 01', layer:'LEARNER LAYER', name:'VexSpark™ Audio Service', description:'Creates lesson narration, prompts, replay cues and child-facing feedback without owning safety policy.', functions:['Lesson narration and guided prompts','Language and pace preferences','Replay and accessibility cues','Offline lesson-audio queue'] },
    policy: { id:'MODULE 02', layer:'POLICY INPUT', name:'Parent & Teacher Controls', description:'Supplies age profile, schedule, listening limits and authorised classroom assignments to the Safety Agent.', functions:['Guardian-configured profiles','Teacher lesson and device assignment','Time-window and session rules','No control above hard product ceiling'] },
    dose: { id:'MODULE 03', layer:'LOCAL EVIDENCE', name:'Acoustic Dose Store', description:'Maintains a rolling local exposure allowance using measured/calibrated output metadata and elapsed listening time.', functions:['Seven-day rolling allowance','Offline-first encrypted record','Reset protection and audit events','Exportable evidence for testing'] },
    agent: { id:'MODULE 04', layer:'PROTECTION CORE', name:'4P3X AI™ Safety Agent', description:'Evaluates identity, policy, acoustic dose and hardware state before allowing lesson audio to reach the driver.', functions:['Hard maximum-output policy','Rolling exposure calculation','Joint integrity and reconnection check','Parent/teacher event audit'] },
    transport: { id:'MODULE 05', layer:'SECURE TRANSPORT', name:'Audio Router + Bluetooth', description:'Routes approved audio through an authenticated accessory session using Bluetooth Classic or LE Audio as supported.', functions:['Authenticated accessory identity','Codec and latency negotiation','Optional encrypted classroom broadcast','Automatic disconnect on integrity fault'] },
    dsp: { id:'MODULE 06', layer:'DEVICE ENFORCEMENT', name:'DSP + Hardware Limiter', description:'Applies the calibrated gain ceiling inside the accessory so a compromised App cannot simply turn the level up.', functions:['Per-unit output calibration','Speech-weighted EQ','Limiter and fault fallback','Signed parameter bank'] },
    driver: { id:'MODULE 07', layer:'PHYSICAL OUTPUT', name:'Acoustic Driver', description:'Converts the protected signal to sound through a speech-focused acoustic path validated on appropriate ear simulators.', functions:['Speech intelligibility target','Low distortion at lesson levels','Rub/buzz self-test support','Left/right integrity measurement'] }
  };

  const evidenceRows = [
    ['System requirements and hazard boundaries','R1 traceable showcase specification','Present','P0'],
    ['Sound-dose screening model','WHO–ITU H.870 reference equation','Present','P0'],
    ['Battery runtime screening model','Nominal energy × usable factor / mean load','Present','P0'],
    ['Impact energy screening model','mgh and mean stopping-force approximation','Present','P0'],
    ['Parametric mechanical CAD','Tolerance-controlled native assembly','Planned','P1'],
    ['FlexLock release-force evidence','FEA + instrumented torque/force rig','Planned','P1'],
    ['Child fit and comfort evidence','Anthropometric panel with safeguarding protocol','Independent','P1'],
    ['Calibrated acoustic output','HATS/coupler + EN 50332 methods','Independent','P2'],
    ['Battery safety and transport','IEC 62133-2 / UN 38.3 reports','Independent','DVT'],
    ['Radio, EMC and RF exposure','RER/ETSI test programme','Independent','DVT'],
    ['Ingress and ruggedness','IEC 60529 / IEC 60068 plus custom abuse','Independent','DVT'],
    ['Materials and hygiene','RoHS/REACH plus sweat/wipe/skin-contact review','Independent','DVT']
  ];

  const blueprintRegister = [
    { key:'general', number:'DWG H-001', title:'HEADPHONES · GENERAL ARRANGEMENT' },
    { key:'flexlock', number:'DWG H-020', title:'FLEXLOCK™ · RELEASE JOINT SECTION' },
    { key:'acoustic', number:'DWG H-040', title:'HEADPHONES · ACOUSTIC STACK' },
    { key:'buds', number:'DWG B-001', title:'LEARNING BUDS · GENERAL ARRANGEMENT' },
    { key:'case', number:'DWG B-030', title:'CHARGING CASE · SECTION & INTERFACE' }
  ];

  const state = {
    product: localStorage.getItem('4p3x-audio-product') || 'headphones',
    view: localStorage.getItem('4p3x-audio-view') || 'render',
    selected: 'H01',
    rotation: 0,
    tilt: 0,
    xray: false,
    isolated: false,
    paired: false,
    lesson: false,
    released: false,
    micMuted: true,
    eventStart: performance.now()
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  }

  function toast(message) {
    const element = $('#toast');
    element.textContent = message;
    element.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => element.classList.remove('show'), 2600);
  }

  function componentById(id) {
    return products[state.product].components.find(item => item.id === id) || products[state.product].components[0];
  }

  function hotspotsMarkup(product) {
    return product.components.map((component, index) => '<button class="hotspot' + (component.id === state.selected ? ' active' : '') + '" type="button" data-component="' + component.id + '" aria-label="Inspect ' + escapeHtml(component.name) + '" style="left:' + component.x + '%;top:' + component.y + '%">' + String(index + 1).padStart(2,'0') + '</button>').join('');
  }

  function headphoneSvg(exploded = false) {
    return `
      <svg class="engineering-svg ${exploded ? 'exploded' : ''}" viewBox="0 0 900 600" role="img" aria-label="Engineering twin of the over-ear learning headphones">
        <defs>
          <linearGradient id="metalGradient" x1="0" x2="1"><stop stop-color="#3a424e"/><stop offset=".48" stop-color="#aab1ba"/><stop offset="1" stop-color="#303741"/></linearGradient>
          <linearGradient id="bandGradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#242b35"/><stop offset="1" stop-color="#090c11"/></linearGradient>
        </defs>
        <g class="component-group explode-up" data-component="H01">
          <path d="M238 294 C246 94 655 88 670 294" fill="none" stroke="url(#bandGradient)" stroke-width="62" stroke-linecap="round"/>
          <path d="M243 290 C254 116 643 108 665 290" fill="none" stroke="#59626e" stroke-width="3" stroke-dasharray="9 6"/>
          <path class="internal" d="M250 288 C265 133 628 128 656 288" stroke-width="8"/>
        </g>
        <g class="component-group explode-left" data-component="H03"><path class="metal" d="M230 270 h45 v128 h-32 l-26-91z"/><circle class="gold-accent" cx="252" cy="289" r="13"/></g>
        <g class="component-group explode-right" data-component="H03"><path class="metal" d="M625 270 h45 l13 37-26 91h-32z"/><circle class="gold-accent" cx="648" cy="289" r="13"/></g>
        <g class="component-group explode-far-left" data-component="H02"><circle class="gold-accent" cx="242" cy="355" r="24"/><path class="internal" d="M226 355h32M242 339v32"/></g>
        <g class="component-group explode-far-right" data-component="H02"><circle class="gold-accent" cx="658" cy="355" r="24"/><path class="internal" d="M642 355h32M658 339v32"/></g>
        <g class="component-group explode-left" data-component="H04"><rect class="accent" x="126" y="355" rx="56" width="174" height="208"/><path class="green-accent" d="M139 405h16v110h-16z"/></g>
        <g class="component-group explode-right" data-component="H04"><rect class="accent" x="600" y="355" rx="56" width="174" height="208"/><path class="green-accent" d="M745 405h16v110h-16z"/></g>
        <g class="component-group explode-far-left" data-component="H05"><rect class="soft" x="151" y="378" rx="43" width="128" height="163"/><rect fill="#06080c" stroke="#535d6b" stroke-width="3" x="171" y="400" rx="29" width="88" height="119"/></g>
        <g class="component-group explode-far-right" data-component="H05"><rect class="soft" x="621" y="378" rx="43" width="128" height="163"/><rect fill="#06080c" stroke="#535d6b" stroke-width="3" x="641" y="400" rx="29" width="88" height="119"/></g>
        <g class="component-group explode-left" data-component="H06"><circle class="green-accent" cx="216" cy="460" r="43"/><circle class="bp-hidden" cx="216" cy="460" r="26"/></g>
        <g class="component-group explode-right" data-component="H06"><circle class="green-accent" cx="684" cy="460" r="43"/><circle class="bp-hidden" cx="684" cy="460" r="26"/></g>
        <g class="component-group explode-right" data-component="H07"><rect class="internal" x="645" y="420" width="79" height="61" rx="8"/><circle class="internal" cx="662" cy="438" r="6"/><path class="internal" d="M677 434h31M677 446h25M656 463h51"/></g>
        <g class="component-group explode-left" data-component="H08"><rect class="internal" x="175" y="420" width="76" height="92" rx="12"/><text x="187" y="468" fill="#73d7ff" font-size="13">800 mAh</text></g>
        <g class="component-group explode-right" data-component="H09"><circle class="gold-accent" cx="723" cy="517" r="8"/><circle class="gold-accent" cx="701" cy="528" r="6"/></g>
        <g class="component-group explode-right" data-component="H10"><rect class="green-accent" x="658" y="535" width="53" height="15" rx="6"/></g>
      </svg>`;
  }

  function budsSvg(exploded = false) {
    return `
      <svg class="engineering-svg ${exploded ? 'exploded' : ''}" viewBox="0 0 900 600" role="img" aria-label="Engineering twin of the retained open-fit learning buds and charging case">
        <defs><linearGradient id="metalGradient" x1="0" x2="1"><stop stop-color="#303741"/><stop offset=".5" stop-color="#b2b8c0"/><stop offset="1" stop-color="#2d343e"/></linearGradient></defs>
        <g class="component-group explode-up" data-component="B01"><path d="M225 195 C338 75 568 73 684 194" fill="none" stroke="#171d25" stroke-width="33" stroke-linecap="round"/><path class="internal" d="M231 195 C345 92 560 91 678 195" stroke-width="5"/></g>
        <g class="component-group explode-up" data-component="B06"><rect class="internal" x="408" y="90" width="92" height="40" rx="16"/><text x="423" y="115" fill="#73d7ff" font-size="12">300 mAh</text></g>
        <g class="component-group explode-left" data-component="B02"><path class="soft" d="M224 184 C128 182 121 352 210 367 C264 375 289 320 256 287 C229 261 188 293 205 322" fill="none" stroke-width="25" stroke-linecap="round"/></g>
        <g class="component-group explode-right" data-component="B02"><path class="soft" d="M677 184 C773 182 780 352 691 367 C637 375 612 320 645 287 C672 261 713 293 696 322" fill="none" stroke-width="25" stroke-linecap="round"/></g>
        <g class="component-group explode-far-left" data-component="B03"><path class="outline" d="M164 322 Q164 286 202 275 L282 293 Q307 302 305 337 L301 390 Q297 423 264 430 L192 410 Q164 400 164 365z"/></g>
        <g class="component-group explode-far-right" data-component="B03"><path class="outline" d="M736 322 Q736 286 698 275 L618 293 Q593 302 595 337 L599 390 Q603 423 636 430 L708 410 Q736 400 736 365z"/></g>
        <g class="component-group explode-left" data-component="B04"><circle class="green-accent" cx="245" cy="353" r="37"/><circle class="internal" cx="245" cy="353" r="21"/></g>
        <g class="component-group explode-right" data-component="B04"><circle class="green-accent" cx="655" cy="353" r="37"/><circle class="internal" cx="655" cy="353" r="21"/></g>
        <g class="component-group explode-right" data-component="B05"><rect class="internal" x="617" y="374" width="75" height="33" rx="7"/><path class="internal" d="M628 385h50M628 396h36"/></g>
        <g class="component-group explode-right" data-component="B07"><circle class="gold-accent" cx="676" cy="418" r="7"/><circle class="gold-accent" cx="698" cy="410" r="7"/></g>
        <g class="component-group explode-down" data-component="B08"><rect class="outline" x="331" y="432" width="238" height="138" rx="44"/><path class="accent" d="M343 477h214v63q0 18-18 18H361q-18 0-18-18z"/><rect class="green-accent" x="425" y="548" width="50" height="10" rx="4"/></g>
        <g class="component-group explode-left" data-component="B09"><circle class="gold-accent" cx="196" cy="388" r="6"/></g>
        <g class="component-group explode-up" data-component="B10"><path class="internal" d="M554 148q56 11 88 47M567 135q63 9 97 43"/></g>
      </svg>`;
  }

  function renderTwin() {
    const product = products[state.product];
    if (!product.components.some(item => item.id === state.selected)) state.selected = product.components[0].id;
    const target = $('#twin-render');
    const exploded = state.view === 'exploded';
    const content = state.view === 'render'
      ? '<img class="render-product-image" src="' + product.image + '" alt="' + escapeHtml(product.alt) + '">' + hotspotsMarkup(product)
      : (state.product === 'headphones' ? headphoneSvg(exploded) : budsSvg(exploded)) + hotspotsMarkup(product);
    target.innerHTML = content;
    target.classList.toggle('xray', state.xray);
    target.classList.toggle('isolated', state.isolated);
    applyTwinRotation();
    $('#twin-state-label').textContent = 'R1 / ' + (exploded ? 'EXPLODED' : state.xray ? 'X-RAY' : 'ASSEMBLED');
    $$('[data-product-select]').forEach(button => button.classList.toggle('active', button.dataset.productSelect === state.product));
    $$('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === state.view));
    $('#xray-toggle').classList.toggle('active', state.xray);
    $('#xray-toggle').setAttribute('aria-pressed', String(state.xray));
    bindTwinInteractions();
    renderComponentStrip();
    updateComponentPanel();
    localStorage.setItem('4p3x-audio-product', state.product);
    localStorage.setItem('4p3x-audio-view', state.view);
  }

  function bindTwinInteractions() {
    $$('[data-component]', $('#twin-render')).forEach(element => element.addEventListener('click', event => {
      event.stopPropagation();
      selectComponent(element.dataset.component);
    }));
  }

  function selectComponent(id) {
    state.selected = id;
    state.isolated = false;
    $$('[data-component]', $('#twin-render')).forEach(element => element.classList.toggle('active', element.dataset.component === id));
    $$('.component-group', $('#twin-render')).forEach(element => element.classList.toggle('selected', element.dataset.component === id));
    $$('.component-chip').forEach(element => element.classList.toggle('active', element.dataset.component === id));
    updateComponentPanel();
  }

  function updateComponentPanel() {
    const component = componentById(state.selected);
    $('#component-number').textContent = component.id;
    $('#component-status').textContent = component.status;
    $('#component-category').textContent = component.category;
    $('#component-name').textContent = component.name;
    $('#component-description').textContent = component.description;
    $('#component-material').textContent = component.material;
    $('#component-load').textContent = component.load;
    $('#component-test').textContent = component.test;
    $('#component-service').textContent = component.service;
    $('#maturity-value').textContent = component.maturity + '%';
    $('#maturity-bar').style.width = component.maturity + '%';
    $('#isolate-component').textContent = state.isolated ? 'Show all' : 'Isolate';
  }

  function renderComponentStrip() {
    const strip = $('#component-strip');
    strip.innerHTML = products[state.product].components.map(component => '<button class="component-chip' + (component.id === state.selected ? ' active' : '') + '" type="button" data-component="' + component.id + '"><span>' + component.id + '</span>' + escapeHtml(component.name) + '</button>').join('');
    $$('.component-chip', strip).forEach(button => button.addEventListener('click', () => selectComponent(button.dataset.component)));
  }

  function applyTwinRotation() {
    $('#twin-render').style.transform = 'rotateX(' + state.tilt.toFixed(1) + 'deg) rotateY(' + state.rotation.toFixed(1) + 'deg)';
    $('#view-angle').textContent = 'Y ' + Math.round(state.rotation) + '°';
  }

  function setupTwinControls() {
    $$('[data-product-select]').forEach(button => button.addEventListener('click', () => {
      state.product = button.dataset.productSelect;
      state.selected = products[state.product].components[0].id;
      state.isolated = false;
      state.rotation = 0;
      renderTwin();
    }));
    $$('[data-view]').forEach(button => button.addEventListener('click', () => {
      state.view = button.dataset.view;
      state.isolated = false;
      renderTwin();
    }));
    $('#rotate-left').addEventListener('click', () => { state.rotation -= 18; applyTwinRotation(); });
    $('#rotate-right').addEventListener('click', () => { state.rotation += 18; applyTwinRotation(); });
    $('#rotate-reset').addEventListener('click', () => { state.rotation = 0; state.tilt = 0; applyTwinRotation(); });
    $('#xray-toggle').addEventListener('click', () => { state.xray = !state.xray; if (state.view === 'render' && state.xray) state.view = 'engineering'; renderTwin(); });
    $('#isolate-component').addEventListener('click', () => { state.isolated = !state.isolated; $('#twin-render').classList.toggle('isolated', state.isolated); updateComponentPanel(); });
    $('#animate-component').addEventListener('click', () => {
      const target = $('[data-component="' + state.selected + '"] .component-group', $('#twin-render')) || $('.component-group[data-component="' + state.selected + '"]', $('#twin-render')) || $('.hotspot[data-component="' + state.selected + '"]', $('#twin-render'));
      if (target && target.animate) target.animate([{filter:'drop-shadow(0 0 0 rgba(213,173,91,0))', transform:'scale(1)'},{filter:'drop-shadow(0 0 18px #d5ad5b)', transform:'scale(1.06)'},{filter:'drop-shadow(0 0 0 rgba(213,173,91,0))', transform:'scale(1)'}], {duration:1000, iterations:2});
      toast(componentById(state.selected).name + ': function highlighted');
    });

    const stage = $('#twin-stage');
    let dragging = false, startX = 0, startY = 0, baseRotation = 0, baseTilt = 0;
    stage.addEventListener('pointerdown', event => { dragging = true; startX = event.clientX; startY = event.clientY; baseRotation = state.rotation; baseTilt = state.tilt; stage.setPointerCapture(event.pointerId); });
    stage.addEventListener('pointermove', event => { if (!dragging) return; state.rotation = baseRotation + (event.clientX - startX) * .22; state.tilt = clamp(baseTilt - (event.clientY - startY) * .12, -12, 12); applyTwinRotation(); });
    stage.addEventListener('pointerup', () => { dragging = false; });
    stage.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') { state.rotation -= 10; applyTwinRotation(); } if (event.key === 'ArrowRight') { state.rotation += 10; applyTwinRotation(); } });
  }

  function updateDropModel() {
    const height = Number($('#drop-height').value);
    const mass = Number($('#drop-mass').value);
    const distanceMm = Number($('#stop-distance').value);
    const energy = mass * 9.80665 * height;
    const force = energy / (distanceMm / 1000);
    $('#drop-height-output').value = height.toFixed(2) + ' m';
    $('#drop-mass-output').value = mass.toFixed(3) + ' kg';
    $('#stop-distance-output').value = distanceMm + ' mm';
    $('#energy-result').textContent = energy.toFixed(2) + ' J';
    $('#force-result').textContent = Math.round(force) + ' N';
    const result = $('#release-result');
    if (energy < 1.5) { result.textContent = 'ELASTOMER DAMPING'; result.className = 'good-text'; }
    else if (energy < 3.8) { result.textContent = 'ARMOUR ABSORBS'; result.className = 'good-text'; }
    else { result.textContent = 'RELEASE MAY TRIGGER'; result.className = 'caution-text'; }
    return { energy, force };
  }

  function updateDoseModel() {
    const level = Number($('#sound-level').value);
    const minutes = Number($('#session-minutes').value);
    const sessions = Number($('#days-week').value);
    const weekly = minutes * sessions / 60;
    const allowed = 40 * Math.pow(2, (75 - level) / 3);
    const dose = weekly / allowed * 100;
    $('#sound-level-output').value = level + ' dBA';
    $('#session-minutes-output').value = minutes + ' min';
    $('#days-week-output').value = sessions;
    $('#weekly-hours').textContent = weekly.toFixed(1) + ' h';
    $('#allowed-hours').textContent = allowed < 10 ? allowed.toFixed(1) + ' h' : Math.round(allowed) + ' h';
    $('#dose-percent').textContent = Math.round(dose) + '%';
    $('#dose-ring').style.setProperty('--dose', clamp(dose, 0, 100));
    const result = $('#dose-state');
    if (dose <= 70) { result.textContent = 'WITHIN REFERENCE'; result.className = 'good-text'; $('#dose-ring').style.background = 'conic-gradient(var(--green) ' + clamp(dose,0,100) + '%, rgba(255,255,255,.075) 0)'; }
    else if (dose <= 100) { result.textContent = 'NEAR ALLOWANCE'; result.className = 'caution-text'; $('#dose-ring').style.background = 'conic-gradient(var(--amber) ' + dose + '%, rgba(255,255,255,.075) 0)'; }
    else { result.textContent = 'REFERENCE EXCEEDED'; result.className = 'danger-text'; $('#dose-ring').style.background = 'conic-gradient(var(--red) 100%, rgba(255,255,255,.075) 0)'; }
  }

  function updateBatteryModel() {
    const capacity = Number($('#battery-capacity').value);
    const power = Number($('#system-power').value);
    const derating = Number($('#derating').value);
    const nominal = 3.7 * capacity / 1000;
    const usable = nominal * derating / 100;
    const runtime = usable / (power / 1000);
    $('#battery-capacity-output').value = capacity + ' mAh';
    $('#system-power-output').value = power + ' mW';
    $('#derating-output').value = derating + '%';
    $('#energy-wh').textContent = nominal.toFixed(2) + ' Wh';
    $('#usable-wh').textContent = usable.toFixed(2) + ' Wh';
    $('#runtime-result-large').textContent = runtime.toFixed(1);
    $('#battery-fill').style.width = derating + '%';
    const result = $('#runtime-state');
    if (runtime >= 30) { result.textContent = 'TARGET MET'; result.className = 'good-text'; }
    else if (runtime >= 24) { result.textContent = 'NEAR TARGET'; result.className = 'caution-text'; }
    else { result.textContent = 'REVISE BUDGET'; result.className = 'danger-text'; }
  }

  function setupLabs() {
    $$('[data-lab]').forEach(button => button.addEventListener('click', () => {
      $$('[data-lab]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-selected', String(active)); });
      $$('.lab-panel').forEach(panel => { const active = panel.id === button.dataset.lab; panel.classList.toggle('active', active); panel.hidden = !active; });
    }));
    ['drop-height','drop-mass','stop-distance'].forEach(id => $('#' + id).addEventListener('input', updateDropModel));
    ['sound-level','session-minutes','days-week'].forEach(id => $('#' + id).addEventListener('input', updateDoseModel));
    ['battery-capacity','system-power','derating'].forEach(id => $('#' + id).addEventListener('input', updateBatteryModel));
    $('#run-drop').addEventListener('click', () => {
      const result = updateDropModel();
      const object = $('#drop-object');
      object.classList.remove('dropping','releasing');
      void object.offsetWidth;
      object.classList.add('dropping');
      setTimeout(() => { if (result.energy >= 3.8) object.classList.add('releasing'); }, prefersReducedMotion ? 0 : 850);
      setTimeout(() => object.classList.remove('dropping','releasing'), prefersReducedMotion ? 100 : 2600);
    });
    $('#play-vexspark').addEventListener('click', () => {
      if (!('speechSynthesis' in window)) { toast('Speech synthesis is unavailable in this browser'); return; }
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("Hi, I'm VexSpark. What are we going to learn together today?");
      const voices = speechSynthesis.getVoices();
      utterance.voice = voices.find(voice => /english.*female|samantha|serena|google uk english female/i.test(voice.name)) || voices.find(voice => /^en[-_]/i.test(voice.lang)) || null;
      utterance.rate = .93; utterance.pitch = 1.28; utterance.volume = .72;
      speechSynthesis.speak(utterance);
    });
    updateDropModel(); updateDoseModel(); updateBatteryModel();
  }

  function updateModule(key) {
    const module = softwareModules[key];
    if (!module) return;
    $$('.arch-node').forEach(node => node.classList.toggle('active', node.dataset.module === key));
    $('#module-id').textContent = module.id;
    $('#module-layer').textContent = module.layer;
    $('#module-name').textContent = module.name;
    $('#module-description').textContent = module.description;
    $('#module-functions').innerHTML = module.functions.map(item => '<li>' + escapeHtml(item) + '</li>').join('');
  }

  function eventTime() {
    const elapsed = performance.now() - state.eventStart;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    const millis = Math.floor(elapsed % 1000);
    return String(minutes).padStart(2,'0') + ':' + String(seconds).padStart(2,'0') + '.' + String(millis).padStart(3,'0');
  }

  function logEvent(type, message) {
    const list = $('#event-log');
    const className = type === 'SAFE' || type === 'PASS' ? 'event-ok' : type === 'BLOCK' ? 'event-block' : 'event-warn';
    list.insertAdjacentHTML('beforeend', '<li><time>' + eventTime() + '</time><span class="' + className + '">' + type + '</span>' + escapeHtml(message) + '</li>');
    list.scrollTop = list.scrollHeight;
  }

  function updateStateButtons() {
    const map = { pair: state.paired ? 'PAIRED' : 'READY', lesson: state.lesson ? 'PLAYING' : 'IDLE', release: state.released ? 'RELEASED' : 'SAFE', reattach: state.released ? 'REQUIRED' : 'READY', mic: state.micMuted ? 'MUTED' : 'LIVE' };
    Object.entries(map).forEach(([key,value]) => { const output = $('.state-button[data-event="' + key + '"] i'); if (output) output.textContent = value; });
  }

  function handleSystemEvent(key) {
    if (key === 'pair') {
      state.paired = !state.paired;
      if (!state.paired) state.lesson = false;
      logEvent(state.paired ? 'PASS' : 'WARN', state.paired ? 'Accessory identity authenticated; secure audio session ready.' : 'Accessory unpaired; active lesson path closed.');
    }
    if (key === 'lesson') {
      if (!state.paired) logEvent('BLOCK','Lesson audio denied: no authenticated accessory session.');
      else if (state.released) logEvent('BLOCK','Lesson audio denied: hardware integrity state is RELEASED.');
      else { state.lesson = !state.lesson; logEvent('SAFE', state.lesson ? 'VexSpark™ lesson routed through calibrated limiter.' : 'Lesson audio stopped; dose timer paused.'); }
    }
    if (key === 'release') {
      state.released = true; state.lesson = false;
      logEvent('WARN','FlexLock joint-open state detected; audio muted and reconnection required.');
    }
    if (key === 'reattach') {
      if (!state.released) logEvent('SAFE','Integrity check skipped: both joints already report seated.');
      else {
        logEvent('WARN','Reconnection check started: joint key, driver path and calibration record.');
        state.released = false;
        setTimeout(() => logEvent('PASS','Reconnection check passed; protected audio path re-enabled.'), 500);
      }
    }
    if (key === 'mic') {
      state.micMuted = !state.micMuted;
      logEvent(state.micMuted ? 'SAFE' : 'WARN', state.micMuted ? 'Physical microphone mute confirmed.' : 'Microphone enabled for authorised local VexSpark™ interaction.');
    }
    updateStateButtons();
  }

  function setupSoftwareTwin() {
    $$('.arch-node').forEach(node => node.addEventListener('click', () => updateModule(node.dataset.module)));
    $$('.state-button').forEach(button => button.addEventListener('click', () => handleSystemEvent(button.dataset.event)));
    $('#clear-events').addEventListener('click', () => { $('#event-log').innerHTML = '<li><time>' + eventTime() + '</time><span class="event-ok">SYSTEM</span> Event view cleared; retained audit data unchanged.</li>'; });
  }

  function blueprintDefs() {
    return '<defs><marker id="bpArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z"/></marker></defs>';
  }

  function generalBlueprint() {
    return `<svg class="blueprint-svg" viewBox="0 0 1100 620" role="img" aria-label="Dimensioned general arrangement drawing of the learning headphones">${blueprintDefs()}
      <text class="bp-label" x="45" y="42">FRONT ELEVATION</text><text class="bp-label" x="720" y="42">SIDE ELEVATION</text>
      <path class="bp-fill" d="M180 330C180 118 565 112 565 330h-58C507 185 239 185 239 330z"/><rect class="bp-fill" x="125" y="312" width="160" height="225" rx="55"/><rect class="bp-fill" x="461" y="312" width="160" height="225" rx="55"/>
      <rect class="bp-accent" x="151" y="338" width="108" height="174" rx="40"/><rect class="bp-accent" x="487" y="338" width="108" height="174" rx="40"/><circle class="bp-gold" cx="255" cy="330" r="20"/><circle class="bp-gold" cx="491" cy="330" r="20"/>
      <line class="bp-thin" x1="125" y1="565" x2="125" y2="590"/><line class="bp-thin" x1="621" y1="565" x2="621" y2="590"/><line class="bp-thin" x1="125" y1="580" x2="621" y2="580" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="345" y="574">157 mm TARGET</text>
      <line class="bp-thin" x1="90" y1="118" x2="55" y2="118"/><line class="bp-thin" x1="90" y1="537" x2="55" y2="537"/><line class="bp-thin" x1="70" y1="118" x2="70" y2="537" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" transform="translate(62 372) rotate(-90)">182 mm NOMINAL</text>
      <line class="bp-thin" x1="125" y1="290" x2="285" y2="290" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="170" y="282">78 mm</text><line class="bp-centre" x1="373" y1="90" x2="373" y2="555"/>
      <path class="bp-fill" d="M780 135q108 2 124 172h-50q-10-116-74-124z"/><rect class="bp-fill" x="753" y="292" width="184" height="238" rx="63"/><rect class="bp-accent" x="785" y="321" width="112" height="181" rx="41"/><line class="bp-centre" x1="845" y1="92" x2="845" y2="555"/>
      <line class="bp-thin" x1="753" y1="560" x2="937" y2="560" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="813" y="552">54 mm</text>
      <path class="bp-thin" d="M910 325l88-54h65"/><circle class="bp-gold" cx="910" cy="325" r="9"/><text class="bp-note" x="999" y="261">FLEXLOCK™</text><text class="bp-note" x="999" y="277">OVERLOAD JOINT</text>
      <path class="bp-thin" d="M787 442l-98 45h-51"/><text class="bp-note" x="640" y="477">WASHABLE</text><text class="bp-note" x="640" y="493">CUSHION RING</text>
      <text class="bp-note" x="755" y="595">MASS TARGET ≤245 g · FIT INTENT 4–12 · VALIDATION OPEN</text>
    </svg>`;
  }

  function flexlockBlueprint() {
    return `<svg class="blueprint-svg" viewBox="0 0 1100 620" role="img" aria-label="Cross-section and exploded drawing of the FlexLock overload-release joint">${blueprintDefs()}
      <text class="bp-label" x="48" y="42">SECTION A–A · ASSEMBLED</text><text class="bp-label" x="612" y="42">EXPLODED SERVICE VIEW</text>
      <line class="bp-centre" x1="285" y1="85" x2="285" y2="540"/><circle class="bp-fill" cx="285" cy="305" r="154"/><circle class="bp-accent" cx="285" cy="305" r="116"/><circle class="bp-gold" cx="285" cy="305" r="76"/><circle class="bp-hidden" cx="285" cy="305" r="43"/>
      <path class="bp-green" d="M249 218q36-26 72 0l-14 48h-44z"/><path class="bp-green" d="M249 392q36 26 72 0l-14-48h-44z"/><path class="bp-thin" d="M244 227l-105-75H56"/><text class="bp-note" x="57" y="140">TWIN SPRING DETENTS</text><text class="bp-note" x="57" y="156">CANDIDATE STAINLESS</text>
      <path class="bp-thin" d="M359 285l125-75h73"/><text class="bp-note" x="483" y="196">KEYED THREE-LOBE</text><text class="bp-note" x="483" y="212">RECONNECTION FACE</text>
      <line class="bp-thin" x1="131" y1="500" x2="439" y2="500" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="245" y="490">Ø 44 mm</text>
      <g transform="translate(615 110)"><circle class="bp-fill" cx="90" cy="190" r="90"/><text class="bp-note" x="49" y="195">YOKE SIDE</text><line class="bp-centre" x1="180" y1="190" x2="375" y2="190"/>
      <circle class="bp-green" cx="240" cy="190" r="55"/><text class="bp-note" x="205" y="194">DETENT</text><circle class="bp-gold" cx="375" cy="190" r="77"/><text class="bp-note" x="341" y="194">CARRIER</text></g>
      <line class="bp-thin" x1="706" y1="500" x2="987" y2="500" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="778" y="490">22 mm ENGAGEMENT</text>
      <rect class="bp-accent" x="620" y="540" width="420" height="48"/><text class="bp-dim" x="641" y="560">CANDIDATE RELEASE WINDOW: 1.1–1.5 N·m</text><text class="bp-note" x="641" y="578">FINAL WINDOW REQUIRES CHILD-FORCE STUDY + INSTRUMENTED RIG</text>
    </svg>`;
  }

  function acousticBlueprint() {
    return `<svg class="blueprint-svg" viewBox="0 0 1100 620" role="img" aria-label="Sectioned acoustic stack for the headphones">${blueprintDefs()}
      <text class="bp-label" x="48" y="42">EARCUP SECTION · ACOUSTIC AND SAFETY STACK</text>
      <path class="bp-fill" d="M115 150h95v340h-95q-46-36-46-170t46-170z"/><text class="bp-note" x="82" y="525">WASHABLE CUSHION</text>
      <rect class="bp-accent" x="225" y="178" width="55" height="284" rx="15"/><text class="bp-note" transform="translate(259 434) rotate(-90)">ACOUSTIC MESH + FRONT VOLUME</text>
      <circle class="bp-green" cx="390" cy="320" r="104"/><circle class="bp-line" cx="390" cy="320" r="73"/><path class="bp-thin" d="M330 320q60-78 120 0q-60 78-120 0z"/><text class="bp-note" x="336" y="453">36 mm DRIVER TARGET</text>
      <rect class="bp-gold" x="523" y="230" width="135" height="180" rx="18"/><text class="bp-note" x="548" y="302">SEALED</text><text class="bp-note" x="548" y="319">INNER POD</text><text class="bp-note" x="548" y="336">+ DAMPING</text>
      <rect class="bp-fill" x="690" y="220" width="152" height="77" rx="12"/><text class="bp-note" x="723" y="254">DSP + LIMITER</text><text class="bp-note" x="733" y="271">CALIBRATED</text>
      <rect class="bp-fill" x="690" y="340" width="152" height="124" rx="15"/><text class="bp-note" x="724" y="399">PROTECTED</text><text class="bp-note" x="727" y="416">800 mAh</text>
      <path class="bp-accent" d="M875 168h128l40 76v152l-40 76H875z"/><text class="bp-note" x="911" y="306">IMPACT</text><text class="bp-note" x="903" y="323">ARMOUR</text><text class="bp-note" x="906" y="340">+ TPE</text>
      <path class="bp-centre" d="M40 320h1020"/><path class="bp-thin" d="M210 133v-42h633v42"/><line class="bp-thin" x1="210" y1="105" x2="843" y2="105" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="472" y="94">54 mm CUP DEPTH TARGET</text>
      <path class="bp-thin" d="M280 176l40-70"/><text class="bp-note" x="318" y="105">SPEECH PATH</text><path class="bp-thin" d="M430 320h87" marker-end="url(#bpArrow)"/><path class="bp-thin" d="M650 320h34" marker-end="url(#bpArrow)"/>
      <rect class="bp-accent" x="195" y="540" width="720" height="48"/><text class="bp-dim" x="215" y="560">OUTPUT CLAIMS REQUIRE HATS/COUPLER MEASUREMENT + EN 50332 TEST METHODS</text><text class="bp-note" x="215" y="578">THEORETICAL DRIVER SENSITIVITY ALONE IS NOT ACCEPTABLE EVIDENCE</text>
    </svg>`;
  }

  function budsBlueprint() {
    return `<svg class="blueprint-svg" viewBox="0 0 1100 620" role="img" aria-label="General arrangement of the retained open-fit learning buds">${blueprintDefs()}
      <text class="bp-label" x="48" y="42">PLAN VIEW · RETAINED OPEN-FIT LEARNING BUDS</text>
      <path class="bp-line" d="M205 253C330 77 763 75 890 253" stroke-width="28"/><rect class="bp-fill" x="480" y="94" width="140" height="64" rx="26"/><text class="bp-note" x="515" y="132">BATTERY</text>
      <path class="bp-fill" d="M212 225c-108-6-139 177-37 221c62 27 131-27 114-89c-11-39-64-44-81-8"/><path class="bp-fill" d="M888 225c108-6 139 177 37 221c-62 27-131-27-114-89c11-39 64-44 81-8"/>
      <path class="bp-accent" d="M151 370q0-50 52-56l96 27q25 8 21 40l-7 71q-6 41-49 39l-79-25q-34-11-34-52z"/><path class="bp-accent" d="M949 370q0-50-52-56l-96 27q-25 8-21 40l7 71q6 41 49 39l79-25q34-11 34-52z"/>
      <circle class="bp-green" cx="255" cy="401" r="38"/><circle class="bp-green" cx="845" cy="401" r="38"/>
      <line class="bp-thin" x1="204" y1="535" x2="896" y2="535" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="505" y="526">310 mm RELAXED PATH</text>
      <line class="bp-thin" x1="151" y1="510" x2="320" y2="510" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="202" y="502">46 mm</text>
      <path class="bp-thin" d="M250 354L112 206H54"/><text class="bp-note" x="55" y="193">OPEN-FIT OUTLET</text><text class="bp-note" x="55" y="209">NO DEEP CANAL SEAL</text>
      <path class="bp-thin" d="M550 95V55h157"/><text class="bp-note" x="715" y="58">BATTERY KEPT OFF-EAR</text>
      <text class="bp-note" x="350" y="590">MASS TARGET ≤34 g · AGE INTENT 8+ · FIT AND ACOUSTIC VALIDATION OPEN</text>
    </svg>`;
  }

  function caseBlueprint() {
    return `<svg class="blueprint-svg" viewBox="0 0 1100 620" role="img" aria-label="Section and interface blueprint for the charging case">${blueprintDefs()}
      <text class="bp-label" x="48" y="42">CHARGING CASE · SECTION B–B</text><text class="bp-label" x="720" y="42">REAR INTERFACE</text>
      <path class="bp-fill" d="M122 210q0-82 82-82h380q82 0 82 82v226q0 82-82 82H204q-82 0-82-82z"/><path class="bp-accent" d="M140 220h508v83H140z"/><path class="bp-thin" d="M122 305h544"/>
      <path class="bp-green" d="M205 350q25-57 98-57h61q61 0 92 57l20 74H185z"/><path class="bp-green" d="M502 350q25-57 98-57h24q17 0 30 5v126H482z"/>
      <circle class="bp-gold" cx="298" cy="408" r="7"/><circle class="bp-gold" cx="322" cy="408" r="7"/><circle class="bp-gold" cx="556" cy="408" r="7"/><circle class="bp-gold" cx="580" cy="408" r="7"/>
      <rect class="bp-fill" x="751" y="173" width="274" height="286" rx="66"/><rect class="bp-accent" x="779" y="203" width="218" height="218" rx="45"/><rect class="bp-green" x="857" y="426" width="61" height="16" rx="7"/>
      <path class="bp-thin" d="M886 426v-92h-87"/><text class="bp-note" x="720" y="324">RECESSED USB-C</text><text class="bp-note" x="720" y="340">SERVICE / CHARGE</text>
      <line class="bp-thin" x1="122" y1="557" x2="666" y2="557" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="348" y="548">118 mm</text>
      <line class="bp-thin" x1="751" y1="497" x2="1025" y2="497" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/><text class="bp-dim" x="862" y="488">76 mm</text>
      <path class="bp-thin" d="M208 155l-67-72H49"/><text class="bp-note" x="50" y="70">TPE PERIMETER</text><text class="bp-note" x="50" y="86">IMPACT BUMPER</text>
      <text class="bp-note" x="737" y="575">CASE BATTERY CAPACITY TO FOLLOW THERMAL + CLASSROOM DUTY MODEL</text>
    </svg>`;
  }

  const blueprintRenderers = { general:generalBlueprint, flexlock:flexlockBlueprint, acoustic:acousticBlueprint, buds:budsBlueprint, case:caseBlueprint };

  function renderBlueprint(key) {
    const entry = blueprintRegister.find(item => item.key === key) || blueprintRegister[0];
    $('#sheet-number').textContent = entry.number;
    $('#sheet-title').textContent = entry.title;
    $('#blueprint-canvas').innerHTML = blueprintRenderers[entry.key]();
    $$('[data-blueprint]').forEach(button => { const active = button.dataset.blueprint === entry.key; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
    $$('.drawing-chip').forEach(button => button.classList.toggle('active', button.dataset.blueprint === entry.key));
  }

  function setupBlueprints() {
    $('#drawing-register').innerHTML = blueprintRegister.map(item => '<button class="drawing-chip' + (item.key === 'general' ? ' active' : '') + '" type="button" data-blueprint="' + item.key + '"><strong>' + item.number + '</strong><br>' + escapeHtml(item.title.replace(' · ',' / ')) + '</button>').join('');
    $$('[data-blueprint]').forEach(button => button.addEventListener('click', () => renderBlueprint(button.dataset.blueprint)));
    renderBlueprint('general');
  }

  function renderEvidence() {
    const stateClass = value => value === 'Present' ? 'state-present' : value === 'Planned' ? 'state-planned' : 'state-external';
    $('#evidence-body').innerHTML = evidenceRows.map(row => '<tr><td>' + escapeHtml(row[0]) + '</td><td>' + escapeHtml(row[1]) + '</td><td><span class="evidence-state ' + stateClass(row[2]) + '">' + row[2] + '</span></td><td>' + row[3] + '</td></tr>').join('');
  }

  function setupGallery() {
    const data = {
      family:['assets/renders/family-hero.png','01','Product family hero','Studio render of the full rugged learning audio family'],
      headphones:['assets/renders/headphones-flexlock.png','02','FlexLock™ mechanism','Headphones with the sealed earcup released and large armour modules shown'],
      buds:['assets/renders/learning-buds.png','03','Retained open-fit buds','One-piece retained learning buds with rugged charging case']
    };
    const dialog = $('#image-dialog');
    $$('[data-gallery]').forEach(button => button.addEventListener('click', () => {
      const item = data[button.dataset.gallery];
      $('#dialog-image').src = item[0]; $('#dialog-image').alt = item[3]; $('#dialog-index').textContent = item[1]; $('#dialog-title').textContent = item[2]; dialog.showModal();
    }));
    $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  function setupTour() {
    const steps = [
      ['Two products, one safety architecture.','The over-ear design serves long classroom sessions; the retained buds support older learners without loose true-wireless pieces.','#products'],
      ['A controlled release—not a broken hinge.','Routine drops are absorbed by flexible armour. FlexLock™ releases only when a harmful overload would otherwise reach the shell or internal hardware.','#twin'],
      ['The equations are visible.','Change drop, dose and battery inputs to see the screening calculations and their limitations.','#simulation'],
      ['VexSpark™ guides; the Safety Agent protects.','The learner-facing voice never owns the acoustic ceiling, identity checks or privacy intervention.','#software'],
      ['Evidence before claims.','R1 targets are clearly separated from the CAD, prototype measurements and independent reports needed before manufacture.','#evidence']
    ];
    const dialog = $('#tour-dialog'); let index = 0;
    const update = () => {
      const [heading,copy,target] = steps[index];
      $('#tour-step-label').textContent = 'GUIDED TOUR · ' + (index + 1) + ' OF ' + steps.length;
      $('#tour-heading').textContent = heading; $('#tour-copy').textContent = copy;
      $('#tour-progress-bar').style.width = ((index + 1) / steps.length * 100) + '%';
      $('#tour-prev').disabled = index === 0; $('#tour-next').textContent = index === steps.length - 1 ? 'Finish' : 'Next';
      dialog.dataset.target = target;
    };
    $('#guided-tour').addEventListener('click', () => { index = 0; update(); dialog.showModal(); });
    $('#tour-next').addEventListener('click', () => { if (index === steps.length - 1) { const target = dialog.dataset.target; dialog.close(); $(target).scrollIntoView(); } else { index += 1; update(); } });
    $('#tour-prev').addEventListener('click', () => { if (index > 0) { index -= 1; update(); } });
    $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
  }

  function setupNavigation() {
    const toggle = $('.nav-toggle'); const nav = $('#primary-nav');
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
    $$('#primary-nav a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
    const sections = $$('main section[id]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) $$('#primary-nav a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)); }), { rootMargin:'-35% 0px -58%', threshold:0 });
    sections.forEach(section => observer.observe(section));
  }

  function setupReveals() {
    const items = $$('.reveal');
    items.forEach(item => item.style.setProperty('--delay', item.dataset.delay ? item.dataset.delay + 'ms' : '0ms'));
    if (prefersReducedMotion) { items.forEach(item => item.classList.add('visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold:.08, rootMargin:'0px 0px -30px' });
    items.forEach(item => observer.observe(item));
  }

  function setupContrast() {
    const enabled = localStorage.getItem('4p3x-high-contrast') === 'true';
    document.body.classList.toggle('high-contrast', enabled);
    $('#contrast-toggle').setAttribute('aria-pressed', String(enabled));
    $('#contrast-toggle').addEventListener('click', () => { const active = document.body.classList.toggle('high-contrast'); localStorage.setItem('4p3x-high-contrast', String(active)); $('#contrast-toggle').setAttribute('aria-pressed', String(active)); toast(active ? 'High contrast enabled' : 'Standard contrast enabled'); });
  }

  function setupProductLinks() {
    $$('.open-product').forEach(button => button.addEventListener('click', () => { state.product = button.dataset.product; state.selected = products[state.product].components[0].id; renderTwin(); $('#twin').scrollIntoView(); }));
  }

  function setupInstall() {
    let deferredPrompt = null;
    const buttons = $$('.install-button');
    window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; buttons.forEach(button => button.hidden = false); });
    buttons.forEach(button => button.addEventListener('click', async () => { if (!deferredPrompt) { toast('Use your browser menu to install this App'); return; } deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; buttons.forEach(item => item.hidden = true); }));
    window.addEventListener('appinstalled', () => toast('Showcase App installed'));
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  function init() {
    setupNavigation(); setupReveals(); setupContrast(); setupTwinControls(); renderTwin(); setupProductLinks(); setupLabs(); setupSoftwareTwin(); setupBlueprints(); renderEvidence(); setupGallery(); setupTour(); setupInstall(); registerServiceWorker();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
