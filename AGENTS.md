# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

ArteGalería — a professional art gallery e-commerce application. Browse original artworks, manage a shopping cart, read about the gallery, and submit contact inquiries. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Forms | Netlify Forms |
| Language | TypeScript 5 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx        # Root layout: CartProvider, Navbar, CartDrawer, Footer
    index.tsx         # Gallery homepage — hero, product grid, CTA
    about.tsx         # About page — story, team, values, stats
    contact.tsx       # Contact page with ContactForm + FAQ
    products/
      $productId.tsx  # Product detail — specs, add to cart, related works
    checkout/
      success.tsx / cancel.tsx  # Post-checkout feedback pages
  components/
    Navbar.tsx        # Fixed top nav with cart badge; mobile hamburger menu
    CartDrawer.tsx    # Slide-in cart panel with quantity controls
    ContactForm.tsx   # Netlify Forms AJAX contact form
  context/
    CartContext.tsx   # Client-side cart state via React Context
  data/
    products.ts       # Static product catalog (8 artworks) with Product interface
  styles.css          # Tailwind + custom scrollbar styles
public/
  contact-form.html   # Static Netlify Forms registration skeleton (build-time)
```

## Design System

- **Background**: `#080810` (near-black)
- **Cards/panels**: `#0f0f1a`
- **Accent**: `amber-400` (`#f59e0b`) for CTAs, prices, highlights, active states
- **Text**: white with `/40`–`/60` opacity for secondary content
- **Borders**: `white/8`–`white/15`, hover state: `amber-400/20`–`amber-400/30`

## Cart State

Cart is managed entirely client-side in `CartContext`. No persistence — refreshing clears the cart. The drawer opens automatically when an item is added via `addToCart()`.

## Contact Form

Uses Netlify Forms. The `public/contact-form.html` skeleton must list every field used in `ContactForm.tsx`. The React component submits via `fetch('/contact-form.html')` with `application/x-www-form-urlencoded` (not to `/`).

## Adding Products

Edit `src/data/products.ts`. The `Product` interface requires: `id`, `name`, `artist`, `image`, `description`, `shortDescription`, `price`, `category`, `year`, `dimensions`, `technique`, `inStock`.

## Conventions

- Components: PascalCase
- Routes: kebab-case files, `$param` for dynamic segments
- `@/` path alias maps to `src/`
- Tailwind utility classes only — no CSS modules

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `about.tsx` - Route for `/about`
- `contact.tsx` - Route for `/contact`
- `products/$productId.tsx` - Dynamic route `/products/:id`
