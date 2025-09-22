# Overview

This is a gamified STEM learning platform designed for middle school students (grades 6-8). The application combines interactive educational games with AI-powered tutoring, progress tracking, and social features like leaderboards. Built with a modern full-stack architecture, it provides an engaging learning experience across mathematics, science, and technology subjects.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for full-stack type safety
- **API Pattern**: RESTful API design with centralized route handling
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Development**: Hot module replacement and middleware logging for development experience

## Data Storage Solutions
- **Database**: PostgreSQL as the primary relational database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema**: Shared schema definitions between client and server using Drizzle-Zod
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Migrations**: Drizzle Kit for database schema migrations and management

## Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **User Roles**: Role-based access control supporting students, teachers, and administrators
- **Security**: Secure session handling with proper cookie configuration

## External Dependencies

### Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **drizzle-kit**: Database migration and schema management tools
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### AI Integration
- **OpenAI API**: GPT-powered AI chatbot for personalized tutoring and educational assistance
- Server-side API integration for secure key management

### UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled React components
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Modern icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variant management

### Development Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **TypeScript**: Full-stack type safety and developer experience
- **ESBuild**: High-performance bundling for production builds
- **Replit Integration**: Development environment plugins for cloud-based coding

### State Management and Data Fetching
- **TanStack Query**: Server state management with caching, synchronization, and background updates
- **React Hook Form**: Performant form handling with validation
- **Zod**: Schema validation and type inference

### Additional Libraries
- **Date-fns**: Date manipulation and formatting utilities
- **Embla Carousel**: Touch-friendly carousel component for game showcases
- **Wouter**: Minimalist router for single-page application navigation