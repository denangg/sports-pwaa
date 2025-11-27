const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const passport = require('passport');

// REGISTER
router.post('/register', async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ msg: 'Please enter all fields' });

try {
let user = await User.findOne({ username });
if (user) return res.status(400).json({ msg: 'User already exists' });

```
const hashed = await bcrypt.hash(password, 10);
user = new User({ username, password: hashed });
await user.save();

const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.json({ token });
```

} catch (err) {
res.status(500).json({ msg: err.message });
}
});

// LOGIN
router.post('/login', async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ msg: 'Please enter all fields' });

try {
const user = await User.findOne({ username });
if (!user) return res.status(400).json({ msg: 'User does not exist' });

```
const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.json({ token });
```

} catch (err) {
res.status(500).json({ msg: err.message });
}
});

// GOOGLE OAUTH (passport.js)
router.get('/google', passport.authenticate('google', { scope: ['profile'] }));

router.get(
'/google/callback',
passport.authenticate('google', { session: false, failureRedirect: '/' }),
(req, res) => {
// Generate JWT after successful Google login
const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.redirect(`${process.env.CLIENT_URL}/tasks?token=${token}`);
}
);

module.exports = router;
