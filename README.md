# 📱 Mehta's Mobile Repair — Appointment & Status Tracking System

> **✨ Smart digital booking for local mobile repair shops**  
> A lightweight, responsive web app that lets customers schedule repairs, get a unique ticket ID, and check repair status — all powered by Google Sheets.

---

## 🏷️ Badges

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Last Commit](https://img.shields.io/github/last-commit/affan675/mehta_repairing_shop)
![Open Issues](https://img.shields.io/github/issues/affan675/mehta_repairing_shop)
![Forks](https://img.shields.io/github/forks/affan675/mehta_repairing_shop)
![Stars](https://img.shields.io/github/stars/affan675/mehta_repairing_shop)
![Platform](https://img.shields.io/badge/platform-web%20%7C%20mobile-lightgrey)

---

## 🧭 Table of Contents

- 📖 [Project Overview](#project-overview)
- ✨ [Features](#features)
- 📸 [Screenshots](#screenshots)
- 🎥 [Demo](#demo)
- 🛠️ [Tech Stack](#tech-stack)
- 🏗️ [Architecture](#architecture)
- ⚙️ [Installation](#installation)
- 🔑 [Environment Variables](#environment-variables)
- 🖱️ [Usage](#usage)
- 🔌 [API Documentation](#api-documentation)
- ⚡ [Performance](#performance)
- 🛡️ [Security](#security)
- 🧪 [Testing](#testing)
- 🚀 [Deployment](#deployment)
- 🗺️ [Roadmap](#roadmap)
- 🤝 [Contributing](#contributing)
- 🎨 [Code Style](#code-style)
- 📚 [Documentation](#documentation)
- 📜 [Changelog](#changelog)
- ❓ [FAQ](#faq)
- 🛠️ [Troubleshooting](#troubleshooting)
- 📄 [License](#license)
- 👨‍💻 [Author](#author)
- ☕ [Support](#support)
- 📊 [Project Statistics](#project-statistics)

---

## 📖 Project Overview

Mehta's Mobile Repair is a **customer-facing booking portal** for a local mobile repair shop. It replaces paper‑based appointments with a simple online form that stores repair requests directly into a Google Sheet, generates a unique 6‑digit ticket ID, and allows customers to track the status of their repair.

**Why it exists** – Small repair shops lack affordable, easy‑to‑use digital tools. This project provides a zero‑cost (except API usage) solution that requires no database or backend server.

**Problem solved** – Customers can book a repair 24/7, get a ticket, and check status without calling the shop. The shop owner gets all submissions neatly in a spreadsheet.

**Target users** – Local mobile repair store owners and their customers who prefer digital scheduling.

**✨ Key Value Proposition**
- ☁️ **No backend code** – Powered by Google Sheets + sheet.best.
- 🕒 **Real‑time status** – Dynamic open/closed badge in the footer.
- 🗓️ **Smart Validation** – Automatic Sunday blocking and date restrictions.
- 💬 **Direct Communication** – Integrated WhatsApp floating button.
- 📱 **Mobile First** – Fully responsive design for all screen sizes.

---

## 🚀 Features

### 🛠️ Core Features
 - 📝 **Smart Booking** – Name, phone, device selection, and problem description.
 - 🎫 **Ticket ID Generation** – Unique 6‑digit tracking ID for every repair.
 - 🔍 **Live Tracking** – Real-time status lookups via the status page.
 - 📊 **Google Sheets Sync** – Instant data synchronization using REST APIs.
 - 🚫 **Sunday Guard** – Intelligent UI preventing bookings on closed days.
 - 🟢 **Status Badge** – Dynamic "Open/Closed" indicator based on shop hours.

### 💎 Advanced Features
- **Animated hero gradient** – Smooth colour transition for visual appeal  
- **Interactive pricing cards** – Hover effects with scale and shadow  
- **Floating WhatsApp button** – Persistent chat link on all pages  
- **Min/Max date validation** – Cannot select past dates  
- **Live status colours** – Green for open (pulsing), red for closed

### 🔮 Future Roadmap (v2.0)
- 🖥️ Admin dashboard for status management.
- 📧 Email/SMS notifications via Zapier.
- 🌐 Multi‑language support.
- 📅 Full appointment calendar view.

---

## 📸 Screenshots

| Homepage | Services |
|----------|----------|
| ![Home](screenshots/home_page.PNG) | ![Services](screenshots/services.PNG) |

| Booking Form | Status Check |
|--------------|--------------|
| ![Booking](screenshots/form.PNG) | ![Status](screenshots/status_check.PNG) |

| Footer & Status Badge |
|-----------------------|
| ![Footer](screenshots/footer.PNG) |

---

## 🎥 Demo

**Live Demo** – [GitHub Pages](https://affan675.github.io/mehta_repairing_shop/) (once deployed)  
**Video Demo** – [Watch Tour](videos/mehta_tour.mp4)  

No demo credentials required – the booking form creates real entries in a test sheet (recommended to use a separate sheet for testing).

---

## 🛠️ Tech Stack

| Category       | Technology                                                                 |
|----------------|----------------------------------------------------------------------------|
| Frontend       | HTML5, CSS3, Vanilla JavaScript (ES6)                                      |
| Backend        | Google Sheets (as database) + sheet.best REST API                         |
| APIs           | sheet.best (converts Google Sheet to REST endpoint)                       |
| Authentication | None (public booking) – sheet.best can be write‑protected via API key     |
| DevOps         | Git + GitHub, optional GitHub Pages / Netlify for hosting                 |
| Hosting        | Static hosting (GitHub Pages, Vercel, Netlify, any web server)            |
| Testing        | Manual cross‑browser, Lighthouse for performance                          |
| Tools          | Google Fonts, Font Awesome (via emoji fallback), Chrome DevTools          |

---

## 🏗️ Architecture

### High‑level overview

```text
User → Static HTML/CSS/JS → sheet.best → Google Sheets
            ↑
    (GET/POST requests)
```

All booking data is submitted directly from the browser to the sheet.best API. The status page fetches the entire sheet and filters locally for the matching ticket ID.

### 📁 Folder Structure

```text
mehta_repairing_shop/
├── index.html
├── booking.html
├── services.html
├── status.html
├── thank-you.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── booking-form.js
│   └── status-lookup.js
└── README.md
```

### Component breakdown
- **`main.js`** – Global utilities: date restrictions, Sunday blocking, shop open/closed badge, WhatsApp toggle.
- **`booking-form.js`** – Handles form submission, ticket generation, POST to sheet.best, and redirect to thank‑you page.
- **`status-lookup.js`** – Fetches all rows from sheet.best, finds ticket, and displays status.
- **`style.css`** – Base styling, animations, footer badge glow.
- **`responsive.css`** – Pure CSS hamburger menu and mobile breakpoints.

---

## ⚙️ Installation

### Prerequisites
- A Google account (to create a Google Sheet)
- sheet.best account (free tier)
- Any static web server (or just open files locally)

### 📥 Step 1 – Clone repository
```bash
git clone https://github.com/affan675/mehta_repairing_shop.git
cd mehta_repairing_shop
```

### Step 2 – Set up Google Sheet & sheet.best
Create a new Google Sheet with columns:

```text
ticket, customer_name, phone, device, problem, estimated_cost, preferred_date, preferred_time, status, lastUpdated
```
Go to sheet.best, connect your sheet, and get your API URL (looks like `https://sheet.best/api/sheets/YOUR_SHEET_ID`).

### Step 3 – Configure API URL
Open `js/booking-form.js` and `js/status-lookup.js`, replace:

```javascript
const SHEETBEST_API_URL = 'https://sheet.best/api/sheets/YOUR_SHEET_ID';
```

### Step 4 – Run locally
Use any static server:

```bash
npx serve .
# or
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Environment Variables
| Variable | Description | Required |
| :--- | :--- | :--- |
| SHEETBEST_API_URL | Full REST endpoint of your Google Sheet | ✅ Yes |

The project does not use a `.env` file because it’s front‑only. Replace the value directly in the JS files.

---

## 🖱️ Usage

### 👥 For customers
1. Visit the website → click **Book Repair**.
2. Fill in name, phone, device, problem, preferred date/time (Sundays disabled).
3. Submit → receive a 6‑digit Ticket ID on the thank‑you page.
4. Go to **Check Status**, enter the ID, and see the repair progress (Pending/In Progress/Completed).

### 👨‍🔧 For the shop owner
1. All submissions appear automatically in your Google Sheet.
2. Manually update the `status` column (Pending → In Progress → Completed) and `lastUpdated` field.
3. Use the sheet to manage daily appointments.

#### Example workflow
```text
Customer → Books repair for iPhone screen → gets ticket 482719  
Shop owner → sees row in sheet, starts repair → changes status to "In Progress"  
Customer → checks status → sees "In Progress" → gets notified when "Completed"
```

---

## 🔌 API Documentation

### sheet.best endpoints (used internally)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/sheets/:sheet_id` | Insert a new booking |
| GET | `/api/sheets/:sheet_id` | Retrieve all bookings |

**POST example (from booking-form.js):**

```json
{
  "ticket": "482719",
  "customer_name": "Rajesh Kumar",
  "phone": "9876543210",
  "device": "iPhone",
  "problem": "Screen",
  "estimated_cost": "2000",
  "preferred_date": "2026-06-20",
  "preferred_time": "14:30",
  "status": "Pending",
  "lastUpdated": "2026-06-14"
}
```

**GET response** – Array of objects, each matching the sheet columns.

*Authentication:* sheet.best supports API keys, but this demo uses public access. For production, generate an API key and add `?api_key=xxx` to the URL.

---

## Performance

**Optimization techniques:**
- Minimal DOM manipulations (no frameworks).
- CSS animations use `transform` and `opacity` for GPU acceleration.
- Fonts are preconnected with Google Fonts.
- No external image assets (emoji/icon fallback, WhatsApp SVG from Wikimedia).

**Loading speed:**
- Lighthouse score >90 (typical for static sites).
- Total JS payload < 20 KB.

**Scalability considerations:**
- sheet.best free tier allows 500 requests/month. For higher volume, upgrade or switch to a proper backend.
- Status lookup loads all rows each time – not suitable for >10k rows. Future improvement: indexed lookup via sheet.best query parameters.

---

## Security

- 🔐 **Authentication** – None on the frontend. The booking form is public by design.
- 🔑 **Authorization** – Anyone can read/write to the sheet. To restrict:
    - Set sheet.best to private and use an API key only on your backend (requires server‑side proxy).
- 🛡️ **Data protection** – Personal data (phone, name) is stored in Google Sheets. Google’s security applies. Advise shop owner to keep sheet private.

**🛠️ Best practices applied:**
- ✅ Input validation (date, required fields, ticket ID format).
- 🚫 No `innerHTML` injection from user data (except display of status).
- 📦 `sandbox` iframes used for map.

---

## Testing

Currently manual testing only. To run:
1. 🖥️ **Cross‑browser** – Chrome, Firefox, Safari, Edge.
2. 📱 **Mobile** – iOS Safari, Chrome for Android.
3. ✅ **Functionality** –
    - Submit booking → check sheet for new row.
    - Status lookup with valid/invalid ticket.
    - Sunday date blocking.
    - Open/closed badge at different times (simulate by changing system clock or mocking `Date`).

**Lighthouse (Chrome DevTools):**
```bash
# Run in browser audit tab – target >90 for Performance, Accessibility, SEO.
```
*Future: Add Jest for unit tests and Cypress for E2E.*

---

## Deployment

### 💻 Development (local)
Use any static server as described in Installation.

### 🌍 Staging / Production
**Option 1 – 🐙 GitHub Pages**
1. Push repository to GitHub.
2. Go to **Settings** → **Pages** → **Branch: main** → **Save**.
3. Your site will be live at `https://affan675.github.io/mehta_repairing_shop/`.

**Option 2 – ◈ Netlify**
- Drag and drop the project folder to Netlify Drop.
- Or connect GitHub repo for automatic deploys.

---

## Roadmap

**Current version (v1.0.0)**
- ✅ Fully functional booking & status tracking
- ✅ Google Sheets integration
- ✅ Sunday and date validation

**Upcoming (v1.1)**
- 🛠️ Admin panel with simple login to update status
- 📧 Email notification when status changes (using Sheet.best webhooks + Zapier)
- 📄 Export appointment list as PDF

**Long‑term vision (v2.0)**
- 🏢 Multi‑branch support
- 📱 SMS reminders (Twilio integration)
- 🗓️ Real‑time calendar view for the shop owner
- 📡 Offline mode with IndexedDB (progressive web app)

---

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes using conventional commits: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request describing your changes.

- **Branch naming:** `feature/...`, `fix/...`, `docs/...`, `chore/...`
- **Commit conventions:** Conventional Commits

---

## Code Style
- **HTML** – Semantic elements, indentation 2 spaces.
- **CSS** – BEM-like naming (e.g., `.service-card`, `.footer-grid`). Variables defined in `:root`.
- **JavaScript** – ES6, camelCase variables, async/await for fetch, comments above complex logic.
- **General** – Avoid inline styles, keep files under 300 lines, use const/let.

---

## FAQ
**Q: Where is the data stored?**  
A: All bookings go to a Google Sheet you control. The sheet.best API acts as a bridge.

**Q: Can I use this without sheet.best?**  
A: Yes – replace the API calls with your own backend (Node.js, PHP, etc.). The frontend is backend‑agnostic.

**Q: Why does the status badge sometimes show "Closed" during working hours?**  
A: The badge uses your computer’s system time. Make sure your timezone matches the shop (IST). To adjust, modify `updateShopStatus()` in `main.js`.

---

## License
Distributed under the MIT License. See `LICENSE` file for more information.

## Author
**Affan Adil**  
GitHub | LinkedIn | Portfolio  
Email: affanadil119@gmail.com

---

## Project Statistics
!Stars
!Forks

*Made with ❤️ for local repair shops.*