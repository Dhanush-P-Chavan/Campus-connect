# CampusConnect

A comprehensive platform connecting students with HR professionals for job opportunities and career development.

## Features

- **User Authentication**: OAuth integration with Google for secure login
- **Role-based Access**: Separate interfaces for Students and HR professionals
- **Job Postings**: HR can post job opportunities, students can apply
- **Meeting Scheduling**: Integrated Google Calendar for interview scheduling
- **Application Management**: Track job applications and their status
- **Email Notifications**: Automated emails for account creation and updates

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Passport.js for OAuth
- Google APIs (Calendar, OAuth)
- JWT for authentication
- Nodemailer for email services

### Frontend
- React.js (assumed)
- Modern JavaScript (ES6+)

## Project Structure

```
CampusConnect/
├── Backend/
│   ├── Controller/
│   │   ├── registration.js
│   │   ├── oauthController.js
│   │   └── MeetingController.js
│   ├── Model/
│   │   ├── user.js
│   │   └── HRmeetingSchedule.js
│   ├── Router/
│   │   └── index.js
│   ├── Mail/
│   │   └── AccountCreationMail.js
│   ├── GoogleMeeting/
│   ├── server.js
│   └── .env
├── Frontend/
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Google Cloud Console project with OAuth2 credentials

### Backend Setup

1. Navigate to the Backend directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/CampusConnect/auth/google/callback
   BACKEND_URL=http://localhost:3000
   FRONTEND_URL=http://localhost:5173
   JWT_SECRET=your_jwt_secret
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `GET /CampusConnect/auth/google` - Initiate Google OAuth
- `GET /CampusConnect/auth/google/callback` - OAuth callback
- `POST /CampusConnect/register` - User registration

### Job Management
- `POST /CampusConnect/hr/jobposting` - Create job posting (HR only)
- `GET /CampusConnect/student/jobposting` - Get applied jobs (Student only)
- `POST /CampusConnect/student/jobposting/apply/:jobPostingId` - Apply for job

### Meeting Management
- `POST /CampusConnect/hr/scheduleMeeting` - Schedule meeting (HR only)
- `POST /CampusConnect/hr/updateMeeting` - Update meeting (HR only)
- `POST /CampusConnect/hr/deleteMeeting` - Delete meeting (HR only)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.

## Security

⚠️ Ensure you never commit API keys or credentials. Store all secrets in a `.env` file and keep it in `.gitignore`. Use placeholder values in any shared `.env.example`.# CampusConnect_recruitment_software

readme updated
