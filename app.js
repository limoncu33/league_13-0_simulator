// ==========================================
// GLOBAL STATE & DOM
// ==========================================
let database = [];
let draftedTeam = { top: null, jng: null, mid: null, bot: null, sup: null };
let lastRolledCombo = null;
let selectedPlayer = null;

// Game Limits
let isDraftTurnActive = false;
let hasUsedReroll = false;
let simulationCount = 0;
let totalTournamentWins = 0;
let totalTournamentLosses = 0;

const rollBtn = document.getElementById('roll-btn');
const rollResult = document.getElementById('roll-result');
const playerPool = document.getElementById('player-pool');
const simBtn = document.getElementById('sim-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const filterContainer = document.getElementById('filter-container');
const searchInput = document.getElementById('player-search');
const roleBtns = document.querySelectorAll('.filter-btn');

const teamColors = {
    "100 Thieves": "#e3010f", "Alliance": "#000000", "Anyone's Legend": "#d71920", "Apex Gaming": "#1d3248", "Astralis": "#ef3742",
    "BNK FEARX": "#ffce00", "Bilibili Gaming": "#00a1e9", "CJ Entus": "#14253e", "CTBC Flying Oyster": "#00a9e0", "Chiefs Esports Club": "#5b92e5",
    "Cloud9": "#009bd6", "Cloud9 Challenger": "#009bd6", "Cloud9 Tempest": "#009bd6", "Clutch Gaming": "#ce1141", "Copenhagen Wolves": "#d31a1b",
    "Counter Logic Gaming": "#00a1e9", "Curse Academy": "#ff5900", "compLexity Gaming": "#d71920", "compLexity.Black": "#000000", "compLexity.White": "#f3f3f3",
    "DAN Gaming": "#111111", "DN SOOPers": "#005aab", "Denial eSports.Europe": "#e87b21", "DetonatioN FocusMe": "#00a1e9", "Dignitas": "#ffc600",
    "Dominus Esports": "#1e1e1e", "Dplus Kia": "#111111", "EDward Gaming": "#000000", "ES Sharks": "#00b2a9", "ESC Ever": "#1a1a1a",
    "Echo Fox": "#f26522", "Elements": "#808080", "Enemy": "#cc0000", "Ever8 Winners": "#000000", "Evil Geniuses": "#0f1523",
    "Excel Esports": "#1b3fc1", "e-mFire": "#000000", "eStar": "#005aab", "eUnited": "#00a1e9", "FC Schalke 04 Esports": "#004d9d",
    "Final Five": "#000000", "Fission Esports": "#111111", "FlyQuest": "#00a760", "Fnatic": "#ff5900", "Fnatic Academy": "#ff5900",
    "Fukuoka SoftBank HAWKS gaming": "#f9ca00", "FunPlus Phoenix": "#ff0000", "G2 Esports": "#ee1c25", "GAM Esports": "#ffe600",
    "Gambit Gaming": "#d71920", "Game Talents": "#cf0a2c", "Gamers2": "#000000", "Gen.G": "#aa8a00", "GiantX": "#000000",
    "Giants Gaming": "#003b7b", "Gold Coin United": "#c1a454", "Golden Guardians": "#cfb987", "Gravity": "#f26522", "Griffin": "#d12027",
    "H2k-Gaming": "#009bd6", "HANJIN BRION": "#006434", "Hanwha Life Esports": "#ff6a00", "Huma": "#e2b810", "I May": "#cc0000",
    "Immortals": "#00b2a9", "Incredible Miracle": "#d31a1b", "Invictus Gaming": "#f3f3f3", "JD Gaming": "#e71d36", "Jin Air Green Wings": "#b6d134",
    "KOI": "#8e5af8", "KSV eSports": "#aa8a00", "KT Rolster": "#ff0000", "Karmine Corp": "#00a1ff", "Kingzone DragonX": "#202d64",
    "Kiwoom DRX": "#5a8dff", "Kongdoo Monster": "#e3010f", "LGD Gaming": "#e5002b", "LMQ": "#005aab", "LNG Esports": "#00a6e0",
    "Liiv SANDBOX": "#ffc900", "Longzhu Gaming": "#202d64", "MAD Lions KOI": "#daba78", "MGN Vikings Esports": "#e3010f", "MVP": "#000000",
    "MeetYourMakers": "#ee1c25", "Meloncats": "#00a760", "Millenium": "#812b8c", "Misfits Academy": "#ef3742", "Misfits Gaming": "#ef3742",
    "Movistar KOI": "#8e5af8", "Mysterious Monkeys": "#e3010f", "NRG": "#000000", "Natus Vincere": "#ffe600", "Newbee": "#005aab",
    "Ninjas in Pyjamas": "#bede00", "Nongshim RedForce": "#de2027", "Oh My God": "#111111", "OpTic Gaming": "#91c52b", "Origen": "#000000",
    "PSG Talon": "#ed1c24", "Phoenix1": "#f7941e", "QG Reapers": "#00a1e9", "ROX Tigers": "#ff5900", "Rare Atom": "#7647a2",
    "Reason Gaming": "#ee1c25", "Renegades": "#000000", "Rogue": "#007aff", "Rogue Warriors": "#d71920", "Royal Club": "#caa95b",
    "Royal Never Give Up": "#caa95b", "SBENU Korea": "#000000", "SK Gaming": "#000000", "SK Gaming Prime": "#000000", "SK Telecom T1": "#e4002b",
    "SUPA HOT CREW": "#e3010f", "Saint Gaming": "#000000", "Samsung Galaxy": "#005eb8", "Samsung White": "#ffffff", "SeolHaeOne Prince": "#cc0000",
    "Seorabeol Gaming": "#000000", "Shopify Rebellion": "#5ccf51", "SinoDragon Gaming": "#00a1e9", "Snake Esports": "#daba78", "Splyce": "#e2b810",
    "Suning": "#ff6a00", "T1": "#e4002b", "TSM": "#000000", "Team 8": "#8c8c8c", "Team BDS": "#ff389c", "Team BattleComics": "#ffc900",
    "Team Coast": "#00a1e9", "Team Curse": "#ff5900", "Team Dragon Knights": "#c1a454", "Team Dynamics": "#de2027", "Team EnVyUs": "#005aab",
    "Team Fusion": "#8c8c8c", "Team Heretics": "#000000", "Team Imagine": "#000000", "Team Impulse": "#8c8c8c", "Team Liquid": "#0f1523",
    "Team Liquid Academy": "#0f1523", "Team LoLPro": "#000000", "Team ROCCAT": "#009bd6", "Team Secret Whales": "#000000", "Team Vitality": "#f6e500",
    "Team WE": "#d71920", "ThunderBot SPARTA": "#000000", "ThunderTalk Gaming": "#26b4e5", "Top Esports": "#e3010f", "Ultra Prime": "#000000",
    "Unicorns of Love": "#ff5982", "VSG": "#cc0000", "Vici Gaming": "#00a760", "Victory Five": "#111111", "Weibo Gaming": "#e5002b",
    "Winterfox": "#8c8c8c", "XDG Gaming": "#00a1e9", "Young Miracles": "#000000", "bbq Olivers": "#de2027", "Damwon Gaming": "#00c8c8"
};

function getTeamColor(teamName) {
    const hex = teamColors[teamName.split('/')[0].trim()] || "#475569";
    const r = parseInt(hex.substring(1, 3), 16), g = parseInt(hex.substring(3, 5), 16), b = parseInt(hex.substring(5, 7), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 40 ? "#e2e8f0" : hex;
}

// ==========================================
// DATA INITIALIZATION & NORMALIZATION
// ==========================================
fetch('database.json')
    .then(response => response.json())
    .then(data => {
        // Step 1: Implement Minimum Games Threshold (Requires standard 15+ games to filter out outliers)
        let rawDatabase = data.filter(player => player.year <= 2025 && (player.games_played === undefined || player.games_played >= 15));
        
        // Step 2: Apply Z-Score Normalization
        database = applyZScoreNormalization(rawDatabase);
    });

function applyZScoreNormalization(data) {
    const groups = {};
    
    // Group players by Era (Year), League, and Role for isolated meta evaluation
    data.forEach(p => {
        const key = `${p.year}_${p.league}_${p.role}`;
        if (!groups[key]) groups[key] = [];
        groups[key].push(p);
    });

    // Step 3: Regional Strength Coefficients
    const regionalWeights = {
        "LPL": 1.0, "LCK": 1.0, "OGN": 1.0,
        "LEC": 0.85, "LCS": 0.85, "EU LCS": 0.85, "NA LCS": 0.85
    };

    for (const key in groups) {
        const players = groups[key];
        
        // Calculate Means
        const dpmSum = players.reduce((sum, p) => sum + (p.damage_per_min || 0), 0);
        const gdSum = players.reduce((sum, p) => sum + (p.gold_diff_at_10 || 0), 0);
        
        const dpmMean = dpmSum / players.length;
        const gdMean = gdSum / players.length;
        
        // Calculate Standard Deviations
        const dpmVariance = players.reduce((sum, p) => sum + Math.pow((p.damage_per_min || 0) - dpmMean, 2), 0) / players.length;
        const gdVariance = players.reduce((sum, p) => sum + Math.pow((p.gold_diff_at_10 || 0) - gdMean, 2), 0) / players.length;
        
        const dpmStdDev = Math.sqrt(dpmVariance) || 1; 
        const gdStdDev = Math.sqrt(gdVariance) || 1;

        players.forEach(p => {
            // Compute Z-Scores
            let zDpm = ((p.damage_per_min || 0) - dpmMean) / dpmStdDev;
            let zGd = ((p.gold_diff_at_10 || 0) - gdMean) / gdStdDev;
            
            // Step 4: Diminishing Returns (Logarithmic Cap) for Extreme Outliers
            zDpm = zDpm > 2.5 ? 2.5 + Math.log10(zDpm - 1.5) : zDpm;
            zGd = zGd > 2.5 ? 2.5 + Math.log10(zGd - 1.5) : zGd;

            // Base score calibration (Centered at 100)
            let baseScore = 100 + (zDpm * 10) + (zGd * 10);
            
            // Apply Regional Weighting
            let weight = regionalWeights[p.league] || 0.70;
            
            p.normalized_score = baseScore * weight;
        });
    }
    return data;
}

// ==========================================
// DRAFTING & ROLLS
// ==========================================
rollBtn.addEventListener('click', async () => {
    if (isDraftTurnActive && hasUsedReroll) return;

    if (isDraftTurnActive && !hasUsedReroll) {
        // User is actively using their 1 global reroll
        hasUsedReroll = true;
        rollBtn.disabled = true;
        rollBtn.innerText = "No Rerolls Left";
    } else {
        // User is starting a new draft turn
        isDraftTurnActive = true;
        if (hasUsedReroll) {
            rollBtn.innerText = "No Rerolls Left";
        } else {
            rollBtn.innerText = "Reroll (1 Left)";
        }
    }

    let validRolls = [...new Set(database.map(p => `${p.league}|${p.year}`))];
    if (validRolls.length > 1 && lastRolledCombo !== null) validRolls = validRolls.filter(c => c !== lastRolledCombo);

    rollBtn.disabled = true;
    rollResult.classList.add('is-rolling');
    
    for(let i=0; i<10; i++) {
        const [tempL, tempY] = validRolls[Math.floor(Math.random() * validRolls.length)].split('|');
        rollResult.innerText = `Rolling: ${tempL} ${tempY}...`;
        await new Promise(r => setTimeout(r, 80));
    }
    
    rollResult.classList.remove('is-rolling');
    lastRolledCombo = validRolls[Math.floor(Math.random() * validRolls.length)];
    const [randomLeague, randomYear] = lastRolledCombo.split('|');

    rollResult.innerText = `Rolled: ${randomLeague} ${randomYear}`;
    
    // Re-enable button ONLY if the global reroll has not been used
    if (!hasUsedReroll) {
        rollBtn.disabled = false; 
    }
    
    displayPlayers(randomLeague, parseInt(randomYear));
});

function displayPlayers(league, year) {
    playerPool.innerHTML = ''; 
    filterContainer.classList.remove('hidden');
    searchInput.value = '';
    
    const availablePlayers = database.filter(p => p.league === league && p.year === year);
    const grouped = {};

    availablePlayers.forEach(p => {
        let roleName = p.role.toLowerCase() === 'adc' ? 'bot' : p.role.toLowerCase();
        if (draftedTeam[roleName] !== null) return;
        if (!grouped[p.player_name]) grouped[p.player_name] = { name: p.player_name, team: p.team, roles: [] };
        
        // Switched from raw stats to normalized score
        let score = p.normalized_score || 0; 
        
        if (!grouped[p.player_name].roles.find(r => r.name === roleName)) grouped[p.player_name].roles.push({ name: roleName, score: score, rawData: p });
    });

    const validPlayers = Object.values(grouped).filter(data => data.roles.length > 0);

    validPlayers.forEach(data => {
        data.roles.sort((a, b) => b.score - a.score);
        const sortedRoleNames = data.roles.map(r => r.name.toUpperCase());
        const formattedTeams = data.team.split('/').map(t => `<span style="color: ${getTeamColor(t.trim())}; font-weight: bold;">${t.trim()}</span>`).join('<br>'); 

        const card = document.createElement('div');
        card.className = 'player-card';
        card.dataset.roles = sortedRoleNames.join(' ').toLowerCase();
        card.dataset.name = data.name.toLowerCase();
        card.dataset.team = data.team.toLowerCase();
        
        card.innerHTML = `<strong>${data.name}</strong><br>${formattedTeams}<br><span style="color: #c5a059; font-size: 1em;">${sortedRoleNames.join(' / ')}</span>`;
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.player-card').forEach(c => c.classList.remove('selected-card'));
            card.classList.add('selected-card');
            
            if (data.roles.length === 1) {
                finalizeDraft(data.roles[0].name, data.roles[0].rawData);
            } else {
                initiateDraft(data);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
        
        playerPool.appendChild(card);
    });
}

// Search & Filter Logic
searchInput.addEventListener('input', (e) => filterCards());
roleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        roleBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterCards();
    });
});

