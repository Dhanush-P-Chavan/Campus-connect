const {google} = require('googleapis');
const {OAuth2} = google.auth;
const {User} = require('../Model/user');
const {HRmeetingSchedule} = require('../Model/HRmeetingSchedule');

exports.deleteMeeting = async (accessToken, eventId) => {
    const event = await HRmeetingSchedule.findOne({eventId: eventId});
    if (!event) {
        throw new Error('Event not found');
    }
    const auth = new OAuth2();
    auth.setCredentials({ access_token: accessToken });

    const calendar = google.calendar({ version: 'v3', auth });

    try {

        const eventDetails = await calendar.events.get({
            calendarId: 'primary',
            eventId: eventId,
        });
        console.log('Attendees:', eventDetails.data.attendees);

        await calendar.events.delete({
            calendarId: 'primary',
            eventId: eventId,
            sendUpdates: 'all',
        });
        console.log('✅ Meeting deleted successfully');
        const deletedEvent = await HRmeetingSchedule.deleteOne({eventId: eventId});
        
    } catch (error) {
        console.error('❌ Error deleting meeting:', error);
        throw error;
    }
}