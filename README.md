# 🛡️ GuardJob: Advanced Fake Job Detection System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)]()
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]()

**GuardJob** is a privacy-first, client-side application designed to empower job seekers against the rising tide of employment scams. By utilizing a customizable heuristic analysis engine, GuardJob scans job descriptions for linguistic "red flags" and provides users with actionable risk assessments.



---

## 📖 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Configuration & Settings](#-configuration--settings)
- [Technology Stack](#-technology-stack)
- [Security & Privacy](#-security--privacy)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview
In the modern job market, scammers increasingly use sophisticated language to lure victims. GuardJob provides a local layer of defense. Unlike other tools, **GuardJob never sends your data to a server**—all processing happens entirely within your browser.

### The Problem
* **Scams:** Wire transfer requests, "WhatsApp-only" interviews, and unrealistic salary promises.
* **Privacy:** Most online scanners store your pasted data on their databases.

### The GuardJob Solution
* **Local Heuristics:** Instant detection using an array of weighted red-flag keywords.
* **Data Sovereignty:** All history and settings are stored in your browser's `localStorage`.

---

## ✨ Key Features
| Feature | Description |
| :--- | :--- |
| **Smart Scanner** | Weighted scoring system that calculates risk percentages based on keyword density. |
| **Interactive History** | A chronological log of every scan performed, allowing for easy review of past findings. |
| **PDF Reporting** | Professional security report generation for offline documentation or reporting to authorities. |
| **Keyword Management** | Fully dynamic settings to add industry-specific red flags (e.g., "crypto," "processing fee"). |
| **Adaptive UI** | Seamless transition between Light and Dark themes with a mobile-responsive layout. |

---

## 🏗️ Project Architecture
The application follows a modular "Single Page Application" (SPA) logic:
1.  **UI Layer:** Handles DOM events and navigation between Dashboard, Scanner, and Settings.
2.  **Logic Layer:** The `performAnalysis` function processes text using regex and keyword mapping.
3.  **Storage Layer:** Synchronizes state between the JavaScript variables and `localStorage`.
4.  **Export Layer:** Utilizes the `jsPDF` library to convert JSON scan history into formatted document layouts.



[Image of Web Application Architecture Diagram]


---

## 🚀 Getting Started

### Prerequisites
* A modern web browser (Chrome, Firefox, Safari, or Edge).
* No internet connection is required for scanning (fully offline capable).

### Installation
1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/your-username/guardjob.git](https://github.com/your-username/guardjob.git)
    ```
2.  **Open the Project:**
    Open `index.html` in your browser.

---

## 🛠️ Usage Guide
1.  **Navigate** to the "Scanner" section via the sidebar.
2.  **Paste** the suspicious job description into the input field.
3.  **Click Scan.** The system will simulate an analysis process and return a color-coded risk badge.
4.  **Review Results** in the "History" tab to see if common patterns emerge across multiple postings.

---

## ⚙️ Configuration & Settings
GuardJob allows you to define what "suspicious" looks like for you.
* **Add Keywords:** Go to Settings -> Custom Red Flags.
* **Adjust Sensitivity:** (Planned) Feature to adjust the risk score threshold.
* **Factory Reset:** Wipe all local data and restore default red flags with one click.

---

## 💻 Technology Stack
* **Frontend:** HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript (ES6+).
* **External Libraries:** * [FontAwesome](https://fontawesome.com/) for UI icons.
    * [jsPDF](https://github.com/parallax/jsPDF) for client-side document generation.
* **Storage:** Browser LocalStorage API.

---

## 🔒 Security & Privacy
* **Zero Tracking:** We do not use cookies or analytics.
* **Encryption:** (Planned) Option to encrypt LocalStorage data for shared computers.
* **Open Source:** The code is transparent and auditable by anyone.

---

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create.
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Created by `SAGAR SINGH` – Protecting the job search one scan at a time.*

---

## Run the React app (new)

I scaffolded a small Vite + React app and added a React `App` component.

- Install dependencies:

```powershell
cd d:\Testing
npm install
```

- Start the dev server:

```powershell
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173) to view the app.

Files added/updated:
- `package.json` — project manifest and scripts
- `src/main.jsx` — React entry
- `src/App.jsx` — main React component (scanner, settings, history)
- `src/index.css` — styles ported from original `style.css`
- `index.html` — mounts the React app

If you want, I can also run `npm install` for you or convert this to Create React App instead of Vite.