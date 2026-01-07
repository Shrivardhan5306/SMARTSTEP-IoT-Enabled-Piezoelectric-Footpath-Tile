#!/usr/bin/env node

// SMARTSTEP Google OAuth Configuration Script
// This script helps you quickly configure Google OAuth for your SMARTSTEP app

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🚀 SMARTSTEP Google OAuth Configuration\n');
console.log('This script will help you configure Google OAuth authentication.\n');
console.log('Before running this script, make sure you have:');
console.log('1. Created a Google Cloud Project');
console.log('2. Enabled Google+ API and Google Identity API');
console.log('3. Created OAuth 2.0 credentials (Web application)');
console.log('4. Added your domain to authorized JavaScript origins\n');

rl.question('Enter your Google OAuth Client ID (e.g., 123456789-abc.apps.googleusercontent.com): ', (clientId) => {
  if (!clientId || !clientId.includes('.apps.googleusercontent.com')) {
    console.error('❌ Invalid Client ID format. It should end with .apps.googleusercontent.com');
    rl.close();
    return;
  }

  console.log('\n⚙️  Configuring your SMARTSTEP app...\n');

  try {
    // Update frontend API service
    const apiServicePath = path.join(__dirname, 'services', 'api.ts');
    if (fs.existsSync(apiServicePath)) {
      let apiContent = fs.readFileSync(apiServicePath, 'utf8');
      apiContent = apiContent.replace(
        /private static readonly CLIENT_ID = '[^']*';/,
        `private static readonly CLIENT_ID = '${clientId}';`
      );
      fs.writeFileSync(apiServicePath, apiContent);
      console.log('✅ Updated frontend configuration (services/api.ts)');
    } else {
      console.log('⚠️  Frontend API service not found at services/api.ts');
    }

    // Update backend .env file
    const envPath = path.join(__dirname, 'backend-setup', '.env');
    let envContent = '';
    
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
    }

    // Add or update GOOGLE_CLIENT_ID
    if (envContent.includes('GOOGLE_CLIENT_ID=')) {
      envContent = envContent.replace(/GOOGLE_CLIENT_ID=.*$/m, `GOOGLE_CLIENT_ID=${clientId}`);
    } else {
      envContent += `\n# Google OAuth Configuration\nGOOGLE_CLIENT_ID=${clientId}\n`;
    }

    fs.writeFileSync(envPath, envContent);
    console.log('✅ Updated backend configuration (.env)');

    // Check if database setup is needed
    console.log('\n📋 Next steps:');
    console.log('1. Make sure your MySQL database is running');
    console.log('2. Run the database setup script:');
    console.log('   cd backend-setup && mysql -u root -p < utils/database-setup.sql');
    console.log('3. Start your backend server:');
    console.log('   cd backend-setup && npm start');
    console.log('4. Start your frontend development server');
    console.log('5. Test Google login - the button should now be enabled!\n');

    console.log('🎉 Google OAuth configuration completed successfully!');
    console.log('\nIf you encounter issues, check GOOGLE_OAUTH_SETUP.md for troubleshooting.\n');

  } catch (error) {
    console.error('❌ Error configuring Google OAuth:', error.message);
  }

  rl.close();
});

rl.on('close', () => {
  console.log('\nConfiguration script finished. Happy coding! 🚀');
});