// Rule IDs start from 1
let ruleId = 1;

// Update toolbar badge based on active settings
async function updateBadge() {
  const settings = await chrome.storage.local.get([
    'disableVideo', 'disableAudio', 'disableImage', 'onlyText', 'textAndImages'
  ]);

  // Check if any option is enabled
  const isActive = settings.disableVideo ||
                   settings.disableAudio ||
                   settings.disableImage ||
                   settings.onlyText ||
                   settings.textAndImages;

  if (isActive) {
    // Set badge text and color
    chrome.action.setBadgeText({ text: '•' });
    chrome.action.setBadgeBackgroundColor({ color: '#4CAF50' }); // Green

    // Set different colors for different modes (optional)
    if (settings.onlyText) {
      chrome.action.setBadgeBackgroundColor({ color: '#F44336' }); // Red for aggressive mode
    } else if (settings.textAndImages) {
      chrome.action.setBadgeBackgroundColor({ color: '#FF9800' }); // Orange for balanced mode
    }
  } else {
    // Clear badge when no options are active
    chrome.action.setBadgeText({ text: '' });
  }
}

// Create rules based on settings
async function updateRules() {
  // Get current settings
  const settings = await chrome.storage.local.get([
    'disableVideo', 'disableAudio', 'disableImage', 'onlyText', 'textAndImages'
  ]);

  const rules = [];
  ruleId = 1;

  // Helper to add rule
  const addRule = (resourceTypes) => {
    rules.push({
      id: ruleId++,
      priority: 1,
      action: { type: 'block' },
      condition: {
        urlFilter: '*',
        resourceTypes: resourceTypes
      }
    });
  };

  // Apply rules based on settings (presets take priority)
  if (settings.onlyText) {
    // Block everything except scripts, stylesheets, and main frame
    addRule(['image', 'media', 'font', 'object', 'other', 'ping', 'csp_report', 'websocket', 'webtransport', 'webbundle']);
  }
  else if (settings.textAndImages) {
    // Allow images, block everything else (videos, audio, fonts, objects)
    addRule(['media', 'font', 'object', 'other', 'ping', 'csp_report', 'websocket', 'webtransport', 'webbundle']);
  }
  else {
    // Individual blocking options
    if (settings.disableVideo) {
      addRule(['media', 'object']);
    }
    if (settings.disableAudio) {
      addRule(['media', 'object']);
    }
    if (settings.disableImage) {
      addRule(['image']);
    }
  }

  // Update declarative net request rules
  try {
    // Get existing rules
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const existingRuleIds = existingRules.map(rule => rule.id);

    // Update rules
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: existingRuleIds,
      addRules: rules
    });

    console.log('Rules updated successfully');

    // Update badge after rules are updated
    await updateBadge();
  } catch (error) {
    console.error('Error updating rules:', error);
  }
}

// Listen for settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local') {
    updateRules();
  }
});

// Initialize rules and badge on install
chrome.runtime.onInstalled.addListener(() => {
  // Set default settings
  chrome.storage.local.set({
    disableVideo: false,
    disableAudio: false,
    disableImage: false,
    onlyText: false,
    textAndImages: false
  }, () => {
    updateRules();
  });
});

// Also update badge when a tab is activated (to ensure it's always visible)
chrome.tabs.onActivated.addListener(() => {
  updateBadge();
});

// Update badge when a tab is updated
chrome.tabs.onUpdated.addListener(() => {
  updateBadge();
});
