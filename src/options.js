document.addEventListener('DOMContentLoaded', () => {
  const enabledToggle = document.getElementById('enabled');
  const delaySlider = document.getElementById('delay');
  const delayValue = document.getElementById('delay-value');
  const cleanPostToggle = document.getElementById('cleanPostAttendee');
  const saveStatus = document.getElementById('save-status');

  let saveTimeout;

  // Load settings
  chrome.storage.sync.get(['enabled', 'delay', 'cleanPostAttendee'], (result) => {
    enabledToggle.checked = result.enabled !== false;
    cleanPostToggle.checked = result.cleanPostAttendee === true;
    delaySlider.value = result.delay !== undefined ? result.delay : 1;
    delayValue.textContent = `${delaySlider.value}s`;
  });

  // Event Listeners
  enabledToggle.addEventListener('change', saveSettings);
  cleanPostToggle.addEventListener('change', saveSettings);
  
  delaySlider.addEventListener('input', () => {
    delayValue.textContent = `${delaySlider.value}s`;
    saveSettings();
  });

  function saveSettings() {
    const settings = {
      enabled: enabledToggle.checked,
      delay: parseInt(delaySlider.value),
      cleanPostAttendee: cleanPostToggle.checked
    };

    chrome.storage.sync.set(settings, () => {
      showSaveStatus();
    });
  }

  function showSaveStatus() {
    clearTimeout(saveTimeout);
    saveStatus.style.opacity = '1';
    saveTimeout = setTimeout(() => {
      saveStatus.style.opacity = '0';
    }, 2000);
  }
});
