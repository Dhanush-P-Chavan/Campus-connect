const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// Ideally store these in environment variables for security
require('dotenv').config();

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,      // Line 8 - Good!
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,  // Line 9 - Good!
    callbackURL: process.env.GOOGLE_CALLBACK_URL
},
async (accessToken, refreshToken, profile, done) => {
    try {
        const { id, displayName, emails } = profile;
        const email = emails[0].value;
        const picture = profile.photos[0].value;

        // Store tokens along with user info
        return done(null, {
            email,
            name: displayName,
            googleId: id,
            accessToken,
            refreshToken,
            picture,
        });
    } catch (error) {
        return done(error, null);
    }
}));

passport.serializeUser((user, done) => {
    done(null, user);
});

passport.deserializeUser((user, done) => {
    done(null, user);
});
