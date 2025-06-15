const mongoose = require('mongoose');
const Joi = require('joi');
const jwt = require('jsonwebtoken'); // Add JWT import

const uri = "mongodb+srv://koushikbs:koushik%40407@cluster1.2xhj5.mongodb.net/CampusConnect?retryWrites=true&w=majority&appName=Cluster1";

mongoose.connect(uri)
    .then(() => {
        console.log("Connected to the database!");
    })
    .catch(err => {
        console.log("Cannot connect to the database!", err);
        process.exit();
    });

const Userschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email:{
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
    password:{
    type: String,
    trim: true,
    minlenght: 8,
    maxlenght: 1024,
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    role:{
        type: String,
        enum: ['student', 'admin', 'HR'],
        required: true,
    },
    isVerified:{
        type: Boolean,
        default: false,
    },
    accessToken: {
       type: String
       },
    
    refreshToken: { 
      type: String },
    picture: {
        type: String,
        default: 'https://example.com/default-profile-pic.jpg' // Default profile picture URL
    }
    
    
});

// Create model directly with User name to avoid circular dependency
const User = mongoose.model('User', Userschema);

function generateAuthToken(user) {
    const token = jwt.sign({ _id: user._id }, "jwtPrivateKey"); // Changed JWT to jwt
    return token;
}

const passwordRule = Joi.string()
.min(8)
.required()
.custom((value, helpers) => {
  const upper = /[A-Z]/.test(value);
  const lower = /[a-z]/.test(value);
  const special = /[!@#$%^&*(),.?":{}|<>]/.test(value);

  if (!upper) {
    return helpers.message('Password must contain at least one uppercase letter.');
  }
  if (!lower) {
    return helpers.message('Password must contain at least one lowercase letter.');
  }
  if (!special) {
    return helpers.message('Password must contain at least one special character.');
  }

  return value;
})

const validateUser = (user) => {
    const schema = Joi.object({
        name: Joi.string().required().min(3).max(30),
        email: Joi.string().required().email(),
        password: passwordRule,
        role: Joi.string().valid('student', 'admin', 'HR').required(),
    });
    return schema.validate(user);
}

function loginValidation(user) {
    const schema = Joi.object({
        email: Joi.string().required().email(),
        password: passwordRule,
    });
    return schema.validate(user);
}

// Export User directly instead of through userModel variable
module.exports = {
  User,
  validateUser,
  generateAuthToken,
  loginValidation
};