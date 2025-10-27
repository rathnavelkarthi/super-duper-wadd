#!/usr/bin/env node

/**
 * Dr. Senz Medical Platform - Neon Local Setup Script
 * Sets up local development environment with Neon database
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🌟 Dr. Senz Medical Platform - Neon Local Setup');
console.log('==============================================\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  if (fs.existsSync('env.example')) {
    fs.copyFileSync('env.example', '.env');
    console.log('✅ .env file created');
  } else {
    console.log('❌ env.example not found');
    process.exit(1);
  }
}

// Read current .env file
let envContent = fs.readFileSync(envPath, 'utf8');

// Update environment variables for local development
const updates = {
  'VITE_APP_ENVIRONMENT': 'development',
  'VITE_DB_HOST': 'localhost',
  'VITE_DB_PORT': '5432',
  'VITE_DB_NAME': 'dr_senz_medical',
  'VITE_DB_USER': 'medical_user',
  'VITE_DB_PASSWORD': 'secure_password',
  'VITE_DB_SSL': 'false'
};

// Apply updates
Object.entries(updates).forEach(([key, value]) => {
  const regex = new RegExp(`^${key}=.*$`, 'm');
  if (regex.test(envContent)) {
    envContent = envContent.replace(regex, `${key}=${value}`);
    console.log(`✅ Updated ${key}=${value}`);
  } else {
    envContent += `\n${key}=${value}`;
    console.log(`✅ Added ${key}=${value}`);
  }
});

// Write updated .env file
fs.writeFileSync(envPath, envContent);

console.log('\n🔧 Local Development Configuration:');
console.log('===================================');
console.log('✅ Environment variables configured');
console.log('✅ Database settings updated for local development');
console.log('✅ SSL disabled for local connections');

console.log('\n📊 Next Steps:');
console.log('==============');
console.log('1. Set up your Neon database:');
console.log('   - Go to https://console.neon.tech/');
console.log('   - Create a new project');
console.log('   - Copy your connection string');
console.log('   - Update VITE_DATABASE_URL in .env file');

console.log('\n2. Apply database schema:');
console.log('   psql "your_neon_connection_string" < database/schema.sql');

console.log('\n3. Start development server:');
console.log('   npm run dev');

console.log('\n4. Test database connection:');
console.log('   - Check the database status indicator in the bottom-right corner');
console.log('   - Look for "Database connected" message');

console.log('\n🌐 Alternative: Use Supabase with Neon:');
console.log('======================================');
console.log('1. Create a Supabase project');
console.log('2. Connect it to your Neon database');
console.log('3. Update VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env');

console.log('\n🎉 Setup complete! Your local development environment is ready.');
