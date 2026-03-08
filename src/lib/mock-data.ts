import { User, Project, Challenge, LeaderboardEntry } from './types';
import { ALL_BADGES } from './gamification';

export const CURRENT_USER: User = {
  id: 'user-1',
  username: 'PixelNinja',
  avatar: '🦊',
  level: 7,
  xp: 1850,
  xpToNextLevel: 2300,
  streak: 4,
  badges: [
    { ...ALL_BADGES[0], unlockedAt: '2026-02-01' },
    { ...ALL_BADGES[1], unlockedAt: '2026-02-10' },
    { ...ALL_BADGES[3], unlockedAt: '2026-03-05' },
    { ...ALL_BADGES[5], unlockedAt: '2026-02-20' },
  ],
  projects: [],
  completedChallenges: ['ch-1', 'ch-2', 'ch-3', 'ch-5'],
  joinedAt: '2026-01-15',
};

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Space Invaders Remix',
    description: 'A colorful space shooter with power-ups!',
    code: `// Space Invaders Game
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let player = { x: 200, y: 350, w: 40, h: 20 };
let bullets = [];
let aliens = [];
for (let r = 0; r < 3; r++)
  for (let c = 0; c < 8; c++)
    aliens.push({ x: 50 + c * 50, y: 30 + r * 40, w: 30, h: 20, alive: true });

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') player.x -= 15;
  if (e.key === 'ArrowRight') player.x += 15;
  if (e.key === ' ') bullets.push({ x: player.x + 18, y: player.y, w: 4, h: 10 });
});

function draw() {
  ctx.fillStyle = '#0a0020';
  ctx.fillRect(0, 0, 450, 400);
  ctx.fillStyle = '#0f0';
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.fillStyle = '#ff0';
  bullets.forEach(b => { b.y -= 5; ctx.fillRect(b.x, b.y, b.w, b.h); });
  aliens.filter(a => a.alive).forEach(a => {
    ctx.fillStyle = '#f0f';
    ctx.fillRect(a.x, a.y, a.w, a.h);
  });
  bullets.forEach(b => aliens.forEach(a => {
    if (a.alive && b.x < a.x + a.w && b.x + b.w > a.x && b.y < a.y + a.h && b.y + b.h > a.y)
      a.alive = false;
  }));
  requestAnimationFrame(draw);
}
draw();`,
    prompt: 'Make a space invaders game with colorful aliens and power-ups',
    authorId: 'user-2',
    authorName: 'CodeStar99',
    authorAvatar: '🐱',
    thumbnail: '🚀',
    likes: 42,
    remixes: 8,
    tags: ['game', 'arcade', 'space'],
    createdAt: '2026-03-01',
    type: 'game',
  },
  {
    id: 'proj-2',
    title: 'Rainbow Paint App',
    description: 'Draw with rainbow colors that change as you move!',
    code: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let painting = false;
let hue = 0;
ctx.fillStyle = '#111';
ctx.fillRect(0, 0, 450, 400);
ctx.lineWidth = 4;
ctx.lineCap = 'round';

canvas.addEventListener('mousedown', () => painting = true);
canvas.addEventListener('mouseup', () => { painting = false; ctx.beginPath(); });
canvas.addEventListener('mousemove', e => {
  if (!painting) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  ctx.strokeStyle = \`hsl(\${hue}, 100%, 60%)\`;
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
  hue = (hue + 1) % 360;
});`,
    prompt: 'Create a drawing app where the brush color changes like a rainbow',
    authorId: 'user-3',
    authorName: 'ArtWizard',
    authorAvatar: '🎨',
    thumbnail: '🌈',
    likes: 67,
    remixes: 15,
    tags: ['art', 'creative', 'drawing'],
    createdAt: '2026-02-28',
    type: 'art',
  },
  {
    id: 'proj-3',
    title: 'Cookie Clicker',
    description: 'Click cookies, buy upgrades, become a cookie tycoon!',
    code: `let cookies = 0;
let cps = 0;
let upgrades = [
  { name: 'Cursor', cost: 10, cps: 1, count: 0 },
  { name: 'Grandma', cost: 50, cps: 5, count: 0 },
  { name: 'Factory', cost: 200, cps: 20, count: 0 },
];
const el = id => document.getElementById(id);
const cookie = el('game');
cookie.innerHTML = '<div style="text-align:center;padding:20px"><h1 id="count">🍪 0 cookies</h1><div id="cps-display">0 per second</div><button id="click-btn" style="font-size:60px;cursor:pointer;background:none;border:none;margin:20px">🍪</button><div id="shop"></div></div>';
el('click-btn').onclick = () => { cookies++; update(); };
function update() {
  el('count').textContent = '🍪 ' + Math.floor(cookies) + ' cookies';
  el('cps-display').textContent = cps + ' per second';
  let shop = '';
  upgrades.forEach((u, i) => {
    shop += '<button onclick="buy(' + i + ')" style="margin:5px;padding:8px 16px;cursor:pointer">' + u.name + ' (cost: ' + u.cost + ') [' + u.count + ']</button>';
  });
  el('shop').innerHTML = shop;
}
window.buy = function(i) {
  if (cookies >= upgrades[i].cost) {
    cookies -= upgrades[i].cost;
    upgrades[i].count++;
    cps += upgrades[i].cps;
    upgrades[i].cost = Math.floor(upgrades[i].cost * 1.5);
    update();
  }
};
setInterval(() => { cookies += cps; update(); }, 1000);
update();`,
    prompt: 'Make a cookie clicker game with upgrades',
    authorId: 'user-4',
    authorName: 'GameGuru',
    authorAvatar: '🎯',
    thumbnail: '🍪',
    likes: 91,
    remixes: 23,
    tags: ['game', 'clicker', 'idle'],
    createdAt: '2026-02-25',
    type: 'game',
  },
  {
    id: 'proj-4',
    title: 'Particle Fireworks',
    description: 'Click anywhere to create amazing firework explosions!',
    code: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450;
canvas.height = 400;
let particles = [];

class Particle {
  constructor(x, y) {
    this.x = x; this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 1;
    this.color = \`hsl(\${Math.random() * 360}, 100%, 60%)\`;
    this.size = Math.random() * 4 + 2;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05;
    this.life -= 0.015;
  }
  draw() {
    ctx.globalAlpha = this.life;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  for (let i = 0; i < 50; i++)
    particles.push(new Particle(e.clientX - rect.left, e.clientY - rect.top));
});

function animate() {
  ctx.globalAlpha = 0.1;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 450, 400);
  ctx.globalAlpha = 1;
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();`,
    prompt: 'Create clickable firework animations with colorful particles',
    authorId: 'user-5',
    authorName: 'SparkMaker',
    authorAvatar: '✨',
    thumbnail: '🎆',
    likes: 55,
    remixes: 12,
    tags: ['animation', 'art', 'particles'],
    createdAt: '2026-03-03',
    type: 'animation',
  },
  {
    id: 'proj-5',
    title: 'Snake Game',
    description: 'Classic snake game with neon colors!',
    code: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const SIZE = 20;
let snake = [{x:10,y:10}];
let food = {x:15,y:15};
let dir = {x:1,y:0};
let score = 0;

document.addEventListener('keydown', e => {
  if(e.key==='ArrowUp'&&dir.y!==1) dir={x:0,y:-1};
  if(e.key==='ArrowDown'&&dir.y!==-1) dir={x:0,y:1};
  if(e.key==='ArrowLeft'&&dir.x!==1) dir={x:-1,y:0};
  if(e.key==='ArrowRight'&&dir.x!==-1) dir={x:1,y:0};
});

function gameLoop() {
  const head = {x:snake[0].x+dir.x, y:snake[0].y+dir.y};
  snake.unshift(head);
  if(head.x===food.x&&head.y===food.y) {
    score++;
    food = {x:Math.floor(Math.random()*22), y:Math.floor(Math.random()*20)};
  } else snake.pop();

  ctx.fillStyle='#111';
  ctx.fillRect(0,0,450,400);
  ctx.fillStyle='#0f0';
  ctx.font='16px sans-serif';
  ctx.fillText('Score: '+score, 10, 20);
  snake.forEach((s,i) => {
    ctx.fillStyle = \`hsl(\${i*10+120},100%,50%)\`;
    ctx.fillRect(s.x*SIZE, s.y*SIZE, SIZE-1, SIZE-1);
  });
  ctx.fillStyle='#f00';
  ctx.fillRect(food.x*SIZE, food.y*SIZE, SIZE-1, SIZE-1);
}
setInterval(gameLoop, 120);`,
    prompt: 'Build a snake game with colorful neon snake',
    authorId: 'user-6',
    authorName: 'RetroGamer',
    authorAvatar: '🐍',
    thumbnail: '🐍',
    likes: 78,
    remixes: 19,
    tags: ['game', 'classic', 'arcade'],
    createdAt: '2026-02-20',
    type: 'game',
  },
  {
    id: 'proj-6',
    title: 'Emoji Weather App',
    description: 'A fun weather display with animated emojis!',
    code: `const el = document.getElementById('game');
const weathers = [
  { name: 'Sunny', emoji: '☀️', bg: '#FFD700', desc: 'Perfect day!' },
  { name: 'Rainy', emoji: '🌧️', bg: '#4682B4', desc: 'Bring an umbrella!' },
  { name: 'Snowy', emoji: '❄️', bg: '#B0C4DE', desc: 'Build a snowman!' },
  { name: 'Stormy', emoji: '⛈️', bg: '#2F4F4F', desc: 'Stay inside!' },
  { name: 'Cloudy', emoji: '☁️', bg: '#808080', desc: 'Cozy vibes~' },
];
let current = 0;
function render() {
  const w = weathers[current];
  el.innerHTML = \`
    <div style="text-align:center;padding:40px;background:\${w.bg};height:100%;border-radius:12px;color:white;font-family:sans-serif">
      <div style="font-size:80px;animation:bounce 1s infinite alternate">\${w.emoji}</div>
      <h1 style="margin:10px 0">\${w.name}</h1>
      <p style="font-size:20px">\${w.desc}</p>
      <p style="font-size:24px;margin-top:20px">\${Math.floor(Math.random()*20+10)}°C</p>
      <button onclick="window.nextWeather()" style="margin-top:20px;padding:10px 30px;border:none;border-radius:20px;font-size:16px;cursor:pointer;background:rgba(255,255,255,0.3);color:white">Next City →</button>
    </div>
    <style>@keyframes bounce{from{transform:translateY(0)}to{transform:translateY(-20px)}}</style>\`;
}
window.nextWeather = () => { current = (current + 1) % weathers.length; render(); };
render();`,
    prompt: 'Create a fun weather app with animated emojis for different weather',
    authorId: 'user-7',
    authorName: 'WeatherWiz',
    authorAvatar: '🌤️',
    thumbnail: '🌈',
    likes: 34,
    remixes: 7,
    tags: ['app', 'weather', 'emoji'],
    createdAt: '2026-03-06',
    type: 'app',
  },
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'ch-1',
    title: 'Color Changer',
    description: 'Create a button that changes the background to a random color when clicked!',
    difficulty: 'beginner',
    xpReward: 50,
    prompt: 'Make a button that changes the page background to a random color',
    hints: ['Think about random RGB values', 'Use Math.random() for colors', 'Add a click event listener'],
    category: 'Basics',
    icon: '🎨',
  },
  {
    id: 'ch-2',
    title: 'Click Counter',
    description: 'Build a counter that goes up when you click a button. Add a reset button too!',
    difficulty: 'beginner',
    xpReward: 50,
    prompt: 'Create a click counter with increment and reset buttons',
    hints: ['Use a variable to track count', 'Update the display on each click', 'Add a reset to set it back to 0'],
    category: 'Basics',
    icon: '🔢',
  },
  {
    id: 'ch-3',
    title: 'Emoji Rain',
    description: 'Make emojis fall from the top of the screen like rain!',
    difficulty: 'beginner',
    xpReward: 75,
    prompt: 'Create falling emoji rain animation',
    hints: ['Use setInterval to create new emojis', 'Animate them downward', 'Random horizontal positions'],
    category: 'Animation',
    icon: '🌧️',
  },
  {
    id: 'ch-4',
    title: 'Memory Match',
    description: 'Build a card memory game where you flip cards to find matching pairs!',
    difficulty: 'intermediate',
    xpReward: 150,
    prompt: 'Make a memory card matching game with emoji pairs',
    hints: ['Create a grid of cards', 'Track flipped state', 'Check for matching pairs'],
    category: 'Games',
    icon: '🃏',
  },
  {
    id: 'ch-5',
    title: 'Bounce Ball',
    description: 'Create a ball that bounces around the screen, changing color on each bounce!',
    difficulty: 'intermediate',
    xpReward: 125,
    prompt: 'Make a bouncing ball that changes color when it hits the walls',
    hints: ['Use canvas for drawing', 'Track velocity (vx, vy)', 'Reverse velocity on wall collision'],
    category: 'Animation',
    icon: '⚽',
  },
  {
    id: 'ch-6',
    title: 'Quiz Master',
    description: 'Build a quiz app with multiple-choice questions and a score tracker!',
    difficulty: 'intermediate',
    xpReward: 150,
    prompt: 'Create a multiple choice quiz with score tracking',
    hints: ['Store questions in an array', 'Track current question index', 'Calculate score at the end'],
    category: 'Apps',
    icon: '❓',
  },
  {
    id: 'ch-7',
    title: 'Platformer',
    description: 'Create a simple platform game where a character can jump between platforms!',
    difficulty: 'advanced',
    xpReward: 250,
    prompt: 'Build a simple platformer game with jumping and platforms',
    hints: ['Add gravity physics', 'Detect platform collisions', 'Use keyboard for movement'],
    category: 'Games',
    icon: '🏃',
  },
  {
    id: 'ch-8',
    title: 'Chat Bot Buddy',
    description: 'Create a chatbot character that responds to messages with fun personality!',
    difficulty: 'advanced',
    xpReward: 300,
    prompt: 'Make a chatbot with a fun personality that can respond to messages',
    hints: ['Match keywords in user input', 'Add multiple response options', 'Give the bot a character/personality'],
    category: 'AI',
    icon: '🤖',
  },
  {
    id: 'ch-9',
    title: 'Pixel Art Editor',
    description: 'Build a pixel art editor where you can draw and export your creations!',
    difficulty: 'advanced',
    xpReward: 300,
    badgeReward: ALL_BADGES.find(b => b.id === 'explorer'),
    prompt: 'Create a pixel art editor with color palette and grid',
    hints: ['Use a grid of divs or canvas', 'Add a color picker', 'Track pixel states in a 2D array'],
    category: 'Creative',
    icon: '🖼️',
  },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user: { ...CURRENT_USER, id: 'u-10', username: 'MegaCoder', avatar: '🦄', level: 15, xp: 12500, streak: 21, badges: ALL_BADGES.slice(0, 8), projects: [], completedChallenges: [], xpToNextLevel: 15500, joinedAt: '2025-12-01' }, weeklyXp: 850 },
  { rank: 2, user: { ...CURRENT_USER, id: 'u-11', username: 'PixelQueen', avatar: '👑', level: 13, xp: 9500, streak: 14, badges: ALL_BADGES.slice(0, 7), projects: [], completedChallenges: [], xpToNextLevel: 10000, joinedAt: '2025-12-15' }, weeklyXp: 720 },
  { rank: 3, user: { ...CURRENT_USER, id: 'u-12', username: 'CodeNinja42', avatar: '🥷', level: 12, xp: 8500, streak: 10, badges: ALL_BADGES.slice(0, 6), projects: [], completedChallenges: [], xpToNextLevel: 10000, joinedAt: '2026-01-01' }, weeklyXp: 680 },
  { rank: 4, user: { ...CURRENT_USER, id: 'user-1', username: 'PixelNinja', avatar: '🦊', level: 7, xp: 1850, streak: 4, badges: ALL_BADGES.slice(0, 4), projects: [], completedChallenges: [], xpToNextLevel: 2300, joinedAt: '2026-01-15' }, weeklyXp: 420 },
  { rank: 5, user: { ...CURRENT_USER, id: 'u-14', username: 'GameBot', avatar: '🤖', level: 9, xp: 3200, streak: 7, badges: ALL_BADGES.slice(0, 5), projects: [], completedChallenges: [], xpToNextLevel: 4000, joinedAt: '2026-01-20' }, weeklyXp: 390 },
  { rank: 6, user: { ...CURRENT_USER, id: 'u-15', username: 'ArtStar', avatar: '⭐', level: 8, xp: 2600, streak: 5, badges: ALL_BADGES.slice(0, 4), projects: [], completedChallenges: [], xpToNextLevel: 3000, joinedAt: '2026-02-01' }, weeklyXp: 340 },
  { rank: 7, user: { ...CURRENT_USER, id: 'u-16', username: 'ByteKid', avatar: '🎮', level: 6, xp: 1300, streak: 3, badges: ALL_BADGES.slice(0, 3), projects: [], completedChallenges: [], xpToNextLevel: 1700, joinedAt: '2026-02-10' }, weeklyXp: 280 },
  { rank: 8, user: { ...CURRENT_USER, id: 'u-17', username: 'RocketDev', avatar: '🚀', level: 5, xp: 900, streak: 2, badges: ALL_BADGES.slice(0, 2), projects: [], completedChallenges: [], xpToNextLevel: 1200, joinedAt: '2026-02-15' }, weeklyXp: 210 },
];

export const PROMPT_SUGGESTIONS = [
  'Make a snake game with rainbow colors',
  'Create a drawing app',
  'Build a clicker game with upgrades',
  'Make fireworks when I click',
  'Create a bouncing ball animation',
  'Build a simple calculator',
  'Make a to-do list app',
  'Create a quiz game',
  'Build a virtual pet',
  'Make a platformer game',
  'Create a paint app with stickers',
  'Build a weather app with emojis',
];

export const GAME_TEMPLATES = [
  { id: 'snake', name: 'Snake Game', icon: '🐍', description: 'Classic snake with a twist!', prompt: 'Build a snake game' },
  { id: 'flappy', name: 'Flappy Bird', icon: '🐦', description: 'Tap to fly through pipes!', prompt: 'Build a flappy bird clone' },
  { id: 'platformer', name: 'Pixel Adventure', icon: '🏃', description: 'Jump and run!', prompt: 'Build a simple platformer game' },
  { id: 'clicker', name: 'Clicker Game', icon: '🍪', description: 'Click your way to victory!', prompt: 'Build a clicker game with upgrades' },
  { id: 'shooter', name: 'Space Shooter', icon: '🚀', description: 'Blast those aliens!', prompt: 'Build a space shooter game' },
  { id: 'puzzle', name: 'Puzzle Game', icon: '🧩', description: 'Solve the puzzle!', prompt: 'Build a sliding puzzle game' },
];
