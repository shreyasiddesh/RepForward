/* ══════════════════════════════════════════
   RepForward — App Logic
   Social Fitness App for Beginners
   ══════════════════════════════════════════ */

// ── State ──
let appState = {
  userName: '',
  level: 'brand-new',
  goal: 'feel-better',
  duration: 20,
  streak: 3,
  bestStreak: 5,
  totalWorkouts: 12,
  totalMinutes: 180,
  setupComplete: false,
  currentExerciseIndex: 0,
  workoutStartTime: null,
  workoutTimerInterval: null,
  weekActivity: [true, true, false, true, false, false, false], // Mon-Sun
  meals: [],
  moods: []
};

// ── Exercise Database ──
const exerciseDB = {
  'brand-new': {
    'feel-better': [
      { name: 'Deep Breathing', reps: '1 minute', tip: 'In through the nose, out through the mouth', icon: '🧘' },
      { name: 'Arm Circles', reps: '10 each way', tip: 'Small circles first, then bigger', icon: '🔄' },
      { name: 'Wall Push-ups', reps: '8 reps', tip: 'Keep your body in a straight line', icon: '💪' },
      { name: 'Seated Leg Raises', reps: '10 each leg', tip: 'Hold for 2 seconds at the top', icon: '🦵' },
      { name: 'Standing March', reps: '1 minute', tip: 'Lift knees to hip height if you can', icon: '🏃' }
    ],
    'get-stronger': [
      { name: 'Bodyweight Squats', reps: '10 reps', tip: 'Go as low as comfortable, back straight', icon: '🏋️' },
      { name: 'Wall Push-ups', reps: '10 reps', tip: 'Chest touches the wall each rep', icon: '💪' },
      { name: 'Standing Calf Raises', reps: '12 reps', tip: 'Rise up slowly, squeeze at the top', icon: '🦶' },
      { name: 'Chair Dips', reps: '8 reps', tip: 'Keep elbows pointing back', icon: '🪑' },
      { name: 'Plank Hold', reps: '20 seconds', tip: 'On knees is perfectly fine to start', icon: '🧱' }
    ],
    'stay-consistent': [
      { name: 'Jumping Jacks', reps: '30 seconds', tip: 'Start slow, find your rhythm', icon: '⭐' },
      { name: 'Bodyweight Squats', reps: '8 reps', tip: 'Feet shoulder-width apart', icon: '🏋️' },
      { name: 'High Knees', reps: '20 seconds', tip: 'March if jumping feels too much', icon: '🏃' },
      { name: 'Push-ups', reps: '5 reps', tip: 'On knees is totally fine', icon: '💪' },
      { name: 'Cool Down Stretch', reps: '1 minute', tip: 'Touch your toes, arms overhead', icon: '🧘' }
    ]
  },
  'getting-back': {
    'feel-better': [
      { name: 'Cat-Cow Stretch', reps: '8 reps', tip: 'Move with your breath', icon: '🐱' },
      { name: 'Bodyweight Squats', reps: '12 reps', tip: 'You remember these!', icon: '🏋️' },
      { name: 'Push-ups', reps: '8 reps', tip: 'Modified or full — your call', icon: '💪' },
      { name: 'Lunges', reps: '8 each leg', tip: 'Step forward, knee stays over ankle', icon: '🦵' },
      { name: 'Plank', reps: '30 seconds', tip: 'Breathe steadily throughout', icon: '🧱' }
    ],
    'get-stronger': [
      { name: 'Squats', reps: '15 reps', tip: 'Go deeper if it feels right', icon: '🏋️' },
      { name: 'Push-ups', reps: '10 reps', tip: 'Full range of motion', icon: '💪' },
      { name: 'Reverse Lunges', reps: '10 each leg', tip: 'Step back, not forward — easier on knees', icon: '🦵' },
      { name: 'Tricep Dips', reps: '10 reps', tip: 'Use a sturdy chair or bench', icon: '🪑' },
      { name: 'Plank', reps: '45 seconds', tip: 'Keep hips level with shoulders', icon: '🧱' }
    ],
    'stay-consistent': [
      { name: 'Jumping Jacks', reps: '45 seconds', tip: 'Get that heart rate up', icon: '⭐' },
      { name: 'Squats', reps: '12 reps', tip: 'Like riding a bike — it comes back', icon: '🏋️' },
      { name: 'Mountain Climbers', reps: '20 seconds', tip: 'Go at your own pace', icon: '🏔️' },
      { name: 'Push-ups', reps: '8 reps', tip: 'Quality over quantity', icon: '💪' },
      { name: 'Burpees', reps: '5 reps', tip: 'Take your time, no rush', icon: '🔥' }
    ]
  },
  'some-experience': {
    'feel-better': [
      { name: 'Sun Salutation Flow', reps: '4 rounds', tip: 'Move with your breath', icon: '☀️' },
      { name: 'Goblet Squats', reps: '12 reps', tip: 'Hold any weight close to chest', icon: '🏋️' },
      { name: 'Push-up Variations', reps: '10 reps', tip: 'Try wide, narrow, or diamond', icon: '💪' },
      { name: 'Single Leg RDL', reps: '8 each leg', tip: 'Focus on balance and control', icon: '🦵' },
      { name: 'Dead Bug', reps: '10 each side', tip: 'Keep lower back pressed to floor', icon: '🐛' }
    ],
    'get-stronger': [
      { name: 'Jump Squats', reps: '12 reps', tip: 'Land softly, go right back down', icon: '🏋️' },
      { name: 'Diamond Push-ups', reps: '10 reps', tip: 'Hands close together under chest', icon: '💪' },
      { name: 'Bulgarian Split Squats', reps: '8 each leg', tip: 'Back foot on a chair', icon: '🦵' },
      { name: 'Pike Push-ups', reps: '8 reps', tip: 'Target those shoulders', icon: '🔺' },
      { name: 'Plank to Push-up', reps: '8 reps', tip: 'Alternate which arm leads', icon: '🧱' }
    ],
    'stay-consistent': [
      { name: 'Burpees', reps: '8 reps', tip: 'Full extension at the top', icon: '🔥' },
      { name: 'Pistol Squat Prep', reps: '6 each leg', tip: 'Hold onto something for balance', icon: '🏋️' },
      { name: 'Clapping Push-ups', reps: '6 reps', tip: 'Explosive push, soft landing', icon: '💪' },
      { name: 'Tuck Jumps', reps: '8 reps', tip: 'Knees to chest at the top', icon: '🦘' },
      { name: 'Hollow Body Hold', reps: '30 seconds', tip: 'Lower back stays on the ground', icon: '🧱' }
    ]
  }
};

