# Zero Waste Mart 🌱

A comprehensive e-commerce platform designed to reduce waste and promote sustainable consumption by enabling users to buy, sell, and donate unused items.

## Overview

Zero Waste Mart is a modern, responsive web application that connects buyers and sellers in a sustainable marketplace. The platform features an intelligent AI assistant, multi-role user management, real-time analytics, and comprehensive seller tools to create a seamless circular economy experience.

## 🚀 Features

### For Buyers
- **Smart Marketplace**: Browse products with advanced filtering and search
- **AI Shopping Assistant**: Get personalized recommendations and support
- **Shopping Cart & Orders**: Full e-commerce functionality with order tracking
- **Real-time Notifications**: Stay updated on order status and promotions
- **Mobile-Optimized**: Seamless experience across all devices

### For Sellers
- **Seller Dashboard**: Comprehensive analytics and performance metrics
- **Product Management**: Easy product listing with image upload
- **Order Management**: Track and manage sales efficiently
- **Revenue Analytics**: Detailed insights into sales performance
- **Inventory Tracking**: Monitor stock levels and product performance

### For Administrators
- **Admin Panel**: Complete platform oversight and management
- **User Management**: Control user roles and permissions
- **Platform Analytics**: Monitor overall platform health and metrics
- **Content Moderation**: Ensure quality and compliance

### Smart Features
- **ZeroBot AI Assistant**: Advanced AI chatbot with voice support
- **Expiry Alerts**: Smart notifications for time-sensitive products
- **Price Optimization**: AI-powered pricing suggestions
- **Mobile Responsive**: Optimized for all screen sizes
- **Dark/Light Theme**: User preference-based theming
- **Real-time Updates**: Live notifications and data synchronization

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library for animations
- **React Router DOM** - Declarative routing for React applications

### UI Components & Styling
- **shadcn/ui** - High-quality, accessible UI components
- **Radix UI** - Low-level UI primitives for building design systems
- **Lucide React** - Beautiful & consistent icon pack
- **Class Variance Authority** - Component variant management
- **Tailwind Merge** - Utility for merging Tailwind classes

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL database
- **Supabase Auth** - User authentication and authorization
- **Real-time Subscriptions** - Live data updates

### State Management & Data Fetching
- **TanStack React Query** - Powerful data synchronization for React
- **React Context API** - Global state management
- **Local Storage API** - Client-side data persistence

### Development & Build Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **TypeScript Compiler** - Type checking and compilation

### Additional Libraries
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema declaration and validation
- **Date-fns** - Modern JavaScript date utility library
- **Recharts** - Composable charting library for React
- **jsPDF** - PDF generation for invoices and reports
- **Lodash** - Utility library for JavaScript
- **Sonner** - Toast notifications
- **UUID** - Unique identifier generation
- **Input OTP** - One-time password input component

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.0.0 or higher)
- **npm** (version 8.0.0 or higher) or **yarn**
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/zero-waste-mart.git
cd zero-waste-mart
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory and add your environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:8080`

### 5. Build for Production

```bash
npm run build
# or
yarn build
```

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

Or connect your GitHub repository to Vercel dashboard for automatic deployments.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify, or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Environment Variables for Production

Make sure to set these environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 🏗 Project Structure

```
zero-waste-mart/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── layouts/      # Layout components
│   │   └── ...
│   ├── pages/            # Application pages/routes
│   │   ├── auth/         # Authentication pages
│   │   ├── marketplace/  # Marketplace components
│   │   ├── seller/       # Seller dashboard
│   │   └── ...
│   ├── contexts/         # React contexts for state
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services and utilities
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   └── styles/           # CSS and styling files
├── supabase/             # Supabase migrations and config
└── ...config files
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Code Style

- Use TypeScript for type safety
- Follow React best practices with functional components
- Use Tailwind CSS for styling with semantic design tokens
- Implement responsive design patterns
- Write clean, self-documenting code

### Adding New Features

1. Create feature branch: `git checkout -b feature/your-feature`
2. Implement your changes following the established patterns
3. Test thoroughly across different screen sizes
4. Submit a pull request with detailed description

## 🔒 Security

- All user authentication handled by Supabase Auth
- Row Level Security (RLS) policies implemented
- Input validation with Zod schemas
- XSS protection through React's built-in escaping
- Environment variables for sensitive data

## 📱 Mobile Optimization

The application is fully optimized for mobile devices with:
- Touch-friendly interfaces
- Responsive design patterns
- Mobile-specific animations
- Optimized performance for slower networks
- Progressive Web App capabilities

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation
- Review existing issues for solutions

## 🚀 Future Roadmap

- [ ] Mobile app development
- [ ] Advanced AI recommendations
- [ ] Social features and community building
- [ ] International shipping support
- [ ] Advanced analytics dashboard
- [ ] API for third-party integrations

---

Built with ❤️ for a sustainable future