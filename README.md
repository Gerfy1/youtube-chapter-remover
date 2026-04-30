# ModalDestroyerForRyan 

[![Firefox Add-on](https://img.shields.io/badge/Firefox-Addon-FF7139?logo=firefox-browser)](https://addons.mozilla.org/pt-BR/firefox/addon/modaldestryerforryan20019/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)


Permanently removes the chapter container (`ytp-chapter-container`) from the YouTube player for a cleaner, interruption-free video experience.

##  The Problem vs. The Solution

Unlike common adblockers that merely hide elements using CSS (leaving an invisible "ghost box" or hitbox that still interacts with your mouse), this extension uses **Vanilla JavaScript** to physically remove the button from the page's source code.

Through a lightweight `MutationObserver`, the extension constantly monitors the player. As soon as YouTube attempts to load the chapters section, it is instantly destroyed, ensuring a clean player no matter how many videos you watch in a row.

##  Features

- **Lightweight & Fast:** Built entirely with Vanilla JavaScript. No dependencies, no frameworks, zero impact on browser performance.
- **True Removal:** Completely eliminates the invisible hitbox problem when hovering over the progress bar.
- **Privacy-Focused:** 100% transparent code. No data collection, no tracking, and no unnecessary permissions required.

##  Installation

The easiest way to use this extension is to install it directly from the official Mozilla Add-ons store:

 **[Install ModalDestroyerForRyan on Firefox](https://addons.mozilla.org/pt-BR/firefox/addon/modaldestryerforryan20019/)**

##  Manual Installation (For Developers)

If you want to run this locally or inspect the code:
1. Clone this repository: `git clone https://github.com/Gerfy1/youtube-chapter-remover.git`
2. Open Firefox and navigate to `about:debugging`.
3. Click on **This Firefox**.
4. Click on **Load Temporary Add-on...**
5. Select the `manifest.json` file from the cloned folder.

##  License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
