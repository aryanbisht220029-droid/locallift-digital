import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const { websiteUrl, email } = await request.json();

        // Create mailto link that will open user's email client
        // In production, you would integrate with an email service like SendGrid, Resend, or AWS SES
        const subject = encodeURIComponent('Free Website Review Request');
        const body = encodeURIComponent(
            `New free website review request:\n\nWebsite URL: ${websiteUrl}\nClient Email: ${email}\n\nPlease review this request and respond accordingly.`
        );

        // For now, return success - user can set up email service later
        // You can also use services like Resend, SendGrid, or Nodemailer
        console.log('Review request received:', { websiteUrl, email });

        return NextResponse.json({
            success: true,
            message: 'Request received! Check your email client.',
            mailtoLink: `mailto:contactlocalliftdigital@gmail.com?subject=${subject}&body=${body}`
        });
    } catch (error) {
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
