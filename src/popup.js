document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('enable-toggle');
  const statusText = document.getElementById('status-text');
  const openOptions = document.getElementById('open-options');

  // Load current status
  chrome.storage.sync.get(['enabled'], (result) => {
    toggle.checked = result.enabled !== false;
    updateUI(toggle.checked);
  });

  // Toggle listener
  toggle.addEventListener('change', () => {
    const isEnabled = toggle.checked;
    chrome.storage.sync.set({ enabled: isEnabled });
    updateUI(isEnabled);
  });

  // Open settings
  openOptions.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });

  function updateUI(isEnabled) {
    statusText.textContent = isEnabled ? 'Active' : 'Disabled';
    statusText.style.color = isEnabled ? '#22d3ee' : '#94a3b8';
  }
});