// ── Workout Title Generator ──
const workoutTitles = {
  'brand-new': { 'feel-better': 'Gentle Energy Boost', 'get-stronger': 'Foundation Builder', 'stay-consistent': 'Quick Start' },
  'getting-back': { 'feel-better': 'Welcome Back Flow', 'get-stronger': 'Strength Revival', 'stay-consistent': 'The Comeback' },
  'some-experience': { 'feel-better': 'Mind-Body Flow', 'get-stronger': 'Power Circuit', 'stay-consistent': 'The Daily Challenge' }
};

const workoutDescs = {
  'brand-new': 'A gentle introduction to get moving. No equipment needed.',
  'getting-back': 'Ease back in with familiar moves. Your body remembers more than you think.',
  'some-experience': 'Push yourself with focused exercises. You know what you\'re doing.'
};

// ── Friends Data (Demo) ──
const friends = [
  { name: 'Aisha', emoji: '👩‍🦱', streak: 5, status: 'Completed Morning Flow', time: '2h ago', workouts: 8 },
  { name: 'Rahul', emoji: '👨‍🦰', streak: 3, status: 'Started a new challenge', time: '4h ago', workouts: 6 },
  { name: 'Meera', emoji: '👩', streak: 7, status: 'Hit a 7-day streak! 🔥', time: '6h ago', workouts: 10 }
];

// ── Init ──
function init() {
  // Load saved state
  const saved = localStorage.getItem('repforward_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      appState = { ...appState, ...parsed };
    } catch(e) {}
  }

  if (appState.setupComplete) {
    showMainApp();
  }

  updateGreeting();
  renderExerciseList();
  renderFriendFeed();
  renderFriendList();
  renderLeaderboard();
  renderWeekGrid();
  renderChallengeDots();
  updateSettings();
}

function saveState() {
  localStorage.setItem('repforward_state', JSON.stringify(appState));
}

// ══════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function showSetup() {
  showScreen('screen-setup');
}

function skipToHome() {
  appState.userName = 'friend';
  appState.setupComplete = true;
  saveState();
  showMainApp();
}