function filterCards() {
    const text = searchInput.value.toLowerCase();
    const activeRole = document.querySelector('.filter-btn.active').dataset.filter;
    
    document.querySelectorAll('.player-card').forEach(card => {
        const matchText = card.dataset.name.includes(text) || card.dataset.team.includes(text);
        const matchRole = activeRole === 'all' || card.dataset.roles.includes(activeRole);
        card.style.display = (matchText && matchRole) ? 'block' : 'none';
    });
}

function initiateDraft(playerData) {
    selectedPlayer = playerData;
    document.querySelectorAll('.slot').forEach(s => { s.classList.remove('highlight'); s.onclick = null; });

    document.querySelectorAll('.slot').forEach(slot => {
        const role = slot.getAttribute('data-role');
        const canPlayRole = playerData.roles.find(r => r.name === role);
        if (canPlayRole && draftedTeam[role] === null) {
            slot.classList.add('highlight');
            slot.onclick = () => finalizeDraft(role, canPlayRole.rawData);
        }
    });
}

function finalizeDraft(role, fullPlayerRecord) {
    draftedTeam[role] = fullPlayerRecord;
    
    const slotElement = document.querySelector(`.slot[data-role="${role}"]`);
    slotElement.setAttribute('draggable', 'true'); 
    
    const pickUI = slotElement.querySelector('.pick');
    pickUI.innerHTML = `<strong style="color: ${getTeamColor(fullPlayerRecord.team)}; font-size: 1.1rem;">${fullPlayerRecord.player_name}</strong><br><span style="color: #e2e8f0">${fullPlayerRecord.year}</span>`;
    
    document.querySelectorAll('.slot').forEach(s => { s.classList.remove('highlight'); s.onclick = null; });
    playerPool.innerHTML = ''; 
    filterContainer.classList.add('hidden');
    
    // Reset search and filter buttons to default after a pick
    searchInput.value = '';
    roleBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

    // Reset turn limits, but retain global reroll state
    isDraftTurnActive = false;
    rollBtn.disabled = false;
    
    // Fix: Make it cleanly say "Roll League & Year" for the next normal turn
    rollBtn.innerText = "Roll League & Year";
    
    if (Object.values(draftedTeam).every(p => p !== null)) {
        simBtn.classList.remove('hidden');
        rollBtn.disabled = true;
        rollResult.innerText = "Drafting phase complete.";
    }
}
// ==========================================
// DRAG AND DROP SWAPPING
// ==========================================
let draggedRole = null;

