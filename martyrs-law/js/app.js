/* VenueGuard — App interactivity */

/* ---- Wizard ---- */
(function () {
  const panels = document.querySelectorAll('.wiz-panel');
  const steps  = document.querySelectorAll('.wiz-step');
  const nextBtns = document.querySelectorAll('[data-wiz-next]');
  const prevBtns = document.querySelectorAll('[data-wiz-prev]');
  if (!panels.length) return;

  let current = 0;

  function goTo(n) {
    panels.forEach((p, i) => p.classList.toggle('active', i === n));
    steps.forEach((s, i) => {
      s.classList.remove('active', 'done');
      if (i === n) s.classList.add('active');
      if (i < n)  s.classList.add('done');
    });
    current = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  nextBtns.forEach(b => b.addEventListener('click', () => {
    if (current < panels.length - 1) goTo(current + 1);
  }));

  prevBtns.forEach(b => b.addEventListener('click', () => {
    if (current > 0) goTo(current - 1);
  }));

  goTo(0);
})();

/* ---- Filter tabs ---- */
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    const parent = this.closest('.filter-tabs');
    parent.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');

    const filterVal = this.dataset.filter;
    const tableRows = document.querySelectorAll('[data-filter-row]');
    tableRows.forEach(row => {
      if (!filterVal || filterVal === 'all') {
        row.style.display = '';
      } else {
        row.style.display = row.dataset.filterRow === filterVal ? '' : 'none';
      }
    });
  });
});

/* ---- Radio options ---- */
document.querySelectorAll('.radio-option').forEach(opt => {
  opt.addEventListener('click', function () {
    const group = this.closest('.radio-group');
    if (group) group.querySelectorAll('.radio-option').forEach(o => o.classList.remove('selected'));
    this.classList.add('selected');
    const radio = this.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  });
});

/* ---- Upload zone ---- */
document.querySelectorAll('.upload-zone').forEach(zone => {
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.style.borderColor = 'var(--blue)'; zone.style.background = 'var(--blue-bg)'; });
  zone.addEventListener('dragleave', () => { zone.style.borderColor = ''; zone.style.background = ''; });
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.style.borderColor = '';
    zone.style.background = '';
    const files = e.dataTransfer.files;
    if (files.length) {
      zone.innerHTML = `<div style="font-size:14px;font-weight:600;color:var(--green)">✓ ${files.length} file(s) ready to upload</div><div style="font-size:12px;color:var(--text-muted);margin-top:4px">${Array.from(files).map(f=>f.name).join(', ')}</div>`;
    }
  });
});

/* ---- Action row expand (optional) ---- */
document.querySelectorAll('[data-expandable]').forEach(row => {
  row.style.cursor = 'pointer';
  row.addEventListener('click', function () {
    const next = this.nextElementSibling;
    if (next && next.classList.contains('expand-row')) {
      next.style.display = next.style.display === 'none' ? '' : 'none';
    }
  });
});

/* ---- Mini charts (progress bars animate on load) ---- */
window.addEventListener('load', () => {
  document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.width; }, 100);
  });
});
