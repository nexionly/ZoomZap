# ZoomZap

ZoomZap is a Chrome extension that instantly closes Zoom launch tabs once your meeting starts. It prevents your browser from cluttering with leftover tabs after joining Zoom meetings.

## Features
- **Auto-close:** Automatically closes the Zoom tab right after the Zoom client launches.
- **Configurable delay:** Set a custom delay for when the tab should close (default is 5 seconds).
- **Toggle on/off:** Easily disable or enable the auto-close feature.
- **Domain exclusions:** Add custom Zoom domains or use standard `.zoom.us` matching.

## Installation

### For Users (Developer Mode)
1. Download or clone this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click on **Load unpacked** and select the `src` directory from this project.
5. The ZoomZap extension should now be installed and ready to use!

## Usage
- Click the ZoomZap icon in the extensions menu to open the popup.
- Toggle the extension on or off.
- Go to the **Settings** page to configure custom delays or add custom domains.

## Development
- The extension's source code is located in the `src/` directory.
- `manifest.json` configures the permissions and settings.
- `background.js` handles the logic for detecting when a Zoom meeting tab has successfully launched the app.
