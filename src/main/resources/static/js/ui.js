/* ===========================================================
   UI helpers - formatting, badges, toast, modal, form builder
   =========================================================== */

// Must match the enums in com.maintenance.enums
const ENUMS = {
  machineStatus:   ['RUNNING', 'IDLE', 'UNDER_MAINTENANCE', 'BREAKDOWN', 'RETIRED'],
  criticality:     ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
  faultSeverity:   ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
  faultStatus:     ['OPEN', 'INVESTIGATING', 'RESOLVED'],
  maintenanceType: ['PREVENTIVE', 'CORRECTIVE', 'PREDICTIVE', 'BREAKDOWN'],
};

/* ---------- formatting ---------- */

// Escape text before putting it inside HTML (prevents XSS from stored data)
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

const fmt = {
  label:    v => (v ? String(v).replace(/_/g, ' ') : '—'),
  date:     v => (v ? new Date(v + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'),
  dateTime: v => (v ? new Date(v).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'),
  number:   v => (v == null ? '—' : new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(v)),
  // Change 'INR' / 'en-IN' here to use another currency
  money:    v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(v ?? 0),
};

function badge(value, label) {
  if (!value) return '—';
  return `<span class="badge badge-${esc(value)}">${esc(label || fmt.label(value))}</span>`;
}

const enumOptions = list => list.map(v => ({ value: v, label: fmt.label(v) }));

// Turn empty form values into `undefined` so JSON.stringify leaves them out
// (that keeps the backend's default values, e.g. operatingHours = 0.0)
const str = v => (v === '' || v == null ? undefined : v);
const num = v => (v === '' || v == null ? undefined : Number(v));
const ref = v => (v === '' || v == null ? undefined : { id: Number(v) });   // -> { id: 3 } for @ManyToOne

/* Option loaders for <select> fields that point to another entity */
const machineOptions = async () =>
  (await api.get('/api/machines')).map(m => ({ value: m.id, label: `${m.machineCode} — ${m.name}` }));
const technicianOptions = async () =>
  (await api.get('/api/technicians')).map(t => ({ value: t.id, label: `${t.name} (${t.specialization})` }));

/* ---------- toast ---------- */

function toast(message, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  document.getElementById('toast').appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

/* ---------- modal (native <dialog>) ---------- */

const modalEl = document.getElementById('modal');
// click on the dark backdrop closes the popup
modalEl.addEventListener('click', e => { if (e.target === modalEl) modalEl.close(); });

function showModal({ title, body, submitLabel = 'Save', danger = false, onSubmit, onClose }) {
  modalEl.innerHTML = `
    <form class="modal-box">
      <div class="modal-head">
        <h2>${esc(title)}</h2>
        <button type="button" class="icon-btn" data-close aria-label="Close">×</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-foot">
        <button type="button" class="btn" data-close>Cancel</button>
        <button type="submit" class="btn ${danger ? 'btn-danger' : 'btn-primary'}">${esc(submitLabel)}</button>
      </div>
    </form>`;

  const form = modalEl.querySelector('form');
  form.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => modalEl.close()));

  form.addEventListener('submit', async e => {
    e.preventDefault();                       // browser already checked the `required` attributes
    const submitBtn = form.querySelector('button[type=submit]');
    clearFieldErrors(form);
    submitBtn.disabled = true;
    try {
      await onSubmit(form);
      modalEl.close();
    } catch (err) {
      showFormError(form, err);
    } finally {
      submitBtn.disabled = false;
    }
  });

  modalEl.onclose = () => { if (onClose) onClose(); };
  modalEl.showModal();
  const first = form.querySelector('input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
  if (first) first.focus();
}

function confirmBox(title, message, confirmLabel = 'Delete') {
  return new Promise(resolve => {
    let confirmed = false;
    showModal({
      title,
      body: `<p>${esc(message)}</p>`,
      submitLabel: confirmLabel,
      danger: true,
      onSubmit: async () => { confirmed = true; },
      onClose: () => resolve(confirmed),
    });
  });
}

function clearFieldErrors(form) {
  form.querySelectorAll('.field.invalid').forEach(f => f.classList.remove('invalid'));
  form.querySelectorAll('[data-error-for]').forEach(s => { s.textContent = ''; });
}

// Shows backend validation errors under the matching input, or a toast otherwise
function showFormError(form, err) {
  if (err && err.fieldErrors) {
    const unmatched = [];
    Object.entries(err.fieldErrors).forEach(([field, message]) => {
      const slot = form.querySelector(`[data-error-for="${field}"]`);
      if (slot) {
        slot.textContent = message;
        slot.closest('.field').classList.add('invalid');
      } else {
        unmatched.push(message);
      }
    });
    if (unmatched.length) toast(unmatched.join(', '), 'error');
  } else {
    toast((err && err.message) || 'Something went wrong', 'error');
  }
}

/* ---------- form builder ---------- */

function fieldHtml(f, value, isEdit, options) {
  const id = 'f_' + f.name;
  const req = f.required ? 'required' : '';
  const dis = f.lockOnEdit && isEdit ? 'disabled' : '';
  let input;

  if (f.type === 'select') {
    const first = f.required ? '<option value="">Select...</option>' : '<option value="">— None —</option>';
    input = `<select id="${id}" name="${f.name}" ${req} ${dis}>${first}${
      options.map(o => `<option value="${esc(o.value)}" ${String(o.value) === String(value ?? '') ? 'selected' : ''}>${esc(o.label)}</option>`).join('')
    }</select>`;
  } else if (f.type === 'textarea') {
    input = `<textarea id="${id}" name="${f.name}" rows="3" ${req} ${dis} placeholder="${esc(f.placeholder || '')}">${esc(value)}</textarea>`;
  } else if (f.type === 'checkbox') {
    input = `<label class="check"><input type="checkbox" id="${id}" name="${f.name}" ${value ? 'checked' : ''} ${dis}> ${esc(f.checkLabel || 'Yes')}</label>`;
  } else {
    input = `<input id="${id}" name="${f.name}" type="${f.type || 'text'}" value="${esc(value)}"
      ${f.step ? `step="${f.step}"` : ''} ${f.min !== undefined ? `min="${f.min}"` : ''}
      placeholder="${esc(f.placeholder || '')}" ${req} ${dis}>`;
  }

  return `<div class="field ${f.wide ? 'wide' : ''}">
    <label for="${id}">${esc(f.label)}${f.required ? ' <span class="req">*</span>' : ''}</label>
    ${input}
    <small class="error" data-error-for="${f.name}"></small>
  </div>`;
}

function readForm(form, fields) {
  const values = {};
  fields.forEach(f => {
    const input = form.elements[f.name];       // works even when the input is disabled
    values[f.name] = f.type === 'checkbox' ? input.checked : input.value.trim();
  });
  return values;
}
