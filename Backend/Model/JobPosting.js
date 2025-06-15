const mongoose = require('mongoose');
const Joi = require('joi');
const JoiObjectID = require('joi-objectid')(Joi);
const {HRprofile} = require('./HRprofile'); // Import HRprofile model for reference


const jobPostingSchema = new mongoose.Schema({
    HR: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'HRprofile',
        required: true
    },
    jobTitle: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    jobDescription: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    jobLocation: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    skillsRequired:{
        type:String,
        required:true,
        min : 3,
        max : 255
    },
    salary:{
        type:Number,
        required:true,
    },
    datePosted:{
        type:String,
        required:true
    },
    deadline:{
        type:String,
        required:true
    },
    cgpa:{
        type:Number,
        required:true,
        min : 0,
        max : 10
    },
    NumberOfPositions:{
        type:Number,
        required:true
    },
    companyName: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
});

const JobPosting = mongoose.model('JobPosting', jobPostingSchema);

function validateJobPosting(jobPosting) {
    const schema = Joi.object({
       // HR: JoiObjectID().required(), // Validate HR as an ObjectId
        jobTitle: Joi.string().min(3).max(255).required(),
        jobDescription: Joi.string().min(3).max(255).required(),
        jobLocation: Joi.string().min(3).max(255).required(),
        skillsRequired: Joi.string().min(3).max(255).required(),
        salary: Joi.number().required(),
        datePosted: Joi.string().required(),
        deadline: Joi.string().required(),
        cgpa: Joi.number().min(0).max(10).required(),
        NumberOfPositions: Joi.number().required(),
        companyName: Joi.string().min(3).max(255).required()
    });
    return schema.validate(jobPosting);
}

module.exports = {
    JobPosting,
    validateJobPosting
};