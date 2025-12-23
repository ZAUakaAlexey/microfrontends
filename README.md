# Microfrontends with Rspack

Demo project for microfrontends using **Rspack** - a fast Webpack alternative written in Rust. This project demonstrates Module Federation for creating independently deployable microfrontends.

## Technologies

| Tool | Description | Advantage |
|------|-------------|-----------|
| **Rspack** | Rust-based bundler | 5-10x faster than Webpack |
| **pnpm** | Package manager | 3x faster than npm, disk space savings |
| **Biome** | Linter + formatter | 35x faster than ESLint+Prettier |
| **React 18** | UI library | Concurrent features |
| **TypeScript** | Type safety | Strict mode |

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Host Shell (:3000)                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │   Header    │  │   Router    │  │ SharedState │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│                         │                                    │
│     ┌───────────────────┴───────────────────┐               │
│     │         Module Federation             │               │
│     │     (Dynamic Remote Loading)          │               │
│     └───────────────────┬───────────────────┘               │
└─────────────────────────│────────────────────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
┌─────────────────────┐     ┌─────────────────────┐
│  Products (:3001)   │     │    Cart (:3002)     │
│ ┌─────────────────┐ │     │ ┌─────────────────┐ │
│ │   ProductList   │ │     │ │      Cart       │ │
│ │   ProductCard   │ │     │ │   CartWidget    │ │
│ └─────────────────┘ │     │ └─────────────────┘ │
│  Product Catalog    │     │  Shopping Cart      │
└─────────────────────┘     └─────────────────────┘
```

## Quick Start

### Requirements

- Node.js >= 18.0.0
- pnpm >= 9.0.0

### Installation

```bash
# Install pnpm (if not installed)
corepack enable
corepack prepare pnpm@9.0.0 --activate

# Clone and install
git clone <repository-url>
cd microfrontends-rspack
pnpm install
```

### Running

```bash
# All microfrontends in parallel
pnpm dev

# Individually
pnpm dev:host      # http://localhost:3000
pnpm dev:products  # http://localhost:3001
pnpm dev:cart      # http://localhost:3002
```

### Production Build

```bash
pnpm build           # Sequential build
pnpm build:parallel  # Parallel build
```

## Project Structure

```
microfrontends-rspack/
├── host/                    # Shell application (port 3000)
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # AppContext (shared state)
│   │   └── types/           # TypeScript types
│   ├── rspack.config.js
│   └── package.json
│
├── products/                # Products Remote (port 3001)
│   ├── src/
│   │   ├── components/      # ProductList, ProductCard
│   │   └── types/           # TypeScript types
│   ├── rspack.config.js
│   └── package.json
│
├── cart/                    # Cart Remote (port 3002)
│   ├── src/
│   │   ├── components/      # Cart, CartWidget
│   │   └── types/           # TypeScript types
│   ├── rspack.config.js
│   └── package.json
│
├── biome.json               # Biome configuration
├── pnpm-workspace.yaml      # pnpm workspaces
└── package.json
```

## Commands

### Development

```bash
pnpm dev              # Start all services
pnpm dev:host         # Only host
pnpm dev:products     # Only products
pnpm dev:cart         # Only cart
```

### Build

```bash
pnpm build            # Production build
pnpm build:parallel   # Parallel build
```

### Code Quality (Biome)

```bash
pnpm lint             # Linting
pnpm lint:fix         # Linting with auto-fix
pnpm format           # Formatting
pnpm check            # Lint + Format check
pnpm check:fix        # Lint + Format with fix
```

### pnpm workspace

```bash
pnpm --filter host add lodash        # Add dependency
pnpm --filter products exec tsc      # Execute command
pnpm -r run build                    # Build all packages
```

## Module Federation

### Products exports

```typescript
import ProductList from 'products/ProductList';
import ProductCard from 'products/ProductCard';
```

### Cart exports

```typescript
import Cart from 'cart/Cart';
import CartWidget from 'cart/CartWidget';
```

## Communication Pattern

```
Host (AppContext)
      │
      ├── Products: receives onAddToCart callback
      │                 └── calls callback with Product data
      │
      └── Cart: receives full appContext
                    └── reads cart state
                    └── calls removeFromCart, updateQuantity, clearCart
```

## Performance Comparison

### Rspack vs Webpack

| Metric | Rspack | Webpack | Improvement |
|--------|--------|---------|-------------|
| Cold Build | ~3-6 sec | ~30-60 sec | **5-10x** |
| HMR | <100 ms | 500-2000 ms | **5-20x** |
| Memory | ~200 MB | ~500 MB | **2.5x** |

### pnpm vs npm

| Metric | pnpm | npm | Improvement |
|--------|------|-----|-------------|
| Install (cold) | ~10 sec | ~30 sec | **3x** |
| Install (cached) | ~2 sec | ~15 sec | **7x** |
| Disk usage | ~500 MB | ~1.5 GB | **3x** |

## License

MIT
