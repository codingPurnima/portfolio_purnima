const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const projects = [
  {
    id: 'retrostack',
    name: 'RetroStack',
    screens: [
      { name: 'main.webp', title: 'RetroStack - Arcade Gameplay', subtitle: 'Box Stacking Engine and Physics Loop', tag: 'GAMEPLAY' },
      { name: 'gameplay.webp', title: 'RetroStack - Combo Alignment', subtitle: 'Dynamic Difficulty and Speed Tuning', tag: 'PHYSICS' },
      { name: 'menu.webp', title: 'RetroStack - Controls and High Scores', subtitle: 'Tactile D-Pad and Local Persistence', tag: 'INTERFACE' }
    ]
  },
  {
    id: 'mandiram',
    name: 'Mandiram',
    screens: [
      { name: 'main.webp', title: 'Mandiram - Community Events', subtitle: 'Devotional Event Registration and Capacity', tag: 'EVENTS' },
      { name: 'events.webp', title: 'Mandiram - Waitlist Queue', subtitle: 'Automated Waitlist and Seat Allocation', tag: 'WORKFLOW' },
      { name: 'admin.webp', title: 'Mandiram - Organizer Dashboard', subtitle: 'Role-Based Management and Notifications', tag: 'ADMIN' }
    ]
  },
  {
    id: 'smart-hostel-attendance',
    name: 'Smart Hostel Attendance',
    screens: [
      { name: 'main.webp', title: 'Smart Hostel - Biometric Verification', subtitle: 'OpenCV Face Embeddings and Match Score', tag: 'BIOMETRICS' },
      { name: 'verification.webp', title: 'Smart Hostel - Wi-Fi SSID Check', subtitle: 'Local Network Validation and Anti-Spoof', tag: 'SECURITY' },
      { name: 'dashboard.webp', title: 'Smart Hostel - Warden Portal', subtitle: 'Daily Attendance Audit and Leave Requests', tag: 'DASHBOARD' }
    ]
  },
  {
    id: 'docappoint',
    name: 'DocAppoint',
    screens: [
      { name: 'main.webp', title: 'DocAppoint - Doctor Schedule', subtitle: 'Slot-Based Availability and Consultation Timing', tag: 'SCHEDULE' },
      { name: 'slots.webp', title: 'DocAppoint - Conflict Validation', subtitle: 'Zero Double-Booking Slot Collision Guard', tag: 'COLLISION' },
      { name: 'booking.webp', title: 'DocAppoint - Patient Token', subtitle: 'Sequential Queue Token and Status Tracking', tag: 'BOOKING' }
    ]
  }
];