function showMainApp() {
  showScreen('screen-main');
  updateGreeting();
  document.getElementById('userNameDisplay').textContent = appState.userName || 'friend';
  document.getElementById('streakCount').textContent = appState.streak;
  document.getElementById('todayTime').textContent = appState.duration + ' min';

  const title = workoutTitles[appState.level]?.[appState.goal] || 'Full Body Starter';
  document.getElementById('todayTitle').textContent = title;
  document.getElementById('todayDesc').textContent = workoutDescs[appState.level] || workoutDescs['brand-new'];

  renderExerciseList();
  renderFriendFeed();
  renderWeekGrid();
  renderChallengeDots();
  updateSettings();
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  document.getElementById('tab-' + tabId).classList.add('active');

  const navItems = document.querySelectorAll('.nav-item');
  const tabs = ['home', 'progress', 'friends', 'settings'];
  const idx = tabs.indexOf(tabId);
  if (idx >= 0) navItems[idx].classList.add('active');

  // Scroll to top
  document.getElementById('tab-' + tabId).scrollTop = 0;
}

// ══════════════════════════════════════
// SETUP FLOW
// ══════════════════════════════════════
let currentSetupStep = 1;

function nextSetupStep(step) {
  if (step === 2) {
    const name = document.getElementById('userName').value.trim();
    if (!name) {
      showToast('Please enter your name');
      return;
    }
    appState.userName = name;
  }

  document.getElementById('setup-step-' + currentSetupStep).classList.remove('active');
  document.getElementById('setup-step-' + step).classList.add('active');
  currentSetupStep = step;

  document.getElementById('setupProgressBar').style.width = (step * 25) + '%';
}

function selectOption(el, type, value) {
  el.parentElement.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  appState[type] = value;
}

function selectTime(el, minutes) {
  document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  appState.duration = minutes;
}

function completeSetup() {
  appState.setupComplete = true;
  appState.streak = 0;
  appState.totalWorkouts = 0;
  appState.totalMinutes = 0;
  appState.bestStreak = 0;
  saveState();

  showToast('Welcome, ' + appState.userName + '! 🎉');
  showMainApp();
}

// ══════════════════════════════════════
// HOME
// ══════════════════════════════════════
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';

  const el = document.getElementById('greetingText');
  if (el) el.textContent = greeting;
}

function getExercises() {
  const level = appState.level || 'brand-new';
  const goal = appState.goal || 'feel-better';
  return exerciseDB[level]?.[goal] || exerciseDB['brand-new']['feel-better'];
}

function renderExerciseList() {
  const exercises = getExercises();
  const container = document.getElementById('exerciseList');
  if (!container) return;

  container.innerHTML = exercises.map(ex => `
    <div class="exercise-item">
      <span class="exercise-dot"></span>
      <span class="exercise-name">${ex.name}</span>
      <span class="exercise-detail">${ex.reps}</span>
    </div>
  `).join('');
}

function renderFriendFeed() {
  const container = document.getElementById('friendFeed');
  if (!container) return;

  container.innerHTML = friends.slice(0, 2).map(f => `
    <div class="friend-activity">
      <div class="friend-avatar" style="background: rgba(183,255,0,0.1);">${f.emoji}</div>
      <div class="friend-activity-info">
        <div class="friend-activity-name">${f.name}</div>
        <div class="friend-activity-text">${f.status}</div>
      </div>
      <div class="friend-activity-time">${f.time}</div>
    </div>
  `).join('');
}

function renderChallengeDots() {
  const container = document.getElementById('challengeDots');
  if (!container) return;

  const days = 7;
  const done = 3;
  container.innerHTML = Array.from({length: days}, (_, i) =>
    `<div class="challenge-dot ${i < done ? 'filled' : ''}"></div>`
  ).join('');
}

// ══════════════════════════════════════
// WORKOUT
// ══════════════════════════════════════
function startWorkout() {
  appState.currentExerciseIndex = 0;
  appState.workoutStartTime = Date.now();

  document.getElementById('workoutModal').classList.add('active');

  const exercises = getExercises();
  document.getElementById('exerciseTotal').textContent = exercises.length;

  showExercise(0);
  startTimer();
}

function showExercise(index) {
  const exercises = getExercises();
  if (index >= exercises.length) {
    completeWorkout();
    return;
  }

  const ex = exercises[index];
  document.getElementById('exerciseNum').textContent = index + 1;
  document.getElementById('currentExerciseName').textContent = ex.name;
  document.getElementById('currentExerciseReps').textContent = ex.reps;
  document.getElementById('currentExerciseTip').textContent = ex.tip;
  document.getElementById('exerciseVisual').textContent = ex.icon;

  if (index === exercises.length - 1) {
    document.getElementById('nextExerciseBtn').textContent = 'Finish workout! 🎉';
  } else {
    document.getElementById('nextExerciseBtn').textContent = 'Done → Next';
  }
}

