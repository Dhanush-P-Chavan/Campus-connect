const express = require('express');
const router = express.Router();
const {User} = require('../Model/user');
const {HRmeetingSchedule} = require('../Model/HRmeetingSchedule');
const {createMeeting} = require('../GoogleMeeting/CreateMeeting');
const {updateMeeting} = require('../GoogleMeeting/updateMeeting');
const{deleteMeeting} = require('../GoogleMeeting/deletemeeting');


exports.HRcreateMeeting = async (req, res) => {
    const{ studentEmail,starttime,endtime,summary,description } = req.body;
    if( !studentEmail || !starttime || !endtime || !summary || !description) {
        return res.status(400).send('All fields are required.');
    }
    const hrId = req.user._id; // HR's ID from the request
    const hr = await User.findById(hrId);
    if(!hr) return res.status(404).send('HR not found.');
    console.log(studentEmail);
    const student = await User.findOne({email: studentEmail});
    if(!student) return res.status(404).send('Student not found.');
    const access_token = hr.accessToken; // HR's access token
    if(!access_token) return res.status(400).send('HR access token not found.');
    console.log('HR Access Token:', access_token);
    

    try{
        const { meetingLink, eventId } = await createMeeting(access_token, studentEmail,starttime,endtime,summary,description);
        const meetingSchedule = new HRmeetingSchedule({
            hr: hrId,
            student: student._id,
            eventId: eventId,
            status: 'scheduled'
        });
        await meetingSchedule.save();
        res.status(200).send({meetingLink, eventId});
    }catch(err) {
        console.error(err);
        res.status(500).send('Error creating meeting.');
    }
}

exports.HRupdateMeeting = async (req, res) => {
    const { eventId, updates } = req.body;
    if (!eventId) {
        return res.status(400).send('Event ID is required.');
    }
    const hrId = req.user._id; // HR's ID from the request
    const hr = await User.findById(hrId);
    if(!hr) return res.status(404).send('HR not found.');
    const access_token = hr.accessToken; // HR's access token
    if(!access_token) return res.status(400).send('HR access token not found.');
    

    try {
        const updatedMeeting = await updateMeeting(access_token, eventId, updates);
        
        
        res.status(200).send(updatedMeeting);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating meeting.');
    }
}

exports.HRdeletemeeting = async (req, res) => {
    const{eventId} = req.body;
    if(!eventId) return res.status(400).send('Event ID is required.');
    const hrId = req.user._id; // HR's ID from the request
    const hr = await User.findById(hrId);
    if(!hr) return res.status(404).send('HR not found.');
    const access_token = hr.accessToken; // HR's access token
    if(!access_token) return res.status(400).send('HR access token not found.');
    try {
        const deletedMeeting = await deleteMeeting(access_token, eventId);
       
        
        res.status(200).send('Meeting deleted successfully.');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting meeting.');
    }
}
