/* Tiny hash router: #/machines, #/fault-logs ... */
const pages = {
  'dashboard': dashboardPage,
  'machines': machinesPage,
  'machine-types': machineTypesPage,
  'technicians': techniciansPage,
  'fault-logs': faultLogsPage,
  'maintenance-records': maintenancePage,
};

function navigate() {
  let key = location.hash.replace('#/', '');
  if (!pages[key]) key = 'dashboard';
  const page = pages[key];

  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.page === key));
  document.getElementById('page-title').textContent = page.title;
  document.title = `${page.title} · Industrial Machine Maintenance`;

  const actions = document.getElementById('page-actions');
  actions.innerHTML = '';
  page.render(document.getElementById('content'), actions);
}

window.addEventListener('hashchange', navigate);
navigate();
