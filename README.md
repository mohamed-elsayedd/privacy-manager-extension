# Personal Data Privacy Manager Browser Extension

## Project Overview
The Personal Data Privacy Manager is a browser extension designed to give users visibility and control over online tracking mechanisms. Modern websites track users through third-party trackers, cookies, browser fingerprinting scripts, and unclear privacy policies. This project addresses these issues by providing a local privacy management tool that operates entirely inside the browser.

The extension offers:
- Tracker detection and monitoring
- Cookie listing and classification
- Browser fingerprinting risk detection
- Privacy policy NLP analysis using Python backend
- GDPR Subject Access Request generation
- Local report storage using IndexedDB

---

## Features

### 1. Tracker Detection
Detects common third-party trackers such as Google Analytics, Facebook Pixel, DoubleClick, and Hotjar.

### 2. Cookie Management
Lists all browser cookies and classifies them into:
- Tracking Cookies
- Session Cookies
- Essential Cookies

### 3. Fingerprinting Detection
Monitors suspicious browser fingerprinting behavior using canvas API interception.

### 4. Privacy Policy Analysis
Extracts and analyzes privacy policy text from visited websites and grades them from A to F using a Python NLP engine.

### 5. GDPR Request Generator
Creates ready-to-send GDPR Subject Access Request templates.

### 6. Local Storage Reports
Stores previous privacy analyses inside IndexedDB for future reference.

---

## Technologies Used
- JavaScript (Chrome Web Extension API)
- HTML/CSS
- Python Flask
- NLTK
- IndexedDB

---

## How to Run the Project

1. Clone or download the repository.
2. Install Python dependencies:

```bash
pip install -r requirements.txt