import { svgUrl, type StickerItem } from './stickerDataAlpha'

// =========================================================================
// A. EXTRA MINT PACK (Screenshot 1)
// =========================================================================
export const MINT_EXTRA_STICKERS: StickerItem[] = [
  {
    id: 'mint-scoop',
    name: '薄荷冰淇淋球',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="msc" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#DDF6EC"/>
            <stop offset="60%" stop-color="#9BDCC6"/>
            <stop offset="100%" stop-color="#69B29B"/>
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r="56" fill="url(#msc)"/>
        <path d="M26 92 Q52 112 80 102 Q108 114 134 90 Q124 126 80 134 Q36 126 26 92 Z" fill="#84C8B2"/>
      </svg>
    `),
  },
  {
    id: 'mint-donut',
    name: '薄荷糖霜甜甜圈',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="62" fill="#D5A169" stroke="#A67440" stroke-width="3"/>
        <circle cx="80" cy="80" r="54" fill="#77D4DC"/>
        <circle cx="80" cy="80" r="22" fill="#F2EFE7" stroke="#A67440" stroke-width="2.5"/>
        <path d="M40 62 Q64 42 86 58 Q112 48 122 72" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <path d="M42 102 Q66 118 96 106 Q116 108 124 92" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'mint-puffy-star',
    name: '薄荷胖星星',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="mps" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#EEFCF7"/>
            <stop offset="60%" stop-color="#A6E3D3"/>
            <stop offset="100%" stop-color="#6BB5A2"/>
          </radialGradient>
        </defs>
        <polygon points="80,18 98,56 140,62 110,92 118,134 80,114 42,134 50,92 20,62 62,56" fill="url(#mps)" stroke="#A6E3D3" stroke-width="10" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'mint-corset-lace',
    name: '薄荷交叉丝带',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180">
        <path d="M34 22 C48 10, 60 22, 60 28 C60 22, 72 10, 86 22 C92 34, 72 40, 60 32 C48 40, 28 34, 34 22 Z" fill="#BCE8E0" stroke="#6AA99E" stroke-width="2.5"/>
        <g stroke="#B8E6DD" stroke-width="8" stroke-linecap="round">
          <line x1="36" y1="54" x2="84" y2="82"/><line x1="84" y1="54" x2="36" y2="82"/>
          <line x1="36" y1="90" x2="84" y2="118"/><line x1="84" y1="90" x2="36" y2="118"/>
          <line x1="36" y1="126" x2="84" y2="154"/><line x1="84" y1="126" x2="36" y2="154"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'mint-polka-heart',
    name: '薄荷波点爱心',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <defs>
          <pattern id="mph" width="22" height="22" patternUnits="userSpaceOnUse">
            <rect width="22" height="22" fill="#A6DED2"/>
            <circle cx="11" cy="11" r="4" fill="#FFFFFF" fill-opacity="0.88"/>
          </pattern>
        </defs>
        <path d="M80 136 C30 104, 14 70, 24 44 C34 18, 64 22, 80 46 C96 22, 126 18, 136 44 C146 70, 130 104, 80 136 Z" fill="url(#mph)"/>
      </svg>
    `),
  },
  {
    id: 'mint-music-notes',
    name: '薄荷音符串',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110">
        <text x="110" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="54" fill="#6FD2DA" letter-spacing="6">𝄞 ♪ ♫ #</text>
      </svg>
    `),
  },
]

// =========================================================================
// B. iOS / APPLE DIGITAL UI PACK (Screenshots 2-6 — Huge Plog Favorite!)
// =========================================================================
const makeWeekdayBubble = (day: string): StickerItem => ({
  id: `ios-day-${day.toLowerCase()}`,
  name: `${day} 气泡`,
  category: 'digital',
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 74">
      <path d="M26 12 H176 A24 24 0 0 1 200 36 A24 24 0 0 1 176 60 H188 L196 68 L166 60 H26 A24 24 0 0 1 2 36 A24 24 0 0 1 26 12 Z" fill="#FFFFFF" stroke="#E2DFD8" stroke-width="2"/>
      <text x="102" y="43" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-weight="600" font-size="22" fill="#1E1B18">${day}</text>
    </svg>
  `),
})

