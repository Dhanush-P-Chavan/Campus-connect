const express = require('express');
const { User, validateUser, loginValidation } = require('../Model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const {sendAccountCreationEmail} = require('../Mail/AccountCreationMail'); // Import the email function


exports.register = async (req, res) => {
    const { name, email, password,  role } = req.body;
    
    try {
        // Validate the user input
        const { error } = validateUser(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        // Check if the user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).send('User already registered.');

        

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create a new user
        user = new User({
            name,
            email,
            password: hashedPassword,
            
            role,
            isVerified: false,
        });

        await user.save();

        // Generate an authentication token
        const token = jwt.sign(
            { _id: user._id, role: user.role }, // Include role in the payload
            'jwtPrivateKey',
            { expiresIn: '24h' }
        );

        res.header('x-auth-token', token).send({
            _id: user._id,
            name: user.name,
            email: user.email,
        
            role: user.role,
            isVerified: user.isVerified,
        });
        await sendAccountCreationEmail(user); // Send the email after user creation
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Validate the user input
        const { error } = loginValidation(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        // Check if the user exists
        const user = await User.findOne({ email });
        if (!user) return res.status(400).send('Invalid email or password.');

        // Check if the password is correct
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).send('Invalid email or password.');

        // Generate an authentication token
        const token = jwt.sign(
            { _id: user._id, role: user.role }, // Include role in the payload
            'jwtPrivateKey',
            { expiresIn: '24h' }
        );

        res.header('x-auth-token', token).send({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            isVerified: user.isVerified,
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}
module.exports = {
    register: exports.register,
    login: exports.login,
};