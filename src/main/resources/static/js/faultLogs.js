/* Fault Logs  ->  /api/fault-logs   (+ PATCH /{id}/resolve) */
const faultLogsPage = createCrudPage({
  title: 'Fault Logs',
  singular: 'Fault',
  endpoint: '/api/fault-logs',
  nameOf: r => r.faultCode,

  columns: [
    { label: 'Code', render: r => `<strong>${esc(r.faultCode)}</strong>` },
    { label: 'Machine', render: r => esc(r.machine ? `${r.machine.machineCode} — ${r.machine.name}` : '') },
    { label: 'Description', render: r => `<span class="truncate" title="${esc(r.description)}">${esc(r.description)}</span>` },
    { label: 'Severity', render: r => badge(r.severity) },
    { label: 'Status', render: r => badge(r.status) },
    { label: 'Technician', render: r => esc(r.technician?.name) || '<span class="muted">Unassigned</span>' },
    { label: 'Reported', render: r => fmt.dateTime(r.reportedAt) },
  ],

  filters: [
    { id: 'status', label: 'Status', options: ENUMS.faultStatus, get: r => r.status },
    { id: 'severity', label: 'Severity', options: ENUMS.faultSeverity, get: r => r.severity },
  ],

  // extra button on each unresolved row
  actions: [{
    id: 'resolve', label: 'Resolve',
    show: r => r.status !== 'RESOLVED',
    run: r => api.patch(`/api/fault-logs/${r.id}/resolve`),
    successMessage: 'Fault marked as resolved',
  }],

  fields: [
    { name: 'faultCode', label: 'Fault code', type: 'text', required: true, placeholder: 'F-1001' },
    { name: 'severity', label: 'Severity', type: 'select', required: true, options: enumOptions(ENUMS.faultSeverity), default: 'MEDIUM' },
    // the backend does not change the machine on update, so it is locked when editing
    { name: 'machineId', label: 'Machine', type: 'select', required: true, lockOnEdit: true, options: machineOptions },
    { name: 'technicianId', label: 'Assigned technician', type: 'select', options: technicianOptions },
    { name: 'status', label: 'Status', type: 'select', required: true, options: enumOptions(ENUMS.faultStatus), default: 'OPEN', wide: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true, wide: true, placeholder: 'Abnormal spindle vibration' },
  ],

  toForm: r => ({
    faultCode: r.faultCode, severity: r.severity, machineId: r.machine?.id,
    technicianId: r.technician?.id, status: r.status, description: r.description,
  }),

  toPayload: v => ({
    faultCode: v.faultCode, description: v.description, severity: v.severity, status: v.status,
    machine: ref(v.machineId),
    technician: ref(v.technicianId),   // (backend can assign a technician, not un-assign)
  }),
});