export const IOS_DIGITAL_STICKERS: StickerItem[] = [
  {
    id: 'ios-toggle-on',
    name: 'iOS 绿色开关',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 100">
        <rect x="14" y="16" width="142" height="68" rx="34" fill="#34C759"/>
        <circle cx="122" cy="50" r="28" fill="#FFFFFF"/>
      </svg>
    `),
  },
  {
    id: 'ios-airdrop',
    name: 'AirDrop 图标',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">
        <rect x="12" y="12" width="116" height="116" rx="28" fill="#FFFFFF" stroke="#E2E5EA" stroke-width="2"/>
        <g fill="none" stroke="#1E88E5" stroke-width="5.5" stroke-linecap="round">
          <path d="M40 96 A38 38 0 1 1 100 96"/>
          <path d="M50 88 A26 26 0 1 1 90 88"/>
          <path d="M60 80 A14 14 0 1 1 80 80"/>
        </g>
        <circle cx="70" cy="70" r="5.5" fill="#1E88E5"/>
      </svg>
    `),
  },
  {
    id: 'ios-bubble-2026',
    name: '2026 蓝色气泡',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 78">
        <path d="M30 12 H154 A26 26 0 0 1 180 38 A26 26 0 0 1 154 64 H168 L178 72 L144 64 H30 A26 26 0 0 1 4 38 A26 26 0 0 1 30 12 Z" fill="#2997F5"/>
        <text x="92" y="46" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-weight="600" font-size="26" fill="#FFFFFF">2026</text>
      </svg>
    `),
  },
  {
    id: 'ios-bubble-moments',
    name: 'Moments 白气泡',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 78">
        <path d="M34 12 H182 A26 26 0 0 1 208 38 A26 26 0 0 1 182 64 H34 L12 72 L22 60 A26 26 0 0 1 34 12 Z" fill="#FFFFFF" stroke="#E2DFD8" stroke-width="2"/>
        <text x="112" y="46" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-weight="600" font-size="23" fill="#1E1B18">Moments</text>
      </svg>
    `),
  },
  {
    id: 'ios-zoom-pill',
    name: '相机变焦 0.5-3x',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 68">
        <rect x="6" y="10" width="228" height="48" rx="24" fill="#1C1C1E" fill-opacity="0.88"/>
        <text x="42" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">0.5</text>
        <circle cx="94" cy="34" r="18" fill="#3A3A3C"/>
        <text x="94" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" fill="#FFD60A">1x</text>
        <text x="148" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">2</text>
        <text x="196" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">3</text>
      </svg>
    `),
  },
  {
    id: 'ios-waveform',
    name: '语音波形胶囊',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64">
        <rect x="6" y="10" width="248" height="44" rx="22" fill="#8E8E93" fill-opacity="0.88"/>
        <g fill="#FFFFFF">
          <rect x="28" y="26" width="4" height="12" rx="2"/><rect x="38" y="20" width="4" height="24" rx="2"/>
          <rect x="48" y="24" width="4" height="16" rx="2"/><rect x="58" y="17" width="4" height="30" rx="2"/>
          <rect x="68" y="22" width="4" height="20" rx="2"/><rect x="78" y="26" width="4" height="12" rx="2"/>
          <rect x="88" y="18" width="4" height="28" rx="2"/><rect x="98" y="24" width="4" height="16" rx="2"/>
          <rect x="108" y="21" width="4" height="22" rx="2"/><rect x="118" y="27" width="4" height="10" rx="2"/>
          <rect x="128" y="19" width="4" height="26" rx="2"/><rect x="138" y="23" width="4" height="18" rx="2"/>
          <rect x="148" y="26" width="4" height="12" rx="2"/><rect x="158" y="20" width="4" height="24" rx="2"/>
        </g>
        <text x="214" y="37" text-anchor="middle" font-family="monospace" font-size="14" fill="#FFFFFF">0:18</text>
      </svg>
    `),
  },
  {
    id: 'ios-focus-box',
    name: '相机黄色对焦框',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 170">
        <rect x="14" y="18" width="136" height="136" fill="none" stroke="#FFD60A" stroke-width="3"/>
        <line x1="82" y1="18" x2="82" y2="30" stroke="#FFD60A" stroke-width="3"/>
        <line x1="82" y1="142" x2="82" y2="154" stroke="#FFD60A" stroke-width="3"/>
        <line x1="14" y1="86" x2="26" y2="86" stroke="#FFD60A" stroke-width="3"/>
        <line x1="138" y1="86" x2="150" y2="86" stroke="#FFD60A" stroke-width="3"/>
        <line x1="178" y1="30" x2="178" y2="142" stroke="#FFD60A" stroke-width="2" opacity="0.7"/>
        <circle cx="178" cy="86" r="10" fill="#FFD60A"/>
      </svg>
    `),
  },
  {
    id: 'ios-faceid-alert',
    name: 'Face ID 弹窗',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 190">
        <rect x="10" y="10" width="210" height="170" rx="20" fill="#F2F2F7" fill-opacity="0.96" stroke="#D1D1D6" stroke-width="2"/>
        <rect x="97" y="26" width="36" height="36" rx="8" fill="none" stroke="#8E8E93" stroke-width="2.5" stroke-dasharray="10 6"/>
        <text x="115" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" fill="#1C1C1E">Face Not Recognized</text>
        <text x="115" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#636366">Try Again</text>
        <line x1="10" y1="124" x2="220" y2="124" stroke="#D1D1D6"/>
        <text x="115" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="13" fill="#007AFF">Try Face ID Again</text>
        <line x1="10" y1="154" x2="220" y2="154" stroke="#D1D1D6"/>
        <text x="115" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#007AFF">Cancel</text>
      </svg>
    `),
  },
  {
    id: 'ios-notes-card',
    name: '备忘录卡片',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <rect x="12" y="12" width="156" height="156" rx="22" fill="#1C1C1E"/>
        <path d="M12 34 A22 22 0 0 1 34 12 H146 A22 22 0 0 1 168 34 V52 H12 Z" fill="#F5C211"/>
        <text x="28" y="38" font-family="Inter, sans-serif" font-weight="700" font-size="16" fill="#1C1C1E">Notes</text>
        <text x="28" y="86" font-family="Inter, sans-serif" font-weight="600" font-size="14" fill="#FFFFFF">Happiest Moments</text>
        <text x="28" y="112" font-family="Inter, sans-serif" font-size="12" fill="#8E8E93">Today · MOTIA</text>
      </svg>
    `),
  },
  {
    id: 'ios-volume-pill',
    name: '音量调节条',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 200">
        <rect x="16" y="12" width="64" height="176" rx="24" fill="#1C1C1E" fill-opacity="0.88"/>
        <path d="M16 112 H80 V164 A24 24 0 0 1 56 188 H40 A24 24 0 0 1 16 164 Z" fill="#D1D1D6"/>
        <text x="48" y="160" text-anchor="middle" font-size="22" fill="#1C1C1E">🔊</text>
      </svg>
    `),
  },
  {
    id: 'ios-play-pill',
    name: '蓝色 Play 按钮',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 76">
        <rect x="10" y="12" width="160" height="52" rx="26" fill="#0A84FF"/>
        <text x="90" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="22" fill="#FFFFFF">▶  Play</text>
      </svg>
    `),
  },
  {
    id: 'ios-aqi-ring',
    name: '天气圆环 27 AQI',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="58" fill="#1C1C1E" fill-opacity="0.82"/>
        <circle cx="75" cy="75" r="44" fill="none" stroke="#48484A" stroke-width="8"/>
        <path d="M40 102 A44 44 0 1 1 110 102" fill="none" stroke="#34C759" stroke-width="8" stroke-linecap="round"/>
        <text x="75" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="30" fill="#FFFFFF">27</text>
        <text x="75" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#AEAEB2">AQI</text>
      </svg>
    `),
  },
  makeWeekdayBubble('Monday'),
  makeWeekdayBubble('Tuesday'),
  makeWeekdayBubble('Wednesday'),
  makeWeekdayBubble('Thursday'),
  makeWeekdayBubble('Friday'),
  makeWeekdayBubble('Saturday'),
  makeWeekdayBubble('Sunday'),
]

