# GMBF Global Membership Form - Email Setup Guide

This guide will help you set up email functionality for your membership form using Gmail SMTP.

## 🚀 Quick Setup

### 1. Install Dependencies

First, install the required dependencies:

```bash
npm install
```

### 2. Gmail SMTP Configuration

#### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to Security → 2-Step Verification
3. Enable 2-Step Verification if not already enabled

#### Step 2: Generate App Password
1. Go to Google Account → Security → App passwords
2. Select "Mail" as the app
3. Select "Other" as the device and enter "GMBF Membership Form"
4. Copy the generated 16-character password

#### Step 3: Create Environment Variables
1. Copy the `env.example` file to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Update `.env.local` with your Gmail credentials:
   ```env
   # SMTP Configuration for Gmail
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   SMTP_FROM=noreply@gmbfglobal.com
   
   # Email recipients - where membership applications will be sent
   MEMBERSHIP_EMAIL=membership@gmbfglobal.com
   
   # Optional: Additional recipients (comma-separated)
   ADDITIONAL_RECIPIENTS=admin@gmbfglobal.com,support@gmbfglobal.com
   ```

### 3. Test Email Configuration

You can test your email configuration by making a GET request to:
```
http://localhost:3000/api/membership
```

This will verify your SMTP connection.

## 📧 Email Features

### Professional HTML Email Template
- **Responsive Design**: Works on desktop and mobile
- **Professional Styling**: Matches GMBF Global branding
- **Complete Information**: All form fields included
- **Clear Structure**: Organized by member sections
- **Timestamp**: Shows when application was submitted

### Email Recipients
- **Primary Recipient**: `membership@gmbfglobal.com` (configurable)
- **Additional Recipients**: Can add multiple email addresses
- **Confirmation Email**: Automatically sent to applicant

### Email Content
- **Subject**: "New Membership Application - [First Name] [Last Name]"
- **HTML Version**: Professional formatted email
- **Text Version**: Plain text fallback
- **Confirmation**: Applicant receives confirmation email

## 🔧 Configuration Options

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `SMTP_USER` | Gmail email address | Yes | - |
| `SMTP_PASS` | Gmail app password | Yes | - |
| `SMTP_FROM` | From email address | No | `noreply@gmbfglobal.com` |
| `MEMBERSHIP_EMAIL` | Primary recipient | No | `membership@gmbfglobal.com` |
| `ADDITIONAL_RECIPIENTS` | Additional recipients (comma-separated) | No | - |

### Email Template Customization

The email template is located in `lib/email-template.ts`. You can customize:
- Company branding colors
- Logo and header
- Email structure
- Footer information
- Styling and layout

## 🚨 Troubleshooting

### Common Issues

#### 1. "Authentication failed" error
- **Solution**: Make sure you're using an App Password, not your regular Gmail password
- **Check**: 2-Factor Authentication is enabled
- **Verify**: App Password is correctly copied (16 characters, no spaces)

#### 2. "Connection refused" error
- **Solution**: Check your internet connection
- **Check**: Gmail SMTP settings are correct (smtp.gmail.com:587)
- **Verify**: Firewall isn't blocking port 587

#### 3. Emails not being received
- **Check**: Spam/junk folder
- **Verify**: Email addresses are correct
- **Check**: Gmail account isn't locked or restricted

#### 4. Form submission errors
- **Check**: Required fields are filled (firstName, lastName, email, phone)
- **Verify**: Email format is valid
- **Check**: Network connection

### Testing Steps

1. **Test SMTP Connection**:
   ```bash
   curl http://localhost:3000/api/membership
   ```

2. **Test Form Submission**:
   - Fill out the form with test data
   - Submit and check for success message
   - Check email inboxes

3. **Check Logs**:
   - Monitor browser console for errors
   - Check server logs for SMTP errors

## 📱 Form Features

### Current Implementation
- ✅ Primary Member fields (required: firstName, lastName, email, phone)
- ✅ Form validation
- ✅ Loading states
- ✅ Success/error messages
- ✅ Professional email template
- ✅ Confirmation emails

### Form Fields Included
- Personal Information (Name, Email, Phone, DOB, Address)
- Work Information (Status, Company, Industry)
- Platform Expectations
- Community Contribution Goals
- Support for multiple members (Corporate membership)

## 🔒 Security Considerations

1. **Environment Variables**: Never commit `.env.local` to version control
2. **App Passwords**: Use Gmail App Passwords, not regular passwords
3. **Email Validation**: Server-side validation prevents spam
4. **Rate Limiting**: Consider implementing rate limiting for production

## 🚀 Production Deployment

### Vercel Deployment
1. Add environment variables in Vercel dashboard
2. Deploy your application
3. Test email functionality in production

### Other Platforms
- Ensure environment variables are properly configured
- Test SMTP connection in production environment
- Monitor email delivery rates

## 📞 Support

If you encounter issues:
1. Check this troubleshooting guide
2. Verify Gmail SMTP settings
3. Test with a simple email first
4. Check server logs for detailed error messages

---

**Note**: This setup uses Gmail SMTP. For production use with high volume, consider using a dedicated email service like SendGrid, Mailgun, or AWS SES.
