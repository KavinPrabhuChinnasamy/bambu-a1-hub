// ================= BAMBU LAB A1 OWNER'S HUB — DATA =================

const OFFICIAL_LINKS = [
  {
    icon: '📖',
    title: 'A1 Wiki Home',
    desc: 'Official Bambu Lab A1 overview, FAQs, and documentation hub.',
    url: 'https://wiki.bambulab.com/en/a1',
    tag: 'Manuals'
  },
  {
    icon: '📘',
    title: 'Installation & User Manual',
    desc: 'Unboxing, frame assembly, AMS lite setup, and first-print steps.',
    url: 'https://wiki.bambulab.com/en/a1/manual',
    tag: 'Setup'
  },
  {
    icon: '🔄',
    title: 'A1 Firmware Release Notes',
    desc: 'Complete chronological log of A1 firmware updates and bug fixes.',
    url: 'https://wiki.bambulab.com/en/a1/manual/a1-firmware-release-history',
    tag: 'Updates'
  },
  {
    icon: '🛠️',
    title: 'A1 Maintenance Wiki',
    desc: 'Official lubrication, cleaning, hotend swap, and belt guides.',
    url: 'https://wiki.bambulab.com/en/a1/maintenance',
    tag: 'Care'
  },
  {
    icon: '🩺',
    title: 'A1 Troubleshooting Hub',
    desc: 'HMS error codes, clog removal, adhesion fixes, and sensor checks.',
    url: 'https://wiki.bambulab.com/en/a1/troubleshooting',
    tag: 'Fixes'
  },
  {
    icon: '💻',
    title: 'Bambu Studio Slicer',
    desc: 'Download the latest official desktop slicer for Windows, Mac & Linux.',
    url: 'https://bambulab.com/en/download/studio',
    tag: 'Software'
  },
  {
    icon: '🛒',
    title: 'Official A1 Accessories',
    desc: 'Quick-swap hotends, PEI plates, AMS lite parts, and spares.',
    url: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    tag: 'Store'
  },
  {
    icon: '🧵',
    title: 'Official Bambu Filaments',
    desc: 'RFID-enabled PLA, PETG, TPU, and support spools & refills.',
    url: 'https://store.bambulab.com/collections/filament',
    tag: 'Store'
  }
];

const A1_SPECS = [
  { label: 'Build Volume', value: '256 × 256 × 256 mm' },
  { label: 'Motion System', value: 'Open-Frame Bed-Slinger' },
  { label: 'Max Toolhead Speed', value: '500 mm/s (10,000 mm/s²)' },
  { label: 'Max Hotend Temp', value: '300 °C (All-Metal)' },
  { label: 'Max Heatbed Temp', value: '100 °C' },
  { label: 'Stock Nozzle', value: '0.4 mm Stainless (Quick-Swap)' },
  { label: 'Optional Nozzles', value: '0.2 SS • 0.4 / 0.6 / 0.8 Hardened' },
  { label: 'Multi-Color', value: 'AMS lite (Up to 4 Spools, Open Air)' },
  { label: 'Auto Calibration', value: 'Flow Dynamics, Bed Level, Noise' },
  { label: 'Connectivity', value: 'Wi-Fi, LAN-Only Mode, microSD' }
];

const SETUP_CHECKLIST = [
  { id: 'setup-screws', title: 'Remove shipping locks & verify frame bolts', desc: 'Double-check all base-to-gantry screws are snug and heatbed cable moves freely.' },
  { id: 'setup-surface', title: 'Place on a sturdy, flat table', desc: 'Allow ~15 cm rear clearance for full Y-axis bed travel and power/AMS cables.' },
  { id: 'setup-plate', title: 'Wash Textured PEI plate with warm dish soap', desc: 'Removes any factory residue before your very first print.' },
  { id: 'setup-firmware', title: 'Connect Wi-Fi & update A1 + AMS lite firmware', desc: 'Install the latest stable release via touchscreen or Bambu Handy.' },
  { id: 'setup-cal', title: 'Run Full Initial Auto Calibration', desc: 'Lets the A1 calibrate vibration compensation, motor noise cancelling, and bed mesh.' },
  { id: 'setup-poop', title: 'Print a Purge Bin (Poop Bucket) first!', desc: 'Catches filament purges cleanly off the left side of the X-axis.' }
];

