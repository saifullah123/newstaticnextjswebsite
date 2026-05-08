import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message, productId, productName } = body;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Net Gate Inquiry: ${productName || 'New Message'}`,
      text: `
        New Inquiry Received:
        ---------------------
        Name: ${name}
        Email: ${email}
        Product: ${productName || 'N/A'} (REF: ${productId || 'N/A'})
        
        Message:
        ${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Inquiry sent successfully' });
  } catch (error) {
    console.error('Email Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send inquiry' }, { status: 500 });
  }
}
