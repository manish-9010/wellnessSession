const express = require('express');
const Session = require('../models/Session');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// Get public sessions
router.get('/', async (req, res) => {
    const sessions = await Session.find({ status: 'published' });
    res.json(sessions);
});

// Get user's sessions
router.get('/my-sessions', auth, async (req, res) => {
    const sessions = await Session.find({ user_id: req.user.id });
    res.json(sessions);
});

// Get single session
router.get('/my-sessions/:id', auth, async (req, res) => {
    const session = await Session.findOne({ _id: req.params.id, user_id: req.user.id });
    res.json(session);
});

// Save or update draft
router.post('/my-sessions/save-draft', auth, async (req, res) => {
    const { id, title, tags, json_file_url } = req.body;
    const data = { title, tags, json_file_url, status: 'draft', user_id: req.user.id, updated_at: new Date() };

    let session;
    if (id) {
        session = await Session.findOneAndUpdate({ _id: id, user_id: req.user.id }, data, { new: true });
    } else {
        session = await new Session(data).save();
    }

    res.json(session);
});

// Publish session
router.post('/my-sessions/publish', auth, async (req, res) => {
    const { id } = req.body;
    const session = await Session.findOneAndUpdate({ _id: id, user_id: req.user.id }, { status: 'published' }, { new: true });
    res.json(session);
});

module.exports = router;