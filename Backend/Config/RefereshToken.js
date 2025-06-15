// utils/googleTokenUtils.js
const axios = require('axios');

const refreshAccessToken = async (refreshToken) => {
  try {
    const response = await axios.post('https://oauth2.googleapis.com/token', null, {
      params: {
        client_id: process.env.GOOGLE_CLIENT_ID,  // Changed from hardcoded value
        client_secret: process.env.GOOGLE_CLIENT_SECRET,  // Changed from hardcoded value
        refresh_token: refreshToken,
        grant_type: 'refresh_token'
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    return {
      accessToken: response.data.access_token,
      expiresIn: response.data.expires_in
    };
  } catch (error) {
    console.error('Error refreshing access token:', error.response?.data || error.message);
    throw new Error('Could not refresh access token');
  }
};

module.exports = { refreshAccessToken };