// =========================================================================
// C. 鲜花 & 植物 (8 Botanical Flowers & Vases — Screenshot 10)
// =========================================================================
export const FLOWER_STICKERS: StickerItem[] = [
  {
    id: 'fl-sunflower',
    name: '元气向日葵',
    category: 'flowers',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180">
        <line x1="80" y1="90" x2="80" y2="170" stroke="#4D7D3B" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="56" cy="134" rx="22" ry="12" fill="#5F9449" transform="rotate(-24 56 134)"/>
        <ellipse cx="104" cy="140" rx="22" ry="12" fill="#5F9449" transform="rotate(24 104 140)"/>
        <g fill="#F6B828" stroke="#D98F14" stroke-width="1.5">
          <ellipse cx="80" cy="28" rx="11" ry="22"/><ellipse cx="80" cy="112" rx="11" ry="22"/>
          <ellipse cx="38" cy="70" rx="22" ry="11"/><ellipse cx="122" cy="70" rx="22" ry="11"/>
          <ellipse cx="50" cy="40" rx="11" ry="22" transform="rotate(-45 50 40)"/>
          <ellipse cx="110" cy="100" rx="11" ry="22" transform="rotate(-45 110 100)"/>
          <ellipse cx="110" cy="40" rx="11" ry="22" transform="rotate(45 110 40)"/>
          <ellipse cx="50" cy="100" rx="11" ry="22" transform="rotate(45 50 100)"/>
        </g>
        <circle cx="80" cy="70" r="24" fill="#5A371E" stroke="#3D2210" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'fl-eucalyptus',
    name: '尤加利叶枝',
    category: 'flowers',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 190">
        <path d="M65 178 Q62 96 66 20" stroke="#6E8577" stroke-width="3.5" fill="none"/>
        <g fill="#9BB3A6" stroke="#758F81" stroke-width="1.5">
          <ellipse cx="44" cy="144" rx="18" ry="12" transform="rotate(-20 44 144)"/>
          <ellipse cx="86" cy="138" rx="18" ry="12" transform="rotate(20 86 138)"/>
          <ellipse cx="42" cy="108" rx="19" ry="13" transform="rotate(-16 42 108)"/>
          <ellipse cx="88" cy="100" rx="19" ry="13" transform="rotate(16 88 100)"/>
          <ellipse cx="46" cy="72" rx="16" ry="11" transform="rotate(-12 46 72)"/>
          <ellipse cx="84" cy="64" rx="16" ry="11" transform="rotate(12 84 64)"/>
          <ellipse cx="66" cy="34" rx="13" ry="16"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'fl-fern',
    name: '森林蕨类叶',
    category: 'flowers',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 180">
        <line x1="75" y1="20" x2="75" y2="168" stroke="#3E6B2D" stroke-width="3.5"/>
        <g fill="#5B9442">
          <ellipse cx="50" cy="130" rx="28" ry="9" transform="rotate(-18 50 130)"/>
          <ellipse cx="100" cy="130" rx="28" ry="9" transform="rotate(18 100 130)"/>
          <ellipse cx="52" cy="104" rx="26" ry="8.5" transform="rotate(-20 52 104)"/>
          <ellipse cx="98" cy="104" rx="26" ry="8.5" transform="rotate(20 98 104)"/>
          <ellipse cx="56" cy="78" rx="22" ry="7.5" transform="rotate(-22 56 78)"/>
          <ellipse cx="94" cy="78" rx="22" ry="7.5" transform="rotate(22 94 78)"/>
          <ellipse cx="62" cy="54" rx="16" ry="6" transform="rotate(-24 62 54)"/>
          <ellipse cx="88" cy="54" rx="16" ry="6" transform="rotate(24 88 54)"/>
          <ellipse cx="75" cy="32" rx="8" ry="14"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'fl-cream-vase',
    name: '侘寂奶油陶瓶',
    category: 'flowers',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <defs>
          <radialGradient id="cv" cx="35%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#FAF6EE"/>
            <stop offset="65%" stop-color="#E5DDD0"/>
            <stop offset="100%" stop-color="#C4B9A7"/>
          </radialGradient>
        </defs>
        <rect x="60" y="22" width="40" height="16" rx="5" fill="#DDD4C5"/>
        <ellipse cx="80" cy="88" rx="60" ry="48" fill="url(#cv)"/>
      </svg>
    `),
  },
  {
    id: 'fl-pink-roses',
    name: '粉玫瑰花束',
    category: 'flowers',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 185">
        <path d="M54 78 L78 164 M106 78 L82 164 M80 66 L80 166" stroke="#5E7A56" stroke-width="5" stroke-linecap="round"/>
        <circle cx="52" cy="64" r="24" fill="#F2B8C6" stroke="#D98FA2" stroke-width="2"/>
        <circle cx="108" cy="66" r="24" fill="#F4C2CF" stroke="#D98FA2" stroke-width="2"/>
        <circle cx="80" cy="48" r="26" fill="#FAD2DD" stroke="#D98FA2" stroke-width="2"/>
        <rect x="52" y="122" width="56" height="16" rx="4" fill="#F6DFE6" stroke="#DFB4C2" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'fl-tulip-bouquet',
    name: '手捧粉郁金香',
    category: 'flowers',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 190">
        <path d="M56 76 L76 170 M80 62 L80 170 M104 76 L84 170" stroke="#5A8A54" stroke-width="5" stroke-linecap="round"/>
        <path d="M40 58 C40 34, 72 34, 72 58 C72 78, 40 78, 40 58 Z" fill="#F7B8CA"/>
        <path d="M64 42 C64 18, 96 18, 96 42 C96 62, 64 62, 64 42 Z" fill="#FAD0DC"/>
        <path d="M88 58 C88 34, 120 34, 120 58 C120 78, 88 78, 88 58 Z" fill="#F5A6BC"/>
      </svg>
    `),
  },
]

