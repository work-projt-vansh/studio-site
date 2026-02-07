import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, projectType, budget, timeline, message } = body

    // Validate required fields
    if (!name || !email || !phone || !projectType || !budget || !timeline || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Here you would typically:
    // 1. Send email notification using a service like SendGrid, Resend, or Nodemailer
    // 2. Save to database (Prisma, MongoDB, etc.)
    // 3. Send auto-response to user
    // 4. Notify team via Slack/Discord
    
    // Example email service integration (commented out):
    /*
    import { Resend } from 'resend'
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    // Send to studio
    await resend.emails.send({
      from: 'PixelNest Studio <noreply@pixelneststudio.com>',
      to: 'studio.pixelnest@gmail.com',
      subject: `New Project Inquiry from ${name}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Timeline:</strong> ${timeline}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
      `,
    })

    // Send auto-response to user
    await resend.emails.send({
      from: 'PixelNest Studio <hello@pixelneststudio.com>',
      to: email,
      subject: "We've Received Your Project Inquiry - PixelNest Studio",
      html: `
        <h2>Hi ${name},</h2>
        <p>Thank you for reaching out to PixelNest Studio! We're excited to learn about your project.</p>
        <h3>We've received your inquiry with the following details:</h3>
        <ul>
          <li><strong>Project Type:</strong> ${projectType}</li>
          <li><strong>Budget Range:</strong> ${budget}</li>
          <li><strong>Timeline:</strong> ${timeline}</li>
        </ul>
        <h3>What Happens Next?</h3>
        <ol>
          <li><strong>Within 24 hours:</strong> Our team will review your requirements</li>
          <li><strong>Within 48 hours:</strong> You'll receive a detailed proposal</li>
          <li><strong>Next Steps:</strong> We'll schedule a free consultation call</li>
        </ol>
        <p>Quick Questions? WhatsApp us: +91 8791724170</p>
        <p>Best regards,<br/>The PixelNest Team</p>
      `,
    })
    */

    // For now, just log the submission
    console.log('Contact form submission:', {
      name,
      email,
      phone,
      projectType,
      budget,
      timeline,
      message,
    })

    return NextResponse.json(
      { 
        success: true,
        message: 'Thank you for your inquiry! We\'ll get back to you within 24 hours.'
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again or contact us directly.' },
      { status: 500 }
    )
  }
}
