# 🎯 Perplexity API Admin Dashboard

Modern React-based administration panel for managing Perplexity API services, users, subscriptions, and content creation.

## 🚀 Features

### 🔐 Authentication & Security
- JWT-based authentication with auto-refresh
- Protected routes and role-based access
- Secure session management
- Login/logout functionality

### 📊 Dashboard & Analytics
- Real-time statistics overview
- User activity monitoring
- API usage analytics
- Revenue tracking
- Model performance metrics

### 👥 User Management
- User creation and management
- Profile management
- Subscription status tracking
- Usage monitoring

### 🔧 API Management
- API endpoint testing
- Model performance monitoring
- Request/response tracking
- Error analysis
- Usage statistics

### 💳 Subscription Management
- Plan management (Free, Pro, Enterprise)
- Payment transaction tracking
- Subscription lifecycle management
- Revenue analytics

### 📝 Content Creation
- Project management
- Template system
- Progress tracking
- Document generation (DOCX, XLSX, PDF)
- AI-powered content creation

### ⚙️ System Settings
- Configuration management
- System monitoring
- Performance metrics
- Error tracking

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context + React Query
- **UI Components**: Headless UI + Heroicons
- **HTTP Client**: Axios
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts

## 🚦 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Django API server running on http://localhost:8001

### Installation

1. **Clone and navigate to the admin directory:**
   ```bash
   cd perplexity-admin
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:5173
   ```

### Configuration

The admin panel connects to the Django API server at `http://localhost:8001/api/v1`.

To change the API endpoint, edit `src/services/api.ts`:

```typescript
private baseURL: string = 'http://your-api-server.com/api/v1';
```

## 🔐 Authentication

### Default Login
The admin panel uses Django's authentication system. You can:

1. **Use existing Django admin credentials**
2. **Create new users via Django admin** at `http://localhost:8001/admin/`

### Access Requirements
- Users must have `is_staff=True` to access the admin panel
- Superusers have full access to all features
- Regular staff users have limited access based on permissions

## 📁 Project Structure

```
perplexity-admin/
├── src/
│   ├── components/          # Reusable UI components
│   ├── contexts/           # React contexts (Auth)
│   ├── layouts/            # Layout components
│   ├── pages/              # Page components
│   ├── services/           # API services
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # App entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── tailwind.config.js      # Tailwind configuration
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🎨 Styling

The admin panel uses Tailwind CSS with a custom design system:

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Gray (#6b7280)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Error**: Red (#ef4444)

### Custom Components
- `.btn` - Button styles with variants
- `.card` - Card component styles
- `.input` - Form input styles
- `.sidebar-item` - Navigation item styles

## 📊 Available Pages

### Core Pages
- **Dashboard** (`/`) - Overview with statistics and quick actions
- **Users** (`/users`) - User management
- **API Management** (`/api`) - API testing and monitoring
- **Projects** (`/projects`) - Content creation projects
- **Subscriptions** (`/subscriptions`) - Subscription management
- **Analytics** (`/analytics`) - Detailed analytics
- **Documents** (`/documents`) - Document generation
- **Settings** (`/settings`) - System configuration

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8001/api/v1
VITE_APP_TITLE=Perplexity Admin
```

## 🔗 API Integration

The admin panel integrates with the following Django API endpoints:

### Authentication
- `POST /auth/token/` - Login
- `POST /auth/token/refresh/` - Refresh token
- `GET /auth/user/` - Get current user
- `POST /auth/logout/` - Logout

### Users
- `GET /users/` - List users
- `POST /users/` - Create user
- `GET /users/{id}/` - Get user
- `PATCH /users/{id}/` - Update user
- `DELETE /users/{id}/` - Delete user

### Analytics
- `GET /analytics/dashboard/stats/` - Dashboard statistics
- `GET /analytics/usage/daily_usage/` - Daily usage analytics
- `GET /analytics/models/model_performance/` - Model performance

### Projects
- `GET /creation/projects/` - List projects
- `POST /creation/projects/` - Create project
- `GET /creation/projects/{id}/` - Get project
- `POST /creation/projects/{id}/generate/` - Generate content

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

## 📦 Build & Deployment

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Deployment
The build output in `dist/` can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🔒 Security Considerations

- JWT tokens are stored in localStorage
- API requests include authentication headers
- Routes are protected at the component level
- Input validation on all forms
- XSS protection through React's built-in escaping

## 🚨 Error Handling

The app includes comprehensive error handling:
- API request error interceptors
- User-friendly error messages
- Fallback UI components
- Network error detection

## 📱 Responsive Design

The admin panel is fully responsive:
- Desktop: Full sidebar navigation
- Tablet: Collapsible sidebar
- Mobile: Slide-out navigation

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the [API Documentation](http://localhost:8001/api/docs/)
- Review the [GitHub Issues](https://github.com/kukyasin/perplexity-drf-api/issues)
- Contact the development team

---

**Built with ❤️ for the Perplexity API ecosystem**