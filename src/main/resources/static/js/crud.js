/* ===========================================================
   Generic CRUD page - table + search + filters + add/edit/delete.
   Each entity page (machines.js, technicians.js ...) is just a config.
   =========================================================== */

function createCrudPage(cfg) {
  return {
    title: cfg.title,

    async render(root, actions) {
      let rows = [];
      const state = { search: '', filters: {} };

      actions.innerHTML = `<button class="btn btn-primary" id="btn-add">+ Add ${esc(cfg.singular)}</button>`;
      root.innerHTML = `
        <div class="toolbar">
          <input type="search" id="search" placeholder="Search ${esc(cfg.title.toLowerCase())}...">
          ${(cfg.filters || []).map(f => `
            <select data-filter="${f.id}">
              <option value="">${esc(f.label)}: All</option>
              ${f.options.map(o => {
                const opt = typeof o === 'string' ? { value: o, label: fmt.label(o) } : o;
                return `<option value="${esc(opt.value)}">${esc(opt.label)}</option>`;
              }).join('')}
            </select>`).join('')}
          <span class="count" id="count"></span>
        </div>
        <div class="card table-wrap">
          <table>
            <thead><tr>
              ${cfg.columns.map(c => `<th>${esc(c.label)}</th>`).join('')}
              <th class="actions-col">Actions</th>
            </tr></thead>
            <tbody id="tbody"></tbody>
          </table>
        </div>`;

      const tbody = root.querySelector('#tbody');
      const colSpan = cfg.columns.length + 1;

      /* ----- draw the table from `rows` + current search/filters ----- */
      function draw() {
        const q = state.search.toLowerCase();
        const visible = rows.filter(r => {
          if (q && !JSON.stringify(r).toLowerCase().includes(q)) return false;
          return (cfg.filters || []).every(f => {
            const chosen = state.filters[f.id];
            return !chosen || String(f.get(r)) === chosen;
          });
        });

        root.querySelector('#count').textContent = `${visible.length} of ${rows.length}`;

        if (!visible.length) {
          tbody.innerHTML = `<tr><td colspan="${colSpan}" class="empty">No ${esc(cfg.title.toLowerCase())} found.</td></tr>`;
          return;
        }

        tbody.innerHTML = visible.map(r => `
          <tr>
            ${cfg.columns.map(c => `<td>${c.render ? c.render(r) : esc(r[c.key])}</td>`).join('')}
            <td class="row-actions">
              ${(cfg.actions || []).filter(a => !a.show || a.show(r)).map(a =>
                `<button class="btn btn-sm btn-success" data-action="${a.id}" data-id="${r.id}">${esc(a.label)}</button>`).join('')}
              <button class="btn btn-sm" data-action="edit" data-id="${r.id}">Edit</button>
              <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${r.id}">Delete</button>
            </td>
          </tr>`).join('');
      }

      /* ----- GET all ----- */
      async function load() {
        tbody.innerHTML = `<tr><td colspan="${colSpan}" class="empty">Loading...</td></tr>`;
        try {
          rows = (await api.get(cfg.endpoint)).sort((a, b) => a.id - b.id);
          draw();
        } catch (e) {
          tbody.innerHTML = `<tr><td colspan="${colSpan}" class="empty error-text">${esc(e.message)}</td></tr>`;
        }
      }

      /* ----- POST / PUT via popup form ----- */
      async function openForm(row) {
        const isEdit = !!row;
        let optionLists;
        try {
          // selects can load their options from the API (e.g. machine types)
          optionLists = await Promise.all(cfg.fields.map(f =>
            typeof f.options === 'function' ? f.options() : (f.options || [])));
        } catch (e) { toast(e.message, 'error'); return; }

        const values = isEdit ? cfg.toForm(row) : {};
        const body = `<div class="form-grid">${cfg.fields.map((f, i) => {
          const def = typeof f.default === 'function' ? f.default() : f.default;
          return fieldHtml(f, values[f.name] ?? def, isEdit, optionLists[i]);
        }).join('')}</div>`;

        showModal({
          title: `${isEdit ? 'Edit' : 'Add'} ${cfg.singular}`,
          body,
          submitLabel: isEdit ? 'Save changes' : 'Create',
          onSubmit: async form => {
            const payload = cfg.toPayload(readForm(form, cfg.fields));
            if (isEdit) await api.put(`${cfg.endpoint}/${row.id}`, payload);
            else await api.post(cfg.endpoint, payload);
            toast(`${cfg.singular} ${isEdit ? 'updated' : 'created'} successfully`);
            await load();
          },
        });
      }

      /* ----- DELETE ----- */
      async function remove(row) {
        const ok = await confirmBox(`Delete ${cfg.singular}`, `Delete "${cfg.nameOf(row)}"? This cannot be undone.`);
        if (!ok) return;
        try {
          await api.delete(`${cfg.endpoint}/${row.id}`);
          toast(`${cfg.singular} deleted`);
          await load();
        } catch (e) {
          toast(e.status === 500
            ? 'Could not delete - it is probably still used by other records (faults, maintenance history, machines).'
            : e.message, 'error');
        }
      }

      /* ----- extra row buttons, e.g. "Resolve" on fault logs ----- */
      async function runExtra(action, row) {
        try {
          await action.run(row);
          toast(action.successMessage || 'Done');
          await load();
        } catch (e) { toast(e.message, 'error'); }
      }

      /* ----- events ----- */
      actions.querySelector('#btn-add').addEventListener('click', () => openForm(null));
      root.querySelector('#search').addEventListener('input', e => { state.search = e.target.value; draw(); });
      root.querySelectorAll('[data-filter]').forEach(sel =>
        sel.addEventListener('change', () => { state.filters[sel.dataset.filter] = sel.value; draw(); }));

      tbody.addEventListener('click', e => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const row = rows.find(r => r.id === Number(btn.dataset.id));
        if (!row) return;
        const action = btn.dataset.action;
        if (action === 'edit') openForm(row);
        else if (action === 'delete') remove(row);
        else {
          const extra = (cfg.actions || []).find(a => a.id === action);
          if (extra) runExtra(extra, row);
        }
      });

      await load();
    },
  };
}
