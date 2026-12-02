/* Dashboard - summary cards + small lists built from the 4 main endpoints */
const STATUS_COLORS = {
  RUNNING: '#16a34a', IDLE: '#9ca3af', UNDER_MAINTENANCE: '#d97706', BREAKDOWN: '#dc2626', RETIRED: '#4b5563',
};
const SEVERITY_RANK = { LOW: 1, MEDIUM: 2, HIGH: 3, CRITICAL: 4 };

const dashboardPage = {
  title: 'Dashboard',

  async render(root, actions) {
    actions.innerHTML = '<button class="btn" id="btn-refresh">↻ Refresh</button>';
    actions.querySelector('#btn-refresh').addEventListener('click', () => dashboardPage.render(root, actions));
    root.innerHTML = '<p class="muted">Loading dashboard...</p>';

    let machines, technicians, faults, records;
    try {
      [machines, technicians, faults, records] = await Promise.all([
        api.get('/api/machines'),
        api.get('/api/technicians'),
        api.get('/api/fault-logs'),
        api.get('/api/maintenance-records'),
      ]);
    } catch (e) {
      root.innerHTML = `<div class="card empty error-text">${esc(e.message)}</div>`;
      return;
    }

    const openFaults = faults.filter(f => f.status !== 'RESOLVED');
    const running = machines.filter(m => m.status === 'RUNNING').length;
    const attention = machines.filter(m => m.status === 'UNDER_MAINTENANCE' || m.status === 'BREAKDOWN').length;
    const availableTechs = technicians.filter(t => t.available).length;
    const totalCost = records.reduce((sum, r) => sum + (r.cost || 0), 0);
    const totalDowntime = records.reduce((sum, r) => sum + (r.downtimeHours || 0), 0);

    const stat = (label, value, hint, tone = '') =>
      `<div class="stat ${tone}"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-hint">${hint}</div></div>`;

    const bars = ENUMS.machineStatus.map(s => {
      const n = machines.filter(m => m.status === s).length;
      const pct = machines.length ? (n / machines.length) * 100 : 0;
      return `<div class="bar-row">
        <span class="bar-label">${esc(fmt.label(s))}</span>
        <div class="bar"><div class="bar-fill" style="width:${pct}%;background:${STATUS_COLORS[s]}"></div></div>
        <span class="bar-num">${n}</span></div>`;
    }).join('');

    const urgent = [...openFaults]
      .sort((a, b) => (SEVERITY_RANK[b.severity] || 0) - (SEVERITY_RANK[a.severity] || 0)
        || new Date(b.reportedAt) - new Date(a.reportedAt))
      .slice(0, 5);

    const recent = [...records]
      .sort((a, b) => String(b.maintenanceDate).localeCompare(String(a.maintenanceDate)))
      .slice(0, 5);

    const list = (items, render) => items.length
      ? `<ul class="list">${items.map(render).join('')}</ul>`
      : '<p class="muted pad">Nothing to show yet.</p>';

    root.innerHTML = `
      <div class="stats">
        ${stat('Machines', machines.length, `${running} running`)}
        ${stat('Needs attention', attention, 'maintenance / breakdown', attention ? 'warn' : '')}
        ${stat('Open faults', openFaults.length, `${faults.length} logged in total`, openFaults.length ? 'danger' : '')}
        ${stat('Technicians', `${availableTechs}/${technicians.length}`, 'available now')}
        ${stat('Maintenance cost', esc(fmt.money(totalCost)), `${records.length} records`)}
        ${stat('Total downtime', `${esc(fmt.number(totalDowntime))} h`, 'from maintenance')}
      </div>

      <div class="grid-2">
        <div class="card"><h3>Machines by status</h3><div class="pad">${bars}</div></div>
        <div class="card"><h3>Most urgent open faults</h3>
          ${list(urgent, f => `<li><div><strong>${esc(f.faultCode)}</strong> · ${esc(f.machine?.name)}<br><small class="muted">${esc(f.description)}</small></div>${badge(f.severity)}</li>`)}
        </div>
      </div>

      <div class="card"><h3>Recent maintenance</h3>
        ${list(recent, r => `<li><div><strong>${esc(r.machine?.name)}</strong> · ${esc(fmt.date(r.maintenanceDate))} · ${esc(r.technician?.name)}<br><small class="muted">${esc(r.description)}</small></div>${badge(r.maintenanceType)}</li>`)}
      </div>`;
  },
};
