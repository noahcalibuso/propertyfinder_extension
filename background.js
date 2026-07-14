/**
 * PropFinder Pro - Service Worker
 * 
 * Handles background tasks and messaging between components.
 */

'use strict';

// Initialize extension when installed
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Set default options when extension is first installed
    const defaultOptions = {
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
    
    chrome.storage.sync.set(defaultOptions)
      .then(() => {
        console.log('Default settings initialized.');
      })
      .catch((error) => {
        console.error('Error initializing default settings:', error);
      });
    
    // Show onboarding page on first install
    chrome.tabs.create({
      url: chrome.runtime.getURL('onboarding.html')
    });
  }
});