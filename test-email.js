#!/usr/bin/env node

/**
 * Email Setup Test Script
 * 
 * This script tests the email configuration without running the full Next.js app.
 * Run with: node test-email.js
 */

const nodemailer = require('nodemailer');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

async function testEmailSetup() {
  console.log('🧪 Testing GMBF Global Email Setup...\n');

  // Check environment variables
  console.log('📋 Checking environment variables:');
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const membershipEmail = process.env.MEMBERSHIP_EMAIL || 'membership@gmbfglobal.com';

  if (!smtpUser) {
    console.error('❌ SMTP_USER is not set in .env.local');
    console.log('💡 Please add: SMTP_USER=your-email@gmail.com');
    return;
  }

  if (!smtpPass) {
    console.error('❌ SMTP_PASS is not set in .env.local');
    console.log('💡 Please add: SMTP_PASS=your-16-character-app-password');
    return;
  }

  console.log(`✅ SMTP_USER: ${smtpUser}`);
  console.log(`✅ SMTP_PASS: ${'*'.repeat(smtpPass.length)}`);
  console.log(`✅ MEMBERSHIP_EMAIL: ${membershipEmail}\n`);

  // Create transporter
  console.log('🔧 Creating SMTP transporter...');
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  // Test connection
  console.log('🔌 Testing SMTP connection...');
  try {
    await transporter.verify();
    console.log('✅ SMTP connection successful!\n');
  } catch (error) {
    console.error('❌ SMTP connection failed:');
    console.error(error.message);
    console.log('\n💡 Troubleshooting tips:');
    console.log('   - Make sure 2-Factor Authentication is enabled');
    console.log('   - Use App Password, not regular password');
    console.log('   - Check internet connection');
    return;
  }

  // Send test email
  console.log('📧 Sending test email...');
  const testEmailData = {
    firstName: 'Test',
    lastName: 'User',
    email: smtpUser, // Send to yourself for testing
    phone: '+1234567890',
    companyName: 'Test Company',
    primaryIndustry: 'Software Development',
    getPlatform: 'Testing email functionality',
    helpCommunity: 'Contributing to the community',
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Test Email - GMBF Global</title>
    </head>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #3755A5 0%, #5fce7d 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1>GMBF Global</h1>
            <p>Test Email - Email Setup Verification</p>
        </div>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 0 0 10px 10px;">
            <h2>✅ Email Setup Successful!</h2>
            <p>This is a test email to verify that your GMBF Global membership form email setup is working correctly.</p>
            <h3>Test Data:</h3>
            <ul>
                <li><strong>Name:</strong> ${testEmailData.firstName} ${testEmailData.lastName}</li>
                <li><strong>Email:</strong> ${testEmailData.email}</li>
                <li><strong>Phone:</strong> ${testEmailData.phone}</li>
                <li><strong>Company:</strong> ${testEmailData.companyName}</li>
                <li><strong>Industry:</strong> ${testEmailData.primaryIndustry}</li>
            </ul>
            <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
            <hr style="margin: 20px 0;">
            <p style="color: #666; font-size: 14px;">
                This is an automated test email. Your email setup is working correctly!<br>
                You can now receive membership applications at: <strong>${membershipEmail}</strong>
            </p>
        </div>
    </body>
    </html>
  `;

  const textContent = `
    GMBF Global - Test Email
    ========================
    
    ✅ Email Setup Successful!
    
    This is a test email to verify that your GMBF Global membership form email setup is working correctly.
    
    Test Data:
    - Name: ${testEmailData.firstName} ${testEmailData.lastName}
    - Email: ${testEmailData.email}
    - Phone: ${testEmailData.phone}
    - Company: ${testEmailData.companyName}
    - Industry: ${testEmailData.primaryIndustry}
    
    Timestamp: ${new Date().toLocaleString()}
    
    ---
    This is an automated test email. Your email setup is working correctly!
    You can now receive membership applications at: ${membershipEmail}
  `;

  try {
    const result = await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@gmbfglobal.com',
      to: smtpUser, // Send test email to yourself
      subject: 'GMBF Global - Email Setup Test',
      html: htmlContent,
      text: textContent,
    });

    console.log('✅ Test email sent successfully!');
    console.log(`📧 Message ID: ${result.messageId}`);
    console.log(`📬 Check your inbox: ${smtpUser}\n`);

    console.log('🎉 Email setup is complete and working!');
    console.log('📝 Next steps:');
    console.log('   1. Check your email inbox for the test email');
    console.log('   2. Start your Next.js app: npm run dev');
    console.log('   3. Test the membership form submission');
    console.log('   4. Verify emails are received at:', membershipEmail);

  } catch (error) {
    console.error('❌ Failed to send test email:');
    console.error(error.message);
    console.log('\n💡 Troubleshooting tips:');
    console.log('   - Check Gmail account permissions');
    console.log('   - Verify App Password is correct');
    console.log('   - Try again in a few minutes');
  }
}

// Run the test
testEmailSetup().catch(console.error);