const FILAMENTS = [
  {
    id: 'pla-basic',
    name: 'PLA Basic',
    family: 'PLA',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'The easiest, fastest, most reliable everyday filament. Crisp detail and huge color range.',
    strength: 3,
    heat: '55–60 °C',
    flex: 1,
    ease: 5,
    swatches: ['#00AE42', '#ef4444', '#3b82f6', '#f8fafc', '#111827'],
    finishText: 'Satin-glossy, vibrant solid colors',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm (any)',
    temp: '190–220 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'Toys, desk organizers, figurines, prototypes, board game inserts',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Polylactic Acid (PLA) is a plant-derived thermoplastic with very low shrinkage, meaning it prints flat without an enclosure and holds sharp geometric tolerances. It is rigid and stiff, though brittle under sudden shock or heat above ~55 °C.',
      a1Settings: {
        nozzleTemp: '215–220 °C (Bambu High-Speed profile)',
        bedTemp: '65 °C on Textured PEI / 55 °C on Smooth PEI',
        cooling: '100% part cooling after layer 1',
        plate: 'Textured PEI, Smooth PEI, or Cool/SuperTack (no glue needed)',
        maxFlow: '~21 mm³/s (Bambu PLA Basic)'
      },
      pros: ['Effortless adhesion and zero warping on open-frame A1', 'Fastest print speeds and cleanest overhangs', 'Low odor and huge color selection with Bambu RFID auto-detection'],
      cons: ['Softens in hot cars, dishwashers, or direct summer sun (>55 °C)', 'Snaps abruptly under heavy bending instead of flexing'],
      watchOut: 'Old spools left out in humid rooms can become brittle and snap inside PTFE tubes. Dry at 50–55 °C for 4–6 hours to restore toughness.'
    }
  },
  {
    id: 'pla-matte',
    name: 'PLA Matte',
    family: 'PLA',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'Muted, velvety finish that hides layer lines beautifully. Best choice for modern home decor.',
    strength: 2.5,
    heat: '55–60 °C',
    flex: 1,
    ease: 5,
    swatches: ['#64748b', '#a8a29e', '#334155', '#e2e8f0', '#059669'],
    finishText: 'Soft matte, low sheen, hides layer lines',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm (any)',
    temp: '190–220 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'Modern decor, planters, architectural models, sculptures, desk trays',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'PLA Matte adds fine mineral/matting additives to standard PLA to diffuse light across the surface. This dramatically hides layer lines and Z-seams, giving prints a refined, powdery, ceramic-like aesthetic.',
      a1Settings: {
        nozzleTemp: '215–220 °C',
        bedTemp: '65 °C on Textured PEI',
        cooling: '100% part cooling',
        plate: 'Textured PEI or Smooth PEI (no glue needed)',
        maxFlow: '~20–22 mm³/s'
      },
      pros: ['Best filament for hiding layer lines at 0.20 mm height', 'Non-reflective modern pastel and earth tones', 'Prints just as easily as PLA Basic'],
      cons: ['Slightly lower layer-to-layer strength than PLA Basic', 'Can scuff or show glossy marks if scraped with hard tools'],
      watchOut: 'Because matting additives slightly reduce inter-layer adhesion, add 1 extra wall loop (3 walls total) if printing thin clips or snap-fits.'
    }
  },
  {
    id: 'pla-silk',
    name: 'PLA Silk / Silk+',
    family: 'PLA',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'Ultra-glossy metallic sheen with stunning single, dual-, and tri-color shifts.',
    strength: 2,
    heat: '55–60 °C',
    flex: 1,
    ease: 4,
    swatches: ['#f59e0b', '#e5e7eb', '#06b6d4', '#a855f7', '#ec4899'],
    finishText: 'Mirror-like metallic sheen; slower outer walls = shinier',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm',
    temp: '210–230 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'Vases, trophies, cosplay props, ornaments, articulated dragons',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'PLA Silk blends elastomers and sheen additives into PLA for a liquid-metal luster. When extruded slowly and slightly hotter, it reflects light like anodized metal or satin ribbon.',
      a1Settings: {
        nozzleTemp: '220–230 °C (hotter = shinier)',
        bedTemp: '65 °C on Textured PEI',
        cooling: '100% cooling; slow outer wall to 40–60 mm/s',
        plate: 'Textured PEI (no glue)',
        maxFlow: '~12–15 mm³/s (slower than PLA Basic)'
      },
      pros: ['Show-stopping metallic gloss right off the printer', 'Dual/Tri-color co-extruded spools shift hues by angle'],
      cons: ['Weakest layer adhesion in the PLA family — avoid load-bearing hooks', 'Printing too fast turns the shiny finish dull/matte'],
      watchOut: 'In Bambu Studio, lower Outer Wall speed to 50 mm/s for uniform mirror shine. Keep seam position set to "Aligned" or "Back" on dual-color spools.'
    }
  },
  {
    id: 'pla-translucent',
    name: 'PLA Translucent',
    family: 'PLA',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'Light-diffusing semi-clear PLA ideal for LED lamps, night lights, and tinted accents.',
    strength: 3,
    heat: '55–60 °C',
    flex: 1,
    ease: 4.5,
    swatches: ['#bae6fd', '#a7f3d0', '#fde68a', '#fecaca', '#e9d5ff'],
    finishText: 'Semi-clear, frosted light diffusion',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm (0.6/0.8 for clarity)',
    temp: '205–220 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'LED diffusers, lamp shades, night lights, decorative panels',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Unpigmented or lightly dyed PLA that transmits light. Because FDM prints contain microscopic air gaps between layers, it naturally looks like frosted glass unless tuned specifically for clarity.',
      a1Settings: {
        nozzleTemp: '215–225 °C',
        bedTemp: '65 °C',
        cooling: '100% for frosted; 20–40% for clearer optical parts',
        plate: 'Smooth PEI gives clearest bottom window',
        maxFlow: '~15–18 mm³/s'
      },
      pros: ['Beautiful even glow with Bambu LED Lamp Kit 001', 'Easy to print with minimal tuning'],
      cons: ['Not truly glass-clear without special slow/100%-infill profiles'],
      watchOut: 'For maximum transparency, use a 0.6 or 0.8 mm nozzle, 100% Aligned Rectilinear infill, slow speed (~30 mm/s), and minimal part cooling.'
    }
  },
  {
    id: 'pla-textured',
    name: 'PLA Wood / Marble / Metal / Sparkle',
    family: 'PLA',
    compat: 'ideal',
    compatLabel: 'Ideal (0.4 mm+ Nozzle)',
    summary: 'Filled decorative variants that mimic stone, timber, galaxy flakes, or brushed metal.',
    strength: 2.5,
    heat: '55–60 °C',
    flex: 1,
    ease: 4,
    swatches: ['#92400e', '#cbd5e1', '#4b5563', '#312e81', '#78350f'],
    finishText: 'Textured, speckled, or glittery; hides seams effortlessly',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm+ (NEVER 0.2 mm)',
    temp: '200–220 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'Statues, busts, home decor, picture frames, tabletop terrain',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Decorative PLA blended with fine wood powder, dark stone-like flecks, metallic powder, or glitter flakes. The visual texture masks FDM layer lines better than almost any other material.',
      a1Settings: {
        nozzleTemp: '205–220 °C (Wood darkens slightly if hotter)',
        bedTemp: '65 °C',
        cooling: '100%',
        plate: 'Textured PEI',
        maxFlow: '~15–18 mm³/s'
      },
      pros: ['Instant stone/wood/galaxy look with zero painting', 'Wood PLA can be lightly sanded and stained'],
      cons: ['Particles clog 0.2 mm nozzles almost immediately', 'Wood PLA absorbs moisture faster than plain PLA'],
      watchOut: 'Stick to 0.4 mm or 0.6 mm nozzles. If printing lots of Wood or Metal-filled PLA, a Hardened Steel nozzle will last longer.'
    }
  },
  {
    id: 'pla-glow',
    name: 'PLA Glow',
    family: 'PLA',
    compat: 'hardened',
    compatLabel: 'Needs Hardened Nozzle',
    summary: 'Glow-in-the-dark strontium aluminate additive is extremely abrasive — wears stainless nozzles fast.',
    strength: 2.5,
    heat: '55–60 °C',
    flex: 1,
    ease: 4,
    swatches: ['#34d399', '#38bdf8', '#facc15', '#fb923c', '#c084fc'],
    finishText: 'Slightly rough matte; charges bright under UV/sunlight',
    feedPath: 'External Spool ONLY (abrasive)',
    nozzle: 'Hardened Steel 0.4 / 0.6 mm',
    temp: '205–220 °C / 55–65 °C',
    drySpec: '50–55 °C • 4–6 h',
    bestFor: 'Signs, keychains, Halloween decor, night toys, light-switch plates',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'PLA infused with phosphorescent mineral crystals that absorb UV or bright indoor light and glow in the dark. Those mineral crystals act like liquid sandpaper inside your nozzle and filament path.',
      a1Settings: {
        nozzleTemp: '215–220 °C',
        bedTemp: '65 °C',
        cooling: '100%',
        plate: 'Textured PEI',
        maxFlow: '~15–18 mm³/s'
      },
      pros: ['Fun, vivid glow effect (Green & Blue glow brightest)', 'Prints as reliably as standard PLA'],
      cons: ['Rapidly widens a stock stainless steel nozzle', 'Wears grooves into AMS lite plastic funnels'],
      watchOut: 'Always install a Hardened Steel 0.4 or 0.6 mm hotend and feed from the External Spool holder to protect your AMS lite.'
    }
  },
  {
    id: 'pla-cf',
    name: 'PLA-CF',
    family: 'PLA',
    compat: 'hardened',
    compatLabel: 'Needs Hardened Nozzle',
    summary: 'Carbon-fiber reinforced PLA. Very stiff, lightweight, with a stealthy matte finish.',
    strength: 3.5,
    heat: '55–60 °C',
    flex: 1,
    ease: 4.5,
    swatches: ['#111827', '#1e3a8a', '#064e3b', '#7f1d1d', '#374151'],
    finishText: 'Ultra-matte stealth look; virtually invisible layers',
    feedPath: 'AMS lite OK (Bambu PLA-CF) or External',
    nozzle: 'Hardened Steel 0.4 / 0.6 mm',
    temp: '215–240 °C / 55–65 °C',
    drySpec: '55 °C • 6 h',
    bestFor: 'RC/drone parts, rigid jigs, camera mounts, sleek desk stands',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Chopped carbon fibers suspended in PLA boost stiffness (modulus) and dimensional stability while giving prints an incredible matte, injection-molded appearance with almost invisible layer lines.',
      a1Settings: {
        nozzleTemp: '220–235 °C',
        bedTemp: '65 °C',
        cooling: '100%',
        plate: 'Textured PEI',
        maxFlow: '~15–18 mm³/s'
      },
      pros: ['Stiffer than regular PLA with almost zero warping', 'Arguably the cleanest surface finish available on the A1'],
      cons: ['Still has PLA’s ~55–60 °C heat limit', 'Abrasive — requires Hardened Steel nozzle'],
      watchOut: 'Do not confuse stiffness with impact toughness: PLA-CF is rigid, not bendy. For high-impact brackets, step up to PETG-CF.'
    }
  },
  {
    id: 'petg-basic',
    name: 'PETG Basic / HF',
    family: 'PETG',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'The #1 functional everyday filament for the A1. Tough, slightly flexible, water & heat resistant.',
    strength: 4,
    heat: '70–80 °C',
    flex: 2,
    ease: 3.5,
    swatches: ['#0ea5e9', '#10b981', '#f97316', '#f8fafc', '#0f172a'],
    finishText: 'Glossy smooth finish (HF is slightly more matte)',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm (any)',
    temp: '235–255 °C / 70–80 °C',
    drySpec: '60–65 °C • 6–8 h (Essential!)',
    bestFor: 'Brackets, hooks, cable clips, planters, outdoor shade parts, phone stands',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Polyethylene Terephthalate Glycol (PETG) is the same plastic family as water bottles. It bridges the gap between easy PLA and tough engineering plastics — resisting water, mild chemicals, and temperatures up to ~75 °C while flexing slightly before breaking.',
      a1Settings: {
        nozzleTemp: '240–255 °C (Bambu PETG HF: ~240 °C)',
        bedTemp: '70–80 °C on Textured PEI',
        cooling: '30–60% (too much fan weakens layers)',
        plate: 'Textured PEI (no glue); Smooth PEI REQUIRES glue stick as release agent',
        maxFlow: '~18–21 mm³/s (PETG HF) / ~12–15 mm³/s (Generic)'
      },
      pros: ['Durable, impact-resistant, and water-resistant', 'Prints cleanly on an open-frame A1 with zero enclosure'],
      cons: ['Hygroscopic — absorbs moisture quickly and strings if wet', 'Can permanently fuse to Smooth PEI without glue stick'],
      watchOut: 'Always dry PETG at 60–65 °C for 6–8 hours if you see stringing, blobs, or hear popping at the nozzle. Bambu PETG HF is formulated to print much faster and cleaner than classic PETG.'
    }
  },
  {
    id: 'petg-translucent',
    name: 'PETG Translucent',
    family: 'PETG',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'Clear or tinted tough PETG for light pipes, splash guards, and durable translucent cases.',
    strength: 4,
    heat: '70–80 °C',
    flex: 2,
    ease: 3.5,
    swatches: ['#e0f2fe', '#67e8f9', '#86efac', '#fda4af', '#c4b5fd'],
    finishText: 'Glossy, glass-like translucency when printed slow',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 / 0.6 mm',
    temp: '240–260 °C / 70–80 °C',
    drySpec: '60–65 °C • 6–8 h',
    bestFor: 'Light pipes, tinted organizers, splash guards, durable diffusers',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Unfilled PETG is naturally clearer than PLA and holds up better near warm LEDs or water. With tuned slow speeds and 100% aligned infill, it can achieve surprisingly glass-like optical clarity.',
      a1Settings: {
        nozzleTemp: '250–260 °C',
        bedTemp: '75–80 °C',
        cooling: '0–20% for optical clarity; 40% for general parts',
        plate: 'Textured PEI (frosted bottom) or Smooth PEI + Glue',
        maxFlow: '~10–14 mm³/s'
      },
      pros: ['Higher clarity and heat tolerance than Translucent PLA', 'Water and impact resistant'],
      cons: ['Wet filament turns cloudy with micro-bubbles'],
      watchOut: 'Dry thoroughly before printing! Moisture creates tiny steam bubbles that ruin optical transparency.'
    }
  },
  {
    id: 'petg-matte',
    name: 'PETG Matte',
    family: 'PETG',
    compat: 'ideal',
    compatLabel: 'Ideal (OOTB)',
    summary: 'All the toughness and heat resistance of PETG without the shiny, layer-highlighting gloss.',
    strength: 3.5,
    heat: '70–80 °C',
    flex: 2,
    ease: 3.5,
    swatches: ['#475569', '#1e293b', '#047857', '#d6d3d1', '#b45309'],
    finishText: 'Clean matte functional finish',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm',
    temp: '235–255 °C / 70–80 °C',
    drySpec: '60–65 °C • 6–8 h',
    bestFor: 'Clean electronics enclosures, desk gear, household hardware',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Combines PETG’s functional durability and 75 °C heat resistance with a muted, low-glare surface finish that makes mechanical parts and enclosures look professional.',
      a1Settings: {
        nozzleTemp: '240–255 °C',
        bedTemp: '70–80 °C',
        cooling: '30–50%',
        plate: 'Textured PEI',
        maxFlow: '~14–18 mm³/s'
      },
      pros: ['Hides PETG layer lines and minor artifacts', 'Great balance of looks and everyday toughness'],
      cons: ['Slightly lower impact strength than glossy PETG Basic'],
      watchOut: 'Keep dry in airtight storage when not mounted on the AMS lite.'
    }
  },
  {
    id: 'petg-cf',
    name: 'PETG-CF',
    family: 'PETG',
    compat: 'hardened',
    compatLabel: 'Needs Hardened Nozzle',
    summary: 'The strongest, stiffest functional filament the open-frame A1 can reliably print.',
    strength: 4.5,
    heat: '75–85 °C',
    flex: 1.5,
    ease: 3.5,
    swatches: ['#09090b', '#27272a', '#1e3a5f', '#14532d'],
    finishText: 'Matte textured composite look; hides layers',
    feedPath: 'External Spool ONLY (abrasive)',
    nozzle: 'Hardened Steel 0.4 / 0.6 mm',
    temp: '245–270 °C / 70–80 °C',
    drySpec: '65 °C • 8 h',
    bestFor: 'Structural brackets, tool holders, drone frames, workshop jigs',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'PETG reinforced with chopped carbon fiber dramatically increases stiffness, reduces stringing compared to plain PETG, and raises heat deflection to ~80 °C — making it the top engineering material for the open-frame A1.',
      a1Settings: {
        nozzleTemp: '250–265 °C',
        bedTemp: '75–80 °C',
        cooling: '20–40%',
        plate: 'Textured PEI',
        maxFlow: '~12–15 mm³/s'
      },
      pros: ['Exceptional stiffness + durability without needing an enclosure', 'Less stringy than standard PETG with a stealthy matte finish'],
      cons: ['Abrasive — destroys stock stainless nozzles and wears AMS lite funnels'],
      watchOut: 'Install a Hardened Steel 0.4 mm or 0.6 mm hotend (0.6 mm prevents clogs) and feed from the External Spool.'
    }
  },
  {
    id: 'tpu-95a',
    name: 'TPU 95A / 85A',
    family: 'TPU',
    compat: 'ideal',
    compatLabel: 'Ideal (External Spool)',
    summary: 'Flexible, rubbery filament that bends, compresses, and absorbs heavy impacts.',
    strength: 4,
    heat: '60–75 °C',
    flex: 5,
    ease: 3,
    swatches: ['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#111827'],
    finishText: 'Slightly glossy rubbery texture',
    feedPath: 'External Spool ONLY (Never AMS lite!)',
    nozzle: 'Stainless 0.4 mm',
    temp: '220–240 °C / 35–50 °C',
    drySpec: '55–60 °C • 6–8 h',
    bestFor: 'Phone cases, RC tires, gaskets, anti-vibration feet, bumpers',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Thermoplastic Polyurethane (TPU) is a flexible, virtually indestructible elastomer. Shore hardness 95A feels like a firm skateboard wheel or phone bumper; 85A is softer and squishier. The A1’s direct-drive extruder handles TPU 95A very well.',
      a1Settings: {
        nozzleTemp: '225–235 °C',
        bedTemp: '35–45 °C (low bed temp prevents over-sticking)',
        cooling: '60–100%',
        plate: 'Textured PEI (use glue stick as release barrier if it sticks too hard!)',
        maxFlow: '~3–4 mm³/s (print slowly!)'
      },
      pros: ['Nearly impossible to snap or shatter', 'Amazing layer adhesion and shock absorption'],
      cons: ['Cannot run through the AMS lite (buckles like pushing a wet noodle)', 'Very slow volumetric flow rate'],
      watchOut: 'Disconnect PTFE from AMS lite and feed directly from the External Spool. Dry before printing to eliminate stringing and blobs.'
    }
  },
  {
    id: 'tpu-ams',
    name: 'TPU for AMS (68D / 55D+)',
    family: 'TPU',
    compat: 'ideal',
    compatLabel: 'Ideal (AMS lite OK)',
    summary: 'A firmer, semi-rigid TPU engineered specifically to feed smoothly through the AMS lite.',
    strength: 4,
    heat: '65–75 °C',
    flex: 3.5,
    ease: 4,
    swatches: ['#0ea5e9', '#10b981', '#f43f5e', '#111827', '#e5e7eb'],
    finishText: 'Semi-rigid, tough impact-resistant finish',
    feedPath: 'AMS lite or External',
    nozzle: 'Stainless 0.4 mm',
    temp: '225–240 °C / 35–50 °C',
    drySpec: '60–65 °C • 8 h',
    bestFor: 'Multi-color protective gear, grips, tool sleeves, living hinges',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Bambu Lab’s specially formulated high-Shore-hardness TPU (68D) is stiff enough for the AMS lite gears to push and retract without buckling, enabling multi-color flexible prints on the A1.',
      a1Settings: {
        nozzleTemp: '230–240 °C',
        bedTemp: '40–45 °C',
        cooling: '80–100%',
        plate: 'Textured PEI',
        maxFlow: '~6–9 mm³/s'
      },
      pros: ['True multi-color TPU printing via AMS lite', 'Prints faster and cleaner than soft 95A TPU'],
      cons: ['Firmer than 95A — feels more like a tough sneaker sole than soft rubber'],
      watchOut: 'Dry thoroughly before loading into the AMS lite so retraction stays crisp.'
    }
  },
  {
    id: 'pva-support',
    name: 'PVA / Support for PLA',
    family: 'Support/PVA',
    compat: 'ideal',
    compatLabel: 'Ideal (When Dry)',
    summary: 'Water-soluble PVA or dedicated breakaway interface filament for complex overhangs.',
    strength: 1,
    heat: 'N/A',
    flex: 1,
    ease: 2.5,
    swatches: ['#fef3c7', '#f1f5f9', '#e2e8f0'],
    finishText: 'Support interface only — dissolves in water / snaps clean',
    feedPath: 'AMS lite (Use for Interface Layers Only!)',
    nozzle: 'Stainless 0.4 mm',
    temp: '195–215 °C / 45–60 °C',
    drySpec: '50–55 °C • 8–12 h',
    bestFor: 'Intricate overhangs, hollow internal channels, sculptures',
    storeUrl: 'https://store.bambulab.com/collections/filament',
    details: {
      explanation: 'Dedicated support filaments let you set the Support Top Z-Distance to 0 mm so undersides look as smooth as top layers. Use "Support for PLA" (snaps off cleanly) or PVA (dissolves in warm water). Pro trick: PETG also works as a zero-gap breakaway interface for PLA (and vice versa) because they don’t bond!',
      a1Settings: {
        nozzleTemp: '200–215 °C',
        bedTemp: '55–65 °C (match main model)',
        cooling: '100%',
        plate: 'Textured PEI',
        maxFlow: 'Set "Support/raft interface" ONLY — keep base supports in main PLA'
      },
      pros: ['Glass-smooth overhangs with zero scarring', 'Using only for interface layers saves 90% of expensive support spool'],
      cons: ['PVA absorbs room humidity in hours and turns gummy', 'Increases filament swap time on AMS lite'],
      watchOut: 'Increase flushing volume between PLA and Support/PETG interface (to ~600–800 mm³) so traces of support plastic don’t weaken your main model’s layers!'
    }
  },
  {
    id: 'engineering-enclosed',
    name: 'ABS / ASA / PC / PA (Nylon)',
    family: 'Engineering',
    compat: 'not-recommended',
    compatLabel: 'Not Recommended (Open Frame)',
    summary: 'High-shrinkage engineering plastics. The open-frame A1 lacks a heated chamber, causing warping, bed peeling, and layer splitting.',
    strength: 5,
    heat: '95–120 °C',
    flex: 2,
    ease: 1,
    swatches: ['#111827', '#475569', '#dc2626', '#f8fafc'],
    finishText: 'Requires an enclosed printer (e.g., P1S, X1C, H2D)',
    feedPath: 'Not Recommended on A1',
    nozzle: 'Hardened Steel (for CF/GF)',
    temp: '250–300 °C / 95–110 °C',
    drySpec: '70–85 °C • 8–12 h',
    bestFor: 'Car interiors, permanent outdoor UV hardware, gears, motor mounts',
    storeUrl: 'https://wiki.bambulab.com/en/a1',
    details: {
      explanation: 'ABS, ASA, Polycarbonate (PC), and Nylon (PA) shrink significantly as they cool and emit styrene/VOC fumes. Without a warm enclosed chamber (45–60 °C+), room drafts cool upper layers too fast, causing corners to lift off the plate and tall walls to crack apart.',
      a1Settings: {
        nozzleTemp: '260–290 °C',
        bedTemp: '95–100 °C (A1 bed maxes at 100 °C)',
        cooling: '0–20% (requires enclosure)',
        plate: 'Not officially supported on open-frame A1',
        maxFlow: 'N/A — Use PETG or PETG-CF on A1 instead'
      },
      pros: ['High heat resistance (95–115 °C) and UV stability (ASA)'],
      cons: ['Severe warping & layer delamination on open-frame printers', 'Emits fumes that should be filtered in an enclosed printer', 'Bambu Lab advises against enclosing the A1 due to passive mainboard cooling'],
      watchOut: 'Do NOT put the A1 inside a sealed hot tent enclosure—its mainboard relies on open-air passive cooling and can overheat. Stick to PETG / PETG-CF on the A1.'
    }
  }
];

