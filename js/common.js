/* ============================================================
   MINI IDS DASHBOARD — SHARED UTILITIES
   Loaded on every page: clock, sidebar toggle, small helpers.
   ============================================================ */

function idsInitClock(){
  const el = document.getElementById('liveClock');
  if(!el) return;
  function tick(){
    const d = new Date();
    const hh = String(d.getHours()).padStart(2,'0');
    const mm = String(d.getMinutes()).padStart(2,'0');
    const ss = String(d.getSeconds()).padStart(2,'0');
    el.textContent = `${hh}:${mm}:${ss} UTC-LAB`;
  }
  tick();
  setInterval(tick, 1000);
}

function idsInitSidebarToggle(){
  const toggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if(!toggle || !sidebar) return;
  toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.addEventListener('click', (e) => {
    if(window.innerWidth > 900) return;
    if(sidebar.contains(e.target) || toggle.contains(e.target)) return;
    sidebar.classList.remove('open');
  });
}

function idsSeverityRank(sev){
  return { critical: 4, high: 3, medium: 2, low: 1 }[sev] || 0;
}

function idsFormatRisk(score){
  if(score >= 76) return 'critical';
  if(score >= 51) return 'high';
  if(score >= 26) return 'medium';
  return 'low';
}

function idsEscapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function idsRenderThreatCards(){
  const wrap = document.getElementById('threatCards');
  if(!wrap || typeof IDS_THREATS === 'undefined') return;
  wrap.innerHTML = IDS_THREATS.map(t => `
    <div class="threat-card" style="--accent:var(--sev-${t.severity})">
      <div class="threat-card-head">
        <h3>${idsEscapeHtml(t.name)}</h3>
        <span class="sev-badge sev-${t.severity}">${t.severity}</span>
      </div>
      <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.6;">${idsEscapeHtml(t.description)}</p>
      <h4>Recognized Patterns</h4>
      <div class="pill-row">${t.patterns.map(p => `<span class="pill mono">${idsEscapeHtml(p)}</span>`).join('')}</div>
      <h4>Potential Impact</h4>
      <ul>${t.impact.map(i => `<li>${idsEscapeHtml(i)}</li>`).join('')}</ul>
      <h4>Recommended Prevention</h4>
      <ul>${t.prevention.map(p => `<li>${idsEscapeHtml(p)}</li>`).join('')}</ul>
      <div class="pill-row" style="margin-top:10px;"><span class="pill mono">${idsEscapeHtml(t.detection)}</span></div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  idsInitClock();
  idsInitSidebarToggle();
  idsRenderThreatCards();
});
