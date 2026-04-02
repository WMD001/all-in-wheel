function renderItemList(items, onDelete) {
  const list = document.getElementById('itemList');
  if (items.length === 0) {
    list.innerHTML = '<li class="empty-msg">暂无选项，请添加</li>';
    return;
  }
  list.innerHTML = items.map((item, i) =>
    `<li>
      <span class="name">${item}</span>
      <button class="delete-btn" data-index="${i}">&times;</button>
    </li>`
  ).join('');

  list.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      onDelete(index);
    });
  });
}

function renderConfigSelect(configNames, currentName) {
  const select = document.getElementById('configSelect');
  select.innerHTML = configNames.map(name =>
    `<option value="${name}" ${name === currentName ? 'selected' : ''}>${name}</option>`
  ).join('');
}

function renderConfigInfo(name) {
  document.getElementById('configInfo').textContent = `当前: ${name}`;
}

function showResultModal(winner) {
  document.getElementById('resultName').textContent = winner;
  document.getElementById('resultModal').classList.add('show');
}

function hideResultModal() {
  document.getElementById('resultModal').classList.remove('show');
}

function showConfigModal(title, defaultValue) {
  document.getElementById('modalTitle').textContent = title || '保存配置';
  document.getElementById('configNameInput').value = defaultValue || '';
  document.getElementById('configModal').classList.add('show');
  setTimeout(() => document.getElementById('configNameInput').focus(), 100);
}

function hideConfigModal() {
  document.getElementById('configModal').classList.remove('show');
}

function getConfigModalValue() {
  return document.getElementById('configNameInput').value.trim();
}

function bindModalClose(modalId, hideFn) {
  const modal = document.getElementById(modalId);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) hideFn();
  });
}
