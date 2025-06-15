const express = require('express');
const mongoose = require('mongoose');
require("dotenv").config();
const passport = require('passport');
require('../Config/passport'); // path to the file where GoogleStrategy is defined

const router = require('../Router/index');  // 👈 Importing your single router
const app = express();
app.use(passport.initialize());

app.use(express.json());

app.use('/CampusConnect', router);  // 👈 Using your single router here

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));