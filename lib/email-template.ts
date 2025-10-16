export interface MembershipFormData {
  // Primary Member
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dob?: string;
  workStatus?: string;
  address?: string;
  companyName?: string;
  primaryIndustry?: string;
  primaryIndustryOther?: string;
  passportUpload?: File | null;
  getPlatform?: string;
  helpCommunity?: string;
  
  // Member 2 (Corporate)
  member2FirstName?: string;
  member2LastName?: string;
  member2Phone?: string;
  member2Email?: string;
  member2Dob?: string;
  member2WorkStatus?: string;
  member2Address?: string;
  member2CompanyName?: string;
  member2PrimaryIndustry?: string;
  member2PrimaryIndustryOther?: string;
  member2PassportUpload?: File | null;
  member2GetPlatform?: string;
  member2HelpCommunity?: string;
  
  // Member 3 (Corporate)
  member3FirstName?: string;
  member3LastName?: string;
  member3Phone?: string;
  member3Email?: string;
  member3Dob?: string;
  member3WorkStatus?: string;
  member3Address?: string;
  member3CompanyName?: string;
  member3PrimaryIndustry?: string;
  member3PrimaryIndustryOther?: string;
  member3PassportUpload?: File | null;
  member3GetPlatform?: string;
  member3HelpCommunity?: string;
}

