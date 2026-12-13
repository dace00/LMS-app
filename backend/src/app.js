const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const router = require('./routes/student_route.js');
require('dotenv').config();

const app = express();
// Render always sets RENDER=true
const isProduction = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';

// Allowed frontends: local dev plus FRONTEND_URL (comma-separated) from the environment
const allowedOrigins = ['http://localhost:5173',
    ...(process.env.FRONTEND_URL || '').split(',').map(o => o.trim().replace(/\/$/, '')).filter(Boolean)];

// Render sits behind a proxy; needed so secure cookies work
app.set('trust proxy', 1);

app.use(cors({
        origin: allowedOrigins,
    credentials: true
    }
));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        // Frontend and backend are on different domains in production, so the cookie must be cross-site
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 1000 * 60 * 60 * 24
    }
}))
app.use(express.urlencoded({ extended: true }));

//Routes
app.use('/', require('./routes/authRoutes.js'));
app.use('/', require('./routes/student_route.js'));
app.use('/', require('./routes/teacher_route.js'));
app.use('/', require('./routes/task_route.js'));
app.use('/', require('./routes/home_route.js'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/taskFiles', express.static(path.join(__dirname, 'taskUploads')));
app.use('/submitUploads', express.static(path.join(__dirname, 'submitUploads')));
//--------------------------------------------------------------------------------

app.get('/', (req, res) => {
    res.json({message: "Connected successfully"});
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})
