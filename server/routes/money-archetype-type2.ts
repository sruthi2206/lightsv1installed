import { Router } from 'express';
import nodemailer from 'nodemailer';
import { generateArchetypeReportType2 } from '../utils/pdfGeneratorType2.js';

const router = Router();

// Email configuration
const transporter = nodemailer.createTransport({
  host: 'email.storyweb.in',
  port: 465,
  secure: true,
  auth: {
    user: 'admin@storyweb.in',
    pass: process.env.EMAIL_PASSWORD || 'defaultpassword'
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Send money archetype type 2 report via email
router.post('/send-report', async (req, res) => {
  try {
    const { archetype, email, name } = req.body;
    
    if (!archetype || !email) {
      return res.status(400).json({ error: 'Archetype and email are required' });
    }
    
    // Validate archetype
    const validArchetypes = ['magician', 'saver', 'nurturer', 'ruler', 'innocent', 'warrior', 'victim', 'creator'];
    if (!validArchetypes.includes(archetype)) {
      return res.status(400).json({ error: 'Invalid archetype' });
    }
    
    // Generate PDF report
    const pdfBuffer = generateArchetypeReportType2(archetype, email, name);
    
    // Archetype display names
    const archetypeNames = {
      magician: "The Magician",
      saver: "The Saver/Security Seeker",
      nurturer: "The Nurturer/Caregiver",
      ruler: "The Ruler/Empire Builder",
      innocent: "The Innocent",
      warrior: "The Warrior/Achiever",
      victim: "The Victim/Martyr",
      creator: "The Creator/Visionary"
    };
    
    const archetypeName = archetypeNames[archetype as keyof typeof archetypeNames];
    
    // Email content
    const mailOptions = {
      from: '"Scattered Lights" <admin@storyweb.in>',
      to: email,
      subject: `Your Money Transformation Report: ${archetypeName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #483D8B, #4CAF50); padding: 40px 20px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 28px;">Your Money Transformation Report</h1>
            <h2 style="margin: 10px 0 0 0; font-size: 20px; opacity: 0.9;">${archetypeName}</h2>
          </div>
          
          <div style="padding: 30px; background-color: #f9f9f9;">
            ${name ? `<p style="font-size: 16px; margin-bottom: 20px;">Dear ${name},</p>` : ''}
            
            <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              Thank you for completing your Money Archetype Type 2 assessment! Your personalized transformation report is attached to this email.
            </p>
            
            <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              This comprehensive guide includes:
            </p>
            
            <ul style="font-size: 16px; line-height: 1.6; margin-bottom: 20px; padding-left: 20px;">
              <li>Deep insights into your money patterns and beliefs</li>
              <li>Your unique strengths and growth areas</li>
              <li>A clear transformation path with actionable steps</li>
              <li>Self-reflection questions for deeper understanding</li>
              <li>Personalized guidance for your archetype</li>
            </ul>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #483D8B; margin: 20px 0;">
              <h3 style="color: #483D8B; margin: 0 0 10px 0;">Ready to Transform Your Money Story?</h3>
              <p style="margin: 0; font-size: 14px; line-height: 1.5;">
                Your money archetype is just the beginning. Join our community of conscious money healers and get access to exclusive resources, courses, and support on your transformation journey.
              </p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
              Remember: You are worthy of abundance, and your unique gifts deserve to be valued and compensated fairly.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://scattered-lights.replit.app" style="background: linear-gradient(135deg, #483D8B, #4CAF50); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
                Continue Your Journey
              </a>
            </div>
          </div>
          
          <div style="background-color: #483D8B; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0; font-size: 14px;">
              With light and abundance,<br>
              <strong>The Scattered Lights Team</strong>
            </p>
            <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.8;">
              This email was sent from your friends at Scattered Lights<br>
              Your AI-Powered Inner Healing Platform
            </p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: `${archetypeName.replace(/\s+/g, '_')}_Money_Transformation_Report_Type2.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ]
    };
    
    // Send email
    await transporter.sendMail(mailOptions);
    
    res.json({ 
      success: true, 
      message: `Your ${archetypeName} transformation report has been sent to ${email}!` 
    });
    
  } catch (error) {
    console.error('Error sending money archetype type 2 report:', error);
    res.status(500).json({ 
      error: 'Failed to send report. Please try again later.' 
    });
  }
});

export default router;