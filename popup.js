document.addEventListener('DOMContentLoaded', () => {
  // Load saved settings
  chrome.storage.local.get(
    ['disableVideo', 'disableAudio', 'disableImage', 'onlyText', 'textAndImages'],
    (result) => {
      document.getElementById('disableVideo').checked = result.disableVideo || false;
      document.getElementById('disableAudio').checked = result.disableAudio || false;
      document.getElementById('disableImage').checked = result.disableImage || false;
      document.getElementById('onlyText').checked = result.onlyText || false;
      document.getElementById('textAndImages').checked = result.textAndImages || false;
    }
  );
});

// Function to handle preset mode changes
function handlePresetChange(changedPreset, isChecked) {
  if (isChecked) {
    // If a preset is enabled, disable the other preset
    if (changedPreset === 'onlyText') {
      chrome.storage.local.set({ textAndImages: false });
      document.getElementById('textAndImages').checked = false;
    } else if (changedPreset === 'textAndImages') {
      chrome.storage.local.set({ onlyText: false });
      document.getElementById('onlyText').checked = false;
    }

    // Disable individual options when preset is enabled
    chrome.storage.local.set({
      disableVideo: false,
      disableAudio: false,
      disableImage: false
    });
    document.getElementById('disableVideo').checked = false;
    document.getElementById('disableAudio').checked = false;
    document.getElementById('disableImage').checked = false;
  }
}

// Function to handle individual option changes
function handleIndividualChange() {
  // If any individual option is changed, disable both presets
  chrome.storage.local.set({
    onlyText: false,
    textAndImages: false
  });
  document.getElementById('onlyText').checked = false;
  document.getElementById('textAndImages').checked = false;
}

// Save settings when checkboxes change
document.getElementById('disableVideo').addEventListener('change', (e) => {
  handleIndividualChange();
  chrome.storage.local.set({ disableVideo: e.target.checked }, () => {});
});

document.getElementById('disableAudio').addEventListener('change', (e) => {
  handleIndividualChange();
  chrome.storage.local.set({ disableAudio: e.target.checked }, () => {});
});

document.getElementById('disableImage').addEventListener('change', (e) => {
  handleIndividualChange();
  chrome.storage.local.set({ disableImage: e.target.checked }, () => {});
});

document.getElementById('onlyText').addEventListener('change', (e) => {
  handlePresetChange('onlyText', e.target.checked);
  chrome.storage.local.set({ onlyText: e.target.checked }, () => {});
});

document.getElementById('textAndImages').addEventListener('change', (e) => {
  handlePresetChange('textAndImages', e.target.checked);
  chrome.storage.local.set({ textAndImages: e.target.checked }, () => {});
});
