# 🏢 Sales Dashboard

![Next.js](https://img.shields.io/badge/Next.js-13-blue?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-latest-green?logo=node.js)
![License](https://img.shields.io/badge/License-MIT-yellow)

A modern, **responsive Sales Dashboard** built with **Next.js** and **TypeScript**. Visualize country-level revenues, products, and transactions in a clean, intuitive interface.

---

## 🚀 Features

- 🌍 **Country-level revenue visualization** for global insights
- 📦 **Product lists & total sales** for quick overviews
- 💳 **Transaction summaries** to track financials
- 🗂 **Paginated and searchable tables** for easy data navigation
- 📱 **Fully responsive design** optimized for all devices

---

## 🛠 Tech Stack

- **Next.js** – React framework for production-grade applications
- **TypeScript** – Strongly typed JavaScript for robust code
- **Axios** – HTTP client for seamless API requests
- **Chakra UI** – Accessible and responsive UI components
- **Redux / RTK Query** – Optional state management for complex data flows

---

## 📂 Project Structure

```
├── pages/              # Next.js pages and API routes
├── components/         # Reusable UI components
├── services/           # API calls and async logic
├── public/             # Static assets (images, fonts, etc.)
├── styles/             # Global and component-level styles
├── .env.local          # Environment variables
└── package.json        # Project dependencies and scripts
```

---

## 💻 Getting Started

Follow these steps to set up and run the project locally:

### 1️⃣ Clone the Repository

```bash
git clone <your-github-repo-url>
cd <your-repo-folder>
```

### 2️⃣ Add Environment Variables

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:4000/my_app/dashboard
```

### 3️⃣ Install Node.js

Ensure you have the latest version of [Node.js](https://nodejs.org/) installed.

### 4️⃣ Install Dependencies

```bash
npm install
```

### 5️⃣ Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

---

## ⚡ Tips & Tricks

- Ensure your backend API is running at the URL specified in `NEXT_PUBLIC_BASE_URL`.
- Use the latest Node.js version to avoid compatibility issues with dependencies.
- Customize UI components in the `components/` folder to align with your branding.

---

## 📈 Future Enhancements

- 🔒 User authentication and role-based access control
- 📊 Dynamic charts using Chart.js or Recharts
- 📥 Export reports to CSV or PDF formats
- 🌙 Dark mode toggle for enhanced user experience

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).