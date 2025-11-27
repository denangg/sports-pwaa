require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const User = require('./models/User');
const Task = require('./models/Task');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(bodyParser.json());
app.use(passport.initialize());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Local auth routes
app.post('/api/auth/register', async (req,res)=>{
  try{
    const {username, password} = req.body;
    if(!username || !password) return res.status(400).json({msg:'Missing fields'});
    const exists = await User.findOne({username});
    if(exists) return res.status(400).json({msg:'User exists'});
    const hash = await bcrypt.hash(password, 10);
    const user = new User({username, password:hash});
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'});
    res.json({token, user:{id:user._id, username:user.username}});
  }catch(e){ console.error(e); res.status(500).json({msg:'Server error'}); }
});

app.post('/api/auth/login', async (req,res)=>{
  try{
    const {username,password} = req.body;
    const user = await User.findOne({username});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid credentials'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'});
    res.json({token, user:{id:user._id, username:user.username}});
  }catch(e){ console.error(e); res.status(500).json({msg:'Server error'}); }
});

// Passport Google OAuth
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL,
}, async (accessToken, refreshToken, profile, done) => {
  try{
    let user = await User.findOne({googleId: profile.id});
    if(!user){
      user = new User({username: profile.displayName, googleId: profile.id});
      await user.save();
    }
    done(null, user);
  }catch(err){ done(err, null); }
}));

app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile'] }));

app.get('/api/auth/google/callback', passport.authenticate('google', { session: false, failureRedirect: process.env.FRONTEND_URL + '/login' }), (req, res) => {
  // Issue JWT and redirect to frontend with token
  const token = jwt.sign({id: req.user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});
  const redirect = `${process.env.FRONTEND_URL}/oauth-callback?token=${token}`;
  res.redirect(redirect);
});

// Tasks REST API (protected)
app.get('/api/tasks', authMiddleware, async (req,res)=>{
  const tasks = await Task.find({owner: req.userId}).sort('-createdAt');
  res.json(tasks);
});
app.post('/api/tasks', authMiddleware, async (req,res)=>{
  const {title, description, dueDate, completed} = req.body;
  const task = new Task({title, description, dueDate, completed:!!completed, owner: req.userId});
  await task.save();
  res.json(task);
});
app.put('/api/tasks/:id', authMiddleware, async (req,res)=>{
  const t = await Task.findOneAndUpdate({_id:req.params.id, owner:req.userId}, req.body, {new:true});
  if(!t) return res.status(404).json({msg:'Not found'});
  res.json(t);
});
app.delete('/api/tasks/:id', authMiddleware, async (req,res)=>{
  const t = await Task.findOneAndDelete({_id:req.params.id, owner:req.userId});
  if(!t) return res.status(404).json({msg:'Not found'});
  res.json({msg:'Deleted'});
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
