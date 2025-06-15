const mongoose = require('mongoose');
const Joi = require('joi');
const {User} = require('../Model/user');
const JoiObjectID = require('joi-objectid')(Joi);

const studentprofileSchema = new mongoose.Schema({
    student:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        
      },
    collegeName: {
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    
    course:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    branch:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    year:{
        type: String,
        required: true,
        min : 1,
        max : 255
    },
    collegeId:{
        type: String,
        required: true,
        min : 1,
        max : 255
    },
    cgpa:{
        type: Number,
        required: true,
        min : 0,
        max : 10
    },
    skills:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    achievements:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    projects:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    internships:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    certifications:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    resume:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    LinkedinURL:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
    GithubURL:{
        type: String,
        required: true,
        min : 3,
        max : 255
    },
});
const StudentProfile = mongoose.model('StudentProfile', studentprofileSchema);

function validateStudentProfile(studentprofile) {
    const schema = Joi.object({
       
        collegeName: Joi.string().min(3).max(255).required(),
        course: Joi.string().min(3).max(255).required(),
        branch: Joi.string().min(3).max(255).required(),
        year: Joi.string().min(1).max(255).required(),
        collegeId: Joi.string().min(1).max(255).required(),
        cgpa: Joi.number().min(0).max(10).required(),
        skills: Joi.string().min(3).max(255).required(),
        achievements: Joi.string().min(3).max(255).required(),
        projects: Joi.string().min(3).max(255).required(),
        internships: Joi.string().min(3).max(255).required(),
        certifications: Joi.string().min(3).max(255).required(),
        resume: Joi.string().min(3).max(255).required(),
        LinkedinURL: Joi.string().min(3).max(255).required(),
        GithubURL: Joi.string().min(3).max(255).required(),
        phone: Joi.string().trim()
            .pattern(/^\d{10}$/)
            .required()
            .messages({
              'string.pattern.base': 'Phone number must be exactly 10 digits.',
              'string.empty': 'Phone number is required.'
            })
    });
    return schema.validate(studentprofile);
}

module.exports = {
    StudentProfile,
    validateStudentProfile
}