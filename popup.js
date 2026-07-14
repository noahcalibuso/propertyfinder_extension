/**
 * PropFinder Pro - Settings Popup Controller
 * 
 * Handles user configuration of investment assumptions and 
 * communicates changes to the content script.
 */

'use strict';

// Default investment assumptions
const DEFAULT_OPTIONS = {
  // Mortgage assumptions
  interestRate: 7.5,
  loanTerm: 30,
  downPayment: 20,
  closingCosts: 3,
  
  // Operating expense assumptions
  propertyTaxRate: 1.2,
  insuranceRate: 0.5,
  maintenanceRate: 1,
  propertyManagementRate: 10,
  vacancyRate: 5
};

/**
 * Initialize popup when DOM content is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
  // Load saved options from storage
  restoreOptions();
  
  // Set up event listeners
  document.getElementById('save').addEventListener('click', saveOptions);
});

/**
 * Saves user options to chrome.storage.sync
 */
function saveOptions() {
  // Get values from form
  const options = {
    // Mortgage assumptions
    interestRate: parseFloat(document.getElementById('interestRate').value) || DEFAULT_OPTIONS.interestRate,
    loanTerm: parseInt(document.getElementById('loanTerm').value) || DEFAULT_OPTIONS.loanTerm,
    downPayment: parseFloat(document.getElementById('downPayment').value) || DEFAULT_OPTIONS.downPayment,
    closingCosts: parseFloat(document.getElementById('closingCosts').value) || DEFAULT_OPTIONS.closingCosts,
    
    // Operating expense assumptions
    propertyTaxRate: parseFloat(document.getElementById('propertyTaxRate').value) || DEFAULT_OPTIONS.propertyTaxRate,
    insuranceRate: parseFloat(document.getElementById('insuranceRate').value) || DEFAULT_OPTIONS.insuranceRate,
    maintenanceRate: parseFloat(document.getElementById('maintenanceRate').value) || DEFAULT_OPTIONS.maintenanceRate,
    propertyManagementRate: parseFloat(document.getElementById('propertyManagementRate').value) || DEFAULT_OPTIONS.propertyManagementRate,
    vacancyRate: parseFloat(document.getElementById('vacancyRate').value) || DEFAULT_OPTIONS.vacancyRate
  };
  
  // Save options to Chrome storage
  chrome.storage.sync.set(options)
    .then(() => {
      // Update status to let user know options were saved
      const status = document.getElementById('status');
      status.textContent = 'Settings saved!';
      status.className = 'status success';
      status.style.display = 'block';
      
      // Send message to content script to update the analysis if on Zillow
      chrome.tabs.query({active: true, currentWindow: true})
        .then(tabs => {
          const currentTab = tabs[0];
          if (currentTab && currentTab.url && currentTab.url.includes('zillow.com')) {
            return chrome.tabs.sendMessage(currentTab.id, {
              action: 'settingsUpdated',
              options: options
            });
          }
        })
        .catch(error => {
          console.error("Error sending message to content script:", error);
        });
      
      // Hide status message after delay
      setTimeout(function() {
        status.style.display = 'none';
      }, 2000);
    })
    .catch(error => {
      console.error("Error saving options:", error);
      const status = document.getElementById('status');
      status.textContent = 'Error saving settings!';
      status.className = 'status error';
      status.style.display = 'block';
    });
}

/**
 * Restores options from chrome.storage.sync
 */
function restoreOptions() {
  // Get stored options or use defaults
  chrome.storage.sync.get(DEFAULT_OPTIONS)
    .then(items => {
      // Set values in the form
      document.getElementById('interestRate').value = items.interestRate;
      document.getElementById('loanTerm').value = items.loanTerm;
      document.getElementById('downPayment').value = items.downPayment;
      document.getElementById('closingCosts').value = items.closingCosts;
      
      document.getElementById('propertyTaxRate').value = items.propertyTaxRate;
      document.getElementById('insuranceRate').value = items.insuranceRate;
      document.getElementById('maintenanceRate').value = items.maintenanceRate;
      document.getElementById('propertyManagementRate').value = items.propertyManagementRate;
      document.getElementById('vacancyRate').value = items.vacancyRate;
    })
    .catch(error => {
      console.error("Error restoring options:", error);
      // If error, use defaults
      Object.keys(DEFAULT_OPTIONS).forEach(key => {
        if (document.getElementById(key)) {
          document.getElementById(key).value = DEFAULT_OPTIONS[key];
        }
      });
    });
}