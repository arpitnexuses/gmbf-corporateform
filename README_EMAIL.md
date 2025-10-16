# GMBF Global Membership Form - Email Integration

This project now includes professional email functionality for membership form submissions using Gmail SMTP.

## ✨ Features

- **Professional HTML Email Templates** - Beautiful, responsive email design
- **Gmail SMTP Integration** - Reliable email delivery using Gmail
- **Automatic Confirmation Emails** - Applicants receive confirmation
- **Multiple Recipients** - Send to multiple email addresses
- **Form Validation** - Server-side validation and error handling
- **Loading States** - User-friendly form submission feedback

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Gmail SMTP

#### Enable 2-Factor Authentication
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification

#### Generate App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" → "Other" → Enter "GMBF Membership Form"
3. Copy the 16-character password

#### Create Environment File
```bash
cp env.example .env.local
```

Edit `.env.local`:
```env
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-character-app-password
SMTP_FROM=noreply@gmbfglobal.com
MEMBERSHIP_EMAIL=membership@gmbfglobal.com
```

### 3. Test Email Setup
```bash
node test-email.js
```

### 4. Start Development Server
```bash
npm run dev
```

## 📧 Email Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SMTP_USER` | Your Gmail address | Yes |
| `SMTP_PASS` | Gmail App Password | Yes |
| `SMTP_FROM` | From email address | No |
| `MEMBERSHIP_EMAIL` | Primary recipient | No |
| `ADDITIONAL_RECIPIENTS` | Extra recipients (comma-separated) | No |

### Email Templates

- **Location**: `lib/email-template.ts`
- **Features**: Responsive design, professional styling, complete form data
- **Customization**: Easy to modify colors, layout, and content

## 🔧 API Endpoints

### POST `/api/membership`
Submit membership application and send emails.

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "companyName": "Example Corp",
  "primaryIndustry": "Software Development"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Membership application submitted successfully..."
}
```

### GET `/api/membership`
Test SMTP connection.

**Response**:
```json
{
  "success": true,
  "message": "Email service is properly configured..."
}
```

## 📱 Form Features

### Current Implementation
- ✅ Primary Member fields (firstName, lastName, email, phone required)
- ✅ Form validation and error handling
- ✅ Loading states and success messages
- ✅ Professional email templates
- ✅ Confirmation emails to applicants

### Form Fields
- Personal Information (Name, Email, Phone, DOB, Address)
- Work Information (Status, Company, Industry)
- Platform Expectations
- Community Contribution Goals
- Support for Corporate Members (up to 3 members)

## 🚨 Troubleshooting

### Common Issues

1. **Authentication Failed**
   - Use App Password, not regular password
   - Ensure 2-Factor Authentication is enabled

2. **Connection Refused**
   - Check internet connection
   - Verify SMTP settings (smtp.gmail.com:587)

3. **Emails Not Received**
   - Check spam folder
   - Verify email addresses are correct

4. **Form Submission Errors**
   - Check required fields are filled
   - Verify email format is valid

### Testing

1. **Test SMTP Connection**:
   ```bash
   curl http://localhost:3000/api/membership
   ```

2. **Test Email Setup**:
   ```bash
   node test-email.js
   ```

3. **Test Form Submission**:
   - Fill out form with test data
   - Submit and check for success message
   - Verify emails are received

## 📚 Documentation

- [Complete Setup Guide](EMAIL_SETUP_GUIDE.md) - Detailed configuration instructions
- [Email Template Customization](lib/email-template.ts) - Template code and customization
- [API Documentation](app/api/membership/route.ts) - API endpoint details

## 🔒 Security

- Environment variables are not committed to version control
- Gmail App Passwords provide secure authentication
- Server-side validation prevents spam submissions
- Email addresses are validated before sending

## 🚀 Production Deployment

### Vercel
1. Add environment variables in Vercel dashboard
2. Deploy application
3. Test email functionality

### Other Platforms
- Ensure environment variables are configured
- Test SMTP connection in production
- Monitor email delivery rates

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify Gmail SMTP settings
3. Test with the provided test script
4. Check server logs for detailed errors

---

**Note**: This setup uses Gmail SMTP. For high-volume production use, consider dedicated email services like SendGrid, Mailgun, or AWS SES.
