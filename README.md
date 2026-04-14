# Dhanunjaytrends - Luxury Saree E-commerce Store

A premium, high-performance e-commerce website for a luxury saree brand, built with **React**, **Tailwind CSS**, and **Framer Motion**.

![Dhanunjaytrends Logo](./src/assets/logo.png)

## ✨ Features

- 💎 **Premium UI/UX**: Cinematic hero section, smooth animations, and luxury aesthetics.
- 📦 **Dynamic Product Management**: Update or delete products in real-time using **Google Sheets**.
- 🛒 **Shopping Bag**: Fully functional cart with state persistence and quantity management.
- 🖼️ **Multi-Image Support**: Hover over products to see different looks/angles.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- 💳 **Payment Ready**: Simulated Razorpay integration logic included.
- 🔍 **SEO Optimized**: Metatags, semantic HTML, and fast loading.

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Dhanunjaytrends
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run locally**:
   ```bash
   npm run dev
   ```

## 📊 Google Sheets Integration (CMS)

To update your products without touching the code, follow these steps:

1. **Create a Google Sheet** with the following columns in the first row:
   | ID | Name | Price | Category | Image 1 | Image 2 | Image 3 | Description | Stock | New (TRUE/FALSE) |
2. **Publish the Sheet**:
   - Go to `File` > `Share` > `Publish to Web`.
   - Select `Entire Document` and `Web Page`.
3. **Get the Sheet ID**:
   - Copy the long string of characters from your browser's address bar (between `/d/` and `/edit`).
4. **Update the code**:
   - Open `src/utils/googleSheets.js` and replace `SHEET_ID` with your ID.

## 🛠️ Technology Stack

- **React.js** (Frontend)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **Axios** (Data Fetching)

## 🎨 Branding
The logo and color palette (Deep Emerald Green & Metallic Gold) were custom-designed to reflect high-end traditional luxury.

---
Designed with ❤️ by Antigravity for Dhanunjaytrends.
