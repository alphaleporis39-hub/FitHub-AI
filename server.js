const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');
const path       = require('path');
const fs         = require('fs-extra');
const bcrypt     = require('bcryptjs');
const jwt        = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app     = express();
const PORT    = process.env.PORT || 3000;
const SECRET  = process.env.JWT_SECRET || 'fithub_ai_secret_mohit_2024';
const DB_FILE = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

fs.ensureDirSync(path.join(__dirname, 'data'));
if (!fs.existsSync(DB_FILE)) fs.writeJsonSync(DB_FILE, { users: [] });

const readDB  = ()  => fs.readJsonSync(DB_FILE);
const writeDB = (d) => fs.writeJsonSync(DB_FILE, d, { spaces: 2 });

const defaultFitness = () => ({
  streak: 0, bestStreak: 0, lastActive: null,
  caloriesTarget: 2000, proteinTarget: 150, waterTarget: 8,
  waterToday: 0, waterDate: null,
  goals: [], notes: [], progress: [], achievements: []
});

const authMW = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try   { req.user = jwt.verify(token, SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
};

/* SIGNUP */
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ error: 'All fields required' });
    const db = readDB();
    if (db.users.find(u => u.email === email))
      return res.status(409).json({ error: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const user = {
      id: uuidv4(), username, email, password: hashed,
      createdAt: new Date().toISOString(),
      profile: { age: '', height: '', weight: '', goal: 'loss', gender: 'male' },
      fitnessData: defaultFitness()
    };
    db.users.push(user); writeDB(db);
    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '30d' });
    const { password: _, ...safe } = user;
    res.json({ token, user: safe });
  } catch { res.status(500).json({ error: 'Server error' }); }
});

/* LOGIN */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const db   = readDB();
    const user = db.users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok)   return res.status(401).json({ error: 'Invalid credentials' });
    const today     = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (user.fitnessData.lastActive !== today) {
      user.fitnessData.streak =
        user.fitnessData.lastActive === yesterday
          ? user.fitnessData.streak + 1 : 1;
      if (user.fitnessData.streak > user.fitnessData.bestStreak)
        user.fitnessData.bestStreak = user.fitnessData.streak;
      user.fitnessData.lastActive = today;
      writeDB(db);
    }
    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '30d' });
    const { password: _, ...safe } = user;
    res.json({ token, user: safe });
  } catch { res.status(500).json({ error: 'Server error' }); }
});

/* GET ME */
app.get('/api/auth/me', authMW, (req, res) => {
  const db   = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const { password: _, ...safe } = user;
  res.json(safe);
});

/* PROFILE */
app.put('/api/user/profile', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  db.users[i].profile = { ...db.users[i].profile, ...req.body };
  if (req.body.username) db.users[i].username = req.body.username;
  writeDB(db);
  const { password: _, ...safe } = db.users[i];
  res.json(safe);
});

/* FITNESS DATA */
app.put('/api/user/fitness', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  db.users[i].fitnessData = { ...db.users[i].fitnessData, ...req.body };
  writeDB(db);
  const { password: _, ...safe } = db.users[i];
  res.json(safe);
});

/* GOALS */
app.post('/api/user/goals', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const goal = { id: uuidv4(), text: req.body.text, completed: false, createdAt: new Date().toISOString() };
  db.users[i].fitnessData.goals.push(goal); writeDB(db);
  res.json(goal);
});
app.put('/api/user/goals/:id', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const gi = db.users[i].fitnessData.goals.findIndex(g => g.id === req.params.id);
  if (gi === -1) return res.status(404).json({ error: 'Goal not found' });
  db.users[i].fitnessData.goals[gi] = { ...db.users[i].fitnessData.goals[gi], ...req.body };
  writeDB(db); res.json(db.users[i].fitnessData.goals[gi]);
});
app.delete('/api/user/goals/:id', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  db.users[i].fitnessData.goals = db.users[i].fitnessData.goals.filter(g => g.id !== req.params.id);
  writeDB(db); res.json({ success: true });
});

/* NOTES */
app.post('/api/user/notes', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const note = { id: uuidv4(), title: req.body.title, content: req.body.content, type: req.body.type || 'general', createdAt: new Date().toISOString() };
  db.users[i].fitnessData.notes.push(note); writeDB(db);
  res.json(note);
});
app.delete('/api/user/notes/:id', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  db.users[i].fitnessData.notes = db.users[i].fitnessData.notes.filter(n => n.id !== req.params.id);
  writeDB(db); res.json({ success: true });
});

/* PROGRESS */
app.post('/api/user/progress', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const entry = { id: uuidv4(), date: new Date().toISOString(), ...req.body };
  db.users[i].fitnessData.progress.push(entry); writeDB(db);
  res.json(entry);
});

/* WATER */
app.put('/api/user/water', authMW, (req, res) => {
  const db    = readDB();
  const i     = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  const today = new Date().toDateString();
  if (db.users[i].fitnessData.waterDate !== today) {
    db.users[i].fitnessData.waterToday = 0;
    db.users[i].fitnessData.waterDate  = today;
  }
  db.users[i].fitnessData.waterToday = req.body.waterToday;
  writeDB(db);
  res.json({ waterToday: db.users[i].fitnessData.waterToday });
});

/* RESET */
app.post('/api/user/reset', authMW, (req, res) => {
  const db = readDB();
  const i  = db.users.findIndex(u => u.id === req.user.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  db.users[i].fitnessData = defaultFitness();
  db.users[i].profile     = { age: '', height: '', weight: '', goal: 'loss', gender: 'male' };
  writeDB(db); res.json({ success: true });
});

app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
);

app.listen(PORT, () =>
  console.log(`\n🏋️  FitHub AI → http://localhost:${PORT}\n   Made with ❤ by Mohit Chaudhary\n`)
);
