/* ============================================================
   MINI IDS DASHBOARD — dashboard.html logic
   All figures are simulated DEMO / LAB DATA.
   ============================================================ */

function countUp(el, target, duration = 800){
  const start = performance.now();
  function frame(now){
    const p = Math.min(1, (now - start) / duration);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
    if(p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function renderStats(){
  countUp(document.getElementById('statTotal'), IDS_STATS.totalEvents);
  countUp(document.getElementById('statCritical'), IDS_STATS.critical);
  countUp(document.getElementById('statHigh'), IDS_STATS.high);
  countUp(document.getElementById('statMedium'), IDS_STATS.medium);
  countUp(document.getElementById('statLow'), IDS_STATS.low);
  countUp(document.getElementById('statBlocked'), IDS_STATS.blockedIps);
  document.getElementById('statInvest').textContent = IDS_STATS.activeInvestigations;
}

function renderDashAlerts(){
  const body = document.getElementById('dashAlertBody');
  if(!body) return;
  body.innerHTML = IDS_ALERTS.slice(0, 8).map(a => `
    <tr class="row-${a.severity}" onclick="window.location.href='alerts.html?id=${a.id}'">
      <td class="cell-time">${a.time}</td>
      <td class="cell-ip">${a.srcIp}</td>
      <td>${a.dstAsset}</td>
      <td>${a.event}</td>
      <td><span class="sev-badge sev-${a.severity}">${a.severity}</span></td>
      <td><span class="status-pill ${a.status}">${a.status}</span></td>
    </tr>
  `).join('');
}

function drawTrafficChart(){
  const canvas = document.getElementById('trafficChart');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const data = IDS_TRAFFIC_SERIES;
  const max = Math.max(...data) * 1.15;
  const pad = { l: 4, r: 4, t: 10, b: 20 };
  const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;

  // grid lines
  ctx.strokeStyle = 'rgba(255,255,255,.06)';
  ctx.lineWidth = 1;
  for(let i=0;i<=3;i++){
    const y = pad.t + (ch/3)*i;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w-pad.r, y); ctx.stroke();
  }

  // area + line
  const stepX = cw / (data.length - 1);
  const points = data.map((v,i) => [pad.l + i*stepX, pad.t + ch - (v/max)*ch]);

  const grad = ctx.createLinearGradient(0,pad.t,0,pad.t+ch);
  grad.addColorStop(0, 'rgba(59,130,246,.35)');
  grad.addColorStop(1, 'rgba(59,130,246,0)');

  ctx.beginPath();
  ctx.moveTo(points[0][0], pad.t+ch);
  points.forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.lineTo(points[points.length-1][0], pad.t+ch);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  points.forEach((p,i) => i===0 ? ctx.moveTo(p[0],p[1]) : ctx.lineTo(p[0],p[1]));
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2;
  ctx.stroke();

  // last point marker (pulsing dot look)
  const lastP = points[points.length-1];
  ctx.beginPath(); ctx.arc(lastP[0], lastP[1], 4, 0, Math.PI*2);
  ctx.fillStyle = '#22d3ee'; ctx.fill();
  ctx.beginPath(); ctx.arc(lastP[0], lastP[1], 8, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(34,211,238,.4)'; ctx.lineWidth = 2; ctx.stroke();
}

function drawThreatChart(){
  const canvas = document.getElementById('threatChart');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const data = IDS_THREAT_DISTRIBUTION;
  const total = data.reduce((s,d) => s+d.value, 0);
  const cx = w/2, cy = h/2, rOuter = Math.min(w,h)/2 - 6, rInner = rOuter * 0.6;
  let angle = -Math.PI/2;

  data.forEach(d => {
    const slice = (d.value/total) * Math.PI*2;
    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.arc(cx, cy, rOuter, angle, angle+slice);
    ctx.closePath();
    ctx.fillStyle = d.color;
    ctx.globalAlpha = 0.9;
    ctx.fill();
    angle += slice;
  });
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(cx,cy,rInner,0,Math.PI*2);
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--bg-panel') || '#10151e';
  ctx.fill();

  ctx.fillStyle = '#e7ecf5';
  ctx.font = '600 15px Space Grotesk, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(total, cx, cy+5);
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.fillStyle = '#64707f';
  ctx.fillText('EVENTS', cx, cy+18);

  const legend = document.getElementById('threatLegend');
  if(legend){
    legend.innerHTML = data.map(d => `<div class="legend-item"><span class="sw" style="background:${d.color}"></span>${d.label} · ${Math.round(d.value/total*100)}%</div>`).join('');
  }
}

function animateRiskMeter(){
  const arc = document.getElementById('riskArc');
  const num = document.getElementById('riskNum');
  if(!arc || !num) return;
  const avg = Math.round(IDS_ALERTS.reduce((s,a)=>s+a.risk,0) / IDS_ALERTS.length);
  const circumference = 2 * Math.PI * 62;
  const colors = { critical:'#f0384a', high:'#f5900b', medium:'#e8c119', low:'#2fd576' };
  const level = idsFormatRisk(avg);
  arc.style.stroke = colors[level];
  const target = circumference - (avg/100)*circumference;
  arc.style.transition = 'stroke-dashoffset 1.1s ease';
  requestAnimationFrame(() => { arc.style.strokeDashoffset = target; });
  countUp(num, avg, 900);
}

function initDashboard(){
  renderStats();
  renderDashAlerts();
  drawTrafficChart();
  drawThreatChart();
  animateRiskMeter();
  window.addEventListener('resize', () => { drawTrafficChart(); drawThreatChart(); });
}

document.addEventListener('DOMContentLoaded', initDashboard);
