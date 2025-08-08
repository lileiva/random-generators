# Random Generators Chrome Extension

A Chrome extension that generates random UUID V4, Chilean RUTs (Rol Único Tributario), and digital signatures with a beautiful, modern interface.

## Features

- **UUID V4 Generator**: Generate random UUID V4 strings with automatic clipboard copying
- **Chilean RUT Generator**: Generate random Chilean RUTs with both formatted (with dots) and unformatted versions
- **Digital Signature Generator**: Create JWS (JSON Web Signature) using PS256 algorithm with certificate support
- **One-Click Operation**: Combined generate and copy functionality for seamless workflow
- **Modern UI**: Beautiful gradient design with smooth animations and responsive layout

## Installation

### Method 1: Load as Unpacked Extension (Recommended for Development)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the `random-generators` folder
5. The extension should now appear in your extensions list

### Method 2: Install from Chrome Web Store (When Available)

1. Search for "Random Generators" in the Chrome Web Store
2. Click "Add to Chrome"
3. Confirm the installation

## Usage

### Generating UUIDs

1. Click the extension icon in your Chrome toolbar
2. Click "Generate and Copy" to create a new UUID V4 and automatically copy it to clipboard

### Generating Chilean RUTs

1. Click the extension icon in your Chrome toolbar
2. Click "Generate and Copy Formatted" to create a RUT with dots (e.g., "12.345.678-9") and copy it
3. Click "Generate and Copy No Dots" to create a RUT without dots (e.g., "123456789") and copy it
4. Both outputs are displayed simultaneously for reference

### Generating Digital Signatures

1. Load your private key (PEM format) and certificate (PEM format)
2. Enter or paste your JSON document
3. Click "Generate and Copy" to create a JWS signature and automatically copy it to clipboard
4. Optionally save certificates to Chrome storage for future use

## Local Development Setup

### Prerequisites

- Google Chrome browser
- Node.js (for bundling dependencies)
- Basic knowledge of HTML, CSS, and JavaScript

### Initial Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/lileiva/random-generators.git
   cd random-generators
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Bundle the jose library** (if needed):
   ```bash
   node bundle.js
   ```

### Development Workflow

1. **Make changes** to the source files:
   - `popup.html` - Main interface
   - `popup.css` - Styling
   - `popup.js` - Functionality
   - `manifest.json` - Extension configuration

2. **Test changes**:
   - Go to `chrome://extensions/`
   - Click the refresh icon on the extension card
   - Click the extension icon to test your changes

3. **Reload extension** after each change:
   - The extension automatically reloads when you refresh it
   - No need to restart Chrome

### File Structure

```
random-generators/
├── manifest.json          # Extension manifest (Manifest V3)
├── popup.html            # Main popup interface
├── popup.css             # Styles for the popup
├── popup.js              # JavaScript functionality
├── jose.min.js           # Bundled jose library for JWS signing
├── bundle.js             # Build script for bundling dependencies
├── package.json          # Node.js dependencies
├── node_modules/         # Installed packages
├── icons/                # Extension icons
│   ├── icon16.png        # 16x16 icon
│   ├── icon48.png        # 48x48 icon
│   ├── icon128.png       # 128x128 icon
│   └── icon.jpg          # Source icon
└── README.md            # This file
```

## Technical Details

### UUID V4 Generation

The extension uses the standard UUID V4 algorithm:
- Generates 32 random hexadecimal characters
- Follows the format: `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`
- Ensures proper version (4) and variant bits

### Chilean RUT Generation

The extension generates valid Chilean RUTs with:
- Random 8-digit numbers (10,000,000 to 99,999,999)
- Proper verification digit calculation using the Chilean algorithm
- Correct formatting with dots and dash (e.g., `12.345.678-9`)
- Unformatted version without dots (e.g., `123456789`)

### Digital Signature Generation

The extension creates JWS signatures using:
- **Algorithm**: PS256 (RSASSA-PSS with SHA-256)
- **Format**: Flattened JWS structure
- **Certificate**: X.509 certificate in DER format (base64)
- **Output**: `${protected}..${signature}` format for Duemint compatibility

### Verification Digit Algorithm

1. Multiply each digit by weights (2, 3, 4, 5, 6, 7, 2, 3...)
2. Sum all products
3. Calculate remainder when divided by 11
4. Subtract remainder from 11
5. If result is 11, use '0'; if 10, use 'K'; otherwise use the number

## Building and Deployment

### Local Build

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Bundle jose library** (if needed):
   ```bash
   node bundle.js
   ```

3. **Test locally**:
   - Load as unpacked extension in Chrome
   - Test all functionality
   - Verify UI responsiveness

### Production Deployment

1. **Prepare files**:
   - Ensure all dependencies are bundled
   - Remove development files (bundle.js, package.json, node_modules)
   - Verify manifest.json is production-ready

2. **Package extension**:
   - Zip the extension folder
   - Submit to Chrome Web Store (if publishing publicly)
   - Or distribute the zip file directly

## Troubleshooting

### Extension Not Loading

- Ensure all files are in the correct directory structure
- Check that `manifest.json` is valid JSON
- Verify that all referenced files exist
- Check Chrome's developer console for errors

### JWS Signing Issues

- Verify private key is in PKCS#8 format
- Ensure certificate is in PEM format
- Check that the jose library is properly bundled
- Verify JSON document is valid

### Copy Function Not Working

- Ensure the extension has the necessary permissions
- Try refreshing the extension in `chrome://extensions/`
- Check browser console for any JavaScript errors
- Verify clipboard permissions are granted

### UI Issues

- Check that all CSS files are loading properly
- Verify HTML structure is correct
- Test on different screen sizes
- Check Chrome extension popup dimensions

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## Development Commands

```bash
# Initialize git repository
git init

# Add remote origin
git remote add origin https://github.com/lileiva/random-generators.git

# Install dependencies
npm install

# Bundle jose library
node bundle.js

# Add all files
git add .

# Commit changes
git commit -m "Update extension with new features"

# Push to GitHub
git push -u origin main
```

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section above
2. Search for existing issues on GitHub
3. Create a new issue with detailed information
4. Include Chrome version and extension version

## Changelog

### Version 1.1
- Added digital signature generation with JWS support
- Combined generate and copy functionality into single buttons
- Enhanced RUT generator with dual output (formatted and unformatted)
- Improved UI with better button organization
- Added certificate management and storage

### Version 1.0
- Initial release
- UUID V4 generation
- Chilean RUT generation
- Copy to clipboard functionality
- Modern UI design
