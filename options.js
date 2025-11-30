const textarea = document.getElementById('companies');
const locationsTextarea = document.getElementById('locations')
const saveButton = document.getElementById('save');
const status = document.getElementById('status');

// Load saved blocked companies
chrome.storage.sync.get({ blockedCompanies: [], blockedLocations: []}, (data) => {
  textarea.value = data.blockedCompanies.join('\n');
  locationsTextarea.value = data.blockedLocations.join('\n')
});

// Save companies to storage
saveButton.addEventListener('click', () => {
  const companies = textarea.value.split('\n').map(c => c.trim()).filter(Boolean);
  const locations = locationsTextarea.value.split('\n').map(c => c.trim()).filter(Boolean);
    
  chrome.storage.sync.set({ blockedCompanies: companies, blockedLocations: locations }, () => {
    status.textContent = "Saved! Reloading...";
    // Reload the currently active tab in the current window
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
            chrome.tabs.reload(tabs[0].id);
        }
    });

    setTimeout(() => (status.textContent = ""), 2000);
  });
});