export function generateEmailHTML(formData: MembershipFormData, fileInfo?: any): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Membership Application - GMBF Global</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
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
        .header p {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 30px;
        }
        .section {
            margin-bottom: 30px;
            border-bottom: 1px solid #e0e0e0;
            padding-bottom: 20px;
        }
        .section:last-child {
            border-bottom: none;
        }
        .section-title {
            color: #3755A5;
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 15px;
            padding-bottom: 5px;
            border-bottom: 2px solid #5fce7d;
        }
        .field-group {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 15px;
        }
        .field {
            flex: 1;
            min-width: 200px;
        }
        .field-label {
            font-weight: 600;
            color: #555;
            font-size: 14px;
            margin-bottom: 5px;
        }
        .field-value {
            background-color: #f8f9fa;
            padding: 10px;
            border-radius: 5px;
            border-left: 3px solid #5fce7d;
            font-size: 14px;
            word-wrap: break-word;
        }
        .field-value.empty {
            color: #999;
            font-style: italic;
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
        .footer a:hover {
            text-decoration: underline;
        }
        .timestamp {
            background-color: #e3f2fd;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
            text-align: center;
            color: #1976d2;
            font-weight: 500;
        }
        @media (max-width: 600px) {
            .field-group {
                flex-direction: column;
            }
            .field {
                min-width: 100%;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>GMBF Global</h1>
            <p>New Membership Application Received</p>
        </div>
        
        <div class="content">
            <div class="timestamp">
                📅 Application submitted on ${currentDate}
            </div>
            
            ${(fileInfo?.passportUpload || fileInfo?.member2PassportUpload || fileInfo?.member3PassportUpload || formData.passportUpload || formData.member2PassportUpload || formData.member3PassportUpload) ? `
            <div class="attachment-notice" style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin-bottom: 20px; text-align: center; color: #1976d2; font-weight: 500;">
                📎 <strong>Email Attachments:</strong> Passport photos have been attached to this email for your review.
            </div>
            ` : ''}

            <div class="section">
                <div class="section-title">👤 Primary Member Information</div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Full Name</div>
                        <div class="field-value">${formData.firstName} ${formData.lastName}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Email Address</div>
                        <div class="field-value">${formData.email}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Phone Number</div>
                        <div class="field-value">${formData.phone}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Date of Birth</div>
                        <div class="field-value">${formData.dob || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Work Status</div>
                        <div class="field-value">${formData.workStatus || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Address</div>
                        <div class="field-value">${formData.address || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Company Name</div>
                        <div class="field-value">${formData.companyName || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Primary Industry</div>
                        <div class="field-value">${formData.primaryIndustry || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                ${formData.primaryIndustryOther ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Other Industry</div>
                        <div class="field-value">${formData.primaryIndustryOther}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.getPlatform ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">What they want from the Platform</div>
                        <div class="field-value">${formData.getPlatform}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.helpCommunity ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">How they want to help the community</div>
                        <div class="field-value">${formData.helpCommunity}</div>
                    </div>
                </div>
                ` : ''}
                ${(fileInfo?.passportUpload || formData.passportUpload) ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Passport Photo Uploaded</div>
                        <div class="field-value">📷 ${fileInfo?.passportUpload?.name || formData.passportUpload?.name} (${fileInfo?.passportUpload ? (fileInfo.passportUpload.size / 1024).toFixed(1) : (formData.passportUpload?.size || 0 / 1024).toFixed(1)} KB) - <strong>See email attachment</strong></div>
                    </div>
                </div>
                ` : ''}
            </div>

            ${formData.member2FirstName ? `
            <div class="section">
                <div class="section-title">👥 Corporate Member 2 Information</div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Full Name</div>
                        <div class="field-value">${formData.member2FirstName} ${formData.member2LastName || ''}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Email Address</div>
                        <div class="field-value">${formData.member2Email || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Phone Number</div>
                        <div class="field-value">${formData.member2Phone || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Date of Birth</div>
                        <div class="field-value">${formData.member2Dob || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Work Status</div>
                        <div class="field-value">${formData.member2WorkStatus || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Address</div>
                        <div class="field-value">${formData.member2Address || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Company Name</div>
                        <div class="field-value">${formData.member2CompanyName || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Primary Industry</div>
                        <div class="field-value">${formData.member2PrimaryIndustry || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                ${formData.member2PrimaryIndustryOther ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Other Industry</div>
                        <div class="field-value">${formData.member2PrimaryIndustryOther}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.member2GetPlatform ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">What they want from the Platform</div>
                        <div class="field-value">${formData.member2GetPlatform}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.member2HelpCommunity ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">How they want to help the community</div>
                        <div class="field-value">${formData.member2HelpCommunity}</div>
                    </div>
                </div>
                ` : ''}
                ${(fileInfo?.member2PassportUpload || formData.member2PassportUpload) ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Passport Photo Uploaded</div>
                        <div class="field-value">📷 ${fileInfo?.member2PassportUpload?.name || formData.member2PassportUpload?.name} (${fileInfo?.member2PassportUpload ? (fileInfo.member2PassportUpload.size / 1024).toFixed(1) : (formData.member2PassportUpload?.size || 0 / 1024).toFixed(1)} KB) - <strong>See email attachment</strong></div>
                    </div>
                </div>
                ` : ''}
            </div>
            ` : ''}

            ${formData.member3FirstName ? `
            <div class="section">
                <div class="section-title">👥 Corporate Member 3 Information</div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Full Name</div>
                        <div class="field-value">${formData.member3FirstName} ${formData.member3LastName || ''}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Email Address</div>
                        <div class="field-value">${formData.member3Email || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Phone Number</div>
                        <div class="field-value">${formData.member3Phone || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Date of Birth</div>
                        <div class="field-value">${formData.member3Dob || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Work Status</div>
                        <div class="field-value">${formData.member3WorkStatus || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Address</div>
                        <div class="field-value">${formData.member3Address || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Company Name</div>
                        <div class="field-value">${formData.member3CompanyName || '<span class="empty">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                        <div class="field-label">Primary Industry</div>
                        <div class="field-value">${formData.member3PrimaryIndustry || '<span class="empty">Not provided</span>'}</div>
                    </div>
                </div>
                ${formData.member3PrimaryIndustryOther ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Other Industry</div>
                        <div class="field-value">${formData.member3PrimaryIndustryOther}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.member3GetPlatform ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">What they want from the Platform</div>
                        <div class="field-value">${formData.member3GetPlatform}</div>
                    </div>
                </div>
                ` : ''}
                ${formData.member3HelpCommunity ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">How they want to help the community</div>
                        <div class="field-value">${formData.member3HelpCommunity}</div>
                    </div>
                </div>
                ` : ''}
                ${(fileInfo?.member3PassportUpload || formData.member3PassportUpload) ? `
                <div class="field-group">
                    <div class="field">
                        <div class="field-label">Passport Photo Uploaded</div>
                        <div class="field-value">📷 ${fileInfo?.member3PassportUpload?.name || formData.member3PassportUpload?.name} (${fileInfo?.member3PassportUpload ? (fileInfo.member3PassportUpload.size / 1024).toFixed(1) : (formData.member3PassportUpload?.size || 0 / 1024).toFixed(1)} KB) - <strong>See email attachment</strong></div>
                    </div>
                </div>
                ` : ''}
            </div>
            ` : ''}
        </div>

        <div class="footer">
            <p><strong>GMBF Global Membership Team</strong></p>
            <p>📧 <a href="mailto:membership@gmbfglobal.com">membership@gmbfglobal.com</a></p>
            <p>This is an automated notification. Please do not reply to this email.</p>
        </div>
    </div>
</body>
</html>
  `;
}

export function generateEmailText(formData: MembershipFormData, fileInfo?: any): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  let text = `GMBF Global - New Membership Application\n`;
  text += `=====================================\n\n`;
  text += `Application submitted on: ${currentDate}\n\n`;
  
  if (fileInfo?.passportUpload || fileInfo?.member2PassportUpload || fileInfo?.member3PassportUpload || formData.passportUpload || formData.member2PassportUpload || formData.member3PassportUpload) {
    text += `📎 EMAIL ATTACHMENTS: Passport photos have been attached to this email for your review.\n\n`;
  }

  text += `PRIMARY MEMBER INFORMATION\n`;
  text += `-------------------------\n`;
  text += `Name: ${formData.firstName} ${formData.lastName}\n`;
  text += `Email: ${formData.email}\n`;
  text += `Phone: ${formData.phone}\n`;
  text += `Date of Birth: ${formData.dob || 'Not provided'}\n`;
  text += `Work Status: ${formData.workStatus || 'Not provided'}\n`;
  text += `Address: ${formData.address || 'Not provided'}\n`;
  text += `Company Name: ${formData.companyName || 'Not provided'}\n`;
  text += `Primary Industry: ${formData.primaryIndustry || 'Not provided'}\n`;
  if (formData.primaryIndustryOther) {
    text += `Other Industry: ${formData.primaryIndustryOther}\n`;
  }
  if (formData.getPlatform) {
    text += `What they want from Platform: ${formData.getPlatform}\n`;
  }
  if (formData.helpCommunity) {
    text += `How they want to help community: ${formData.helpCommunity}\n`;
  }
  if (fileInfo?.passportUpload || formData.passportUpload) {
    const file = fileInfo?.passportUpload || formData.passportUpload;
    text += `Passport Photo Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB) - See email attachment\n`;
  }

  if (formData.member2FirstName) {
    text += `\nCORPORATE MEMBER 2 INFORMATION\n`;
    text += `-----------------------------\n`;
    text += `Name: ${formData.member2FirstName} ${formData.member2LastName || ''}\n`;
    text += `Email: ${formData.member2Email || 'Not provided'}\n`;
    text += `Phone: ${formData.member2Phone || 'Not provided'}\n`;
    text += `Date of Birth: ${formData.member2Dob || 'Not provided'}\n`;
    text += `Work Status: ${formData.member2WorkStatus || 'Not provided'}\n`;
    text += `Address: ${formData.member2Address || 'Not provided'}\n`;
    text += `Company Name: ${formData.member2CompanyName || 'Not provided'}\n`;
    text += `Primary Industry: ${formData.member2PrimaryIndustry || 'Not provided'}\n`;
    if (formData.member2PrimaryIndustryOther) {
      text += `Other Industry: ${formData.member2PrimaryIndustryOther}\n`;
    }
    if (formData.member2GetPlatform) {
      text += `What they want from Platform: ${formData.member2GetPlatform}\n`;
    }
    if (formData.member2HelpCommunity) {
      text += `How they want to help community: ${formData.member2HelpCommunity}\n`;
    }
    if (fileInfo?.member2PassportUpload || formData.member2PassportUpload) {
      const file = fileInfo?.member2PassportUpload || formData.member2PassportUpload;
      text += `Passport Photo Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB) - See email attachment\n`;
    }
  }

  if (formData.member3FirstName) {
    text += `\nCORPORATE MEMBER 3 INFORMATION\n`;
    text += `-----------------------------\n`;
    text += `Name: ${formData.member3FirstName} ${formData.member3LastName || ''}\n`;
    text += `Email: ${formData.member3Email || 'Not provided'}\n`;
    text += `Phone: ${formData.member3Phone || 'Not provided'}\n`;
    text += `Date of Birth: ${formData.member3Dob || 'Not provided'}\n`;
    text += `Work Status: ${formData.member3WorkStatus || 'Not provided'}\n`;
    text += `Address: ${formData.member3Address || 'Not provided'}\n`;
    text += `Company Name: ${formData.member3CompanyName || 'Not provided'}\n`;
    text += `Primary Industry: ${formData.member3PrimaryIndustry || 'Not provided'}\n`;
    if (formData.member3PrimaryIndustryOther) {
      text += `Other Industry: ${formData.member3PrimaryIndustryOther}\n`;
    }
    if (formData.member3GetPlatform) {
      text += `What they want from Platform: ${formData.member3GetPlatform}\n`;
    }
    if (formData.member3HelpCommunity) {
      text += `How they want to help community: ${formData.member3HelpCommunity}\n`;
    }
    if (fileInfo?.member3PassportUpload || formData.member3PassportUpload) {
      const file = fileInfo?.member3PassportUpload || formData.member3PassportUpload;
      text += `Passport Photo Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB) - See email attachment\n`;
    }
  }

  text += `\n\n---\n`;
  text += `GMBF Global Membership Team\n`;
  text += `Email: membership@gmbfglobal.com\n`;
  text += `This is an automated notification. Please do not reply to this email.`;

  return text;
}
