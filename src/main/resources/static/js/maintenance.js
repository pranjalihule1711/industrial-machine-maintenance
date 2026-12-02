/* Maintenance Records  ->  /api/maintenance-records */
const today = () => new Date().toLocaleDateString('en-CA');   // YYYY-MM-DD in local time

const maintenancePage = createCrudPage({
  title: 'Maintenance Records',
  singular: 'Maintenance Record',
  endpoint: '/api/maintenance-records',
  nameOf: r => `${r.machine?.name || 'machine'} on ${r.maintenanceDate}`,

  columns: [
    { label: 'Date', render: r => fmt.date(r.maintenanceDate) },
    { label: 'Machine', render: r => esc(r.machine ? `${r.machine.machineCode} — ${r.machine.name}` : '') },
    { label: 'Type', render: r => badge(r.maintenanceType) },
    { label: 'Technician', render: r => esc(r.technician?.name) },
    { label: 'Cost', render: r => fmt.money(r.cost) },
    { label: 'Downtime', render: r => `${fmt.number(r.downtimeHours)} h` },
    { label: 'Description', render: r => `<span class="truncate" title="${esc(r.description)}">${esc(r.description) || '—'}</span>` },
  ],

  filters: [
    { id: 'type', label: 'Type', options: ENUMS.maintenanceType, get: r => r.maintenanceType },
  ],

  fields: [
    { name: 'maintenanceDate', label: 'Date', type: 'date', required: true, default: today },
    { name: 'maintenanceType', label: 'Type', type: 'select', required: true, options: enumOptions(ENUMS.maintenanceType) },
    // the backend does not change machine/technician on update, so they are locked when editing
    { name: 'machineId', label: 'Machine', type: 'select', required: true, lockOnEdit: true, options: machineOptions },
    { name: 'technicianId', label: 'Technician', type: 'select', required: true, lockOnEdit: true, options: technicianOptions },
    { name: 'cost', label: 'Cost (₹)', type: 'number', step: '0.01', min: 0, default: 0 },
    { name: 'downtimeHours', label: 'Downtime (hours)', type: 'number', step: '0.1', min: 0, default: 0 },
    { name: 'description', label: 'Description', type: 'textarea', wide: true, placeholder: 'Lubrication and bearing inspection' },
    { name: 'remarks', label: 'Remarks', type: 'textarea', wide: true },
  ],

  toForm: r => ({
    maintenanceDate: r.maintenanceDate, maintenanceType: r.maintenanceType,
    machineId: r.machine?.id, technicianId: r.technician?.id,
    cost: r.cost, downtimeHours: r.downtimeHours, description: r.description, remarks: r.remarks,
  }),

  toPayload: v => ({
    maintenanceDate: v.maintenanceDate, maintenanceType: v.maintenanceType,
    description: str(v.description), remarks: str(v.remarks),
    cost: num(v.cost), downtimeHours: num(v.downtimeHours),
    machine: ref(v.machineId), technician: ref(v.technicianId),
  }),
});
