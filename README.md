# Keytime - Business Solutions Platform

A modern React-based web application for Keytime, providing comprehensive business solutions including cloud services, CRM, call center outsourcing, live chat, video conferencing, and more.

## 🚀 Features

### Public Website
- **Multi-language Support** (Arabic/English) with i18next
- **Service Pages**: Cloud Call Center, CRM, Call Center Outsourcing, Live Chat & Chatbots, Video Conferencing, VoIP Solutions, Cybersecurity, Digital Marketing
- **Company Information**: Who We Are, Our Team, Partners, FAQ, Privacy Policy
- **Content Management**: Dynamic Blogs and News sections
- **Career Portal**: Job listings and application system
- **Contact & Communication**: Contact forms, WhatsApp integration, Live chat widget
- **SEO Optimized**: Meta tags, sitemap generation, Google Analytics integration
- **Responsive Design**: Bootstrap-powered responsive UI

### Admin Dashboard
- **Role-based Access Control** (Super Admin, Admin)
- **Content Management**: 
  - Manage blogs, news articles, and team members
  - Job postings and application management
  - Partner management
- **User Management**: Admin user creation and management (Super Admin only)
- **Authentication**: Secure login with forgot password functionality

### Technical Features
- **Modern React** with React Router v6 for navigation
- **Real-time Chat** integration
- **Advanced Animations** with Framer Motion and GSAP
- **Form Handling** with React Hook Form and validation
- **API Integration** with Axios and React Query
- **Rich Text Editing** with React Quill
- **Image Optimization** and lazy loading
- **Progressive Web App** ready

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **Vite** - Fast build tool and development server
- **React Router v6** - Client-side routing
- **Bootstrap 5** - UI framework with custom styling
- **SASS** - Enhanced CSS with variables and mixins

### State Management & Data
- **React Query** - Server state management and caching
- **Context API** - Global state management
- **Axios** - HTTP client for API requests

### UI/UX Libraries
- **Framer Motion** - Advanced animations and transitions
- **GSAP** - High-performance animations
- **React Spring** - Spring-physics based animations
- **Swiper** - Modern touch slider
- **FontAwesome** - Icon library
- **React Helmet** - Document head management

### Internationalization
- **i18next** - Internationalization framework
- **react-i18next** - React integration for i18next

### Development Tools
- **ESLint** - Code linting and formatting
- **Vite** - Development server with HMR

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd keytime-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=https://your-api-url.com/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3006`

## 🚀 Available Scripts

- `npm run dev` - Start development server on port 3006
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run generate-sitemap` - Generate sitemap for SEO

## 🌍 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API base URL | Yes |

## 🗂️ Project Structure

```
src/
├── Api/                    # API configuration and services
├── assets/                 # Static assets (images, fonts, videos)
├── components/             # Reusable UI components
│   ├── Navbar/            # Navigation component
│   ├── Footer/            # Footer component
│   ├── Dashboard/         # Dashboard-specific components
│   └── ...                # Other UI components
├── context/               # React Context providers
├── pages/                 # Route components
│   ├── Website/           # Public website pages
│   ├── Dashboard/         # Admin dashboard pages
│   └── Auth/              # Authentication pages
├── react-i18/             # Internationalization setup
├── helpers/               # Utility functions
├── App.jsx                # Root component
├── Router.jsx             # Route configuration
└── main.jsx              # Application entry point
```

## 🌐 Internationalization

The application supports Arabic and English languages:
- Default language: Arabic
- Fallback language: Arabic
- Language detection from localStorage, query string, cookies, or browser
- Translation files located in `public/locales/`

## 🔐 Authentication & Authorization

The application includes role-based access control:
- **Public routes**: Accessible to all users
- **Protected routes**: Require authentication
- **Admin routes**: Require admin privileges
- **Super Admin routes**: Require super admin privileges

## 📱 Responsive Design

- Mobile-first approach with Bootstrap 5
- Responsive breakpoints for all device sizes
- Touch-friendly interface for mobile devices
- Optimized performance for mobile networks

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service
   - Netlify: Configure `_redirects` file (included in `public/`)
   - Vercel: Zero-config deployment
   - Traditional hosting: Upload `dist` folder contents

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 📞 Support

For support and inquiries, please contact the development team or visit the official website.

---

Built with ❤️ using React and Vite
