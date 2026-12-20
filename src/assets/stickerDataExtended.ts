import { svgUrl, type StickerItem } from './stickerDataAlpha'

// =========================================================================
// 数码 (Complete iOS / macOS UI Plog Pack — Matching All 5 Digital Screenshots!)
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
    id: 'ios-waveform',
    name: '语音波形胶囊',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64">
        <rect x="6" y="10" width="248" height="44" rx="22" fill="#9E9EA6" fill-opacity="0.92"/>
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
    id: 'ios-select-menu-dark',
    name: 'Select / Paste 黑色菜单',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 66">
        <rect x="8" y="10" width="244" height="40" rx="9" fill="#1C1C1E"/>
        <polygon points="124,50 136,50 130,58" fill="#1C1C1E"/>
        <line x1="82" y1="16" x2="82" y2="44" stroke="#3A3A3C"/>
        <line x1="176" y1="16" x2="176" y2="44" stroke="#3A3A3C"/>
        <text x="45" y="35" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#FFFFFF">Select</text>
        <text x="129" y="35" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#FFFFFF">Select All</text>
        <text x="214" y="35" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#FFFFFF">Paste</text>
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
        <rect x="6" y="10" width="228" height="48" rx="24" fill="#1C1C1E" fill-opacity="0.9"/>
        <text x="42" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">0.5</text>
        <circle cx="94" cy="34" r="18" fill="#3A3A3C"/>
        <text x="94" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" fill="#FFD60A">1x</text>
        <text x="148" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">2</text>
        <text x="196" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#FFFFFF" opacity="0.8">3</text>
      </svg>
    `),
  },
  {
    id: 'ios-dynamic-call',
    name: '灵动岛来电胶囊',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 74">
        <rect x="6" y="10" width="258" height="54" rx="27" fill="#0B0B0D"/>
        <circle cx="34" cy="37" r="15" fill="#2997F5"/>
        <text x="60" y="34" font-family="Inter, sans-serif" font-weight="600" font-size="13" fill="#FFFFFF">Incoming Call</text>
        <text x="60" y="49" font-family="Inter, sans-serif" font-size="10" fill="#8E8E93">mobile</text>
        <circle cx="198" cy="37" r="15" fill="#FF3B30"/>
        <circle cx="236" cy="37" r="15" fill="#34C759"/>
        <path d="M191 39 Q198 33 205 39" stroke="#FFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M230 35 Q236 42 242 35" stroke="#FFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'ios-cut-copy-light',
    name: 'Cut / Copy 白色菜单',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 62">
        <rect x="8" y="10" width="254" height="38" rx="10" fill="#FFFFFF" stroke="#E2E2E7" stroke-width="1.5"/>
        <polygon points="129,48 141,48 135,55" fill="#FFFFFF"/>
        <text x="135" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#1C1C1E" word-spacing="10">Cut  |  Copy  |  Look Up  |  Translate ›</text>
      </svg>
    `),
  },
  {
    id: 'ios-imessage-dark',
    name: 'iMessage 深色输入框',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 60">
        <rect x="8" y="10" width="254" height="40" rx="20" fill="#111113" stroke="#3A3A3C" stroke-width="1.5"/>
        <text x="26" y="35" font-family="Inter, sans-serif" font-size="14" fill="#636366">iMessage</text>
        <circle cx="240" cy="30" r="11" fill="#2C2C2E"/>
        <rect x="238" y="24" width="4" height="9" rx="2" fill="#AEAEB2"/>
      </svg>
    `),
  },
  {
    id: 'ios-faceid-alert',
    name: 'Face ID 弹窗',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 190">
        <rect x="10" y="10" width="210" height="170" rx="20" fill="#F2F2F7" stroke="#D1D1D6" stroke-width="2"/>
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
    id: 'ios-music-mini',
    name: '音乐播放迷你条',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 96">
        <rect x="8" y="10" width="234" height="76" rx="18" fill="#161618"/>
        <text x="125" y="31" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="12" fill="#FFFFFF">Sweet Melody</text>
        <rect x="28" y="42" width="194" height="4" rx="2" fill="#3A3A3C"/>
        <rect x="28" y="42" width="112" height="4" rx="2" fill="#FFFFFF"/>
        <text x="125" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" fill="#FFFFFF" letter-spacing="18">⏮ ⏸ ⏭</text>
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
    id: 'ios-cursor-mac',
    name: 'macOS 经典黑光标',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160">
        <polygon points="28,16 28,124 56,98 74,138 92,130 74,90 108,90" fill="#111113" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'ios-spinner',
    name: '系统加载菊花圈',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <g transform="translate(75,75)" stroke-width="10" stroke-linecap="round">
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="1.0"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.88" transform="rotate(30)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.76" transform="rotate(60)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.64" transform="rotate(90)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.52" transform="rotate(120)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.42" transform="rotate(150)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.34" transform="rotate(180)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.28" transform="rotate(210)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.22" transform="rotate(240)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.18" transform="rotate(270)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.14" transform="rotate(300)"/>
          <line y1="-52" y2="-30" stroke="#FFFFFF" opacity="0.11" transform="rotate(330)"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'ios-emoji-slider-light',
    name: '心动滑动条 (浅色)',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84">
        <rect x="10" y="14" width="220" height="56" rx="14" fill="#FFFFFF" stroke="#E5E5EA" stroke-width="1.5"/>
        <rect x="30" y="38" width="180" height="8" rx="4" fill="#E5E5EA"/>
        <rect x="30" y="38" width="136" height="8" rx="4" fill="#EC4899"/>
        <text x="166" y="51" text-anchor="middle" font-size="26">😍</text>
      </svg>
    `),
  },
  {
    id: 'ios-emoji-slider-dark',
    name: '心动滑动条 (深色)',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84">
        <rect x="10" y="14" width="220" height="56" rx="14" fill="#121214"/>
        <rect x="30" y="38" width="180" height="8" rx="4" fill="#3A3A3C"/>
        <rect x="30" y="38" width="118" height="8" rx="4" fill="#EC4899"/>
        <text x="148" y="51" text-anchor="middle" font-size="26">😍</text>
      </svg>
    `),
  },
  {
    id: 'ios-mac-folder',
    name: 'macOS 天蓝文件夹',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 144">
        <path d="M16 28 H68 L82 44 H164 A8 8 0 0 1 172 52 V122 A8 8 0 0 1 164 130 H16 A8 8 0 0 1 8 122 V36 A8 8 0 0 1 16 28 Z" fill="#5AC8FA"/>
        <rect x="8" y="48" width="164" height="82" rx="10" fill="#72D4FF"/>
      </svg>
    `),
  },
  {
    id: 'ios-finder',
    name: 'Finder 笑脸图标',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <rect x="15" y="15" width="120" height="120" rx="28" fill="#E8EEF5"/>
        <path d="M43 15 H78 C70 54, 68 84, 78 135 H43 A28 28 0 0 1 15 107 V43 A28 28 0 0 1 43 15 Z" fill="#2A9DF4"/>
        <line x1="50" y1="50" x2="50" y2="66" stroke="#1C2833" stroke-width="5" stroke-linecap="round"/>
        <line x1="100" y1="50" x2="100" y2="66" stroke="#1C2833" stroke-width="5" stroke-linecap="round"/>
        <path d="M46 96 Q75 118 104 96" fill="none" stroke="#1C2833" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'ios-photos-flower',
    name: '相册彩虹花图标',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <rect x="15" y="15" width="120" height="120" rx="28" fill="#FFFFFF" stroke="#E5E5EA" stroke-width="2"/>
        <g transform="translate(75,75)" fill-opacity="0.82">
          <ellipse cy="-24" rx="14" ry="24" fill="#FF9500"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#FFCC00" transform="rotate(45)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#34C759" transform="rotate(90)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#5AC8FA" transform="rotate(135)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#007AFF" transform="rotate(180)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#AF52DE" transform="rotate(225)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#FF2D55" transform="rotate(270)"/>
          <ellipse cy="-24" rx="14" ry="24" fill="#FF3B30" transform="rotate(315)"/>
        </g>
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
    id: 'ios-temp-ring',
    name: '锁屏气温环 67°',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="58" fill="#1C1C1E" fill-opacity="0.84"/>
        <path d="M40 104 A44 44 0 1 1 110 104" fill="none" stroke="#636366" stroke-width="8" stroke-linecap="round"/>
        <circle cx="102" cy="40" r="4.5" fill="#FFFFFF"/>
        <text x="75" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="32" fill="#FFFFFF">67</text>
        <text x="75" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#D1D1D6">50   78</text>
      </svg>
    `),
  },
  {
    id: 'ios-aqi-ring',
    name: '锁屏空气环 27 AQI',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="58" fill="#1C1C1E" fill-opacity="0.84"/>
        <path d="M40 104 A44 44 0 1 1 110 104" fill="none" stroke="#34C759" stroke-width="8" stroke-linecap="round"/>
        <text x="75" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="30" fill="#FFFFFF">27</text>
        <text x="75" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#AEAEB2">AQI</text>
      </svg>
    `),
  },
  {
    id: 'ios-battery-4ring',
    name: '四环电量小组件',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <rect x="12" y="12" width="136" height="136" rx="28" fill="#1C1C1E"/>
        <g fill="none" stroke="#34C759" stroke-width="6">
          <circle cx="52" cy="52" r="22"/><circle cx="108" cy="52" r="22"/>
          <circle cx="52" cy="108" r="22"/><circle cx="108" cy="108" r="22"/>
        </g>
        <text x="52" y="58" text-anchor="middle" font-size="16" fill="#FFF">📱</text>
        <text x="108" y="58" text-anchor="middle" font-size="16" fill="#FFF">⌚</text>
        <text x="52" y="114" text-anchor="middle" font-size="16" fill="#FFF">🎧</text>
        <text x="108" y="114" text-anchor="middle" font-size="16" fill="#FFF">🔋</text>
      </svg>
    `),
  },
  {
    id: 'ios-notes-card',
    name: '备忘录小组件',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <rect x="12" y="12" width="156" height="156" rx="24" fill="#1C1C1E"/>
        <path d="M12 36 A24 24 0 0 1 36 12 H144 A24 24 0 0 1 168 36 V52 H12 Z" fill="#F5C211"/>
        <text x="28" y="38" font-family="Inter, sans-serif" font-weight="700" font-size="15" fill="#1C1C1E">Notes</text>
        <text x="28" y="84" font-family="Inter, sans-serif" font-weight="600" font-size="13" fill="#FFFFFF">Happiest Moments</text>
        <text x="28" y="138" font-family="Inter, sans-serif" font-size="11" fill="#8E8E93">Yesterday</text>
      </svg>
    `),
  },
  {
    id: 'ios-volume-pill',
    name: '音量调节胶囊',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 200">
        <rect x="16" y="12" width="64" height="176" rx="24" fill="#0B0B0D"/>
        <path d="M16 118 H80 V164 A24 24 0 0 1 56 188 H40 A24 24 0 0 1 16 164 Z" fill="#9E9EA6"/>
        <text x="48" y="162" text-anchor="middle" font-size="20" fill="#FFFFFF">🔊</text>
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
// Y2K 像素电脑界面（搭配实拍银色相机、GameBoy掌机、黑胶唱片、磁带使用）
// =========================================================================
export const Y2K_STICKERS: StickerItem[] = [
  {
    id: 'y2k-loading-win',
    name: 'Win98 复古进度窗',
    category: 'y2k',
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
    id: 'y2k-pc',
    name: '千禧像素电脑',
    category: 'y2k',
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
    name: '像素等待沙漏',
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
    id: 'y2k-pixel-hand',
    name: '像素小手点击光标',
    category: 'y2k',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 150">
        <path d="M52 16 H68 V64 H82 V56 H96 V66 H108 V106 L94 134 H44 L24 94 L38 82 L52 96 Z" fill="#FFFFFF" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'y2k-leopard-heart',
    name: '千禧辣妹豹纹心',
    category: 'y2k',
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
]

// =========================================================================
// 平面票据 / 警示贴 / 手帐便签 / 胶带
// =========================================================================
export const TRAVEL_STICKERS: StickerItem[] = [
  {
    id: 'trv-boarding',
    name: '复古登机牌票根',
    category: 'travel',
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
    name: '出入境印章',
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
]

export const CAUTION_STICKERS: StickerItem[] = [
  {
    id: 'caut-tape',
    name: 'CAUTION 警戒胶带',
    category: 'caution',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 68">
        <rect x="6" y="10" width="268" height="48" fill="#F6C828" stroke="#1A1A1A" stroke-width="3"/>
        <text x="140" y="42" text-anchor="middle" font-family="'Arial Black', sans-serif" font-weight="900" font-size="22" letter-spacing="3" fill="#1A1A1A">⚠ CAUTION ⚠</text>
      </svg>
    `),
  },
  {
    id: 'caut-fragile',
    name: 'FRAGILE 易碎品贴',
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
    name: 'TOP SECRET 机密章',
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
    name: '商品条形码标签',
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
    name: '黄油折角便利贴',
    category: 'journal',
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
    name: 'TO DO LIST 清单纸',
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
    name: 'KODAK 胶卷齿孔条',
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
]

export const TAPE_STICKERS: StickerItem[] = [
  {
    id: 'tape-cross-pinkdot',
    name: '黑底粉点交叉胶带',
    category: 'tapes',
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
    name: '红底白星和纸胶带',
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
    name: '半透明磨砂胶带',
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

// Replaced 100% by REAL_PHOTO_STICKERS in stickerDataReal.ts!
export const MINT_EXTRA_STICKERS: StickerItem[] = []
export const FLOWER_STICKERS: StickerItem[] = []
export const ROMANCE_STICKERS: StickerItem[] = []
export const FOOD_STICKERS: StickerItem[] = []
