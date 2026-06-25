/* ============================================================
   FitHub AI - Complete JavaScript
   Created by Mohit Chaudhary
   ============================================================ */

/* ── STATE ─────────────────────────────────────────────────── */
let currentUser  = null;
let authToken    = null;
let waterGoal    = 8;
let waterCount   = 0;
let selectedActivity = 'walking';
let selectedDiet     = 'veg';
let selectedWorkout  = 'gym';
let currentNoteFilter = 'all';
let weightChart  = null;
let calorieChart = null;
let notifEnabled = true;
let notifInterval = null;

const API =  'http://localhost:3000/api';

/* ── QUOTES DATA ────────────────────────────────────────────── */
const QUOTES = [
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "Fitness is not about being better than someone else. It's about being better than you used to be.", author: "Unknown" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Unknown" },
  { text: "Don't wish for a good body, work for it.", author: "Unknown" },
  { text: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "All progress takes place outside the comfort zone.", author: "Michael John Bobak" },
  { text: "If it doesn't challenge you, it doesn't change you.", author: "Fred DeVito" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Strength does not come from the body. It comes from the will of the soul.", author: "Gandhi" }
];

/* ── EXERCISE LIBRARY DATA ──────────────────────────────────── */
const EXERCISES = [
  { name: "Bench Press",       muscle: "Chest",     category: "chest",     difficulty: "intermediate", sets: "4", reps: "8-12", instructions: "Lie on bench, grip bar shoulder-width, lower to chest, press up explosively." },
  { name: "Push-Ups",          muscle: "Chest",     category: "chest",     difficulty: "beginner",     sets: "3", reps: "15-20", instructions: "Hands shoulder-width, body straight, lower chest to floor, push back up." },
  { name: "Incline Dumbbell Press", muscle: "Upper Chest", category: "chest", difficulty: "intermediate", sets: "3", reps: "10-12", instructions: "Set bench to 30-45°, press dumbbells up and together at top." },
  { name: "Cable Fly",         muscle: "Chest",     category: "chest",     difficulty: "intermediate", sets: "3", reps: "12-15", instructions: "Stand between cables, bring handles together in arc motion in front of chest." },
  { name: "Pull-Ups",          muscle: "Back",      category: "back",      difficulty: "intermediate", sets: "4", reps: "6-10",  instructions: "Hang from bar, pull body up until chin clears bar, lower slowly." },
  { name: "Deadlift",          muscle: "Back",      category: "back",      difficulty: "advanced",     sets: "4", reps: "5-8",   instructions: "Feet hip-width, hinge at hips, grip bar, drive through heels to stand." },
  { name: "Bent-Over Row",     muscle: "Back",      category: "back",      difficulty: "intermediate", sets: "4", reps: "8-12",  instructions: "Hinge forward, pull barbell to lower chest, squeeze shoulder blades." },
  { name: "Lat Pulldown",      muscle: "Lats",      category: "back",      difficulty: "beginner",     sets: "3", reps: "10-12", instructions: "Grip bar wide, pull down to upper chest, control the return." },
  { name: "Overhead Press",    muscle: "Shoulders", category: "shoulders", difficulty: "intermediate", sets: "4", reps: "8-10",  instructions: "Press barbell from shoulders overhead, lock out arms at top." },
  { name: "Lateral Raises",    muscle: "Shoulders", category: "shoulders", difficulty: "beginner",     sets: "3", reps: "12-15", instructions: "Raise dumbbells to sides until parallel to floor, lower slowly." },
  { name: "Face Pulls",        muscle: "Rear Delt", category: "shoulders", difficulty: "beginner",     sets: "3", reps: "15-20", instructions: "Pull rope to face level, elbows high, squeeze rear delts." },
  { name: "Arnold Press",      muscle: "Shoulders", category: "shoulders", difficulty: "intermediate", sets: "3", reps: "10-12", instructions: "Start with palms facing you, rotate and press overhead simultaneously." },
  { name: "Bicep Curl",        muscle: "Biceps",    category: "arms",      difficulty: "beginner",     sets: "3", reps: "12-15", instructions: "Curl dumbbells up, squeeze at top, lower slowly with control." },
  { name: "Tricep Dips",       muscle: "Triceps",   category: "arms",      difficulty: "beginner",     sets: "3", reps: "12-15", instructions: "Lower body between bars, push back up, keep elbows close." },
  { name: "Hammer Curl",       muscle: "Biceps",    category: "arms",      difficulty: "beginner",     sets: "3", reps: "12-15", instructions: "Neutral grip, curl up keeping thumbs pointing up throughout." },
  { name: "Skull Crushers",    muscle: "Triceps",   category: "arms",      difficulty: "intermediate", sets: "3", reps: "10-12", instructions: "Lower bar to forehead, extend arms back up, keep elbows fixed." },
  { name: "Squat",             muscle: "Quads",     category: "legs",      difficulty: "intermediate", sets: "4", reps: "8-12",  instructions: "Feet shoulder-width, sit back and down, keep chest up, drive through heels." },
  { name: "Romanian Deadlift", muscle: "Hamstrings",category: "legs",      difficulty: "intermediate", sets: "3", reps: "10-12", instructions: "Hinge at hips, lower bar along legs, feel hamstring stretch, return." },
  { name: "Leg Press",         muscle: "Quads",     category: "legs",      difficulty: "beginner",     sets: "4", reps: "10-15", instructions: "Push platform away, don't lock knees at top, control descent." },
  { name: "Lunges",            muscle: "Legs",      category: "legs",      difficulty: "beginner",     sets: "3", reps: "12 each", instructions: "Step forward, lower back knee toward floor, push back to start." },
  { name: "Plank",             muscle: "Core",      category: "core",      difficulty: "beginner",     sets: "3", reps: "30-60s", instructions: "Forearms on floor, body straight, hold position, breathe steadily." },
  { name: "Crunches",          muscle: "Abs",       category: "core",      difficulty: "beginner",     sets: "3", reps: "20-25", instructions: "Lie on back, curl shoulders toward knees, squeeze abs at top." },
  { name: "Russian Twists",    muscle: "Obliques",  category: "core",      difficulty: "intermediate", sets: "3", reps: "20 total", instructions: "Sit at 45°, rotate torso side to side, keep feet off floor." },
  { name: "Leg Raises",        muscle: "Lower Abs", category: "core",      difficulty: "intermediate", sets: "3", reps: "15-20", instructions: "Lie flat, raise legs to 90°, lower slowly without touching floor." }
];

/* ── ACHIEVEMENTS DATA ──────────────────────────────────────── */
const ACHIEVEMENTS = [
  { id: "first_login",   icon: "🎯", name: "First Step",      desc: "Logged in for the first time",    condition: u => true },
  { id: "streak_3",      icon: "🔥", name: "On Fire",         desc: "3-day streak achieved",            condition: u => u.fitnessData.streak >= 3 },
  { id: "streak_7",      icon: "⚡", name: "Week Warrior",    desc: "7-day streak achieved",            condition: u => u.fitnessData.streak >= 7 },
  { id: "streak_30",     icon: "👑", name: "Streak King",     desc: "30-day streak achieved",           condition: u => u.fitnessData.streak >= 30 },
  { id: "goals_5",       icon: "🎯", name: "Goal Getter",     desc: "Completed 5 goals",                condition: u => u.fitnessData.goals.filter(g => g.completed).length >= 5 },
  { id: "water_7",       icon: "💧", name: "Hydration Hero",  desc: "Logged water for 7 days",          condition: u => u.fitnessData.waterToday >= 8 },
  { id: "notes_3",       icon: "📝", name: "Note Taker",      desc: "Saved 3 fitness notes",            condition: u => u.fitnessData.notes.length >= 3 },
  { id: "progress_5",    icon: "📈", name: "Progress Pro",    desc: "Logged progress 5 times",          condition: u => u.fitnessData.progress.length >= 5 },
  { id: "profile_done",  icon: "✅", name: "Profile Complete",desc: "Filled out your profile",          condition: u => u.profile.age && u.profile.height && u.profile.weight },
  { id: "early_bird",    icon: "🌅", name: "Early Bird",      desc: "Logged in before 8 AM",            condition: u => new Date().getHours() < 8 },
  { id: "night_owl",     icon: "🦉", name: "Night Owl",       desc: "Logged in after 10 PM",            condition: u => new Date().getHours() >= 22 },
  { id: "centurion",     icon: "💯", name: "Centurion",       desc: "Best streak of 100 days",          condition: u => u.fitnessData.bestStreak >= 100 }
];

/* ── CHATBOT RESPONSES ──────────────────────────────────────── */
const CHAT_RESPONSES = {
  weight_loss: [
    "To lose weight effectively, aim for a **calorie deficit of 300-500 calories/day**. Combine cardio (3-4x/week) with strength training to preserve muscle mass. Focus on high-protein, high-fiber foods to stay full longer.",
    "Weight loss comes down to **calories in vs calories out**. Track your food, stay in a deficit, and be consistent. Aim for 0.5-1 kg loss per week for sustainable results.",
    "For fat loss: eat at a deficit, prioritize protein (1.6-2g per kg bodyweight), do progressive resistance training, get 7-9 hours of sleep, and manage stress. All four factors matter!"
  ],
  muscle_gain: [
    "For muscle gain, eat in a **calorie surplus of 200-300 calories/day** with high protein (1.8-2.2g per kg). Train each muscle group 2x/week with progressive overload. Sleep 8 hours for recovery.",
    "Building muscle requires **progressive overload** — gradually increasing weight, reps, or sets over time. Compound lifts (squat, deadlift, bench, row) should be your foundation.",
    "Muscle growth needs: sufficient protein (aim for 2g/kg bodyweight), calorie surplus, consistent training, and adequate rest. Don't neglect sleep — that's when muscles actually grow!"
  ],
  protein: [
    "For general fitness, aim for **1.6-2.2g of protein per kg of bodyweight**. Good sources: chicken breast, eggs, Greek yogurt, cottage cheese, lentils, tofu, and whey protein.",
    "Protein is essential for muscle repair and growth. Spread your intake across **4-5 meals** throughout the day for optimal muscle protein synthesis. Each meal should have 25-40g protein.",
    "High-protein foods: chicken (31g/100g), tuna (30g/100g), eggs (13g/100g), Greek yogurt (10g/100g), lentils (9g/100g), paneer (18g/100g). Mix animal and plant sources for complete amino acids."
  ],
  calorie_deficit: [
    "A **calorie deficit** means consuming fewer calories than your body burns. Your TDEE (Total Daily Energy Expenditure) is your maintenance level. Eating 300-500 below that creates a safe deficit for fat loss.",
    "To find your deficit: calculate your TDEE using the Harris-Benedict formula, then subtract 300-500 calories. Never go below 1200 cal (women) or 1500 cal (men) — this risks muscle loss and nutrient deficiencies.",
    "Signs of too large a deficit: extreme fatigue, muscle loss, hair thinning, mood swings. A moderate deficit of 300-500 cal/day is sustainable and preserves muscle while burning fat."
  ],
  workout: [
    "A great beginner routine: **3 days/week full body** — Squat, Deadlift, Bench Press, Row, Overhead Press. Start light, focus on form, add weight each session. Rest 48 hours between sessions.",
    "For muscle gain, try **Push/Pull/Legs (PPL)**: Push day (chest, shoulders, triceps), Pull day (back, biceps), Leg day. Run it 2x/week for 6 days of training with 1 rest day.",
    "Consistency beats intensity. **3-4 solid workouts per week** with progressive overload will outperform 6 inconsistent sessions. Track your lifts and aim to improve each week."
  ],
  cardio: [
    "For fat loss, **LISS cardio** (Low Intensity Steady State) like walking 45-60 min is great — it burns fat without taxing recovery. **HIIT** (20-30 min) burns more calories in less time but is harder to recover from.",
    "Cardio recommendations: 150 min/week moderate intensity OR 75 min/week vigorous intensity (WHO guidelines). Walking, cycling, swimming, and running are all excellent choices.",
    "Don't overdo cardio when building muscle — it can interfere with recovery. 2-3 cardio sessions/week of 30-45 min is plenty when combined with strength training."
  ],
  diet: [
    "A balanced diet for fitness: **40% carbs, 30% protein, 30% fats**. Prioritize whole foods — rice, oats, sweet potato, chicken, fish, eggs, vegetables, fruits, nuts, and olive oil.",
    "Meal timing matters less than total daily intake. However, eating **protein within 2 hours post-workout** can enhance muscle protein synthesis. Pre-workout carbs fuel performance.",
    "Avoid ultra-processed foods, sugary drinks, and excessive alcohol. Focus on **nutrient-dense whole foods** 80% of the time. The 20% flexibility prevents burnout and improves adherence."
  ],
  motivation: [
    "Remember why you started! 💪 Every rep, every healthy meal, every glass of water is a vote for the person you want to become. Progress is progress, no matter how small.",
    "You don't need motivation — you need **discipline and habits**. Motivation fades, but a routine keeps you going. Show up even on the days you don't feel like it. That's where champions are made.",
    "Struggling today? That's okay. Rest if you need to, but don't quit. **One bad day doesn't ruin your progress** — only giving up does. Tomorrow is a fresh start. 🔥"
  ],
  water: [
    "Aim for **2-3 litres of water per day** (8-10 glasses). Increase intake during exercise, hot weather, or if you consume caffeine. Proper hydration improves performance, focus, and recovery.",
    "Signs of dehydration: dark urine, headaches, fatigue, poor concentration. **Drink a glass of water first thing in the morning** to kickstart hydration and metabolism.",
    "Water helps with fat metabolism, joint lubrication, nutrient transport, and temperature regulation. Even **2% dehydration can reduce workout performance by up to 20%**!"
  ],
  sleep: [
    "Sleep is the **most underrated recovery tool**. During deep sleep, growth hormone is released — this is when muscles actually repair and grow. Aim for 7-9 hours per night.",
    "Poor sleep increases cortisol (stress hormone), which promotes fat storage and muscle breakdown. It also increases hunger hormones (ghrelin) making it harder to stick to your diet.",
    "Sleep tips: consistent sleep/wake times, dark cool room, no screens 1 hour before bed, avoid caffeine after 2 PM. **Quality sleep = better gains, faster fat loss, improved mood.**"
  ],
  default: [
    "Great question! As your FitHub Coach, I recommend focusing on the fundamentals: **consistent training, adequate protein, quality sleep, and proper hydration**. These four pillars will take you far! 💪",
    "I'm here to help with all your fitness questions! Whether it's about workouts, nutrition, recovery, or motivation — just ask. Remember: **small consistent actions create massive results** over time.",
    "Fitness is a journey, not a destination. Focus on building sustainable habits rather than quick fixes. **Track your progress, celebrate small wins, and trust the process!** 🏆"
  ]
};

/* ══════════════════════════════════════════════════════════════
   AUTH
══════════════════════════════════════════════════════════════ */
function showLogin()  { document.getElementById('loginForm').classList.add('active'); document.getElementById('signupForm').classList.remove('active'); }
function showSignup() { document.getElementById('signupForm').classList.add('active'); document.getElementById('loginForm').classList.remove('active'); }

async function handleLogin() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const remember = document.getElementById('rememberMe').checked;
  const errEl    = document.getElementById('loginError');
  errEl.textContent = '';
  if (!email || !password) { errEl.textContent = 'Please fill in all fields.'; return; }
  try {
    const res  = await fetch(`${API}/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (!res.ok) { errEl.textContent = data.error || 'Login failed.'; return; }
    authToken   = data.token;
    currentUser = data.user;
    if (remember) { localStorage.setItem('fithub_token', authToken); }
    else          { sessionStorage.setItem('fithub_token', authToken); }
    initApp();
  } catch { errEl.textContent = 'Connection error. Make sure the server is running.'; }
}

async function handleSignup() {
  const username = document.getElementById('signupUsername').value.trim();
  const email    = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const errEl    = document.getElementById('signupError');
  errEl.textContent = '';
  if (!username || !email || !password) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }
  try {
    const res  = await fetch(`${API}/auth/signup`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ username, email, password }) });
    const data = await res.json();
    if (!res.ok) { errEl.textContent = data.error || 'Signup failed.'; return; }
    authToken   = data.token;
    currentUser = data.user;
    localStorage.setItem('fithub_token', authToken);
    initApp();
  } catch { errEl.textContent = 'Connection error. Make sure the server is running.'; }
}

function handleLogout() {
  if (!confirm('Are you sure you want to logout?')) return;
  authToken   = null;
  currentUser = null;
  localStorage.removeItem('fithub_token');
  sessionStorage.removeItem('fithub_token');
  if (notifInterval) clearInterval(notifInterval);
  document.getElementById('app').classList.add('hidden');
  document.getElementById('authOverlay').style.display = 'flex';
  document.getElementById('loginEmail').value    = '';
  document.getElementById('loginPassword').value = '';
  showLogin();
}

async function autoLogin() {
  const token = localStorage.getItem('fithub_token') || sessionStorage.getItem('fithub_token');
  if (!token) return;
  try {
    const res  = await fetch(`${API}/auth/me`, { headers:{ Authorization:`Bearer ${token}` } });
    const data = await res.json();
    if (res.ok) { authToken = token; currentUser = data; initApp(); }
    else        { localStorage.removeItem('fithub_token'); sessionStorage.removeItem('fithub_token'); }
  } catch { /* server offline — stay on auth screen */ }
}

/* ══════════════════════════════════════════════════════════════
   APP INIT
══════════════════════════════════════════════════════════════ */
function initApp() {
  document.getElementById('authOverlay').style.display = 'none';
  document.getElementById('app').classList.remove('hidden');
  updateSidebar();
  updateDashboard();
  renderGoals();
  renderNotes();
  renderProgress();
  renderWater();
  renderStreak();
  renderAchievements();
  renderQuotes();
  renderWeeklyReport();
  renderExerciseLibrary();
  renderActivityGrid();
  renderWeekGrid();
  loadSettings();
  startNotifications();
  navigate('dashboard');
}

/* ══════════════════════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════════════════════ */
const PAGE_TITLES = {
  dashboard:'Dashboard', planner:'AI Fitness Planner', diet:'AI Diet Planner',
  workout:'AI Workout Planner', library:'Exercise Library', calories:'Calorie Calculator',
  water:'Water Tracker', goals:'Daily Goals', calculators:'Calculators',
  streak:'Streak System', progress:'Progress Tracker', notes:'Fitness Notes',
  report:'Weekly Report', chatbot:'FitHub Coach', quotes:'Fitness Quotes',
  achievements:'Achievements', profile:'Profile', settings:'Settings', about:'About'
};

function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) el.classList.add('active');
  const navEl = document.querySelector(`[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');
  document.getElementById('pageTitle').textContent = PAGE_TITLES[page] || page;
  if (window.innerWidth <= 768) closeSidebar();
  if (page === 'progress')     renderProgress();
  if (page === 'report')       renderWeeklyReport();
  if (page === 'achievements') renderAchievements();
  if (page === 'streak')       renderStreak();
  if (page === 'profile')      renderProfile();
  return false;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}
document.addEventListener("click", function (e) {
    if (window.innerWidth > 768) return;

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.querySelector(".mobile-menu-btn");

    if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {
        closeSidebar();
    }
});


/* ══════════════════════════════════════════════════════════════
   SIDEBAR / DASHBOARD UPDATE
══════════════════════════════════════════════════════════════ */
function updateSidebar() {
  if (!currentUser) return;
  const initial = currentUser.username[0].toUpperCase();
  document.getElementById('sidebarAvatar').textContent  = initial;
  document.getElementById('sidebarUsername').textContent = currentUser.username;
  document.getElementById('sidebarStreak').textContent   = currentUser.fitnessData.streak;
  document.getElementById('topbarAvatar').textContent    = initial;
}

function updateDashboard() {
  if (!currentUser) return;
  const fd = currentUser.fitnessData;
  document.getElementById('welcomeMsg').textContent = `Welcome back, ${currentUser.username}! 👋`;
  document.getElementById('dashStreak').textContent   = fd.streak;
  document.getElementById('dashCalories').textContent = fd.caloriesTarget;
  document.getElementById('dashProtein').textContent  = fd.proteinTarget + 'g';
  document.getElementById('dashWater').textContent    = `${fd.waterToday}/${fd.waterTarget}`;
  waterCount = fd.waterToday;
  waterGoal  = fd.waterTarget;
  updateDashWater();
  renderDashGoals();
  renderDashAchievements();
  renderDashQuote();
}

function updateDashWater() {
  const pct = Math.min(100, Math.round((waterCount / waterGoal) * 100));
  document.getElementById('dashWaterBar').style.width   = pct + '%';
  document.getElementById('dashWaterCount').textContent = `${waterCount} / ${waterGoal} glasses`;
  document.getElementById('dashWater').textContent      = `${waterCount}/${waterGoal}`;
}

function renderDashGoals() {
  const el = document.getElementById('dashGoals');
  const goals = currentUser.fitnessData.goals.slice(0, 4);
  if (!goals.length) {
    el.innerHTML = `<p style="color:var(--text-muted);font-size:13px">No goals yet. <a href="#" onclick="navigate('goals')" style="color:var(--accent)">Add one!</a></p>`;
    return;
  }
  el.innerHTML = goals.map(g => `
    <div class="dash-goal-item ${g.completed ? 'done' : ''}">
      <div class="dash-goal-check ${g.completed ? 'done' : ''}">${g.completed ? '✓' : ''}</div>
      <span>${g.text}</span>
    </div>`).join('');
}

function renderDashAchievements() {
  const el     = document.getElementById('dashAchievements');
  const earned = ACHIEVEMENTS.filter(a => a.condition(currentUser)).slice(0, 6);
  if (!earned.length) { el.innerHTML = `<p style="color:var(--text-muted);font-size:13px">Complete goals to earn badges!</p>`; return; }
  el.innerHTML = earned.map(a => `<div class="dash-badge earned" title="${a.name}">${a.icon}</div>`).join('');
}

function renderDashQuote() {
  const q  = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  document.getElementById('dashQuote').innerHTML = `"${q.text}" <br><strong style="color:var(--accent);font-size:13px">— ${q.author}</strong>`;
}

/* ══════════════════════════════════════════════════════════════
   AI FITNESS PLANNER
══════════════════════════════════════════════════════════════ */
function generateFitnessPlan() {
  const age      = +document.getElementById('plannerAge').value;
  const gender   = document.getElementById('plannerGender').value;
  const height   = +document.getElementById('plannerHeight').value;
  const weight   = +document.getElementById('plannerWeight').value;
  const target   = +document.getElementById('plannerTarget').value;
  const activity = +document.getElementById('plannerActivity').value;
  const goal     = document.querySelector('input[name="plannerGoal"]:checked').value;

  if (!age || !height || !weight) { showToast('Please fill in all fields.', 'error'); return; }

  // Harris-Benedict BMR
  let bmr = gender === 'male'
    ? 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    : 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);

  let tdee = Math.round(bmr * activity);
  let calories = goal === 'loss' ? tdee - 400 : goal === 'gain' ? tdee + 300 : tdee;
  calories = Math.max(1200, calories);

  const protein = Math.round(weight * (goal === 'gain' ? 2.2 : 1.8));
  const fats    = Math.round((calories * 0.25) / 9);
  const carbs   = Math.round((calories - (protein * 4) - (fats * 9)) / 4);
  const water   = (weight * 0.033).toFixed(1);
  const diff    = Math.abs(weight - target);
  const weekly  = goal === 'maintain' ? '0 kg' : (goal === 'loss' ? '-' : '+') + '0.5 kg';

  document.getElementById('resCal').textContent    = calories;
  document.getElementById('resPro').textContent    = protein + 'g';
  document.getElementById('resCarb').textContent   = carbs + 'g';
  document.getElementById('resFat').textContent    = fats + 'g';
  document.getElementById('resWater').textContent  = water + 'L';
  document.getElementById('resWeekly').textContent = weekly;

  const weeks = diff > 0 ? Math.ceil(diff / 0.5) : 0;
  document.getElementById('planSummary').innerHTML = `
    <strong>Your Plan Summary</strong><br>
    BMR: ${Math.round(bmr)} kcal &nbsp;|&nbsp; TDEE: ${tdee} kcal<br>
    Goal: <strong>${goal === 'loss' ? 'Weight Loss' : goal === 'gain' ? 'Muscle Gain' : 'Maintain'}</strong><br>
    ${diff > 0 ? `Estimated time to reach ${target}kg: <strong>~${weeks} weeks</strong>` : 'You are at your target weight!'}
  `;

  document.getElementById('plannerResults').classList.remove('hidden');
  showToast('Fitness plan generated! 🎯', 'success');
}

async function savePlanToProfile() {
  if (!currentUser) return;
  const cal = document.getElementById('resCal').textContent;
  const pro = document.getElementById('resPro').textContent;
  if (!cal || cal === '0') { showToast('Generate a plan first!', 'error'); return; }
  try {
    const res  = await apiFetch('/user/fitness', 'PUT', { caloriesTarget: +cal, proteinTarget: parseInt(pro) });
    currentUser = res;
    updateDashboard();
    showToast('Plan saved to profile! ✅', 'success');
  } catch { showToast('Failed to save plan.', 'error'); }
}

/* ══════════════════════════════════════════════════════════════
   AI DIET PLANNER
══════════════════════════════════════════════════════════════ */
const DIET_PLANS = {
  veg: {
    breakfast: [
      { name: 'Oats with Banana & Almonds', cal: 350, protein: 12 },
      { name: 'Whole Wheat Toast with Peanut Butter', cal: 280, protein: 10 },
      { name: 'Greek Yogurt with Berries & Granola', cal: 320, protein: 18 }
    ],
    lunch: [
      { name: 'Dal Rice with Mixed Vegetables', cal: 450, protein: 18 },
      { name: 'Paneer Bhurji with Roti', cal: 480, protein: 22 },
      { name: 'Rajma Chawal with Salad', cal: 420, protein: 20 }
    ],
    snack: [
      { name: 'Mixed Nuts & Seeds (30g)', cal: 180, protein: 6 },
      { name: 'Sprouts Chaat', cal: 150, protein: 8 },
      { name: 'Fruit Bowl with Chia Seeds', cal: 160, protein: 4 }
    ],
    dinner: [
      { name: 'Palak Paneer with Brown Rice', cal: 420, protein: 20 },
      { name: 'Tofu Stir Fry with Quinoa', cal: 380, protein: 22 },
      { name: 'Vegetable Soup with Whole Wheat Bread', cal: 300, protein: 12 }
    ]
  },
  nonveg: {
    breakfast: [
      { name: 'Egg White Omelette with Toast', cal: 320, protein: 28 },
      { name: 'Boiled Eggs (3) with Oats', cal: 380, protein: 30 },
      { name: 'Chicken Sandwich on Whole Wheat', cal: 400, protein: 32 }
    ],
    lunch: [
      { name: 'Grilled Chicken with Brown Rice & Salad', cal: 480, protein: 42 },
      { name: 'Tuna Wrap with Vegetables', cal: 420, protein: 38 },
      { name: 'Fish Curry with Rice', cal: 460, protein: 36 }
    ],
    snack: [
      { name: 'Boiled Eggs (2) with Cucumber', cal: 160, protein: 14 },
      { name: 'Chicken Tikka (100g)', cal: 180, protein: 22 },
      { name: 'Greek Yogurt with Protein Powder', cal: 200, protein: 28 }
    ],
    dinner: [
      { name: 'Baked Salmon with Steamed Vegetables', cal: 420, protein: 40 },
      { name: 'Chicken Breast with Sweet Potato', cal: 450, protein: 44 },
      { name: 'Mutton Soup with Whole Wheat Roti', cal: 400, protein: 35 }
    ]
  }
};

function selectDiet(type) {
  selectedDiet = type;
  document.getElementById('vegBtn').classList.toggle('active', type === 'veg');
  document.getElementById('nonvegBtn').classList.toggle('active', type === 'nonveg');
}

function generateDietPlan() {
  const targetCal = +document.getElementById('dietCalories').value || 2000;
  const plan      = DIET_PLANS[selectedDiet];
  const scale     = targetCal / 1200;

  const meals = [
    { key: 'breakfast', label: 'Breakfast',     icon: 'breakfast', emoji: '🌅' },
    { key: 'lunch',     label: 'Lunch',          icon: 'lunch',     emoji: '☀️' },
    { key: 'snack',     label: 'Evening Snack',  icon: 'snack',     emoji: '🍎' },
    { key: 'dinner',    label: 'Dinner',          icon: 'dinner',    emoji: '🌙' }
  ];

  document.getElementById('dietPlanResult').innerHTML = meals.map(m => {
    const items = plan[m.key];
    const item  = items[Math.floor(Math.random() * items.length)];
    const cal   = Math.round(item.cal * scale * 0.7);
    const pro   = Math.round(item.protein * scale * 0.7);
    return `
      <div class="meal-card glass">
        <div class="meal-header">
          <div class="meal-icon ${m.icon}">${m.emoji}</div>
          <div>
            <div class="meal-title">${m.label}</div>
            <div class="meal-meta">${cal} kcal · ${pro}g protein</div>
          </div>
        </div>
        <div class="meal-items">
          <div class="meal-item">
            <span class="meal-item-name">${item.name}</span>
            <span class="meal-item-macros">${cal} kcal | ${pro}g protein</span>
          </div>
          ${getExtraItems(m.key, selectedDiet, scale)}
        </div>
      </div>`;
  }).join('');
  showToast('Diet plan generated! 🥗', 'success');
}

function getExtraItems(meal, type, scale) {
  const extras = {
    breakfast: ['Glass of milk / protein shake', 'Seasonal fruit'],
    lunch:     ['Mixed green salad', 'Buttermilk / water'],
    snack:     ['Green tea', 'Plenty of water'],
    dinner:    ['Warm water with lemon', 'Light walk after dinner']
  };
  return extras[meal].map(e => `
    <div class="meal-item">
      <span class="meal-item-name">${e}</span>
      <span class="meal-item-macros">—</span>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════════
   AI WORKOUT PLANNER
══════════════════════════════════════════════════════════════ */
const WORKOUT_PLANS = {
  ppl: [
    { day: 'Day 1', title: 'Push Day', focus: 'Chest · Shoulders · Triceps', exercises: [
      { name:'Bench Press', sets:'4', reps:'8-10', rest:'90s' },
      { name:'Incline Dumbbell Press', sets:'3', reps:'10-12', rest:'75s' },
      { name:'Overhead Press', sets:'3', reps:'8-10', rest:'90s' },
      { name:'Lateral Raises', sets:'3', reps:'15-20', rest:'45s' },
      { name:'Tricep Dips', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Cable Fly', sets:'3', reps:'12-15', rest:'60s' }
    ]},
    { day: 'Day 2', title: 'Pull Day', focus: 'Back · Biceps · Rear Delts', exercises: [
      { name:'Deadlift', sets:'4', reps:'5-6', rest:'120s' },
      { name:'Pull-Ups', sets:'4', reps:'6-10', rest:'90s' },
      { name:'Bent-Over Row', sets:'3', reps:'8-10', rest:'90s' },
      { name:'Lat Pulldown', sets:'3', reps:'10-12', rest:'75s' },
      { name:'Bicep Curl', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Face Pulls', sets:'3', reps:'15-20', rest:'45s' }
    ]},
    { day: 'Day 3', title: 'Leg Day', focus: 'Quads · Hamstrings · Glutes · Calves', exercises: [
      { name:'Squat', sets:'4', reps:'8-10', rest:'120s' },
      { name:'Romanian Deadlift', sets:'3', reps:'10-12', rest:'90s' },
      { name:'Leg Press', sets:'3', reps:'12-15', rest:'75s' },
      { name:'Lunges', sets:'3', reps:'12 each', rest:'60s' },
      { name:'Leg Curl', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Calf Raises', sets:'4', reps:'20-25', rest:'45s' }
    ]}
  ],
  bro: [
    { day: 'Day 1', title: 'Chest Day', focus: 'Chest', exercises: [
      { name:'Bench Press', sets:'5', reps:'5-8', rest:'120s' },
      { name:'Incline Press', sets:'4', reps:'8-12', rest:'90s' },
      { name:'Cable Fly', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Push-Ups', sets:'3', reps:'15-20', rest:'45s' }
    ]},
    { day: 'Day 2', title: 'Back Day', focus: 'Back', exercises: [
      { name:'Deadlift', sets:'4', reps:'5-6', rest:'120s' },
      { name:'Pull-Ups', sets:'4', reps:'6-10', rest:'90s' },
      { name:'Bent-Over Row', sets:'4', reps:'8-12', rest:'90s' },
      { name:'Lat Pulldown', sets:'3', reps:'10-12', rest:'75s' }
    ]},
    { day: 'Day 3', title: 'Shoulder Day', focus: 'Shoulders', exercises: [
      { name:'Overhead Press', sets:'4', reps:'8-10', rest:'90s' },
      { name:'Lateral Raises', sets:'4', reps:'15-20', rest:'45s' },
      { name:'Face Pulls', sets:'3', reps:'15-20', rest:'45s' },
      { name:'Arnold Press', sets:'3', reps:'10-12', rest:'75s' }
    ]},
    { day: 'Day 4', title: 'Arm Day', focus: 'Biceps · Triceps', exercises: [
      { name:'Bicep Curl', sets:'4', reps:'10-12', rest:'60s' },
      { name:'Hammer Curl', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Skull Crushers', sets:'4', reps:'10-12', rest:'60s' },
      { name:'Tricep Dips', sets:'3', reps:'12-15', rest:'60s' }
    ]},
    { day: 'Day 5', title: 'Leg Day', focus: 'Legs', exercises: [
      { name:'Squat', sets:'5', reps:'5-8', rest:'120s' },
      { name:'Leg Press', sets:'4', reps:'10-15', rest:'90s' },
      { name:'Romanian Deadlift', sets:'3', reps:'10-12', rest:'90s' },
      { name:'Lunges', sets:'3', reps:'12 each', rest:'60s' }
    ]}
  ],
  ul: [
    { day: 'Day 1', title: 'Upper Body A', focus: 'Strength Focus', exercises: [
      { name:'Bench Press', sets:'4', reps:'5-6', rest:'120s' },
      { name:'Bent-Over Row', sets:'4', reps:'5-6', rest:'120s' },
      { name:'Overhead Press', sets:'3', reps:'6-8', rest:'90s' },
      { name:'Pull-Ups', sets:'3', reps:'6-8', rest:'90s' }
    ]},
    { day: 'Day 2', title: 'Lower Body A', focus: 'Strength Focus', exercises: [
      { name:'Squat', sets:'4', reps:'5-6', rest:'120s' },
      { name:'Romanian Deadlift', sets:'3', reps:'8-10', rest:'90s' },
      { name:'Leg Press', sets:'3', reps:'10-12', rest:'75s' },
      { name:'Calf Raises', sets:'4', reps:'15-20', rest:'45s' }
    ]},
    { day: 'Day 3', title: 'Upper Body B', focus: 'Hypertrophy Focus', exercises: [
      { name:'Incline Dumbbell Press', sets:'4', reps:'10-12', rest:'75s' },
      { name:'Lat Pulldown', sets:'4', reps:'10-12', rest:'75s' },
      { name:'Lateral Raises', sets:'3', reps:'15-20', rest:'45s' },
      { name:'Bicep Curl', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Skull Crushers', sets:'3', reps:'12-15', rest:'60s' }
    ]},
    { day: 'Day 4', title: 'Lower Body B', focus: 'Hypertrophy Focus', exercises: [
      { name:'Deadlift', sets:'4', reps:'6-8', rest:'120s' },
      { name:'Lunges', sets:'3', reps:'12 each', rest:'60s' },
      { name:'Leg Curl', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Plank', sets:'3', reps:'45s', rest:'45s' }
    ]}
  ],
  home_beginner: [
    { day: 'Day 1', title: 'Full Body A', focus: 'Beginner Friendly', exercises: [
      { name:'Push-Ups', sets:'3', reps:'8-12', rest:'60s' },
      { name:'Bodyweight Squat', sets:'3', reps:'15-20', rest:'60s' },
      { name:'Plank', sets:'3', reps:'20-30s', rest:'45s' },
      { name:'Glute Bridge', sets:'3', reps:'15-20', rest:'45s' }
    ]},
    { day: 'Day 2', title: 'Full Body B', focus: 'Beginner Friendly', exercises: [
      { name:'Incline Push-Ups', sets:'3', reps:'10-15', rest:'60s' },
      { name:'Reverse Lunges', sets:'3', reps:'10 each', rest:'60s' },
      { name:'Superman Hold', sets:'3', reps:'10-12', rest:'45s' },
      { name:'Crunches', sets:'3', reps:'15-20', rest:'45s' }
    ]},
    { day: 'Day 3', title: 'Full Body C', focus: 'Beginner Friendly', exercises: [
      { name:'Diamond Push-Ups', sets:'3', reps:'8-10', rest:'60s' },
      { name:'Jump Squats', sets:'3', reps:'10-12', rest:'60s' },
      { name:'Mountain Climbers', sets:'3', reps:'20 total', rest:'45s' },
      { name:'Leg Raises', sets:'3', reps:'10-15', rest:'45s' }
    ]}
  ],
  home_intermediate: [
    { day: 'Day 1', title: 'Push', focus: 'Chest · Shoulders · Triceps', exercises: [
      { name:'Push-Ups', sets:'4', reps:'15-20', rest:'60s' },
      { name:'Pike Push-Ups', sets:'3', reps:'10-12', rest:'60s' },
      { name:'Tricep Dips (chair)', sets:'3', reps:'12-15', rest:'60s' },
      { name:'Diamond Push-Ups', sets:'3', reps:'10-12', rest:'60s' }
    ]},
    { day: 'Day 2', title: 'Pull & Core', focus: 'Back · Biceps · Core', exercises: [
      { name:'Pull-Ups (if bar)', sets:'4', reps:'6-10', rest:'90s' },
      { name:'Inverted Rows', sets:'3', reps:'10-12', rest:'75s' },
      { name:'Plank', sets:'3', reps:'45-60s', rest:'45s' },
      { name:'Russian Twists', sets:'3', reps:'20 total', rest:'45s' }
    ]},
    { day: 'Day 3', title: 'Legs', focus: 'Quads · Hamstrings · Glutes', exercises: [
      { name:'Jump Squats', sets:'4', reps:'15-20', rest:'60s' },
      { name:'Bulgarian Split Squat', sets:'3', reps:'10 each', rest:'75s' },
      { name:'Glute Bridge', sets:'3', reps:'20-25', rest:'45s' },
      { name:'Calf Raises', sets:'4', reps:'25-30', rest:'30s' }
    ]}
  ],
  home_advanced: [
    { day: 'Day 1', title: 'Upper Power', focus: 'Explosive Strength', exercises: [
      { name:'Clap Push-Ups', sets:'4', reps:'8-10', rest:'90s' },
      { name:'Archer Push-Ups', sets:'3', reps:'6 each', rest:'75s' },
      { name:'Handstand Hold', sets:'3', reps:'20-30s', rest:'60s' },
      { name:'Tricep Dips (deep)', sets:'4', reps:'15-20', rest:'60s' }
    ]},
    { day: 'Day 2', title: 'Lower Power', focus: 'Explosive Strength', exercises: [
      { name:'Pistol Squat', sets:'4', reps:'5 each', rest:'90s' },
      { name:'Box Jumps', sets:'4', reps:'8-10', rest:'75s' },
      { name:'Nordic Curl', sets:'3', reps:'5-8', rest:'90s' },
      { name:'Single-Leg Calf Raise', sets:'4', reps:'15 each', rest:'45s' }
    ]},
    { day: 'Day 3', title: 'Core & Conditioning', focus: 'Endurance', exercises: [
      { name:'L-Sit Hold', sets:'4', reps:'10-20s', rest:'60s' },
      { name:'Dragon Flag', sets:'3', reps:'5-8', rest:'90s' },
      { name:'Burpees', sets:'4', reps:'15-20', rest:'60s' },
      { name:'Mountain Climbers', sets:'3', reps:'30 total', rest:'45s' }
    ]}
  ]
};

function selectWorkoutType(type) {
  selectedWorkout = type;
  document.getElementById('gymBtn').classList.toggle('active', type === 'gym');
  document.getElementById('homeBtn').classList.toggle('active', type === 'home');
  document.getElementById('gymPlanGroup').classList.toggle('hidden', type === 'home');
  document.getElementById('homeLevelGroup').classList.toggle('hidden', type === 'gym');
}

function generateWorkoutPlan() {
  let planKey;
  if (selectedWorkout === 'gym') {
    planKey = document.getElementById('gymPlan').value;
  } else {
    planKey = 'home_' + document.getElementById('homeLevel').value;
  }
  const plan = WORKOUT_PLANS[planKey];
  if (!plan) { showToast('Plan not found.', 'error'); return; }

  document.getElementById('workoutPlanResult').innerHTML = plan.map(day => `
    <div class="workout-day-card glass">
      <div class="workout-day-header">
        <span class="day-badge">${day.day}</span>
        <div>
          <div class="day-title">${day.title}</div>
          <div class="day-focus">${day.focus}</div>
        </div>
      </div>
      <table class="exercise-table">
        <thead><tr><th>Exercise</th><th>Sets</th><th>Reps</th><th>Rest</th></tr></thead>
        <tbody>
          ${day.exercises.map(e => `
            <tr>
              <td class="ex-name">${e.name}</td>
              <td class="ex-sets">${e.sets}</td>
              <td class="ex-reps">${e.reps}</td>
              <td class="ex-rest">${e.rest}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`).join('');
  showToast('Workout plan generated! 💪', 'success');
}

/* ══════════════════════════════════════════════════════════════
   EXERCISE LIBRARY
══════════════════════════════════════════════════════════════ */
let activeCategory = 'all';

function renderExerciseLibrary() {
  const categories = ['all', 'chest', 'back', 'shoulders', 'arms', 'legs', 'core'];
  document.getElementById('categoryFilters').innerHTML = categories.map(c => `
    <button class="cat-btn ${c === activeCategory ? 'active' : ''}"
      onclick="filterByCategory('${c}',this)">${c.charAt(0).toUpperCase() + c.slice(1)}</button>`).join('');
  renderExercises();
}

function filterByCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderExercises();
}

function filterExercises() {
  renderExercises();
}

function renderExercises() {
  const search = document.getElementById('exerciseSearch').value.toLowerCase();
  const filtered = EXERCISES.filter(e => {
    const matchCat  = activeCategory === 'all' || e.category === activeCategory;
    const matchSearch = !search || e.name.toLowerCase().includes(search) || e.muscle.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  document.getElementById('exerciseGrid').innerHTML = filtered.length
    ? filtered.map(e => `
        <div class="exercise-card glass">
          <div class="ex-card-header">
            <span class="ex-card-name">${e.name}</span>
            <span class="ex-difficulty ${e.difficulty}">${e.difficulty}</span>
          </div>
          <div class="ex-muscle"><i class="fas fa-crosshairs"></i> ${e.muscle}</div>
          <div class="ex-instructions">${e.instructions}</div>
          <div class="ex-card-footer">
            <span class="ex-tag"><i class="fas fa-layer-group"></i> ${e.sets} sets</span>
            <span class="ex-tag"><i class="fas fa-redo"></i> ${e.reps} reps</span>
          </div>
        </div>`).join('')
    : '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px">No exercises found.</p>';
}

/* ══════════════════════════════════════════════════════════════
   CALORIE BURN CALCULATOR
══════════════════════════════════════════════════════════════ */
const ACTIVITIES = [
  { id:'walking',  label:'Walking',  icon:'fa-walking',  met:3.5 },
  { id:'running',  label:'Running',  icon:'fa-running',  met:9.8 },
  { id:'cycling',  label:'Cycling',  icon:'fa-bicycle',  met:7.5 },
  { id:'swimming', label:'Swimming', icon:'fa-swimmer',  met:8.0 },
  { id:'weights',  label:'Weights',  icon:'fa-dumbbell', met:5.0 }
];

function renderActivityGrid() {
  document.getElementById('activityGrid').innerHTML = ACTIVITIES.map(a => `
    <button class="activity-btn ${a.id === selectedActivity ? 'active' : ''}"
      onclick="selectActivity('${a.id}',this)">
      <i class="fas ${a.icon}"></i>${a.label}
    </button>`).join('');
}

function selectActivity(id, btn) {
  selectedActivity = id;
  document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function calculateBurn() {
  const weight   = +document.getElementById('burnWeight').value;
  const duration = +document.getElementById('burnDuration').value;
  if (!weight || !duration) { showToast('Please enter weight and duration.', 'error'); return; }
  const act      = ACTIVITIES.find(a => a.id === selectedActivity);
  const calories = Math.round((act.met * weight * duration) / 60);
  document.getElementById('burnCalories').textContent = calories;
  document.getElementById('burnDetails').textContent  =
    `${duration} min of ${act.label} at ${weight}kg bodyweight`;
  document.getElementById('burnResult').classList.remove('hidden');
  showToast(`${calories} calories burned! 🔥`, 'success');
}

/* ══════════════════════════════════════════════════════════════
   WATER TRACKER
══════════════════════════════════════════════════════════════ */
function renderWater() {
  if (!currentUser) return;
  const today = new Date().toDateString();
  if (currentUser.fitnessData.waterDate !== today) {
    waterCount = 0;
  } else {
    waterCount = currentUser.fitnessData.waterToday;
  }
  waterGoal = currentUser.fitnessData.waterTarget || 8;
  document.getElementById('waterGoalInput').value = waterGoal;
  updateWaterUI();
}

function updateWaterUI() {
  const pct = Math.min(100, Math.round((waterCount / waterGoal) * 100));
  document.getElementById('waterCount').textContent       = waterCount;
  document.getElementById('waterGoalDisplay').textContent = waterGoal;
  document.getElementById('waterBarFill').style.width     = pct + '%';
  document.getElementById('waterPercent').textContent     = pct + '%';
  document.getElementById('waterFill').style.height       = pct + '%';
  renderGlasses();
  updateDashWater();
}

function renderGlasses() {
  const grid = document.getElementById('glassesGrid');
  grid.innerHTML = '';
  for (let i = 0; i < waterGoal; i++) {
    const div = document.createElement('div');
    div.className = `glass-item ${i < waterCount ? 'filled' : ''}`;
    div.textContent = i < waterCount ? '💧' : '🥛';
    grid.appendChild(div);
  }
}

async function addWater() {
  if (waterCount >= waterGoal) { showToast('Daily goal reached! 🎉', 'info'); return; }
  waterCount++;
  updateWaterUI();
  await syncWater();
  showToast('Glass added! 💧', 'success');
}

async function removeWater() {
  if (waterCount <= 0) return;
  waterCount--;
  updateWaterUI();
  await syncWater();
}

async function resetWater() {
  waterCount = 0;
  updateWaterUI();
  await syncWater();
  showToast('Water tracker reset.', 'info');
}

async function quickAddWater() {
  if (waterCount >= waterGoal) { showToast('Daily goal reached! 🎉', 'info'); return; }
  waterCount++;
  if (currentUser) currentUser.fitnessData.waterToday = waterCount;
  updateDashWater();
  await syncWater();
  showToast('Glass added! 💧', 'success');
}

async function updateWaterGoal() {
  waterGoal = +document.getElementById('waterGoalInput').value || 8;
  if (currentUser) currentUser.fitnessData.waterTarget = waterGoal;
  updateWaterUI();
  await apiFetch('/user/fitness', 'PUT', { waterTarget: waterGoal });
}

async function syncWater() {
  if (!currentUser) return;
  currentUser.fitnessData.waterToday = waterCount;
  try { await apiFetch('/user/water', 'PUT', { waterToday: waterCount }); } catch {}
}

/* ══════════════════════════════════════════════════════════════
   DAILY GOALS
══════════════════════════════════════════════════════════════ */
function quickGoal(text) {
  document.getElementById('newGoalText').value = text;
}

async function addGoal() {
  const text = document.getElementById('newGoalText').value.trim();
  if (!text) { showToast('Please enter a goal.', 'error'); return; }
  try {
    const goal = await apiFetch('/user/goals', 'POST', { text });
    currentUser.fitnessData.goals.push(goal);
    document.getElementById('newGoalText').value = '';
    renderGoals();
    renderDashGoals();
    showToast('Goal added! 🎯', 'success');
  } catch { showToast('Failed to add goal.', 'error'); }
}

async function toggleGoal(id) {
  const goal = currentUser.fitnessData.goals.find(g => g.id === id);
  if (!goal) return;
  try {
    const updated = await apiFetch(`/user/goals/${id}`, 'PUT', { completed: !goal.completed });
    const idx = currentUser.fitnessData.goals.findIndex(g => g.id === id);
    currentUser.fitnessData.goals[idx] = updated;
    renderGoals();
    renderDashGoals();
    if (updated.completed) showToast('Goal completed! ✅', 'success');
  } catch { showToast('Failed to update goal.', 'error'); }
}

async function deleteGoal(id) {
  try {
    await apiFetch(`/user/goals/${id}`, 'DELETE');
    currentUser.fitnessData.goals = currentUser.fitnessData.goals.filter(g => g.id !== id);
    renderGoals();
    renderDashGoals();
    showToast('Goal deleted.', 'info');
  } catch { showToast('Failed to delete goal.', 'error'); }
}

function renderGoals() {
  if (!currentUser) return;
  const goals     = currentUser.fitnessData.goals;
  const total     = goals.length;
  const completed = goals.filter(g => g.completed).length;
  const pending   = total - completed;
  document.getElementById('totalGoals').textContent     = total;
  document.getElementById('completedGoals').textContent = completed;
  document.getElementById('pendingGoals').textContent   = pending;

  const el = document.getElementById('goalsList');
  if (!goals.length) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:14px;text-align:center;padding:20px">No goals yet. Add your first goal!</p>';
    return;
  }
  el.innerHTML = goals.map(g => `
    <div class="goal-item ${g.completed ? 'completed' : ''}">
      <div class="goal-check ${g.completed ? 'done' : ''}" onclick="toggleGoal('${g.id}')">
        ${g.completed ? '<i class="fas fa-check"></i>' : ''}
      </div>
      <span class="goal-text">${g.text}</span>
      <button class="goal-delete" onclick="deleteGoal('${g.id}')"><i class="fas fa-trash"></i></button>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════════
   FITNESS CALCULATORS
══════════════════════════════════════════════════════════════ */
function showCalcTab(tab, btn) {
  document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.calc-tab').forEach(b => b.classList.remove('active'));
  document.getElementById(`calc-${tab}`).classList.add('active');
  btn.classList.add('active');
}

function calcBMI() {
  const h = +document.getElementById('bmiHeight').value / 100;
  const w = +document.getElementById('bmiWeight').value;
  if (!h || !w) { showToast('Please enter height and weight.', 'error'); return; }
  const bmi = (w / (h * h)).toFixed(1);
  let cat, color;
  if      (bmi < 18.5) { cat = 'Underweight'; color = '#00bcd4'; }
  else if (bmi < 25)   { cat = 'Normal Weight'; color = '#43e97b'; }
  else if (bmi < 30)   { cat = 'Overweight'; color = '#ffc107'; }
  else                 { cat = 'Obese'; color = '#ff4757'; }
  const el = document.getElementById('bmiResult');
  el.classList.remove('hidden');
  el.innerHTML = `
    <span class="result-big">${bmi}</span>
    <span class="result-label">BMI Score</span>
    <span class="result-category" style="background:${color}20;color:${color}">${cat}</span>
    <br><small style="color:var(--text-muted)">Healthy range: 18.5 – 24.9</small>`;
}

function toggleHip() {
  const isFemale = document.getElementById('bfGender').value === 'female';
  document.getElementById('bfHipGroup').style.display = isFemale ? 'block' : 'none';
}

function calcBodyFat() {
  const gender = document.getElementById('bfGender').value;
  const height = +document.getElementById('bfHeight').value;
  const waist  = +document.getElementById('bfWaist').value;
  const neck   = +document.getElementById('bfNeck').value;
  const hip    = +document.getElementById('bfHip').value;
  if (!height || !waist || !neck) { showToast('Please fill in all fields.', 'error'); return; }
  let bf;
  if (gender === 'male') {
    bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
  } else {
    if (!hip) { showToast('Please enter hip measurement.', 'error'); return; }
    bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
  }
  bf = Math.max(3, Math.min(50, bf)).toFixed(1);
  let cat, color;
  if (gender === 'male') {
    if      (bf < 6)  { cat = 'Essential Fat'; color = '#00bcd4'; }
    else if (bf < 14) { cat = 'Athletic';       color = '#43e97b'; }
    else if (bf < 18) { cat = 'Fitness';        color = '#43e97b'; }
    else if (bf < 25) { cat = 'Average';        color = '#ffc107'; }
    else              { cat = 'Obese';           color = '#ff4757'; }
  } else {
    if      (bf < 14) { cat = 'Essential Fat'; color = '#00bcd4'; }
    else if (bf < 21) { cat = 'Athletic';       color = '#43e97b'; }
    else if (bf < 25) { cat = 'Fitness';        color = '#43e97b'; }
    else if (bf < 32) { cat = 'Average';        color = '#ffc107'; }
    else              { cat = 'Obese';           color = '#ff4757'; }
  }
  const el = document.getElementById('bfResult');
  el.classList.remove('hidden');
  el.innerHTML = `
    <span class="result-big">${bf}%</span>
    <span class="result-label">Body Fat Percentage</span>
    <span class="result-category" style="background:${color}20;color:${color}">${cat}</span>`;
}

function calcIdealWeight() {
  const gender = document.getElementById('iwGender').value;
  const height = +document.getElementById('iwHeight').value;
  if (!height) { showToast('Please enter height.', 'error'); return; }
  const hIn = height / 2.54;
  const over5ft = Math.max(0, hIn - 60);
  const devine  = gender === 'male' ? 50 + 2.3 * over5ft : 45.5 + 2.3 * over5ft;
  const miller  = gender === 'male' ? 56.2 + 1.41 * over5ft : 53.1 + 1.36 * over5ft;
  const hamwi   = gender === 'male' ? 48 + 2.7 * over5ft : 45.4 + 2.27 * over5ft;
  const avg     = ((devine + miller + hamwi) / 3).toFixed(1);
  const el = document.getElementById('iwResult');
  el.classList.remove('hidden');
  el.innerHTML = `
    <span class="result-big">${avg} kg</span>
    <span class="result-label">Ideal Body Weight (average of 3 formulas)</span>
    <br><small style="color:var(--text-muted)">
      Devine: ${devine.toFixed(1)}kg &nbsp;|&nbsp;
      Miller: ${miller.toFixed(1)}kg &nbsp;|&nbsp;
      Hamwi: ${hamwi.toFixed(1)}kg
    </small>`;
}

function calcMacro() {
  const cal  = +document.getElementById('macroCalories').value;
  const goal = document.getElementById('macroGoal').value;
  if (!cal) { showToast('Please enter calories.', 'error'); return; }
  let pPct, cPct, fPct;
  if      (goal === 'loss')     { pPct=0.35; cPct=0.40; fPct=0.25; }
  else if (goal === 'gain')     { pPct=0.30; cPct=0.45; fPct=0.25; }
  else                          { pPct=0.25; cPct=0.50; fPct=0.25; }
  const protein = Math.round((cal * pPct) / 4);
  const carbs   = Math.round((cal * cPct) / 4);
  const fats    = Math.round((cal * fPct) / 9);
  const el = document.getElementById('macroResult');
  el.classList.remove('hidden');
  el.innerHTML = `
    <strong>Daily Macros for ${cal} calories</strong><br><br>
    🥩 <strong>Protein:</strong> ${protein}g (${Math.round(pPct*100)}%)<br>
    🍚 <strong>Carbohydrates:</strong> ${carbs}g (${Math.round(cPct*100)}%)<br>
    🥑 <strong>Fats:</strong> ${fats}g (${Math.round(fPct*100)}%)<br><br>
    <small style="color:var(--text-muted)">Adjust based on your body's response over 2-4 weeks.</small>`;
}

/* ══════════════════════════════════════════════════════════════
   STREAK SYSTEM
══════════════════════════════════════════════════════════════ */
function renderStreak() {
  if (!currentUser) return;
  const fd = currentUser.fitnessData;
  document.getElementById('streakCurrent').textContent = fd.streak;
  document.getElementById('streakBest').textContent    = fd.bestStreak;
  document.getElementById('streakWeekly').textContent  = `${Math.min(fd.streak, 7)}/7`;
  document.getElementById('streakTotal').textContent   = fd.bestStreak;
  document.getElementById('sidebarStreak').textContent = fd.streak;

  let msg = 'Start your streak today!';
  if      (fd.streak >= 30) msg = '🏆 Incredible! 30+ day streak!';
  else if (fd.streak >= 14) msg = '🔥 Two weeks strong! Keep going!';
  else if (fd.streak >= 7)  msg = '⚡ One week streak! Amazing!';
  else if (fd.streak >= 3)  msg = '💪 3 days in! Building momentum!';
  else if (fd.streak >= 1)  msg = '🌟 Great start! Keep it up!';
  document.getElementById('streakMessage').textContent = msg;
  renderWeekGrid();
}

function renderWeekGrid() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const today = new Date().getDay();
  const streak = currentUser?.fitnessData?.streak || 0;
  document.getElementById('weekGrid').innerHTML = days.map((d, i) => {
    const isToday  = (i + 1) % 7 === today % 7;
    const isActive = i >= (7 - Math.min(streak, 7));
    return `
      <div class="week-day ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}">
        <span class="week-day-name">${d}</span>
        <span class="week-day-icon">${isActive ? '✅' : '⬜'}</span>
      </div>`;
  }).join('');
}

/* ══════════════════════════════════════════════════════════════
   PROGRESS TRACKER
══════════════════════════════════════════════════════════════ */
async function logProgress() {
  const weight  = +document.getElementById('progWeight').value;
  const calories= +document.getElementById('progCalories').value;
  const water   = +document.getElementById('progWater').value;
  const workout = document.getElementById('progWorkout').value;
  if (!weight && !calories) { showToast('Please enter at least weight or calories.', 'error'); return; }
  try {
    const entry = await apiFetch('/user/progress', 'POST', { weight, calories, water, workout });
    currentUser.fitnessData.progress.push(entry);
    renderProgress();
    showToast('Progress logged! 📈', 'success');
    document.getElementById('progWeight').value   = '';
    document.getElementById('progCalories').value = '';
    document.getElementById('progWater').value    = '';
  } catch { showToast('Failed to log progress.', 'error'); }
}

function renderProgress() {
  if (!currentUser) return;
  const progress = currentUser.fitnessData.progress.slice(-14);
  renderProgressCharts(progress);
  renderProgressHistory();
}

function renderProgressCharts(data) {
  const labels  = data.map(p => new Date(p.date).toLocaleDateString('en', { month:'short', day:'numeric' }));
  const weights = data.map(p => p.weight || null);
  const cals    = data.map(p => p.calories || null);
  const chartOpts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#9999bb' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#9999bb' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  if (weightChart) weightChart.destroy();
  const wCtx = document.getElementById('weightChart').getContext('2d');
  weightChart = new Chart(wCtx, {
    type: 'line',
    data: {
      labels,
      datasets: [{ data: weights, borderColor: '#6c63ff', backgroundColor: 'rgba(108,99,255,0.1)',
        tension: 0.4, fill: true, pointBackgroundColor: '#6c63ff', pointRadius: 4 }]
    },
    options: chartOpts
  });

  if (calorieChart) calorieChart.destroy();
  const cCtx = document.getElementById('calorieChart').getContext('2d');
  calorieChart = new Chart(cCtx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ data: cals, backgroundColor: 'rgba(255,193,7,0.6)', borderColor: '#ffc107',
        borderWidth: 1, borderRadius: 6 }]
    },
    options: chartOpts
  });
}

function renderProgressHistory() {
  const progress = [...currentUser.fitnessData.progress].reverse().slice(0, 10);
  const el = document.getElementById('progressHistory');
  if (!progress.length) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:14px;text-align:center;padding:20px">No progress logged yet.</p>';
    return;
  }
  el.innerHTML = progress.map(p => `
    <div class="history-item">
      <span class="history-date">${new Date(p.date).toLocaleDateString()}</span>
      <div class="history-stats">
        ${p.weight   ? `<span class="history-stat">⚖️ <span>${p.weight}kg</span></span>` : ''}
        ${p.calories ? `<span class="history-stat">🔥 <span>${p.calories} kcal</span></span>` : ''}
        ${p.water    ? `<span class="history-stat">💧 <span>${p.water} glasses</span></span>` : ''}
        ${p.workout  ? `<span class="history-stat">💪 <span>${p.workout === 'yes' ? 'Workout ✅' : 'Rest day'}</span></span>` : ''}
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════════
   FITNESS NOTES
══════════════════════════════════════════════════════════════ */
async function addNote() {
  const title   = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteContent').value.trim();
  const type    = document.getElementById('noteType').value;
  if (!title || !content) { showToast('Please fill in title and content.', 'error'); return; }
  try {
    const note = await apiFetch('/user/notes', 'POST', { title, content, type });
    currentUser.fitnessData.notes.push(note);
    document.getElementById('noteTitle').value   = '';
    document.getElementById('noteContent').value = '';
    renderNotes();
    showToast('Note saved! 📝', 'success');
  } catch { showToast('Failed to save note.', 'error'); }
}

async function deleteNote(id) {
  try {
    await apiFetch(`/user/notes/${id}`, 'DELETE');
    currentUser.fitnessData.notes = currentUser.fitnessData.notes.filter(n => n.id !== id);
    renderNotes();
    showToast('Note deleted.', 'info');
  } catch { showToast('Failed to delete note.', 'error'); }
}

function filterNotes(type, btn) {
  currentNoteFilter = type;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderNotes();
}

function renderNotes() {
  if (!currentUser) return;
  let notes = currentUser.fitnessData.notes;
  if (currentNoteFilter !== 'all') notes = notes.filter(n => n.type === currentNoteFilter);
  const el = document.getElementById('notesList');
  if (!notes.length) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:14px;text-align:center;padding:20px">No notes yet.</p>';
    return;
  }
  el.innerHTML = [...notes].reverse().map(n => `
    <div class="note-card glass">
      <div class="note-card-header">
        <span class="note-title">${n.title}</span>
        <span class="note-type-badge ${n.type}">${n.type}</span>
      </div>
      <div class="note-content">${n.content}</div>
      <div class="note-footer">
        <span class="note-date">${new Date(n.createdAt).toLocaleDateString()}</span>
        <button class="note-delete" onclick="deleteNote('${n.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════════
   WEEKLY REPORT
══════════════════════════════════════════════════════════════ */
function renderWeeklyReport() {
  if (!currentUser) return;
  const progress = currentUser.fitnessData.progress.slice(-7);
  const goals    = currentUser.fitnessData.goals;
  const completed = goals.filter(g => g.completed).length;
  const avgCal   = progress.length ? Math.round(progress.reduce((s,p) => s + (p.calories||0), 0) / progress.length) : 0;
  const avgWater = progress.length ? (progress.reduce((s,p) => s + (p.water||0), 0) / progress.length).toFixed(1) : 0;
  const workouts = progress.filter(p => p.workout === 'yes').length;

  document.getElementById('weeklyReport').innerHTML = `
    <div class="report-header glass">
      <h3>📊 Weekly Fitness Report</h3>
      <p>Week of ${new Date(Date.now() - 7*86400000).toLocaleDateString()} – ${new Date().toLocaleDateString()}</p>
    </div>
    <div class="report-grid">
      <div class="report-stat glass"><span class="report-stat-val">${currentUser.fitnessData.streak}</span><span class="report-stat-label">Current Streak</span></div>
      <div class="report-stat glass"><span class="report-stat-val">${workouts}/7</span><span class="report-stat-label">Workouts Done</span></div>
      <div class="report-stat glass"><span class="report-stat-val">${completed}</span><span class="report-stat-label">Goals Completed</span></div>
      <div class="report-stat glass"><span class="report-stat-val">${avgCal}</span><span class="report-stat-label">Avg Daily Calories</span></div>
      <div class="report-stat glass"><span class="report-stat-val">${avgWater}</span><span class="report-stat-label">Avg Water (glasses)</span></div>
      <div class="report-stat glass"><span class="report-stat-val">${currentUser.fitnessData.notes.length}</span><span class="report-stat-label">Notes Saved</span></div>
    </div>
    <div class="report-chart glass">
      <h3>Progress This Week</h3>
      <canvas id="reportChart"></canvas>
    </div>`;

  setTimeout(() => {
    const ctx = document.getElementById('reportChart');
    if (!ctx) return;
    new Chart(ctx.getContext('2d'), {
      type: 'line',
      data: {
        labels: progress.map(p => new Date(p.date).toLocaleDateString('en', { weekday:'short' })),
        datasets: [
          { label:'Calories', data: progress.map(p => p.calories||0), borderColor:'#ffc107', tension:0.4, fill:false },
          { label:'Water',    data: progress.map(p => (p.water||0)*100), borderColor:'#00bcd4', tension:0.4, fill:false }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color:'#9999bb' } } },
        scales: {
          x: { ticks:{ color:'#9999bb' }, grid:{ color:'rgba(255,255,255,0.05)' } },
          y: { ticks:{ color:'#9999bb' }, grid:{ color:'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }, 100);
}

/* ══════════════════════════════════════════════════════════════
   AI CHATBOT
══════════════════════════════════════════════════════════════ */
function sendSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendChatMessage();
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';
  appendChatMsg(text, 'user');
  showTyping();
  setTimeout(() => {
    removeTyping();
    const response = getBotResponse(text);
    appendChatMsg(response, 'bot');
  }, 800 + Math.random() * 700);
}

function appendChatMsg(text, sender) {
  const msgs = document.getElementById('chatMessages');
  const div  = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  const icon = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
  div.innerHTML = `
    <div class="msg-avatar">${icon}</div>
    <div class="msg-bubble"><p>${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div  = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="msg-avatar"><i class="fas fa-robot"></i></div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
      </div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

function getBotResponse(msg) {
  const m = msg.toLowerCase();
  let pool;
  if      (m.includes('lose weight') || m.includes('fat loss') || m.includes('weight loss')) pool = CHAT_RESPONSES.weight_loss;
  else if (m.includes('muscle') || m.includes('bulk') || m.includes('gain'))                 pool = CHAT_RESPONSES.muscle_gain;
  else if (m.includes('protein'))                                                              pool = CHAT_RESPONSES.protein;
  else if (m.includes('calorie deficit') || m.includes('deficit'))                            pool = CHAT_RESPONSES.calorie_deficit;
  else if (m.includes('workout') || m.includes('exercise') || m.includes('training'))         pool = CHAT_RESPONSES.workout;
  else if (m.includes('cardio') || m.includes('running') || m.includes('hiit'))               pool = CHAT_RESPONSES.cardio;
  else if (m.includes('diet') || m.includes('eat') || m.includes('food') || m.includes('meal')) pool = CHAT_RESPONSES.diet;
  else if (m.includes('motivat') || m.includes('inspire') || m.includes('tired'))             pool = CHAT_RESPONSES.motivation;
  else if (m.includes('water') || m.includes('hydrat'))                                       pool = CHAT_RESPONSES.water;
  else if (m.includes('sleep') || m.includes('rest') || m.includes('recover'))                pool = CHAT_RESPONSES.sleep;
  else                                                                                         pool = CHAT_RESPONSES.default;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ══════════════════════════════════════════════════════════════
   QUOTES
══════════════════════════════════════════════════════════════ */
function renderQuotes() {
  const featured = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  document.getElementById('quotesFeatured').innerHTML = `
    <div class="featured-quote-text">"${featured.text}"</div>
    <div class="featured-quote-author">— ${featured.author}</div>`;

  const rest = QUOTES.filter(q => q !== featured);
  document.getElementById('quotesGrid').innerHTML = rest.map(q => `
    <div class="quote-card glass">
      <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
      <div class="quote-text">"${q.text}"</div>
      <div class="quote-author">— ${q.author}</div>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════════
   ACHIEVEMENTS
══════════════════════════════════════════════════════════════ */
function renderAchievements() {
  if (!currentUser) return;
  document.getElementById('achievementsGrid').innerHTML = ACHIEVEMENTS.map(a => {
    const earned = a.condition(currentUser);
    return `
      <div class="achievement-card glass ${earned ? '' : 'locked'}">
        <div class="achievement-icon">${a.icon}</div>
        <div class="achievement-name">${a.name}</div>
        <div class="achievement-desc">${a.desc}</div>
        <span class="achievement-badge ${earned ? 'earned' : 'locked'}">${earned ? '✅ Earned' : '🔒 Locked'}</span>
      </div>`;
  }).join('');
}

/* ══════════════════════════════════════════════════════════════
   PROFILE
══════════════════════════════════════════════════════════════ */
function renderProfile() {
  if (!currentUser) return;
  const initial = currentUser.username[0].toUpperCase();
  document.getElementById('profileAvatar').textContent = initial;
  document.getElementById('profileName').textContent   = currentUser.username;
  document.getElementById('profileEmail').textContent  = currentUser.email;
  document.getElementById('profileStreak').textContent = currentUser.fitnessData.streak;
  document.getElementById('profileCal').textContent    = currentUser.fitnessData.caloriesTarget;
  document.getElementById('profilePro').textContent    = currentUser.fitnessData.proteinTarget + 'g';
  document.getElementById('editUsername').value = currentUser.username;
  document.getElementById('editAge').value      = currentUser.profile.age || '';
  document.getElementById('editHeight').value   = currentUser.profile.height || '';
  document.getElementById('editWeight').value   = currentUser.profile.weight || '';
  document.getElementById('editGender').value   = currentUser.profile.gender || 'male';
  document.getElementById('editGoal').value     = currentUser.profile.goal || 'loss';
}

async function saveProfile() {
  const username = document.getElementById('editUsername').value.trim();
  const age      = document.getElementById('editAge').value;
  const height   = document.getElementById('editHeight').value;
  const weight   = document.getElementById('editWeight').value;
  const gender   = document.getElementById('editGender').value;
  const goal     = document.getElementById('editGoal').value;
  try {
    const updated = await apiFetch('/user/profile', 'PUT', { username, age, height, weight, gender, goal });
    currentUser = updated;
    updateSidebar();
    renderProfile();
    showToast('Profile saved! ✅', 'success');
  } catch { showToast('Failed to save profile.', 'error'); }
}

/* ══════════════════════════════════════════════════════════════
   SETTINGS
══════════════════════════════════════════════════════════════ */
function loadSettings() {
  const theme = localStorage.getItem('fithub_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('darkModeToggle').checked = theme === 'dark';
}

function toggleTheme() {
  const isDark = document.getElementById('darkModeToggle').checked;
  const theme  = isDark ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('fithub_theme', theme);
  showToast(`${isDark ? 'Dark' : 'Light'} mode enabled.`, 'info');
}

function toggleNotifications() {
  notifEnabled = document.getElementById('notifToggle').checked;
  showToast(`Notifications ${notifEnabled ? 'enabled' : 'disabled'}.`, 'info');
}

async function confirmReset() {
  if (!confirm('⚠️ This will delete ALL your fitness data. Are you sure?')) return;
  try {
    await apiFetch('/user/reset', 'POST');
    const res = await apiFetch('/auth/me', 'GET');
    currentUser = res;
    waterCount  = 0;
    updateDashboard();
    renderGoals();
    renderNotes();
    renderProgress();
    renderWater();
    renderStreak();
    showToast('All data reset successfully.', 'info');
  } catch { showToast('Failed to reset data.', 'error'); }
}

/* ══════════════════════════════════════════════════════════════
   NOTIFICATIONS
══════════════════════════════════════════════════════════════ */
function startNotifications() {
  renderNotifications();
  if (notifInterval) clearInterval(notifInterval);
  notifInterval = setInterval(() => {
    if (notifEnabled) renderNotifications();
  }, 120000);
}

function renderNotifications() {
  const notifs = [
    { icon:'water',   iconEl:'fa-tint',         title:'Hydration Reminder',  text:'Time to drink a glass of water! 💧' },
    { icon:'workout', iconEl:'fa-dumbbell',      title:'Workout Reminder',    text:'Don\'t forget your workout today! 💪' },
    { icon:'goal',    iconEl:'fa-bullseye',      title:'Goal Check-in',       text:'How are your daily goals going? 🎯' }
  ];
  document.getElementById('notifList').innerHTML = notifs.map(n => `
    <div class="notif-item">
      <div class="notif-icon ${n.icon}"><i class="fas ${n.iconEl}"></i></div>
      <div class="notif-text"><p>${n.title}</p><span>${n.text}</span></div>
    </div>`).join('');
}

function toggleNotifPanel() {
  document.getElementById('notifPanel').classList.toggle('hidden');
}

/* ══════════════════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════════════════ */
let toastTimer = null;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  const icons = { success:'fa-check-circle', error:'fa-exclamation-circle', info:'fa-info-circle' };
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${msg}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

/* ══════════════════════════════════════════════════════════════
   API HELPER
══════════════════════════════════════════════════════════════ */
async function apiFetch(endpoint, method = 'GET', body = null) {
  const opts = {
    method,
    headers: { 'Content-Type':'application/json', Authorization:`Bearer ${authToken}` }
  };
  if (body) opts.body = JSON.stringify(body);
  const res  = await fetch(`${API}${endpoint}`, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

/* ══════════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  autoLogin();
  // Close notif panel on outside click
  document.addEventListener('click', e => {
    const panel = document.getElementById('notifPanel');
    const btn   = e.target.closest('.icon-btn');
    if (!panel.classList.contains('hidden') && !panel.contains(e.target) && !btn) {
      panel.classList.add('hidden');
    }
  });
});
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');

    console.log(sidebar);

    if (!sidebar) {
        alert("Sidebar not found!");
        return;
    }

    sidebar.classList.toggle('show');
}