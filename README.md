# Modern Pharmacy - MERN Stack E-commerce Website

A comprehensive, modern pharmacy e-commerce website built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring advanced animations, responsive design, and industry-standard practices.

## 🚀 Features

### Frontend Features
- **Modern UI/UX Design** - Clean, professional interface with smooth animations
- **Responsive Design** - Mobile-first approach with perfect mobile optimization
- **Advanced Animations** - Framer Motion animations and AOS effects throughout
- **Product Catalog** - Advanced search, filtering, and pagination
- **Shopping Cart** - Real-time cart management with local storage
- **User Authentication** - Secure login/register with JWT tokens
- **Product Reviews** - Customer review system with ratings
- **Admin Panel** - Complete admin dashboard for management
- **Order Management** - Full order lifecycle management
- **Prescription Upload** - Support for prescription-required medicines

### Backend Features
- **RESTful API** - Well-structured API endpoints
- **JWT Authentication** - Secure user authentication
- **MongoDB Integration** - Scalable database with Mongoose ODM
- **File Upload** - Cloudinary integration for image management
- **Email Services** - Nodemailer for notifications
- **Payment Integration** - Stripe payment gateway ready
- **Security** - Helmet, rate limiting, and input validation
- **Error Handling** - Comprehensive error management

### Industry Standards
- **Security** - HTTPS, secure headers, input sanitization
- **Performance** - Optimized images, lazy loading, caching
- **SEO** - Meta tags, structured data, sitemap ready
- **Accessibility** - WCAG compliant design
- **Testing** - Unit and integration test ready
- **Documentation** - Comprehensive API documentation

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Multer** - File uploads
- **Cloudinary** - Image management
- **Nodemailer** - Email services
- **Stripe** - Payment processing
- **Helmet** - Security
- **Express Rate Limit** - Rate limiting

### Frontend
- **React 18** - UI library
- **React Router DOM** - Routing
- **Redux Toolkit** - State management
- **Framer Motion** - Animations
- **React Hook Form** - Form management
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **AOS** - Scroll animations
- **React Query** - Server state management

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd pharmacy-website
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 4. Environment Variables
Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmacy
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

### 5. Database Setup
Make sure MongoDB is running on your system or use MongoDB Atlas.

### 6. Run the Application

#### Development Mode
```bash
# Start both backend and frontend
npm run dev

# Or start separately:
# Backend only
npm run server

# Frontend only
npm run client
```

#### Production Mode
```bash
# Build frontend
npm run build

# Start production server
npm start
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add product review

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `GET /api/orders/admin/all` - Get all orders (Admin)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/orders` - Get user orders
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/admin/all` - Get all users (Admin)

## 🎨 Design Features

### Animations
- **Framer Motion** - Smooth page transitions and micro-interactions
- **AOS (Animate On Scroll)** - Scroll-triggered animations
- **CSS Transitions** - Hover effects and state changes
- **Loading States** - Skeleton loaders and spinners

### Responsive Design
- **Mobile First** - Optimized for mobile devices
- **Breakpoints** - sm, md, lg, xl responsive breakpoints
- **Flexible Grid** - CSS Grid and Flexbox layouts
- **Touch Friendly** - Optimized for touch interactions

### UI Components
- **Modern Cards** - Product cards with hover effects
- **Interactive Forms** - Form validation and error handling
- **Navigation** - Sticky header with smooth scrolling
- **Modals** - Overlay modals for various actions
- **Toast Notifications** - User feedback messages

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt password encryption
- **Input Validation** - Express-validator for request validation
- **Rate Limiting** - API rate limiting to prevent abuse
- **CORS** - Cross-origin resource sharing configuration
- **Helmet** - Security headers
- **Environment Variables** - Sensitive data protection

## 📱 Mobile Optimization

- **Responsive Images** - Optimized for different screen sizes
- **Touch Gestures** - Swipe and touch interactions
- **Mobile Navigation** - Collapsible mobile menu
- **Fast Loading** - Optimized bundle sizes
- **PWA Ready** - Progressive Web App capabilities

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `client/build` folder
3. Set environment variables in deployment platform

### Backend Deployment (Heroku/Railway)
1. Set environment variables in deployment platform
2. Deploy the backend code
3. Ensure MongoDB connection is configured

### Database (MongoDB Atlas)
1. Create MongoDB Atlas account
2. Create cluster and database
3. Get connection string
4. Update MONGODB_URI in environment variables

## 🧪 Testing

### Running Tests
```bash
# Backend tests
npm test

# Frontend tests
cd client
npm test
```

### Test Coverage
- Unit tests for components
- Integration tests for API endpoints
- E2E tests for user workflows

## 📊 Performance Optimization

- **Code Splitting** - Lazy loading of components
- **Image Optimization** - WebP format and lazy loading
- **Bundle Analysis** - Webpack bundle analyzer
- **Caching** - Browser and server-side caching
- **CDN** - Content delivery network integration

## 🔧 Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Lint-staged** - Pre-commit linting
- **Concurrently** - Run multiple commands

## 📈 Analytics & Monitoring

- **Google Analytics** - User behavior tracking
- **Error Tracking** - Sentry integration ready
- **Performance Monitoring** - Core Web Vitals
- **User Feedback** - Review and rating system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact: support@modernpharmacy.com
- Documentation: [Link to docs]

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Basic e-commerce functionality
- ✅ User authentication
- ✅ Product management
- ✅ Order processing

### Phase 2 (Future)
- 🔄 Advanced analytics
- 🔄 AI-powered recommendations
- 🔄 Mobile app development
- 🔄 Multi-language support
- 🔄 Advanced payment options

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce platforms
- Community contributions and feedback
- Open source libraries and tools used

---

**Modern Pharmacy** - Your trusted healthcare partner for quality medicines and reliable service.
