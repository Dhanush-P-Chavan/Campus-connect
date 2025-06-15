const {transporter} = require('../Mail/emailService');
const { User } = require('../Model/user');


exports.sendAccountCreationEmail = async (user) => {
    try {
        const mailOptions = {
            from: `CampusConnect <${process.env.EMAIL}>`,
            to: user.email,
            subject: '🎉 Welcome to CampusConnect!',
            text: `Hello ${user.name},\n\nWe're thrilled to have you on board! Your CampusConnect account has been successfully created.\n\nStart exploring opportunities and connecting with peers right away.\n\nBest wishes,\nThe CampusConnect Team`,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 30px;">
                    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 10px; padding: 30px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);">
                        <h2 style="color: #2b6777;">🎉 Welcome to CampusConnect, ${user.name}!</h2>
                        <p style="font-size: 16px; color: #555;">We're thrilled to have you as part of our growing community. Your account has been successfully created and you're now ready to explore job opportunities, connect with HRs, and grow your career!</p>
                        
                        <p style="font-size: 16px; color: #555;">Start by logging in to your dashboard and updating your profile to get noticed by top recruiters.</p>

                        <div style="text-align: center; margin: 30px 0;">
                            <a href="${process.env.FRONTEND_URL}" style="background-color: #2b6777; color: #fff; padding: 12px 24px; border-radius: 5px; text-decoration: none; font-size: 16px;">Go to Dashboard</a>
                        </div>

                        <p style="font-size: 14px; color: #888;">If you did not sign up for CampusConnect, please ignore this email.</p>
                        <p style="font-size: 14px; color: #888;">— The CampusConnect Team</p>
                    </div>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Account creation email sent successfully!');
    } catch (error) {
        console.error('Error sending account creation email:', error);
    }
};

