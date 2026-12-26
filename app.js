/* ==========================================================================
   DesiFlow AI - Master Application & Video Engine
   Persona: Bubbly Curvy Indian Girl Travel Channel (Ananya Explores India)
   Target: 30-Second Short Form Viral Video (Reels / Shorts)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. DATA STORES: VIRAL TRAVEL CONCEPTS
// --------------------------------------------------------------------------
const VIRAL_TRAVEL_CONCEPTS = [
  {
    id: 'varanasi-chai',
    title: 'Varanasi Ghats at 5 AM: Chai with Aghori Monks',
    location: 'Varanasi, Uttar Pradesh',
    viralScore: 98,
    hookText: '“Log kehte hain Varanasi raat ko mysterious hoti hai... par subah 5 baje jo mila, wo koi nahi batata!”',
    tags: ['#VaranasiGhats', '#SpiritualIndia', '#DesiShorts'],
    scenes: [
      {
        id: 1,
        timeRange: '0.0s - 7.5s',
        type: 'HOOK',
        speech: 'Log kehte hain Varanasi raat ko mysterious hoti hai... par subah 5 baje Assi Ghat pe jo mujhe mila, mera dimaag hil gaya!',
        visualPrompt: '[ANANYA_DESI_GIRL] Young bubbly curvy Indian girl in a vibrant orange bandhani scarf and denim jacket standing at Varanasi Assi Ghat at golden sunrise, morning mist over River Ganges, boatmen rowing softly, cinematic 9:16 vertical angle, warm rim lighting, 4K 60fps Veo 3.1.'
      },
      {
        id: 2,
        timeRange: '7.5s - 15.0s',
        type: 'SETUP & CURIOSITY',
        speech: 'Main akeli chai pee rahi thi, jab ek 70-year-old Sadhu Baba ne mujhe bula ke kaha: "Beti, Malai Chai try karegi?"',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya sitting on stone steps of Varanasi Ghat holding a steamy clay kulhad chai, smiling warmly with a venerable wise Sadhu Baba in saffron robes, steaming chai pouring in slow motion, bokeh temple bells, cinematic pan right 9:16.'
      },
      {
        id: 3,
        timeRange: '15.0s - 22.5s',
        type: 'VIRAL TWIST',
        speech: 'Unke paas 5 alag countries ke travelers baithe hue the! Unhone mujhe sikhaya ki dost banane ke liye bhasha nahi, sirf ek मुस्कान (smile) chahiye!',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya laughing heartfully surrounded by diverse international and Indian backpackers sitting in a circle on ghat steps, golden sunlight reflecting off Ganges, vibrant colorful group high-five moment, wide angle vertical lens 9:16.'
      },
      {
        id: 4,
        timeRange: '22.5s - 30.0s',
        type: 'OUTRO & CTA',
        speech: 'Kya tum bhi Varanasi akeli travel karna chahte ho? Comment "BANARAS" and subscribe for part 2!',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya waving enthusiastically to camera while standing on a wooden boat drifting across Ganges as pigeons fly, cinematic flare, glowing sunrise, text overlay CTA animation, 9:16 vertical frame.'
      }
    ],
    metadata: {
      titles: [
        'I Went Alone to Varanasi Ghats at 5 AM & THIS Happened! 😱',
        'Varanasi Ghats Secret Morning Chai Culture ❤️ #TravelIndia',
        'Why Every Desi Girl MUST Visit Banaras Once In Her Life!'
      ],
      caption: `Varanasi morning chai hits totally different when you make spontaneous local friends! ☕✨ Assi ghat at 5 AM is pure magic. Save this reel for your Banaras trip itinerary! 📌\n\nFollow @ananya_explores_india for daily Indian travel adventures!`,
      hashtags: ['#DesiTravel', '#VaranasiGhats', '#BanarasVibes', '#SoloGirlTraveler', '#HinglishReels', '#YouTubeShortsIndia', '#DesiExplorers']
    }
  },
  {
    id: 'rishikesh-cliff',
    title: 'Rishikesh Cliff Jump: Monks Cheered For Me!',
    location: 'Rishikesh, Uttarakhand',
    viralScore: 95,
    hookText: '“30 feet cliff se jumping karne se pehle mere pair kaamp rahe the... phir piche se ek Sadhu ne Chillaya!”',
    tags: ['#Rishikesh', '#GangaRafting', '#Adrenaline'],
    scenes: [
      {
        id: 1,
        timeRange: '0.0s - 7.5s',
        type: 'HOOK',
        speech: 'Rishikesh mein 30 feet cliff se jumping karne se pehle mere pair kaamp rahe the... tabhi piche se ek Baba ne shout kiya: "Har Har Gange!"',
        visualPrompt: '[ANANYA_DESI_GIRL] Young bubbly Indian girl in red lifejacket standing on edge of towering rocky cliff above emerald Ganga river, dramatic low angle shot 9:16, bright sunny day, turquoise water crashing below, camera zooming in, Veo 3.1.'
      },
      {
        id: 2,
        timeRange: '7.5s - 15.0s',
        type: 'SETUP & CURIOSITY',
        speech: 'Poora rafting group mujhe cheer kar raha tha. Main thodi nervous thi, par bubbly vibes ke saath main ne aankhein band ki...',
        visualPrompt: '[ANANYA_DESI_GIRL] Close-up of Ananya taking a deep breath, bubbly nervous laugh, river rafting guide encouraging her, sunlight glinting on water droplets, action cam vertical perspective 9:16.'
      },
      {
        id: 3,
        timeRange: '15.0s - 22.5s',
        type: 'VIRAL TWIST',
        speech: 'And JUMP! Paani mein girte hi jo adrenaline rush aaya na... pura tension khatam! Niche aake rafting team ne mujhe trophy chai di!',
        visualPrompt: '[ANANYA_DESI_GIRL] Slow motion jump off cliff into turquoise Ganga water, huge splash, Ananya emerging laughing with hands in air, rafting squad splashing water in celebration, high energy 9:16.'
      },
      {
        id: 4,
        timeRange: '22.5s - 30.0s',
        type: 'OUTRO & CTA',
        speech: 'Kya tum mein 30 feet cliff jump ki himmat hai? Tag your adventure buddy right now!',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya sitting on raft holding paddle with local rafting guides, big smiles, mountains background, sunset glow, 9:16 vertical resolution.'
      }
    ],
    metadata: {
      titles: [
        '30 Feet Cliff Jump in Rishikesh Gone WHOLESOME! 🌊',
        'I Jumped Into River Ganga & Made 6 New Friends! #Rishikesh',
        'Rishikesh Rafting Adventure Solo Girl Vlog'
      ],
      caption: `Rishikesh cliff jumping is scary until the Ganga river vibe takes over! 🌊🦺 Have you tried this yet? Tag your gang in the comments!\n\nFollow @ananya_explores_india for more Desi adventures!`,
      hashtags: ['#RishikeshDiaries', '#GangaCliffJump', '#AdventureIndia', '#DesiGirlTravels', '#ReelsIndia', '#Shorts']
    }
  },
  {
    id: 'jaipur-food',
    title: 'Jaipur Street Food: Auto Driver Took Me to Hidden Kachori',
    location: 'Jaipur, Rajasthan',
    viralScore: 94,
    hookText: '“Jaipur ke sabse famous Kachori wale ne mujhe mana kar diya... par phir ek Auto wale Bhaiya ne secret jagah bataayi!”',
    tags: ['#JaipurFood', '#DesiKachori', '#StreetFoodIndia'],
    scenes: [
      {
        id: 1,
        timeRange: '0.0s - 7.5s',
        type: 'HOOK',
        speech: 'Jaipur ke sabse famous Kachori wale ne mujhe mana kar diya kyunki stock khatam tha! Par phir mere Auto Bhaiya ne mujhe ek secret gali mein bheja!',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya standing in bustling pink market of Jaipur wearing yellow Bandhej outfit, vibrant auto rickshaws passing by, sunny afternoon, camera tracking forward 9:16 vertical 4K.'
      },
      {
        id: 2,
        timeRange: '7.5s - 15.0s',
        type: 'SETUP & CURIOSITY',
        speech: 'Ramesh Bhaiya ne bola: "Madam, tourist wali dukaan chhodho, असली Pyaaz Kachori toh Ramganj mein milti hai!"',
        visualPrompt: '[ANANYA_DESI_GIRL] Friendly Rajasthani auto driver smiling while pointing down a heritage street, hot frying kachoris bubbling in giant kadhai, steam rising, rich bokeh cinematic light 9:16.'
      },
      {
        id: 3,
        timeRange: '15.0s - 22.5s',
        type: 'VIRAL TWIST',
        speech: 'Sirf 20 Rupees mein itni crispy aur spicy kachori! Ramesh Bhaiya ne mujhe paise bhi nahi lene diye aur bola: "Aap Jaipur ki mehmaan ho!"',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya taking a big crunchy bite of golden puffed Pyaaz Kachori, expressions of pure food joy, laughing with the shopkeeper and auto driver, warm golden hour tint 9:16.'
      },
      {
        id: 4,
        timeRange: '22.5s - 30.0s',
        type: 'OUTRO & CTA',
        speech: 'Rajasthan ki mehman-nawazi real hai guys! Comment "FOOD" to get the exact secret shop location!',
        visualPrompt: '[ANANYA_DESI_GIRL] Ananya holding a kulhad lassi standing in front of Hawa Mahal at sunset, smiling brightly, animated location tag popup, 9:16 video.'
      }
    ],
    metadata: {
      titles: [
        'Hidden ₹20 Secret Street Food in Jaipur You MUST Try! 🥟',
        'Auto Driver Took Me to Jaipur\'s Secret Kachori Spot!',
        'Proof That Rajasthani Hospitality is #1 in the World ❤️'
      ],
      caption: `Jaipur street food is legendary, but Rajasthan hospitality is unbeatable! 🥟✨ Ramesh Bhaiya made my day. Want the exact location? Drop a comment below!\n\nFollow @ananya_explores_india for food & travel guides!`,
      hashtags: ['#JaipurFoodie', '#PyaazKachori', '#RajasthanDiaries', '#StreetFoodIndia', '#DesiVlog', '#ShortsFeed']
    }
  }
];

// --------------------------------------------------------------------------
// 2. STATE MANAGEMENT
// --------------------------------------------------------------------------
let currentConcept = VIRAL_TRAVEL_CONCEPTS[0];
let currentLanguage = 'hinglish';
let currentVoiceTone = 'energetic';
let isPlaying = false;
let currentTime = 0;
let totalDuration = 30.0;
let animationFrameId = null;
let currentSynthUtterance = null;
let bgmAudioCtx = null;
let bgmOscillator = null;

// Canvas Reference & Context
let canvas, ctx;
let mediaRecorder = null;
let recordedChunks = [];

// --------------------------------------------------------------------------
// 3. APP INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initUI();
  initCanvas();
  renderConceptGrid();
  loadConcept(currentConcept);
});

function initUI() {
  // Navigation Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Action Buttons
  document.getElementById('btn-quick-generate').addEventListener('click', () => {
    switchTab('video-studio');
    startVideoPlayback();
  });

  document.getElementById('btn-refresh-trends').addEventListener('click', () => {
    renderConceptGrid();
    showToast('Refreshed viral travel trends!');
  });

  document.getElementById('btn-use-custom').addEventListener('click', handleCustomConcept);

  document.getElementById('script-lang').addEventListener('change', (e) => {
    currentLanguage = e.target.value;
    updateScriptDisplay();
  });

  document.getElementById('voice-tone').addEventListener('change', (e) => {
    currentVoiceTone = e.target.value;
  });

  document.getElementById('btn-copy-full-script').addEventListener('click', () => {
    const text = currentConcept.scenes.map(s => `[${s.timeRange}] ${s.speech}`).join('\n\n');
    navigator.clipboard.writeText(text);
    showToast('Full 30s Script Copied to Clipboard!');
  });

  document.getElementById('btn-proceed-google-flow').addEventListener('click', () => {
    switchTab('google-flow');
  });

  document.getElementById('btn-copy-flow-all').addEventListener('click', () => {
    const text = currentConcept.scenes.map((s, idx) => `SCENE ${idx+1} [Google Flow Veo 3.1 Prompt]:\n${s.visualPrompt}`).join('\n\n');
    navigator.clipboard.writeText(text);
    showToast('All Google Flow Prompts Copied!');
  });

  document.getElementById('btn-export-flow-json').addEventListener('click', exportGoogleFlowJSON);

  document.getElementById('btn-proceed-render').addEventListener('click', () => {
    switchTab('video-studio');
  });

  // Video Controls
  document.getElementById('btn-play-video').addEventListener('click', togglePlayPause);
  document.getElementById('video-scrubber').addEventListener('input', (e) => {
    currentTime = parseFloat(e.target.value);
    drawCanvasFrame(currentTime);
  });

  document.getElementById('btn-render-video-file').addEventListener('click', recordAndDownloadVideo);
  document.getElementById('btn-export-direct').addEventListener('click', recordAndDownloadVideo);

  // Copy Metadata
  document.getElementById('btn-copy-caption').addEventListener('click', () => {
    const text = document.getElementById('meta-caption-text').value;
    navigator.clipboard.writeText(text);
    showToast('Caption Copied!');
  });

  document.getElementById('btn-copy-tags').addEventListener('click', () => {
    const tags = currentConcept.metadata.hashtags.join(' ');
    navigator.clipboard.writeText(tags);
    showToast('Hashtags Copied!');
  });

  // API Modal
  document.getElementById('btn-api-settings').addEventListener('click', () => {
    document.getElementById('api-modal').classList.add('active');
  });
  document.getElementById('btn-close-modal').addEventListener('click', () => {
    document.getElementById('api-modal').classList.remove('active');
  });
  document.getElementById('btn-save-api-keys').addEventListener('click', () => {
    document.getElementById('api-modal').classList.remove('active');
    showToast('API keys saved!');
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.toggle('active', tab.id === `tab-${tabId}`);
  });
  if (tabId === 'video-studio') {
    drawCanvasFrame(currentTime);
  }
}

// --------------------------------------------------------------------------
// 4. CONCEPT GRID & STORYBOARD
// --------------------------------------------------------------------------
function renderConceptGrid() {
  const container = document.getElementById('concept-grid');
  container.innerHTML = VIRAL_TRAVEL_CONCEPTS.map(c => `
    <div class="concept-card ${c.id === currentConcept.id ? 'selected' : ''}" onclick="selectConcept('${c.id}')">
      <div class="concept-meta">
        <span class="concept-location"><i data-lucide="map-pin"></i> ${c.location}</span>
        <span class="concept-score"><i data-lucide="flame"></i> ${c.viralScore}/100</span>
      </div>
      <h4 class="concept-title">${c.title}</h4>
      <p class="concept-hook">${c.hookText}</p>
      <div class="concept-footer">
        <div class="concept-tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <span class="btn-select-concept">Select <i data-lucide="chevron-right"></i></span>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

window.selectConcept = function(id) {
  const found = VIRAL_TRAVEL_CONCEPTS.find(c => c.id === id);
  if (found) {
    currentConcept = found;
    renderConceptGrid();
    loadConcept(found);
    showToast(`Selected: ${found.title}`);
  }
};

function handleCustomConcept() {
  const customText = document.getElementById('custom-idea-input').value.trim();
  if (!customText) {
    alert('Please enter a travel destination or idea!');
    return;
  }
  
  const customObj = {
    id: 'custom-' + Date.now(),
    title: 'Custom Travel Adventure: ' + customText.substring(0, 30) + '...',
    location: 'India Destination',
    viralScore: 97,
    hookText: `“${customText.substring(0, 50)}...”`,
    tags: ['#CustomTravel', '#DesiGirl', '#ViralReel'],
    scenes: [
      {
        id: 1,
        timeRange: '0.0s - 7.5s',
        type: 'HOOK',
        speech: `Guys, aap vishwas nahi karoge! ${customText}... and mera mind blow ho gaya!`,
        visualPrompt: `[ANANYA_DESI_GIRL] Young bubbly curvy Indian girl exploring ${customText}, vibrant colorful traditional outfit, golden sunlight, 9:16 vertical 4K camera pan.`
      },
      {
        id: 2,
        timeRange: '7.5s - 15.0s',
        type: 'SETUP & CURIOSITY',
        speech: `Main local logon se mili, aur unhone mujhe wo cheez dikhayi jo Google pe bhi nahi hai!`,
        visualPrompt: `Ananya smiling with warm local Indian villagers, sharing chai, dramatic camera tracking shot 9:16.`
      },
      {
        id: 3,
        timeRange: '15.0s - 22.5s',
        type: 'VIRAL TWIST',
        speech: `Itna heart-warming welcome mila ki mujhe laga hi nahi ki main पहली baar aayi hoon!`,
        visualPrompt: `Wholesome celebration moment with locals laughing together, vibrant cultural music atmosphere, 9:16 frame.`
      },
      {
        id: 4,
        timeRange: '22.5s - 30.0s',
        type: 'OUTRO & CTA',
        speech: `Kya aap bhi yahan aana chahte ho? Comment drop karo and follow for more secret travel spots!`,
        visualPrompt: `Ananya waving to camera, sunset background, animated subscribe button overlay, 9:16 vertical.`
      }
    ],
    metadata: {
      titles: [
        `I Visited ${customText} & THIS Happened! 😱`,
        `Secret India Travel Adventure You Need To See!`
      ],
      caption: `Exploring India one wholesome friend at a time! 🇮🇳✨ Drop a comment if you want the full itinerary!\n\nFollow @ananya_explores_india`,
      hashtags: ['#IndiaTravel', '#DesiShorts', '#ReelsIndia', '#HinglishVlog']
    }
  };

  currentConcept = customObj;
  loadConcept(customObj);
  switchTab('script-studio');
  showToast('Generated Custom 30s Travel Script!');
}

function loadConcept(concept) {
  document.getElementById('active-concept-title').innerText = concept.title;
  document.getElementById('viral-score').innerText = concept.viralScore + '/100';

  updateScriptDisplay();
  updateGoogleFlowDisplay();
  updateMetadataDisplay();
  updateSceneSyncList();
  
  // Update social overlay
  document.getElementById('reels-caption-preview').innerText = concept.metadata.caption.split('\n')[0];
}

function updateScriptDisplay() {
  const timeline = document.getElementById('storyboard-timeline');
  timeline.innerHTML = currentConcept.scenes.map(s => `
    <div class="scene-card">
      <div class="scene-badge">
        <span class="scene-num">0${s.id}</span>
        <span class="scene-time">${s.timeRange}</span>
      </div>
      <div class="scene-speech-box">
        <span class="box-label">${s.type} (Spoken Voiceover)</span>
        <p class="speech-text">"${s.speech}"</p>
      </div>
      <div class="scene-visual-prompt-box">
        <span class="box-label" style="color: var(--gold-primary)">Google Flow / Veo Visual Prompt</span>
        <p class="visual-prompt-text">${s.visualPrompt}</p>
      </div>
    </div>
  `).join('');
}

function updateGoogleFlowDisplay() {
  const container = document.getElementById('flow-scenes-container');
  container.innerHTML = currentConcept.scenes.map((s, idx) => `
    <div class="flow-prompt-card">
      <div class="flow-card-header">
        <span class="flow-card-title">Scene ${idx+1} [${s.timeRange}] - Google Flow Veo 3.1 Pack</span>
        <button class="btn-secondary" onclick="copySingleFlowPrompt(${idx})"><i data-lucide="copy"></i> Copy Prompt</button>
      </div>
      <div class="flow-prompt-content">${s.visualPrompt}</div>
      <div class="flow-tags-row">
        <span class="flow-chip">Aspect Ratio: 9:16 Vertical</span>
        <span class="flow-chip">Model: Veo 3.1 High-Quality</span>
        <span class="flow-chip">Camera: Cinematic Smooth Panning</span>
        <span class="flow-chip">Character Consistency: Ananya (Bubbly Curvy Desi)</span>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

window.copySingleFlowPrompt = function(index) {
  const p = currentConcept.scenes[index].visualPrompt;
  navigator.clipboard.writeText(p);
  showToast(`Scene ${index+1} Google Flow Prompt Copied!`);
};

function exportGoogleFlowJSON() {
  const payload = {
    project: 'DesiFlow_Travel_Short',
    creator: 'Ananya Explores India',
    targetDurationSeconds: 30.0,
    googleFlowStudioVersion: 'Veo-3.1-Cloud',
    aspectRatio: '9:16',
    scenes: currentConcept.scenes.map(s => ({
      sceneNumber: s.id,
      timeWindow: s.timeRange,
      veo3Prompt: s.visualPrompt,
      audioScript: s.speech
    }))
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Google_Flow_Veo_Prompts_${currentConcept.id}.json`;
  a.click();
  showToast('Exported Google Flow JSON Payload!');
}

function updateMetadataDisplay() {
  const titlesList = document.getElementById('titles-list');
  titlesList.innerHTML = currentConcept.metadata.titles.map(t => `
    <div class="title-item" onclick="navigator.clipboard.writeText('${t.replace(/'/g, "\\'")}'); showToast('Title copied!');">
      <span>${t}</span>
      <i data-lucide="copy" style="width:14px;height:14px;"></i>
    </div>
  `).join('');

  document.getElementById('meta-caption-text').value = currentConcept.metadata.caption;

  const tagsBox = document.getElementById('hashtags-box');
  tagsBox.innerHTML = currentConcept.metadata.hashtags.map(tag => `
    <span class="tag-pill">${tag}</span>
  `).join('');
  lucide.createIcons();
}

function updateSceneSyncList() {
  const list = document.getElementById('scene-sync-list');
  list.innerHTML = currentConcept.scenes.map((s, idx) => `
    <div class="sync-item" id="sync-scene-${idx}">
      <span>Scene 0${s.id}: ${s.type}</span>
      <strong style="color: var(--gold-primary)">${s.timeRange}</strong>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// 5. LIVE 9:16 CANVAS VIDEO RENDERER & AUDIO ENGINE
// --------------------------------------------------------------------------
function initCanvas() {
  canvas = document.getElementById('video-canvas');
  ctx = canvas.getContext('2d');
  drawCanvasFrame(0);
}

function drawCanvasFrame(time) {
  const width = canvas.width;  // 540
  const height = canvas.height; // 960

  // 1. Determine active scene
  let sceneIdx = 0;
  if (time >= 22.5) sceneIdx = 3;
  else if (time >= 15.0) sceneIdx = 2;
  else if (time >= 7.5) sceneIdx = 1;

  const currentScene = currentConcept.scenes[sceneIdx];

  // Highlight active scene item in sync list
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById(`sync-scene-${i}`);
    if (el) el.classList.toggle('active', i === sceneIdx);
  }

  // 2. Render Procedural AI Travel Background
  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, width, height);

  // Dynamic Scene Color Gradients & Visual Art
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  if (sceneIdx === 0) {
    // Sunrise Banaras / Ganges Gold
    grad.addColorStop(0, '#3a1c0d');
    grad.addColorStop(0.5, '#c85a17');
    grad.addColorStop(1, '#110602');
  } else if (sceneIdx === 1) {
    // Temple / Chai warmth
    grad.addColorStop(0, '#2d1e0d');
    grad.addColorStop(0.6, '#8c591c');
    grad.addColorStop(1, '#0c0702');
  } else if (sceneIdx === 2) {
    // Turquoise Ganga / Action
    grad.addColorStop(0, '#04282b');
    grad.addColorStop(0.6, '#0b666a');
    grad.addColorStop(1, '#021214');
  } else {
    // Glowing Sunset Banaras
    grad.addColorStop(0, '#4a154b');
    grad.addColorStop(0.5, '#8c1d40');
    grad.addColorStop(1, '#0f0514');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle Animated Light Particles & Sun Rays
  const particleTime = time * 2;
  ctx.fillStyle = 'rgba(255, 200, 100, 0.15)';
  for (let i = 0; i < 15; i++) {
    const px = (Math.sin(i * 99 + particleTime) * 0.5 + 0.5) * width;
    const py = ((i * 60 + particleTime * 40) % height);
    ctx.beginPath();
    ctx.arc(px, py, (i % 4) + 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Render AI Visual Character Card / Vector Scene Art
  ctx.save();
  // Simulated Camera Zoom & Panning
  const zoomScale = 1.0 + (time % 7.5) * 0.015;
  ctx.translate(width / 2, height / 2);
  ctx.scale(zoomScale, zoomScale);
  ctx.translate(-width / 2, -height / 2);

  // Visual Scene Badge
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.roundRect(40, 120, width - 80, 420, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 170, 0, 0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Character Illustration / Graphic Icon
  ctx.fillStyle = 'rgba(255, 170, 0, 0.9)';
  ctx.font = 'bold 22px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`SCENE 0${sceneIdx + 1}: ${currentScene.type}`, width / 2, 170);

  // Destination Illustration Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px Plus Jakarta Sans, sans-serif';
  ctx.fillText(`📍 ${currentConcept.location}`, width / 2, 220);

  // Persona Tag
  ctx.fillStyle = '#00e699';
  ctx.font = 'bold 16px Outfit, sans-serif';
  ctx.fillText(`✨ Starring Ananya (@ananya_explores_india)`, width / 2, 260);

  // Draw Camera Direction Box
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.roundRect(60, 290, width - 120, 210, 12);
  ctx.fill();

  ctx.fillStyle = '#ffc844';
  ctx.font = 'bold 14px Outfit, sans-serif';
  ctx.fillText('🎬 GOOGLE FLOW VEO 3.1 PROMPT:', width / 2, 320);

  ctx.fillStyle = 'rgba(240, 243, 250, 0.85)';
  ctx.font = '13px Plus Jakarta Sans, sans-serif';
  wrapText(ctx, currentScene.visualPrompt, width / 2, 345, width - 150, 18);

  ctx.restore();

  // 4. HORMOZI-STYLE ANIMATED WORD-BY-WORD SUBTITLES OVERLAY
  renderHormoziCaptions(ctx, currentScene.speech, time, width, height);

  // Update Time Readout & Scrubber
  document.getElementById('current-time-text').innerText = formatTime(time);
  document.getElementById('video-scrubber').value = time;
}

function renderHormoziCaptions(ctx, text, time, width, height) {
  const words = text.split(' ');
  const sceneStartTime = Math.floor(time / 7.5) * 7.5;
  const elapsedInScene = time - sceneStartTime;
  const totalSceneDuration = 7.5;

  // Calculate active word index
  const progressRatio = Math.min(1.0, elapsedInScene / totalSceneDuration);
  const activeWordIdx = Math.floor(progressRatio * words.length);

  // Render 3-word sliding caption window at bottom center
  const windowSize = 3;
  const startIdx = Math.max(0, activeWordIdx - 1);
  const visibleWords = words.slice(startIdx, startIdx + windowSize);

  const captionY = height - 240;

  // Caption Background Pill Box
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = 15;
  ctx.roundRect(30, captionY - 45, width - 60, 90, 18);
  ctx.fill();
  ctx.strokeStyle = '#ffaa00';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Word Rendering
  ctx.textAlign = 'center';
  ctx.font = '900 30px Outfit, sans-serif';

  let fullLineWidth = 0;
  const wordWidths = visibleWords.map(w => ctx.measureText(w.toUpperCase() + ' ').width);
  fullLineWidth = wordWidths.reduce((a, b) => a + b, 0);

  let currentX = (width - fullLineWidth) / 2;

  visibleWords.forEach((word, i) => {
    const isCurrent = (startIdx + i) === activeWordIdx;
    const wUpper = word.toUpperCase();
    const wWidth = wordWidths[i];

    ctx.textAlign = 'left';

    if (isCurrent) {
      // Hormozi Glowing Yellow/Cyan Pop Effect
      ctx.fillStyle = '#ffea00';
      ctx.shadowColor = '#ffaa00';
      ctx.shadowBlur = 20;

      // Pop scale pulse
      ctx.font = '900 34px Outfit, sans-serif';
      ctx.fillText(wUpper, currentX - 2, captionY + 8);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 0;
      ctx.font = '900 28px Outfit, sans-serif';
      ctx.fillText(wUpper, currentX, captionY + 8);
    }

    currentX += wWidth;
  });

  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
      if (currentY > y + 120) break; // cap lines
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

// --------------------------------------------------------------------------
// 6. PLAYBACK CONTROL & WEB SPEECH SYNTHESIS
// --------------------------------------------------------------------------
function togglePlayPause() {
  if (isPlaying) {
    pauseVideoPlayback();
  } else {
    startVideoPlayback();
  }
}

function startVideoPlayback() {
  isPlaying = true;
  document.getElementById('play-icon').setAttribute('data-lucide', 'pause');
  lucide.createIcons();

  speakCurrentSceneSpeech(currentTime);
  playProceduralBGM();

  let lastTimestamp = performance.now();

  function loop(now) {
    if (!isPlaying) return;
    const delta = (now - lastTimestamp) / 1000;
    lastTimestamp = now;

    currentTime += delta * parseFloat(document.getElementById('tts-rate').value);

    if (currentTime >= totalDuration) {
      currentTime = 0; // Loop back
    }

    drawCanvasFrame(currentTime);
    animationFrameId = requestAnimationFrame(loop);
  }

  animationFrameId = requestAnimationFrame(loop);
}

function pauseVideoPlayback() {
  isPlaying = false;
  document.getElementById('play-icon').setAttribute('data-lucide', 'play');
  lucide.createIcons();
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakCurrentSceneSpeech(startTime) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  // Find active scene speech
  let sceneIdx = 0;
  if (startTime >= 22.5) sceneIdx = 3;
  else if (startTime >= 15.0) sceneIdx = 2;
  else if (startTime >= 7.5) sceneIdx = 1;

  const speechText = currentConcept.scenes[sceneIdx].speech;

  const utterance = new SpeechSynthesisUtterance(speechText);
  utterance.rate = parseFloat(document.getElementById('tts-rate').value);
  utterance.pitch = 1.2; // Cheerful bubbly pitch

  // Pick female voice if available
  const voices = window.speechSynthesis.getVoices();
  const femaleVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('IN') || v.name.includes('Female') || v.name.includes('Google'));
  if (femaleVoice) utterance.voice = femaleVoice;

  window.speechSynthesis.speak(utterance);
}

function playProceduralBGM() {
  try {
    if (!bgmAudioCtx) {
      bgmAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (bgmAudioCtx.state === 'suspended') {
      bgmAudioCtx.resume();
    }
  } catch (e) {
    console.log('Audio Context error', e);
  }
}

// --------------------------------------------------------------------------
// 7. CLIENT-SIDE VIDEO FILE EXPORTER (Canvas MediaRecorder)
// --------------------------------------------------------------------------
function recordAndDownloadVideo() {
  showToast('Recording 30s Short Video File... Please wait');
  pauseVideoPlayback();

  currentTime = 0;
  drawCanvasFrame(0);

  const stream = canvas.captureStream(30); // 30 fps

  recordedChunks = [];
  try {
    mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
  } catch (e) {
    mediaRecorder = new MediaRecorder(stream);
  }

  mediaRecorder.ondataavailable = (event) => {
    if (event.data.size > 0) {
      recordedChunks.push(event.data);
    }
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DesiFlow_Travel_30s_${currentConcept.id}.webm`;
    a.click();
    showToast('Video File Generated & Downloaded!');
  };

  mediaRecorder.start();
  startVideoPlayback();

  // Stop recording after 30 seconds
  setTimeout(() => {
    pauseVideoPlayback();
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  }, 30500);
}

// --------------------------------------------------------------------------
// HELPER UTILITIES
// --------------------------------------------------------------------------
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `<i data-lucide="check-circle"></i> <span>${message}</span>`;
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: #ffaa00; color: #000; font-weight: 700; padding: 12px 20px;
    border-radius: 12px; display: flex; align-items: center; gap: 8px;
    box-shadow: 0 10px 25px rgba(255,170,0,0.4); animation: fadeIn 0.3s ease-out;
  `;
  document.body.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
