# 🌤 Weather App

A fast, lightweight, and responsive web application built with HTML, CSS, and vanilla JavaScript. It allows users to search for any city globally and displays real-time temperature and wind speed updates without requiring an API key.

---

## 📌 Project Overview

This app converts city names into geographical coordinates using the Open-Meteo Geocoding API and retrieves current meteorological data. It features a modern, centered layout with instant UI updates and built-in error handling.

---

## ✨ Features

* **Global Search:** Fetch live weather details for any city worldwide.
* **Zero Config API:** Powered by the free, open-source Open-Meteo API (no registration or API key required).
* **Keyboard Friendly:** Trigger searches by clicking the "Search" button or pressing the `Enter` key.
* **Modern UI:** Clean, modern, responsive gradient interface using CSS Flexbox.
* **Error Handling:** Graceful error messages for invalid inputs or network failures.

---

## 🛠 Tech Stack

* **HTML5:** Semantic document structure
* **CSS3:** Custom gradient background, Flexbox centering, styling
* **JavaScript (ES6+):** Async/Await, Fetch API, dynamic DOM manipulation
* **API:** [Open-Meteo API](https://open-meteo.com/)

---

## 📂 Project Structure

```text
├── index.html   # Markup and layout
├── style.css    # Responsive styling and gradients
└── script.js    # Open-Meteo API logic and DOM handlers