function nextExercise() {
  appState.currentExerciseIndex++;
  showExercise(appState.currentExerciseIndex);
}

function skipExercise() {
  appState.currentExerciseIndex++;
  showExercise(appState.currentExerciseIndex);
}

function startTimer() {
  if (appState.workoutTimerInterval) clearInterval(appState.workoutTimerInterval);

  appState.workoutTimerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - appState.workoutStartTime) / 1000);
    const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const secs = (elapsed % 60).toString().padStart(2, '0');
    const el = document.getElementById('workoutTimer');
    if (el) el.textContent = mins + ':' + secs;
  }, 1000);
}

function completeWorkout() {
  clearInterval(appState.workoutTimerInterval);

  const elapsed = Math.floor((Date.now() - appState.workoutStartTime) / 1000);
  const minutes = Math.max(1, Math.floor(elapsed / 60));

  appState.totalWorkouts++;
  appState.totalMinutes += minutes;
  appState.streak++;
  if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;

  // Mark today in week activity
  const today = new Date().getDay();
  const dayIndex = today === 0 ? 6 : today - 1;
  appState.weekActivity[dayIndex] = true;

  saveState();

  // Close workout modal, show complete modal
  document.getElementById('workoutModal').classList.remove('active');

  document.getElementById('completeDuration').textContent = minutes;
  document.getElementById('completeExercises').textContent = getExercises().length;
  document.getElementById('completeStreak').textContent = appState.streak;

  const messages = [
    'You just moved forward. 💪',
    'Another step in the right direction!',
    'Your future self will thank you.',
    'That\'s how champions are built.',
    'Small steps, big results.'
  ];
  document.getElementById('completeMessage').textContent = messages[Math.floor(Math.random() * messages.length)];

  document.getElementById('completeModal').classList.add('active');
}

function closeWorkout() {
  clearInterval(appState.workoutTimerInterval);
  document.getElementById('workoutModal').classList.remove('active');
}

function closeComplete() {
  document.getElementById('completeModal').classList.remove('active');

  // Update displays
  document.getElementById('streakCount').textContent = appState.streak;
  document.getElementById('totalWorkouts').textContent = appState.totalWorkouts;
  document.getElementById('totalMinutes').textContent = appState.totalMinutes;
  document.getElementById('currentStreak').textContent = appState.streak;
  document.getElementById('bestStreak').textContent = appState.bestStreak;
  document.getElementById('weekWorkouts').textContent = appState.weekActivity.filter(Boolean).length + ' workouts';

  renderWeekGrid();
}

function shareWorkout() {
  showToast('Shared with your crew! 🎉');
}

// ══════════════════════════════════════
// MEAL & MOOD LOGGING
// ══════════════════════════════════════
function showMealLog() {
  document.getElementById('mealModal').classList.add('active');
}

function closeMealLog() {
  document.getElementById('mealModal').classList.remove('active');
}

function logMeal(type) {
  const labels = { balanced: 'Balanced meal', protein: 'Protein-heavy', light: 'Light snack', treat: 'Treat meal' };
  appState.meals.push({ type, time: Date.now() });
  saveState();
  closeMealLog();
  showToast(labels[type] + ' logged! 🍽️');
}

function showMoodCheck() {
  document.getElementById('moodModal').classList.add('active');
}

function closeMoodCheck() {
  document.getElementById('moodModal').classList.remove('active');
}

function logMood(mood) {
  const responses = {
    great: 'Awesome! Perfect day for a workout! 🌟',
    good: 'Nice! Let\'s keep that energy going! ✨',
    okay: 'That\'s totally fine. Even 10 minutes helps.',
    tired: 'Rest is part of the plan. Try something gentle?',
    stressed: 'Movement helps with stress. Start small.'
  };
  appState.moods.push({ mood, time: Date.now() });
  saveState();
  closeMoodCheck();
  showToast(responses[mood]);
}