// =========================================================================
// D. Y2K 千禧复古像素与翻盖机 (Screenshots 11-13!)
// =========================================================================
export const Y2K_STICKERS: StickerItem[] = [
  {
    id: 'y2k-pc',
    name: '千禧像素电脑',
    category: 'y2k',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 160">
        <rect x="30" y="18" width="110" height="82" fill="#D5D5D0" stroke="#1E1E1E" stroke-width="5"/>
        <rect x="44" y="30" width="82" height="54" fill="#2A7B88" stroke="#1E1E1E" stroke-width="4"/>
        <rect x="54" y="40" width="44" height="28" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3"/>
        <rect x="54" y="40" width="44" height="8" fill="#1D4FA8"/>
        <rect x="18" y="106" width="134" height="32" fill="#C9C9C4" stroke="#1E1E1E" stroke-width="5"/>
        <rect x="108" y="118" width="30" height="8" fill="#1E1E1E"/>
      </svg>
    `),
  },
  {
    id: 'y2k-hourglass',
    name: '像素沙漏',
    category: 'y2k',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160">
        <rect x="24" y="16" width="82" height="12" fill="#FFFFFF" stroke="#111" stroke-width="5"/>
        <rect x="24" y="132" width="82" height="12" fill="#FFFFFF" stroke="#111" stroke-width="5"/>
        <polygon points="34,28 96,28 65,78" fill="#F2EFE7" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="65,82 96,132 34,132" fill="#F2EFE7" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="48,128 82,128 65,104" fill="#111"/>
      </svg>
    `),
  },
  {
    id: 'y2k-loading-win',
    name: 'Win98 进度条',
    category: 'y2k',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100">
        <rect x="6" y="8" width="228" height="84" fill="#D4D0C8" stroke="#1E1E1E" stroke-width="3"/>
        <rect x="10" y="12" width="220" height="22" fill="#0A246A"/>
        <text x="20" y="27" font-family="monospace" font-weight="700" font-size="13" fill="#FFFFFF">Loading...</text>
        <rect x="20" y="50" width="200" height="26" fill="#FFFFFF" stroke="#404040" stroke-width="2"/>
        <g fill="#0A246A">
          <rect x="26" y="55" width="14" height="16"/><rect x="44" y="55" width="14" height="16"/>
          <rect x="62" y="55" width="14" height="16"/><rect x="80" y="55" width="14" height="16"/>
          <rect x="98" y="55" width="14" height="16"/><rect x="116" y="55" width="14" height="16"/>
          <rect x="134" y="55" width="14" height="16"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'y2k-flip-phone',
    name: '千禧粉色翻盖机',
    category: 'y2k',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 185">
        <g transform="rotate(14 75 92)">
          <rect x="38" y="16" width="74" height="76" rx="14" fill="#EAA4BC" stroke="#A65E77" stroke-width="3"/>
          <rect x="48" y="28" width="54" height="50" rx="6" fill="#2A3442"/>
          <rect x="38" y="94" width="74" height="76" rx="14" fill="#F2B8CC" stroke="#A65E77" stroke-width="3"/>
          <circle cx="75" cy="112" r="10" fill="#FFF" stroke="#A65E77" stroke-width="2"/>
          <g fill="#FFF">
            <rect x="48" y="130" width="14" height="8" rx="2"/><rect x="68" y="130" width="14" height="8" rx="2"/><rect x="88" y="130" width="14" height="8" rx="2"/>
            <rect x="48" y="144" width="14" height="8" rx="2"/><rect x="68" y="144" width="14" height="8" rx="2"/><rect x="88" y="144" width="14" height="8" rx="2"/>
          </g>
        </g>
      </svg>
    `),
  },
  {
    id: 'y2k-leopard-heart',
    name: '千禧豹纹爱心',
    category: 'y2k',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <defs>
          <pattern id="leo" width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="26" height="26" fill="#EC7898"/>
            <circle cx="8" cy="9" r="5" fill="#3B1722"/><circle cx="8" cy="9" r="2.2" fill="#C44E70"/>
            <circle cx="20" cy="20" r="4.5" fill="#3B1722"/><circle cx="20" cy="20" r="2" fill="#C44E70"/>
          </pattern>
        </defs>
        <path d="M80 136 C30 104, 14 70, 24 44 C34 18, 64 22, 80 46 C96 22, 126 18, 136 44 C146 70, 130 104, 80 136 Z" fill="url(#leo)" stroke="#8A2A48" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'y2k-pink-glasses',
    name: 'Y2K 粉框眼镜',
    category: 'y2k',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90">
        <rect x="14" y="22" width="80" height="46" rx="18" fill="#FFF" fill-opacity="0.35" stroke="#EC599A" stroke-width="8"/>
        <rect x="126" y="22" width="80" height="46" rx="18" fill="#FFF" fill-opacity="0.35" stroke="#EC599A" stroke-width="8"/>
        <path d="M94 42 Q110 34 126 42" fill="none" stroke="#EC599A" stroke-width="7"/>
      </svg>
    `),
  },
  {
    id: 'y2k-pixel-hand',
    name: '像素小手光标',
    category: 'y2k',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 150">
        <path d="M52 16 H68 V64 H82 V56 H96 V66 H108 V106 L94 134 H44 L24 94 L38 82 L52 96 Z" fill="#FFFFFF" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'y2k-crying-bunny',
    name: '3D 哭哭小兔',
    category: 'y2k',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <path d="M36 24 C36 12, 60 12, 60 28 V60 H100 V28 C100 12, 124 12, 124 24 V92 C124 126, 36 126, 36 92 Z" fill="#F8F7F4" stroke="#D5D2CA" stroke-width="3"/>
        <path d="M56 84 V120" stroke="#52B6FA" stroke-width="10" stroke-linecap="round"/>
        <path d="M104 84 V120" stroke="#52B6FA" stroke-width="10" stroke-linecap="round"/>
        <circle cx="58" cy="78" r="8" fill="#181818"/><circle cx="102" cy="78" r="8" fill="#181818"/>
        <circle cx="55" cy="75" r="2.5" fill="#FFF"/><circle cx="99" cy="75" r="2.5" fill="#FFF"/>
        <path d="M74 88 Q80 94 86 88" stroke="#181818" stroke-width="2.5" fill="none"/>
      </svg>
    `),
  },
]

// =========================================================================
// E. 浪漫 (8 Romantic Stickers — Screenshot 15!)
// =========================================================================
export const ROMANCE_STICKERS: StickerItem[] = [
  {
    id: 'rom-love-tape',
    name: 'Love Song 复古磁带',
    category: 'romance',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 144">
        <rect x="12" y="14" width="196" height="116" rx="12" fill="#CFC4B2" fill-opacity="0.92" stroke="#8C7E6B" stroke-width="3"/>
        <rect x="26" y="26" width="168" height="68" rx="6" fill="#FAF4E8" stroke="#B8AA96" stroke-width="2"/>
        <text x="110" y="45" text-anchor="middle" font-family="'Caveat', cursive" font-weight="700" font-size="22" fill="#4A3D32">Love song</text>
        <circle cx="72" cy="70" r="14" fill="#3B342D"/><circle cx="148" cy="70" r="14" fill="#3B342D"/>
        <circle cx="72" cy="70" r="5" fill="#FAF4E8"/><circle cx="148" cy="70" r="5" fill="#FAF4E8"/>
      </svg>
    `),
  },
  {
    id: 'rom-lip-kiss',
    name: '红唇吻印',
    category: 'romance',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 120">
        <path d="M18 58 Q58 22 95 44 Q132 22 172 58 Q134 52 95 60 Q56 52 18 58 Z" fill="#C41E28"/>
        <path d="M24 64 Q60 72 95 66 Q130 72 166 64 Q132 104 95 102 Q58 104 24 64 Z" fill="#B51722"/>
      </svg>
    `),
  },
  {
    id: 'rom-silver-locket',
    name: '银色爱心吊坠',
    category: 'romance',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
        <defs>
          <radialGradient id="sl" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="55%" stop-color="#C8CACE"/>
            <stop offset="100%" stop-color="#6E7278"/>
          </radialGradient>
        </defs>
        <circle cx="80" cy="24" r="12" fill="none" stroke="#9EA2A8" stroke-width="5"/>
        <path d="M80 156 C32 122, 16 86, 26 58 C36 32, 66 36, 80 60 C94 36, 124 32, 134 58 C144 86, 128 122, 80 156 Z" fill="url(#sl)" stroke="#6E7278" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'rom-love-wax',
    name: 'Love 红火漆章',
    category: 'romance',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="64" fill="#9E2226" stroke="#6E1215" stroke-width="5"/>
        <circle cx="80" cy="80" r="50" fill="#B52B30" stroke="#7E161A" stroke-width="3"/>
        <text x="80" y="90" text-anchor="middle" font-family="'Caveat', Georgia, serif" font-weight="700" font-size="42" fill="#F2CFC6">Love</text>
      </svg>
    `),
  },
  {
    id: 'rom-valentine-stamp',
    name: '玫瑰情人邮票',
    category: 'romance',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 185">
        <rect x="12" y="12" width="146" height="161" fill="#F6EBD4" stroke="#B68B5E" stroke-width="5" stroke-dasharray="9 5"/>
        <rect x="26" y="26" width="118" height="133" fill="none" stroke="#8C3B34" stroke-width="2"/>
        <text x="85" y="52" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#8C3B34">LOVE POST</text>
        <path d="M85 118 C62 102, 54 84, 60 72 C66 60, 78 62, 85 74 C92 62, 104 60, 110 72 C116 84, 108 102, 85 118 Z" fill="#9E2B2B"/>
        <text x="85" y="144" text-anchor="middle" font-family="monospace" font-size="11" fill="#8C3B34">FOREVER ✦</text>
      </svg>
    `),
  },
  {
    id: 'rom-fluffy-heart',
    name: '毛绒红爱心',
    category: 'romance',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <path d="M80 136 C30 104, 14 70, 24 44 C34 18, 64 22, 80 46 C96 22, 126 18, 136 44 C146 70, 130 104, 80 136 Z" fill="#C92228" stroke="#E04A4F" stroke-width="7" stroke-dasharray="4 4"/>
      </svg>
    `),
  },
]

