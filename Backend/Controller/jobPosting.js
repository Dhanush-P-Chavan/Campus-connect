const express = require("express");
const mongoose = require("mongoose");
const { JobPosting, validateJobPosting } = require("../Model/JobPosting");
const { HRprofile } = require("../Model/HRprofile");
const {sendEmailToAllUsers} = require("../Mail/emailService");
const { User } = require("../Model/user");
const {StudentProfile} = require("../Model/studentprofile");



exports.createJobPosting = async (req, res) => {
    console.log("==== Entered createJobPosting ====");
    const {
        jobTitle,
        jobDescription,
        jobLocation,
        skillsRequired,
        salary,
        datePosted,
        deadline,
        cgpa,
        NumberOfPositions,
        companyName
      } = req.body;
      
    console.log("hello world");
    try {
        // Validate the job posting input
        const { error } = validateJobPosting(req.body);
        if (error) return res.status(400).send(error.details[0].message);
    
        // Check if HR profile exists
        const hrProfile = await HRprofile.findOne({ HR: req.user._id });
        if (!hrProfile) return res.status(400).send("HR profile not found.");
    
        // Create a new job posting
        const jobPosting = new JobPosting({
            HR: req.user._id,
            jobTitle,
            jobDescription,
            jobLocation,
            skillsRequired,
            salary,
            datePosted,
            deadline,
            cgpa,
            NumberOfPositions,
            companyName
        });
    
        await jobPosting.save();
        
        console.log("Finding students to send emails to...");
        const users = await User.find({ role: "student" });
        console.log("Number of students found:", users.length);
        
        if (!users || users.length === 0) {
            console.log("No students found in database");
            return res.status(404).send("No students found.");
        }
        res.status(201).send(jobPosting);
        console.log("Attempting to send emails...");
        await sendEmailToAllUsers(users, jobPosting);
        console.log("Email sending process completed");
        
        
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}

exports.getJobPostings = async (req, res) => {
    try {
        const jobPostings = await JobPosting.find({ HR: req.user._id });
        if (!jobPostings) return res.status(404).send("No job postings found.");
    
        res.send(jobPostings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}
exports.updateJobPosting = async (req, res) => {
    const {
        jobTitle,
        jobDescription,
        jobLocation,
        skillsRequired,
        salary,
        datePosted,
        deadline,
        cgpa,
        NumberOfPositions,
        companyName
      } = req.body;
    
    try {
        // Validate the job posting input
        const { error } = validateJobPosting(req.body);
        if (error) return res.status(400).send(error.details[0].message);
    
        // Check if HR profile exists
        const hrProfile = await HRprofile.findOne({ HR: req.user._id });
        if (!hrProfile) return res.status(400).send("HR profile not found.");
    
        // Update the job posting
        const jobPosting = await JobPosting.findOneAndUpdate(
            { HR: req.user._id },
            {
                jobTitle,
                jobDescription,
                jobLocation,
                skillsRequired,
                salary,
                datePosted,
                deadline,
                cgpa,
                NumberOfPositions,
                companyName
            },
            { new: true }
        );
    
        if (!jobPosting) return res.status(404).send("Job posting not found.");
    
        res.send(jobPosting);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}

exports.deleteJobPosting = async (req, res) => {
    try {
        // Check if HR profile exists
        const hrProfile = await HRprofile.findOne({ HR: req.user._id });
        if (!hrProfile) return res.status(400).send("HR profile not found.");
    
        // Delete the job posting
        const jobPosting = await JobPosting.findOneAndDelete({ HR: req.user._id });
    
        if (!jobPosting) return res.status(404).send("Job posting not found.");
    
        res.send(jobPosting);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}
exports.getJobPostingById = async (req, res) => {
    try {
        const jobPosting = await JobPosting.findById(req.params.id);
        if (!jobPosting) return res.status(404).send("Job posting not found.");
    
        res.send(jobPosting);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}

exports.getJobPostedByTime = async (req, res) => {
    try {
        const jobPostings = await JobPosting.find({ HR: req.user._id }).sort({ datePosted: -1 });
        if (!jobPostings) return res.status(404).send("No job postings found.");
    
        res.send(jobPostings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}

