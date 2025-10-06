# Next.js + Tailwind CSS + TypeScript Starter

🚀 A complete Next.js 15 starter template with all the modern development tools you need to build fast, scalable applications.

## ✨ Features

- ⚡ **Next.js 15** with App Router
- 🏃‍♂️ **Turbo Pack** for lightning-fast development builds
- 🎨 **Tailwind CSS v4** with optimized performance
- 📝 **TypeScript** with strict configuration
- 🔍 **ESLint** with Next.js and TypeScript rules
- 💅 **Prettier** for consistent code formatting
- 🪝 **Custom Hooks** (localStorage, etc.)
- 🧩 **Reusable Components** with TypeScript
- 📁 **Organized Project Structure**
- 🌙 **Dark Mode** support
- ♿ **Accessibility** features

## 🏗️ Project Structure

```
src/
├── app/                   # Next.js App Router
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/           # Reusable UI components
│   └── Button.tsx        # Example button component
├── hooks/               # Custom React hooks
│   └── useLocalStorage.ts
├── lib/                 # Utility functions
│   └── utils.ts         # Common utilities
└── types/               # TypeScript type definitions
    └── index.ts         # Shared types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone this repository or use as template
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📜 Available Scripts

```bash
# Development with Turbo Pack
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check Prettier formatting
npm run format:check

# Type check without emitting
npm run type-check

# Clean build files
npm run clean
```

## ⚙️ Configuration

### Turbo Pack

Turbo Pack is enabled by default in the development script. It provides:

- ⚡ Up to 10x faster than Webpack
- 🔄 Fast refresh and hot reloading
- 📦 Optimized bundling

### ESLint

Configured with:

- Next.js recommended rules
- TypeScript integration
- Prettier compatibility
- Custom rules for code quality

### Prettier

Configured with sensible defaults:

- Single quotes
- Semicolons
- 2-space indentation
- Trailing commas

### Tailwind CSS v4

The latest version with:

- Optimized performance
- Built-in dark mode
- Custom CSS properties
- Modern features

## 🧩 Components

### Button Component

A flexible button component with multiple variants:

```tsx
import { Button } from '@/components/Button';

<Button variant="primary" size="lg" onClick={handleClick}>
  Click me
</Button>;
```

**Variants:** `default` | `primary` | `secondary` | `outline` | `ghost`
**Sizes:** `sm` | `md` | `lg`

## 🪝 Custom Hooks

### useLocalStorage

Persist state in localStorage with type safety:

```tsx
import { useLocalStorage } from '@/hooks/useLocalStorage';

function MyComponent() {
  const [value, setValue] = useLocalStorage('key', 'defaultValue');
  return <button onClick={() => setValue('newValue')}>Current: {value}</button>;
}
```

## 🎯 Best Practices

This starter includes:

1. **Type Safety**: Full TypeScript coverage
2. **Code Quality**: ESLint + Prettier integration
3. **Performance**: Turbo Pack + Next.js optimizations
4. **Accessibility**: Proper ARIA attributes and semantic HTML
5. **SEO**: Meta tags and structured data ready
6. **Development**: Hot reloading and error boundaries

## 🔧 Customization

### Adding New Components

1. Create component in `src/components/`
2. Export from component file
3. Import using `@/components/ComponentName`

### Adding New Utilities

1. Add functions to `src/lib/utils.ts`
2. Import using `@/lib/utils`

### Environment Variables

1. Copy `.env.local.example` to `.env.local`
2. Add your environment variables
3. Access using `process.env.VARIABLE_NAME`

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect to Vercel
3. Deploy automatically on every push

### Other Platforms

```bash
npm run build
npm run start
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Turbo Pack Documentation](https://turbo.build/pack/docs)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.
