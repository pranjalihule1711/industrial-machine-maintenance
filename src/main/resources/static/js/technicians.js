/* Technicians  ->  /api/technicians */
const techniciansPage = createCrudPage({
  title: 'Technicians',
  singular: 'Technician',
  endpoint: '/api/technicians',
  nameOf: r => r.name,

  columns: [
    { label: 'ID', key: 'id' },
    { label: 'Name', render: r => `<strong>${esc(r.name)}</strong>` },
    { label: 'Specialization', key: 'specialization' },
    { label: 'Email', render: r => esc(r.email) || '—' },
    { label: 'Phone', render: r => esc(r.phone) || '—' },
    { label: 'Availability', render: r => r.available ? badge('AVAILABLE', 'Available') : badge('BUSY', 'Busy') },
  ],

  filters: [
    { id: 'available', label: 'Availability', options: [{ value: 'true', label: 'Available' }, { value: 'false', label: 'Busy' }], get: r => r.available },
  ],

  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Amit Patil' },
    { name: 'specialization', label: 'Specialization', type: 'text', required: true, placeholder: 'Mechanical' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'amit@example.com' },
    { name: 'phone', label: 'Phone', type: 'text', placeholder: '9876543210' },
    { name: 'available', label: 'Availability', type: 'checkbox', checkLabel: 'Available for work', default: true, wide: true },
  ],

  toForm: r => ({ name: r.name, specialization: r.specialization, email: r.email, phone: r.phone, available: r.available }),
  toPayload: v => ({
    name: v.name, specialization: v.specialization,
    email: str(v.email), phone: str(v.phone), available: v.available,
  }),
});