// =========================================================================
// F. 旅游 / 警示 / 手帐 / 胶带 / 食物 (Completing all 21 Categories!)
// =========================================================================
export const TRAVEL_STICKERS: StickerItem[] = [
  {
    id: 'trv-boarding',
    name: '复古登机牌',
    category: 'travel',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 112">
        <rect x="8" y="10" width="244" height="92" rx="10" fill="#FAF4E6" stroke="#CBBBA0" stroke-width="2.5"/>
        <rect x="8" y="10" width="244" height="24" rx="8" fill="#2E5A7A"/>
        <text x="24" y="27" font-family="monospace" font-weight="700" font-size="12" fill="#FAF4E6">BOARDING PASS ✈</text>
        <text x="24" y="66" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="28" fill="#292A27">SHA → TYO</text>
        <text x="24" y="88" font-family="monospace" font-size="11" fill="#7D756B">GATE 08 · SEAT 12A · MOTIA AIR</text>
      </svg>
    `),
  },
  {
    id: 'trv-passport-stamp',
    name: '出境护照章',
    category: 'travel',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120">
        <rect x="12" y="16" width="156" height="88" rx="14" fill="none" stroke="#36629C" stroke-width="4"/>
        <rect x="20" y="24" width="140" height="72" rx="8" fill="none" stroke="#36629C" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="90" y="54" text-anchor="middle" font-family="monospace" font-weight="700" font-size="20" fill="#36629C">ARRIVED</text>
        <text x="90" y="80" text-anchor="middle" font-family="monospace" font-size="14" fill="#36629C">2026 · 12 · 20</text>
      </svg>
    `),
  },
  {
    id: 'trv-plane',
    name: '旅途小飞机',
    category: 'travel',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140">
        <path d="M18 82 L156 34 L126 112 L94 84 L74 106 L76 74 Z" fill="#E6EEF5" stroke="#4A6B8A" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'trv-suitcase',
    name: '复古旅行箱',
    category: 'travel',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 150">
        <path d="M68 38 V24 H112 V38" fill="none" stroke="#6E4E2E" stroke-width="6"/>
        <rect x="24" y="38" width="132" height="94" rx="14" fill="#C99B6B" stroke="#7A5634" stroke-width="3"/>
        <rect x="46" y="38" width="14" height="94" fill="#7A5634"/>
        <rect x="120" y="38" width="14" height="94" fill="#7A5634"/>
        <rect x="70" y="70" width="40" height="26" rx="4" fill="#FAF2E2" transform="rotate(-12 90 83)"/>
      </svg>
    `),
  },
]

export const CAUTION_STICKERS: StickerItem[] = [
  {
    id: 'caut-tape',
    name: 'CAUTION 警戒胶带',
    category: 'caution',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 68">
        <rect x="6" y="10" width="268" height="48" fill="#F6C828" stroke="#1A1A1A" stroke-width="3"/>
        <text x="140" y="42" text-anchor="middle" font-family="'Arial Black', sans-serif" font-weight="900" font-size="22" letter-spacing="3" fill="#1A1A1A">⚠ CAUTION ⚠</text>
      </svg>
    `),
  },
  {
    id: 'caut-fragile',
    name: 'FRAGILE 易碎贴纸',
    category: 'caution',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 90">
        <rect x="8" y="10" width="214" height="70" rx="6" fill="#D4332A"/>
        <rect x="16" y="18" width="198" height="54" rx="3" fill="none" stroke="#FFFDF8" stroke-width="2.5"/>
        <text x="115" y="54" text-anchor="middle" font-family="'Arial Black', sans-serif" font-weight="900" font-size="28" letter-spacing="2" fill="#FFFDF8">FRAGILE</text>
      </svg>
    `),
  },
  {
    id: 'caut-secret',
    name: 'TOP SECRET 红章',
    category: 'caution',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 84">
        <rect x="10" y="12" width="210" height="60" rx="4" fill="none" stroke="#C82828" stroke-width="4.5"/>
        <text x="115" y="52" text-anchor="middle" font-family="'Arial Black', sans-serif" font-weight="900" font-size="26" letter-spacing="2" fill="#C82828">TOP SECRET</text>
      </svg>
    `),
  },
  {
    id: 'caut-barcode',
    name: '复古条形码标签',
    category: 'caution',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 96">
        <rect x="8" y="8" width="204" height="80" rx="6" fill="#FAF8F3" stroke="#292A27" stroke-width="2"/>
        <g fill="#292A27">
          <rect x="26" y="18" width="4" height="44"/><rect x="34" y="18" width="8" height="44"/>
          <rect x="48" y="18" width="3" height="44"/><rect x="56" y="18" width="6" height="44"/>
          <rect x="68" y="18" width="10" height="44"/><rect x="84" y="18" width="4" height="44"/>
          <rect x="94" y="18" width="7" height="44"/><rect x="108" y="18" width="3" height="44"/>
          <rect x="116" y="18" width="9" height="44"/><rect x="132" y="18" width="4" height="44"/>
          <rect x="142" y="18" width="6" height="44"/><rect x="154" y="18" width="10" height="44"/>
          <rect x="170" y="18" width="4" height="44"/><rect x="180" y="18" width="8" height="44"/>
        </g>
        <text x="110" y="78" text-anchor="middle" font-family="monospace" font-size="11" letter-spacing="4" fill="#292A27">2026-MOTIA-01</text>
      </svg>
    `),
  },
]

export const JOURNAL_STICKERS: StickerItem[] = [
  {
    id: 'jrn-sticky-note',
    name: '黄油便利贴',
    category: 'journal',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 170">
        <path d="M14 14 H156 V132 L128 156 H14 Z" fill="#F9E89C" stroke="#DFC96E" stroke-width="2"/>
        <path d="M128 156 V132 H156 Z" fill="#E8D27A"/>
        <line x1="30" y1="54" x2="136" y2="54" stroke="#B69E4B" stroke-width="1.5" opacity="0.55"/>
        <line x1="30" y1="84" x2="136" y2="84" stroke="#B69E4B" stroke-width="1.5" opacity="0.55"/>
        <line x1="30" y1="114" x2="112" y2="114" stroke="#B69E4B" stroke-width="1.5" opacity="0.55"/>
      </svg>
    `),
  },
  {
    id: 'jrn-todo',
    name: 'TO DO 方格便签',
    category: 'journal',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200">
        <rect x="12" y="12" width="156" height="176" rx="4" fill="#FAF7F0" stroke="#D5CCB8" stroke-width="2.5"/>
        <text x="90" y="42" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="20" fill="#292A27">TO DO LIST</text>
        <g stroke="#B8AF9E" stroke-width="2" fill="none">
          <rect x="28" y="62" width="14" height="14"/><line x1="52" y1="74" x2="150" y2="74"/>
          <rect x="28" y="96" width="14" height="14"/><line x1="52" y1="108" x2="150" y2="108"/>
          <rect x="28" y="130" width="14" height="14"/><line x1="52" y1="142" x2="150" y2="142"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'jrn-film-strip',
    name: '胶卷底片装饰条',
    category: 'journal',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 84">
        <rect x="8" y="10" width="244" height="64" rx="4" fill="#22201E"/>
        <g fill="#F2EFE7">
          <rect x="20" y="16" width="14" height="8" rx="2"/><rect x="50" y="16" width="14" height="8" rx="2"/>
          <rect x="80" y="16" width="14" height="8" rx="2"/><rect x="110" y="16" width="14" height="8" rx="2"/>
          <rect x="140" y="16" width="14" height="8" rx="2"/><rect x="170" y="16" width="14" height="8" rx="2"/>
          <rect x="200" y="16" width="14" height="8" rx="2"/><rect x="228" y="16" width="14" height="8" rx="2"/>
          <rect x="20" y="60" width="14" height="8" rx="2"/><rect x="50" y="60" width="14" height="8" rx="2"/>
          <rect x="80" y="60" width="14" height="8" rx="2"/><rect x="110" y="60" width="14" height="8" rx="2"/>
          <rect x="140" y="60" width="14" height="8" rx="2"/><rect x="170" y="60" width="14" height="8" rx="2"/>
          <rect x="200" y="60" width="14" height="8" rx="2"/><rect x="228" y="60" width="14" height="8" rx="2"/>
        </g>
        <text x="130" y="47" text-anchor="middle" font-family="monospace" font-size="14" letter-spacing="4" fill="#FFA447">KODAK 400 · 36A</text>
      </svg>
    `),
  },
  {
    id: 'jrn-torn-kraft',
    name: '撕边牛皮纸片',
    category: 'journal',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120">
        <path d="M14 18 L206 14 L200 40 L210 64 L198 88 L204 106 L12 104 L20 78 L10 52 L18 32 Z" fill="#DFD1BC" stroke="#C4B39A" stroke-width="2"/>
      </svg>
    `),
  },
]

