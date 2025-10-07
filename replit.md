# AI Image Generation Studio

## Overview

AI Image Generation Studio is a full-stack web application that enables users to generate images using AI providers (Google Gemini and OpenAI). The application features a modern, dark-themed interface optimized for creative work, with support for multiple image sizes (banners and squares), custom API keys, and background removal capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**UI Component System**
- Shadcn/ui component library (New York variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Dark mode by default with light mode support via class-based theme switching
- Custom design system inspired by Linear's aesthetics with canvas-first layout
- Inter font family for UI text, JetBrains Mono for monospace/technical content

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Local React state for UI interactions
- Custom hooks for reusable logic (e.g., `use-mobile`, `use-toast`)

**Key Features & Components**
- Provider selection cards (Gemini, OpenAI, Custom API key)
- Image size selector (1500x500 banner, 512x512 square)
- Dynamic image preview with aspect ratio adjustment
- Drag-and-drop image upload support
- Generation status with progress indicator
- Image history with thumbnail strip
- API key modal for custom provider authentication

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- ESM module system
- Middleware for JSON parsing, request logging, and error handling
- Development and production mode support with conditional Vite integration

**API Routes**
- `POST /api/generate-image` - Image generation endpoint supporting:
  - Provider selection (Gemini/OpenAI)
  - Custom or server-stored API keys
  - Multiple image sizes with aspect ratio mapping
  - Base64 image response format
  
- `POST /api/remove-background` - Background removal endpoint using Sharp library

**Image Processing**
- Sharp library for server-side image manipulation
- Base64 encoding for image transmission
- Support for image editing and transformation

**Data Storage**
- In-memory storage implementation (`MemStorage`) for user data
- Drizzle ORM configured for PostgreSQL (schema defined, migrations ready)
- User schema with username/password fields
- Extensible storage interface (`IStorage`) for future database integration

### Design System

**Color Palette**
- Dark mode optimized with neutral base colors (220 15% 8-16%)
- Brand accent: Vibrant coral-pink (255 85% 60%) for AI/creative energy
- Provider-specific colors: Google blue, OpenAI teal, custom purple
- Semantic colors for success, warning, and error states

**Visual Design Principles**
- Canvas-first layout prioritizing generated images
- Studio-quality presentation with elevated surfaces
- Consistent border radius (9px/6px/3px scale)
- Hover and active state elevations for interactive elements
- Custom CSS variables for theme customization

## External Dependencies

### AI Image Generation APIs

**Google Gemini API**
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:generateImage`
- Authentication: API key via query parameter
- Capabilities: Image generation with aspect ratio control (3:1, 1:1)
- Server key: `GEMINI_API_KEY` environment variable

**OpenAI API**
- Endpoint: `https://api.openai.com/v1/images/generations`
- Authentication: Bearer token authorization header
- Capabilities: Image generation with custom models
- Server key: `OPENAI_API_KEY` environment variable

### Database & ORM

**Neon Serverless PostgreSQL**
- Database provider: `@neondatabase/serverless`
- Connection: `DATABASE_URL` environment variable
- ORM: Drizzle with PostgreSQL dialect
- Schema location: `shared/schema.ts`
- Migrations directory: `./migrations`

### UI & Styling Libraries

- **Radix UI**: Headless component primitives for accessible UI
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **Lucide React**: Icon library

### Development Tools

- **TypeScript**: Static type checking across frontend and backend
- **Vite plugins**: Runtime error overlay, source mapping (Cartographer), dev banner
- **Zod**: Schema validation for API requests and database operations
- **Axios**: HTTP client for external API requests
- **Sharp**: High-performance image processing library

### Supporting Libraries

- **react-hook-form** with **@hookform/resolvers**: Form state management and validation
- **date-fns**: Date utility functions
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing for React