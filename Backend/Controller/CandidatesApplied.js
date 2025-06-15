const express = require('express');
const mongoose = require('mongoose');
const { AppliedJob } = require('../Model/AppliedJob');
const { JobPosting } = require('../Model/JobPosting');
const {sendStatusUpdateEmail} = require('../Mail/StatusEmailService');
const { User } = require('../Model/user'); // Import User model for reference


exports.getApplicantsForJob = async (req, res) => {
    const { jobPostingId } = req.params;

    try {
        const jobPosting = await JobPosting.findById(jobPostingId);
        if (!jobPosting) return res.status(404).send("Job posting not found.");

    const applicants = await AppliedJob.find({ jobPosting: jobPostingId })
    .populate({
        path: 'student',
        select: 'name email phone role' // Only these fields from student
    })
    .select('student status appliedDate'); // Keep status and appliedDate from AppliedJob
    if (!applicants || applicants.length === 0) return res.status(404).send("No applicants found for this job posting.");

        

// Transform to a cleaner response with both student details and application status
const candidateDetails = applicants.map(application => ({
    studentId: application.student._id,
    name: application.student.name,
    email: application.student.email,
    phone: application.student.phone,
    
    status: application.status,
    appliedDate: application.appliedDate
}));

res.send(candidateDetails);   
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}


exports.updateAppliedJobStatus = async (req, res) => {
    const { appliedJobId } = req.params;
    const { status } = req.body; // Expecting status to be passed in the request body

    try {
        const appliedJob = await AppliedJob.findById(appliedJobId);
        if (!appliedJob) return res.status(404).send("Applied job not found.");

        // Update the status of the applied job
        appliedJob.status = status;
        await appliedJob.save();
        console.log(appliedJob.student);
        const user = await User.findById(appliedJob.student);
        if (!user) return res.status(404).send("User not found.");
        const jobPosting = await JobPosting.findById(appliedJob.jobPosting);
        if (!jobPosting) return res.status(404).send("Job posting not found.");
        

        res.send(appliedJob);
        await sendStatusUpdateEmail(user, jobPosting, status); // Send email notification
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}