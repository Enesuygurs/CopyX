<div align="center">

# CopyX

[![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://github.com)
[![Manifest](https://img.shields.io/badge/Manifest-V3-34A853)](https://developer.chrome.com/docs/extensions/mv3/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-orange)](CHANGELOG.md)

**Enable text selection and copying on sites that block it.**

[Features](#-features) •
[Installation](#-installation) •
[Usage](#-usage) •
[Contributing](#-contributing) •
[License](#-license)

</div>

---

## ✨ Features

- 🔓 **Enable Copy** — Bypass copy/paste restrictions on any website
- 💾 **Remember Sites** — Auto-enable copying on your favorite sites
- 🎯 **One-Click Toggle** — Simple green/red button for quick control
- 🖼️ **iFrame Support** — Works inside embedded frames
- ⚡ **Instant Feedback** — Real-time status messages
- 🛡️ **Privacy First** — No data collection, runs entirely locally

## 📸 Screenshots

<div align="center">
<img width="316" height="193" alt="1" src="https://github.com/user-attachments/assets/44d1b079-7dd2-4259-80f5-0659c6f4ac44" />
<img width="316" height="193" alt="2" src="https://github.com/user-attachments/assets/9eaf7616-293e-45a9-8569-b4e2defdd590" />
</div>

## 💻 Installation

### From Source

1. Clone this repository
   ```bash
   git clone https://github.com/enesuygurs/CopyX.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked**
5. Select the cloned `CopyX` folder

## 🚀 Usage

1. Navigate to a site that blocks copying
2. Click the **CopyX** icon in your toolbar
3. Click **Enable Copy** to unlock text selection
4. *(Optional)* Click **Remember This Site** to auto-enable on future visits
5. To stop auto-enabling, click **Forget This Site**

## 📁 Project Structure

```
CopyX/
├── assets/
│   └── images/          # Extension icons
├── content_scripts/
│   └── enable_copy.js   # Content script for enabling copy
├── background.js        # Service worker
├── popup.html           # Popup UI
├── popup.js             # Popup logic
├── popup.css            # Popup styles
└── manifest.json        # Extension manifest
```

## 🔧 How It Works

CopyX uses multiple techniques to enable copying:

1. **CSS Override** — Forces `user-select: text` on all elements
2. **Event Interception** — Stops propagation of copy-blocking events
3. **Attribute Removal** — Removes inline event handlers (oncopy, onselectstart, etc.)
4. **Overlay Detection** — Disables pointer-blocking overlays
5. **MutationObserver** — Reapplies fixes when DOM changes

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**[⬆ Back to Top](#copyx)**

</div>
