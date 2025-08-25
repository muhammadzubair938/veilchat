import { Resend } from 'resend';

const resend = new Resend('re_Td9mKmNs_8cYrim2nU5P8JCTZ5wjLRyrm');

async function testEmail() {
  try {
    const response = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'muhammadzubair0098a@gmail.com',  // apni email yahan dal do
      subject: 'Test email from Resend API',
      text: 'Hello! This is a test email.',
    });
    console.log('Email sent successfully:', response);
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

testEmail();
