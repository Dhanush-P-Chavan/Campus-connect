const mongoose = require("mongoose");
const Joi = require("joi");
const JoiObjectID = require("joi-objectid")(Joi);
const { User } = require("./user"); // Import User model for reference
const {JobPosting} = require("./JobPosting"); // Import JobPosting model for 


const AppliedJobSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    jobPosting: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "JobPosting",
        required: true,
    },
    status: {
        type: String,
        enum: ["applied", "interviewed", "offered", "rejected"],
        default: "applied",
    },
    appliedDate: {
        type: Date,
        default: Date.now,
    },
});
const AppliedJob = mongoose.model("AppliedJob", AppliedJobSchema);

function validateAppliedJob(appliedJob) {
    const schema = Joi.object({
        student: JoiObjectID().required(),
        jobPosting: JoiObjectID().required(),
        status: Joi.string()
            .valid("applied", "interviewed", "offered", "rejected")
            .default("applied"),
    });
    return schema.validate(appliedJob);
}

module.exports = {
    AppliedJob,
    validateAppliedJob
}