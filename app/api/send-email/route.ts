import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    // Get form data from request
    const { firstName, lastName, email, phone, subject, message } = await request.json();

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.NEXT_EMAIL,
        pass: process.env.NEXT_APP_PASSWORD,
      },
    });

    // Email to law firm
    const mailOptionsToFirm = {
      from: process.env.NEXT_EMAIL,
      to: "spsinghassociates0006@gmail.com",
      subject: `New Contact Form - ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Form Submission</h1>
            <p style="color: white; margin: 5px 0 0 0; opacity: 0.9;">S.P. Singh & Associates</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Client Information</h2>
            
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #667eea;">
              <p style="margin: 5px 0;"><strong style="color: #667eea;">Name:</strong> ${firstName} ${lastName}</p>
              <p style="margin: 5px 0;"><strong style="color: #667eea;">Email:</strong> <a href="mailto:${email}" style="color: #333;">${email}</a></p>
              <p style="margin: 5px 0;"><strong style="color: #667eea;">Phone:</strong> <a href="tel:${phone}" style="color: #333;">${phone}</a></p>
              <p style="margin: 5px 0;"><strong style="color: #667eea;">Practice Area:</strong> ${subject}</p>
            </div>
            
            <h3 style="color: #333;">Message:</h3>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #667eea;">
              <p style="margin: 0; color: #333; line-height: 1.6;">${message}</p>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #ffc107;">
              <p style="margin: 0; color: #856404;"><strong>Reply to:</strong> ${email}</p>
            </div>
          </div>
          
          <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
            <p style="margin: 0;">This email was sent from your website contact form</p>
          </div>
        </div>
      `,
      replyTo: email,
    };

    // Auto-reply to client
    const mailOptionsToClient = {
      from: process.env.NEXT_EMAIL,
      to: email,
      subject: "Thank You for Contacting S.P. Singh & Associates",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Thank You for Reaching Out</h1>
            <p style="color: white; margin: 5px 0 0 0; opacity: 0.9;">S.P. Singh & Associates</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <p style="color: #333; font-size: 16px; line-height: 1.6;">Dear ${firstName} ${lastName},</p>
            
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              Thank you for contacting <strong>S.P. Singh & Associates</strong>. We have received your message regarding <strong>${subject}</strong>.
            </p>
            
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              Our team will review your inquiry and get back to you within <strong>24-48 hours</strong>.
            </p>
            
            <div style="background: #e7f3ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Contact Information</h3>
              <p style="margin: 5px 0; color: #333;"><strong>Phone:</strong> +91 945 364 3985</p>
              <p style="margin: 5px 0; color: #333;"><strong>Email:</strong> spsinghassociates0006@gmail.com</p>
              <p style="margin: 5px 0; color: #333;"><strong>Address:</strong> Chamber No. 76, Collectorate Campus, Kesarbagh, Lucknow</p>
            </div>
            
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              Best regards,<br>
              <strong>S.P. Singh & Associates</strong><br>
              <span style="color: #666;">Advocates & Legal Consultants</span>
            </p>
          </div>
          
          <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
            <p style="margin: 0;">© ${new Date().getFullYear()} S.P. Singh & Associates. All rights reserved.</p>
          </div>
        </div>
      `,
    };

    // Send both emails
    await transporter.sendMail(mailOptionsToFirm);
    await transporter.sendMail(mailOptionsToClient);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}