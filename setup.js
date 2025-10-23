#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Modern Pharmacy Website...\n');

// Create necessary directories
const directories = [
  'client/public',
  'client/src/components',
  'client/src/pages',
  'client/src/pages/auth',
  'client/src/pages/admin',
  'client/src/contexts',
  'client/src/store',
  'client/src/store/slices',
  'client/src/components/layout',
  'client/src/components/common',
  'client/src/components/auth',
  'models',
  'routes',
  'middleware'
];

console.log('📁 Creating directory structure...');
directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created ${dir}`);
  }
});

// Create .env file if it doesn't exist
if (!fs.existsSync('.env')) {
  const envContent = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmacy
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password`;

  fs.writeFileSync('.env', envContent);
  console.log('✅ Created .env file');
}

// Create .gitignore if it doesn't exist
if (!fs.existsSync('.gitignore')) {
  const gitignoreContent = `# Dependencies
node_modules/
client/node_modules/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
client/build/
dist/

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output

# Dependency directories
jspm_packages/

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# parcel-bundler cache (https://parceljs.org/)
.cache
.parcel-cache

# next.js build output
.next

# nuxt.js build output
.nuxt

# vuepress build output
.vuepress/dist

# Serverless directories
.serverless

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# TernJS port file
.tern-port`;

  fs.writeFileSync('.gitignore', gitignoreContent);
  console.log('✅ Created .gitignore file');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Install dependencies: npm install');
console.log('2. Install client dependencies: cd client && npm install');
console.log('3. Set up your MongoDB database');
console.log('4. Update .env file with your configuration');
console.log('5. Start development server: npm run dev');
console.log('\n🔗 Useful links:');
console.log('- MongoDB Atlas: https://www.mongodb.com/cloud/atlas');
console.log('- Cloudinary: https://cloudinary.com/');
console.log('- Stripe: https://stripe.com/');
console.log('\nHappy coding! 🚀');
