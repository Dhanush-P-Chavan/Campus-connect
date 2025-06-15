const { google } = require('googleapis');
const { HRmeetingSchedule } = require('../Model/HRmeetingSchedule');
const { User } = require('../Model/user');

exports.updateMeeting = async(accessToken, eventId, updates = {})=> {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken }); // Use parameter

  const calendar = google.calendar({ version: 'v3', auth });
    const meetingdata = await HRmeetingSchedule.findOne({eventId: eventId});
  if(!meetingdata) return res.status(404).send('Meeting not found.');
  console.log(meetingdata.student.email);
  const student = await User.findById(meetingdata.student);
  if(!student) return res.status(404).send('Student not found.');
  console.log('Student:', student.email);

  const updatedEvent = {
    summary: updates.summary || 'Updated Meeting',
    description: updates.description || 'Updated description',
    start: {
      dateTime: updates.start || '2025-04-24T11:00:00+05:30',
      timeZone: 'Asia/Kolkata',
    },
    end: {
      dateTime: updates.end || '2025-04-24T11:30:00+05:30',
      timeZone: 'Asia/Kolkata',
    },
    attendees: updates.studentEmail|| [{ email: student.email }], // Updated to use the student's email
  };

  try {
    const response = await calendar.events.update({
      calendarId: 'primary',
      eventId: eventId,
      resource: updatedEvent,
      sendUpdates: 'all', // Sends updated email invites
    });

    console.log('Meeting updated:', response.data.htmlLink);
    return response.data;
  } catch (error) {
    console.error('Error updating meeting:', error);
  }
}