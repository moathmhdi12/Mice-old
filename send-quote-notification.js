import { base44 } from "@base44/sdk";

export default async function SendQuoteNotification(req, res) {
  try {
    const { quoteId, name, email, phone, project_type, budget, message, location } = req.body;

    // Company email and phone
    const companyEmail = "info@mic-nsw.com.au";
    const companyPhone = "+61470640083";

    // Create email content
    const emailBody = `
      <h2>New Quote Request from MIC NSW</h2>
      <p><strong>Customer Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Project Type:</strong> ${project_type}</p>
      <p><strong>Budget Range:</strong> ${budget}</p>
      <p><strong>Project Details:</strong></p>
      <p>${message}</p>
      <hr>
      <p><small>Received at: ${new Date().toLocaleString()}</small></p>
    `;

    // Send email notification
    await base44.integrations.Core.SendEmail({
      to: companyEmail,
      subject: `New Quote Request from ${name}`,
      body: emailBody,
      from_name: "MIC NSW - Quote Request Form",
    });

    // Send WhatsApp message
    const whatsappMessage = `
      🔔 New Quote Request!\n
      👤 ${name}\n
      📧 ${email}\n
      📱 ${phone}\n
      📍 ${location}\n
      🏠 Project Type: ${project_type}\n
      💰 Budget: ${budget}\n
      💬 ${message}
    `;

    // Log WhatsApp message for external notification services
    console.log("WhatsApp Message:", whatsappMessage);

    res.status(200).json({
      success: true,
      message: "Quote notification sent successfully",
    });
  } catch (error) {
    console.error("Error sending notification:", error);
    res.status(500).json({
      success: false,
      error: "Failed to send notification",
    });
  }
}