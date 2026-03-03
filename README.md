# chrome-noasset

A minimal browser extension that blocks images, videos, and audio to
speed up page loading.

## Features

*   **🚀 Speed Up Browsing**: Block resource-heavy media to make pages load faster.
*   **Granular Controls**: Independently disable video, audio, or images.
*   **Preset Modes**:
    *   **Text + Images**: Blocks videos, audio, and fonts, but keeps images. A great balance for slower connections.
    *   **Only Text**: The most aggressive mode. Blocks images, videos, audio, and fonts. Loads only HTML, CSS, and JavaScript.
*   **Visual Status Badge**: The toolbar icon shows a colored badge for current status.
*   **Modern Browsers**: Built with Manifest V3. (also blaming it because cannot add user-agent modification)
*   **Privacy-Friendly**: All blocking is done locally in your browser. No data is collected or sent anywhere.

## How It Works

chrome-noasset uses the `declarativeNetRequest` API to block network requests based on their resource type (e.g., `image`, `media`, `font`) before they are downloaded by the browser. This saves bandwidth and speeds up page rendering.

## Installation

### From Source (Developer Mode)

1.  **Download**: Clone this repository or download the source code as a ZIP and extract it.
    ```bash
    git clone https://github.com/meyt/chrome-noasset.git
    ```
2.  **Load in Chrome/Edge/Brave**:
    *   Open the browser and go to `chrome://extensions/`.
    *   Enable **"Developer mode"** (toggle in the top-right corner).
    *   Click **"Load unpacked"**.
    *   Select the `chrome-noasset` folder containing the extension files.
3.  **Load in Firefox**:
    *   Open Firefox and go to `about:debugging`.
    *   Click **"This Firefox"** in the left sidebar.
    *   Click **"Load Temporary Add-on…"**.
    *   Navigate to your `chrome-noasset` folder and select the `manifest.json` file.

The chrome-noasset icon should now appear in your toolbar.

## Usage

1.  Click the chrome-noasset icon in your toolbar to open the popup.
2.  Check the boxes for the resources you want to block.
    *   Selecting a **Preset Mode** will automatically disable the individual options and the other preset.
    *   Changing any **Individual Option** will automatically disable both presets.
3.  **Important**: You must **refresh any already-open tabs** for the new settings to take effect. New tabs will respect the settings immediately.

The toolbar icon will display an "ON" badge with a color corresponding to the active mode.
