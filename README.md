# 🌟 The Great Corey Rose Website

> Because every great developer deserves a great website.

A sleek, modern portfolio application built to showcase professional experience, technical skills, and projects — all wrapped in a dark-themed, scroll-animated, employer-impressing package.

**Live:** [thegreatcoreyrose.com](https://thegreatcoreyrose.com)

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | CSS Modules |
| **Testing** | Jest + React Testing Library |
| **CI Quality** | Husky pre-commit hooks |
| **Deployment** | AWS EC2 + Nginx + PM2 |

## ✨ Features

- **Scroll-triggered animations** — sections gracefully fade in as you scroll
- **Active navigation tracking** — the nav highlights where you are on the page
- **Fully responsive** — looks great on phones, tablets, and desktops
- **Zero third-party UI libraries** — every component hand-crafted with CSS Modules
- **Custom React hooks** — `useScrollSpy`, `useIntersectionObserver`, `useMediaQuery`
- **Resume download** — employers can grab the PDF right from the nav bar

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router (layout, page, globals)
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── data/             # Resume data (single source of truth)
├── types/            # TypeScript interfaces
└── __tests__/        # Unit tests
```

## 🏃 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 🧪 Testing

Tests run automatically on every commit via Husky pre-commit hooks. No broken code gets through.

```bash
npm test           # Run all tests
npm run test:watch # Watch mode
npm run test:ci    # CI mode with coverage
```

## 🏗️ Built With Love

This project was built with the assistance of Claude (Anthropic) — from architecture decisions to pixel-perfect styling. It's a testament to what happens when human creativity meets AI capability.

---

*"The Great Corey Rose" — because if you're going to build a portfolio, you might as well have fun with the name.* 🎭