const FINISHES = [
  { name: 'Matte', swatchClass: 'swatch-matte', examples: 'PLA Matte, PETG Matte', look: 'Velvety, non-reflective surface that hides layer lines & seams.', tip: 'Best for modern decor and bright rooms.' },
  { name: 'Glossy / Satin', swatchClass: 'swatch-glossy', examples: 'PLA Basic, PETG Basic', look: 'Vibrant color with a smooth sheen that highlights crisp geometry.', tip: 'Use 0.12–0.16 mm layers for ultra-smooth curves.' },
  { name: 'Silk Metallic', swatchClass: 'swatch-silk', examples: 'PLA Silk / Silk+', look: 'Liquid-metal mirror finish that pops under directional light.', tip: 'Slow outer walls to 40–60 mm/s for maximum shine.' },
  { name: 'Dual / Tri-Silk', swatchClass: 'swatch-dual-silk', examples: 'Co-extruded Silk PLA', look: 'Shifts between 2–3 colors depending on viewing angle.', tip: 'Align Z-seam to "Back" so color transitions stay crisp.' },
  { name: 'Translucent', swatchClass: 'swatch-translucent', examples: 'PLA / PETG Translucent', look: 'Frosted light-diffusing finish for LEDs and backlit panels.', tip: 'Slow speed + 100% aligned infill for clearest results.' },
  { name: 'Wood-Fill', swatchClass: 'swatch-wood', examples: 'PLA Wood', look: 'Earthy fibrous texture you can lightly sand and stain.', tip: 'Use 0.4 or 0.6 mm nozzle (never 0.2 mm).' },
  { name: 'Marble', swatchClass: 'swatch-marble', examples: 'PLA Marble', look: 'Natural stone look with speckles that disguise layer lines.', tip: 'Looks great even at fast 0.20 mm layer height.' },
  { name: 'Sparkle / Galaxy', swatchClass: 'swatch-sparkle', examples: 'PLA Sparkle', look: 'Embedded glitter flakes that shimmer in dark/rich bases.', tip: 'Fantastic on lamps, vases, and controller stands.' },
  { name: 'Glow-in-Dark', swatchClass: 'swatch-glow', examples: 'PLA Glow', look: 'Charges under UV/sunlight to glow bright in the dark.', tip: 'Hardened Steel nozzle + External Spool only!' },
  { name: 'Carbon Fiber', swatchClass: 'swatch-cf', examples: 'PLA-CF, PETG-CF', look: 'Stealthy micro-textured matte where layers vanish.', tip: 'Hardened Steel 0.4/0.6 mm nozzle required.' }
];

