import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
app.use(express.json());

// In-memory data mirroring Python FastAPI database state for Vite preview container
let formationPlayers = [
  { id: 1, shirt_number: 1, name: 'Alisson', position: 'GK', role_group: 'Goalkeeper', col_position: 1 },
  { id: 2, shirt_number: 26, name: 'Robertson', position: 'LB', role_group: 'Defender', col_position: 3 },
  { id: 3, shirt_number: 4, name: 'Van Dijk', position: 'CB', role_group: 'Defender', col_position: 3 },
  { id: 4, shirt_number: 5, name: 'Konaté', position: 'CB', role_group: 'Defender', col_position: 3 },
  { id: 5, shirt_number: 66, name: 'Arnold', position: 'RB', role_group: 'Defender', col_position: 3 },
  { id: 6, shirt_number: 10, name: 'Mac Allister', position: 'LCM', role_group: 'Midfielder', col_position: 6 },
  { id: 7, shirt_number: 3, name: 'Endo', position: 'CDM', role_group: 'Midfielder', col_position: 6 },
  { id: 8, shirt_number: 8, name: 'Szoboszlai', position: 'RCM', role_group: 'Midfielder', col_position: 6 },
  { id: 9, shirt_number: 7, name: 'Luis Díaz', position: 'LW', role_group: 'Attacker', col_position: 10 },
  { id: 10, shirt_number: 9, name: 'Núñez', position: 'ST', role_group: 'Attacker', col_position: 10 },
  { id: 11, shirt_number: 11, name: 'Salah', position: 'RW', role_group: 'Attacker', col_position: 10 },
];

let squadPlayers = [
  {
    id: 1,
    player_code: '#P-0112',
    name: 'Marcus Rashford',
    position: 'STRIKER',
    shirt_number: 10,
    image_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC7R3gyUC7JhjyrO_myiDqIuiOVgu1n_PyCFtySV2xEbUY-x6k5Mtg2wDiBdMgcR0Gsf7OYX1dAwhHySG3pasn7xK9h_QVwXIG7zK6CdhymLAi4j133NufyQyDwDjc15C-33ys-lNMnzkCnK9ZiqhnTMXzDa1S8gs3jbHlgh9G9sQyz7wAWacNYIu6s4DTX73gyQOQmfPM-lMSTusGQLLvuZ4SJN09GFDw_bGjfl-aEzNzw2S7Q-UT8qw',
  },
  {
    id: 2,
    player_code: '#P-0115',
    name: 'Bruno Fernandes',
    position: 'MIDFIELDER',
    shirt_number: 8,
    image_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbInZbG-lyx5GQEiW7ojglhFkwI4mZt1e-G_ol7XqiXswRRIv3YAUV21cN-QnRyHbJw9SKwKUgjwmYHFr3_szVp7dXgLlO23NT3PR7lpCr0hwkyV1Lu8rM8OYoPSEty28athSutsjOW5JTcAQUPD1hO7bj9au6tF0zBuFl82Bko3mXiz4PEOXdSyRsyEPI4WNC1GT65Cr1rtVDQw1SXqs4RY6RmyyleGKDal59cEjY2wqapmtjVkRKaA',
  },
  {
    id: 3,
    player_code: '#P-0120',
    name: 'Luke Shaw',
    position: 'DEFENDER',
    shirt_number: 23,
    image_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDa8rKcfrztdJ_goAbzJ6xh83Ud_TCxk_seikSC-4vVeeSMDZ2TjEOdR8UzcxRglEBSYkBMfMgfjiYdw0w8wri6QHabFpttC3NDpp-B7vQf-rsGrtblMBTaUctVcc5w8oKQMxrkHigUmgcUzSHpCr2ccQS-ZvIwuiK7qIKgI8Ax2M3NSRP7gm0vS3uSt766_D0Fr50uXiXCc1zY9NtFswNwbm77mJdCAPD2P8bSd-5VDyDo6c09JN9URQ',
  },
  {
    id: 4,
    player_code: '#P-0128',
    name: 'André Onana',
    position: 'GOALKEEPER',
    shirt_number: 24,
    image_url:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdDGxTZmvE8TUFmudUal7EiSSUod2Rofr_B8lOM6Zg-shqhsDXzA1MPkAteiKfWt_fMQg8CCWRKZAPr78gzcYv1gHUJl56ld9ySkfrRynpTVd6ViPRt-U9aQg_-6Dmn9g3HXqiG4rMeHxDJGF3rS0fkBtvQIEGEsMLdw_cSEWgjLVr3xk2DV6eQJLAOg2L9MjbBVyKztEgi076g1orSfekK0_4VBJGSmMxJgBAPzrmx2ymp1WUQgA8PA',
  },
];

