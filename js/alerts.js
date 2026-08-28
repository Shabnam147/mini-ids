/* ============================================================
   MINI IDS DASHBOARD — alerts.html logic
   Filtering, sorting, and the alert investigation modal.
   All data is simulated DEMO / LAB DATA.
   ============================================================ */

let idsFilteredAlerts = [...IDS_ALERTS];

function renderAlertsTable(){
  const body = document.getElementById('alertsBody');
  const empty = document.getElementById('alertsEmpty');
  if(!body) return;
  if(idsFilteredAlerts.length === 0){
    body.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  body.innerHTML = idsFilteredAlerts.map(a => `
    <tr class="row-${a.severity}" data-id="${a.id}">
      <td class="mono">${a.id}</td>
      <td class="cell-time">${a.time}</td>
      <td class="cell-ip">${a.srcIp}</td>
      <td>${a.dstAsset}</td>
      <td>${a.event}</td>
      <td>${a.detection}</td>
      <td class="mono">${a.risk}</td>
      <td><span class="sev-badge sev-${a.severity}">${a.severity}</span></td>
      <td><span class="status-pill ${a.status}">${a.status}</span></td>
    </tr>
  `).join('');

  body.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => openInvestigation(tr.dataset.id));
  });
}

function applyFilters(){
  const q = document.getElementById('alertSearch').value.trim().toLowerCase();
  const sev = document.getElementById('severityFilter').value;
  const type = document.getElementById('typeFilter').value;
  const sort = document.getElementById('sortOrder').value;

  idsFilteredAlerts = IDS_ALERTS.filter(a => {
    const matchesQ = !q || [a.id,a.srcIp,a.dstIp,a.event,a.signature].join(' ').toLowerCase().includes(q);
    const matchesSev = sev === 'all' || a.severity === sev;
    const matchesType = type === 'all' || a.type === type;
    return matchesQ && matchesSev && matchesType;
  });

  if(sort === 'risk'){
    idsFilteredAlerts.sort((a,b) => b.risk - a.risk);
  } else if(sort === 'severity'){
    idsFilteredAlerts.sort((a,b) => idsSeverityRank(b.severity) - idsSeverityRank(a.severity));
  } else {
    idsFilteredAlerts.sort((a,b) => b.time.localeCompare(a.time));
  }

  renderAlertsTable();
}

function openInvestigation(id){
  const a = IDS_ALERTS.find(x => x.id === id);
  if(!a) return;
  document.getElementById('modalAlertId').textContent = a.id + ' — ' + a.event;
  document.getElementById('mTime').textContent = `${a.date} ${a.time}`;
  document.getElementById('mSrc').textContent = a.srcIp;
  document.getElementById('mDst').textContent = `${a.dstIp} (${a.dstAsset})`;
  document.getElementById('mProto').textContent = `${a.protocol}${a.port ? ' : ' + a.port : ''}`;
  document.getElementById('mDetection').textContent = a.detection;
  document.getElementById('mSeverity').innerHTML = `<span class="sev-badge sev-${a.severity}">${a.severity}</span> · Risk ${a.risk}/100`;
  document.getElementById('mSignature').textContent = a.signature;
  document.getElementById('mPayload').textContent = a.payload;
  document.getElementById('mWhat').textContent = a.what;
  document.getElementById('mWhy').textContent = a.why;
  document.getElementById('mEvidence').textContent = a.evidence;
  document.getElementById('mObjective').textContent = a.objective;
  document.getElementById('mAsset').textContent = a.asset;
  document.getElementById('mRecommended').textContent = a.recommended;

  document.getElementById('investModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInvestigation(){
  document.getElementById('investModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initAlertsPage(){
  applyFilters();
  ['alertSearch','severityFilter','typeFilter','sortOrder'].forEach(id => {
    document.getElementById(id).addEventListener('input', applyFilters);
    document.getElementById(id).addEventListener('change', applyFilters);
  });
  document.getElementById('modalClose').addEventListener('click', closeInvestigation);
  document.getElementById('investModal').addEventListener('click', (e) => {
    if(e.target.id === 'investModal') closeInvestigation();
  });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeInvestigation(); });

  // Deep link support: alerts.html?id=ALT-XXXXX opens the modal directly
  const params = new URLSearchParams(window.location.search);
  const deepId = params.get('id');
  if(deepId) openInvestigation(deepId);
}

document.addEventListener('DOMContentLoaded', initAlertsPage);
