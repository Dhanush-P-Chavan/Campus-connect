const mongoose = require('mongoose');
const Joi = require('joi');
const JoiObjectID = require('joi-objectid')(Joi);
const { User } = require('./user'); // Import User model for reference

const HRprofileSchema = new mongoose.Schema({

    HR: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    companyName: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    companyMailID:{
        type: String,
        required: true,
        min: 3,
        max: 255
    },

    companyDescription: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    companyLocation: {
        type: String,
        required: true,
        min: 3,
        max: 255
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        
      }
});

const HRprofile = mongoose.model('HRprofile', HRprofileSchema);

function validateHRprofile(HRprofile) {
    const schema = Joi.object({
        
        companyName: Joi.string().min(3).max(255).required(),
        companyMailID: Joi.string().min(3).max(255).required(),
        companyDescription: Joi.string().min(3).max(255).required(),
        companyLocation: Joi.string().min(3).max(255).required(),
        phone: Joi.string().trim()
            .pattern(/^\d{10}$/)
            .required()
            .messages({
              'string.pattern.base': 'Phone number must be exactly 10 digits.',
              'string.empty': 'Phone number is required.'
            }),
    });
    return schema.validate(HRprofile);
}

module.exports = {
    HRprofile,
    validateHRprofile
};