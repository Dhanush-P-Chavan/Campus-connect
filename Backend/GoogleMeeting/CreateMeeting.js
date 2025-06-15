const { google } = require('googleapis');

exports.createMeeting = async (accessToken, studentEmail, starttime, endtime, summary, description) => {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken }); // Use parameter, not hardcoded

    const calendar = google.calendar({ version: 'v3', auth });


    const event = {
        summary: summary,
        description: description,
        start: {
            dateTime: starttime,
            timeZone: 'Asia/Kolkata',
        },
        end: {
            dateTime: endtime,
            timeZone: 'Asia/Kolkata',
        },
        attendees: [{ email: studentEmail }],


        conferenceData: {
            createRequest: {
                requestId: 'meet-' + new Date().getTime(),
                conferenceSolutionKey: {
                    type: 'hangoutsMeet',
                },
            },
        },
    };

    try {
        const response = await calendar.events.insert({
            calendarId: 'primary',
            resource: event,
            conferenceDataVersion: 1,
            sendUpdates: 'all',
        });

        const meetingLink = response.data.hangoutLink;
        const eventId = response.data.id;

        console.log('✅ Meeting created:');
        console.log('📅 Event ID:', eventId);
        console.log('🔗 Meet Link:', meetingLink);

        return { meetingLink, eventId };
    } catch (error) {
        console.error('❌ Error creating meeting:', error);
        throw error;
    }
};