const PRODUCTS = [
  { category: 'Toys & Figurines', icon: '🧸', examples: 'Articulated dragons, tabletop minis, busts, collectibles', best: 'PLA Basic / Matte / Silk', alt: 'PLA Marble or Wood', nozzle: '0.4 mm (0.2 mm for minis)', settings: '2–3 walls • 10–15% Gyroid infill', tip: 'For Silk PLA dragons, drop Outer Wall speed to 50 mm/s for mirror-bright scales.' },
  { category: 'Home & Organization', icon: '🗄️', examples: 'Gridfinity bins, wall hooks, drawer dividers, cable clips', best: 'PETG Basic / HF', alt: 'PLA Matte (low load)', nozzle: '0.4 mm (0.6 mm for large bins)', settings: '3–4 walls • 15–20% Gyroid', tip: 'Use PETG for hooks and springy clips—PLA creeps and snaps under constant load.' },
  { category: 'Kitchen, Bath & Planters', icon: '🪴', examples: 'Plant pots, watering cans, soap dishes, shower caddies', best: 'PETG Basic / Translucent', alt: 'PLA Matte (dry decor only)', nozzle: '0.4 mm or 0.6 mm', settings: '4 walls • 0.16 mm layers for watertightness', tip: 'Dry PETG at 60–65 °C first so layers fuse smoothly without pinholes or stringing.' },
  { category: 'Tech & Desk Gear', icon: '🎧', examples: 'Phone stands, headphone mounts, controller docks, SSD trays', best: 'PLA Matte or PETG Matte', alt: 'PLA-CF (stealth look)', nozzle: '0.4 mm', settings: '3 walls • 15% Gyroid', tip: 'Use PLA-CF or PLA Matte for a sleek, non-glossy finish that matches modern desk hardware.' },
  { category: 'Flexible & Protective', icon: '🛡️', examples: 'Phone cases, RC tires, gaskets, anti-vibration feet, bumpers', best: 'TPU 95A / 85A', alt: 'TPU for AMS (stiffer)', nozzle: '0.4 mm Stainless', settings: '2–3 walls • 10–25% Gyroid (controls squish)', tip: 'Load soft TPU 95A from the External Spool only—never through the AMS lite!' },
  { category: 'Rigid Brackets & Jigs', icon: '🔧', examples: 'Camera mounts, drone frames, router jigs, stiff brackets', best: 'PETG-CF / PLA-CF', alt: 'PETG Basic (4–5 walls)', nozzle: '0.4 / 0.6 mm Hardened', settings: '4–5 walls • 25–35% Gyroid', tip: 'Wall count adds way more strength than high infill! Swap to a Hardened Steel nozzle first.' },
  { category: 'Lamps & Lithophanes', icon: '💡', examples: 'LED lamp shades, lithophane photos, backlit signs', best: 'PLA Basic White / Translucent', alt: 'PETG Translucent', nozzle: '0.4 mm (0.2 mm for lithos)', settings: '100% infill for lithos • Vase mode for shades', tip: 'Bambu’s LED Lamp Kit 001 pairs seamlessly with PLA Matte/Translucent shades on MakerWorld.' },
  { category: 'Complex Overhangs', icon: '🏛️', examples: 'Intricate sculptures, hollow channels, multi-part models', best: 'PLA + Support for PLA / PVA', alt: 'PLA + PETG interface trick', nozzle: '0.4 mm', settings: 'Interface layers ONLY • 0 mm Top Z-distance', tip: 'Set flushing volume to 600–800 mm³ when mixing PLA and PETG/Support so layers stay strong.' },
  { category: 'Car / High-Heat Warning', icon: '⚠️', examples: 'Dashboard mounts, outdoor sun brackets, engine bay parts', best: 'ASA / ABS (Needs Enclosure)', alt: 'PETG (mild shade <70 °C only)', nozzle: 'N/A on open-frame A1', settings: 'Not recommended on A1', tip: 'Car interiors exceed 70 °C in summer—PLA melts and PETG can droop. Use an enclosed printer for ASA/ABS.' }
];