document.querySelectorAll('.slot').forEach(slot => {
    slot.addEventListener('dragstart', function(e) {
        if (!this.getAttribute('draggable')) return;
        draggedRole = this.getAttribute('data-role');
    });

    slot.addEventListener('dragover', function(e) {
        e.preventDefault();
        if (this.getAttribute('draggable')) this.classList.add('drag-over');
    });

    slot.addEventListener('dragleave', function() {
        this.classList.remove('drag-over');
    });

    slot.addEventListener('drop', function(e) {
        this.classList.remove('drag-over');
        const targetRole = this.getAttribute('data-role');
        
        if (draggedRole && targetRole && draggedRole !== targetRole && this.getAttribute('draggable')) {
            let temp = draftedTeam[draggedRole];
            draftedTeam[draggedRole] = draftedTeam[targetRole];
            draftedTeam[targetRole] = temp;
            
            const draggedPick = document.querySelector(`.slot[data-role="${draggedRole}"] .pick`);
            const targetPick = this.querySelector('.pick');
            const tempHTML = draggedPick.innerHTML;
            draggedPick.innerHTML = targetPick.innerHTML;
            targetPick.innerHTML = tempHTML;
        }
        draggedRole = null;
    });
});

// ==========================================
// TOURNAMENT ENGINE
// ==========================================
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function createMatchRow(stageLabel, opponentName, opponentTeamRaw) {
    const logContainer = document.getElementById('tournament-log');
    const row = document.createElement('div');
    row.className = 'match-row';
    const teamHexColor = getTeamColor(opponentTeamRaw);

    row.innerHTML = `
        <div class="match-stage">${stageLabel}</div>
        <div class="match-vs"><span class="vs-label">vs</span><span style="color: ${teamHexColor};">${opponentName}</span></div>
        <div class="match-result pending"><span>0 - 0</span><span class="checkmark"></span></div>
    `;
    logContainer.appendChild(row);
    row.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return row.querySelector('.match-result');
}

