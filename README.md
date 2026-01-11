📊 Sales Performance Analytics Dashboard

(Power BI × Next.js × Vercel UI)

🔗 Live App:
👉 https://v0-sales-performance-dashboard-ochre.vercel.app

🧠 Overview

This project is a modern Sales Performance Analytics Dashboard that combines Power BI embedded reports with a custom-built Next.js UI layer.

The goal is to demonstrate:

How enterprise BI dashboards can be enhanced with a product-grade web UI

How KPIs can drive contextual navigation and insight discovery

How Power BI can be positioned as a data engine, not just a standalone report

🚀 Key Features
✅ Executive KPI Strip (Interactive)

Total Revenue, Orders, AOV, Active Cities, Growth Rate

KPI cards are clickable

Clicking a KPI:

Smooth-scrolls to the relevant section

Temporarily highlights the insight section (SaaS-style focus animation)

✅ Power BI Embed with UX Enhancements

Custom loading state while report loads

Graceful failure-safe UI

Forced Summary page as primary landing view

Responsive height handling for desktop & mobile

✅ Insight-Driven Layout

Executive Summary as the single source of truth

Deep-dive sections for:

Geographic Insights

Store & City Operations

Store Type Analysis

Payment Behavior

Clear narrative flow:
Summary → Insight → Deep Dive

✅ Production-Ready UI

Tailwind CSS + design tokens

Clean typography & spacing

Sticky KPI strip (desktop-friendly)

Mobile-first responsiveness

🧩 Tech Stack
Layer	Technology
Frontend	Next.js (App Router)
Styling	Tailwind CSS
Icons	lucide-react
BI Engine	Microsoft Power BI
Hosting	Vercel
Version Control	GitHub
🏗️ Project Structure
app/
 ├─ page.tsx
 ├─ layout.tsx
 └─ globals.css

components/
 ├─ kpi-strip.tsx
 ├─ insights-section.tsx
 ├─ geographic-insights.tsx
 ├─ operational-performance.tsx
 ├─ power-bi-embed.tsx
 └─ ui/

lib/
 └─ utils.ts

public/
 └─ assets
🎯 Why This Project Stands Out

✔ Not just a Power BI report
✔ Demonstrates product thinking, not only analytics
✔ Shows real-world BI + Web App integration
✔ Recruiter-ready & portfolio-friendly
✔ Scalable pattern for enterprise dashboards

📸 Preview

Live preview available here:
👉 https://v0-sales-performance-dashboard-ochre.vercel.app

👨‍💻 Author

Paravej Alam
Data Analyst | BI Developer | Analytics Enthusiast

Power BI

SQL

Python

Analytics Engineering

Dashboard UX Design

📌 Notes

This project uses sample / mock data for demonstration.

Power BI reports are embedded for UI & UX showcase purposes.

Architecture is designed to scale for real production datasets.

⭐ If You Like This Project

Give the repo a ⭐

Fork it for your own BI + Web experiments

Use it as a reference architecture for modern analytics apps