const SPOOL_CHECKLIST = [
  { id: 'temp-tower', title: '1. Temperature Tower', desc: 'Find the cleanest balance of gloss, minimal stringing, and strong bridging (especially for third-party PETG).' },
  { id: 'retraction', title: '2. Stringing / Retraction Test', desc: 'Verify crisp travel moves without wispy hairs (A1 direct drive typically uses 0.8–1.4 mm retraction).' },
  { id: 'first-layer', title: '3. First-Layer Single-Sheet Test', desc: 'Check for smooth, fused lines with zero gaps or rough nozzle dragging across the bed.' },
  { id: 'bambu-cal', title: '4. Flow Dynamics & Flow Rate (Bambu Studio)', desc: 'Run built-in Calibration tab tests to sharpen corners and eliminate top-surface over-extrusion.' },
  { id: 'benchy', title: '5. 3DBenchy / Tolerance Test', desc: 'Final all-round check for overhangs, cooling, hull smoothness, and 0.2 mm clearance fit.' }
];

const MAINTENANCE_GUIDES = [
  {
    id: 'pei-plate',
    title: '1. Cleaning the Textured PEI Build Plate',
    freq: 'Weekly / Anytime first layers stop sticking',
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance',
    warning: 'Never touch the printing surface with bare fingers—invisible skin oils are the #1 cause of detached prints. Avoid acetone!',
    steps: [
      'Let the heatbed cool completely, then lift the magnetic plate off by holding only the outer edges.',
      'Rinse under warm running water and apply 2–3 drops of plain, unscented dish soap (no aloe or hand moisturizers).',
      'Scrub gently in circular motions with a dedicated clean sponge or microfiber cloth to strip oils and PETG residue.',
      'Rinse thoroughly with warm water until zero soap slickness remains.',
      'Pat dry with a lint-free towel or paper towel and snap it back onto the A1 magnetic bed.',
      'Pro note: Don’t rely only on Isopropyl Alcohol (IPA) — IPA smears finger grease around rather than washing it off.'
    ]
  },
  {
    id: 'lubricate-axes',
    title: '2. Lubricating X, Y & Z Axes (Oil vs. Grease)',
    freq: 'X/Y Rails: Monthly • Z Lead Screws: Every 3 Months',
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance',
    warning: 'NEVER use WD-40! Use thin Lubricating Oil ONLY on X & Y linear rails (Bambu prohibits grease on X/Y). Use thick Lubricating Grease on the Z-axis lead screws.',
    steps: [
      'Power off the A1 before wiping moving metal surfaces.',
      'Use a lint-free cloth to wipe off old dark oil, dust, and debris from the X-axis linear rail, Y-axis guide rails (under the bed), and Z-axis lead screws.',
      'X & Y Linear Rails (OIL ONLY): Apply a few small drops of Lubricating Oil along the metal rail grooves. Gently slide the toolhead and bed back and forth 3–5 times to coat the bearings evenly.',
      'Z-Axis Lead Screws (GREASE): Every ~3 months, apply a thin vertical bead of Lubricating Grease along the threaded rods. Power on and home/move Z up & down via touchscreen to spread it.',
      'Apply 1 tiny drop of oil to noisy idler pulleys if you hear chirping. Wipe away any excess drips so dust does not clump.'
    ]
  },
  {
    id: 'nozzle-sock',
    title: '3. Cleaning the Nozzle, Silicone Sock & Wiper Pad',
    freq: 'Every ~100 Hours / After stringy PETG prints',
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance',
    warning: 'Wait until the hotend is completely cool before pulling off the rubber silicone sock.',
    steps: [
      'Inspect the black silicone sock around the hotend—ensure it sits flush, has no rips, and no hidden plastic blob underneath.',
      'If hardened plastic clings to the nozzle tip, heat the nozzle to 180–200 °C via the screen.',
      'Carefully wipe the nozzle tip with a folded dry paper towel or gently brush with a brass brush (keep clear of wires behind the sock).',
      'Inspect the rubber nozzle wiper pad on the rear-left bed tab and clear off stuck purge strings; replace if torn.'
    ]
  },
  {
    id: 'extruder-cutter-ams',
    title: '4. Extruder Gears, Filament Cutter & AMS lite Care',
    freq: 'Monthly • PTFE Tubes: Replace every ~2 Months',
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance',
    warning: 'Unload all filament completely and power off the printer before removing the front toolhead cover.',
    steps: [
      'Pop off the magnetic front toolhead cover and blow/brush fine filament dust out of the yellow/steel extruder gear teeth.',
      'Check the Filament Cutter Blade on the left side of the toolhead: if unloaded filament ends look crushed or frayed instead of a clean flat cut, install a spare blade.',
      'Inspect the 4-in-1 AMS Filament Hub above the toolhead for plastic shavings and verify it clicks down firmly.',
      'Check all 4 AMS lite PTFE tubes for internal wear or cloudy grooves (especially after matte/wood/CF) and replace every ~2 months under regular use.',
      'Check the 3 gripper claws on each AMS lite rotary spool holder to ensure smooth spring retraction.'
    ]
  },
  {
    id: 'belts-fans',
    title: '5. Belt Tension, Cooling Fans & Dusting',
    freq: 'Monthly / After moving the printer',
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance',
    warning: 'Keep the ventilation slots under the A1 base completely clear—the mainboard is passively cooled!',
    steps: [
      'Wipe dust off the gantry, touchscreen, part-cooling fan ducts, and hotend fan blades using a dry microfiber cloth or soft brush.',
      'Vacuum or sweep stray filament purges from under the heatbed so scraps cannot jam the Y-axis belt or rail.',
      'Check X and Y black toothed belts for fraying or slack. If you see ringing or layer shifts, follow the official A1 Belt Tensioning procedure and run Vibration Compensation.'
    ]
  }
];

