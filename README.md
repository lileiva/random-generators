# Random Generators Chrome Extension

A Chrome extension that generates random UUID V4 and Chilean RUTs (Rol Único Tributario) with a beautiful, modern interface.

## Features

- **UUID V4 Generator**: Generate random UUID V4 strings
- **Chilean RUT Generator**: Generate random Chilean RUTs with proper formatting and verification digits
- **Bulk Generation**: Generate multiple UUIDs or RUTs at once
- **Copy to Clipboard**: One-click copying of generated values
- **Modern UI**: Beautiful gradient design with smooth animations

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
2. Click "Generate UUID" to create a new UUID V4
3. Click "Copy UUID" to copy the generated UUID to your clipboard

### Generating Chilean RUTs

1. Click the extension icon in your Chrome toolbar
2. Click "Generate RUT" to create a new Chilean RUT
3. Click "Copy RUT" to copy the generated RUT to your clipboard

### Bulk Generation

1. Click the extension icon in your Chrome toolbar
2. Set the desired quantity (1-100) in the "Quantity" field
3. Click "Generate UUIDs" or "Generate RUTs" to create multiple values
4. Click "Copy All" to copy all generated values to your clipboard

## File Structure

```
random-generators/
├── manifest.json          # Extension manifest
├── popup.html            # Main popup interface
├── popup.css             # Styles for the popup
├── popup.js              # JavaScript functionality
├── icons/                # Extension icons
│   ├── icon16.png        # 16x16 icon
│   ├── icon48.png        # 48x48 icon
│   ├── icon128.png       # 128x128 icon
│   └── icon.svg          # SVG source icon
├── generate_icons.html   # Icon generator (for development)
├── create_icons.js       # Icon creation script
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

### Verification Digit Algorithm

1. Multiply each digit by weights (2, 3, 4, 5, 6, 7, 2, 3...)
2. Sum all products
3. Calculate remainder when divided by 11
4. Subtract remainder from 11
5. If result is 11, use '0'; if 10, use 'K'; otherwise use the number

## Development

### Prerequisites

- Google Chrome browser
- Basic knowledge of HTML, CSS, and JavaScript

### Local Development

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Building Icons

If you need to regenerate the icons:

1. Open `generate_icons.html` in a browser
2. Right-click on each canvas and "Save image as..."
3. Save as `icon16.png`, `icon48.png`, and `icon128.png` in the `icons/` folder

## Troubleshooting

### Extension Not Loading

- Ensure all files are in the correct directory structure
- Check that `manifest.json` is valid JSON
- Verify that all referenced files exist

### Icons Not Displaying

- Replace the placeholder icon files with actual PNG images
- Ensure icon files are the correct sizes (16x16, 48x48, 128x128)
- Check that file paths in `manifest.json` are correct

### Copy Function Not Working

- Ensure the extension has the necessary permissions
- Try refreshing the extension in `chrome://extensions/`
- Check browser console for any JavaScript errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section above
2. Search for existing issues
3. Create a new issue with detailed information

## Changelog

### Version 1.0
- Initial release
- UUID V4 generation
- Chilean RUT generation
- Bulk generation feature
- Copy to clipboard functionality
- Modern UI design
