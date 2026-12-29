/* ============================================================================
   DELIVERY KALESH: ULTRA PRO MAX
   100% Procedural Zero-Asset 3D Indian Delivery Scooter Game
   Modules: Config/Cities, Customers, ProceduralTextures, AudioEngine,
            VoiceRoasts, WorldBuilder, TrafficAI, GameLoop, UI
   ============================================================================ */

(function () {
  'use strict';

  /* ==========================================================================
     1. CONFIG & CITIES
     ========================================================================== */
  // Monetization Config: Paste your Adsterra/Monetag SmartLink URL in directAdUrl,
  // or upload the repo to CrazyGames / Poki / Google AdSense H5 Games for auto-SDK ads.
  const AD_CONFIG = {
    directAdUrl: '',
    rewardDurationSec: 5
  };

  const BRANDS = [
    {
      id: 'blinkshet',
      name: 'BlinkSHET',
      color: '#FFD600',
      accent: '#111111',
      hex: 0xffd600,
      slogan: '10 min delivery ya 10 min kalesh'
    },
    {
      id: 'bommato',
      name: 'Bommato',
      color: '#FF2A4B',
      accent: '#FFFFFF',
      hex: 0xff2a4b,
      slogan: 'Khana thanda, gussa garam'
    },
    {
      id: 'thiggy',
      name: 'Thiggy',
      color: '#FF6B00',
      accent: '#FFFFFF',
      hex: 0xff6b00,
      slogan: 'No refund, only attitude'
    },
    {
      id: 'chotabasket',
      name: 'Chota Basket',
      color: '#00D66C',
      accent: '#111111',
      hex: 0x00d66c,
      slogan: 'Aadha sabzi, poora drama'
    }
  ];

  const MODES = [
    {
      id: 'race',
      name: 'Parcel Race',
      desc: 'Grab parcel & beat 3 AI bots to drop zone'
    },
    {
      id: 'deathmatch',
      name: 'Kalesh Deathmatch',
      desc: 'Hold golden parcel longest vs 3 angry bots'
    },
    {
      id: 'endless',
      name: 'Endless Chaos',
      desc: 'Survive infinite deliveries with 3 lives'
    }
  ];

  const CITIES = [
    {
      id: 'kolkata',
      name: 'Kolkata',
      subtitle: 'Rosogolla Express',
      emoji: '🚕',
      weather: '☀️ WARM SUN',
      weatherType: 'none',
      desc: 'Yellow Ambassador taxis, blue-white heritage trims, red-gold pandal arches, tram tracks & Howrah steel arch.',
      skyHex: 0x7ec8f8,
      fogHex: 0xbfe2f7,
      fogDensity: 0.0055,
      roadColor: '#373a40',
      sidewalkColor: '#d9cbb3',
      buildingPalette: ['#2563eb', '#f8fafc', '#f59e0b', '#e11d48', '#38bdf8'],
      trimColor: '#0284c7',
      billboards: ['CHAI & ADDA ZONE', 'DADA BOUDI BIRYANI AHEAD', 'TRAM SE BACHKE BHAI'],
      landmarks: ['Near Howrah Bridge', 'Park Street Crossing', 'College Street Adda', 'Esplanade Tram Depot'],
      trafficMix: ['ambassador', 'auto', 'bus_blue', 'scooter'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Kolkata mein traffic se zyada adda chalta hai! Rosogolla mat girana!'
    },
    {
      id: 'delhi',
      name: 'Delhi',
      subtitle: 'Ring Road: Zero Rules',
      emoji: '🏛️',
      weather: '🌫️ GOLDEN HAZE',
      weatherType: 'dust',
      desc: 'Wide hazy highway, green-yellow autos, DTC buses, sandstone India Gate arches & maximum horn energy.',
      skyHex: 0xf4c87a,
      fogHex: 0xead09d,
      fogDensity: 0.0072,
      roadColor: '#32343a',
      sidewalkColor: '#d6b48c',
      buildingPalette: ['#d97706', '#b45309', '#f59e0b', '#e7e5e4', '#c2410c'],
      trimColor: '#92400e',
      billboards: ['TU JAANTA HAI MERA BAAP KAUN HAI?', 'MOMOS POINT 200M', 'RING ROAD: NO BRAKES'],
      landmarks: ['India Gate Circle', 'Connaught Place Outer', 'Karol Bagh Market', 'Hauz Khas Gate'],
      trafficMix: ['auto', 'bus_dtc', 'taxi_white', 'scooter'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Dilli ki sadak pe indicator optional hai, par attitude compulsory!'
    },
    {
      id: 'mumbai',
      name: 'Mumbai',
      subtitle: 'Vada Pav Rain Chaos',
      emoji: '🌧️',
      weather: '🌧️ MONSOON RAIN',
      weatherType: 'rain',
      desc: 'Live monsoon rain streaks, Kaali-Peeli taxis, red double-decker buses, Sea Link cables & splash puddles.',
      skyHex: 0x5c7c99,
      fogHex: 0x7392ad,
      fogDensity: 0.008,
      roadColor: '#272b33',
      sidewalkColor: '#94a3b8',
      buildingPalette: ['#475569', '#eab308', '#dc2626', '#64748b', '#0ea5e9'],
      trimColor: '#eab308',
      billboards: ['MARINE DRIVE TRAFFIC', 'CUTTING CHAI 10 RS', 'SPRIT OF MUMBAI: SWIMMING'],
      landmarks: ['Bandra Sea Link', 'Dadar TT Circle', 'Marine Drive Queen Necklace', 'Andheri Station'],
      trafficMix: ['kaalipeeli', 'bus_double', 'auto', 'scooter'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Baarish mein scooter nahi, boat chalani chahiye thi Mumbai mein!'
    },
    {
      id: 'bengaluru',
      name: 'Bengaluru',
      subtitle: 'Silk Board Simulator',
      emoji: '💻',
      weather: '🌤️ CRISP TECH',
      weatherType: 'none',
      desc: 'Glass tech-park towers, lush rain trees, heavy auto traffic & extra-long red traffic lights.',
      skyHex: 0x58b8ff,
      fogHex: 0xaad8fb,
      fogDensity: 0.0052,
      roadColor: '#36393f',
      sidewalkColor: '#cbd5e1',
      buildingPalette: ['#0284c7', '#0f766e', '#38bdf8', '#334155', '#22c55e'],
      trimColor: '#10b981',
      billboards: ['10 KM = 2 HOURS', 'AI STARTUP HACKATHON', 'SILK BOARD VIP LOUNGE'],
      landmarks: ['Silk Board Junction', 'Indiranagar 100ft Rd', 'Koramangala Startup Hub', 'MG Road Metro'],
      trafficMix: ['auto', 'auto', 'bus_volvo', 'scooter'],
      animal: 'cow',
      signalRedSec: 6.2,
      roast: 'Silk Board pe ek red light mein do startups launch ho jaate hain!'
    },
    {
      id: 'pune',
      name: 'Pune',
      subtitle: 'FC Road Hero Edition',
      emoji: '🛵',
      weather: '🌇 ORANGE SUNSET',
      weatherType: 'none',
      desc: 'Warm sunset skies, dense weaving two-wheeler scooter gangs, purple/red buses & lively narrow lanes.',
      skyHex: 0xff8c42,
      fogHex: 0xffb380,
      fogDensity: 0.006,
      roadColor: '#39373d',
      sidewalkColor: '#e2c4a8',
      buildingPalette: ['#9333ea', '#f97316', '#e11d48', '#facc15', '#fb923c'],
      trimColor: '#7e22ce',
      billboards: ['BAKARWADI EXPRESS', 'NO PARKING (PHIR BHI LAGAO)', '1 PM - 4 PM CHAI NAP'],
      landmarks: ['FC Road Corner', 'JM Road Signal', 'Koregaon Park Lane 7', 'Swargate Flyover'],
      trafficMix: ['scooter', 'scooter', 'bus_pmpml', 'auto'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Pune mein footpath bhi scooter lane hai, par helmet pehno hero!'
    },
    {
      id: 'hyderabad',
      name: 'Hyderabad',
      subtitle: 'Biryani Drift City',
      emoji: '🕌',
      weather: '✨ BRIGHT TEAL',
      weatherType: 'none',
      desc: 'Bright teal skies, white dome & minaret skyline arches, sleek IT towers & wide high-speed nitro lanes.',
      skyHex: 0x2dd4bf,
      fogHex: 0x99f6e4,
      fogDensity: 0.005,
      roadColor: '#31363f',
      sidewalkColor: '#e2e8f0',
      buildingPalette: ['#f8fafc', '#0d9488', '#0284c7', '#fbbf24', '#f1f5f9'],
      trimColor: '#0f766e',
      billboards: ['IRANI CHAI & OSMANIA', 'EXTRA MIRCHI, NO MERCY', 'CHARMINAR NITRO LANE'],
      landmarks: ['Charminar Arch', 'HITEC City Cyber Tower', 'Banjara Hills Rd 12', 'Tank Bund'],
      trafficMix: ['auto', 'taxi_white', 'bus_tsrtc', 'scooter'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Biryani thandi hui toh customer Double Ka Meetha bhula dega!'
    },
    {
      id: 'chennai',
      name: 'Chennai',
      subtitle: 'Marina Heatwave',
      emoji: '🌴',
      weather: '🌴 TROPICAL SUN',
      weatherType: 'none',
      desc: 'Bright tropical skies, colorful Gopuram-inspired temple arches, yellow autos & swaying coastal palm trees.',
      skyHex: 0x38bdf8,
      fogHex: 0xbde8ff,
      fogDensity: 0.005,
      roadColor: '#38383d',
      sidewalkColor: '#f3d5a5',
      buildingPalette: ['#ec4899', '#eab308', '#06b6d4', '#f97316', '#22c55e'],
      trimColor: '#db2777',
      billboards: ['FILTER KAAPI BOOST', 'IDLI POWER-UP', 'MARINA BEACH 42°C'],
      landmarks: ['Marina Beach Light', 'T. Nagar Pondy Bazaar', 'Anna Salai Flyover', 'Mylapore Gopuram'],
      trafficMix: ['auto_yellow', 'auto_yellow', 'bus_mtc', 'scooter'],
      animal: 'cow',
      signalRedSec: 4.0,
      roast: 'Anna! Meter se zyada speed chalao, Filter Kaapi thandi ho rahi hai!'
    },
    {
      id: 'jaipur',
      name: 'Jaipur',
      subtitle: 'Pink City Royal Kalesh',
      emoji: '🐪',
      weather: '🏜️ DESERT DUST',
      weatherType: 'dust',
      desc: 'Pink sandstone facades, ornate Rajputana arches, desert dust motes, bazaar banners & wandering camels/cows.',
      skyHex: 0xfbb6ce,
      fogHex: 0xf6c2b8,
      fogDensity: 0.0062,
      roadColor: '#423738',
      sidewalkColor: '#f4a896',
      buildingPalette: ['#f472b6', '#fb7185', '#f97316', '#fda4af', '#eab308'],
      trimColor: '#be185d',
      billboards: ['ROYAL CHALLAN: ₹500', 'PYAAZ KACHORI AHEAD', 'PADHARO MHARE TRAFFIC'],
      landmarks: ['Hawa Mahal Facade', 'Badi Chaupar', 'MI Road Bazaar', 'Amer Fort Gate'],
      trafficMix: ['auto', 'taxi_white', 'bus_dtc', 'scooter'],
      animal: 'camel',
      signalRedSec: 4.0,
      roast: 'Pink City mein oont ko horn maaro warna royal kalesh pakka hai!'
    }
  ];

  /* ==========================================================================
     2. CUSTOMERS, WHATSAPP & VOICE ROASTS
     ========================================================================== */
  const CUSTOMERS = [
    {
      name: 'Sharma Ji Ka Beta',
      avatar: '🤓',
      order: '1x IIT JEE Rank #1 Soup',
      note: 'Bhai jaldi aa yaar... mera mock test start hone wala hai!',
      spoken: 'Bhai jaldi aa yaar... mera mock test start hone wala hai!',
      voiceProfile: 'techbro',
      tip: 501,
      tipDisplay: '₹501',
      review: 'Fast delivery, almost as fast as my JEE percentile!',
      perk: null
    },
    {
      name: 'Pados Wali Aunty (CCTV)',
      avatar: '👵',
      order: '2x Gossip Chai & Samosa',
      note: 'Beta, samosa garam lana... aur zara bata, teri salary kitni hai?',
      spoken: 'Beta, samosa garam lana... aur zara bata, teri salary kitni hai?',
      voiceProfile: 'aunty',
      tip: 2,
      tipDisplay: '₹2 + Asheerwad',
      review: 'Chai garma-garam thi, par ladke ne Shaadi ka biodata nahi diya.',
      perk: null
    },
    {
      name: 'Mummy Ji (Flying Chappal)',
      avatar: '🩴',
      order: '1x Free Dhaniya',
      note: 'Sunn! Agar sabzi wale ne free dhaniya nahi diya... toh ghar mat aana!',
      spoken: 'Sunn! Agar sabzi wale ne free dhaniya nahi diya... toh ghar mat aana!',
      voiceProfile: 'aunty',
      tip: 100,
      tipDisplay: '₹0 Survival Bonus',
      review: 'Dhaniya mil gaya, aaj chappal cancel!',
      perk: null
    },
    {
      name: 'Bangalore Tech Bro',
      avatar: '🧑‍💻',
      order: '1x Oat Milk Cold Brew',
      note: "Bro, ping me on Slack when you're at the gate... literally shipping an AI right now.",
      spoken: "Bro, ping me on Slack when you're at the gate... literally shipping an AI right now.",
      voiceProfile: 'techbro',
      tip: 250,
      tipDisplay: '₹250 + Exposure',
      review: '10x delivery velocity. Disrupting the scooter paradigm!',
      perk: null
    },
    {
      name: 'Angry Uncle (Morning Walk)',
      avatar: '🧔',
      order: '1x BP Tablet & Black Coffee',
      note: 'Oye, horn mat bajana... mera kutta darr jata hai!',
      spoken: 'Oye, horn mat bajana... mera kutta darr jaata hai yaar!',
      voiceProfile: 'authority',
      tip: 100,
      tipDisplay: '₹100',
      review: 'Horn bajaya par coffee time pe aayi. Good boy.',
      perk: null
    },
    {
      name: 'College Hostel Gang',
      avatar: '🍜',
      order: '12x Midnight Maggi',
      note: 'Bhai please extra masala rakhna, kal exam hai aur neend ud gayi hai!',
      spoken: 'Bhai please extra masala rakhna, kal exam hai aur neend ud gayi hai!',
      voiceProfile: 'techbro',
      tip: 40,
      tipDisplay: '₹40 Coins',
      review: 'Hostel mess se bachane ke liye shukriya legend!',
      perk: null
    },
    {
      name: 'Crypto Bro (Loss Mein)',
      avatar: '📉',
      order: '1x Plain Khichdi',
      note: 'Tip Dogecoin mein dunga, promise.',
      spoken: 'Bhai portfolio red hai... tip Dogecoin mein bhej dunga, pakka!',
      voiceProfile: 'techbro',
      tip: 5,
      tipDisplay: '0.0001 Coin',
      review: 'To the moon! (Bas scooter crash mat karna)',
      perk: null
    },
    {
      name: 'Gym Freak (No Carbs)',
      avatar: '💪',
      order: '40x Boiled Eggs',
      note: "Don't shake the eggs, protein nikal jayega!",
      spoken: 'Bro, eggs mat hilana... saara protein leak ho jayega!',
      voiceProfile: 'authority',
      tip: 300,
      tipDisplay: '₹300',
      review: 'Zero protein wasted. Pure gains delivery!',
      perk: null
    },
    {
      name: 'Secret Crush',
      avatar: '😍',
      order: '1x Extra Cheese Pizza',
      note: 'Hii... jaldi aa jao na, bhookh lagi hai!',
      spoken: 'Hii... jaldi aa jao na, bhookh lagi hai!',
      voiceProfile: 'crush',
      tip: 1000,
      tipDisplay: '₹1000 + ❤️',
      review: '5 stars! Helmet mein bhi hero lag rahe the!',
      perk: 'heartbeat'
    },
    {
      name: 'Traffic Police Inspector',
      avatar: '👮',
      order: '1x Cutting Chai & Bun Maska',
      note: 'Helmet pehen ke aana warna ₹1000 challan!',
      spoken: 'Ae rider! Helmet pehen ke aana... warna seedha hazaar ka challan!',
      voiceProfile: 'authority',
      tip: 150,
      tipDisplay: 'Zero Challan Pass',
      review: 'Chai kadak thi! Agla signal maaf kiya!',
      perk: 'challan_pass'
    },
    {
      name: 'Wedding Caterer',
      avatar: '🍛',
      order: '1x Missing Paneer Dish',
      note: 'Baraat gate pe khadi hai! Phupha ji gussa hain!',
      spoken: 'Jaldi bhaago bhai! Baraat gate pe khadi hai... aur Phupha ji gussa hain!',
      voiceProfile: 'narrator',
      tip: 750,
      tipDisplay: '₹750',
      review: 'Phupha ji paneer kha ke maan gaye! Shaadi bach gayi!',
      perk: null
    },
    {
      name: 'Ghost of Canterville',
      avatar: '👻',
      order: '1x Oil Can',
      note: 'Drop at haunted bungalow, ring bell 3 times.',
      spoken: 'Bungalow ke bahar rakh dena... aur ghanti... teen baar bajana...',
      voiceProfile: 'ghost',
      tip: 666,
      tipDisplay: '₹666',
      review: 'Spooky fast delivery. Chains feel nicely oiled now.',
      perk: null
    }
  ];

  const WHATSAPP_CHECKINS = [
    'Bhaiya, extra chutney aur tissue rakh liya na?',
    'Location pin thoda hil gaya hai, banyan tree ke left mudna!',
    'Scooter tez chalao yaar, mera serial shuru hone wala hai!',
    'Gate pe watchman ko bolna Parcel Wale Bhaiya aaye hain!',
    'Thoda jaldi karo boss, bhookh se chakkar aa raha hai!',
    'Bhaiya 10 rupaye ka khulla leke aana please!',
    'Samosa tedha mat rakhna box mein!'
  ];

  const AI_TRASH_TALK = [
    'Side hat bhai!',
    'Mera rating 4.9 hai!',
    'Slow motion rider!',
    'Challan katega tera!',
    'Heavy driver aaya!',
    'Helmet tight kar le!',
    'Kalesh king aa gaya!'
  ];

  const CRASH_ROASTS = [
    'Arey yaar, kya kar raha hai bhai!',
    'Oye! Aankhein ghar pe chhod aaya kya?',
    'Bhai bhai bhai... gaye paise!',
    'Seedha thok diya boss, full power!',
    'Bro, driving licence kisne diya tujhe? Mela se?',
    'Wah kya scene hai! Seedha thok diya boss!',
    'Paisa barbaad! Box mein biryani bikhar gayi!',
    'Utha le re baba... isko nahi, mujhe utha le!',
    'System hang kar diya bhai ne!',
    'Aayein? Baingan! Break kahan gaya?!',
    'Chhoti bacchi ho kya? Road pe dekha nahi!',
    'Arey [BEEP]... dekh ke chala na yaar!',
    'Bada [BEEP] driver nikla tu toh!'
  ];

  const CHALLAN_ROASTS = [
    'Oye hero! Signal tere chacha ka hai kya?',
    'Challan kat gaya boss! Papa ko mat batana!',
    'Khatam, tata, bye-bye! Paanch sau gaye!',
    'Gaddari karbe? Police uncle ne photo kheench li!'
  ];

  const COW_ROASTS = [
    'Side ho ja mata ji, order thanda ho raha hai!',
    'Bhai cow ko VIP pass mila hai kya?',
    'Aayein? Cow bhi road pe adda maar rahi hai!'
  ];

  const BOOST_ROASTS = [
    'Oho! Kya cut maara hai boss!',
    'Heavy driver bhai, heavy driver!',
    'Nitro on! Ab dekho asli tufaan!',
    'Jalwa hai hamara! Full speed!',
    'System faad diya bhai!'
  ];

  const CRASH_MEME_STAMPS = [
    'WAH KYA SCENE HAI!',
    'PAISA BARBAAD!',
    'UTHA LE RE BABA!',
    'SYSTEM HANG!',
    'AAYEIN? BAINGAN!',
    'EMOTIONAL DAMAGE!'
  ];

  const VOICE_ROASTS = [
    ...CRASH_ROASTS,
    ...BOOST_ROASTS,
    'Arey bhai... kela dekh ke nahi chalate kya?',
    'Pothole tha ya swimming pool, boss?!',
    'Emotional damage! Box mein dal makhani gir gayi!'
  ];

  /* ==========================================================================
     3. PROCEDURAL TEXTURES (CanvasTexture - Zero External Images)
     ========================================================================== */
  const ProceduralTextures = {
    cache: {},

    makeCanvas(w, h, drawFn) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      drawFn(ctx, w, h);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 4;
      return tex;
    },

    getRoadTexture(cityId, baseHex) {
      const key = 'road_v2_' + cityId;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(512, 512, (ctx, w, h) => {
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, w, h);

        // Subtle tire-wear tracks in each of the 4 lanes
        const laneCenters = [w * 0.14, w * 0.37, w * 0.63, w * 0.86];
        laneCenters.forEach((lx) => {
          const grad = ctx.createLinearGradient(lx - 26, 0, lx + 26, 0);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(0.5, 'rgba(0,0,0,0.16)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(lx - 26, 0, 52, h);
        });

        // Weathered asphalt grain & aggregate specks
        for (let i = 0; i < 5200; i++) {
          const x = Math.random() * w;
          const y = Math.random() * h;
          const bright = Math.random() > 0.55;
          ctx.fillStyle = bright ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.09)';
          ctx.fillRect(x, y, 2, 2);
        }

        // Drain grates along left & right gutters
        for (let gy of [96, 336]) {
          for (let gx of [24, w - 42]) {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(gx, gy, 18, 34);
            ctx.fillStyle = '#475569';
            for (let s = 4; s < 30; s += 6) {
              ctx.fillRect(gx + 2, gy + s, 14, 3);
            }
          }
        }

        // Outer solid edge lines
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(12, 0, 8, h);
        ctx.fillRect(w - 20, 0, 8, h);

        // Center yellow double divider
        ctx.fillStyle = '#facc15';
        ctx.fillRect(w / 2 - 8, 0, 5, h);
        ctx.fillRect(w / 2 + 3, 0, 5, h);

        // Crisp dashed white lane dividers
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        for (let y = 12; y < h; y += 64) {
          ctx.fillRect(w * 0.25 - 3, y, 6, 36);
          ctx.fillRect(w * 0.75 - 3, y, 6, 36);
        }

        // Painted speed-breaker chevron stripes near top band
        ctx.save();
        ctx.beginPath();
        ctx.rect(22, 22, w - 44, 18);
        ctx.clip();
        for (let sx = -20; sx < w + 20; sx += 28) {
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.moveTo(sx, 22);
          ctx.lineTo(sx + 14, 22);
          ctx.lineTo(sx + 26, 40);
          ctx.lineTo(sx + 12, 40);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.moveTo(sx + 14, 22);
          ctx.lineTo(sx + 28, 22);
          ctx.lineTo(sx + 40, 40);
          ctx.lineTo(sx + 26, 40);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Glowing zebra crossing band near bottom
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(24, h - 66, w - 48, 56);
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        for (let x = 28; x < w - 36; x += 42) {
          ctx.fillRect(x, h - 60, 24, 44);
        }

        // Kolkata tram tracks
        if (cityId === 'kolkata') {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(w * 0.38, 0, 4, h);
          ctx.fillRect(w * 0.62, 0, 4, h);
        }
      });
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      this.cache[key] = tex;
      return tex;
    },

    getSidewalkTexture(cityId, baseHex) {
      const key = 'sw_v2_' + cityId;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(256, 256, (ctx, w, h) => {
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0,0,0,0.22)';
        ctx.lineWidth = 3;
        const step = 32;
        for (let x = 0; x <= w; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y <= h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        // Subtle paver highlights
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if ((r + c) % 2 === 0) {
              ctx.fillStyle = 'rgba(255,255,255,0.06)';
              ctx.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
            }
          }
        }
        // Curb hazard stripe
        for (let y = 0; y < h; y += 64) {
          ctx.fillStyle = '#111111';
          ctx.fillRect(0, y, 16, 32);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(0, y + 32, 16, 32);
        }
      });
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      this.cache[key] = tex;
      return tex;
    },

    getBuildingTexture(colorHex, trimHex, isGlass) {
      const key = `bld_v2_${colorHex}_${trimHex}_${isGlass ? 1 : 0}`;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(256, 512, (ctx, w, h) => {
        ctx.fillStyle = colorHex;
        ctx.fillRect(0, 0, w, h);

        // Trim bands
        ctx.fillStyle = trimHex;
        ctx.fillRect(0, 0, w, 20);
        ctx.fillRect(0, h - 146, w, 14);

        // Glowing Ground Floor Shopfront
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(14, h - 122, w - 28, 114);
        // Shopfront window glow gradient
        const shopGrad = ctx.createLinearGradient(0, h - 122, 0, h - 8);
        shopGrad.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
        shopGrad.addColorStop(1, 'rgba(251, 146, 60, 0.85)');
        ctx.fillStyle = shopGrad;
        ctx.fillRect(18, h - 118, w - 36, 106);

        // Half-open corrugated shutter top & mullions
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(14, h - 124, w - 28, 34);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.5;
        for (let y = h - 118; y < h - 90; y += 8) {
          ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(w - 14, y); ctx.stroke();
        }
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 4;
        ctx.strokeRect(16, h - 122, w - 32, 114);

        // Shopfront sign
        ctx.fillStyle = '#111111';
        ctx.fillRect(20, h - 152, w - 40, 26);
        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHAI • SNACKS • KIRANA', w / 2, h - 134);

        // Apartment / Office Windows (warm yellow lit vs dark off)
        const cols = 4;
        const rows = 7;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const wx = 20 + c * 56;
            const wy = 32 + r * 46;
            const rnd = Math.random();
            if (isGlass) {
              ctx.fillStyle = rnd > 0.35 ? '#7dd3fc' : '#0284c7';
            } else {
              ctx.fillStyle = rnd > 0.48 ? '#fef08a' : (rnd > 0.25 ? '#fde047' : '#1e293b');
            }
            ctx.fillRect(wx, wy, 36, 30);
            ctx.strokeStyle = '#111';
            ctx.lineWidth = 3;
            ctx.strokeRect(wx, wy, 36, 30);
          }
        }
      });
      this.cache[key] = tex;
      return tex;
    },

    getAwningTexture(stripeHex) {
      const key = 'awn_' + stripeHex;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(256, 64, (ctx, w, h) => {
        for (let x = 0; x < w; x += 32) {
          ctx.fillStyle = (x / 32) % 2 === 0 ? stripeHex : '#ffffff';
          ctx.fillRect(x, 0, 32, h);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(0, h - 10, w, 10);
      });
      this.cache[key] = tex;
      return tex;
    },

    getBlobShadowTexture() {
      if (this.cache.blob_shadow) return this.cache.blob_shadow;
      const tex = this.makeCanvas(128, 128, (ctx, w, h) => {
        const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2 - 4);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
        grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.28)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });
      this.cache.blob_shadow = tex;
      return tex;
    },

    getBillboardTexture(text, bgColor, textColor) {
      const key = `bb_${text}_${bgColor}`;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(512, 192, (ctx, w, h) => {
        ctx.fillStyle = bgColor || '#FFD600';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 14;
        ctx.strokeRect(6, 6, w - 12, h - 12);

        // Corner comic dots
        ctx.fillStyle = '#ff2a4b';
        ctx.fillRect(18, 18, 22, 22);
        ctx.fillRect(w - 40, 18, 22, 22);

        ctx.fillStyle = textColor || '#111111';
        ctx.font = '900 34px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Word wrap into up to 2 lines
        const words = text.split(' ');
        if (words.length > 3) {
          const mid = Math.ceil(words.length / 2);
          ctx.fillText(words.slice(0, mid).join(' '), w / 2, h * 0.38);
          ctx.fillText(words.slice(mid).join(' '), w / 2, h * 0.66);
        } else {
          ctx.fillText(text, w / 2, h / 2);
        }
      });
      this.cache[key] = tex;
      return tex;
    },

    getBrandBoxTexture(brand) {
      const key = 'box_' + brand.id;
      if (this.cache[key]) return this.cache[key];
      const tex = this.makeCanvas(256, 256, (ctx, w, h) => {
        ctx.fillStyle = brand.color;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 16;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#111111';
        ctx.fillRect(20, 82, w - 40, 92);
        ctx.fillStyle = brand.color;
        ctx.font = '900 34px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(brand.name.toUpperCase(), w / 2, h / 2);
      });
      this.cache[key] = tex;
      return tex;
    }
  };

  /* ==========================================================================
     4. AUDIO ENGINE (100% Web Audio API Procedural Synthesis)
     ========================================================================== */
  const AudioEngine = {
    ctx: null,
    muted: false,
    voiceDuck: false,
    engineOsc: null,
    engineGain: null,
    nitroGain: null,
    lastHornTime: 0,

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();

        // Continuous scooter engine purr
        this.engineOsc = this.ctx.createOscillator();
        this.engineOsc.type = 'sawtooth';
        this.engineOsc.frequency.value = 58;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 260;

        this.engineGain = this.ctx.createGain();
        this.engineGain.gain.value = 0;

        this.engineOsc.connect(filter);
        filter.connect(this.engineGain);
        this.engineGain.connect(this.ctx.destination);
        this.engineOsc.start();
      } catch (e) {
        this.ctx = null;
      }
    },

    setMuted(flag) {
      this.muted = flag;
      if (this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(flag ? 0 : 0.04, this.ctx.currentTime, 0.05);
      }
      if (flag && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
        this.voiceDuck = false;
      }
    },

    setVoiceDuck(active) {
      this.voiceDuck = !!active;
    },

    updateEngine(speedRatio, active, isNitro) {
      if (!this.ctx || !this.engineOsc || !this.engineGain) return;
      const now = this.ctx.currentTime;
      if (this.muted || !active) {
        this.engineGain.gain.setTargetAtTime(0, now, 0.08);
        return;
      }
      const targetFreq = 54 + speedRatio * 125 + (isNitro ? 55 : 0);
      const duckMult = this.voiceDuck ? 0.4 : 1.0; // Duck engine hum by 60% while speaking
      this.engineOsc.frequency.setTargetAtTime(targetFreq, now, 0.06);
      this.engineGain.gain.setTargetAtTime((0.035 + speedRatio * 0.04) * duckMult, now, 0.05);
    },

    playTone(freq, dur, type = 'sine', vol = 0.14, slideTo = null, delay = 0) {
      if (this.muted || !this.ctx) return;
      try {
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch (e) {}
    },

    playNoise(dur, vol = 0.18, filterFreq = 900) {
      if (this.muted || !this.ctx) return;
      try {
        const bufSize = Math.floor(this.ctx.sampleRate * dur);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = filterFreq;
        const gain = this.ctx.createGain();
        const now = this.ctx.currentTime;
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(now);
      } catch (e) {}
    },

    click() {
      this.init();
      this.playTone(620, 0.06, 'triangle', 0.12, 880);
    },

    horn() {
      this.init();
      const now = performance.now();
      if (now - this.lastHornTime < 140) return;
      this.lastHornTime = now;
      // Multi-tone classic Indian scooter/auto horn ("PEEP-PEEP-POOP!")
      this.playTone(435, 0.11, 'sawtooth', 0.11);
      this.playTone(548, 0.11, 'sawtooth', 0.09);
      this.playTone(435, 0.16, 'sawtooth', 0.11, 420, 0.13);
      this.playTone(548, 0.16, 'sawtooth', 0.09, 535, 0.13);
    },

    moo() {
      this.init();
      this.playTone(135, 0.45, 'sawtooth', 0.15, 92);
      this.playTone(195, 0.42, 'triangle', 0.08, 130, 0.04);
    },

    screech() {
      this.init();
      this.playNoise(0.28, 0.12, 2400);
      this.playTone(1150, 0.22, 'sine', 0.05, 780);
    },

    crash() {
      this.init();
      // Metallic crash bang + glass shatter
      this.playNoise(0.35, 0.26, 650);
      this.playTone(140, 0.28, 'square', 0.18, 42);
      // Glass shatter high chimes
      this.playTone(2800, 0.1, 'triangle', 0.08, 1800, 0.05);
      this.playTone(3400, 0.12, 'triangle', 0.07, 2100, 0.09);
    },

    kaChing() {
      this.init();
      this.playTone(1174, 0.1, 'sine', 0.15);
      this.playTone(1567, 0.28, 'sine', 0.18, null, 0.09);
      this.playTone(2349, 0.24, 'triangle', 0.1, null, 0.14);
    },

    challanSiren() {
      this.init();
      this.playTone(680, 0.2, 'sawtooth', 0.13, 980, 0);
      this.playTone(980, 0.2, 'sawtooth', 0.13, 680, 0.2);
      this.playTone(680, 0.2, 'sawtooth', 0.13, 980, 0.4);
    },

    nitroWhoosh() {
      this.init();
      this.playNoise(0.38, 0.16, 1400);
      this.playTone(220, 0.35, 'sawtooth', 0.1, 680);
    },

    nearMissWhoosh() {
      this.init();
      this.playNoise(0.18, 0.14, 1800);
      this.playTone(680, 0.14, 'sine', 0.08, 420);
      this.playTone(1046, 0.12, 'triangle', 0.07, 1320, 0.04);
    },

    bassDrop() {
      this.init();
      this.playTone(130, 0.55, 'sine', 0.28, 34);
      this.playTone(95, 0.5, 'triangle', 0.2, 28);
    },

    censorBleep(delay = 0) {
      this.init();
      this.playTone(1000, 0.34, 'sine', 0.16, null, delay);
    },

    sadMemeRiff() {
      this.init();
      // Dramatic 4-note minor viral meme synth drop
      const notes = [329.63, 293.66, 261.63, 246.94];
      notes.forEach((freq, idx) => {
        this.playTone(freq, 0.24, 'triangle', 0.13, freq * 0.96, idx * 0.17);
      });
    },

    dramaticSting() {
      this.init();
      this.playTone(440, 0.11, 'sawtooth', 0.12, null, 0);
      this.playTone(415, 0.11, 'sawtooth', 0.12, null, 0.12);
      this.playTone(392, 0.11, 'sawtooth', 0.12, null, 0.24);
      this.playTone(587, 0.28, 'sawtooth', 0.14, null, 0.36);
    },

    ringtone() {
      this.init();
      const notes = [880, 1046, 880, 1174, 1046, 880];
      notes.forEach((n, idx) => {
        this.playTone(n, 0.09, 'square', 0.08, null, idx * 0.1);
      });
    },

    ding() {
      this.init();
      this.playTone(1046, 0.12, 'sine', 0.12);
      this.playTone(1318, 0.18, 'sine', 0.12, null, 0.08);
    },

    heartbeat() {
      this.init();
      this.playTone(65, 0.12, 'sine', 0.22, 42, 0);
      this.playTone(62, 0.14, 'sine', 0.2, 40, 0.18);
    }
  };

  /* ==========================================================================
     5. VOICE ROASTS (Smart Voice Picker, Character Profiles & Audio Ducking)
     ========================================================================== */
  const VOICE_PROFILES = {
    aunty: { pitch: 1.12, rate: 1.08 },
    authority: { pitch: 0.85, rate: 0.98 },
    techbro: { pitch: 1.02, rate: 1.15 },
    ghost: { pitch: 0.72, rate: 0.85 },
    crush: { pitch: 1.10, rate: 1.02 },
    narrator: { pitch: 1.02, rate: 1.06 }
  };

  const VoiceRoasts = {
    lastSpokenAt: 0,
    rankedVoices: [],
    bestVoice: null,
    manualVoiceURI: null,
    duckTimeout: null,

    scoreVoice(v) {
      const name = v.name || '';
      const lang = v.lang || '';
      let score = 0;

      // Top-tier Indian / Hindi / Natural neural voices
      if (/Microsoft\s*(Neerja|Prabhat|Swara|Madhur)/i.test(name)) score += 140;
      if (/Google\s*(हिन्दी|Hindi|Indian)/i.test(name)) score += 135;
      if (/(Rishi|Lekha|Veena|Heera|Kalpana)/i.test(name)) score += 115;
      if (/Google\s*(UK|US)\s*English/i.test(name)) score += 100;
      if (/Samantha/i.test(name)) score += 95;
      if (/(Natural|Online|Neural)/i.test(name)) score += 85;
      if (/Google/i.test(name)) score += 50;

      // Language fallbacks: en-IN -> hi-IN -> en-GB / en-US
      if (/^en[-_]IN$/i.test(lang)) score += 60;
      else if (/^hi[-_]IN$/i.test(lang)) score += 50;
      else if (/^en[-_](GB|US|AU)$/i.test(lang)) score += 30;
      else if (/^en/i.test(lang)) score += 15;

      // Penalize harsh robotic local synths
      if (/(eSpeak|Festival|Desktop)/i.test(name)) score -= 25;
      return score;
    },

    init() {
      if (!('speechSynthesis' in window)) return;
      this.refreshVoices();
      window.speechSynthesis.onvoiceschanged = () => this.refreshVoices();
    },

    refreshVoices() {
      if (!('speechSynthesis' in window)) return;
      let list = [];
      try {
        list = window.speechSynthesis.getVoices() || [];
      } catch (e) {
        list = [];
      }
      if (!list.length) return;

      this.rankedVoices = list
        .map((v) => ({ voice: v, score: this.scoreVoice(v) }))
        .sort((a, b) => b.score - a.score)
        .map((item) => item.voice);

      this.bestVoice = this.rankedVoices[0] || null;
      this.populateVoiceDropdown();
    },

    populateVoiceDropdown() {
      const sel = dom['voice-select'];
      if (!sel) return;
      const currentVal = this.manualVoiceURI || (this.bestVoice ? this.bestVoice.voiceURI : '');
      sel.innerHTML = '';

      this.rankedVoices.slice(0, 24).forEach((v, idx) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        const star = idx === 0 ? ' ★ (Auto-Best)' : '';
        opt.textContent = `${v.name} (${v.lang})${star}`;
        sel.appendChild(opt);
      });

      if (currentVal && Array.from(sel.options).some((o) => o.value === currentVal)) {
        sel.value = currentVal;
      }
    },

    getActiveVoice() {
      if (this.manualVoiceURI) {
        const found = this.rankedVoices.find((v) => v.voiceURI === this.manualVoiceURI);
        if (found) return found;
      }
      return this.bestVoice;
    },

    clearDuck() {
      if (this.duckTimeout) {
        clearTimeout(this.duckTimeout);
        this.duckTimeout = null;
      }
      AudioEngine.setVoiceDuck(false);
    },

    speak(text, priority = false, profileKey = 'narrator') {
      if (AudioEngine.muted) return;
      if (!('speechSynthesis' in window)) return;
      const now = performance.now();
      if (!priority && now - this.lastSpokenAt < 3400) return;
      this.lastSpokenAt = now;

      if (!this.rankedVoices.length) this.refreshVoices();

      try {
        window.speechSynthesis.cancel();
        this.clearDuck();

        const hasBleep = text.includes('[BEEP]');
        const cleanSpoken = hasBleep ? text.replace('[BEEP]', '...') : text;
        if (hasBleep) {
          AudioEngine.censorBleep(0.28);
        }

        const u = new SpeechSynthesisUtterance(cleanSpoken);
        const chosen = this.getActiveVoice();
        if (chosen) u.voice = chosen;

        const profile = VOICE_PROFILES[profileKey] || VOICE_PROFILES.narrator;
        u.pitch = profile.pitch;
        u.rate = profile.rate;
        u.volume = 0.96;

        AudioEngine.setVoiceDuck(true);
        const safetyMs = Math.max(1800, Math.min(6500, cleanSpoken.length * 95));
        this.duckTimeout = setTimeout(() => this.clearDuck(), safetyMs);

        u.onend = () => this.clearDuck();
        u.onerror = () => this.clearDuck();

        window.speechSynthesis.speak(u);
      } catch (e) {
        this.clearDuck();
      }
    },

    speakCategory(category, priority = false) {
      const bank = category === 'crash' ? CRASH_ROASTS
        : category === 'challan' ? CHALLAN_ROASTS
        : category === 'cow' ? COW_ROASTS
        : category === 'boost' ? BOOST_ROASTS
        : VOICE_ROASTS;
      const line = bank[Math.floor(Math.random() * bank.length)];
      this.speak(line, priority, 'narrator');
      return line;
    },

    randomRoast() {
      const line = VOICE_ROASTS[Math.floor(Math.random() * VOICE_ROASTS.length)];
      this.speak(line, false, 'narrator');
    }
  };

  /* ==========================================================================
     6. GLOBAL GAME STATE & DOM REFS
     ========================================================================== */
  const STORAGE_KEY = 'delivery_kalesh_ultra_records_v1';

  const state = {
    phase: 'START', // START, PLAYING, PAUSED, ENDED
    playerName: 'Raju Rocket',
    brand: BRANDS[0],
    mode: MODES[0],
    city: CITIES[0],
    shortsMode: false,
    photoMode: false,
    records: { bestScore: 0, bestRaceTime: null },

    // Live run stats
    runTime: 0,
    score: 0,
    tips: 0,
    challans: 0,
    cowsHonked: 0,
    crashes: 0,
    deliveries: 0,
    lives: 3,
    challanFreePasses: 0,
    lastReview: 'Order delivered with maximum desi swag!',

    // Scooter physics
    px: 0,
    pz: 0,
    vx: 0,
    speed: 0, // world units / sec (max ~54 normal, ~78 nitro)
    steerAngle: 0,
    nitro: 100,
    isNitro: false,
    invulnTimer: 0,
    slowTimer: 0,
    spinTimer: 0,
    bounceVy: 0,
    py: 0,
    hitStopTimer: 0,
    shakeIntensity: 0,
    hornHoldTime: 0,
    lastHornWarTime: 0,

    // Race / Mode logic
    parcelPos: new THREE.Vector3(0, 1.4, -45),
    parcelHolder: null, // 'player' | botIndex | null (on ground)
    parcelDropCooldown: 0,
    dropZoneZ: -900,
    deathmatchTimer: 45,
    playerHoldTime: 0,

    // Incoming Call & Boss Event
    activeCall: null,
    activeOrder: null,
    callTimer: 0,
    nextCallDelay: 0.8,
    whatsappTimer: 7,
    bossEventTriggered: false,
    bossCooldown: 18,
    memeFreezeTimer: 0,
    adDoubleUsed: false,
    adReviveUsed: false
  };

  const keys = {
    up: false, down: false, left: false, right: false,
    nitro: false, horn: false
  };

  const dom = {};
  function cacheDom() {
    const ids = [
      'game-container', 'speed-lines', 'screen-flash', 'meme-overlay', 'meme-stamp', 'meme-sub',
      'shorts-overlay', 'comic-popups', 'toast-stack',
      'start-screen', 'best-record-badge', 'btn-ad-start', 'btn-mute-start', 'player-name-input',
      'brand-grid', 'mode-grid', 'city-grid',
      'preview-city-tag', 'preview-weather-badge', 'preview-city-name',
      'preview-city-desc', 'preview-brand-slogan', 'btn-start-game',
      'game-hud', 'hud-brand-badge', 'hud-rider-name', 'hud-city-name',
      'hud-mode-label', 'hud-objective-main', 'hud-progress-fill', 'hud-objective-sub',
      'hud-score', 'hud-tips', 'hud-challans', 'hud-lives-pill',
      'btn-shorts-toggle', 'btn-mute-hud', 'btn-pause',
      'signal-warning', 'sig-dot-red', 'sig-dot-yel', 'sig-dot-grn', 'signal-status', 'signal-timer',
      'whatsapp-banner', 'wa-sender', 'wa-text',
      'review-popup', 'review-stars', 'review-tip', 'review-author', 'review-text',
      'hud-speed', 'hud-speed-arc', 'hud-nitro-fill',
      'phone-call-card', 'phone-call-tag', 'caller-avatar', 'caller-name',
      'caller-landmark', 'caller-tip', 'caller-order', 'caller-note', 'phone-patience-fill',
      'btn-call-accept', 'btn-call-decline',
      'touch-controls', 'touch-steer-left', 'touch-steer-right',
      'touch-horn', 'touch-taunt', 'touch-nitro', 'touch-brake', 'touch-gas',
      'pause-screen', 'voice-select', 'btn-test-voice',
      'btn-resume', 'btn-photo-mode', 'btn-restart-pause', 'btn-menu-pause', 'photo-mode-hint',
      'end-screen', 'end-outcome-banner', 'end-brand-name', 'end-rider', 'end-city', 'end-mode',
      'end-time', 'end-score', 'end-highscore', 'end-tips', 'end-challans', 'end-cows',
      'end-crashes', 'end-stars', 'end-review-text',
      'btn-ad-double', 'btn-ad-revive', 'btn-play-again', 'btn-switch-city', 'btn-copy-score',
      'ad-modal', 'ad-countdown', 'ad-brand-headline', 'ad-brand-copy',
      'ad-progress-fill', 'btn-ad-claim', 'btn-ad-close'
    ];
    ids.forEach((id) => { dom[id] = document.getElementById(id); });
  }

  /* ==========================================================================
     7. THREE.JS WORLD, SCOOTER, TRAFFIC AI & PARTICLES
     ========================================================================== */
  let scene, camera, renderer, hemiLight, sunLight;
  let playerScooter = null;
  let playerShadow = null;
  let parcelMesh = null;
  let parcelShadow = null;
  let dropZoneGroup = null;
  let navBeacon = null;
  let skylineGroup = null;
  let weatherParticles = null;

  const CHUNK_LEN = 36;
  const CHUNK_COUNT = 15;
  const ROAD_HALF_WIDTH = 10.5;
  const roadChunks = [];
  const signalGantries = [];
  const hazards = [];
  const aiBots = [];
  const trafficVehicles = [];
  const animals = [];
  const particlePool = [];

  function initThree() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(state.city.skyHex);
    scene.fog = new THREE.FogExp2(state.city.fogHex, state.city.fogDensity);

    camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.4, 280);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    dom['game-container'].appendChild(renderer.domElement);

    hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x3b4252, 0.9);
    scene.add(hemiLight);

    sunLight = new THREE.DirectionalLight(0xffe6b3, 1.45);
    sunLight.position.set(28, 46, 22);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 160;
    const d = 48;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);
    scene.add(sunLight.target);

    // Build Player Scooter & Contact Shadow & Floating Nav Arrow
    playerScooter = buildScooterMesh(state.brand, false);
    scene.add(playerScooter.group);

    playerShadow = createContactShadow(1.6, 2.5);
    scene.add(playerShadow);

    navBeacon = buildNavBeacon();
    scene.add(navBeacon);

    // Distant Silhouetted City Skyline
    skylineGroup = buildCitySkyline();
    scene.add(skylineGroup);

    // Build Floating Golden Parcel & Contact Shadow
    parcelMesh = buildParcelMesh();
    scene.add(parcelMesh);

    parcelShadow = createContactShadow(2.2, 2.2);
    scene.add(parcelShadow);

    // Build Drop Zone Portal
    dropZoneGroup = buildDropZoneMesh();
    scene.add(dropZoneGroup);

    // Build Pooled Road Chunks
    for (let i = 0; i < CHUNK_COUNT; i++) {
      const chunk = createRoadChunk(i);
      roadChunks.push(chunk);
      scene.add(chunk.group);
    }

    // Build 2 Pooled Overhead Traffic Signals
    for (let i = 0; i < 2; i++) {
      const sig = createTrafficSignal();
      signalGantries.push(sig);
      scene.add(sig.group);
    }

    // Build 3 AI Rival Scooter Bots
    for (let i = 0; i < 3; i++) {
      const rivalBrand = BRANDS[(i + 1) % BRANDS.length];
      const mesh = buildScooterMesh(rivalBrand, true);
      scene.add(mesh.group);
      aiBots.push({
        id: i,
        name: ['Bablu Bullet', 'Chintu Chetak', 'Rocky Rikshaw'][i],
        brand: rivalBrand,
        mesh,
        x: [-5.5, 0, 5.5][i],
        z: -6 - i * 4,
        speed: 35,
        targetX: 0,
        laneTimer: 1 + i,
        holdTime: 0,
        tauntTimer: 4 + i * 2,
        bubbleEl: null,
        stunTimer: 0
      });
    }

    // Build Pooled Traffic Vehicles (14)
    const initLanes = [-7.5, -3.2, 3.2, 7.5];
    for (let i = 0; i < 14; i++) {
      const laneIdx = i % 4;
      const dir = laneIdx < 2 ? 1 : -1;
      const veh = {
        group: new THREE.Group(),
        shadow: createContactShadow(2.4, 4.2),
        kind: 'auto',
        x: initLanes[laneIdx],
        z: -55 - i * 22,
        speed: dir === -1 ? 16 : 14,
        dir, // -1 forward, +1 oncoming
        width: 2.0,
        length: 3.6,
        swerveTimer: Math.random() * 3,
        honkedCooldown: 0,
        nearMissCooldown: 0
      };
      veh.group.rotation.y = dir === 1 ? Math.PI : 0;
      veh.group.position.set(veh.x, 0, veh.z);
      veh.group.add(veh.shadow);
      trafficVehicles.push(veh);
      scene.add(veh.group);
    }

    // Build Pooled Street Animals (Cows / Camels - 4)
    for (let i = 0; i < 4; i++) {
      const an = {
        group: new THREE.Group(),
        shadow: createContactShadow(1.8, 2.5),
        x: 0,
        z: -90 - i * 75,
        movingSide: 0, // -1 or +1 once honked
        honked: false,
        kind: 'cow'
      };
      animals.push(an);
      scene.add(an.group);
    }

    // Build Pooled Hazards (Potholes, Puddles, Banana Peels - 12)
    for (let i = 0; i < 12; i++) {
      const hz = createHazard(i);
      hazards.push(hz);
      scene.add(hz.mesh);
    }

    // Build Pooled Particle System (90 meshes)
    const pGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    for (let i = 0; i < 90; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
      const m = new THREE.Mesh(pGeo, mat);
      m.visible = false;
      scene.add(m);
      particlePool.push({
        mesh: m,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        gravity: 0, spin: 0
      });
    }

    // Weather Particle Cloud (Rain / Desert Dust)
    initWeatherParticles();

    // Apply initial city theme
    applyCityTheme(state.city);

    window.addEventListener('resize', onResize);
  }

  function onResize() {
    if (!renderer || !camera) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  /* ---------- Contact Shadow, Nav Beacon & Distant Skyline ---------- */
  function createContactShadow(w, l) {
    const mat = new THREE.MeshBasicMaterial({
      map: ProceduralTextures.getBlobShadowTexture(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.025;
    return m;
  }

  function buildNavBeacon() {
    const g = new THREE.Group();
    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 1.4,
      roughness: 0.2
    });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.85), arrowMat);
    shaft.position.z = 0.25;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.68, 4), arrowMat);
    tip.rotation.x = -Math.PI / 2;
    tip.rotation.y = Math.PI / 4;
    tip.position.z = -0.48;
    g.add(shaft, tip);
    g.visible = false;
    return g;
  }

  function buildCitySkyline() {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.48 });
    for (let i = -14; i <= 14; i++) {
      if (Math.abs(i) <= 1) continue; // keep center sky open
      const h = 24 + ((Math.abs(i * 17) % 5) * 11);
      const w = 11 + (Math.abs(i * 7) % 6);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h, 8), mat);
      tower.position.set(i * 13, h / 2, 0);
      g.add(tower);
    }
    // Central distant skyline bridge/spire silhouette
    const spire = new THREE.Mesh(new THREE.ConeGeometry(3.5, 42, 6), mat);
    spire.position.set(-22, 21, -8);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(9, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    dome.position.set(26, 0, -6);
    g.add(spire, dome);
    return g;
  }

  /* ---------- Scooter Builder ---------- */
  function buildScooterMesh(brand, isBot) {
    const group = new THREE.Group();
    if (isBot) {
      group.add(createContactShadow(1.5, 2.3));
    }

    const bodyMat = new THREE.MeshStandardMaterial({ color: brand.hex, roughness: 0.35, metalness: 0.25 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 });

    // Lower deck & rear cowling
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.32, 1.9), bodyMat);
    deck.position.set(0, 0.45, 0);
    deck.castShadow = true;
    group.add(deck);

    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.52, 0.95), bodyMat);
    rearBody.position.set(0, 0.65, 0.52);
    rearBody.castShadow = true;
    group.add(rearBody);

    // Front apron & handlebar column
    const apron = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.95, 0.42), bodyMat);
    apron.position.set(0, 0.85, -0.78);
    apron.rotation.x = -0.15;
    apron.castShadow = true;
    group.add(apron);

    const handlebar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.18), darkMat);
    handlebar.position.set(0, 1.38, -0.72);
    group.add(handlebar);

    // Glowing Headlight + Volumetric-style Light Beam Cone
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0xfff59d, emissiveIntensity: 2.4
    });
    const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), headMat);
    headlight.position.set(0, 1.24, -0.92);
    group.add(headlight);

    let headBeam = null;
    if (!isBot) {
      const beamGeo = new THREE.ConeGeometry(1.35, 7.2, 12, 1, true);
      beamGeo.translate(0, -3.6, 0);
      beamGeo.rotateX(Math.PI / 2);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xfff3b0, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide
      });
      headBeam = new THREE.Mesh(beamGeo, beamMat);
      headBeam.position.set(0, 1.18, -0.95);
      headBeam.rotation.x = -0.12;
      group.add(headBeam);
    }

    // Emissive Brake Light + Glow Halo
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xff1744, emissive: 0xff1744, emissiveIntensity: 1.4
    });
    const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 0.1), tailMat);
    taillight.position.set(0, 0.72, 1.02);
    group.add(taillight);

    const tailGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff1744, transparent: true, opacity: 0.25, depthWrite: false
    });
    const tailGlow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), tailGlowMat);
    tailGlow.position.set(0, 0.72, 1.08);
    group.add(tailGlow);

    // Seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.88), darkMat);
    seat.position.set(0, 0.95, 0.25);
    group.add(seat);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    const frontWheel = new THREE.Mesh(wheelGeo, darkMat);
    frontWheel.position.set(0, 0.32, -0.82);
    frontWheel.castShadow = true;
    const rearWheel = new THREE.Mesh(wheelGeo, darkMat);
    rearWheel.position.set(0, 0.32, 0.72);
    rearWheel.castShadow = true;
    group.add(frontWheel, rearWheel);

    // Rider
    const riderGroup = new THREE.Group();
    const jacketMat = new THREE.MeshStandardMaterial({ color: brand.hex, roughness: 0.5 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.38), jacketMat);
    torso.position.set(0, 1.45, 0.08);
    torso.rotation.x = 0.15;
    torso.castShadow = true;
    riderGroup.add(torso);

    // Helmet
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 12), jacketMat);
    helmet.position.set(0, 1.98, 0.02);
    helmet.castShadow = true;
    riderGroup.add(helmet);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.2), chromeMat);
    visor.position.set(0, 1.96, -0.2);
    riderGroup.add(visor);

    // Wobbling Branded Delivery Backpack Box
    const boxTex = ProceduralTextures.getBrandBoxTexture(brand);
    const boxMat = new THREE.MeshStandardMaterial({ map: boxTex, roughness: 0.4 });
    const deliveryBox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.74, 0.68), boxMat);
    deliveryBox.position.set(0, 1.56, 0.55);
    deliveryBox.castShadow = true;
    riderGroup.add(deliveryBox);

    // Held Parcel Indicator above backpack
    const heldCrown = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshStandardMaterial({ color: 0xffd600, emissive: 0xffaa00, emissiveIntensity: 1.5 })
    );
    heldCrown.position.set(0, 2.38, 0.55);
    heldCrown.visible = false;
    riderGroup.add(heldCrown);

    group.add(riderGroup);

    return {
      group,
      riderGroup,
      handlebar,
      bodyMat,
      jacketMat,
      deliveryBox,
      tailMat,
      tailGlowMat,
      headBeam,
      frontWheel,
      rearWheel,
      heldCrown,
      isBot
    };
  }

  function updatePlayerBrandVisuals(brand) {
    if (!playerScooter) return;
    playerScooter.bodyMat.color.setHex(brand.hex);
    playerScooter.jacketMat.color.setHex(brand.hex);
    playerScooter.deliveryBox.material.map = ProceduralTextures.getBrandBoxTexture(brand);
    playerScooter.deliveryBox.material.needsUpdate = true;
  }

  function buildParcelMesh() {
    const g = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.1),
      new THREE.MeshStandardMaterial({
        color: 0xffd600,
        emissive: 0xff8800,
        emissiveIntensity: 1.3,
        roughness: 0.25
      })
    );
    box.castShadow = true;
    g.add(box);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.11, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.6;
    g.add(ring);

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.85, 11, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd600, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide
      })
    );
    pillar.position.y = 5.2;
    g.add(pillar);
    return g;
  }

  function buildDropZoneMesh() {
    const g = new THREE.Group();
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.6, 0.06, 24),
      new THREE.MeshBasicMaterial({
        color: 0x00e676, transparent: true, opacity: 0.65, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2
      })
    );
    pad.position.y = 0.035;
    g.add(pad);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.7, 0.18, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd600 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.16;
    g.add(outerRing);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(3.3, 4.0, 22, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x00e676, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide
      })
    );
    beam.position.y = 11;
    g.add(beam);

    const archMat = new THREE.MeshStandardMaterial({ color: 0xffd600, emissive: 0xff6b00, emissiveIntensity: 0.65 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 8, 0.8), archMat);
    postL.position.set(-10.5, 4, 0);
    const postR = postL.clone();
    postR.position.set(10.5, 4, 0);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(22, 1.8, 1.2), archMat);
    topBar.position.set(0, 8.2, 0);
    g.add(postL, postR, topBar);
    return g;
  }

  /* ---------- Road Chunk & City Theme Builder ---------- */
  function createRoadChunk(index) {
    const group = new THREE.Group();
    group.position.z = -index * CHUNK_LEN;

    const roadMat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.05 });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(22, CHUNK_LEN), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    group.add(road);

    const swMat = new THREE.MeshStandardMaterial({ roughness: 0.9 });
    const swLeft = new THREE.Mesh(new THREE.BoxGeometry(7, 0.4, CHUNK_LEN), swMat);
    swLeft.position.set(-14.5, 0.21, 0);
    swLeft.receiveShadow = true;
    const swRight = new THREE.Mesh(new THREE.BoxGeometry(7, 0.4, CHUNK_LEN), swMat);
    swRight.position.set(14.5, 0.21, 0);
    swRight.receiveShadow = true;
    group.add(swLeft, swRight);

    // Side buildings (2 per side per chunk) + Shop Awnings + Rooftop Tanks/ACs
    const buildings = [];
    const awningColors = ['#ff2a4b', '#ff6b00', '#0284c7', '#16a34a'];
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
    const acMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 });

    for (let side of [-1, 1]) {
      for (let b = 0; b < 2; b++) {
        const w = 8 + Math.random() * 4;
        const h = 11 + Math.random() * 14;
        const d = 14;
        const bz = (b === 0 ? -9 : 9);
        const bx = side * (18.2 + w * 0.25);
        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({ roughness: 0.7 })
        );
        bMesh.position.set(bx, h / 2, bz);
        bMesh.castShadow = true;
        bMesh.receiveShadow = true;
        group.add(bMesh);
        buildings.push(bMesh);

        // Colorful striped shopfront awning facing the road
        const awnCol = awningColors[(index + b + (side > 0 ? 1 : 0)) % awningColors.length];
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 0.14, 9.6),
          new THREE.MeshStandardMaterial({ map: ProceduralTextures.getAwningTexture(awnCol), roughness: 0.6 })
        );
        awning.position.set(side * (18.2 - w * 0.25 - 0.8), 3.4, bz);
        awning.rotation.z = side * 0.32;
        awning.castShadow = true;
        group.add(awning);

        // Rooftop Indian Sintex Water Tank + AC unit
        if (b === 0) {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.8, 10), tankMat);
          tank.position.set(bx - side * 1.2, h + 0.9, bz - 2.2);
          group.add(tank);
        } else {
          const ac = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 1.2), acMat);
          ac.position.set(bx - side * 1.4, h + 0.55, bz + 1.5);
          group.add(ac);
        }
      }
    }

    // Streetlights with emissive bulb
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe066, emissiveIntensity: 2.0 });
    for (let side of [-1, 1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 6.8, 6), poleMat);
      pole.position.set(side * 11.4, 3.4, 0);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.14), poleMat);
      arm.position.set(side * 10.4, 6.7, 0);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.35), bulbMat);
      bulb.position.set(side * 9.6, 6.58, 0);
      group.add(pole, arm, bulb);
    }

    // Neon Shop Sign on random side
    const neonMat = new THREE.MeshStandardMaterial({
      color: 0xff2a4b, emissive: 0xff2a4b, emissiveIntensity: 2.0
    });
    const neonSign = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 4.2), neonMat);
    neonSign.position.set((index % 2 === 0 ? -13.2 : 13.2), 4.6, -6);
    group.add(neonSign);

    // Overhead Billboard Arch (every 2 chunks)
    let billboardMesh = null;
    if (index % 2 === 1) {
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9, 0.45), poleMat);
      pL.position.set(-11.5, 4.5, 0);
      const pR = pL.clone();
      pR.position.set(11.5, 4.5, 0);
      billboardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(19, 4.2, 0.5),
        new THREE.MeshStandardMaterial({ roughness: 0.4 })
      );
      billboardMesh.position.set(0, 8.6, 0);
      group.add(pL, pR, billboardMesh);
    }

    // City Landmark Arch / Props container (rebuilt on city switch)
    const landmarkGroup = new THREE.Group();
    group.add(landmarkGroup);

    return {
      index,
      group,
      road,
      swLeft,
      swRight,
      buildings,
      neonSign,
      billboardMesh,
      landmarkGroup
    };
  }

  function applyCityTheme(city) {
    if (!scene) return;
    scene.background = new THREE.Color(city.skyHex);
    scene.fog = new THREE.FogExp2(city.fogHex, city.fogDensity);

    const roadTex = ProceduralTextures.getRoadTexture(city.id, city.roadColor);
    const swTex = ProceduralTextures.getSidewalkTexture(city.id, city.sidewalkColor);

    roadChunks.forEach((chunk, idx) => {
      chunk.road.material.map = roadTex;
      chunk.road.material.needsUpdate = true;
      chunk.swLeft.material.map = swTex;
      chunk.swLeft.material.needsUpdate = true;
      chunk.swRight.material.map = swTex;
      chunk.swRight.material.needsUpdate = true;

      const isTech = city.id === 'bengaluru' || city.id === 'hyderabad';
      chunk.buildings.forEach((b, bIdx) => {
        const col = city.buildingPalette[(idx + bIdx) % city.buildingPalette.length];
        b.material.map = ProceduralTextures.getBuildingTexture(col, city.trimColor, isTech && bIdx % 2 === 0);
        b.material.needsUpdate = true;
      });

      const neonColors = [0x00e5ff, 0xff2a4b, 0xffd600, 0x00e676];
      const nc = neonColors[idx % neonColors.length];
      chunk.neonSign.material.color.setHex(nc);
      chunk.neonSign.material.emissive.setHex(nc);

      if (chunk.billboardMesh) {
        const text = city.billboards[idx % city.billboards.length];
        const bgCols = ['#FFD600', '#00E5FF', '#FF6B00', '#FF2A4B'];
        const bg = bgCols[idx % bgCols.length];
        const tc = bg === '#FF2A4B' ? '#FFFFFF' : '#111111';
        chunk.billboardMesh.material.map = ProceduralTextures.getBillboardTexture(text, bg, tc);
        chunk.billboardMesh.material.needsUpdate = true;
      }

      // Rebuild city-specific landmark prop on every 3rd chunk
      while (chunk.landmarkGroup.children.length > 0) {
        chunk.landmarkGroup.remove(chunk.landmarkGroup.children[0]);
      }
      if (idx % 3 === 0) {
        addCityLandmarkProps(chunk.landmarkGroup, city.id);
      }
    });

    // Update weather particles
    if (weatherParticles) {
      weatherParticles.visible = city.weatherType !== 'none';
      const mat = weatherParticles.material;
      if (city.weatherType === 'rain') {
        mat.color.setHex(0xcbe8ff);
        mat.size = 0.35;
      } else if (city.weatherType === 'dust') {
        mat.color.setHex(0xfde68a);
        mat.size = 0.45;
      }
    }

    // Refresh Traffic & Animal Models
    trafficVehicles.forEach((v, i) => {
      const kind = city.trafficMix[i % city.trafficMix.length];
      rebuildVehicleMesh(v, kind);
    });
    animals.forEach((a) => {
      rebuildAnimalMesh(a, city.animal);
    });
  }

  function addCityLandmarkProps(group, cityId) {
    if (cityId === 'kolkata') {
      // Howrah-style steel truss arch + Red-Gold Pandal pillars
      const steel = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.3 });
      const arch = new THREE.Mesh(new THREE.TorusGeometry(13, 0.45, 6, 18, Math.PI), steel);
      arch.position.set(0, 1.5, 0);
      group.add(arch);
    } else if (cityId === 'delhi') {
      // Red sandstone India Gate style arch
      const sand = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 });
      const pL = new THREE.Mesh(new THREE.BoxGeometry(2.5, 11, 2.5), sand);
      pL.position.set(-12, 5.5, 0);
      const pR = pL.clone();
      pR.position.set(12, 5.5, 0);
      const top = new THREE.Mesh(new THREE.BoxGeometry(27, 2.5, 2.8), sand);
      top.position.set(0, 11.5, 0);
      group.add(pL, pR, top);
    } else if (cityId === 'mumbai') {
      // Bandra-Worli Sea Link cable pylon & cables
      const pylonMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 });
      const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.9, 18, 6), pylonMat);
      pylon.position.set(-13, 9, 0);
      group.add(pylon);
      const cableMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
      for (let k = -2; k <= 2; k++) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.08, 16, 0.08), cableMat);
        c.position.set(-13, 9, k * 3);
        c.rotation.x = k * 0.28;
        group.add(c);
      }
    } else if (cityId === 'bengaluru' || cityId === 'chennai') {
      // Lush Rain Trees / Tropical Palm Trees along sidewalks
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
      const leafMat = new THREE.MeshStandardMaterial({ color: cityId === 'chennai' ? 0x16a34a : 0x15803d });
      for (let side of [-1, 1]) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 6.2, 6), trunkMat);
        trunk.position.set(side * 12.2, 3.1, 8);
        const canopy = new THREE.Mesh(
          cityId === 'chennai' ? new THREE.ConeGeometry(2.6, 2.2, 7) : new THREE.DodecahedronGeometry(2.8, 0),
          leafMat
        );
        canopy.position.set(side * 12.2, 6.6, 8);
        group.add(trunk, canopy);
      }
      if (cityId === 'chennai') {
        // Colorful Gopuram-inspired temple arch
        const gopCols = [0xec4899, 0xfacc15, 0x06b6d4];
        for (let t = 0; t < 3; t++) {
          const tier = new THREE.Mesh(
            new THREE.BoxGeometry(24 - t * 3.5, 1.4, 2.2 - t * 0.3),
            new THREE.MeshStandardMaterial({ color: gopCols[t], roughness: 0.5 })
          );
          tier.position.set(0, 9.2 + t * 1.45, 0);
          group.add(tier);
        }
        for (let side of [-1, 1]) {
          const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(2.0, 9.0, 2.2),
            new THREE.MeshStandardMaterial({ color: 0xf97316 })
          );
          pillar.position.set(side * 11.8, 4.5, 0);
          group.add(pillar);
        }
      }
    } else if (cityId === 'hyderabad') {
      // White Charminar-inspired twin minarets
      const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
      for (let side of [-1, 1]) {
        const min = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 13, 10), white);
        min.position.set(side * 12.5, 6.5, 0);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 10), white);
        dome.position.set(side * 12.5, 13.4, 0);
        group.add(min, dome);
      }
    } else if (cityId === 'jaipur') {
      // Pink Sandstone Rajputana Chhatri domes
      const pink = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.7 });
      for (let side of [-1, 1]) {
        const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 8, 2.2), pink);
        base.position.set(side * 12.4, 4, 0);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 10), pink);
        dome.position.set(side * 12.4, 8.8, 0);
        group.add(base, dome);
      }
    } else if (cityId === 'pune') {
      // Festive saffron/purple street festoons
      const fest = new THREE.Mesh(
        new THREE.BoxGeometry(24, 0.5, 0.5),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.4 })
      );
      fest.position.set(0, 7.6, 0);
      group.add(fest);
    }
  }

  /* ---------- Overhead Traffic Signals ---------- */
  function createTrafficSignal() {
    const group = new THREE.Group();
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
    const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 7.5, 8), poleMat);
    pL.position.set(-11.2, 3.75, 0);
    const pR = pL.clone();
    pR.position.set(11.2, 3.75, 0);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(23, 0.45, 0.45), poleMat);
    bar.position.set(0, 7.2, 0);
    group.add(pL, pR, bar);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.3, 0.8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    housing.position.set(0, 6.9, 0);
    group.add(housing);

    const makeLamp = (x, col) => {
      const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.1 });
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), mat);
      m.position.set(x, 6.9, 0.38);
      group.add(m);
      return mat;
    };

    return {
      group,
      redMat: makeLamp(-1.0, 0xff2a4b),
      yelMat: makeLamp(0, 0xffd600),
      grnMat: makeLamp(1.0, 0x00e676),
      z: -160,
      phase: 'GREEN', // GREEN -> YELLOW -> RED
      timer: 5,
      triggeredChallan: false
    };
  }

  /* ---------- Traffic Vehicle & Animal Builders ---------- */
  function rebuildVehicleMesh(veh, kind) {
    while (veh.group.children.length > 0) veh.group.remove(veh.group.children[0]);
    veh.kind = kind;
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.7 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.2, metalness: 0.4 });

    if (kind === 'auto' || kind === 'auto_yellow') {
      veh.width = 1.65;
      veh.length = 2.8;
      const bodyCol = kind === 'auto_yellow' ? 0xfacc15 : 0x16a34a;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 2.5), new THREE.MeshStandardMaterial({ color: bodyCol }));
      body.position.y = 0.65;
      body.castShadow = true;
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.85, 2.0), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
      canopy.position.set(0, 1.48, 0.15);
      canopy.castShadow = true;
      veh.group.add(body, canopy);
    } else if (kind.startsWith('bus')) {
      veh.width = 2.7;
      veh.length = 7.4;
      const isDouble = kind === 'bus_double';
      const col = kind === 'bus_double' ? 0xdc2626
        : kind === 'bus_blue' ? 0x0284c7
        : kind === 'bus_pmpml' ? 0x9333ea
        : kind === 'bus_volvo' ? 0x0ea5e9
        : 0xea580c;
      const h = isDouble ? 3.9 : 2.6;
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, h, 7.2), new THREE.MeshStandardMaterial({ color: col }));
      body.position.y = h / 2 + 0.45;
      body.castShadow = true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.45, 6.8), glassMat);
      stripe.position.set(0, 2.1, 0);
      veh.group.add(body, stripe);
    } else if (kind === 'scooter') {
      veh.width = 0.95;
      veh.length = 2.0;
      const col = [0xec4899, 0x3b82f6, 0xf97316, 0x22c55e][Math.floor(Math.random() * 4)];
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.9, 1.8), new THREE.MeshStandardMaterial({ color: col }));
      body.position.y = 0.7;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), darkMat);
      head.position.set(0, 1.65, 0);
      veh.group.add(body, head);
    } else {
      // Taxis: ambassador (yellow), kaalipeeli (black+yellow roof), taxi_white
      veh.width = 2.1;
      veh.length = 4.2;
      const col = kind === 'ambassador' ? 0xfacc15
        : kind === 'kaalipeeli' ? 0x18181b
        : 0xf8fafc;
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.75, 4.1), new THREE.MeshStandardMaterial({ color: col }));
      chassis.position.y = 0.65;
      chassis.castShadow = true;
      const roofCol = kind === 'kaalipeeli' ? 0xfacc15 : col;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.65, 2.1), new THREE.MeshStandardMaterial({ color: roofCol }));
      cabin.position.set(0, 1.32, 0.1);
      cabin.castShadow = true;
      veh.group.add(chassis, cabin);
    }

    // Wheels
    const wGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.25, 10);
    wGeo.rotateZ(Math.PI / 2);
    const wz = veh.length * 0.32;
    const wx = veh.width * 0.45;
    for (let sx of [-wx, wx]) {
      for (let sz of [-wz, wz]) {
        const w = new THREE.Mesh(wGeo, darkMat);
        w.position.set(sx, 0.32, sz);
        veh.group.add(w);
      }
    }

    // Re-attach & scale crisp contact shadow
    if (veh.shadow) {
      veh.shadow.scale.set(veh.width * 0.52, veh.length * 0.3, 1);
      veh.group.add(veh.shadow);
    }
  }

  function rebuildAnimalMesh(animal, kind) {
    while (animal.group.children.length > 0) animal.group.remove(animal.group.children[0]);
    animal.kind = kind;
    const isCamel = kind === 'camel';
    const bodyCol = isCamel ? 0xd9a066 : 0xf8fafc;
    const spotCol = isCamel ? 0xb47b44 : 0x334155;
    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.8 });
    const spotMat = new THREE.MeshStandardMaterial({ color: spotCol, roughness: 0.8 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, isCamel ? 1.3 : 1.0, 2.1), bodyMat);
    body.position.y = isCamel ? 1.7 : 1.1;
    body.castShadow = true;
    animal.group.add(body);

    if (isCamel) {
      const hump = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 8), spotMat);
      hump.position.set(0, 2.5, 0);
      animal.group.add(hump);
    } else {
      const spot = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.55, 0.8), spotMat);
      spot.position.set(0, 1.25, 0.2);
      animal.group.add(spot);
    }

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.65, 0.8), bodyMat);
    head.position.set(0, isCamel ? 2.6 : 1.45, -1.25);
    animal.group.add(head);

    // Legs
    const legH = isCamel ? 1.3 : 0.75;
    const legGeo = new THREE.BoxGeometry(0.22, legH, 0.22);
    for (let lx of [-0.36, 0.36]) {
      for (let lz of [-0.75, 0.75]) {
        const leg = new THREE.Mesh(legGeo, bodyMat);
        leg.position.set(lx, legH / 2, lz);
        animal.group.add(leg);
      }
    }

    if (animal.shadow) {
      animal.group.add(animal.shadow);
    }
  }

  /* ---------- Hazards (Pothole, Puddle, Banana Peel) ---------- */
  function createHazard(idx) {
    const types = ['pothole', 'puddle', 'banana'];
    const type = types[idx % 3];
    let mesh;
    if (type === 'pothole') {
      mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 0.9, 0.08, 12),
        new THREE.MeshStandardMaterial({
          color: 0x18181b, roughness: 1.0, polygonOffset: true, polygonOffsetFactor: -1
        })
      );
      mesh.position.y = 0.045;
    } else if (type === 'puddle') {
      mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.5, 1.5, 0.04, 14),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8, roughness: 0.1, metalness: 0.7, transparent: true, opacity: 0.82,
          depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1
        })
      );
      mesh.position.y = 0.04;
    } else {
      mesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 0.5, 6),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.45 })
      );
      mesh.position.y = 0.25;
    }
    return {
      type,
      mesh,
      x: (Math.random() - 0.5) * 16,
      z: -40 - idx * 32,
      cooldown: 0
    };
  }

  /* ---------- Weather & Particle Pool ---------- */
  function initWeatherParticles() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = Math.random() * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.75 });
    weatherParticles = new THREE.Points(geo, mat);
    weatherParticles.visible = false;
    scene.add(weatherParticles);
  }

  function updateWeatherParticles(dt) {
    if (!weatherParticles || !weatherParticles.visible) return;
    weatherParticles.position.set(state.px, 0, state.pz - 18);
    const arr = weatherParticles.geometry.attributes.position.array;
    const isRain = state.city.weatherType === 'rain';
    for (let i = 0; i < arr.length; i += 3) {
      if (isRain) {
        arr[i + 1] -= dt * 28;
        arr[i] -= dt * 3;
      } else {
        arr[i + 1] -= dt * 2.5;
        arr[i] += Math.sin(state.runTime * 2 + i) * dt * 2.5;
      }
      if (arr[i + 1] < 0) {
        arr[i + 1] = 22;
        arr[i] = (Math.random() - 0.5) * 44;
      }
    }
    weatherParticles.geometry.attributes.position.needsUpdate = true;
  }

  function spawnParticle(x, y, z, color, vx, vy, vz, life = 0.55, scale = 1, gravity = 9) {
    for (let i = 0; i < particlePool.length; i++) {
      const p = particlePool[i];
      if (p.life <= 0) {
        p.life = life;
        p.maxLife = life;
        p.vx = vx;
        p.vy = vy;
        p.vz = vz;
        p.gravity = gravity;
        p.spin = (Math.random() - 0.5) * 10;
        p.mesh.material.color.setHex(color);
        p.mesh.material.opacity = 0.95;
        p.mesh.scale.setScalar(scale);
        p.mesh.position.set(x, y, z);
        p.mesh.visible = true;
        return;
      }
    }
  }

  function spawnConfettiBurst(x, y, z) {
    const colors = [0xffd600, 0x00e5ff, 0xff2a4b, 0x00e676, 0xff6b00];
    for (let i = 0; i < 36; i++) {
      spawnParticle(
        x, y + 1.5, z,
        colors[i % colors.length],
        (Math.random() - 0.5) * 14,
        4 + Math.random() * 10,
        (Math.random() - 0.5) * 14,
        1.25,
        1.2,
        14
      );
    }
  }

  function updateParticles(dt) {
    for (let i = 0; i < particlePool.length; i++) {
      const p = particlePool[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          p.mesh.visible = false;
          continue;
        }
        p.vy -= p.gravity * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.spin * dt;
        p.mesh.rotation.y += p.spin * dt;
        p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
      }
    }
  }

  /* ==========================================================================
     8. UI POPUPS, COMIC TEXT, TOASTS & PHONE CALL SYSTEM
     ========================================================================== */
  function showComicPopup(text, worldX, worldY, worldZ, bgColor = '#ff2a4b') {
    const el = document.createElement('div');
    el.className = 'comic-pop';
    el.textContent = text;
    el.style.background = bgColor;

    if (camera && worldX !== null) {
      const v = new THREE.Vector3(worldX, worldY, worldZ).project(camera);
      const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
      el.style.left = Math.max(80, Math.min(window.innerWidth - 80, sx)) + 'px';
      el.style.top = Math.max(90, Math.min(window.innerHeight - 90, sy)) + 'px';
    } else {
      el.style.left = '50%';
      el.style.top = '38%';
    }
    dom['comic-popups'].appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    dom['toast-stack'].appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function triggerMemeMoment(stampText, subText) {
    state.memeFreezeTimer = 0.56;
    state.hitStopTimer = 0.14;
    document.body.classList.add('meme-freeze');
    dom['meme-stamp'].textContent = stampText;
    dom['meme-sub'].textContent = subText;
    dom['meme-overlay'].classList.remove('hidden');
    AudioEngine.bassDrop();
    AudioEngine.sadMemeRiff();
  }

  function triggerCustomerCall(isBoss = false) {
    if (state.activeCall || state.phase !== 'PLAYING') return;
    let cust;
    if (isBoss) {
      cust = {
        name: 'MUMMY JI (14 Missed Calls)',
        avatar: '🩴',
        order: '1x Free Dhaniya + Ghar Aaja',
        note: 'Sunn! Chautha phone hai... free dhaniya leke ghar aaja!',
        spoken: 'Sunn! Chautha phone hai... free dhaniya leke ghar aaja, warna flying chappal aayegi!',
        voiceProfile: 'aunty',
        tip: 300,
        tipDisplay: '₹300 + No Chappal',
        review: 'Dhaniya time pe aaya, aaj bach gaya!',
        isBoss: true
      };
    } else {
      cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    }

    const landmark = state.city.landmarks[Math.floor(Math.random() * state.city.landmarks.length)];
    state.activeCall = cust;
    state.callTimer = 5.0;

    dom['phone-call-card'].classList.toggle('boss-call', !!cust.isBoss);
    dom['phone-call-tag'].textContent = cust.isBoss ? '🚨 URGENT BOSS CALL' : '📞 INCOMING ORDER';
    dom['caller-avatar'].textContent = cust.avatar;
    dom['caller-name'].textContent = cust.name;
    dom['caller-landmark'].textContent = '📍 ' + landmark;
    dom['caller-tip'].textContent = cust.tipDisplay;
    dom['caller-order'].textContent = cust.order;
    dom['caller-note'].textContent = '"' + cust.note + '"';
    dom['phone-patience-fill'].style.width = '100%';
    dom['phone-call-card'].classList.remove('hidden');

    AudioEngine.ringtone();
    if (cust.isBoss) AudioEngine.dramaticSting();
    VoiceRoasts.speak(cust.spoken, true, cust.voiceProfile || 'narrator');
  }

  function resolveCustomerCall(accepted, timedOut = false) {
    if (!state.activeCall) return;
    const call = state.activeCall;
    state.activeCall = null;
    dom['phone-call-card'].classList.add('hidden');

    if (accepted) {
      AudioEngine.ding();
      if (call.isBoss) {
        state.score += 300;
        showToast('🩴 Mummy Ji Khush! +300 Kalesh Score');
        showComicPopup('GOOD BOY!', state.px, 2.5, state.pz, '#00d66c');
      } else {
        state.activeOrder = call;
        if (call.perk === 'heartbeat') AudioEngine.heartbeat();
        if (call.perk === 'challan_pass') {
          state.challanFreePasses += 1;
          showToast('👮 Inspector Pass: Next Red Light Challan Maaf!');
        }
        if (state.mode.id === 'endless') {
          state.dropZoneZ = state.pz - 380;
          dropZoneGroup.position.set(0, 0, state.dropZoneZ);
        }
      }
    } else {
      if (call.isBoss) {
        state.score = Math.max(0, state.score - 150);
        showComicPopup('EMOTIONAL DAMAGE!', state.px, 2.5, state.pz, '#ff2a4b');
        showToast('🩴 Mummy Ji Ignored! -150 Kalesh');
        VoiceRoasts.speak('Aaj tu ghar mat aana! Chappal ready rakhi hai maine!', true, 'aunty');
      } else if (!timedOut) {
        state.score = Math.max(0, state.score - 100);
        showToast('⭐ Customer ne 1-star de diya bina order liye! -100 Kalesh');
        VoiceRoasts.speak('Order cancel kiya? One star rating pakka boss!', true, 'narrator');
        state.nextCallDelay = 2.0;
      }
    }
  }

  function showWhatsAppCheckIn() {
    if (state.phase !== 'PLAYING') return;
    const sender = state.activeOrder ? state.activeOrder.name : 'Customer';
    const msg = WHATSAPP_CHECKINS[Math.floor(Math.random() * WHATSAPP_CHECKINS.length)];
    dom['wa-sender'].textContent = sender;
    dom['wa-text'].textContent = msg;
    dom['whatsapp-banner'].classList.remove('hidden');
    AudioEngine.ding();
    setTimeout(() => dom['whatsapp-banner'].classList.add('hidden'), 3600);
  }

  function completeDeliveryOrder() {
    const cust = state.activeOrder || CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    state.deliveries += 1;
    state.tips += cust.tip;
    state.score += 500 + cust.tip;
    state.lastReview = cust.review;
    AudioEngine.kaChing();
    spawnConfettiBurst(state.px, 1.5, state.pz - 2);
    showComicPopup('DELIVERED! +₹' + cust.tip, state.px, 2.6, state.pz, '#00d66c');

    dom['review-stars'].textContent = cust.tip >= 250 ? '⭐⭐⭐⭐⭐' : '⭐⭐⭐⭐☆';
    dom['review-tip'].textContent = '+₹' + cust.tip + ' TIP!';
    dom['review-author'].textContent = cust.name;
    dom['review-text'].textContent = '"' + cust.review + '"';
    dom['review-popup'].classList.remove('hidden');
    setTimeout(() => dom['review-popup'].classList.add('hidden'), 3800);

    state.activeOrder = null;
    if (state.mode.id === 'endless') {
      state.dropZoneZ = state.pz - 420;
      state.nextCallDelay = 1.2;
    }
  }

  /* ==========================================================================
     9. GAME FLOW, PHYSICS, AI & MODES
     ========================================================================== */
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) state.records = JSON.parse(raw);
    } catch (e) {}
    updateRecordBadge();
  }

  function saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
    } catch (e) {}
    updateRecordBadge();
  }

  function updateRecordBadge() {
    const timeStr = state.records.bestRaceTime
      ? ` • ⚡ ${state.records.bestRaceTime.toFixed(1)}s`
      : '';
    dom['best-record-badge'].textContent = `🏆 BEST: ${state.records.bestScore.toLocaleString()} PTS${timeStr}`;
  }

  function resetWorldForRun() {
    state.runTime = 0;
    state.score = 0;
    state.tips = 0;
    state.challans = 0;
    state.cowsHonked = 0;
    state.crashes = 0;
    state.deliveries = 0;
    state.lives = 3;
    state.challanFreePasses = 0;
    state.lastReview = 'Order delivered with maximum desi swag!';

    state.px = 0;
    state.pz = 0;
    state.vx = 0;
    state.speed = 0;
    state.steerAngle = 0;
    state.nitro = 100;
    state.isNitro = false;
    state.invulnTimer = 0;
    state.slowTimer = 0;
    state.spinTimer = 0;
    state.py = 0;
    state.bounceVy = 0;
    state.hitStopTimer = 0;
    state.shakeIntensity = 0;
    state.hornHoldTime = 0;

    state.parcelPos.set(0, 1.3, -45);
    state.parcelHolder = null;
    state.parcelDropCooldown = 0;
    state.dropZoneZ = state.mode.id === 'race' ? -920 : -400;
    state.deathmatchTimer = 45;
    state.playerHoldTime = 0;

    state.activeCall = null;
    state.activeOrder = null;
    state.nextCallDelay = 0.7;
    state.whatsappTimer = 7.5;
    state.bossEventTriggered = false;
    state.bossCooldown = 19;
    state.memeFreezeTimer = 0;
    state.adDoubleUsed = false;
    state.adReviveUsed = false;

    document.body.classList.remove('meme-freeze');
    dom['meme-overlay'].classList.add('hidden');
    dom['phone-call-card'].classList.add('hidden');
    dom['whatsapp-banner'].classList.add('hidden');
    dom['review-popup'].classList.add('hidden');
    dom['signal-warning'].classList.add('hidden');

    // Reset Road Chunks
    roadChunks.forEach((c, i) => {
      c.group.position.z = -i * CHUNK_LEN;
    });

    // Reset Overhead Signals
    signalGantries.forEach((sig, i) => {
      sig.z = -180 - i * 240;
      sig.group.position.z = sig.z;
      sig.phase = i === 0 ? 'RED' : 'GREEN';
      sig.timer = i === 0 ? state.city.signalRedSec : 5.5;
      sig.triggeredChallan = false;
    });

    // Reset AI Bots
    aiBots.forEach((b, i) => {
      b.x = [-5.5, 0, 5.5][i];
      b.z = -6 - i * 4;
      b.speed = 32 + i * 2;
      b.holdTime = 0;
      b.stunTimer = 0;
      b.mesh.heldCrown.visible = false;
      b.mesh.group.position.set(b.x, 0, b.z);
    });

    // Reset Traffic (guaranteed non-overlapping per lane)
    const lanes = [-7.5, -3.2, 3.2, 7.5];
    trafficVehicles.forEach((v, i) => {
      const laneIdx = i % 4;
      v.x = lanes[laneIdx];
      v.dir = laneIdx < 2 ? 1 : -1;
      v.speed = v.dir === -1 ? (14 + (i % 5) * 2.5) : (13 + (i % 4) * 2);
      v.z = findSafeVehicleZ(-55 - i * 24, v.x, v);
      v.nearMissCooldown = 0;
      v.group.rotation.y = v.dir === 1 ? Math.PI : 0;
      v.group.position.set(v.x, 0, v.z);
    });

    // Reset Animals
    animals.forEach((a, i) => {
      a.x = (i % 2 === 0 ? -3.5 : 3.5);
      a.z = -105 - i * 85;
      a.honked = false;
      a.movingSide = 0;
      a.group.position.set(a.x, 0, a.z);
      a.group.rotation.y = a.x > 0 ? Math.PI / 2 : -Math.PI / 2;
    });

    // Reset Hazards
    hazards.forEach((h, i) => {
      h.x = (Math.random() - 0.5) * 16;
      h.z = -48 - i * 34;
      h.cooldown = 0;
      h.mesh.position.set(h.x, h.type === 'banana' ? 0.25 : 0.04, h.z);
    });

    playerScooter.heldCrown.visible = false;
    playerScooter.group.position.set(0, 0, 0);
    playerScooter.group.rotation.set(0, 0, 0);
    if (playerScooter.riderGroup) playerScooter.riderGroup.rotation.z = 0;
    if (playerShadow) {
      playerShadow.position.set(0, 0.025, 0);
      playerShadow.scale.set(1, 1, 1);
      playerShadow.material.opacity = 1;
    }
    if (navBeacon) navBeacon.visible = false;
    if (skylineGroup) skylineGroup.position.set(0, 0, -195);

    dropZoneGroup.visible = state.mode.id !== 'deathmatch';
    dropZoneGroup.position.set(0, 0, state.dropZoneZ);
    parcelMesh.visible = state.mode.id !== 'endless';
    parcelMesh.position.copy(state.parcelPos);
    if (parcelShadow) {
      parcelShadow.visible = parcelMesh.visible;
      parcelShadow.position.set(state.parcelPos.x, 0.025, state.parcelPos.z);
    }

    updateModeHUDChrome();
  }

  function startGame() {
    AudioEngine.init();
    AudioEngine.click();
    state.playerName = (dom['player-name-input'].value || 'Raju Rocket').trim() || 'Raju Rocket';
    resetWorldForRun();

    state.phase = 'PLAYING';
    dom['start-screen'].classList.add('hidden');
    dom['end-screen'].classList.add('hidden');
    dom['pause-screen'].classList.add('hidden');
    dom['game-hud'].classList.remove('hidden');

    VoiceRoasts.speak(state.city.roast, true);
  }

  function endGame(won, reasonText) {
    state.phase = 'ENDED';
    AudioEngine.updateEngine(0, false, false);
    dom['game-hud'].classList.add('hidden');
    dom['speed-lines'].classList.add('hidden');
    dom['phone-call-card'].classList.add('hidden');
    dom['end-screen'].classList.remove('hidden');

    // Clear AI floating bubbles
    aiBots.forEach((b) => {
      if (b.bubbleEl) { b.bubbleEl.remove(); b.bubbleEl = null; }
    });

    const isNewRecord = state.score > state.records.bestScore;
    if (isNewRecord) state.records.bestScore = Math.floor(state.score);
    if (won && state.mode.id === 'race') {
      if (!state.records.bestRaceTime || state.runTime < state.records.bestRaceTime) {
        state.records.bestRaceTime = state.runTime;
      }
    }
    saveRecords();

    dom['end-outcome-banner'].textContent = reasonText || (won ? 'DELIVERY COMPLETE!' : 'KALESH OVER!');
    dom['end-outcome-banner'].style.background = won ? 'var(--green)' : 'var(--red)';
    dom['end-outcome-banner'].style.color = won ? '#111' : '#fff';

    dom['end-brand-name'].textContent = state.brand.name;
    dom['end-rider'].textContent = state.playerName;
    dom['end-city'].textContent = `${state.city.name} (${state.city.subtitle})`;
    dom['end-mode'].textContent = state.mode.name;

    const mins = Math.floor(state.runTime / 60).toString().padStart(2, '0');
    const secs = (state.runTime % 60).toFixed(1).padStart(4, '0');
    dom['end-time'].textContent = `${mins}:${secs}`;
    dom['end-score'].textContent = Math.floor(state.score).toLocaleString();
    dom['end-highscore'].textContent = isNewRecord ? '🏆 NEW RECORD!' : `${state.records.bestScore.toLocaleString()} PTS`;

    dom['end-tips'].textContent = `+₹${state.tips}`;
    dom['end-challans'].textContent = `-₹${state.challans}`;
    dom['end-cows'].textContent = `${state.cowsHonked} 🐄`;
    dom['end-crashes'].textContent = `${state.crashes} 💥`;

    const rating = Math.max(1.2, Math.min(5.0, 4.9 - state.crashes * 0.35 - (state.challans / 500) * 0.3 + (won ? 0.3 : -0.4)));
    const fullStars = Math.round(rating);
    dom['end-stars'].textContent = '⭐'.repeat(fullStars) + '☆'.repeat(5 - fullStars) + ` (${rating.toFixed(1)})`;
    dom['end-review-text'].textContent = `"${state.lastReview}"`;

    dom['btn-ad-double'].disabled = state.adDoubleUsed;
    dom['btn-ad-revive'].classList.toggle('hidden', won || state.adReviveUsed || state.mode.id !== 'endless');

    if (won) AudioEngine.kaChing();
    else AudioEngine.bassDrop();
  }

  function updateModeHUDChrome() {
    dom['hud-brand-badge'].textContent = state.brand.name;
    dom['hud-brand-badge'].style.background = state.brand.color;
    dom['hud-brand-badge'].style.color = state.brand.accent === '#FFFFFF' ? '#fff' : '#111';
    dom['hud-rider-name'].textContent = state.playerName;
    dom['hud-city-name'].textContent = state.city.name;
    dom['hud-mode-label'].textContent = state.mode.name.toUpperCase();
    dom['hud-lives-pill'].classList.toggle('hidden', state.mode.id !== 'endless');
  }

  function handleCrash(sourceName, heavy = true, memeStamp = 'BONK!') {
    if (state.invulnTimer > 0) return;
    state.crashes += 1;
    state.invulnTimer = 1.8;
    state.shakeIntensity = heavy ? 1.4 : 0.7;
    state.speed *= 0.35;
    state.score = Math.max(0, state.score - (heavy ? 150 : 60));

    AudioEngine.crash();
    const spokenCrash = VoiceRoasts.speakCategory('crash', false);
    const popupStamp = (spokenCrash && spokenCrash.includes('[BEEP]'))
      ? 'AREY *BEEP*!! 🤬'
      : memeStamp;
    showComicPopup(popupStamp, state.px, 2.2, state.pz, '#ff2a4b');

    for (let i = 0; i < 16; i++) {
      spawnParticle(
        state.px, 1.0, state.pz,
        0xffd600,
        (Math.random() - 0.5) * 10, 3 + Math.random() * 6, (Math.random() - 0.5) * 10,
        0.65, 0.9, 12
      );
    }

    if (heavy) {
      const viralStamp = CRASH_MEME_STAMPS[Math.floor(Math.random() * CRASH_MEME_STAMPS.length)];
      triggerMemeMoment(viralStamp, `${sourceName} se takkar!`);
    }

    // Drop parcel in Race / Deathmatch if holding it
    if (state.parcelHolder === 'player') {
      state.parcelHolder = null;
      state.parcelDropCooldown = 1.0;
      let dropZ = state.pz - 14;
      if (state.mode.id === 'race') {
        dropZ = Math.max(state.dropZoneZ + 18, dropZ);
      }
      state.parcelPos.set(
        Math.max(-8, Math.min(8, state.px + (Math.random() - 0.5) * 4)),
        1.3,
        dropZ
      );
      playerScooter.heldCrown.visible = false;
      parcelMesh.visible = true;
      showToast('📦 Parcel gir gaya! Wapas pakdo!');
    }

    if (state.mode.id === 'endless' && heavy) {
      state.lives -= 1;
      if (state.lives <= 0) {
        endGame(false, '3 LIVES SWAHA!');
      }
    }
  }

  /* ---------- Frame Update ---------- */
  let lastTime = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    let rawDt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (state.phase === 'START') {
      updateStartPreview(rawDt, now * 0.001);
      renderer.render(scene, camera);
      return;
    }

    if (state.phase !== 'PLAYING') {
      renderer.render(scene, camera);
      return;
    }

    // Meme freeze & Hit-stop (80ms-140ms slow-mo)
    if (state.memeFreezeTimer > 0) {
      state.memeFreezeTimer -= rawDt;
      if (state.memeFreezeTimer <= 0) {
        document.body.classList.remove('meme-freeze');
        dom['meme-overlay'].classList.add('hidden');
      }
    }
    let dt = rawDt;
    if (state.hitStopTimer > 0) {
      state.hitStopTimer -= rawDt;
      dt *= 0.14;
    }

    state.runTime += dt;
    updatePlayerPhysics(dt);
    updateRoadRecycling();
    updateTrafficSignals(dt);
    updateTrafficAndAnimals(dt);
    updateHazards(dt);
    updateAIBots(dt);
    updateGameModes(dt);
    updateCallsAndEvents(dt);
    updateWeatherParticles(dt);
    updateParticles(dt);
    updateCamera(rawDt);
    updateHUD();

    renderer.render(scene, camera);
  }

  function updateStartPreview(dt, t) {
    // Cinematic orbiting camera around live city street & parked scooter
    playerScooter.group.position.set(0, 0, 0);
    playerScooter.group.rotation.set(0, 0, 0);
    playerScooter.deliveryBox.rotation.z = Math.sin(t * 3.5) * 0.04;
    if (playerShadow) playerShadow.position.set(0, 0.025, 0);
    if (navBeacon) navBeacon.visible = false;
    if (skylineGroup) skylineGroup.position.set(0, 0, -195);

    const radius = 6.2;
    const angle = t * 0.38;
    camera.fov = 56;
    camera.updateProjectionMatrix();
    camera.position.set(Math.sin(angle) * radius, 2.5 + Math.sin(t * 0.7) * 0.35, Math.cos(angle) * radius);
    camera.lookAt(0, 1.35, 0);

    // Animate ambient traffic in background
    trafficVehicles.forEach((v) => {
      v.z += v.dir * v.speed * dt;
      if (v.z > 40) v.z = findSafeVehicleZ(-180, v.x, v);
      if (v.z < -220) v.z = findSafeVehicleZ(30, v.x, v);
      v.group.position.set(v.x, 0, v.z);
    });
    updateWeatherParticles(dt);
  }

  function updatePlayerPhysics(dt) {
    if (state.invulnTimer > 0) state.invulnTimer -= dt;
    if (state.slowTimer > 0) state.slowTimer -= dt;
    if (state.parcelDropCooldown > 0) state.parcelDropCooldown -= dt;

    // Horn War Mechanic
    if (keys.horn) {
      state.hornHoldTime += dt;
      AudioEngine.horn();
      if (state.hornHoldTime > 0.55 && state.runTime - state.lastHornWarTime > 2.5) {
        state.lastHornWarTime = state.runTime;
        showComicPopup('HORN WAR!! 📢', state.px, 2.5, state.pz, '#ffd600');
        state.score += 75;
        trafficVehicles.forEach((v) => {
          if (Math.abs(v.z - state.pz) < 28) {
            setTimeout(() => AudioEngine.horn(), 120 + Math.random() * 250);
          }
        });
      }
    } else {
      state.hornHoldTime = 0;
    }

    // Nitro
    const wantsNitro = keys.nitro && state.nitro > 4 && state.slowTimer <= 0;
    if (wantsNitro && !state.isNitro) {
      AudioEngine.nitroWhoosh();
      showComicPopup('NITRO!! 🔥', state.px, 2.0, state.pz, '#00e5ff');
      VoiceRoasts.speak('Nitro on! Ab dekho asli tufaan!', false, 'narrator');
    }
    state.isNitro = wantsNitro;
    if (state.isNitro) {
      state.nitro = Math.max(0, state.nitro - 34 * dt);
    } else {
      state.nitro = Math.min(100, state.nitro + 14 * dt);
    }

    const maxSpeed = state.slowTimer > 0 ? 22 : (state.isNitro ? 74 : 50);
    const accel = state.isNitro ? 60 : 36;

    if (keys.up) {
      state.speed = Math.min(maxSpeed, state.speed + accel * dt);
    } else if (keys.down) {
      state.speed = Math.max(0, state.speed - 56 * dt);
      if (state.speed > 18 && Math.random() < 0.35) {
        AudioEngine.screech();
        // Tire smoke puff + orange spark particles
        spawnParticle(state.px, 0.2, state.pz + 0.85, 0xe2e8f0, (Math.random() - 0.5) * 2.5, 1.5, 3, 0.4, 1.1, 1);
        spawnParticle(state.px, 0.18, state.pz + 0.9, 0xffaa00, (Math.random() - 0.5) * 4, 2.5, 2, 0.32, 0.6, 9);
      }
    } else {
      if (state.speed > maxSpeed) state.speed -= 28 * dt;
      else state.speed = Math.max(10, state.speed - 12 * dt);
    }

    // Snappy Steering with Counter-Steer Boost
    const steerInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const isCounterSteer = steerInput !== 0 && Math.sign(steerInput) !== Math.sign(state.vx) && Math.abs(state.vx) > 2;
    const steerFactor = Math.min(1, state.speed / 12);
    const steerAccel = isCounterSteer ? 16 : 9.5;
    state.vx += (steerInput * 20 * steerFactor - state.vx) * steerAccel * dt;
    state.px += state.vx * dt;

    if (isCounterSteer && state.speed > 34 && Math.random() < 0.22) {
      spawnParticle(state.px, 0.16, state.pz + 0.8, 0xd4d4d8, -state.vx * 0.2, 0.9, 2.5, 0.35, 0.9, 1);
    }

    // Curb collision bounds
    if (state.px < -ROAD_HALF_WIDTH) {
      state.px = -ROAD_HALF_WIDTH;
      state.vx = Math.abs(state.vx) * 0.4;
      state.shakeIntensity = Math.max(state.shakeIntensity, 0.2);
    } else if (state.px > ROAD_HALF_WIDTH) {
      state.px = ROAD_HALF_WIDTH;
      state.vx = -Math.abs(state.vx) * 0.4;
      state.shakeIntensity = Math.max(state.shakeIntensity, 0.2);
    }

    // Forward travel (-Z)
    state.pz -= state.speed * dt;
    state.score += state.speed * dt * 0.45;

    // Vertical bounce / Banana 360 spin
    if (state.py > 0 || state.bounceVy !== 0) {
      state.py += state.bounceVy * dt;
      state.bounceVy -= 28 * dt;
      if (state.py <= 0) {
        state.py = 0;
        state.bounceVy = 0;
      }
    }

    if (state.spinTimer > 0) {
      state.spinTimer -= dt;
      playerScooter.group.rotation.y += dt * 14;
    } else {
      playerScooter.group.rotation.y = THREE.MathUtils.lerp(
        playerScooter.group.rotation.y, -steerInput * 0.16, dt * 11
      );
    }

    // Scooter tilt, independent rider lean, handlebar turn, wobbling box, spinning wheels, brake glow
    playerScooter.group.position.set(state.px, state.py, state.pz);
    playerScooter.group.rotation.z = THREE.MathUtils.lerp(
      playerScooter.group.rotation.z, -steerInput * 0.24, dt * 11
    );
    if (playerScooter.riderGroup) {
      playerScooter.riderGroup.rotation.z = THREE.MathUtils.lerp(
        playerScooter.riderGroup.rotation.z, -steerInput * 0.14, dt * 9
      );
    }
    if (playerScooter.handlebar) {
      playerScooter.handlebar.rotation.y = THREE.MathUtils.lerp(
        playerScooter.handlebar.rotation.y, -steerInput * 0.28, dt * 12
      );
    }
    playerScooter.deliveryBox.rotation.z = Math.sin(state.runTime * 9) * 0.06 + steerInput * 0.14;
    playerScooter.frontWheel.rotation.x -= state.speed * dt * 1.25;
    playerScooter.rearWheel.rotation.x -= state.speed * dt * 1.25;

    const isBraking = keys.down && state.speed > 2;
    playerScooter.tailMat.emissiveIntensity = isBraking ? 4.6 : 1.1;
    if (playerScooter.tailGlowMat) {
      playerScooter.tailGlowMat.opacity = isBraking ? 0.65 : 0.18;
    }
    if (playerScooter.headBeam) {
      playerScooter.headBeam.material.opacity = state.isNitro ? 0.24 : 0.13;
    }

    // Keep contact shadow anchored on ground, scaling down when airborne
    if (playerShadow) {
      const airScale = Math.max(0.45, 1 - state.py * 0.15);
      playerShadow.position.set(state.px, 0.025, state.pz);
      playerShadow.scale.set(airScale, airScale, 1);
      playerShadow.material.opacity = airScale;
    }

    // Update Floating Next Order Arrow / Beacon above scooter
    if (navBeacon) {
      let tx = null, tz = null;
      if (state.mode.id !== 'endless' && state.parcelHolder !== 'player' && parcelMesh.visible) {
        tx = state.parcelPos.x;
        tz = state.parcelPos.z;
      } else if (state.mode.id !== 'deathmatch') {
        tx = 0;
        tz = state.dropZoneZ;
      }
      if (tx !== null) {
        navBeacon.visible = true;
        navBeacon.position.set(state.px, 3.25 + state.py + Math.sin(state.runTime * 5) * 0.12, state.pz);
        const angle = Math.atan2(tx - state.px, tz - state.pz);
        navBeacon.rotation.y = angle + Math.PI;
      } else {
        navBeacon.visible = false;
      }
    }

    // Distant city skyline tracks horizon
    if (skylineGroup) {
      skylineGroup.position.set(0, 0, state.pz - 195);
    }

    // Invulnerability flicker
    playerScooter.group.visible = state.invulnTimer <= 0 || Math.floor(state.invulnTimer * 18) % 2 === 0;

    // Exhaust & Nitro Flame Particles
    if (state.isNitro) {
      spawnParticle(
        state.px + (Math.random() - 0.5) * 0.3, state.py + 0.45, state.pz + 1.1,
        Math.random() > 0.4 ? 0x00e5ff : 0xff6b00,
        (Math.random() - 0.5) * 1.5, 0.8, 6, 0.28, 1.3, 0
      );
    } else if (Math.random() < 0.35) {
      spawnParticle(
        state.px + 0.25, state.py + 0.35, state.pz + 1.0,
        0xd4d4d8, (Math.random() - 0.5) * 0.8, 1.2, 3, 0.42, 0.8, -1
      );
    }

    AudioEngine.updateEngine(Math.min(1, state.speed / 70), true, state.isNitro);

    // Move shadow sun with player
    sunLight.position.set(state.px + 28, 46, state.pz + 22);
    sunLight.target.position.set(state.px, 0, state.pz - 15);
  }

  function updateRoadRecycling() {
    let minZ = Infinity;
    roadChunks.forEach((c) => {
      if (c.group.position.z < minZ) minZ = c.group.position.z;
    });
    roadChunks.forEach((c) => {
      if (c.group.position.z > state.pz + CHUNK_LEN * 2.2) {
        c.group.position.z = minZ - CHUNK_LEN;
        minZ = c.group.position.z;
      }
    });
  }

  function updateTrafficSignals(dt) {
    let nearestSig = null;
    let nearestDist = Infinity;

    signalGantries.forEach((sig) => {
      sig.timer -= dt;
      if (sig.timer <= 0) {
        if (sig.phase === 'GREEN') {
          sig.phase = 'YELLOW';
          sig.timer = 2.0;
        } else if (sig.phase === 'YELLOW') {
          sig.phase = 'RED';
          sig.timer = state.city.signalRedSec;
        } else {
          sig.phase = 'GREEN';
          sig.timer = 5.5;
        }
      }

      sig.redMat.emissiveIntensity = sig.phase === 'RED' ? 3.5 : 0.1;
      sig.yelMat.emissiveIntensity = sig.phase === 'YELLOW' ? 3.5 : 0.1;
      sig.grnMat.emissiveIntensity = sig.phase === 'GREEN' ? 3.5 : 0.1;

      // Check red light violation as player crosses gantry
      if (!sig.triggeredChallan && state.pz < sig.z && state.pz > sig.z - 6) {
        sig.triggeredChallan = true;
        if (sig.phase === 'RED' && state.speed > 18) {
          if (state.challanFreePasses > 0) {
            state.challanFreePasses -= 1;
            showToast('👮 Inspector Pass Used! Challan Maaf!');
            showComicPopup('CHALLAN MAAF!', state.px, 2.5, state.pz, '#00d66c');
          } else {
            state.challans += 500;
            state.score = Math.max(0, state.score - 200);
            state.slowTimer = 2.0;
            AudioEngine.challanSiren();
            dom['screen-flash'].classList.remove('hidden');
            setTimeout(() => dom['screen-flash'].classList.add('hidden'), 280);
            showToast('🚨 E-CHALLAN: ₹500! (Papa ko bol dunga)');
            showComicPopup('CHALLAN ₹500!', state.px, 2.8, state.pz, '#ff2a4b');
            triggerMemeMoment('WASTED: ₹500', 'SIGNAL TERE CHACHA KA HAI KYA?');
            VoiceRoasts.speakCategory('challan', true);
          }
        }
      }

      // Recycle signal gantry ahead once passed
      if (sig.z > state.pz + 32) {
        sig.z -= 480;
        sig.group.position.z = sig.z;
        sig.triggeredChallan = false;
      }

      const dist = state.pz - sig.z;
      if (dist > 0 && dist < 110 && dist < nearestDist) {
        nearestDist = dist;
        nearestSig = sig;
      }
    });

    if (nearestSig) {
      dom['signal-warning'].classList.remove('hidden');
      dom['sig-dot-red'].className = 'sig-dot' + (nearestSig.phase === 'RED' ? ' active-red' : '');
      dom['sig-dot-yel'].className = 'sig-dot' + (nearestSig.phase === 'YELLOW' ? ' active-yel' : '');
      dom['sig-dot-grn'].className = 'sig-dot' + (nearestSig.phase === 'GREEN' ? ' active-grn' : '');
      dom['signal-status'].textContent = `${nearestSig.phase} LIGHT (${Math.round(nearestDist)}m)`;
      dom['signal-timer'].textContent = nearestSig.phase === 'RED'
        ? `STOP! ${Math.ceil(nearestSig.timer)}s`
        : `CHANGE IN ${Math.ceil(nearestSig.timer)}s`;
    } else {
      dom['signal-warning'].classList.add('hidden');
    }
  }

  function findSafeVehicleZ(desiredZ, laneX, excludeVeh) {
    let z = desiredZ;
    for (let attempt = 0; attempt < 8; attempt++) {
      let overlaps = false;
      for (let i = 0; i < trafficVehicles.length; i++) {
        const other = trafficVehicles[i];
        if (other === excludeVeh) continue;
        if (Math.abs(other.x - laneX) < 2.2 && Math.abs(other.z - z) < 18) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) return z;
      z -= 20;
    }
    return z;
  }

  function updateTrafficAndAnimals(dt) {
    const lanes = [-7.5, -3.2, 3.2, 7.5];

    trafficVehicles.forEach((v) => {
      if (v.honkedCooldown > 0) v.honkedCooldown -= dt;
      if (v.nearMissCooldown > 0) v.nearMissCooldown -= dt;

      // Swerving Autos & Weaving Pune Scooters
      if (v.kind.startsWith('auto') || v.kind === 'scooter') {
        v.swerveTimer -= dt;
        if (v.swerveTimer <= 0) {
          v.swerveTimer = 2.0 + Math.random() * 2.5;
          v.x += (Math.random() - 0.5) * 2.2;
          v.x = Math.max(-8.8, Math.min(8.8, v.x));
        }
      }

      v.z += v.dir * v.speed * dt;
      v.group.position.set(v.x, 0, v.z);

      // Recycle vehicles smoothly ahead of player without overlapping
      if (v.z > state.pz + 42 || v.z < state.pz - 360) {
        const laneIdx = Math.floor(Math.random() * 4);
        v.x = lanes[laneIdx];
        v.dir = laneIdx < 2 ? 1 : -1;
        v.group.rotation.y = v.dir === 1 ? Math.PI : 0;
        v.z = findSafeVehicleZ(state.pz - 150 - Math.random() * 170, v.x, v);
        v.nearMissCooldown = 0;
      }

      // Collision / Near Miss with Player
      const dx = Math.abs(state.px - v.x);
      const dz = Math.abs(state.pz - v.z);
      const hitW = v.width * 0.5 + 0.45;
      const hitL = v.length * 0.5 + 0.85;
      if (dx < hitW && dz < hitL) {
        const pushDir = state.px < v.x ? -1 : 1;
        state.px += pushDir * 1.4;
        handleCrash(v.kind.toUpperCase(), true, 'ARE BHAI!');
      } else if (
        v.nearMissCooldown <= 0 &&
        state.speed > 26 &&
        dx < hitW + 1.15 &&
        dz < hitL + 0.65
      ) {
        v.nearMissCooldown = 2.0;
        state.score += 100;
        state.nitro = Math.min(100, state.nitro + 12);
        AudioEngine.nearMissWhoosh();
        showComicPopup('NEAR MISS! +100', state.px, 2.3, state.pz, '#00e5ff');
        VoiceRoasts.speakCategory('boost', false);
      }
    });

    // Stubborn Cows & Camels
    animals.forEach((a) => {
      if (a.honked) {
        a.x += a.movingSide * 7.5 * dt;
      } else if (keys.horn && Math.abs(a.z - state.pz) < 34) {
        // ONLY moves when player honks!
        a.honked = true;
        a.movingSide = a.x >= 0 ? 1 : -1;
        state.cowsHonked += 1;
        state.score += 120;
        AudioEngine.moo();
        showComicPopup('MOO! +120', a.x, 2.5, a.z, '#00e5ff');
        VoiceRoasts.speakCategory('cow', false);
      }

      a.group.position.set(a.x, 0, a.z);

      // Recycle ahead
      if (a.z > state.pz + 30) {
        a.z = state.pz - 190 - Math.random() * 120;
        a.x = (Math.random() - 0.5) * 11;
        a.honked = false;
        a.movingSide = 0;
        a.group.rotation.y = a.x > 0 ? Math.PI / 2 : -Math.PI / 2;
      }

      // Collision with cow/camel
      if (Math.abs(state.px - a.x) < 1.1 && Math.abs(state.pz - a.z) < 1.4) {
        AudioEngine.moo();
        a.honked = true;
        a.movingSide = state.px < a.x ? 1 : -1;
        handleCrash(a.kind === 'camel' ? 'ROYAL CAMEL' : 'GAU MATA', true, 'EMOTIONAL DAMAGE!');
      }
    });
  }

  function updateHazards(dt) {
    hazards.forEach((h) => {
      if (h.cooldown > 0) h.cooldown -= dt;
      if (h.type === 'banana') h.mesh.rotation.y += dt * 3;

      if (h.z > state.pz + 28) {
        h.z = state.pz - 170 - Math.random() * 140;
        h.x = (Math.random() - 0.5) * 16;
        h.mesh.position.set(h.x, h.type === 'banana' ? 0.25 : 0.04, h.z);
      }

      if (h.cooldown <= 0 && Math.abs(state.px - h.x) < 1.35 && Math.abs(state.pz - h.z) < 1.35) {
        h.cooldown = 1.5;
        if (h.type === 'pothole') {
          state.bounceVy = 11.5;
          state.shakeIntensity = 0.65;
          AudioEngine.crash();
          showComicPopup('POTHOLE BOUNCE!', state.px, 2.2, state.pz, '#ff6b00');
        } else if (h.type === 'puddle') {
          state.vx += (Math.random() > 0.5 ? 1 : -1) * 14;
          AudioEngine.screech();
          showComicPopup('SPLASH SKID!', state.px, 2.0, state.pz, '#00e5ff');
          for (let i = 0; i < 12; i++) {
            spawnParticle(state.px, 0.4, state.pz, 0x38bdf8, (Math.random() - 0.5) * 8, 4 + Math.random() * 4, 2, 0.5, 0.9, 14);
          }
        } else {
          // Banana Peel -> 360 mid-air spin!
          state.bounceVy = 13.5;
          state.spinTimer = 0.7;
          state.score += 180;
          AudioEngine.screech();
          showComicPopup('360 KALESH!!', state.px, 2.8, state.pz, '#ffd600');
          VoiceRoasts.speak('Arey bhai... kela dekh ke nahi chalate kya?', false, 'narrator');
        }
      }
    });
  }

  function updateAIBots(dt) {
    aiBots.forEach((bot) => {
      if (bot.stunTimer > 0) bot.stunTimer -= dt;

      // Rubberbanding + mode behavior
      let targetZSpeed = 42 + bot.id * 1.6;
      if (state.mode.id === 'deathmatch' && state.parcelHolder === 'player') {
        // Angry AI bots try to intercept & ram player!
        bot.targetX = state.px;
        targetZSpeed = state.speed + (bot.z > state.pz ? 12 : -4);
      } else if (state.parcelHolder === null && state.mode.id !== 'endless') {
        bot.targetX = state.parcelPos.x;
        targetZSpeed = 46;
      } else {
        bot.laneTimer -= dt;
        if (bot.laneTimer <= 0) {
          bot.laneTimer = 1.5 + Math.random() * 2;
          bot.targetX = (Math.random() - 0.5) * 15;
        }
        // Keep competitive near player
        if (bot.z > state.pz + 45) targetZSpeed = state.speed + 16;
        else if (bot.z < state.pz - 75) targetZSpeed = Math.max(28, state.speed - 10);
      }

      if (bot.stunTimer > 0) targetZSpeed *= 0.45;
      targetZSpeed = Math.max(12, targetZSpeed);
      bot.speed = THREE.MathUtils.lerp(bot.speed, targetZSpeed, dt * 3);
      bot.z -= bot.speed * dt;
      if (state.mode.id === 'deathmatch' && bot.z < state.pz - 55) {
        bot.z = state.pz + 26;
      }
      bot.x = THREE.MathUtils.lerp(bot.x, bot.targetX, dt * 2.5);
      bot.x = Math.max(-9.5, Math.min(9.5, bot.x));

      bot.mesh.group.position.set(bot.x, 0, bot.z);
      bot.mesh.frontWheel.rotation.x -= bot.speed * dt * 1.2;
      bot.mesh.rearWheel.rotation.x -= bot.speed * dt * 1.2;
      bot.mesh.heldCrown.visible = state.parcelHolder === bot.id;

      // Collision with Player (Ramming / Stealing Parcel!)
      if (Math.abs(state.px - bot.x) < 1.3 && Math.abs(state.pz - bot.z) < 1.8) {
        const push = state.px < bot.x ? -1 : 1;
        state.px += push * 1.1;
        bot.x -= push * 1.2;
        bot.stunTimer = 1.2;
        AudioEngine.crash();
        state.shakeIntensity = Math.max(state.shakeIntensity, 0.55);

        if (state.parcelHolder === bot.id && state.parcelDropCooldown <= 0) {
          state.parcelHolder = 'player';
          state.parcelDropCooldown = 0.8;
          bot.mesh.heldCrown.visible = false;
          playerScooter.heldCrown.visible = true;
          parcelMesh.visible = false;
          AudioEngine.kaChing();
          showComicPopup('PARCEL CHHEENA! 📦', state.px, 2.5, state.pz, '#00e676');
        } else if (state.parcelHolder === 'player' && state.parcelDropCooldown <= 0) {
          state.parcelHolder = bot.id;
          state.parcelDropCooldown = 1.0;
          playerScooter.heldCrown.visible = false;
          bot.mesh.heldCrown.visible = true;
          showComicPopup('RAMMED!! 💥', state.px, 2.5, state.pz, '#ff2a4b');
        } else {
          showComicPopup('SWAHA!', state.px, 2.2, state.pz, '#ff6b00');
        }
      }

      // Floating Trash-Talk Speech Bubbles when passing nearby
      bot.tauntTimer -= dt;
      if (bot.tauntTimer <= 0 && Math.abs(bot.z - state.pz) < 28) {
        bot.tauntTimer = 5.5 + Math.random() * 4;
        if (!bot.bubbleEl) {
          bot.bubbleEl = document.createElement('div');
          bot.bubbleEl.className = 'ai-bubble';
          dom['comic-popups'].appendChild(bot.bubbleEl);
        }
        bot.bubbleEl.textContent = AI_TRASH_TALK[Math.floor(Math.random() * AI_TRASH_TALK.length)];
        setTimeout(() => {
          if (bot.bubbleEl) { bot.bubbleEl.remove(); bot.bubbleEl = null; }
        }, 2300);
      }

      if (bot.bubbleEl) {
        const v = new THREE.Vector3(bot.x, 2.9, bot.z).project(camera);
        if (v.z < 1) {
          bot.bubbleEl.style.display = 'block';
          bot.bubbleEl.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
          bot.bubbleEl.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight) + 'px';
        } else {
          bot.bubbleEl.style.display = 'none';
        }
      }
    });
  }

  function updateGameModes(dt) {
    // Rotate floating parcel & sync contact shadow
    if (parcelShadow) {
      parcelShadow.visible = parcelMesh.visible;
      parcelShadow.position.set(state.parcelPos.x, 0.025, state.parcelPos.z);
    }
    if (parcelMesh.visible) {
      parcelMesh.position.copy(state.parcelPos);
      parcelMesh.rotation.y += dt * 2.8;
      parcelMesh.position.y = 1.3 + Math.sin(state.runTime * 5) * 0.25;

      // Player pickup
      if (state.parcelDropCooldown <= 0 &&
          Math.abs(state.px - state.parcelPos.x) < 2.2 &&
          Math.abs(state.pz - state.parcelPos.z) < 2.5) {
        state.parcelHolder = 'player';
        parcelMesh.visible = false;
        if (parcelShadow) parcelShadow.visible = false;
        playerScooter.heldCrown.visible = true;
        AudioEngine.kaChing();
        spawnConfettiBurst(state.px, 1.5, state.pz - 1);
        showComicPopup('GOT PARCEL! 📦', state.px, 2.6, state.pz, '#ffd600');
      }

      // Bot pickup
      aiBots.forEach((bot) => {
        if (state.parcelHolder === null && state.parcelDropCooldown <= 0 &&
            Math.abs(bot.x - state.parcelPos.x) < 2.2 &&
            Math.abs(bot.z - state.parcelPos.z) < 2.5) {
          state.parcelHolder = bot.id;
          parcelMesh.visible = false;
          bot.mesh.heldCrown.visible = true;
          showToast(`😤 ${bot.name} grabbed the parcel! Ram him!`);
        }
      });
    }

    if (state.mode.id === 'race') {
      // Check Drop Zone Finish
      if (state.pz <= state.dropZoneZ) {
        if (state.parcelHolder === 'player') {
          completeDeliveryOrder();
          state.score += 1500;
          endGame(true, '🏆 1ST PLACE DELIVERY!');
        } else {
          // If player crossed without parcel, spawn parcel right there or award 2nd
          endGame(false, '📦 PARCEL CHHOOT GAYA!');
        }
        return;
      }
      for (const bot of aiBots) {
        if (bot.z <= state.dropZoneZ && state.parcelHolder === bot.id) {
          endGame(false, `😤 ${bot.name.toUpperCase()} BEAT YOU!`);
          return;
        }
      }
    } else if (state.mode.id === 'deathmatch') {
      state.deathmatchTimer -= dt;
      if (state.parcelHolder === 'player') {
        state.playerHoldTime += dt;
        state.score += 35 * dt;
      } else if (typeof state.parcelHolder === 'number') {
        aiBots[state.parcelHolder].holdTime += dt;
      }
      if (state.deathmatchTimer <= 0) {
        const bestBot = Math.max(...aiBots.map((b) => b.holdTime));
        const won = state.playerHoldTime >= bestBot;
        if (won) state.score += 1200;
        endGame(won, won ? '👑 KALESH DEATHMATCH KING!' : '😤 BOTS STOLE THE CROWN!');
      }
    } else if (state.mode.id === 'endless') {
      dropZoneGroup.position.set(0, 0, state.dropZoneZ);
      if (state.pz <= state.dropZoneZ) {
        completeDeliveryOrder();
      }
    }
  }

  function updateCallsAndEvents(dt) {
    // Active Customer Call Countdown
    if (state.activeCall) {
      state.callTimer -= dt;
      const pct = Math.max(0, (state.callTimer / 5.0) * 100);
      dom['phone-patience-fill'].style.width = pct + '%';
      if (state.callTimer <= 0) {
        // Auto-accept regular orders after 5s so gameplay never stalls; Boss call counts as ignored!
        resolveCustomerCall(!state.activeCall.isBoss, true);
      }
    } else {
      state.nextCallDelay -= dt;
      if (state.nextCallDelay <= 0 && !state.activeOrder) {
        triggerCustomerCall(false);
        state.nextCallDelay = 16;
      }
    }

    // Fake "MUMMY JI (14 Missed Calls)" Boss Event once per race
    if (!state.bossEventTriggered) {
      state.bossCooldown -= dt;
      if (state.bossCooldown <= 0 && !state.activeCall) {
        state.bossEventTriggered = true;
        triggerCustomerCall(true);
      }
    }

    // Mid-ride WhatsApp check-in
    state.whatsappTimer -= dt;
    if (state.whatsappTimer <= 0) {
      state.whatsappTimer = 11 + Math.random() * 6;
      showWhatsAppCheckIn();
    }
  }

  function updateCamera(dt) {
    // Dynamic FOV warp during Nitro
    const targetFov = state.isNitro ? 78 : (62 + Math.min(8, state.speed * 0.12));
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 6);
    camera.updateProjectionMatrix();

    // Spring-damped third-person chase camera (+ Shorts zoom on crash)
    const shortsZoom = (state.shortsMode && state.memeFreezeTimer > 0) ? 2.5 : 0;
    const desiredX = state.px * 0.72;
    const desiredY = (state.shortsMode ? 3.5 : 3.2) + state.py * 0.4;
    const desiredZ = state.pz + 7.4 - shortsZoom;

    camera.position.x = Math.max(-10.4, Math.min(10.4, THREE.MathUtils.lerp(camera.position.x, desiredX, dt * 8)));
    camera.position.y = Math.max(1.8, THREE.MathUtils.lerp(camera.position.y, desiredY, dt * 8));
    camera.position.z = desiredZ;

    // Directional screen shake
    if (state.shakeIntensity > 0.01) {
      camera.position.x = Math.max(-10.6, Math.min(10.6, camera.position.x + (Math.random() - 0.5) * state.shakeIntensity * 0.8));
      camera.position.y = Math.max(1.6, camera.position.y + (Math.random() - 0.5) * state.shakeIntensity * 0.6);
      state.shakeIntensity *= Math.pow(0.04, dt);
    } else {
      state.shakeIntensity = 0;
    }

    const steerTilt = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    camera.lookAt(state.px * 0.85, 1.45 + state.py * 0.3, state.pz - 14);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -steerTilt * 0.035, dt * 7);

    // High-Speed Anime Speed Lines
    const showLines = state.isNitro || state.speed > 46;
    dom['speed-lines'].classList.toggle('hidden', !showLines);
  }

  function updateHUD() {
    const kmh = Math.round(state.speed * 2.1);
    dom['hud-speed'].textContent = kmh;
    if (dom['hud-speed-arc']) {
      const pct = Math.min(1, kmh / 155);
      const arcLen = 151;
      dom['hud-speed-arc'].style.strokeDashoffset = (arcLen * (1 - pct)).toFixed(1);
      dom['hud-speed-arc'].style.stroke = pct > 0.78 ? '#ff2a4b' : (pct > 0.52 ? '#ff6b00' : '#00e5ff');
    }
    dom['hud-nitro-fill'].style.width = `${Math.round(state.nitro)}%`;
    dom['hud-score'].textContent = Math.floor(state.score).toLocaleString();
    dom['hud-tips'].textContent = state.tips.toLocaleString();
    dom['hud-challans'].textContent = state.challans.toLocaleString();

    if (state.mode.id === 'race') {
      const pct = Math.max(0, Math.min(100, (-state.pz / -state.dropZoneZ) * 100));
      dom['hud-progress-fill'].style.width = pct + '%';
      const ahead = aiBots.filter((b) => b.z < state.pz).length + 1;
      const ord = ['1st', '2nd', '3rd', '4th'][ahead - 1];
      const rem = Math.max(0, Math.round(state.pz - state.dropZoneZ));
      dom['hud-objective-main'].textContent = state.parcelHolder === 'player'
        ? '🔥 RACE TO DROP ZONE!'
        : (state.parcelHolder === null ? '📦 GRAB GLOWING PARCEL!' : '💥 RAM BOT TO STEAL PARCEL!');
      dom['hud-objective-sub'].textContent = `POS: ${ord} / 4 • ${rem}m TO DROP`;
    } else if (state.mode.id === 'deathmatch') {
      const pct = Math.max(0, Math.min(100, (state.deathmatchTimer / 45) * 100));
      dom['hud-progress-fill'].style.width = pct + '%';
      dom['hud-objective-main'].textContent = state.parcelHolder === 'player'
        ? '👑 HOLDING PARCEL! DODGE BOTS!'
        : '📦 STEAL THE GOLDEN PARCEL!';
      dom['hud-objective-sub'].textContent = `HOLD: ${state.playerHoldTime.toFixed(1)}s • TIME LEFT: ${Math.ceil(state.deathmatchTimer)}s`;
    } else {
      const rem = Math.max(0, Math.round(state.pz - state.dropZoneZ));
      const pct = Math.max(0, Math.min(100, ((420 - rem) / 420) * 100));
      dom['hud-progress-fill'].style.width = pct + '%';
      dom['hud-objective-main'].textContent = state.activeOrder
        ? `🛵 ${state.activeOrder.order}`
        : '📦 WAITING FOR NEXT ORDER...';
      dom['hud-objective-sub'].textContent = `DELIVERIES: ${state.deliveries} • ${rem}m AHEAD`;
      dom['hud-lives-pill'].textContent = '❤️'.repeat(Math.max(0, state.lives)) + '🖤'.repeat(Math.max(0, 3 - state.lives));
    }
  }

  /* ==========================================================================
     10. UI WIRING, SHORTS MODE, PHOTO MODE & SDK AD HOOK
     ========================================================================== */
  function buildStartScreenCards() {
    // Brands
    dom['brand-grid'].innerHTML = '';
    BRANDS.forEach((brand) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'brand-card' + (brand.id === state.brand.id ? ' active' : '');
      card.style.background = brand.color;
      card.style.color = brand.accent;
      card.innerHTML = `<div class="brand-card-title">${brand.name}</div><div class="brand-card-sub">${brand.slogan}</div>`;
      card.addEventListener('click', () => {
        AudioEngine.click();
        state.brand = brand;
        document.querySelectorAll('.brand-card').forEach((el) => el.classList.remove('active'));
        card.classList.add('active');
        dom['preview-brand-slogan'].textContent = `"${brand.slogan}"`;
        updatePlayerBrandVisuals(brand);
      });
      dom['brand-grid'].appendChild(card);
    });

    // Modes
    dom['mode-grid'].innerHTML = '';
    MODES.forEach((mode) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'mode-card' + (mode.id === state.mode.id ? ' active' : '');
      card.innerHTML = `<div class="mode-title">${mode.name}</div><div class="mode-desc">${mode.desc}</div>`;
      card.addEventListener('click', () => {
        AudioEngine.click();
        state.mode = mode;
        document.querySelectorAll('.mode-card').forEach((el) => el.classList.remove('active'));
        card.classList.add('active');
      });
      dom['mode-grid'].appendChild(card);
    });

    // Cities
    dom['city-grid'].innerHTML = '';
    CITIES.forEach((city) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'city-card' + (city.id === state.city.id ? ' active' : '');
      card.innerHTML = `<span class="city-emoji">${city.emoji}</span><div><div class="city-meta-name">${city.name}</div><div class="city-meta-sub">${city.subtitle}</div></div>`;
      card.addEventListener('click', () => {
        AudioEngine.click();
        state.city = city;
        document.querySelectorAll('.city-card').forEach((el) => el.classList.remove('active'));
        card.classList.add('active');
        updateCityPreviewCard(city);
        applyCityTheme(city);
      });
      dom['city-grid'].appendChild(card);
    });

    updateCityPreviewCard(state.city);
  }

  function updateCityPreviewCard(city) {
    dom['preview-weather-badge'].textContent = city.weather;
    dom['preview-city-name'].textContent = `${city.name}: ${city.subtitle}`;
    dom['preview-city-desc'].textContent = city.desc;
  }

  function toggleMute() {
    AudioEngine.init();
    const next = !AudioEngine.muted;
    AudioEngine.setMuted(next);
    if (next) VoiceRoasts.clearDuck();
    dom['btn-mute-start'].textContent = next ? '🔇 MUTED' : '🔊 SOUND ON';
    dom['btn-mute-hud'].textContent = next ? '🔇' : '🔊';
  }

  function toggleShortsMode() {
    state.shortsMode = !state.shortsMode;
    document.body.classList.toggle('shorts-active', state.shortsMode);
    dom['shorts-overlay'].classList.toggle('hidden', !state.shortsMode);
    showToast(state.shortsMode ? '🎥 Shorts Mode ON (9:16 Guide)' : '🎥 Shorts Mode OFF');
  }

  function togglePause() {
    if (state.phase === 'PLAYING') {
      state.phase = 'PAUSED';
      AudioEngine.updateEngine(0, false, false);
      dom['pause-screen'].classList.remove('hidden');
    } else if (state.phase === 'PAUSED') {
      if (state.photoMode) {
        exitPhotoMode();
        return;
      }
      state.phase = 'PLAYING';
      dom['pause-screen'].classList.add('hidden');
    }
  }

  function enterPhotoMode() {
    state.photoMode = true;
    dom['pause-screen'].classList.add('hidden');
    dom['game-hud'].classList.add('hidden');
    dom['shorts-overlay'].classList.add('hidden');
    dom['photo-mode-hint'].classList.remove('hidden');
  }

  function exitPhotoMode() {
    state.photoMode = false;
    dom['photo-mode-hint'].classList.add('hidden');
    dom['game-hud'].classList.remove('hidden');
    if (state.shortsMode) dom['shorts-overlay'].classList.remove('hidden');
    dom['pause-screen'].classList.remove('hidden');
  }

  function bindControls() {
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && state.phase === 'PLAYING') {
        e.preventDefault();
      }
      if (e.target && e.target.tagName === 'INPUT') return;

      AudioEngine.init();
      if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.up = true;
      if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.down = true;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = true;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = true;
      if (e.code === 'Space') keys.nitro = true;
      if (e.code === 'KeyH') keys.horn = true;

      if (e.code === 'KeyF' && state.phase === 'PLAYING') {
        const taunts = [
          'Oye! Side hat bhai!',
          'Heavy driver aa raha hai!',
          'Kalesh king on the road!',
          'Chai pila do boss!'
        ];
        const line = taunts[Math.floor(Math.random() * taunts.length)];
        showComicPopup(line.toUpperCase(), state.px, 2.6, state.pz, '#00e5ff');
        VoiceRoasts.speak(line, false, 'narrator');
        state.score += 35;
      }

      if (e.code === 'KeyE' && state.activeCall) resolveCustomerCall(true);
      if (e.code === 'KeyQ' && state.activeCall) resolveCustomerCall(false);
      if (e.code === 'KeyC' && state.phase === 'PLAYING') toggleShortsMode();
      if ((e.code === 'KeyP' || e.code === 'Escape') && (state.phase === 'PLAYING' || state.phase === 'PAUSED')) {
        togglePause();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.up = false;
      if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.down = false;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = false;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = false;
      if (e.code === 'Space') keys.nitro = false;
      if (e.code === 'KeyH') keys.horn = false;
    });

    // Buttons
    dom['btn-start-game'].addEventListener('click', startGame);
    dom['btn-ad-start'].addEventListener('click', () => {
      window.triggerRewardedAd('start_bonus', () => {
        state.records.bestScore += 500;
        saveRecords();
        AudioEngine.kaChing();
        showToast('🎬 +500 Bonus Points Added to Record!');
      });
    });
    dom['btn-mute-start'].addEventListener('click', toggleMute);
    dom['btn-mute-hud'].addEventListener('click', toggleMute);
    dom['btn-shorts-toggle'].addEventListener('click', toggleShortsMode);
    dom['btn-pause'].addEventListener('click', togglePause);

    dom['btn-call-accept'].addEventListener('click', () => resolveCustomerCall(true));
    dom['btn-call-decline'].addEventListener('click', () => resolveCustomerCall(false));

    dom['btn-resume'].addEventListener('click', togglePause);
    dom['voice-select'].addEventListener('change', (e) => {
      AudioEngine.click();
      VoiceRoasts.manualVoiceURI = e.target.value;
      VoiceRoasts.speak('Oho! Heavy driver aa gaya boss!', true, 'narrator');
    });
    dom['btn-test-voice'].addEventListener('click', () => {
      AudioEngine.click();
      VoiceRoasts.speak('Arey yaar... kya cut maara hai boss! Full power!', true, 'narrator');
    });
    dom['btn-photo-mode'].addEventListener('click', enterPhotoMode);
    dom['photo-mode-hint'].addEventListener('click', exitPhotoMode);
    dom['btn-restart-pause'].addEventListener('click', () => {
      dom['pause-screen'].classList.add('hidden');
      startGame();
    });
    dom['btn-menu-pause'].addEventListener('click', () => {
      state.phase = 'START';
      dom['pause-screen'].classList.add('hidden');
      dom['game-hud'].classList.add('hidden');
      dom['start-screen'].classList.remove('hidden');
    });

    dom['btn-play-again'].addEventListener('click', startGame);
    dom['btn-switch-city'].addEventListener('click', () => {
      state.phase = 'START';
      dom['end-screen'].classList.add('hidden');
      dom['start-screen'].classList.remove('hidden');
    });
    dom['btn-copy-score'].addEventListener('click', copyScoreToClipboard);

    // Rewarded Ad SDK Hooks
    dom['btn-ad-double'].addEventListener('click', () => {
      window.triggerRewardedAd('double_tips', () => {
        state.adDoubleUsed = true;
        const bonus = Math.max(250, state.tips);
        state.tips += bonus;
        state.score += bonus;
        dom['end-tips'].textContent = `+₹${state.tips} (AD BONUS!)`;
        dom['end-score'].textContent = Math.floor(state.score).toLocaleString();
        dom['btn-ad-double'].disabled = true;
        AudioEngine.kaChing();
        showToast(`🎬 +₹${bonus} Ad Bonus Tips Unlocked!`);
      });
    });

    dom['btn-ad-revive'].addEventListener('click', () => {
      window.triggerRewardedAd('revive', () => {
        state.adReviveUsed = true;
        state.lives = 2;
        state.invulnTimer = 2.5;
        state.phase = 'PLAYING';
        dom['end-screen'].classList.add('hidden');
        dom['game-hud'].classList.remove('hidden');
        showToast('⚡ Revived with 2 Lives!');
      });
    });

    // Mobile Touch Controls Auto-Detection & Binding
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      dom['touch-controls'].classList.remove('hidden');
    }

    const bindHoldBtn = (el, keyName) => {
      const onStart = (e) => { e.preventDefault(); AudioEngine.init(); keys[keyName] = true; };
      const onEnd = (e) => { e.preventDefault(); keys[keyName] = false; };
      el.addEventListener('touchstart', onStart, { passive: false });
      el.addEventListener('touchend', onEnd, { passive: false });
      el.addEventListener('touchcancel', onEnd, { passive: false });
    };
    bindHoldBtn(dom['touch-steer-left'], 'left');
    bindHoldBtn(dom['touch-steer-right'], 'right');
    bindHoldBtn(dom['touch-gas'], 'up');
    bindHoldBtn(dom['touch-brake'], 'down');
    bindHoldBtn(dom['touch-nitro'], 'nitro');
    bindHoldBtn(dom['touch-horn'], 'horn');

    dom['touch-taunt'].addEventListener('touchstart', (e) => {
      e.preventDefault();
      AudioEngine.init();
      showComicPopup('ARE BHAI!', state.px, 2.5, state.pz, '#00e5ff');
      VoiceRoasts.randomRoast();
    }, { passive: false });
  }

  function copyScoreToClipboard() {
    const txt = `🛵 DELIVERY KALESH: ULTRA PRO MAX\n` +
      `Rider: ${state.playerName} (${state.brand.name})\n` +
      `City: ${state.city.name} | Mode: ${state.mode.name}\n` +
      `⚡ Score: ${Math.floor(state.score).toLocaleString()} | 💰 Tips: ₹${state.tips} | 🚨 Challans: ₹${state.challans}\n` +
      `🐄 Cows Honked: ${state.cowsHonked} | 💥 Crashes: ${state.crashes}\n` +
      `"${state.lastReview}"`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        showToast('📋 Score copied! Paste in WhatsApp / Shorts!');
      }).catch(() => {
        showToast('📋 Score ready to share!');
      });
    } else {
      showToast('📋 Score ready to share!');
    }
  }

  /* ==========================================================================
     11. REWARDED AD PLAYER & MONETIZATION SDK HOOKS
     ========================================================================== */
  const AD_SPOTS = [
    {
      headline: '☕ SHARMA JI CHAI POINT — 2X KADAK!',
      copy: 'Thak gaye red light pe khade khade? Ek cup cutting chai aur free dhaniya!'
    },
    {
      headline: '🛵 PAPA KI PARI DRIVING SCHOOL',
      copy: 'No brakes, full horn! Indicator optional, confidence 100%!'
    },
    {
      headline: '📉 CRYPTO BHAIYA RECOVERY FUND',
      copy: 'Portfolio red hai? Kam se kam game mein toh tips double kar lo boss!'
    }
  ];

  let activeAdTimer = null;

  function closeAdModal() {
    if (activeAdTimer) {
      clearInterval(activeAdTimer);
      activeAdTimer = null;
    }
    if (dom['ad-modal']) dom['ad-modal'].classList.add('hidden');
  }

  window.triggerRewardedAd = function (rewardType, onRewardSuccess) {
    AudioEngine.click();

    // 1. CrazyGames SDK v2/v3 (auto-active if hosted on CrazyGames)
    if (window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad) {
      try {
        window.CrazyGames.SDK.ad.requestAd('rewarded', {
          adFinished: () => { if (typeof onRewardSuccess === 'function') onRewardSuccess(); },
          adError: () => showToast('⚠️ Ad not available right now, try again!')
        });
        return;
      } catch (e) {}
    }

    // 2. Poki SDK (auto-active if hosted on Poki)
    if (window.PokiSDK && typeof window.PokiSDK.rewardedBreak === 'function') {
      window.PokiSDK.rewardedBreak().then((withReward) => {
        if (withReward && typeof onRewardSuccess === 'function') onRewardSuccess();
      });
      return;
    }

    // 3. Google AdSense H5 Games (if adBreak script is loaded in index.html)
    if (typeof window.adBreak === 'function') {
      window.adBreak({
        type: 'reward',
        name: rewardType,
        beforeReward: (showAdFn) => showAdFn(),
        adViewed: () => { if (typeof onRewardSuccess === 'function') onRewardSuccess(); },
        adDismissed: () => showToast('⚠️ Watch the full ad to claim your reward!')
      });
      return;
    }

    // 4. Optional Direct SmartLink / Adsterra / Monetag URL (opens real paying ad tab)
    if (AD_CONFIG.directAdUrl) {
      window.open(AD_CONFIG.directAdUrl, '_blank', 'noopener,noreferrer');
    }

    // 5. Built-in 5-second Rewarded Ad Player Modal
    closeAdModal();
    const spot = AD_SPOTS[Math.floor(Math.random() * AD_SPOTS.length)];
    const totalSec = AD_CONFIG.rewardDurationSec;
    let remaining = totalSec;

    dom['ad-brand-headline'].textContent = spot.headline;
    dom['ad-brand-copy'].textContent = spot.copy;
    dom['ad-countdown'].textContent = `${remaining}s`;
    dom['ad-progress-fill'].style.width = '0%';
    dom['btn-ad-claim'].disabled = true;
    dom['btn-ad-claim'].textContent = `⏳ WAIT ${remaining}s...`;
    dom['ad-modal'].classList.remove('hidden');

    dom['btn-ad-claim'].onclick = () => {
      AudioEngine.click();
      closeAdModal();
      if (typeof onRewardSuccess === 'function') onRewardSuccess();
    };

    dom['btn-ad-close'].onclick = () => {
      AudioEngine.click();
      closeAdModal();
      showToast('⚠️ Ad skipped — no reward granted.');
    };

    activeAdTimer = setInterval(() => {
      remaining -= 1;
      const pct = Math.min(100, ((totalSec - remaining) / totalSec) * 100);
      dom['ad-progress-fill'].style.width = `${pct}%`;

      if (remaining <= 0) {
        clearInterval(activeAdTimer);
        activeAdTimer = null;
        dom['ad-countdown'].textContent = 'READY!';
        dom['btn-ad-claim'].disabled = false;
        dom['btn-ad-claim'].textContent = '✅ CLAIM REWARD!';
        AudioEngine.ding();
      } else {
        dom['ad-countdown'].textContent = `${remaining}s`;
        dom['btn-ad-claim'].textContent = `⏳ WAIT ${remaining}s...`;
      }
    }, 1000);
  };

  /* ==========================================================================
     12. BOOTSTRAP
     ========================================================================== */
  function bootstrap() {
    cacheDom();
    VoiceRoasts.init();
    loadRecords();
    buildStartScreenCards();
    initThree();
    resetWorldForRun();
    bindControls();
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
