/**
 * AI helper abstraction layer.
 * In production, replace generateCode() with a real LLM API call.
 */

const CODE_TEMPLATES: Record<string, string> = {
  default: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450;
canvas.height = 400;

ctx.fillStyle = '#1a1a2e';
ctx.fillRect(0, 0, 450, 400);

ctx.fillStyle = '#e94560';
ctx.font = '24px sans-serif';
ctx.textAlign = 'center';
ctx.fillText('Your creation will appear here!', 225, 200);

ctx.font = '16px sans-serif';
ctx.fillStyle = '#0f3460';
ctx.fillText('Try describing what you want to build', 225, 240);`,

  snake: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450; canvas.height = 400;
const GRID = 20;
let snake = [{x:5,y:5}], dir = {x:1,y:0};
let food = {x:10,y:10}, score = 0, speed = 120;

document.addEventListener('keydown', e => {
  const map = {ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}};
  const d = map[e.key];
  if (d && (d.x !== -dir.x || d.y !== -dir.y)) dir = d;
});

function spawn() {
  food = {x:Math.floor(Math.random()*(canvas.width/GRID)),y:Math.floor(Math.random()*(canvas.height/GRID))};
}

function loop() {
  const head = {x:snake[0].x+dir.x,y:snake[0].y+dir.y};
  if(head.x<0||head.y<0||head.x>=canvas.width/GRID||head.y>=canvas.height/GRID) return restart();
  if(snake.some(s=>s.x===head.x&&s.y===head.y)) return restart();
  snake.unshift(head);
  if(head.x===food.x&&head.y===food.y){score++;spawn();}else snake.pop();

  ctx.fillStyle='#0a0a23';ctx.fillRect(0,0,canvas.width,canvas.height);
  snake.forEach((s,i)=>{
    ctx.fillStyle=\`hsl(\${i*12+120},90%,55%)\`;
    ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=8;
    ctx.fillRect(s.x*GRID+1,s.y*GRID+1,GRID-2,GRID-2);
  });
  ctx.shadowBlur=0;
  ctx.fillStyle='#ff4757';ctx.fillRect(food.x*GRID+2,food.y*GRID+2,GRID-4,GRID-4);
  ctx.fillStyle='#fff';ctx.font='bold 16px sans-serif';ctx.fillText('Score: '+score,10,20);
  setTimeout(loop,speed);
}
function restart(){snake=[{x:5,y:5}];dir={x:1,y:0};score=0;spawn();loop();}
loop();`,

  flappy: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450; canvas.height = 400;
let bird = {x:80,y:200,vy:0,r:15};
let pipes = [], score = 0, frame = 0, gameOver = false;
const GAP = 130, PIPE_W = 50;

canvas.addEventListener('click', () => { bird.vy = -7; if(gameOver){gameOver=false;bird.y=200;bird.vy=0;pipes=[];score=0;frame=0;} });
document.addEventListener('keydown', e => { if(e.key===' ') bird.vy = -7; });

function loop() {
  ctx.fillStyle='#1a1a2e';ctx.fillRect(0,0,450,400);
  if(!gameOver) {
    bird.vy+=0.4;bird.y+=bird.vy;
    if(frame%90===0) {
      const top=Math.random()*200+50;
      pipes.push({x:460,top,bot:top+GAP});
    }
    pipes.forEach(p=>{p.x-=2.5;});
    pipes=pipes.filter(p=>p.x>-PIPE_W);
    pipes.forEach(p=>{
      if(bird.x+bird.r>p.x&&bird.x-bird.r<p.x+PIPE_W&&(bird.y-bird.r<p.top||bird.y+bird.r>p.bot))gameOver=true;
      if(p.x+PIPE_W===Math.floor(bird.x))score++;
    });
    if(bird.y>400||bird.y<0)gameOver=true;
    frame++;
  }
  pipes.forEach(p=>{
    const grad=ctx.createLinearGradient(p.x,0,p.x+PIPE_W,0);
    grad.addColorStop(0,'#00b894');grad.addColorStop(1,'#00cec9');
    ctx.fillStyle=grad;
    ctx.fillRect(p.x,0,PIPE_W,p.top);ctx.fillRect(p.x,p.bot,PIPE_W,400-p.bot);
  });
  ctx.fillStyle='#fdcb6e';ctx.beginPath();ctx.arc(bird.x,bird.y,bird.r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bird.x+5,bird.y-3,5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#2d3436';ctx.beginPath();ctx.arc(bird.x+7,bird.y-3,2.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#e17055';ctx.beginPath();ctx.moveTo(bird.x+bird.r,bird.y);ctx.lineTo(bird.x+bird.r+10,bird.y-3);ctx.lineTo(bird.x+bird.r+10,bird.y+3);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 24px sans-serif';ctx.textAlign='center';ctx.fillText(score+'',225,40);
  if(gameOver){ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(0,0,450,400);ctx.fillStyle='#fff';ctx.fillText('Game Over! Click to retry',225,200);}
  requestAnimationFrame(loop);
}
loop();`,

  clicker: `let cookies = 0, cps = 0;
const upgrades = [
  {name:'Auto-Clicker',cost:15,cps:1,owned:0,icon:'👆'},
  {name:'Robot',cost:100,cps:8,owned:0,icon:'🤖'},
  {name:'Factory',cost:500,cps:50,owned:0,icon:'🏭'},
  {name:'Portal',cost:2500,cps:300,owned:0,icon:'🌀'},
];
const g = document.getElementById('game');
function render(){
  g.innerHTML=\`<div style="font-family:sans-serif;text-align:center;padding:15px;background:#1a1a2e;height:100%;color:white;overflow:auto">
    <div style="font-size:18px;color:#a29bfe">\${cps}/sec</div>
    <div style="font-size:32px;font-weight:bold;margin:5px 0">🍪 \${Math.floor(cookies).toLocaleString()}</div>
    <button id="cb" style="font-size:64px;cursor:pointer;background:none;border:none;transition:transform 0.1s;display:block;margin:10px auto">🍪</button>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:400px;margin:0 auto">
    \${upgrades.map((u,i)=>\`<button onclick="window._buy(\${i})" style="padding:10px;border:2px solid \${cookies>=u.cost?'#6c5ce7':'#333'};border-radius:12px;background:\${cookies>=u.cost?'#2d2d5e':'#1a1a2e'};color:white;cursor:pointer;text-align:left">
      <span style="font-size:24px">\${u.icon}</span> <b>\${u.name}</b><br>
      <small>Cost: \${u.cost} | +\${u.cps}/s | Owned: \${u.owned}</small>
    </button>\`).join('')}</div></div>\`;
  document.getElementById('cb').onclick=()=>{cookies++;render();};
}
window._buy=i=>{if(cookies>=upgrades[i].cost){cookies-=upgrades[i].cost;cps+=upgrades[i].cps;upgrades[i].owned++;upgrades[i].cost=Math.floor(upgrades[i].cost*1.4);render();}};
setInterval(()=>{cookies+=cps;render();},1000);
render();`,

  drawing: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450; canvas.height = 400;
let painting = false, hue = 0, brushSize = 4;
ctx.fillStyle = '#1a1a2e'; ctx.fillRect(0, 0, 450, 400);
ctx.lineCap = 'round'; ctx.lineJoin = 'round';

canvas.addEventListener('mousedown', e => { painting = true; ctx.beginPath(); const r = canvas.getBoundingClientRect(); ctx.moveTo(e.clientX - r.left, e.clientY - r.top); });
canvas.addEventListener('mouseup', () => painting = false);
canvas.addEventListener('mouseleave', () => painting = false);
canvas.addEventListener('mousemove', e => {
  if (!painting) return;
  const r = canvas.getBoundingClientRect();
  ctx.strokeStyle = \`hsl(\${hue}, 100%, 60%)\`;
  ctx.lineWidth = brushSize;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = 10;
  ctx.lineTo(e.clientX - r.left, e.clientY - r.top);
  ctx.stroke();
  hue = (hue + 2) % 360;
});`,

  bouncing: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 450; canvas.height = 400;
let balls = [];
for(let i=0;i<8;i++) balls.push({
  x:Math.random()*400+25,y:Math.random()*350+25,
  vx:(Math.random()-0.5)*6,vy:(Math.random()-0.5)*6,
  r:Math.random()*15+10,hue:Math.random()*360
});
function draw(){
  ctx.fillStyle='rgba(10,10,35,0.15)';ctx.fillRect(0,0,450,400);
  balls.forEach(b=>{
    b.x+=b.vx;b.y+=b.vy;
    if(b.x-b.r<0||b.x+b.r>450){b.vx*=-1;b.hue=(b.hue+60)%360;}
    if(b.y-b.r<0||b.y+b.r>400){b.vy*=-1;b.hue=(b.hue+60)%360;}
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
    ctx.fillStyle=\`hsl(\${b.hue},90%,55%)\`;
    ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=20;
    ctx.fill();ctx.shadowBlur=0;
  });
  requestAnimationFrame(draw);
}
draw();`,
};

function pickTemplate(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('snake')) return CODE_TEMPLATES.snake;
  if (lower.includes('flappy') || lower.includes('bird') || lower.includes('fly')) return CODE_TEMPLATES.flappy;
  if (lower.includes('click') || lower.includes('cookie') || lower.includes('idle') || lower.includes('tycoon')) return CODE_TEMPLATES.clicker;
  if (lower.includes('draw') || lower.includes('paint') || lower.includes('art')) return CODE_TEMPLATES.drawing;
  if (lower.includes('bounce') || lower.includes('ball')) return CODE_TEMPLATES.bouncing;
  return CODE_TEMPLATES.default;
}

export async function generateCode(prompt: string): Promise<{ code: string; explanation: string }> {
  // Simulate API latency
  await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));

  const code = pickTemplate(prompt);
  const explanation = `I created a project based on your idea: "${prompt}". The code uses HTML Canvas for rendering and JavaScript for interactivity. Try modifying the colors, speeds, or sizes to make it your own!`;

  return { code, explanation };
}

export async function explainCode(code: string): Promise<string> {
  await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
  return `This code creates an interactive project using JavaScript! Here's what it does:\n\n1. It sets up a canvas element for drawing graphics\n2. It uses variables to track the state (like positions, scores, etc.)\n3. It listens for user input (keyboard or mouse)\n4. It has a game loop that updates and redraws everything\n\nTry changing the numbers to see what happens! For example, changing colors, speeds, or sizes.`;
}

export async function fixCode(code: string): Promise<{ code: string; explanation: string }> {
  await new Promise(r => setTimeout(r, 500 + Math.random() * 700));
  return {
    code,
    explanation: "I checked your code and everything looks good! If you're seeing issues, try:\n\n1. Make sure the canvas element exists\n2. Check that all variables are defined before use\n3. Look for any typos in function names\n\nWant me to add anything specific?",
  };
}

export async function improveCode(code: string): Promise<{ code: string; explanation: string }> {
  await new Promise(r => setTimeout(r, 700 + Math.random() * 1000));
  const improved = code
    .replace(/ctx\.shadowBlur\s*=\s*0/g, 'ctx.shadowBlur=15')
    .replace(/'#fff'/g, "'#ffeaa7'")
    .replace(/'#0f0'/g, "'#00ff88'");
  return {
    code: improved,
    explanation: "I made your project cooler! Added glow effects and upgraded the colors. The visuals should pop more now!",
  };
}