// ══════════════════════════════════════
// PROGRESS
// ══════════════════════════════════════
function renderWeekGrid() {
  const container = document.getElementById('weekGrid');
  if (!container) return;

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;

  container.innerHTML = days.map((day, i) => {
    const isActive = appState.weekActivity[i];
    const isToday = i === todayIdx;
    return `
      <div class="week-day">
        <span class="week-day-label">${day}</span>
        <div class="week-day-dot ${isActive ? 'active' : ''} ${isToday && !isActive ? 'today' : ''}">
          ${isActive ? '✓' : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ══════════════════════════════════════
// FRIENDS
// ══════════════════════════════════════
function renderFriendList() {
  const container = document.getElementById('friendList');
  if (!container) return;

  container.innerHTML = friends.map(f => `
    <div class="friend-row">
      <div class="friend-avatar" style="background: rgba(183,255,0,0.1);">${f.emoji}</div>
      <div class="friend-row-info">
        <div class="friend-row-name">${f.name}</div>
        <div class="friend-row-status">${f.status}</div>
      </div>
      <div class="friend-row-streak">🔥 ${f.streak}</div>
    </div>
  `).join('');
}

function renderLeaderboard() {
  const container = document.getElementById('leaderboard');
  if (!container) return;

  const board = [
    ...friends.map(f => ({ name: f.name, score: f.workouts })),
    { name: appState.userName || 'You', score: appState.totalWorkouts, isYou: true }
  ].sort((a, b) => b.score - a.score);

  const rankClasses = ['gold', 'silver', 'bronze'];

  container.innerHTML = board.map((entry, i) => `
    <div class="leaderboard-row ${entry.isYou ? 'you' : ''}">
      <span class="leaderboard-rank ${rankClasses[i] || ''}">${i + 1}</span>
      <span class="leaderboard-name">${entry.isYou ? entry.name + ' (you)' : entry.name}</span>
      <span class="leaderboard-score">${entry.score} workouts</span>
    </div>
  `).join('');
}

function selectChallenge(el) {
  document.querySelectorAll('.challenge-opt').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function createChallenge() {
  showToast('Challenge created! Invite friends to join 🏆');
}

// ══════════════════════════════════════
// INVITE
// ══════════════════════════════════════
function showInviteModal() {
  document.getElementById('inviteModal').classList.add('active');
}

function closeInviteModal() {
  document.getElementById('inviteModal').classList.remove('active');
}

function copyInviteLink() {
  const link = document.getElementById('inviteLink').textContent;
  navigator.clipboard?.writeText('https://' + link).then(() => {
    showToast('Link copied! 📋');
  }).catch(() => {
    showToast('Link copied! 📋');
  });
}

function shareInvite(method) {
  const text = 'Join me on RepForward! Every rep moves you forward 💪';
  const url = 'https://repforward.app/join/abc123';

  if (navigator.share) {
    navigator.share({ title: 'RepForward', text, url }).catch(() => {});
  } else {
    showToast('Share link copied! 📤');
  }
}

// ══════════════════════════════════════
// SETTINGS
// ══════════════════════════════════════
function updateSettings() {
  const levelLabels = { 'brand-new': 'Beginner', 'getting-back': 'Getting back', 'some-experience': 'Intermediate' };
  const goalLabels = { 'feel-better': 'Feel better', 'get-stronger': 'Get stronger', 'stay-consistent': 'Stay consistent' };

  const dur = document.getElementById('settingDuration');
  const lvl = document.getElementById('settingLevel');
  const gl = document.getElementById('settingGoal');
  const nm = document.getElementById('settingName');

  if (dur) dur.textContent = appState.duration + ' min';
  if (lvl) lvl.textContent = levelLabels[appState.level] || 'Beginner';
  if (gl) gl.textContent = goalLabels[appState.goal] || 'Feel better';
  if (nm) nm.textContent = appState.userName || '—';
}

function resetApp() {
  if (confirm('Reset the app? This will clear all your data.')) {
    localStorage.removeItem('repforward_state');
    appState = {
      userName: '', level: 'brand-new', goal: 'feel-better', duration: 20,
      streak: 0, bestStreak: 0, totalWorkouts: 0, totalMinutes: 0,
      setupComplete: false, currentExerciseIndex: 0,
      workoutStartTime: null, workoutTimerInterval: null,
      weekActivity: [false,false,false,false,false,false,false],
      meals: [], moods: []
    };
    showScreen('screen-onboarding');
    showToast('App reset. Fresh start! 🌱');
  }
}

// ══════════════════════════════════════
// TOAST
// ══════════════════════════════════════
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ══════════════════════════════════════
// START
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', init);
