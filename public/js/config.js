const STORAGE_KEY = 'wheel_configs';
const DEFAULT_CONFIG_FILE = 'Launch.json';

let configs = {};
let currentConfigName = '';

async function initConfigs() {
  configs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

  if (Object.keys(configs).length === 0) {
    try {
      const res = await fetch(DEFAULT_CONFIG_FILE);
      if (res.ok) {
        const data = await res.json();
        configs[data.name] = [...data.items];
      } else {
        configs['默认配置'] = ['选项一','选项二','选项三','选项四','选项五','选项六'];
      }
    } catch {
      configs['默认配置'] = ['选项一','选项二','选项三','选项四','选项五','选项六'];
    }
    saveConfigs();
  }

  const savedCurrent = localStorage.getItem('wheel_current_config');
  if (!savedCurrent || !configs[savedCurrent]) {
    currentConfigName = Object.keys(configs)[0];
    localStorage.setItem('wheel_current_config', currentConfigName);
  } else {
    currentConfigName = savedCurrent;
  }
}

function saveConfigs() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
}

function saveCurrentConfig(items) {
  configs[currentConfigName] = [...items];
  saveConfigs();
}

function getCurrentConfigName() {
  return currentConfigName;
}

function getItems() {
  return [...(configs[currentConfigName] || [])];
}

function setItems(items) {
  configs[currentConfigName] = [...items];
  saveConfigs();
}

function getAllConfigNames() {
  return Object.keys(configs);
}

function loadConfig(name) {
  if (!name || !configs[name]) return false;
  currentConfigName = name;
  localStorage.setItem('wheel_current_config', name);
  return true;
}

function addConfig(name, items) {
  configs[name] = [...items];
  currentConfigName = name;
  localStorage.setItem('wheel_current_config', name);
  saveConfigs();
}

function deleteConfig(name) {
  if (Object.keys(configs).length <= 1) return false;
  delete configs[name];
  saveConfigs();
  if (currentConfigName === name) {
    currentConfigName = Object.keys(configs)[0];
    localStorage.setItem('wheel_current_config', currentConfigName);
  }
  return true;
}

function exportConfig() {
  const items = configs[currentConfigName] || [];
  const data = {
    name: currentConfigName,
    items: items,
    exportTime: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeName = currentConfigName.replace(/[\\/:*?"<>|]/g, '_');
  a.download = `${safeName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importConfig(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.items || !Array.isArray(data.items)) {
          reject(new Error('无效的配置文件格式'));
          return;
        }
        const name = data.name || file.name.replace('.json', '');
        configs[name] = [...data.items];
        currentConfigName = name;
        localStorage.setItem('wheel_current_config', name);
        saveConfigs();
        resolve(name);
      } catch (err) {
        reject(new Error('导入失败，文件内容不是有效的 JSON'));
      }
    };
    reader.readAsText(file);
  });
}