export const TAPE_STICKERS: StickerItem[] = [
  {
    id: 'tape-cross-pinkdot',
    name: '黑底粉点交叉胶带',
    category: 'tapes',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <defs>
          <pattern id="bpd" width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#18181A"/>
            <circle cx="9" cy="9" r="3.2" fill="#F8A8C6"/>
          </pattern>
        </defs>
        <rect x="14" y="68" width="152" height="42" fill="url(#bpd)" transform="rotate(42 90 90)"/>
        <rect x="14" y="68" width="152" height="42" fill="url(#bpd)" transform="rotate(-42 90 90)"/>
      </svg>
    `),
  },
  {
    id: 'tape-red-stars',
    name: '红底白星胶带',
    category: 'tapes',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 74">
        <path d="M10 12 L250 10 L244 26 L252 40 L244 54 L250 64 L10 62 L16 48 L8 34 L16 20 Z" fill="#C92A2A"/>
        <text x="130" y="45" text-anchor="middle" font-size="22" letter-spacing="14" fill="#FFFDF8">★ ★ ★ ★ ★</text>
      </svg>
    `),
  },
  {
    id: 'tape-frost-clear',
    name: '透明磨砂胶带',
    category: 'tapes',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 70">
        <path d="M12 10 L248 10 L242 25 L250 38 L243 52 L248 62 L10 62 L16 46 L9 34 L16 20 Z" fill="#FFFFFF" fill-opacity="0.58" stroke="#D8D2C5" stroke-width="1.5"/>
      </svg>
    `),
  },
  {
    id: 'tape-blue-stripe',
    name: '海盐蓝斜纹胶带',
    category: 'tapes',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 70">
        <defs>
          <pattern id="bs" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="20" height="20" fill="#B8DCE8"/>
            <rect width="8" height="20" fill="#FFFFFF" fill-opacity="0.6"/>
          </pattern>
        </defs>
        <path d="M12 10 L248 10 L242 25 L250 38 L243 52 L248 62 L10 62 L16 46 L9 34 L16 20 Z" fill="url(#bs)" fill-opacity="0.92"/>
      </svg>
    `),
  },
]

