#!/usr/bin/env node

/**
 * Deploy Dr. Senz Medical Platform to Neon
 * This script helps set up the database and deploy the application
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Dr. Senz Medical Platform - Neon Deployment Script');
console.log('=====================================================\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found!');
  console.log('📝 Please copy env.example to .env and configure your Neon database URL');
  console.log('   cp env.example .env');
  process.exit(1);
}

// Read environment variables
require('dotenv').config();

const databaseUrl = process.env.VITE_DATABASE_URL;
if (!databaseUrl) {
  console.log('❌ VITE_DATABASE_URL not found in .env file');
  console.log('📝 Please add your Neon database URL to .env file');
  process.exit(1);
}

console.log('✅ Environment configuration found');
console.log(`📊 Database URL: ${databaseUrl.replace(/\/\/.*@/, '//***:***@')}`);

// Build the application
console.log('\n🔨 Building application...');
const { execSync } = require('child_process');

try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Application built successfully');
} catch (error) {
  console.log('❌ Build failed:', error.message);
  process.exit(1);
}

// Database setup instructions
console.log('\n📊 Database Setup Instructions:');
console.log('================================');
console.log('1. Go to https://console.neon.tech/');
console.log('2. Create a new project or use existing one');
console.log('3. Copy your connection string');
console.log('4. Update VITE_DATABASE_URL in .env file');
console.log('5. Run the database schema:');
console.log('   psql "your_neon_connection_string" < database/schema.sql');

console.log('\n🌐 Deployment Options:');
console.log('======================');
console.log('1. Vercel (Recommended for React apps):');
console.log('   - Install Vercel CLI: npm i -g vercel');
console.log('   - Run: vercel --prod');
console.log('   - Add environment variables in Vercel dashboard');

console.log('\n2. Netlify:');
console.log('   - Install Netlify CLI: npm i -g netlify-cli');
console.log('   - Run: netlify deploy --prod --dir=dist');

console.log('\n3. Traditional Hosting:');
console.log('   - Upload dist/ folder to your web server');
console.log('   - Configure web server for SPA routing');

console.log('\n🔧 Post-Deployment Checklist:');
console.log('==============================');
console.log('✅ Database schema applied');
console.log('✅ Environment variables configured');
console.log('✅ SSL certificate installed');
console.log('✅ CORS configured for your domain');
console.log('✅ Error monitoring set up');
console.log('✅ Backup strategy implemented');

console.log('\n🎉 Deployment preparation complete!');
console.log('Choose your preferred hosting method above.');
