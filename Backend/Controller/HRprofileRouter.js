const express = require('express');
const mongoose = require('mongoose');
const { HRprofile,
    validateHRprofile } = require('../Model/HRprofile');

exports.createHRProfile = async (req, res) => {
    const { companyName, companyMailID, companyDescription, companyLocation, phone } = req.body;

    // Validate the HR profile input - moved outside try/catch
    const { error } = validateHRprofile(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const existingProfile = await HRprofile.findOne({ HR: req.user._id });
        console.log(existingProfile);
        if (existingProfile) return res.status(400).send('HR profile already exists.');

        // Create a new HR profile
        const hrProfile = new HRprofile({
            HR: req.user._id,
            companyName,
            companyMailID,
            companyDescription,
            companyLocation,
            phone
        });

        await hrProfile.save();

        res.status(201).send(hrProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}

exports.getHRProfile = async (req, res) => {
    try {
        const hrProfile = await HRProfile.findOne({ hr: req.user._id });
        if (!hrProfile) return res.status(404).send('HR profile not found.');

        res.send(hrProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}

exports.updateHRProfile = async (req, res) => {
    const { companyName, companyMailID, companyDescription, companyLocation, phone } = req.body;

    try {
        // Validate the HR profile input
        const { error } = validateHRProfile(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        const hrProfile = await HRProfile.findOneAndUpdate(
            { hr: req.user._id },
            { companyName, companyMailID, companyDescription, companyLocation, phone },
            { new: true }
        );

        if (!hrProfile) return res.status(404).send('HR profile not found.');

        res.send(hrProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}

