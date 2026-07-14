# PropFinder Pro

PropFinder Pro is a Chrome extension that enhances Zillow property listings with real-time investment analysis metrics, helping real estate investors make data-driven decisions quickly.

## Features

- **Real-Time Investment Analysis**: Automatically calculates key metrics like cash flow, cap rate, and cash-on-cash return directly on Zillow property pages
- **Customizable Assumptions**: Adjust mortgage terms, down payment, closing costs, and operating expenses to match your investment criteria
- **Interactive Input Fields**: Update property-specific values like monthly income and repair costs right on the property page
- **Seamless Zillow Integration**: Matches Zillow's UI design for a native experience

## Installation

### From Chrome Web Store
1. Visit the [PropFinder Pro page](https://chrome.google.com/webstore/detail/propfinder-pro/your-extension-id) on the Chrome Web Store
2. Click "Add to Chrome"
3. Confirm the installation when prompted

### Manual Installation (Development)
1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top-right corner
4. Click "Load unpacked" and select the directory containing the extension files
5. The extension should now be installed and active

## Usage

1. Browse to any property listing on Zillow.com
2. PropFinder Pro will automatically inject investment analysis metrics into the property facts section
3. Enter monthly income and repair costs in the input fields at the top of the analysis section
4. Click "Update Analysis" to recalculate metrics based on your inputs
5. Click the PropFinder Pro icon in your browser toolbar to customize mortgage and expense assumptions

## Customization Options

### Mortgage Assumptions
- Interest Rate (%)
- Loan Term (years)
- Down Payment (%)
- Closing Costs (%)

### Operating Expense Assumptions
- Property Tax Rate (%/year)
- Insurance Rate (%/year)
- Maintenance (%/year)
- Property Management (% of rent)
- Vacancy Rate (%)

## Development

### Project Structure
```
PropFinder Pro/
├── manifest.json              # Extension configuration
├── background.js              # Service worker for background tasks
├── content.js                 # Main script that runs on Zillow pages
├── popup.html                 # Settings popup UI
├── popup.css                  # Styles for popup UI
├── popup.js                   # Controller for popup UI
├── onboarding.html            # Welcome page for new users
├── icons/                     # Extension icons
└── _locales/                  # Internationalization support
```

### Building & Testing
1. Make your changes to the source files
2. Load the extension in Chrome using Developer mode
3. Test on various Zillow property pages
4. For production, zip the directory for submission to the Chrome Web Store

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Privacy Policy

Pro8pFinder Pro does not collect, store, or transmit any personal data. All calculations are performed locally in your browser, and your settings are stored only on your device using Chrome's storage API.

## Support

For support, feature requests, or bug reports, please open an issue on our GitHub repository or contact us at support@propfinderpro.com.