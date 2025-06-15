const express = require('express');
const mongoose = require('mongoose');
const{StudentProfile, validateStudentProfile} = require('../Model/studentprofile');


exports.createStudentProfile = async (req, res) => {
    const {  collegeName,course,branch, year, collegeId, cgpa, skills, achievements, projects, internships, certifications, resume,LinkedinURL,GithubURL } = req.body;

    try {
        // Validate the student profile input
        const { error } = validateStudentProfile(req.body);
        if (error) return res.status(400).send(error.details[0].message);
        console.log(req.user._id);

        const existingProfile = await StudentProfile.findOne({ student: req.user._id });
        if (existingProfile) return res.status(400).send('Student profile already exists.');

        // Create a new student profile
        const studentProfile = new StudentProfile({
            student: req.user._id, // from auth middleware
            collegeName,
            course,
            branch,
            year,
            collegeId,
            cgpa,
            skills,
            achievements,
            projects,
            internships,
            certifications,
            resume,
            LinkedinURL,
            GithubURL
        });

        await studentProfile.save();

        res.status(201).send(studentProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}

exports.getStudentProfile = async (req, res) => {
    try {
        const studentProfile = await StudentProfile.findOne({ student: req.user._id });
        if (!studentProfile) return res.status(404).send('Student profile not found.');

        res.send(studentProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}
exports.updateStudentProfile = async (req, res) => {
    const { branch, year, collegeId, cgpa, skills, achievements, projects, internships, certifications, resume } = req.body;

    try {
        // Validate the student profile input
        const { error } = validateStudentProfile(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        const studentProfile = await StudentProfile.findOneAndUpdate(
            { student: req.user._id },
            {
                branch,
                year,
                collegeId,
                cgpa,
                skills,
                achievements,
                projects,
                internships,
                certifications,
                resume
            },
            { new: true }
        );

        if (!studentProfile) return res.status(404).send('Student profile not found.');

        res.send(studentProfile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
}