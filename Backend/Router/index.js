const express = require('express');
const router = express.Router();
const {register,login} = require('../Controller/registration');
const authenticate = require('../Middleware/authenticate');
const authorizeRoles = require('../Middleware/authorizeRoles');
const { createStudentProfile, getStudentProfile, updateStudentProfile } = require('../Controller/studentprofileRouter');
const { createHRProfile, getHRProfile, updateHRProfile } = require('../Controller/HRprofileRouter');
const {createJobPosting,getJobPostings,updateJobPosting,deleteJobPosting,getJobPostingById,getJobPostedByTime} = require('../Controller/jobPosting');
const { applyForJob, getAppliedJobs, getAppliedJobsByStatus,removeAppliedJob,getAppliedJobById } = require('../Controller/AppliedJob');
const {getApplicantsForJob,updateAppliedJobStatus} = require('../Controller/CandidatesApplied');
const passport = require('passport');
const { googleAuthCallback } = require('../Controller/oauthController');
const {HRcreateMeeting,HRupdateMeeting,HRdeletemeeting} = require('../Controller/MeetingController');
const { auth } = require('googleapis/build/src/apis/abusiveexperiencereport');



//authentication and authorization endpoints
router.post('/register', register);
router.post('/login', login);

//student profile endpoints
router.post('/student/profile', authenticate, authorizeRoles('student'),  createStudentProfile);
router.get('/student/profile', authenticate, authorizeRoles('student'), getStudentProfile);
router.put('/student/profile', authenticate, authorizeRoles('student'),  updateStudentProfile);
//hr profile endpoints
router.post('/hr/profile', authenticate, authorizeRoles('HR'), createHRProfile);
router.get('/hr/profile', authenticate, authorizeRoles('HR'), getHRProfile);
router.put('/hr/profile', authenticate, authorizeRoles('HR'), updateHRProfile);
//job posting endpoints
router.post('/hr/jobposting', authenticate, authorizeRoles('HR'), createJobPosting);
router.get('/hr/jobposting', authenticate, authorizeRoles('HR'), getJobPostings);
router.put('/hr/jobposting/:id', authenticate, authorizeRoles('HR'), updateJobPosting);
router.delete('/hr/jobposting/:id', authenticate, authorizeRoles('HR'), deleteJobPosting);
router.get('/hr/jobposting/:id', authenticate, authorizeRoles('HR'), getJobPostingById);
router.get('/hr/jobposting', authenticate, authorizeRoles('HR'), getJobPostedByTime);

//applied job endpoints
router.post('/student/jobposting/apply/:jobPostingId', authenticate, authorizeRoles('student'), applyForJob);
router.get('/student/jobposting', authenticate, authorizeRoles('student'), getAppliedJobs); 
router.delete('/student/jobposting/:appliedJobId', authenticate, authorizeRoles('student'), removeAppliedJob);
router.get('/student/jobposting/status/:status', authenticate, authorizeRoles('student'), getAppliedJobsByStatus);
router.get('/student/jobposting/:appliedJobId', authenticate, authorizeRoles('student'), getAppliedJobById);


//hr applicants viewing endpoints
router.get('/hr/jobposting/:jobPostingId/applicants', authenticate, authorizeRoles('HR'), getApplicantsForJob);
router.put('/hr/jobposting/:appliedJobId/status', authenticate, authorizeRoles('HR'), updateAppliedJobStatus);

// OAuth routes
router.get('/auth/google',
  passport.authenticate('google', {
    scope: [
      'profile',
      'email',
      'https://www.googleapis.com/auth/calendar',
      'https://www.googleapis.com/auth/youtube.readonly',
      'https://www.googleapis.com/auth/contacts.readonly'
    ],
    accessType: 'offline',
    prompt: 'consent'
  })
);

router.get('/auth/google/callback',
  passport.authenticate('google', { session: false }),
  googleAuthCallback
);
router.get('/auth/login', (req, res) => {
    // Send an HTML link for Google login
    res.send('<a href="/CampusConnect/auth/google">Login using Google</a>');
});

router.get('/succesful', (req, res) => {
    // Handle successful login and redirect to the desired page
    res.send('<P>Login successful! You can now access your profile.</p>');
}); 

router.get('/selectrole',(req,res)=>{
  res.send('<select name="role"><option value="student">Student</option><option value="HR">HR</option></select><br><a href="/CampusConnect/auth/google">Login using Google</a>');
})


// scheduing meeting endpoints hr
router.post('/hr/scheduleMeeting',authenticate, authorizeRoles('HR'), HRcreateMeeting);
// Add this near the end of your router file before module.exports
router.post('/hr/updateMeeting', authenticate, authorizeRoles('HR'), HRupdateMeeting);
router.post('/hr/deleteMeeting', authenticate, authorizeRoles('HR'), HRdeletemeeting);

router.get('/test-route', (req, res) => {
  res.json({ message: 'Router is working!' });
});

module.exports = router;