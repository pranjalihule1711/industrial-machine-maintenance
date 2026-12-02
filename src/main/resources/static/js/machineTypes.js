/* Machine Types  ->  /api/machine-types */
const machineTypesPage = createCrudPage({
  title: 'Machine Types',
  singular: 'Machine Type',
  endpoint: '/api/machine-types',
  nameOf: r => r.name,

  columns: [
    { label: 'ID', key: 'id' },
    { label: 'Name', render: r => `<strong>${esc(r.name)}</strong>` },
    { label: 'Description', render: r => esc(r.description) || '—' },
  ],

  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. CNC Machine', wide: true },
    { name: 'description', label: 'Description', type: 'textarea', wide: true },
  ],

  toForm: r => ({ name: r.name, description: r.description }),
  toPayload: v => ({ name: v.name, description: str(v.description) }),
});