async function generate() {
  for (const p of projects) {
    const dir = path.join(process.cwd(), 'public', 'projects', p.id);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    for (let i = 0; i < p.screens.length; i++) {
      const s = p.screens[i];
      const filePath = path.join(dir, s.name);
      
      const svg = `
      <svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0f0f14"/>
            <stop offset="100%" stop-color="#181822"/>
          </linearGradient>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#252536" stroke-width="1" opacity="0.6"/>
          </pattern>
        </defs>
        
        <rect width="1280" height="720" fill="url(#bg)"/>
        <rect width="1280" height="720" fill="url(#grid)"/>
        
        <!-- Window Frame -->
        <rect x="60" y="50" width="1160" height="620" rx="14" fill="#0d0d12" stroke="#2b2b3d" stroke-width="2"/>
        <rect x="60" y="50" width="1160" height="48" rx="14" fill="#151520" stroke="#2b2b3d" stroke-width="1"/>
        
        <!-- Window Dots -->
        <circle cx="92" cy="74" r="5" fill="#ef4444" opacity="0.8"/>
        <circle cx="110" cy="74" r="5" fill="#f59e0b" opacity="0.8"/>
        <circle cx="128" cy="74" r="5" fill="#10b981" opacity="0.8"/>
        
        <text x="180" y="79" font-family="monospace" font-size="13" fill="#8888a0">demo://projects/${p.id}/${s.name}</text>
        <rect x="1100" y="63" width="90" height="22" rx="4" fill="#1f1f2e" stroke="#333348" stroke-width="1"/>
        <text x="1145" y="78" font-family="monospace" font-size="11" font-weight="bold" fill="#3b82f6" text-anchor="middle">${s.tag}</text>
        
        <!-- Content Container -->
        <rect x="95" y="130" width="1090" height="500" rx="10" fill="#12121a" stroke="#242436" stroke-width="1.5"/>
        
        <!-- Header Banner Box -->
        <rect x="135" y="170" width="720" height="85" rx="8" fill="#181824" stroke="#2d2d42" stroke-width="1"/>
        <text x="165" y="208" font-family="system-ui, -apple-system, sans-serif" font-size="23" font-weight="bold" fill="#f3f4f6">${s.title}</text>
        <text x="165" y="235" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#9ca3af">${s.subtitle}</text>
        
        <!-- Side Tag Card -->
        <rect x="880" y="170" width="265" height="85" rx="8" fill="#161622" stroke="#2d2d42" stroke-width="1"/>
        <text x="905" y="205" font-family="monospace" font-size="11" fill="#6b7280">SCREENSHOT</text>
        <text x="905" y="234" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="#f3f4f6">0${i + 1} / 03 (Demo)</text>
        
        <!-- Metric Grid -->
        <rect x="135" y="280" width="310" height="130" rx="8" fill="#151520" stroke="#252538" stroke-width="1"/>
        <text x="160" y="315" font-family="monospace" font-size="11" fill="#6b7280">EXECUTION STATE</text>
        <text x="160" y="348" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="#10b981">● Validated Workflow</text>
        <text x="160" y="380" font-family="monospace" font-size="12" fill="#8888a4">Latency: nominal</text>
        
        <rect x="470" y="280" width="310" height="130" rx="8" fill="#151520" stroke="#252538" stroke-width="1"/>
        <text x="495" y="315" font-family="monospace" font-size="11" fill="#6b7280">TARGET SYSTEM</text>
        <text x="495" y="348" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="#f3f4f6">${p.name}</text>
        <text x="495" y="380" font-family="monospace" font-size="12" fill="#3b82f6">stage: production_candidate</text>
        
        <rect x="805" y="280" width="340" height="130" rx="8" fill="#151520" stroke="#252538" stroke-width="1"/>
        <text x="830" y="315" font-family="monospace" font-size="11" fill="#6b7280">INTEGRITY CHECK</text>
        <text x="830" y="348" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="#a855f7">✓ Verified Contract</text>
        <text x="830" y="380" font-family="monospace" font-size="12" fill="#8888a4">Schemas and APIs locked</text>
        
        <!-- Workflow Pipeline Schematic -->
        <rect x="135" y="435" width="1010" height="155" rx="8" fill="#13131c" stroke="#252538" stroke-width="1"/>
        <path d="M 180 505 Q 320 460 480 515 T 780 480 T 1040 525" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="180" cy="505" r="5" fill="#3b82f6"/>
        <circle cx="480" cy="515" r="5" fill="#10b981"/>
        <circle cx="780" cy="480" r="5" fill="#8b5cf6"/>
        <circle cx="1040" cy="525" r="5" fill="#ec4899"/>
        <text x="180" y="550" font-family="monospace" font-size="12" fill="#6b7280">01_INIT</text>
        <text x="480" y="550" font-family="monospace" font-size="12" fill="#6b7280">02_DISPATCH</text>
        <text x="780" y="550" font-family="monospace" font-size="12" fill="#6b7280">03_VALIDATE</text>
        <text x="1040" y="550" font-family="monospace" font-size="12" fill="#6b7280">04_CONFIRM</text>
      </svg>
      `;
      
      await sharp(Buffer.from(svg))
        .webp({ quality: 90 })
        .toFile(filePath);
      console.log(`Generated: ${filePath}`);
    }
  }
}

generate().then(() => console.log('Successfully generated all demo WebP screenshots.'));