let activeMatch = {
  id: 1,
  league: 'Premier League - Week 24',
  match_time: '65:14',
  is_live: true,
  home_team: 'Team Velocity',
  home_score: 2,
  home_logo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7LlFSmokRR6SV7sYsZys2sVl2-X-ma27eb6sITcuV4mosJY1cPsw4krG2KuWP4BQ70ZozYLQdQBUcnBB9Yful3-k29XchpYXQ1XI6LWYtF6rkQlemzdt6e04NmJnq9nFgB0-xDDzbHsbY0Gt3JfyFeMp6_Fx3BCNkGtviDSFyRcCiNhuHvZ2Wi1b6MGOG2-Q4o-2BreexnAgrT58bvYc3PDfGTc_Z99fAHM5eMMW0rsfJJ1Zdrkjvpw',
  away_team: 'FC Elite',
  away_score: 1,
  away_logo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBzKdKp7HIQLMPISiqGHXN2D85s5k7TrsBwxTlf18l_j3OihWB5c_JgI_BcVpLFDNCX3UYoTraWWEsY99ZcSci6PJ0qJyJAMRtIKH7-qHdmi5ijHOxTxekW9AHpCtulw3PkE7XLZLae1-rgpo02bAbW5yRgFSp3MZUW0VzCGpb_vTW8fVgERZJMI8ZYkr3hYELBU4GvkQ0z43z-fLk5gnVSN7gsRGgiNHdGYACO3of-mbPhN3XVYAQ1-w',
  feed_key: 'XRT-77-BND-LIVE',
  stadium: {
    status: 'STADIUM ACTIVE',
    attendance: 54203,
    pitch_temp: '18°C',
  },
  events: [
    { id: 1, minute: "54'", detail: 'M. Rashford (Goal)', team_name: 'Team Velocity', event_type: 'Goal' },
    { id: 2, minute: "42'", detail: 'K. De Bruyne (Yellow Card)', team_name: 'FC Elite', event_type: 'Yellow Card' },
    { id: 3, minute: "28'", detail: 'B. Fernandes (Goal)', team_name: 'Team Velocity', event_type: 'Goal' },
  ],
};

// API Endpoints
app.get('/api/formation', (req, res) => {
  res.json({
    formation: '4-3-3 Attack',
    last_sync: '2m ago',
    attacking_efficiency: 84,
    efficiency_change: '+12%',
    notes: [
      "High defensive line active. Watch for counter-attacks on Arnold's wing.",
      'Salah staying wide to pull wing-backs.',
    ],
    players: formationPlayers,
  });
});

app.get('/api/squad', (req, res) => {
  res.json({
    registered_count: squadPlayers.length,
    total_count: 24,
    squad_fitness: '84%',
    performance_status: 'Peak Performance',
    session_location: 'London Stadium North',
    players: squadPlayers,
  });
});

app.post('/api/squad', (req, res) => {
  const { name, position, shirt_number, image_url } = req.body;
  if (!name || !shirt_number) {
    return res.status(400).json({ detail: 'Name and shirt number are required.' });
  }

  const codeNum = Math.floor(100 + Math.random() * 900);
  const newPlayer = {
    id: squadPlayers.length + 1,
    player_code: `#P-0${codeNum}`,
    name,
    position: (position || 'STRIKER').toUpperCase(),
    shirt_number: Number(shirt_number),
    image_url: image_url || null,
  };

  squadPlayers.push(newPlayer);
  res.status(201).json({ message: 'Player added successfully', player: newPlayer });
});

app.get('/api/match', (req, res) => {
  res.json(activeMatch);
});

app.patch('/api/match/goal', (req, res) => {
  const { team, player_name } = req.body;
  const isHome = (team || '').toLowerCase() === 'home';

  const minuteVal = Math.floor(66 + Math.random() * 24);
  const minuteStr = `${minuteVal}'`;

  if (isHome) {
    activeMatch.home_score += 1;
  } else {
    activeMatch.away_score += 1;
  }

  const scoringTeam = isHome ? activeMatch.home_team : activeMatch.away_team;
  const scorer = player_name || (isHome ? 'M. Rashford' : 'E. Haaland');

  const newEvent = {
    id: activeMatch.events.length + 1,
    minute: minuteStr,
    detail: `${scorer} (Goal)`,
    team_name: scoringTeam,
    event_type: 'Goal',
  };

  activeMatch.events.unshift(newEvent);

  res.json({
    message: `Goal added for ${isHome ? 'home' : 'away'} team!`,
    home_score: activeMatch.home_score,
    away_score: activeMatch.away_score,
    new_event: newEvent,
  });
});

async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