export const FOOD_STICKERS: StickerItem[] = [
  {
    id: 'food-macaron',
    name: '马卡龙三层塔',
    category: 'food',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 180">
        <rect x="28" y="120" width="94" height="32" rx="14" fill="#F4B6C8"/>
        <rect x="26" y="132" width="98" height="8" rx="4" fill="#FFF7F9"/>
        <rect x="30" y="76" width="90" height="32" rx="14" fill="#BFE8DC"/>
        <rect x="28" y="88" width="94" height="8" rx="4" fill="#FFFDF8"/>
        <rect x="34" y="32" width="82" height="32" rx="14" fill="#F8E29B"/>
        <rect x="32" y="44" width="86" height="8" rx="4" fill="#FFFDF8"/>
      </svg>
    `),
  },
  {
    id: 'food-iced-coffee',
    name: '冰美式拿铁',
    category: 'food',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 185">
        <line x1="78" y1="12" x2="68" y2="54" stroke="#292A27" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 52 H110 L98 164 H42 Z" fill="#E6CFAF" stroke="#B69874" stroke-width="3"/>
        <path d="M34 86 H106 L98 164 H42 Z" fill="#8C5A34"/>
        <rect x="24" y="44" width="92" height="14" rx="7" fill="#FAF8F3" stroke="#CFC7B8" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'food-strawberry',
    name: '奶油水润草莓',
    category: 'food',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 165">
        <path d="M75 148 C34 128, 22 76, 38 48 C50 28, 100 28, 112 48 C128 76, 116 128, 75 148 Z" fill="#F08A9B" stroke="#C95A6E" stroke-width="2.5"/>
        <path d="M46 42 Q75 24 104 42 L88 52 L75 38 L62 52 Z" fill="#5D9A54"/>
        <g fill="#FFF5F7" opacity="0.75">
          <circle cx="56" cy="76" r="2.5"/><circle cx="75" cy="84" r="2.5"/><circle cx="94" cy="76" r="2.5"/>
          <circle cx="64" cy="108" r="2.5"/><circle cx="86" cy="108" r="2.5"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'food-croissant',
    name: '黄油牛角可颂',
    category: 'food',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 120">
        <path d="M22 86 C26 36, 70 20, 95 22 C120 20, 164 36, 168 86 C150 96, 134 86, 126 74 C112 86, 78 86, 64 74 C56 86, 40 96, 22 86 Z" fill="#DC9A4E" stroke="#9E6224" stroke-width="3"/>
        <path d="M62 32 Q68 56 64 74 M128 32 Q122 56 126 74" stroke="#9E6224" stroke-width="2.5" fill="none"/>
      </svg>
    `),
  },
  {
    id: 'food-peach',
    name: '蜜桃水果贴纸',
    category: 'food',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="pch" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#FFEAD8"/>
            <stop offset="55%" stop-color="#F7A89E"/>
            <stop offset="100%" stop-color="#E27370"/>
          </radialGradient>
        </defs>
        <path d="M80 140 C34 128, 22 84, 34 56 C44 34, 72 34, 80 46 C88 34, 116 34, 126 56 C138 84, 126 128, 80 140 Z" fill="url(#pch)"/>
        <ellipse cx="96" cy="30" rx="20" ry="10" fill="#6AA862" transform="rotate(-24 96 30)"/>
      </svg>
    `),
  },
]
