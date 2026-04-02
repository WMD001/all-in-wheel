let items = [];
let isSpinning = false;

async function init() {
  await initConfigs();
  items = getItems();

  renderConfigSelect(getAllConfigNames(), getCurrentConfigName());
  renderConfigInfo(getCurrentConfigName());
  renderItemList(items, handleDeleteItem);
  drawWheel(items);

  bindEvents();
}

function bindEvents() {
  document.getElementById('spinBtn').addEventListener('click', handleSpin);

  document.getElementById('itemInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddItem();
  });

  document.querySelector('.add-form button').addEventListener('click', handleAddItem);

  document.getElementById('configSelect').addEventListener('change', (e) => {
    handleConfigChange(e.target.value);
  });

  document.querySelector('.icon-btn[title="保存配置"]').addEventListener('click', () => {
    showConfigModal('保存配置', getCurrentConfigName());
  });

  document.querySelector('.icon-btn[title="删除配置"]').addEventListener('click', handleDeleteConfig);

  document.querySelector('.footer-actions button:first-child').addEventListener('click', handleExport);

  document.querySelector('.footer-actions button:last-child').addEventListener('click', () => {
    document.getElementById('fileInput').click();
  });

  document.getElementById('fileInput').addEventListener('change', handleImport);

  document.querySelector('.config-content button:first-child').addEventListener('click', handleSaveConfig);

  document.querySelector('.config-content .btn-secondary').addEventListener('click', () => {
    hideConfigModal();
  });

  document.getElementById('configNameInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSaveConfig();
  });

  bindModalClose('resultModal', hideResultModal);
  bindModalClose('configModal', hideConfigModal);
}

function handleSpin() {
  if (isSpinning || items.length < 2) return;
  isSpinning = true;
  document.getElementById('spinBtn').disabled = true;

  spinWheel(items).then((winner) => {
    isSpinning = false;
    document.getElementById('spinBtn').disabled = false;
    showResultModal(winner);
  });
}

function handleAddItem() {
  const input = document.getElementById('itemInput');
  const name = input.value.trim();
  if (!name) return;
  items.push(name);
  setItems(items);
  renderItemList(items, handleDeleteItem);
  drawWheel(items);
  input.value = '';
}

function handleDeleteItem(index) {
  items.splice(index, 1);
  setItems(items);
  renderItemList(items, handleDeleteItem);
  drawWheel(items);
}

function handleConfigChange(name) {
  if (loadConfig(name)) {
    items = getItems();
    renderItemList(items, handleDeleteItem);
    drawWheel(items);
    renderConfigInfo(name);
  }
}

function handleDeleteConfig() {
  const name = getCurrentConfigName();
  if (getAllConfigNames().length <= 1) {
    alert('至少保留一个配置');
    return;
  }
  if (!confirm(`确定删除配置 "${name}" 吗？`)) return;
  deleteConfig(name);
  items = getItems();
  renderConfigSelect(getAllConfigNames(), getCurrentConfigName());
  renderConfigInfo(getCurrentConfigName());
  renderItemList(items, handleDeleteItem);
  drawWheel(items);
}

function handleExport() {
  exportConfig();
}

function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  importConfig(file)
    .then((name) => {
      items = getItems();
      renderConfigSelect(getAllConfigNames(), getCurrentConfigName());
      renderConfigInfo(name);
      renderItemList(items, handleDeleteItem);
      drawWheel(items);
    })
    .catch((err) => {
      alert(err.message);
    });
  event.target.value = '';
}

function handleSaveConfig() {
  const name = getConfigModalValue();
  if (!name) return;
  addConfig(name, items);
  renderConfigSelect(getAllConfigNames(), getCurrentConfigName());
  renderConfigInfo(name);
  renderItemList(items, handleDeleteItem);
  hideConfigModal();
}

init();
