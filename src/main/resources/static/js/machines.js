/* Machines  ->  /api/machines */
const machinesPage = createCrudPage({
  title: 'Machines',
  singular: 'Machine',
  endpoint: '/api/machines',
  nameOf: r => `${r.machineCode} - ${r.name}`,

  columns: [
    { label: 'Code', render: r => `<strong>${esc(r.machineCode)}</strong>` },
    { label: 'Name', render: r => `${esc(r.name)}<br><small class="muted">${esc([r.manufacturer, r.model].filter(Boolean).join(' · '))}</small>` },
    { label: 'Type', render: r => esc(r.machineType?.name) },
    { label: 'Location', render: r => esc(r.location) || '—' },
    { label: 'Op. hours', render: r => fmt.number(r.operatingHours) },
    { label: 'Status', render: r => badge(r.status) },
    { label: 'Criticality', render: r => badge(r.criticality) },
  ],

  filters: [
    { id: 'status', label: 'Status', options: ENUMS.machineStatus, get: r => r.status },
    { id: 'criticality', label: 'Criticality', options: ENUMS.criticality, get: r => r.criticality },
  ],

  fields: [
    { name: 'machineCode', label: 'Machine code', type: 'text', required: true, placeholder: 'CNC-001' },
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'CNC Lathe' },
    { name: 'manufacturer', label: 'Manufacturer', type: 'text', placeholder: 'Siemens' },
    { name: 'model', label: 'Model', type: 'text', placeholder: 'SL-500' },
    { name: 'location', label: 'Location', type: 'text', placeholder: 'Plant A' },
    { name: 'operatingHours', label: 'Operating hours', type: 'number', step: '0.1', min: 0, default: 0 },
    { name: 'status', label: 'Status', type: 'select', required: true, options: enumOptions(ENUMS.machineStatus), default: 'IDLE' },
    { name: 'criticality', label: 'Criticality', type: 'select', required: true, options: enumOptions(ENUMS.criticality), default: 'MEDIUM' },
    {
      name: 'machineTypeId', label: 'Machine type', type: 'select', required: true, wide: true,
      options: async () => (await api.get('/api/machine-types')).map(t => ({ value: t.id, label: t.name })),
    },
  ],

  toForm: r => ({
    machineCode: r.machineCode, name: r.name, manufacturer: r.manufacturer, model: r.model,
    location: r.location, operatingHours: r.operatingHours, status: r.status,
    criticality: r.criticality, machineTypeId: r.machineType?.id,
  }),

  // Backend expects the entity shape: machineType: { id: 1 }
  toPayload: v => ({
    machineCode: v.machineCode, name: v.name,
    manufacturer: str(v.manufacturer), model: str(v.model), location: str(v.location),
    operatingHours: num(v.operatingHours),
    status: v.status, criticality: v.criticality,
    machineType: ref(v.machineTypeId),
  }),
});