const MAINT_CHECKLIST = [
  { id: 'wash-pei', title: 'Wash Textured PEI Plate (Warm Water & Dish Soap)', freq: 'Weekly' },
  { id: 'clear-chute', title: 'Clear Purge Wiper & Scrap Filament Under Bed', freq: 'Every few prints' },
  { id: 'oil-xy', title: 'Clean & Oil X & Y Linear Rails (Oil Only)', freq: 'Monthly' },
  { id: 'grease-z', title: 'Grease Z-Axis Lead Screws (Lubricating Grease)', freq: 'Every 3 Months' },
  { id: 'nozzle-sock', title: 'Inspect Silicone Sock, Nozzle Tip & Wiper Pad', freq: 'Weekly / Monthly' },
  { id: 'extruder-cutter', title: 'Brush Extruder Gears & Check Filament Cutter Blade', freq: 'Monthly' },
  { id: 'ams-ptfe', title: 'Inspect AMS lite Funnels, 4-in-1 Hub & PTFE Tubes', freq: 'Every 1–2 Months' },
  { id: 'fans-belts', title: 'Dust Cooling Fans, Base Vents & Check Belts', freq: 'Monthly' }
];

const TROUBLESHOOTING_GUIDES = [
  {
    icon: '📄',
    symptom: 'First Layer Won’t Stick / Corners Warping',
    severity: 'Most Common',
    causes: 'Skin oils on PEI plate, cool room drafts, wrong plate selected in Bambu Studio, or bed temp too low.',
    fixes: [
      'Wash the Textured PEI plate with warm water and plain dish soap (skip IPA-only wiping).',
      'Verify the exact plate type ("Textured PEI Plate") is selected in Bambu Studio.',
      'Add a 5 mm Outer Brim for tall, narrow, or sharp-cornered parts.',
      'Keep the A1 away from open windows, AC vents, or ceiling fans.'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/troubleshooting'
  },
  {
    icon: '🌋',
    symptom: 'Hotend Clog or "Blob of Death" (Clumping)',
    severity: 'Critical Fix',
    causes: 'Print detached early and stuck to nozzle, heat creep, or abrasive particles in a 0.2 mm nozzle.',
    fixes: [
      'Raise Z-axis and move the bed forward for room to work.',
      'Enable Maintenance Mode on the A1 screen and heat nozzle to ~250 °C (for PLA) to soften the blob.',
      'Wearing heat-safe gloves, peel softened plastic gently with flat tweezers — NEVER yank cold or pull thin heater wires!',
      'For internal clogs, do a Cold Pull or use the unclogging pin tool while heated.'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/troubleshooting'
  },
  {
    icon: '🕸️',
    symptom: 'Heavy Stringing, Popping Sounds or Rough Surface',
    severity: 'Filament Issue',
    causes: 'Wet filament (extremely common with PETG, TPU, and PVA—even straight out of a factory bag!).',
    fixes: [
      'Dry the spool in a filament dryer (PETG: 60–65 °C for 6–8 h; TPU: 55–60 °C for 6–8 h).',
      'Lower nozzle temperature by 5–10 °C if strings persist after drying.',
      'Store unused spools in airtight boxes with fresh silica desiccant (<20% RH).'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/troubleshooting'
  },
  {
    icon: '🔄',
    symptom: 'AMS lite Feeding, Retraction or Tangle Errors',
    severity: 'AMS lite',
    causes: 'Tight PTFE tube bends, worn PTFE friction, debris in the 4-in-1 hub, or crossed loops on the spool.',
    fixes: [
      'Check that PTFE tubes curve smoothly without sharp kinks when the X-gantry rises to the top.',
      'Unclip and blow out the 4-in-1 Filament Hub above the toolhead.',
      'Check the spool for a crossed/tangled loop and verify cardboard spools grip the 3 rotary claws.',
      'Cut filament tip at a clean 45° angle before reloading.'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/troubleshooting'
  },
  {
    icon: '🔒',
    symptom: 'Quick-Swap Hotend Stuck in Toolhead',
    severity: 'Quick Trick',
    causes: 'Cooled residual plastic glued the back of the hotend to the heater block.',
    fixes: [
      'Do NOT pry it cold with metal tools—you can crack the ceramic heater!',
      'Heat the nozzle to ~200–220 °C via the touchscreen.',
      'Use pliers or heat-resistant gloves to unclip the metal latch and slide the hotend out smoothly.'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/maintenance'
  },
  {
    icon: '📐',
    symptom: 'Layer Shifting, Ringing or Ghosting Lines',
    severity: 'Mechanical',
    causes: 'Wobbly desk, loose belts, nozzle hitting curled overhangs (Grid infill!), or stray scraps under bed.',
    fixes: [
      'Switch infill from "Grid" (nozzle crosses & hits ridges!) to "Gyroid" or "Cross Hatch"!',
      'Check under the bed for stray filament purges blocking the Y-axis rail.',
      'Place the A1 on a solid, non-wobbling surface and re-run Vibration Compensation calibration.'
    ],
    wikiUrl: 'https://wiki.bambulab.com/en/a1/troubleshooting'
  }
];

const PRO_TIPS = [
  { icon: '🌀', title: 'Ditch Grid Infill — Use Gyroid', body: 'Default Grid infill crosses itself on the same layer, causing the A1 nozzle to scrape and knock tall prints loose. Switch to <strong>Gyroid</strong> or <strong>Cross Hatch</strong> for quiet, rock-solid prints.' },
  { icon: '♻️', title: 'Cut AMS Poop Waste by 40%+', body: 'In Bambu Studio, click <strong>Flushing Volumes</strong> and lower the multiplier from <code>1.0</code> to <code>0.6–0.7</code> (keep 0.9+ for Black→White). Also enable <strong>Flush into objects’ infill</strong>!' },
  { icon: '🧱', title: 'Walls Beat Infill for Strength', body: 'Want a stronger bracket? Increase <strong>Wall Loops from 2 to 4</strong> instead of cranking infill to 80%. More walls give dramatically higher bending strength with less filament and time.' },
  { icon: '🌳', title: 'Use Tree (Auto) Supports', body: 'Organic <strong>Tree Supports</strong> use less filament, print faster, and pop off far cleaner than classic Grid supports—especially on figurines and curved overhangs.' },
  { icon: '✨', title: 'Variable Layer Height for Curves', body: 'Select your model in Bambu Studio and click the <strong>Variable Layer Height</strong> icon to automatically use thin 0.08 mm layers on rounded tops while keeping flat sides fast at 0.20 mm.' },
  { icon: '🤝', title: 'Zero-Gap PLA/PETG Support Trick', body: 'PLA and PETG do not stick to each other! With an AMS lite, use PETG purely as the <strong>Support Interface</strong> for a PLA model (0 mm Top Z-distance) for glass-smooth undersides.' }
];

const ACCESSORIES = [
  {
    name: '0.4 mm & 0.6 mm Hardened Steel Quick-Swap Hotends',
    tier: 'maintenance',
    tierLabel: 'Maintenance Critical',
    icon: '⚡',
    what: 'Official wear-resistant steel A1-series hotends that clip in magnetically in ~30 seconds.',
    maintenanceImportance: 'Protects print precision when using abrasive filaments (PLA-CF, PETG-CF, Glow, Wood). Standard stainless nozzles wear wide quickly, causing under-extrusion and messy layers.',
    steps: [
      'Let the hotend cool completely (or heat to 200 °C only if stuck with melted plastic).',
      'Pull off the black silicone sock, unclip the metal retaining latch, and slide out the stock hotend.',
      'Slide in the hardened steel hotend, snap the latch shut, replace the sock, and update the nozzle setting on the A1 screen & Bambu Studio.'
    ],
    tip: 'Get the 0.6 mm Hardened Steel hotend if you print lots of CF, Wood, or large functional bins—almost zero clogs and faster prints.',
    officialUrl: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    officialLabel: 'Official A1 Hotends ↗'
  },
  {
    name: 'Lubricating Oil & Lubricating Grease Kit',
    tier: 'maintenance',
    tierLabel: 'Maintenance Critical',
    icon: '🛢️',
    what: 'Dedicated thin lubricating oil (for linear rails) and thick PTFE/lithium grease (for Z lead screws).',
    maintenanceImportance: 'Prevents metal-on-metal wear on the X/Y linear bearings, keeps the A1 whisper-quiet, and clears the printer’s built-in periodic lubrication reminders.',
    steps: [
      'Always wipe old dark residue off the rails and lead screws with a lint-free cloth first.',
      'Apply Lubricating OIL ONLY to the X-axis and Y-axis linear rails (never grease!).',
      'Apply Lubricating GREASE ONLY to the vertical Z-axis threaded lead screws every ~3 months.'
    ],
    tip: 'When the starter packets run out, Bambu official lubricant or Super Lube 51004 (oil) + 21030 (grease) are the gold standard.',
    officialUrl: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    officialLabel: 'Official Maintenance Kits ↗'
  },
  {
    name: 'Spare Silicone Socks, Cutter Blades & PTFE Tubes',
    tier: 'maintenance',
    tierLabel: 'Maintenance Critical',
    icon: '🩹',
    what: 'Low-cost official wear-item spares: hotend silicone socks, filament cutter blades, nozzle wiper pads, and PTFE tubes.',
    maintenanceImportance: 'These are the 4 consumable parts that actually wear out on an A1. Keeping spares on hand turns a 2-week downtime wait into a 2-minute swap.',
    steps: [
      'Swap the Filament Cutter Blade whenever unloaded tips look pinched/frayed instead of a razor-clean cut.',
      'Replace AMS lite PTFE tubes every ~2 months if feeding feels draggy or tubes look worn.',
      'Replace torn silicone socks immediately—printing without a sock causes temperature swings and cooling fan errors.'
    ],
    tip: 'Order a small bundle of these with your next filament order so you save on shipping and never get stuck mid-project.',
    officialUrl: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    officialLabel: 'Official A1 Spare Parts ↗'
  },
  {
    name: 'Extra Build Plates (Smooth PEI / Cool SuperTack)',
    tier: 'maintenance',
    tierLabel: 'Maintenance Critical',
    icon: '🧱',
    what: 'Additional 256 × 256 mm magnetic spring-steel build plates for the A1.',
    maintenanceImportance: 'Lets you swap plates instantly while a finished print cools (preventing warping from peeling hot) and keeps a dedicated plate for PETG/TPU vs PLA.',
    steps: [
      'Use Textured PEI for everyday PLA, PETG, and TPU (no glue needed).',
      'Use Smooth PEI for mirror-flat bottoms (always apply thin glue stick before PETG/TPU!).',
      'Use Bambu Cool Plate SuperTack for ultra-strong PLA/PETG grip at low 35–45 °C bed temps.'
    ],
    tip: 'Remember to switch the selected Plate Type in Bambu Studio whenever you swap plates so bed temps adjust automatically.',
    officialUrl: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    officialLabel: 'Official A1 Build Plates ↗'
  },
  {
    name: 'Flush Wire Cutters',
    tier: 'must',
    tierLabel: 'Day-1 Essential',
    icon: '✂️',
    what: 'Small spring-loaded snips with one completely flat cutting face.',
    maintenanceImportance: 'Clean 45° angled filament tips prevent snagging inside the AMS lite feeder gears, PTFE connectors, and extruder.',
    steps: [
      'Snip every filament end at a 45° angle before inserting into the AMS lite or external feed.',
      'Hold the flat side flush against prints to trim stray support nubs cleanly.',
      'Keep strictly for plastic filament—never cut metal wire or screws.'
    ],
    tip: 'Always hold the loose filament end when clipping so it doesn’t snap back and tangle on the spool!'
  },
  {
    name: 'Plastic Scraper + Plain Dish Soap & Microfiber',
    tier: 'must',
    tierLabel: 'Day-1 Essential',
    icon: '🧼',
    what: 'A plastic-blade scraper (or Bambu’s included scraper blade in a printed handle) plus plain unscented dish soap and lint-free cloth.',
    maintenanceImportance: 'Protects your Textured PEI coating from metal gouges while keeping the build plate 100% free of adhesion-killing skin oils.',
    steps: [
      'Wait for the bed to cool, flex the magnetic plate gently, and slide the plastic scraper flat to lift thin brims or purge lines.',
      'Wash the plate weekly in warm water + plain dish soap, rinse thoroughly, and dry with microfiber.',
      'Use a dry microfiber cloth to wipe dust off the A1 gantry and screen.'
    ],
    tip: 'Avoid hand soaps with aloe or moisturizers—they leave an invisible slick layer that ruins first-layer grip.'
  },
  {
    name: 'Filament Dryer Box (55–65 °C)',
    tier: 'recommended',
    tierLabel: 'Workflow Upgrade',
    icon: '🔥',
    what: 'A heated drying chamber (like Sunlu S2/S4, Creality Space Pi, or Polymaker PolyDryer) that bakes moisture out of spools.',
    maintenanceImportance: 'Wet filament causes steam bubbles, nozzle clogs, brittle snapping inside PTFE tubes, and heavy stringing on PETG/TPU/PVA.',
    steps: [
      'Dry PLA at 50–55 °C (4–6 h), PETG at 60–65 °C (6–8 h), and TPU at 55–60 °C (6–8 h).',
      'Ensure the vent is slightly open or fan is running so moist air escapes.',
      'Move dried spools immediately into airtight storage boxes.'
    ],
    tip: 'Even brand-new vacuum-sealed PETG spools often arrive damp from the factory—a dryer is the #1 quality upgrade for an A1.'
  },
  {
    name: 'Airtight Storage Boxes, Desiccant & Hygrometers',
    tier: 'recommended',
    tierLabel: 'Workflow Upgrade',
    icon: '📦',
    what: '4L airtight cereal containers or vacuum bags paired with rechargeable silica gel beads and mini digital hygrometers.',
    maintenanceImportance: 'Because the A1’s AMS lite is open air, airtight storage stops spools from absorbing room humidity between prints.',
    steps: [
      'Drop a desiccant pouch or printed silica pod plus a mini hygrometer into each container.',
      'Aim for under 20% RH for PETG, TPU, and PVA.',
      'Recharge color-changing silica beads in your filament dryer when they turn green/pink.'
    ],
    tip: 'Pair with Reusable Bambu Spools so you can buy cheaper Bambu Refills (lock the two spool halves BEFORE cutting the refill straps!).',
    officialUrl: 'https://store.bambulab.com/collections/filament',
    officialLabel: 'Bambu Reusable Spools ↗'
  },
  {
    name: 'Deburring Tool & Needle-Nose Pliers',
    tier: 'recommended',
    tierLabel: 'Workflow Upgrade',
    icon: '🖊️',
    what: 'A swivel-blade deburring pen and long tapered pliers.',
    maintenanceImportance: 'Removes sharp brim edges cleanly in one pass and pulls tree supports out of tight cavities without snapping delicate parts.',
    steps: [
      'Glide the deburring blade lightly along the bottom edge of a brimmed print to shave off a clean ribbon.',
      'Use needle-nose pliers to wiggle support bases side-to-side rather than yanking straight up.',
      'Great for grabbing warm purge ooze off the nozzle tip safely.'
    ],
    tip: 'Let the sharp deburring blade do the work with feather-light pressure.'
  },
  {
    name: 'Purge Bin ("Poop Bucket") & Deflector',
    tier: 'printable',
    tierLabel: '3D-Printable Add-on',
    icon: '🗑️',
    what: 'A free 3D-printable catch bin that sits beside the left side of the A1 gantry.',
    maintenanceImportance: 'Stops ejected filament purges from flying across your desk or bouncing underneath the heatbed where they can jam the Y-axis rail and belt!',
    steps: [
      'Search "A1 Poop Bucket" or "A1 Purge Deflector" on MakerWorld.',
      'Print in PLA Basic or PETG (~100–150 g) as one of your very first prints.',
      'Empty regularly during large multi-color AMS lite prints so purges never back up into the wiper.'
    ],
    tip: 'Print a version with a deflector lip so fast-flung purges drop straight down into the bucket.',
    officialUrl: 'https://makerworld.com/',
    officialLabel: 'Find on MakerWorld ↗'
  },
  {
    name: 'AMS lite Top Mount & Z-Axis Stiffeners',
    tier: 'printable',
    tierLabel: '3D-Printable Add-on',
    icon: '🏗️',
    what: 'Official Bambu-designed printable top-mount bracket that moves the AMS lite onto the top of the A1 gantry (uses official Top Mount Screws Kit).',
    maintenanceImportance: 'Cuts your desk footprint in half and gives PTFE tubes a smooth, gravity-assisted curve—includes rear Z-stiffeners to prevent gantry wobble.',
    steps: [
      'Grab the official Bambu Lab A1 AMS lite Top Mount Screws Kit.',
      'Print the official top-mount parts and Z-axis stiffeners in PETG or PLA (4+ walls for strength).',
      'Re-run Vibration Compensation calibration after mounting the AMS lite on top!'
    ],
    tip: 'Always install the rear Z-axis stiffener legs when top-mounting to keep tall prints crisp.',
    officialUrl: 'https://store.bambulab.com/collections/accessories-for-a1-series',
    officialLabel: 'Top Mount Screws Kit ↗'
  },
  {
    name: 'PTFE Cable Spine, Nozzle Box & Spool Clips',
    tier: 'printable',
    tierLabel: '3D-Printable Add-on',
    icon: '🧩',
    what: 'A trio of quick, high-value printable upgrades: toolhead cable strain relief, magnetic quick-swap nozzle storage case, and snap-on filament spool clips.',
    maintenanceImportance: 'Cable strain relief prevents premature USB-C/toolhead cable fatigue; nozzle boxes protect delicate hotend tips; spool clips eliminate mid-print tangles.',
    steps: [
      'Print a toolhead cable/PTFE clip guide to keep the black toolhead cable arcing smoothly.',
      'Print a labeled A1 Hotend Storage Case (0.2 / 0.4 / 0.6 / 0.8 mm) so you never mix up stainless vs hardened nozzles.',
      'Print 10–15 filament clips in PETG and snap one onto every unloaded spool.'
    ],
    tip: 'Color-code your nozzle case labels (e.g., Green = Stainless, Amber = Hardened Steel) for instant swaps.',
    officialUrl: 'https://makerworld.com/',
    officialLabel: 'Browse A1 Upgrades ↗'
  }
];

const FINDER_GOALS = {
  decorative: {
    badge: 'Ideal on Bambu Lab A1',
    badgeClass: 'bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border-emerald-500/35',
    primary: 'PLA Basic, PLA Matte, or PLA Silk',
    alt: 'PLA Marble / Wood / Sparkle',
    nozzle: '0.4 mm Stainless (0.2 mm for tiny minis)',
    plate: 'Textured PEI or Smooth PEI (no glue)',
    feed: 'AMS lite or External Spool',
    why: 'PLA delivers the crispest detail, fastest print speeds, widest color palette, and zero warping on the open-frame A1.',
    tip: 'Choose PLA Matte to hide layer lines effortlessly, or PLA Silk with 50 mm/s outer walls for a liquid-metal sheen.'
  },
  strong: {
    badge: 'Ideal on Bambu Lab A1',
    badgeClass: 'bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border-emerald-500/35',
    primary: 'PETG Basic / PETG HF (or PETG Matte)',
    alt: 'PLA+ (if strictly indoor & cool)',
    nozzle: '0.4 mm or 0.6 mm',
    plate: 'Textured PEI (no glue) / Smooth PEI + Glue',
    feed: 'AMS lite or External Spool',
    why: 'Unlike brittle PLA, PETG flexes slightly under load, absorbs impacts, and handles temperatures up to ~75 °C.',
    tip: 'Dry your PETG at 60–65 °C for 6–8 hours first, and use 3–4 Wall Loops with Gyroid infill for maximum strength.'
  },
  rigid: {
    badge: 'Needs Hardened Steel Nozzle',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35',
    primary: 'PETG-CF (or PLA-CF for cool indoor jigs)',
    alt: 'PETG Basic with 5 wall loops',
    nozzle: 'Hardened Steel 0.4 mm or 0.6 mm',
    plate: 'Textured PEI',
    feed: 'External Spool (PETG-CF) / AMS lite OK (PLA-CF)',
    why: 'Carbon-fiber reinforcement dramatically increases stiffness, prevents bending under load, and produces a stealthy matte finish where layer lines disappear.',
    tip: 'A 0.6 mm Hardened Steel hotend prints CF filaments faster and practically eliminates nozzle clogs.'
  },
  water: {
    badge: 'Ideal on Bambu Lab A1',
    badgeClass: 'bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border-emerald-500/35',
    primary: 'PETG Basic / PETG Translucent',
    alt: 'TPU 95A (for flexible seals & gaskets)',
    nozzle: '0.4 mm or 0.6 mm',
    plate: 'Textured PEI',
    feed: 'AMS lite or External Spool',
    why: 'PETG resists water, bathroom steam, mild soaps, and garden humidity without softening or warping.',
    tip: 'For watertight planters or vases, use 4 wall loops, 0.16 mm layer height, and freshly dried PETG.'
  },
  flexible: {
    badge: 'Ideal on Bambu Lab A1',
    badgeClass: 'bg-emerald-500/15 text-bambu-700 dark:text-emerald-300 border-emerald-500/35',
    primary: 'TPU 95A / 85A',
    alt: 'Bambu TPU for AMS (stiffer, multi-color OK)',
    nozzle: '0.4 mm Stainless',
    plate: 'Textured PEI (bed 35–45 °C; glue if too sticky)',
    feed: 'External Spool ONLY (for soft 95A/85A)',
    why: 'The A1’s direct-drive extruder handles flexible TPU reliably for virtually indestructible phone bumpers, gaskets, and RC tires.',
    tip: 'Never load soft TPU 95A into the AMS lite—feed from the External Spool and dry at 55–60 °C before printing.'
  },
  heat: {
    badge: 'Warning: Enclosed Printer Needed',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35',
    primary: 'ASA or ABS (Not Recommended on A1)',
    alt: 'PETG / PETG-CF (only if shaded & <75 °C)',
    nozzle: 'N/A on open-frame A1',
    plate: 'Requires Heated/Enclosed Chamber',
    feed: 'Enclosed Printer (e.g. P1S / X1C / H2D)',
    why: 'Hot car dashboards easily exceed 75–85 °C, melting PLA and drooping PETG. ASA/ABS resist ~100 °C and UV light, but warp and crack on the open-frame A1.',
    tip: 'Do not seal the A1 in a hot enclosure (its mainboard is passively cooled). For occasional car parts, try white PETG-CF in shaded spots, or use an enclosed printer.'
  }
};
