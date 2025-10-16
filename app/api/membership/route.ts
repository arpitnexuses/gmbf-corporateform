import { NextRequest, NextResponse } from 'next/server';
import { emailService, EmailAttachment } from '@/lib/email-service';
import { generateEmailHTML, generateEmailText, MembershipFormData } from '@/lib/email-template';

export async function POST(request: NextRequest) {
  try {
    // Handle multipart form data for file uploads
    const contentType = request.headers.get('content-type');
    
    let formData: MembershipFormData;
    let fileInfo: any = {};
    let attachments: EmailAttachment[] = [];

    if (contentType?.includes('multipart/form-data')) {
      // Handle file uploads
      const formDataObj = await request.formData();
      
      // Extract file information and create attachments
      const passportUpload = formDataObj.get('passportUpload') as File;
      const member2PassportUpload = formDataObj.get('member2PassportUpload') as File;
      const member3PassportUpload = formDataObj.get('member3PassportUpload') as File;

      fileInfo = {
        passportUpload: passportUpload && passportUpload.size > 0 ? {
          name: passportUpload.name,
          size: passportUpload.size,
          type: passportUpload.type
        } : null,
        member2PassportUpload: member2PassportUpload && member2PassportUpload.size > 0 ? {
          name: member2PassportUpload.name,
          size: member2PassportUpload.size,
          type: member2PassportUpload.type
        } : null,
        member3PassportUpload: member3PassportUpload && member3PassportUpload.size > 0 ? {
          name: member3PassportUpload.name,
          size: member3PassportUpload.size,
          type: member3PassportUpload.type
        } : null
      };

      // Extract other form fields
      formData = {
        firstName: formDataObj.get('firstName') as string,
        lastName: formDataObj.get('lastName') as string,
        phone: formDataObj.get('phone') as string,
        email: formDataObj.get('email') as string,
        dob: formDataObj.get('dob') as string,
        workStatus: formDataObj.get('workStatus') as string,
        address: formDataObj.get('address') as string,
        companyName: formDataObj.get('companyName') as string,
        primaryIndustry: formDataObj.get('primaryIndustry') as string,
        primaryIndustryOther: formDataObj.get('primaryIndustryOther') as string,
        getPlatform: formDataObj.get('getPlatform') as string,
        helpCommunity: formDataObj.get('helpCommunity') as string,
        
        // Member 2
        member2FirstName: formDataObj.get('member2FirstName') as string,
        member2LastName: formDataObj.get('member2LastName') as string,
        member2Phone: formDataObj.get('member2Phone') as string,
        member2Email: formDataObj.get('member2Email') as string,
        member2Dob: formDataObj.get('member2Dob') as string,
        member2WorkStatus: formDataObj.get('member2WorkStatus') as string,
        member2Address: formDataObj.get('member2Address') as string,
        member2CompanyName: formDataObj.get('member2CompanyName') as string,
        member2PrimaryIndustry: formDataObj.get('member2PrimaryIndustry') as string,
        member2PrimaryIndustryOther: formDataObj.get('member2PrimaryIndustryOther') as string,
        member2GetPlatform: formDataObj.get('member2GetPlatform') as string,
        member2HelpCommunity: formDataObj.get('member2HelpCommunity') as string,
        
        // Member 3
        member3FirstName: formDataObj.get('member3FirstName') as string,
        member3LastName: formDataObj.get('member3LastName') as string,
        member3Phone: formDataObj.get('member3Phone') as string,
        member3Email: formDataObj.get('member3Email') as string,
        member3Dob: formDataObj.get('member3Dob') as string,
        member3WorkStatus: formDataObj.get('member3WorkStatus') as string,
        member3Address: formDataObj.get('member3Address') as string,
        member3CompanyName: formDataObj.get('member3CompanyName') as string,
        member3PrimaryIndustry: formDataObj.get('member3PrimaryIndustry') as string,
        member3PrimaryIndustryOther: formDataObj.get('member3PrimaryIndustryOther') as string,
        member3GetPlatform: formDataObj.get('member3GetPlatform') as string,
        member3HelpCommunity: formDataObj.get('member3HelpCommunity') as string,
      };

      // Create email attachments from uploaded files
      if (passportUpload && passportUpload.size > 0) {
        const buffer = Buffer.from(await passportUpload.arrayBuffer());
        attachments.push({
          filename: `Primary_Member_${formData.firstName}_${formData.lastName}_passport.jpg`,
          content: buffer,
          contentType: passportUpload.type,
        });
      }

      if (member2PassportUpload && member2PassportUpload.size > 0) {
        const buffer = Buffer.from(await member2PassportUpload.arrayBuffer());
        attachments.push({
          filename: `Member2_${formData.member2FirstName}_${formData.member2LastName}_passport.jpg`,
          content: buffer,
          contentType: member2PassportUpload.type,
        });
      }

      if (member3PassportUpload && member3PassportUpload.size > 0) {
        const buffer = Buffer.from(await member3PassportUpload.arrayBuffer());
        attachments.push({
          filename: `Member3_${formData.member3FirstName}_${formData.member3LastName}_passport.jpg`,
          content: buffer,
          contentType: member3PassportUpload.type,
        });
      }
    } else {
      // Handle JSON data (fallback)
      formData = await request.json();
    }

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      return NextResponse.json(
        { error: 'Missing required fields: firstName, lastName, email, and phone are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Generate email content with file information
    const htmlContent = generateEmailHTML(formData, fileInfo);
    const textContent = generateEmailText(formData, fileInfo);

    // Prepare email recipients
    const recipients = [process.env.MEMBERSHIP_EMAIL || 'membership@gmbfglobal.com'];
    
    // Add additional recipients if configured
    if (process.env.ADDITIONAL_RECIPIENTS) {
      const additionalRecipients = process.env.ADDITIONAL_RECIPIENTS.split(',').map(email => email.trim());
      recipients.push(...additionalRecipients);
    }


    // Send email with attachments
    await emailService.sendEmail({
      to: recipients,
      subject: `New Membership Application - ${formData.firstName} ${formData.lastName}`,
      html: htmlContent,
      text: textContent,
      attachments: attachments,
    });

    // Send confirmation email to the applicant
    const confirmationHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Membership Application Confirmation</title>
          <style>
              body {
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  line-height: 1.6;
                  color: #333;
                  max-width: 600px;
                  margin: 0 auto;
                  padding: 20px;
                  background-color: #f5f5f5;
              }
              .email-container {
                  background-color: #ffffff;
                  border-radius: 10px;
                  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                  overflow: hidden;
              }
              .header {
                  background: linear-gradient(135deg, #3755A5 0%, #5fce7d 100%);
                  color: white;
                  padding: 30px;
                  text-align: center;
              }
              .header h1 {
                  margin: 0;
                  font-size: 28px;
                  font-weight: 600;
              }
              .content {
                  padding: 30px;
                  text-align: center;
              }
              .success-icon {
                  font-size: 48px;
                  margin-bottom: 20px;
              }
              .footer {
                  background-color: #f8f9fa;
                  padding: 20px 30px;
                  text-align: center;
                  color: #666;
                  font-size: 14px;
              }
              .footer a {
                  color: #3755A5;
                  text-decoration: none;
              }
          </style>
      </head>
      <body>
          <div class="email-container">
              <div class="header">
                  <h1>GMBF Global</h1>
              </div>
              
              <div class="content">
                  <div class="success-icon">✅</div>
                  <h2>Thank You for Your Application!</h2>
                  <p>Dear ${formData.firstName} ${formData.lastName},</p>
                  <p>We have successfully received your membership application for GMBF Global. Our team will review your application and get back to you within 2-3 business days.</p>
                  <p>If you have any questions or need to provide additional information, please don't hesitate to contact us at <a href="mailto:membership@gmbfglobal.com">membership@gmbfglobal.com</a>.</p>
                  <p>We look forward to welcoming you to the GMBF Global community!</p>
                  <p><strong>Best regards,<br>GMBF Global Membership Team</strong></p>
              </div>

              <div class="footer">
                  <p>📧 <a href="mailto:membership@gmbfglobal.com">membership@gmbfglobal.com</a></p>
                  <p>This is an automated confirmation email.</p>
              </div>
          </div>
      </body>
      </html>
    `;

    const confirmationText = `
      GMBF Global - Membership Application Confirmation
      ================================================
      
      Dear ${formData.firstName} ${formData.lastName},
      
      We have successfully received your membership application for GMBF Global. 
      Our team will review your application and get back to you within 2-3 business days.
      
      If you have any questions or need to provide additional information, 
      please don't hesitate to contact us at membership@gmbfglobal.com.
      
      We look forward to welcoming you to the GMBF Global community!
      
      Best regards,
      GMBF Global Membership Team
      
      Email: membership@gmbfglobal.com
    `;

    // Send confirmation email to applicant
    await emailService.sendEmail({
      to: formData.email,
      subject: 'GMBF Global - Membership Application Confirmation',
      html: confirmationHtml,
      text: confirmationText,
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'Membership application submitted successfully. A confirmation email has been sent to your email address.' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing membership application:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to process membership application. Please try again later.',
        details: process.env.NODE_ENV === 'development' ? error : undefined
      },
      { status: 500 }
    );
  }
}

// Optional: Add a GET endpoint to test email configuration
export async function GET() {
  try {
    const isConnected = await emailService.verifyConnection();
    
    if (isConnected) {
      return NextResponse.json(
        { 
          success: true, 
          message: 'Email service is properly configured and connected' 
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { 
          error: 'Email service configuration issue' 
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error testing email service:', error);
    return NextResponse.json(
      { 
        error: 'Failed to test email service',
        details: process.env.NODE_ENV === 'development' ? error : undefined
      },
      { status: 500 }
    );
  }
}
