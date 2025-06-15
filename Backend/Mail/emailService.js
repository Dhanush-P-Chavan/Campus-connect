
// In emailService.js
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    service: "gmail", // or your SMTP service
    auth: {
        user: process.env.EMAIL_USER, // your email
        pass: process.env.EMAIL_PASS // Trim any whitespace from the password
    }
});

// Verify transporter configuration
transporter.verify(function(error, success) {
    if (error) {
        console.error('Email configuration error:', error);
    } else {
        console.log('Email server is ready to send messages');
    }
});

const sendEmailToAllUsers = async (users, jobPosting) => {
    console.log("Starting to send emails...");
    console.log("Number of users to email:", users.length);
    
    for (const user of users) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "🚀 New Job Opportunity: " + jobPosting.jobTitle + " at " + jobPosting.companyName,
            html: `
                <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
                    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 30px;">
                        <h2 style="color: #2b7cff;">📢 ${jobPosting.companyName} is Hiring!</h2>
                        
                        <p style="font-size: 16px; color: #333;"><strong>🧑‍💼 Job Title:</strong> ${jobPosting.jobTitle}</p>
                        <p style="font-size: 16px; color: #333;"><strong>📝 Description:</strong> ${jobPosting.jobDescription}</p>
                        <p style="font-size: 16px; color: #333;"><strong>📍 Location:</strong> ${jobPosting.jobLocation}</p>
                        <p style="font-size: 16px; color: #333;"><strong>🧠 Skills Required:</strong> ${jobPosting.skillsRequired}</p>
                        <p style="font-size: 16px; color: #333;"><strong>🎓 CGPA Required:</strong> ${jobPosting.cgpa}</p>
                        <p style="font-size: 16px; color: #333;"><strong>🗓️ Deadline:</strong> ${new Date(jobPosting.deadline).toLocaleDateString()}</p>
                        <p style="font-size: 16px; color: #333;"><strong>💼 Positions Available:</strong> ${jobPosting.NumberOfPositions}</p>
                        <p style="font-size: 16px; color: #333;"><strong>💰 Salary:</strong> ₹${jobPosting.salary.toLocaleString()}</p>
                        
                        <div style="margin-top: 30px; text-align: center;">
                            <a href="https://campusconnect.example.com/apply" style="background-color: #2b7cff; color: #fff; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold;">Apply Now</a>
                        </div>

                        <p style="margin-top: 30px; font-size: 14px; color: #888;">This is an automated message from CampusConnect. Please do not reply.</p>
                    </div>
                </div>
            `
        };

        try {
            const info = await transporter.sendMail(mailOptions);
            console.log(`Mail sent successfully to ${user.email}. Message ID: ${info.messageId}`);
        } catch (error) {
            console.error(`Error sending to ${user.email}:`, error.message);
            console.error('Full error details:', error);
        }
    }
};


const sendEmailAfterApplyingForJob = async (user, jobPosting) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: `Application Received: ${jobPosting.jobTitle} at ${jobPosting.companyName}`,
        html: `
            <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
                <div style="max-width: 600px; margin: auto; background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h2 style="text-align: center; color: #4CAF50;">Application Confirmation</h2>
                    <p>Hi <strong>${user.name}</strong>,</p>
                    <p>Thank you for applying for the <strong>${jobPosting.jobTitle}</strong> position at <strong>${jobPosting.companyName}</strong>. Here are the job details:</p>

                    <table style="width: 100%; margin-top: 15px; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Job Title:</td>
                            <td style="padding: 8px;">${jobPosting.jobTitle}</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 8px; font-weight: bold;">Location:</td>
                            <td style="padding: 8px;">${jobPosting.jobLocation}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Skills Required:</td>
                            <td style="padding: 8px;">${jobPosting.skillsRequired}</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 8px; font-weight: bold;">Salary:</td>
                            <td style="padding: 8px;">₹${jobPosting.salary.toLocaleString()}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">CGPA Required:</td>
                            <td style="padding: 8px;">${jobPosting.cgpa}+</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 8px; font-weight: bold;">Number of Positions:</td>
                            <td style="padding: 8px;">${jobPosting.NumberOfPositions}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Deadline:</td>
                            <td style="padding: 8px;">${new Date(jobPosting.deadline).toLocaleDateString()}</td>
                        </tr>
                    </table>

                    <p style="margin-top: 20px;">You will be contacted shortly if shortlisted. Keep an eye on your inbox!</p>
                    <p style="color: #888;">This is an automated email, please do not reply.</p>

                    <hr style="margin: 30px 0;">
                    <p style="font-size: 14px; color: #999; text-align: center;">CampusConnect © 2025</p>
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Confirmation email sent to ${user.email}`);
    } catch (error) {
        console.error(`Failed to send confirmation email to ${user.email}:`, error.message);
    }
};
const sendEmailAfterWithdrawingFromJob = async (user, jobPosting) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: `Application Withdrawn: ${jobPosting.jobTitle} at ${jobPosting.companyName}`,
        html: `
            <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
                <div style="max-width: 600px; margin: auto; background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h2 style="text-align: center; color: #E53935;">Application Withdrawn</h2>
                    <p>Hi <strong>${user.name}</strong>,</p>
                    <p>You have successfully withdrawn your application for the position of <strong>${jobPosting.jobTitle}</strong> at <strong>${jobPosting.companyName}</strong>.</p>

                    <table style="width: 100%; margin-top: 15px; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Job Title:</td>
                            <td style="padding: 8px;">${jobPosting.jobTitle}</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 8px; font-weight: bold;">Location:</td>
                            <td style="padding: 8px;">${jobPosting.jobLocation}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; font-weight: bold;">Company:</td>
                            <td style="padding: 8px;">${jobPosting.companyName}</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 8px; font-weight: bold;">Deadline:</td>
                            <td style="padding: 8px;">${new Date(jobPosting.deadline).toLocaleDateString()}</td>
                        </tr>
                    </table>

                    <p style="margin-top: 20px;">If this was done by mistake, you may reapply as long as the deadline hasn't passed.</p>
                    <p style="color: #888;">This is an automated email, please do not reply.</p>

                    <hr style="margin: 30px 0;">
                    <p style="font-size: 14px; color: #999; text-align: center;">CampusConnect © 2025</p>
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Withdrawal email sent to ${user.email}`);
    } catch (error) {
        console.error(`Failed to send withdrawal email to ${user.email}:`, error.message);
    }
};


module.exports = { sendEmailToAllUsers, sendEmailAfterApplyingForJob,sendEmailAfterWithdrawingFromJob,transporter };