function logStatusRow(message, isChampion = false) {
    const logContainer = document.getElementById('tournament-log');
    const row = document.createElement('div');
    row.className = isChampion ? 'status-row champion' : 'status-row';
    row.innerHTML = message;
    logContainer.appendChild(row);
    row.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function generateOpponents() {
    const historicalTeams = {};
    database.forEach(p => {
        const baseTeam = p.team.split('/')[0].trim();
        const key = `${baseTeam} ${p.year}`;
        if (!historicalTeams[key]) historicalTeams[key] = { top: null, jng: null, mid: null, bot: null, sup: null, rawTeam: baseTeam };
        let roleName = p.role.toLowerCase() === 'adc' ? 'bot' : p.role.toLowerCase();
        if (historicalTeams[key][roleName] === null) historicalTeams[key][roleName] = p;
    });

    const validRosters = Object.keys(historicalTeams)
        .filter(k => Object.values(historicalTeams[key=k]).every(p => p !== null))
        .map(k => ({ name: k, roster: historicalTeams[k], rawTeam: historicalTeams[k].rawTeam }))
        .sort(() => 0.5 - Math.random());

    const selected = [];
    const used = new Set();
    for (let t of validRosters) {
        const base = t.rawTeam;
        if (!used.has(base)) { used.add(base); selected.push(t); }
        if (selected.length === 15) break;
    }
    return selected;
}

function simulateSingleGame(teamA, teamB) {
    // Engine now uses the aggregate of the normalized score values instead of raw DPM/GD
    const calc = (r) => Object.values(r).reduce((acc, p) => acc + (p.normalized_score || 0), 0);
    
    return calc(teamA.roster) * (0.85 + Math.random() * 0.3) > calc(teamB.roster) * (0.85 + Math.random() * 0.3) ? teamA : teamB;
}

// LIVE SERIES ANIMATION
async function simulateSeriesLive(teamA, teamB, bestOf, isMyTeam, matchResultUI) {
    let winsA = 0, winsB = 0;
    let needed = Math.ceil(bestOf / 2);

    while (winsA < needed && winsB < needed) {
        if (isMyTeam && matchResultUI) await sleep(800); 
        
        let winner = simulateSingleGame(teamA, teamB);
        if (winner === teamA) winsA++; else winsB++;
        
        if (isMyTeam && matchResultUI) {
            let myScore = teamA.name === "Your Drafted Team" ? winsA : winsB;
            let enemyScore = teamA.name === "Your Drafted Team" ? winsB : winsA;
            matchResultUI.querySelector('span').innerText = `${myScore} - ${enemyScore}`;
        }
    }

    let finalWinner = winsA === needed ? teamA : teamB;
    
    if (teamA.name === "Your Drafted Team") {
        totalTournamentWins += winsA;
        totalTournamentLosses += winsB;
    } else if (teamB.name === "Your Drafted Team") {
        totalTournamentWins += winsB;
        totalTournamentLosses += winsA;
    }

    if (isMyTeam && matchResultUI) {
        matchResultUI.classList.remove('pending');
        let iWon = finalWinner.name === "Your Drafted Team";
        matchResultUI.classList.add(iWon ? 'win' : 'loss');
        matchResultUI.querySelector('.checkmark').innerText = iWon ? '✔' : '❌';
    }

    return finalWinner;
}

function seedBracket(qualifiedTeams) {
    let bestBracket = qualifiedTeams;
    let lowestPenalty = 9999;
    for (let attempt = 0; attempt < 1000; attempt++) {
        let t = [...qualifiedTeams].sort(() => 0.5 - Math.random());
        let pen = 0;
        for (let i = 0; i < 8; i += 2) if (t[i].history.includes(t[i+1].name)) pen += 100;
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (t[i].history.includes(t[j].name)) pen += 10;
        for (let i = 4; i < 8; i++) for (let j = i + 1; j < 8; j++) if (t[i].history.includes(t[j].name)) pen += 10;
        if (pen < lowestPenalty) { lowestPenalty = pen; bestBracket = t; if (pen === 0) break; }
    }
    return bestBracket;
}

function pairSwissRound(teams) {
    let act = teams.filter(t => t.wins < 3 && t.losses < 3).sort((a, b) => b.wins - a.wins || b.losses - a.losses);
    let pairs = [];
    while (act.length >= 2) {
        let tA = act.shift(), idx = 0;
        for (let i = 0; i < act.length; i++) { if (!tA.history.includes(act[i].name)) { idx = i; break; } }
        pairs.push([tA, act.splice(idx, 1)[0]]);
    }
    return pairs;
}

async function startTournament() {
    if (simulationCount >= 2) {
        alert("You have reached the limit of 2 simulations for this draft. Please refresh to start a new game.");
        return;
    }
    simulationCount++;

    document.getElementById('tournament-section').classList.remove('hidden');
    document.getElementById('tournament-log').innerHTML = '';
    simBtn.disabled = true;
    
    totalTournamentWins = 0;
    totalTournamentLosses = 0;

    const myTeamName = "Your Drafted Team";
    let tournamentTeams = [{ name: myTeamName, roster: draftedTeam, rawTeam: "", wins: 0, losses: 0, history: [] }, ...generateOpponents().map(t => ({...t, wins: 0, losses: 0, history: []}))];
    const liveMyTeam = tournamentTeams.find(t => t.name === myTeamName);

    // SWISS STAGE
    for (let round = 1; round <= 5; round++) {
        let pairs = pairSwissRound(tournamentTeams);
        for (let [teamA, teamB] of pairs) {
            let isMyTeam = teamA.name === myTeamName || teamB.name === myTeamName;
            let resultUI = null;
            if (isMyTeam) {
                let opp = teamA.name === myTeamName ? teamB : teamA;
                resultUI = createMatchRow(`SWISS R${round}`, opp.name, opp.rawTeam);
            }
            
            let bestOf = (teamA.wins === 2 || teamA.losses === 2 || teamB.wins === 2 || teamB.losses === 2) ? 3 : 1;
            let winner = await simulateSeriesLive(teamA, teamB, bestOf, isMyTeam, resultUI);
            let loser = winner === teamA ? teamB : teamA;

            winner.wins++; loser.losses++;
            winner.history.push(loser.name); loser.history.push(winner.name);
            
            if (isMyTeam) await sleep(500); 
        }
    }

    if (liveMyTeam.wins < 3) {
        logStatusRow(`ELIMINATED IN SWISS STAGE`);
        logStatusRow(`FINAL SCORE: ${totalTournamentWins} - ${totalTournamentLosses}`);
        endSim(); return;
    } else {
        logStatusRow(`QUALIFIED FOR KNOCKOUTS`);
        await sleep(1000);
    }

    // BRACKET STAGE
    let bracket = seedBracket(tournamentTeams.filter(t => t.wins === 3));
    if (bracket.length < 8) bracket.push(...tournamentTeams.filter(t => t.wins < 3).sort((a,b)=>b.wins-a.wins).slice(0, 8-bracket.length));

    let runBracketStage = async (stageName, pool) => {
        let advancers = [];
        for (let i = 0; i < pool.length; i += 2) {
            let tA = pool[i], tB = pool[i+1];
            let isMyTeam = tA.name === myTeamName || tB.name === myTeamName;
            let resultUI = isMyTeam ? createMatchRow(stageName, (tA.name === myTeamName ? tB : tA).name, (tA.name === myTeamName ? tB : tA).rawTeam) : null;
            advancers.push(await simulateSeriesLive(tA, tB, 5, isMyTeam, resultUI));
            if (isMyTeam) await sleep(500);
        }
        return advancers;
    }

    let semis = await runBracketStage("QUARTERS", bracket);
    if (!semis.some(t => t.name === myTeamName)) { logStatusRow(`FINAL SCORE: ${totalTournamentWins} - ${totalTournamentLosses}`); endSim(); return; }

    let finals = await runBracketStage("SEMIS", semis);
    if (!finals.some(t => t.name === myTeamName)) { logStatusRow(`FINAL SCORE: ${totalTournamentWins} - ${totalTournamentLosses}`); endSim(); return; }

    let champArray = await runBracketStage("FINALS", finals);
    
    if (champArray[0].name === myTeamName) {
        await sleep(1000);
        logStatusRow(`🏆 WORLD CHAMPIONS 🏆<br><span style="font-size: 1rem;">FINAL SCORE: ${totalTournamentWins}-${totalTournamentLosses}</span>`, true);
    } else {
        logStatusRow(`FINAL SCORE: ${totalTournamentWins} - ${totalTournamentLosses}`);
    }
    
    endSim();
}

function endSim() {
    // Reveal the Play Again button after any simulation concludes
    playAgainBtn.classList.remove('hidden');
    
    if (simulationCount < 2) {
        simBtn.disabled = false;
        simBtn.innerText = "Simulate Again (1 Left)";
    } else {
        simBtn.disabled = true;
        simBtn.innerText = "Simulations Exhausted";
    }
}

simBtn.addEventListener('click', startTournament);

// ==========================================
// GAME RESET LOGIC
// ==========================================
function resetGame() {
    // 1. Reset Global State
    draftedTeam = { top: null, jng: null, mid: null, bot: null, sup: null };
    isDraftTurnActive = false;
    hasUsedReroll = false;
    simulationCount = 0;
    totalTournamentWins = 0;
    totalTournamentLosses = 0;
    lastRolledCombo = null;

    // 2. Reset UI Elements
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('highlight', 'drag-over');
        slot.removeAttribute('draggable');
        slot.onclick = null;
        slot.querySelector('.pick').innerHTML = 'Empty';
    });

    // 3. Clear Data Pools and Logs
    playerPool.innerHTML = '';
    filterContainer.classList.add('hidden');
    document.getElementById('tournament-section').classList.add('hidden');
    document.getElementById('tournament-log').innerHTML = '';
    
    // 4. Reset Buttons and Text
    rollBtn.disabled = false;
    rollBtn.innerText = "Roll League & Year";
    rollResult.innerText = "";
    
    // Reset the Sim Button
    simBtn.classList.add('hidden');
    simBtn.disabled = false;
    simBtn.innerText = "Simulate Worlds!";
    
    // Hide Play Again Button
    playAgainBtn.classList.add('hidden');
}

// THE MISSING LINK: This tells the button to actually run the function above!
playAgainBtn.addEventListener('click', resetGame);