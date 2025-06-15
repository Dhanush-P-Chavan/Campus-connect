const { transporter } = require('./emailService');

const sendStatusUpdateEmail = async (user, jobPosting, status) => {
    let subject = '';
    let messageBody = '';
    let color = '#2b7cff';

    switch (status.toLowerCase()) {
        case 'interviewed':
            subject = `Interview Update: ${jobPosting.jobTitle} at ${jobPosting.companyName}`;
            messageBody = `
                <p>Hi <strong>${user.name}</strong>,</p>
                <p>You have been <strong>interviewed</strong> for the <strong>${jobPosting.jobTitle}</strong> position at <strong>${jobPosting.companyName}</strong>.</p>
                <p>We will contact you shortly with further updates. Thank you for your time!</p>
            `;
            color = '#ff9800';
            break;

        case 'offered':
            subject = `🎉 Job Offer: ${jobPosting.jobTitle} at ${jobPosting.companyName}`;
            messageBody = `
                <p>Hi <strong>${user.name}</strong>,</p>
                <p>Congratulations! You've been <strong>offered</strong> the position of <strong>${jobPosting.jobTitle}</strong> at <strong>${jobPosting.companyName}</strong>.</p>
                <p>Kindly check your candidate portal for further instructions.</p>
            `;
            color = '#4CAF50';
            break;

        case 'rejected':
            subject = `Application Update: ${jobPosting.jobTitle} at ${jobPosting.companyName}`;
            messageBody = `
                <p>Hi <strong>${user.name}</strong>,</p>
                <p>We regret to inform you that your application for the <strong>${jobPosting.jobTitle}</strong> at <strong>${jobPosting.companyName}</strong> was not selected.</p>
                <p>We encourage you to apply for future opportunities.</p>
            `;
            color = '#E53935';
            break;

        default:
            console.error('Invalid status:', status);
            return;
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: subject,
        html: `
            <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
                <div style="max-width: 600px; margin: auto; background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h2 style="color: ${color}; text-align: center;">${subject}</h2>
                    ${messageBody}
                    <hr style="margin: 30px 0;">
                    <p style="font-size: 14px; color: #999; text-align: center;">CampusConnect © 2025</p>
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Status email (${status}) sent to ${user.email}`);
    } catch (error) {
        console.error(`Failed to send status update email to ${user.email}:`, error.message);
    }
};

module.exports = { sendStatusUpdateEmail };