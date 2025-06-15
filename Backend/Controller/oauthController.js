const passport = require('passport');
const { User } = require('../Model/user');
const jwt = require('jsonwebtoken');
const { sendAccountCreationEmail } = require('../Mail/AccountCreationMail'); // Import the email function

// Google OAuth callback handler
// Google OAuth callback handler
exports.googleAuthCallback = async (req, res) => {
    try {
        const { email, name, googleId, accessToken, refreshToken,picture } = req.user;
        const selectedRole = req.query.role; // optional, if used

        let user = await User.findOne({ email });

        if (user) {
            // Update tokens in case they've changed
            user.accessToken = accessToken;
            user.refreshToken = refreshToken;
            await user.save();

            const token = jwt.sign(
                { _id: user._id, role: user.role },
                'jwtPrivateKey',
                { expiresIn: '24h' }
            );
            return res.redirect(`http://localhost:5000/CampusConnect/succesful`);
        }

        const newUser = new User({
            name,
            email,
            googleId,
            role: "HR", // or selectedRole if dynamic
            isVerified: true,
            accessToken,
            refreshToken,
            picture, // Store the profile picture URL
        });

        await newUser.save();

        const token = jwt.sign(
            { _id: newUser._id, role: newUser.role },
            'jwtPrivateKey',
            { expiresIn: '24h' }
        );

        await sendAccountCreationEmail(newUser); // Optional email step
        res.send(`<p>New user created! Token is: ${token}</p>`);

    } catch (error) {
        console.error('Google auth callback error:', error);
        return res.redirect(`${process.env.FRONTEND_URL}/auth/error`);
    }
};
