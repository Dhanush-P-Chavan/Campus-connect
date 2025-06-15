const express  = require("express");
const mongoose = require("mongoose");
const { AppliedJob, validateAppliedJob } = require("../Model/AppliedJob");
const { JobPosting } = require("../Model/JobPosting");
const { User } = require("../Model/user");
const{sendEmailAfterApplyingForJob,sendEmailAfterWithdrawingFromJob} = require("../Mail/emailService");


exports.applyForJob = async (req, res) => {
    const { jobPostingId } = req.params;
    
try{
    const jobPosting = await JobPosting.findById(jobPostingId);
    if (!jobPosting) return res.status(404).send("Job posting not found.");
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).send("User not found.");
    

    

    const appliedJob = new AppliedJob({
        student: req.user._id,
        jobPosting: jobPostingId,
        status: "applied",
    });
    await appliedJob.save();
    res.status(201).send(appliedJob);
    await sendEmailAfterApplyingForJob(user,jobPosting);
}catch(err){
    console.error(err.message);
    res.status(500).send("Server error");
}
}

exports.getAppliedJobs = async (req, res) => {
    try {
        const appliedJobs = await AppliedJob.find({ student: req.user._id })
            .populate("jobPosting")
            .populate("student", "-password");

        if (!appliedJobs || appliedJobs.length === 0) return res.status(404).send("No applied jobs found.");

        res.send(appliedJobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}


exports.removeAppliedJob = async (req, res) => {
    const { appliedJobId } = req.params;

    try {
        const appliedJob = await AppliedJob.findByIdAndDelete(appliedJobId);
        if (!appliedJob) return res.status(404).send("Applied job not found.");
        const jobPosting = await JobPosting.findById(appliedJob.jobPosting);
        if (!jobPosting) return res.status(404).send("Job posting not found.");
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).send("User not found.");

        res.send(appliedJob);
        await sendEmailAfterWithdrawingFromJob(user,jobPosting);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}
exports.getAppliedJobById = async (req, res) => {
    const { appliedJobId } = req.params;

    try {
        const appliedJob = await AppliedJob.findById(appliedJobId)
            .populate("jobPosting")
            .populate("student", "-password");

        if (!appliedJob) return res.status(404).send("Applied job not found.");

        res.send(appliedJob);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}


exports.getAppliedJobsByStatus = async (req, res) => {
    const { status } = req.params;

    try {
        const appliedJobs = await AppliedJob.find({ student: req.user._id, status })
            .populate("jobPosting")
            .populate("student", "-password");

        if (!appliedJobs || appliedJobs.length === 0) return res.status(404).send("No applied jobs found.");

        res.send(appliedJobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
}