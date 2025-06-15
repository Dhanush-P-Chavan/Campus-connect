const mongoose = require('mongoose');
const Joi = require("joi");
const JoiObjectID = require("joi-objectid")(Joi);
const {User} = require('../Model/user');


const hrmeetingScheduleSchema = new mongoose.Schema({
    hr: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    student:
     {
         type: mongoose.Schema.Types.ObjectId, ref: 'User' ,
         required:true
        },

    
    eventId:{
        type: String,
        required: true,
        trim: true,
    },
    status:{
        type: String,
        enum : ['scheduled','completed','cancelled'],
        default : 'scheduled'
    }
});

const HRmeetingSchedule = mongoose.model('HRmeetingSchedule', hrmeetingScheduleSchema);
exports.HRmeetingSchedule = HRmeetingSchedule;