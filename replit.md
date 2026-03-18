# CopyCraft AI - Product Description Generator

## Overview

CopyCraft AI is a full-stack web application that generates AI-powered product descriptions for e-commerce platforms. Users input product details (name, features, tone, platform) and receive tailored marketing copy optimized for platforms like Amazon, Shopify, Instagram, eBay, and others. The app supports multiple languages (English, Japanese) and maintains a history of generated descriptions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Animations**: Framer Motion for smooth transitions
- **Forms**: React Hook Form with Zod validation

The frontend follows a pages-based structure with shared components. Path aliases are configured (`@/` for client source, `@shared/` for shared code).

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: REST endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **AI Integration**: OpenAI API (via Replit AI Integrations) for generating product descriptions and images
- **Development**: Vite middleware for HMR in development, static file serving in production

The server includes pre-built integration modules in `server/replit_integrations/` for:
- Chat functionality with conversation persistence
- Image generation
- Batch processing utilities with rate limiting

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit for schema management (`npm run db:push`)
- **Tables**: 
  - `generated_descriptions` - stores product descriptions with metadata
  - `conversations` and `messages` - chat history for AI conversations

### Build System
- **Client Build**: Vite bundles React app to `dist/public`
- **Server Build**: esbuild bundles server to `dist/index.cjs` with selective dependency bundling for faster cold starts
- **Shared Code**: TypeScript path aliases enable code sharing between client and server

## External Dependencies

### AI Services
- **OpenAI API**: Used for text generation (product descriptions) and image generation
- Environment variables: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`

### Database
- **PostgreSQL**: Primary data store
- Environment variable: `DATABASE_URL`

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `openai`: OpenAI API client
- `zod`: Schema validation shared between client and server
- `@tanstack/react-query`: Client-side data fetching and caching
- `framer-motion`: Animation library
- `date-fns`: Date formatting utilities