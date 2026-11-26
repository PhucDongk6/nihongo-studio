window.RADICAL_ART = (() => {
  const S = 'stroke="#F5F5F7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const V = 'stroke="#8B1E2B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const VF = 'fill="#8B1E2B"';
  const SF = 'fill="#F5F5F7"';

  const ICONS = {
    one: `<line x1="20" y1="60" x2="100" y2="60" ${S}/><circle cx="60" cy="60" r="5" ${VF}/>`,
    line_v: `<line x1="60" y1="18" x2="60" y2="102" ${S}/><circle cx="60" cy="36" r="4" ${VF}/><circle cx="60" cy="84" r="4" ${VF}/>`,
    dot: `<path d="M60 88 V54" ${S}/><path d="M44 88 H76" ${S}/><path d="M60 24 C50 38 52 50 60 50 C68 50 70 38 60 24 Z" ${VF}/>`,
    slash: `<path d="M80 22 Q56 62 32 96" ${S}/><path d="M74 30 L84 20" ${V}/>`,
    sprout_bend: `<path d="M22 92 H98" stroke="#71717A" stroke-width="2.2"/><path d="M40 92 C40 68 78 68 76 44 C75 30 58 26 52 34" ${S}/><circle cx="52" cy="34" r="5" ${VF}/>`,
    hook: `<path d="M64 20 V88 C64 98 50 98 44 88" ${S}/><circle cx="44" cy="88" r="4.5" ${VF}/>`,
    two: `<line x1="30" y1="42" x2="90" y2="42" ${V}/><line x1="20" y1="78" x2="100" y2="78" ${S}/>`,
    lid: `<circle cx="60" cy="32" r="5" ${VF}/><line x1="24" y1="50" x2="96" y2="50" ${S}/><path d="M32 52 V88 H88 V52" stroke="#71717A" stroke-width="2.2" fill="none" stroke-dasharray="4 4"/>`,
    person: `<circle cx="58" cy="26" r="9" ${V}/><path d="M58 36 L34 94" ${S}/><path d="M50 56 L84 94" ${S}/>`,
    legs: `<circle cx="60" cy="24" r="8" stroke="#71717A" stroke-width="2.4" fill="none"/><path d="M48 44 L40 92" ${S}/><path d="M70 44 V86 C70 94 86 94 90 82" ${V}/>`,
    enter: `<path d="M64 28 L30 92" ${S}/><path d="M54 48 L88 92" ${S}/><path d="M22 24 H98" stroke="#71717A" stroke-width="2.2" stroke-dasharray="5 4"/>`,
    eight: `<path d="M48 30 L26 90" ${S}/><path d="M72 30 L94 90" ${S}/><path d="M55 60 H65" ${V}/>`,
    frame: `<path d="M26 94 V28 H94 V94" ${S}/><rect x="44" y="48" width="32" height="28" rx="3" stroke="#8B1E2B" stroke-width="2.2" fill="none" stroke-dasharray="4 3"/>`,
    cover: `<path d="M24 44 L30 30 H90 L96 44" ${S}/><rect x="40" y="54" width="40" height="34" rx="4" ${V}/>`,
    ice: `<polygon points="44,24 54,42 34,42" ${V}/><polygon points="74,48 86,70 62,70" ${S}/><polygon points="46,66 58,90 34,90" ${S}/>`,
    table: `<path d="M24 38 H96" ${S}/><path d="M36 38 L28 92" ${S}/><path d="M84 38 L92 92" ${S}/><rect x="44" y="28" width="32" height="6" rx="2" ${VF}/>`,
    pit: `<path d="M24 36 V88 H96 V36" ${S}/><path d="M46 62 L60 76 L74 62" ${V}/>`,
    knife: `<path d="M32 32 H86 C86 68 80 86 66 94" ${S}/><path d="M56 32 Q48 64 28 88" ${S}/><line x1="68" y1="22" x2="68" y2="32" ${V}/>`,
    power: `<path d="M28 84 C36 60 44 44 64 42 C82 40 90 54 84 74 C78 88 64 90 56 80" ${S}/><path d="M58 26 L44 86" ${V}/>`,
    wrap: `<path d="M44 24 C34 40 28 54 24 64" ${S}/><path d="M36 42 H86 C86 72 80 90 66 94" ${S}/><circle cx="56" cy="68" r="10" ${V}/>`,
    spoon: `<ellipse cx="44" cy="40" rx="14" ry="18" ${V}/><path d="M52 54 L86 90" ${S}/>`,
    box_side: `<path d="M90 30 H30 V90 H90" ${S}/><circle cx="60" cy="60" r="11" ${V}/>`,
    hide: `<path d="M86 30 H32 V90 H88" ${S}/><path d="M52 50 L68 70 M68 50 L52 70" ${V}/>`,
    ten: `<line x1="22" y1="60" x2="98" y2="60" ${S}/><line x1="60" y1="22" x2="60" y2="98" ${S}/><circle cx="60" cy="60" r="5" ${VF}/>`,
    divine: `<ellipse cx="60" cy="62" rx="26" ry="34" stroke="#71717A" stroke-width="2.2" fill="none"/><path d="M56 28 V92 M56 56 L78 68" ${V}/>`,
    kneel: `<circle cx="48" cy="30" r="8" ${S}/><path d="M48 38 V66 L74 66 L74 92 M48 66 L36 92 H64" ${S}/><circle cx="48" cy="30" r="3" ${VF}/>`,
    cliff: `<path d="M28 96 V30 H96" ${S}/><path d="M28 46 L52 96" stroke="#8B1E2B" stroke-width="2.6" fill="none"/>`,
    private: `<path d="M60 28 L34 82 H84" ${S}/><path d="M74 66 L88 92" ${V}/>`,
    hand_right: `<path d="M30 34 H78 C72 64 50 82 28 92" ${S}/><path d="M36 46 C48 68 68 82 90 92" ${S}/><circle cx="76" cy="34" r="4.5" ${VF}/>`,
    mouth: `<path d="M30 42 Q60 26 90 42 Q90 84 60 88 Q30 84 30 42 Z" ${S}/><path d="M46 60 H74" ${V}/>`,
    enclosure: `<rect x="26" y="26" width="68" height="68" rx="4" ${S}/><rect x="42" y="42" width="36" height="36" rx="2" stroke="#8B1E2B" stroke-width="2.2" fill="none" stroke-dasharray="4 3"/>`,
    earth: `<line x1="20" y1="90" x2="100" y2="90" ${S}/><path d="M38 90 C44 62 76 62 82 90" ${V}/><line x1="60" y1="26" x2="60" y2="90" ${S}/><line x1="36" y1="52" x2="84" y2="52" ${S}/>`,
    scholar: `<line x1="24" y1="48" x2="96" y2="48" ${S}/><line x1="60" y1="22" x2="60" y2="86" ${S}/><line x1="36" y1="86" x2="84" y2="86" ${V}/>`,
    foot_follow: `<path d="M52 24 L36 52 M48 36 H74 L44 92 M46 56 L84 92" ${S}/><circle cx="74" cy="36" r="4" ${VF}/>`,
    foot_slow: `<path d="M50 24 L34 54 M46 38 H74 L46 92 M36 48 L84 92" ${S}/><circle cx="36" cy="48" r="4" ${VF}/>`,
    evening: `<path d="M74 28 C46 32 34 58 46 84 C56 96 78 92 88 78 C68 82 54 68 58 48 C60 38 66 32 74 28 Z" ${S}/><circle cx="62" cy="58" r="4" ${VF}/>`,
    big: `<circle cx="60" cy="24" r="8" ${V}/><path d="M22 48 H98 M60 32 V56 L32 94 M60 56 L88 94" ${S}/>`,
    woman: `<circle cx="60" cy="24" r="8" ${V}/><path d="M52 34 C44 52 44 70 68 86 M76 46 C72 68 56 82 32 90 M24 48 H96" ${S}/>`,
    child: `<circle cx="60" cy="28" r="10" ${V}/><path d="M30 48 Q60 58 90 48 M60 38 V84 C60 94 48 94 42 86" ${S}/>`,
    roof: `<path d="M60 20 V34 M22 52 L60 32 L98 52 M28 48 V88 M92 48 V88" ${S}/><circle cx="60" cy="20" r="4.5" ${VF}/>`,
    inch: `<path d="M24 50 H92 M72 24 V86 C72 96 58 96 52 88" ${S}/><circle cx="44" cy="68" r="5" ${VF}/>`,
    small: `<circle cx="60" cy="38" r="6" ${VF}/><circle cx="34" cy="74" r="6" ${SF}/><circle cx="86" cy="74" r="6" ${SF}/>`,
    lame: `<line x1="28" y1="44" x2="90" y2="44" ${S}/><path d="M56 22 C56 60 44 82 26 92 M62 56 V84 C62 94 86 94 90 80" ${V}/>`,
    body_corpse: `<path d="M34 30 H88 V52 H34 V92" ${S}/><circle cx="28" cy="30" r="4" ${VF}/>`,
    sprout: `<path d="M60 22 V94 M34 42 V64 H86 V42" ${S}/><circle cx="60" cy="22" r="4.5" ${VF}/>`,
    mountain: `<path d="M18 88 L36 46 L52 72 L60 24 L68 72 L84 46 L102 88 Z" ${S}/><path d="M46 88 L60 56 L74 88" ${V}/>`,
    river: `<path d="M36 22 Q24 58 38 96 M60 22 Q48 58 62 96 M84 22 Q72 58 86 96" ${S}/><path d="M34 58 H86" stroke="#8B1E2B" stroke-width="2" stroke-dasharray="4 4"/>`,
    work: `<line x1="28" y1="30" x2="92" y2="30" ${S}/><line x1="60" y1="30" x2="60" y2="90" ${V}/><line x1="22" y1="90" x2="98" y2="90" ${S}/>`,
    self: `<path d="M34 30 H86 V56 H34 V86 C34 94 86 94 88 80" ${S}/><circle cx="60" cy="56" r="4.5" ${VF}/>`,
    cloth: `<path d="M60 20 V96 M30 42 H90 V80 C90 88 80 86 74 80 M30 42 V84" ${S}/><line x1="22" y1="42" x2="98" y2="42" ${V}/>`,
    shield: `<line x1="26" y1="30" x2="94" y2="30" ${S}/><line x1="20" y1="56" x2="100" y2="56" ${V}/><line x1="60" y1="30" x2="60" y2="96" ${S}/>`,
    tiny: `<circle cx="48" cy="40" r="10" ${S}/><circle cx="62" cy="64" r="12" ${V}/><circle cx="84" cy="82" r="5" ${SF}/>`,
    shelter: `<circle cx="60" cy="22" r="4.5" ${VF}/><path d="M26 36 H96 M30 36 C30 66 26 84 18 94" ${S}/>`,
    stride: `<path d="M24 44 L44 36 L34 62 L52 64 C46 82 32 90 22 94 M30 72 L96 92" ${S}/><path d="M56 80 L96 92" ${V}/>`,
    two_hands: `<line x1="20" y1="52" x2="100" y2="52" ${S}/><path d="M42 26 V72 L30 92 M78 26 V94" ${S}/><rect x="44" y="34" width="32" height="14" rx="3" ${V}/>`,
    stake: `<line x1="22" y1="48" x2="96" y2="48" ${S}/><path d="M52 20 C56 62 72 86 94 94" ${S}/><circle cx="76" cy="28" r="5" ${VF}/>`,
    bow: `<path d="M36 26 H80 V46 H36 V66 H84 C84 86 78 96 66 94" ${S}/><line x1="28" y1="26" x2="28" y2="92" ${V}/>`,
    snout: `<path d="M34 32 H80 L76 74 H26 M30 52 H88" ${S}/><circle cx="76" cy="52" r="4" ${VF}/>`,
    hair_stroke: `<path d="M74 24 L36 52 M82 48 L36 76 M90 72 L36 98" ${S}/><path d="M82 48 L36 76" ${V}/>`,
    step: `<path d="M68 24 L36 50 M72 46 L34 78 M56 60 V96" ${S}/><circle cx="56" cy="76" r="4" ${VF}/>`,
    heart: `<path d="M60 44 C48 26 24 32 28 56 C32 76 60 94 60 94 C60 94 88 76 92 56 C96 32 72 26 60 44 Z" ${V}/><path d="M40 58 H50 L56 46 L64 68 L70 58 H80" ${S}/>`,
    halberd: `<line x1="22" y1="48" x2="92" y2="48" ${S}/><path d="M50 20 C56 60 72 86 96 94 M84 60 L44 92" ${S}/><polygon points="22,48 38,38 38,58" ${VF}/>`,
    door: `<rect x="34" y="34" width="52" height="32" ${S}/><path d="M34 34 V92 M34 22 H86" ${S}/><circle cx="74" cy="50" r="4" ${VF}/>`,
    hand: `<path d="M38 56 V32 M50 54 V24 M62 54 V26 M74 58 V34 M38 56 C30 56 26 68 38 78 V94 H74 V58" ${S}/><path d="M34 74 H78" ${V}/>`,
    branch: `<path d="M60 22 V52 M30 38 H90 M36 54 H80 C74 76 54 88 30 94 M42 60 C54 76 72 88 92 94" ${S}/><circle cx="60" cy="38" r="4.5" ${VF}/>`,
    tap: `<path d="M40 24 L26 62 M34 44 H88 M72 44 C66 72 48 86 24 94 M42 54 L90 94" ${S}/><circle cx="40" cy="24" r="4" ${VF}/>`,
    script: `<circle cx="60" cy="24" r="4.5" ${VF}/><line x1="22" y1="38" x2="98" y2="38" ${S}/><path d="M78 38 C68 68 48 84 24 94 M40 42 C50 68 72 84 96 94" ${S}/>`,
    ladle: `<circle cx="42" cy="34" r="5" ${VF}/><circle cx="36" cy="54" r="5" ${VF}/><line x1="20" y1="74" x2="98" y2="68" ${S}/><line x1="74" y1="22" x2="74" y2="96" ${S}/>`,
    axe: `<path d="M76 26 L36 38 V92 M36 54 H92 M70 54 V94" ${S}/><path d="M36 38 L76 26 L76 48 H36 Z" stroke="#8B1E2B" stroke-width="2.4" fill="rgba(139,30,43,0.18)"/>`,
    direction: `<circle cx="60" cy="24" r="4.5" ${VF}/><line x1="22" y1="38" x2="98" y2="38" ${S}/><path d="M58 38 C56 64 44 82 26 94 M56 54 H84 C82 78 74 92 62 92" ${S}/>`,
    none: `<line x1="30" y1="30" x2="90" y2="30" ${S}/><line x1="22" y1="54" x2="98" y2="54" ${S}/><path d="M58 30 C54 64 42 84 24 94 M62 54 V84 C62 94 86 94 90 80" ${V}/>`,
    sun: `<circle cx="60" cy="60" r="30" ${S}/><circle cx="60" cy="60" r="7" ${VF}/><path d="M60 16 V24 M60 96 V104 M16 60 H24 M96 60 H104" ${V}/>`,
    say: `<rect x="26" y="36" width="68" height="48" rx="8" ${S}/><line x1="38" y1="60" x2="82" y2="60" ${V}/>`,
    moon: `<path d="M74 22 C44 26 28 56 42 86 C54 98 80 94 90 76 C66 84 50 66 56 44 C60 32 66 26 74 22 Z" ${S}/><line x1="56" y1="48" x2="72" y2="48" ${V}/><line x1="56" y1="64" x2="74" y2="64" ${V}/>`,
    tree: `<line x1="60" y1="20" x2="60" y2="98" ${S}/><line x1="22" y1="48" x2="98" y2="48" ${S}/><path d="M60 52 L24 88 M60 52 L96 88" ${S}/><circle cx="60" cy="48" r="5" ${VF}/>`,
    yawn: `<path d="M46 22 L34 46 H80 L70 58" ${S}/><path d="M58 50 L32 94 M58 64 L90 94" ${S}/><circle cx="72" cy="46" r="5" ${VF}/>`,
    stop: `<line x1="60" y1="24" x2="60" y2="90" ${S}/><line x1="60" y1="54" x2="86" y2="54" ${S}/><line x1="38" y1="46" x2="38" y2="90" ${S}/><line x1="20" y1="90" x2="100" y2="90" ${V}/>`,
    bones: `<line x1="26" y1="28" x2="94" y2="28" ${S}/><path d="M54 28 L34 66 M48 44 H78 C72 72 52 86 30 94" ${S}/><path d="M44 56 L58 68" ${V}/>`,
    weapon_club: `<path d="M44 24 V44 L34 54 M44 24 H72 V44 L84 44" ${S}/><path d="M36 58 H78 C72 78 52 88 28 94 M42 62 C54 78 72 88 92 94" ${V}/>`,
    mother: `<path d="M44 26 L36 74 H86 L90 36 H42" ${S}/><circle cx="60" cy="46" r="4.5" ${VF}/><circle cx="58" cy="64" r="4.5" ${VF}/>`,
    compare: `<path d="M32 30 V84 L54 76 M32 52 H52" ${S}/><path d="M68 30 V84 C68 92 92 92 94 78 M68 52 L90 42" ${V}/>`,
    fur: `<path d="M80 26 L34 36 M28 54 H86 M22 72 H92 M58 32 V86 C58 96 86 96 92 84" ${S}/><circle cx="58" cy="32" r="4" ${VF}/>`,
    water: `<path d="M60 20 V94 C60 98 50 96 46 90 M24 46 H44 L24 88 M86 36 L68 54 M66 56 L96 88" ${S}/><circle cx="34" cy="46" r="4" ${VF}/>`,
    fire: `<path d="M60 22 C60 56 46 78 24 94 M60 54 C68 74 82 86 96 94" ${S}/><path d="M32 42 L42 58 M88 40 L76 58" ${V}/><path d="M60 22 C48 46 52 64 60 64 C68 64 72 46 60 22 Z" ${VF}/>`,
    claw: `<path d="M84 26 L30 34 M32 44 L40 68 M58 40 L60 72 M84 38 L78 68" ${S}/><circle cx="60" cy="72" r="4.5" ${VF}/>`,
    cow: `<path d="M38 26 L28 48 M34 40 H86 M24 62 H96 M60 22 V96" ${S}/><circle cx="60" cy="62" r="4.5" ${VF}/>`,
    dog: `<circle cx="76" cy="32" r="5" ${VF}/><line x1="24" y1="50" x2="96" y2="50" ${S}/><path d="M58 24 V54 L30 94 M58 54 L90 94" ${S}/>`,
    jade: `<line x1="28" y1="30" x2="92" y2="30" ${S}/><line x1="34" y1="58" x2="86" y2="58" ${S}/><line x1="22" y1="88" x2="98" y2="88" ${S}/><line x1="60" y1="30" x2="60" y2="88" ${S}/><circle cx="80" cy="74" r="5" ${VF}/>`,
    life: `<path d="M38 28 L26 54 M34 44 H88 M24 88 H96 M60 22 V88 M36 66 H84" ${S}/><circle cx="60" cy="22" r="4.5" ${VF}/>`,
    field: `<rect x="28" y="28" width="64" height="64" rx="4" ${S}/><line x1="60" y1="28" x2="60" y2="92" ${V}/><line x1="28" y1="60" x2="92" y2="60" ${V}/>`,
    sickness: `<circle cx="60" cy="22" r="4.5" ${VF}/><path d="M28 34 H94 M34 34 C34 66 28 84 18 94 M18 48 L30 58 M16 74 L30 66" ${S}/>`,
    white: `<path d="M58 20 L48 34" ${V}/><rect x="32" y="34" width="56" height="56" rx="6" ${S}/><line x1="32" y1="62" x2="88" y2="62" ${S}/>`,
    eye: `<ellipse cx="60" cy="60" rx="18" ry="34" ${S}/><circle cx="60" cy="60" r="8" ${VF}/><line x1="44" y1="44" x2="76" y2="44" ${S}/><line x1="44" y1="76" x2="76" y2="76" ${S}/>`,
    stone: `<line x1="24" y1="32" x2="96" y2="32" ${S}/><path d="M54 32 L26 84" ${S}/><rect x="46" y="56" width="42" height="32" rx="4" ${V}/>`,
    altar: `<line x1="32" y1="30" x2="88" y2="30" ${S}/><line x1="22" y1="50" x2="98" y2="50" ${V}/><line x1="60" y1="50" x2="60" y2="94" ${S}/><path d="M38 66 L26 84 M82 66 L94 84" ${S}/>`,
    grain: `<path d="M78 24 L36 34 M26 52 H94 M60 30 V94 M60 52 L28 84 M60 52 L92 84" ${S}/><circle cx="36" cy="34" r="4" ${VF}/>`,
    bamboo: `<path d="M36 22 L24 48 M32 36 H54 M44 36 V54 M76 22 L64 48 M72 36 H94 M84 36 V54" ${S}/><path d="M36 62 V94 M84 62 V94" ${V}/>`,
    rice: `<line x1="24" y1="58" x2="96" y2="58" ${S}/><line x1="60" y1="22" x2="60" y2="96" ${S}/><path d="M60 58 L28 88 M60 58 L92 88" ${S}/><circle cx="36" cy="36" r="4.5" ${VF}/><circle cx="84" cy="36" r="4.5" ${VF}/>`,
    silk: `<circle cx="54" cy="34" r="9" ${S}/><circle cx="62" cy="54" r="10" ${V}/><path d="M74 48 L84 64 M60 66 V94 M40 74 L30 90 M80 74 L90 90" ${S}/>`,
    ear: `<path d="M40 28 H84 M44 28 V82 M78 28 V96 M44 48 H78 M44 66 H78 M32 86 L88 76" ${S}/><circle cx="61" cy="57" r="4" ${VF}/>`,
    grass: `<line x1="20" y1="52" x2="100" y2="52" ${S}/><path d="M44 26 V76 M76 26 V76" ${V}/><path d="M34 88 H86" stroke="#71717A" stroke-width="2.2"/>`,
    insect: `<rect x="34" y="36" width="52" height="28" rx="4" ${S}/><line x1="60" y1="20" x2="60" y2="86" ${S}/><path d="M28 92 L88 80 M82 72 L94 92" ${V}/>`,
    clothes: `<circle cx="60" cy="22" r="4.5" ${VF}/><line x1="22" y1="36" x2="98" y2="36" ${S}/><path d="M56 36 L24 68 M44 52 V90 L66 78 M88 48 L66 64 M58 52 L96 90" ${S}/>`,
    see: `<rect x="36" y="22" width="48" height="44" rx="4" ${S}/><circle cx="60" cy="44" r="6" ${VF}/><path d="M48 66 L30 94 M68 66 V86 C68 94 90 94 94 82" ${S}/>`,
    speech: `<path d="M44 24 H76 M24 38 H96 M36 52 H84 M36 64 H84" ${S}/><rect x="36" y="74" width="48" height="20" rx="3" ${V}/>`,
    shell: `<rect x="36" y="24" width="48" height="48" rx="4" ${S}/><line x1="36" y1="40" x2="84" y2="40" ${S}/><line x1="36" y1="56" x2="84" y2="56" ${S}/><path d="M48 76 L32 94 M72 76 L88 94" ${V}/>`,
    foot: `<rect x="40" y="22" width="40" height="26" rx="4" ${S}/><path d="M60 48 V86 M60 66 H84 M40 60 L26 94 M40 76 L94 94" ${V}/>`,
    cart: `<line x1="24" y1="30" x2="96" y2="30" ${S}/><rect x="32" y="42" width="56" height="32" rx="4" ${S}/><line x1="20" y1="84" x2="100" y2="84" ${S}/><line x1="60" y1="18" x2="60" y2="98" ${V}/>`,
    walk_road: `<circle cx="38" cy="28" r="5" ${VF}/><path d="M24 52 H44 L30 72 L46 74 C42 88 26 92 20 92 M34 80 L98 92" ${S}/>`,
    metal: `<path d="M60 20 L22 50 M60 20 L98 50" ${S}/><path d="M36 50 H84 M28 68 H92 M60 50 V92 M36 74 L44 86 M84 74 L76 86 M24 92 H96" ${S}/><circle cx="40" cy="80" r="3.5" ${VF}/><circle cx="80" cy="80" r="3.5" ${VF}/>`,
    gate: `<path d="M26 94 V26 H52 V56 H26 M94 94 V26 H68 V56 H94" ${S}/><line x1="56" y1="56" x2="64" y2="56" ${V}/>`,
    rain: `<line x1="24" y1="28" x2="96" y2="28" ${S}/><path d="M24 44 H96 V86 M60 28 V90" ${S}/><circle cx="40" cy="58" r="3.5" ${VF}/><circle cx="40" cy="74" r="3.5" ${VF}/><circle cx="80" cy="58" r="3.5" ${VF}/><circle cx="80" cy="74" r="3.5" ${VF}/>`,
    wind: `<path d="M30 92 C34 62 34 40 34 26 H86 C86 68 88 92 98 92" ${S}/><path d="M44 48 H74 V64 H44 Z M60 36 V82 M42 84 L78 78" ${V}/>`,
    fly: `<path d="M30 26 H76 C76 46 84 54 94 54 M58 34 V94" ${S}/><path d="M34 50 H76 C76 76 84 92 94 92" ${V}/>`,
    eat: `<path d="M60 18 L24 46 M60 18 L96 46" ${S}/><path d="M42 42 H78 V66 H42 V94 L64 84 M64 74 L88 94" ${V}/>`,
    horse: `<path d="M36 26 H84 M36 26 V68 H88 C86 86 80 94 68 92 M60 26 V68" ${S}/><circle cx="32" cy="84" r="3.5" ${VF}/><circle cx="48" cy="84" r="3.5" ${VF}/><circle cx="64" cy="84" r="3.5" ${VF}/><circle cx="78" cy="84" r="3.5" ${VF}/>`,
    fish: `<path d="M52 20 L34 38 H74 L60 20 M36 38 H84 V68 H36 Z M60 38 V68 M36 53 H84" ${S}/><circle cx="30" cy="84" r="3.5" ${VF}/><circle cx="48" cy="84" r="3.5" ${VF}/><circle cx="68" cy="84" r="3.5" ${VF}/><circle cx="86" cy="84" r="3.5" ${VF}/>`,
    bird: `<path d="M58 20 L48 32 H80 V58 H48 V70 H92 C88 88 80 96 68 94 M48 32 V70" ${S}/><circle cx="60" cy="40" r="3.5" ${VF}/><circle cx="32" cy="84" r="3" ${VF}/><circle cx="48" cy="84" r="3" ${VF}/><circle cx="62" cy="84" r="3" ${VF}/><circle cx="74" cy="84" r="3" ${VF}/>`,
    dragon: `<path d="M34 24 V44 M24 34 H44 M28 52 H44 V92 M64 24 V78 C64 92 86 92 92 80 M64 40 H88 M64 56 H86" ${S}/><circle cx="34" cy="24" r="4" ${VF}/>`,
    turtle: `<path d="M50 20 L34 36 H74 L62 20 M30 44 H84 V78 H30 Z M58 44 V86 C58 94 88 94 92 84" ${S}/><circle cx="58" cy="60" r="4.5" ${VF}/>`
  };

  return function getRadicalSvg(item) {
    const art = ICONS[item.artKey];
    if (art) {
      return `<svg viewBox="0 0 120 120" class="radical-svg" aria-label="Hình minh họa bộ thủ ${item.hanViet}">
        <rect x="6" y="6" width="108" height="108" rx="14" fill="#0E0E12" stroke="rgba(255,255,255,0.08)" stroke-width="1.2"/>
        ${art}
      </svg>`;
    }
    // Fallback diagrammatic visual with radical calligraphy guide + stroke badge
    return `<svg viewBox="0 0 120 120" class="radical-svg" aria-label="Sơ đồ bộ thủ ${item.hanViet}">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#0E0E12" stroke="rgba(255,255,255,0.08)" stroke-width="1.2"/>
      <line x1="60" y1="14" x2="60" y2="106" stroke="rgba(139,30,43,0.35)" stroke-width="1" stroke-dasharray="4 4"/>
      <line x1="14" y1="60" x2="106" y2="60" stroke="rgba(139,30,43,0.35)" stroke-width="1" stroke-dasharray="4 4"/>
      <rect x="20" y="20" width="80" height="80" rx="8" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
      <text x="60" y="76" text-anchor="middle" fill="#F5F5F7" font-family="'Noto Serif JP', serif" font-size="54" font-weight="500">${item.radical}</text>
      <circle cx="96" cy="24" r="10" fill="#8B1E2B"/>
      <text x="96" y="28" text-anchor="middle" fill="#F5F5F7" font-family="sans-serif" font-size="10" font-weight="700">${item.strokes}</text>
    </svg>`;
  };
})();
