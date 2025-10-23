# Deployment Guide - Modern Pharmacy Website

This guide will help you deploy the Modern Pharmacy website to production.

## 🚀 Deployment Options

### Option 1: Full Stack Deployment (Recommended)

#### Backend Deployment (Railway/Heroku)
1. **Railway** (Recommended)
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login to Railway
   railway login
   
   # Deploy
   railway up
   ```

2. **Heroku**
   ```bash
   # Install Heroku CLI
   # Create Heroku app
   heroku create your-pharmacy-app
   
   # Set environment variables
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   # ... add all other env vars
   
   # Deploy
   git push heroku main
   ```

#### Frontend Deployment (Vercel/Netlify)
1. **Vercel** (Recommended)
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy
   cd client
   vercel
   ```

2. **Netlify**
   ```bash
   # Build the project
   cd client
   npm run build
   
   # Deploy to Netlify
   # Upload the 'build' folder to Netlify
   ```

### Option 2: VPS Deployment (DigitalOcean/AWS)

#### Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### Application Deployment
```bash
# Clone repository
git clone <your-repo-url>
cd pharmacy-website

# Install dependencies
npm install
cd client && npm install && cd ..

# Build frontend
npm run build

# Start with PM2
pm2 start server.js --name "pharmacy-backend"
pm2 startup
pm2 save
```

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /path/to/pharmacy-website/client/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔧 Environment Variables

### Production Environment Variables
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmacy
JWT_SECRET=your_super_secure_jwt_secret_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable_key
EMAIL_USER=your_production_email@gmail.com
EMAIL_PASS=your_email_app_password
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. Create MongoDB Atlas account
2. Create a new cluster
3. Create database user
4. Whitelist your IP addresses
5. Get connection string
6. Update MONGODB_URI in environment variables

### Local MongoDB
```bash
# Install MongoDB
sudo apt install mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Create database
mongo
use pharmacy
```

## 🔐 Security Configuration

### SSL Certificate (Let's Encrypt)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com
```

### Security Headers
```javascript
// Add to server.js
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
```

## 📊 Monitoring & Analytics

### Application Monitoring
```bash
# Install monitoring tools
npm install --save newrelic
npm install --save @sentry/node @sentry/react
```

### Log Management
```bash
# Install PM2 log management
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
```

## 🚀 CI/CD Pipeline

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: |
        npm install
        cd client && npm install
        
    - name: Build application
      run: |
        cd client && npm run build
        
    - name: Deploy to server
      run: |
        # Add your deployment commands here
```

## 🔄 Backup Strategy

### Database Backup
```bash
# MongoDB backup
mongodump --uri="mongodb+srv://username:password@cluster.mongodb.net/pharmacy" --out=backup/

# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGODB_URI" --out="backup/pharmacy_$DATE"
```

### File Backup
```bash
# Backup uploaded files
tar -czf files_backup_$(date +%Y%m%d).tar.gz uploads/
```

## 📈 Performance Optimization

### Frontend Optimization
```bash
# Build optimization
cd client
npm run build

# Analyze bundle
npm install -g webpack-bundle-analyzer
npx webpack-bundle-analyzer build/static/js/*.js
```

### Backend Optimization
```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Enable caching
const redis = require('redis');
const client = redis.createClient();
```

## 🧪 Testing in Production

### Health Checks
```javascript
// Add to server.js
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Run load test
artillery run load-test.yml
```

## 📱 Mobile App Deployment

### React Native (Future)
```bash
# Install React Native CLI
npm install -g react-native-cli

# Create mobile app
npx react-native init PharmacyApp
```

## 🔧 Troubleshooting

### Common Issues
1. **Port already in use**
   ```bash
   sudo lsof -i :5000
   sudo kill -9 <PID>
   ```

2. **MongoDB connection issues**
   - Check connection string
   - Verify IP whitelist
   - Check database user permissions

3. **Build failures**
   ```bash
   # Clear cache
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

### Logs
```bash
# PM2 logs
pm2 logs pharmacy-backend

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

## 📞 Support

For deployment issues:
- Check the logs first
- Verify environment variables
- Test database connectivity
- Check firewall settings
- Verify SSL certificate

## 🎯 Post-Deployment Checklist

- [ ] Domain configured and SSL enabled
- [ ] Environment variables set
- [ ] Database connected and seeded
- [ ] File uploads working
- [ ] Email notifications working
- [ ] Payment processing tested
- [ ] Monitoring tools configured
- [ ] Backup strategy implemented
- [ ] Security headers configured
- [ ] Performance optimized
- [ ] Mobile responsiveness tested
- [ ] SEO meta tags configured
- [ ] Analytics tracking setup

---

**Happy Deploying! 🚀**
