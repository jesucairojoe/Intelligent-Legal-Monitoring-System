// App State
const state = {
    theme: 'dark-theme',
    activeTab: 'dashboard',
    checklist: [
        { id: 1, text: 'Set up GitHub repository with README & license', category: 'Dev Setup', completed: false },
        { id: 2, text: 'Install dependencies & test dev build on all devices', category: 'Dev Setup', completed: false },
        { id: 3, text: 'Confirm hackathon track requirements & submission deadline', category: 'Pre-Event', completed: false },
        { id: 4, text: 'Create team Discord/Slack channel & assign member roles', category: 'Team & Project Setup', completed: false },
        { id: 5, text: 'Outline 3-minute pitch deck slides & demo script', category: 'Pitch & Submission', completed: false },
        { id: 6, text: 'Record 2-minute clean screen recording video of live MVP', category: 'Pitch & Submission', completed: false }
    ],
    team: [
        { id: 1, name: 'Alex Rivera', role: 'Frontend Developer', tasks: 'React UI components, Responsive layout, API integration' },
        { id: 2, name: 'Sam Chen', role: 'Backend / API Engineer', tasks: 'Database schema, FastAPI routes, OpenAI API wrapper' }
    ],
    timer: {
        totalSeconds: 24 * 3600,
        remainingSeconds: 24 * 3600,
        isRunning: false,
        intervalId: null
    }
};

// Idea Dataset
const ideaDatabase = [
    {
        domain: 'ai',
        complexity: '24h',
        title: 'AutoPitch AI',
        tagline: 'AI Co-pilot that turns raw code repositories into interactive pitch slide decks in 60 seconds.',
        problem: 'Developers spend hours making slides right before the deadline instead of polishing their demo.',
        solution: 'Analyzes GitHub commits and README to automatically synthesize key problem-solution slides with live demo diagrams.',
        stack: ['Next.js', 'OpenAI GPT-4o API', 'Tailwind CSS', 'Devicon API', 'Vercel'],
        secretEdge: 'Generate a downloadable PDF deck + presenter speaker notes with 1 click.'
    },
    {
        domain: 'ai',
        complexity: '48h',
        title: 'VoiceGuard Agent',
        tagline: 'Real-time agentic voice assistant detecting deepfake audio calls for elderly protection.',
        problem: 'Audio deepfake phone scams are rising rapidly, targeting vulnerable populations.',
        solution: 'On-device stream processing analyzing voice acoustics and latency patterns to alert users live during calls.',
        stack: ['Python', 'FastAPI', 'Whisper API', 'TensorFlow Lite', 'WebRTC', 'React Native'],
        secretEdge: 'Displays a live safety score overlay with instant emergency SMS triggers to family.'
    },
    {
        domain: 'fintech',
        complexity: '24h',
        title: 'SplitSprint',
        tagline: 'Micro-expense tracking & instant crypto/fiat payouts for hackathon and event teams.',
        problem: 'Teams struggle with managing joint hackathon receipts, food orders, and API credit usage.',
        solution: 'Snap receipt photo -> AI extracts line items -> split cost instantly via QR payment links.',
        stack: ['React', 'OCR API', 'Stripe API', 'Base/Solana Pay', 'Supabase'],
        secretEdge: 'Gamified streak leaderboard for teams that submit receipts before submission deadline.'
    },
    {
        domain: 'fintech',
        complexity: '48h',
        title: 'GigEscrow',
        tagline: 'Smart-contract escrow with AI milestone verifier for freelance dev tasks.',
        problem: 'Freelancers and clients face trust barriers and delayed payments for technical deliverables.',
        solution: 'Automated code repository commit verifier releases escrow funds upon passing automated CI/CD test suites.',
        stack: ['Solidity', 'Hardhat', 'Ethers.js', 'Next.js', 'GitHub Webhooks API'],
        secretEdge: 'Zero gas fee transactions via Layer-2 account abstraction.'
    },
    {
        domain: 'web3',
        complexity: '24h',
        title: 'ProofOfHack',
        tagline: 'Decentralized hackathon participation credentials & verifiable NFT certificates.',
        problem: 'Traditional PDF hackathon certificates are easy to forge and hard to verify on resumes.',
        solution: 'Issues soulbound NFT badges containing proof of project submission, Github hash, and judge scores.',
        stack: ['Polygon', 'Wagmi', 'Vite React', 'IPFS / Pinata'],
        secretEdge: 'Instant LinkedIn badge embedding button.'
    },
    {
        domain: 'social',
        complexity: '24h',
        title: 'EcoRoute Local',
        tagline: 'Carbon-optimized community food redistribution route planner.',
        problem: 'Excess food from restaurants is wasted due to lack of real-time pickup logistics.',
        solution: 'Matches surplus food providers with local shelters using real-time route optimization.',
        stack: ['Vue.js', 'Mapbox API', 'Node.js', 'Express', 'MongoDB'],
        secretEdge: 'Displays live CO2 savings metric in kilograms.'
    },
    {
        domain: 'devtools',
        complexity: '24h',
        title: 'MockFlow Studio',
        tagline: 'Instant mock API generator with realistic AI dummy data generation.',
        problem: 'Frontend developers block waiting for backend engineers to deploy REST/GraphQL endpoints.',
        solution: 'Paste JSON schema -> get live mock REST API with realistic faker data in 5 seconds.',
        stack: ['TypeScript', 'Express.js', 'Faker.js', 'Tailwind CSS'],
        secretEdge: 'Generates TypeScript types and OpenAPI specs automatically.'
    }
];

// Roadmap Data
const roadmapData = [
    {
        id: 'r1',
        stage: 'before',
        stageName: 'Stage 1: Preparation & Team Setup',
        title: 'Targeting Tracks & Assembling the Team',
        desc: 'Preparation before the event starts is what separates top 5% teams from everyone else.',
        steps: [
            'Review all sponsor tracks & prize criteria. Pick 1 primary track and 1 fallback track.',
            'Form a balanced team of 3-4 members: 1 Lead Developer, 1 UI/UX & Frontend, 1 AI/Backend, 1 Pitcher.',
            'Set up communication tools (Discord, Slack) and git repository before day 1.',
            'Prepare boilerplate templates (Next.js, Vite React, FastAPI, Tailwind CSS) for instant start.'
        ]
    },
    {
        id: 'r2',
        stage: 'before',
        stageName: 'Stage 1: Preparation & Team Setup',
        title: 'Idea Brainstorming & MVP Scope Control',
        desc: 'Scope creep is the #1 reason hackathon projects remain unfinished.',
        steps: [
            'Brainstorm ideas around real-world pain points rather than cool tech in search of a problem.',
            'Define the "Killer Demo Moment" — the 30-second interaction that will make judges say "WOW".',
            'Cut 50% of your planned features. Keep ONLY core functionality for the live demo.'
        ]
    },
    {
        id: 'r3',
        stage: 'during',
        stageName: 'Stage 2: Hacking & Development Sprint',
        title: 'Hours 0-12: Core Engine & Architecture',
        desc: 'Get a working end-to-end pipeline running as fast as possible.',
        steps: [
            'Initialize Git repository and verify all team members can push/pull.',
            'Build backend API endpoints and UI mockups in parallel.',
            'Hardcode fallback responses/mock json in case live external APIs rate limit or fail during testing.'
        ]
    },
    {
        id: 'r4',
        stage: 'during',
        stageName: 'Stage 2: Hacking & Development Sprint',
        title: 'Hours 12-20: System Integration & Pitch Drafting',
        desc: 'Connect the UI to the backend engine and start working on the presentation deck.',
        steps: [
            'Connect frontend UI with backend endpoints. Conduct end-to-end user flow testing.',
            'Design the pitch slides while code is compiling. Do not leave the presentation for the last hour!',
            'Prepare clear, high-resolution screenshots and graphics for the Devpost/GitHub submission.'
        ]
    },
    {
        id: 'r5',
        stage: 'during',
        stageName: 'Stage 2: Hacking & Development Sprint',
        title: 'Hours 20-22: Feature Freeze & UX Polish',
        desc: 'Stop writing new code features. Focus on stability, UI elegance, and demo reliability.',
        steps: [
            'Enforce a total code freeze. Fix critical bugs only.',
            'Add loading spinners, toast notifications, and clean error messages for smooth user experience.',
            'Test the app on multiple browsers and screen sizes.'
        ]
    },
    {
        id: 'r6',
        stage: 'after',
        stageName: 'Stage 3: Submission & Pitching',
        title: 'Hours 22-24: Video Recording & Final Submission',
        desc: 'Deliver a flawless submission package before the strict deadline.',
        steps: [
            'Record a 2-minute video demo (Screen recording + voiceover). Make sure audio is crisp and clear.',
            'Write a compelling GitHub / Devpost README with problem, solution, tech stack, and setup instructions.',
            'Rehearse the live 3-minute pitch with team members at least 3 times before judging.'
        ]
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadLocalStorageData();
    initNavigation();
    initThemeToggle();
    renderRoadmap('all');
    initRoadmapFilters();
    initChecklist();
    initIdeaGenerator();
    initTeamPlanner();
    initPitchBuilder();
    initSprintTimer();
    console.log('Hackathon Hub Initialized.');
});

// LocalStorage persistence
function loadLocalStorageData() {
    try {
        const savedChecklist = localStorage.getItem('hh_checklist');
        if (savedChecklist) {
            state.checklist = JSON.parse(savedChecklist);
        }
        const savedTeam = localStorage.getItem('hh_team');
        if (savedTeam) {
            state.team = JSON.parse(savedTeam);
        }
    } catch (e) {
        console.error('Failed to parse localStorage data:', e);
    }
}

function saveLocalStorageData() {
    try {
        localStorage.setItem('hh_checklist', JSON.stringify(state.checklist));
        localStorage.setItem('hh_team', JSON.stringify(state.team));
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
    }
}

// Navigation Handling
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === `tab-${tabName}`);
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    themeBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            themeBtn.textContent = '☀️';
            state.theme = 'light-theme';
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            themeBtn.textContent = '🌙';
            state.theme = 'dark-theme';
        }
    });
}

// Render Roadmap
function renderRoadmap(filterStage = 'all') {
    const container = document.getElementById('roadmap-container');
    if (!container) return;

    const itemsToRender = filterStage === 'all'
        ? roadmapData
        : roadmapData.filter(item => item.stage === filterStage);

    container.innerHTML = itemsToRender.map(item => `
        <div class="roadmap-card" data-stage="${item.stage}">
            <span class="roadmap-stage-badge badge-${item.stage}">${item.stageName}</span>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <ul class="roadmap-steps">
                ${item.steps.map(s => `<li>${s}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// Roadmap Stage Filter Buttons
function initRoadmapFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const stage = btn.getAttribute('data-stage');
            renderRoadmap(stage);
        });
    });
}

// Checklist Module
function initChecklist() {
    renderChecklist();

    const addBtn = document.getElementById('add-task-btn');
    const input = document.getElementById('custom-task-input');
    const categorySelect = document.getElementById('custom-task-category');

    if (addBtn && input) {
        addBtn.addEventListener('click', () => {
            const text = input.value.trim();
            if (!text) return;

            const category = categorySelect ? categorySelect.value : 'Dev Setup';
            const newItem = {
                id: Date.now(),
                text: text,
                category: category,
                completed: false
            };

            state.checklist.push(newItem);
            saveLocalStorageData();
            input.value = '';
            renderChecklist();
        });

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addBtn.click();
            }
        });
    }
}

function renderChecklist() {
    const devContainer = document.getElementById('checklist-dev');
    const teamContainer = document.getElementById('checklist-team');
    const pitchContainer = document.getElementById('checklist-pitch');

    if (!devContainer || !teamContainer || !pitchContainer) return;

    devContainer.innerHTML = '';
    teamContainer.innerHTML = '';
    pitchContainer.innerHTML = '';

    let completedCount = 0;

    state.checklist.forEach(item => {
        if (item.completed) completedCount++;

        const itemEl = document.createElement('div');
        itemEl.className = `checklist-item ${item.completed ? 'completed' : ''}`;
        itemEl.innerHTML = `
            <div class="checklist-item-left">
                <input type="checkbox" ${item.completed ? 'checked' : ''} data-id="${item.id}">
                <span>${escapeHtml(item.text)}</span>
            </div>
            <button class="delete-item-btn" data-id="${item.id}" title="Delete task">🗑️</button>
        `;

        // Event Listeners for Checkbox and Delete
        const checkbox = itemEl.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', () => {
            toggleChecklistItem(item.id);
        });

        const deleteBtn = itemEl.querySelector('.delete-item-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteChecklistItem(item.id);
        });

        // Categorize into columns
        if (item.category === 'Dev Setup') {
            devContainer.appendChild(itemEl);
        } else if (item.category === 'Team & Project Setup' || item.category === 'Hacking' || item.category === 'Pre-Event') {
            teamContainer.appendChild(itemEl);
        } else {
            pitchContainer.appendChild(itemEl);
        }
    });

    // Update Progress Bar & Dashboard Stat
    const total = state.checklist.length;
    const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    const progressBar = document.getElementById('checklist-progress-bar');
    if (progressBar) progressBar.style.width = `${percentage}%`;

    const dashStat = document.getElementById('dash-checklist-progress');
    if (dashStat) dashStat.textContent = `${percentage}%`;
}

function toggleChecklistItem(id) {
    const item = state.checklist.find(i => i.id === id);
    if (item) {
        item.completed = !item.completed;
        saveLocalStorageData();
        renderChecklist();
    }
}

function deleteChecklistItem(id) {
    state.checklist = state.checklist.filter(i => i.id !== id);
    saveLocalStorageData();
    renderChecklist();
}

// Idea Generator Module
function initIdeaGenerator() {
    const genBtn = document.getElementById('generate-idea-btn');
    if (!genBtn) return;

    genBtn.addEventListener('click', generateIdea);
}

function generateIdea() {
    const domainSelect = document.getElementById('idea-domain').value;
    const complexitySelect = document.getElementById('idea-complexity').value;
    const outputContainer = document.getElementById('idea-output');

    let filtered = ideaDatabase;
    if (domainSelect !== 'all') {
        filtered = filtered.filter(i => i.domain === domainSelect);
    }
    if (complexitySelect !== 'all') {
        filtered = filtered.filter(i => i.complexity === complexitySelect);
    }

    if (filtered.length === 0) {
        filtered = ideaDatabase; // Fallback to all if combination empty
    }

    const randomIdea = filtered[Math.floor(Math.random() * filtered.length)];

    outputContainer.innerHTML = `
        <div class="idea-content">
            <h3>💡 ${escapeHtml(randomIdea.title)}</h3>
            <span class="idea-badge">${randomIdea.complexity.toUpperCase()} | Track: ${randomIdea.domain.toUpperCase()}</span>
            <p><strong>Tagline:</strong> ${escapeHtml(randomIdea.tagline)}</p>

            <div class="idea-section">
                <h4>⚠️ Problem Statement</h4>
                <p>${escapeHtml(randomIdea.problem)}</p>
            </div>

            <div class="idea-section">
                <h4>✨ Key Solution Concept</h4>
                <p>${escapeHtml(randomIdea.solution)}</p>
            </div>

            <div class="idea-section">
                <h4>🛠️ Recommended Tech Stack Advisor</h4>
                <div class="tech-tags">
                    ${randomIdea.stack.map(tech => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join('')}
                </div>
            </div>

            <div class="idea-section">
                <h4>🏆 Winning Edge / Secret Sauce</h4>
                <p><em>${escapeHtml(randomIdea.secretEdge)}</em></p>
            </div>
        </div>
    `;
}

// Team Planner Module
function initTeamPlanner() {
    renderTeamList();

    const form = document.getElementById('team-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('member-name');
        const roleSelect = document.getElementById('member-role');
        const tasksInput = document.getElementById('member-tasks');

        const name = nameInput.value.trim();
        const role = roleSelect.value;
        const tasks = tasksInput.value.trim();

        if (!name) return;

        const newMember = {
            id: Date.now(),
            name: name,
            role: role,
            tasks: tasks || 'Assigned tasks in progress'
        };

        state.team.push(newMember);
        saveLocalStorageData();
        renderTeamList();

        nameInput.value = '';
        tasksInput.value = '';
    });
}

function renderTeamList() {
    const container = document.getElementById('team-list');
    if (!container) return;

    if (state.team.length === 0) {
        container.innerHTML = '<p class="placeholder-text">No team members added yet. Fill the form to add team members!</p>';
    } else {
        container.innerHTML = state.team.map(member => `
            <div class="team-member-card">
                <div class="member-info">
                    <h4>👤 ${escapeHtml(member.name)}</h4>
                    <span class="member-role">${escapeHtml(member.role)}</span>
                    <p class="member-tasks"><strong>Tasks:</strong> ${escapeHtml(member.tasks)}</p>
                </div>
                <button class="delete-item-btn" onclick="deleteTeamMember(${member.id})" title="Remove member">🗑️</button>
            </div>
        `).join('');
    }

    // Update Dashboard team count
    const dashTeamCount = document.getElementById('dash-team-count');
    if (dashTeamCount) dashTeamCount.textContent = state.team.length.toString();
}

function deleteTeamMember(id) {
    state.team = state.team.filter(m => m.id !== id);
    saveLocalStorageData();
    renderTeamList();
}

// Pitch Deck Builder Module
function initPitchBuilder() {
    const fields = ['pitch-problem', 'pitch-solution', 'pitch-demo', 'pitch-tech', 'pitch-future'];
    fields.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', updatePitchPreview);
        }
    });

    const copyBtn = document.getElementById('copy-pitch-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', copyPitchScript);
    }

    updatePitchPreview();
}

function updatePitchPreview() {
    const preview = document.getElementById('pitch-preview-content');
    if (!preview) return;

    const problem = document.getElementById('pitch-problem')?.value || '[Describe the problem & pain point]';
    const solution = document.getElementById('pitch-solution')?.value || '[Describe your solution]';
    const demo = document.getElementById('pitch-demo')?.value || '[Describe what is shown in live demo]';
    const tech = document.getElementById('pitch-tech')?.value || '[List tech stack & APIs used]';
    const future = document.getElementById('pitch-future')?.value || '[Describe future roadmap & next steps]';

    preview.textContent = `🎤 3-MINUTE PITCH DECK SCRIPT & OUTLINE
=========================================

Slide 1: Problem & Hook (0:00 - 0:30)
------------------------------------
${problem}

Slide 2: Solution & Value Prop (0:30 - 1:00)
--------------------------------------------
${solution}

Slide 3: Live MVP Demo Flow (1:00 - 2:00)
----------------------------------------
${demo}

Slide 4: Tech Stack & Architecture (2:00 - 2:30)
------------------------------------------------
${tech}

Slide 5: Future Impact & Next Steps (2:30 - 3:00)
--------------------------------------------------
${future}`;
}

function copyPitchScript() {
    const preview = document.getElementById('pitch-preview-content');
    if (!preview) return;

    navigator.clipboard.writeText(preview.textContent).then(() => {
        const copyBtn = document.getElementById('copy-pitch-btn');
        if (copyBtn) {
            const origText = copyBtn.textContent;
            copyBtn.textContent = '✅ Copied to Clipboard!';
            setTimeout(() => copyBtn.textContent = origText, 2000);
        }
    }).catch(err => {
        alert('Pitch script copied to clipboard!');
    });
}

// Sprint Timer Module
function initSprintTimer() {
    const startBtn = document.getElementById('timer-start-btn');
    const pauseBtn = document.getElementById('timer-pause-btn');
    const resetBtn = document.getElementById('timer-reset-btn');
    const presetBtns = document.querySelectorAll('.preset-btn');

    if (startBtn) startBtn.addEventListener('click', startTimer);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseTimer);
    if (resetBtn) resetBtn.addEventListener('click', resetTimer);

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const hours = parseInt(btn.getAttribute('data-hours'), 10);
            setTimerHours(hours);
        });
    });

    updateTimerDisplay();
}

function setTimerHours(hours) {
    pauseTimer();
    state.timer.totalSeconds = hours * 3600;
    state.timer.remainingSeconds = hours * 3600;
    updateTimerDisplay();
}

function startTimer() {
    if (state.timer.isRunning) return;

    state.timer.isRunning = true;
    document.getElementById('timer-start-btn').disabled = true;
    document.getElementById('timer-pause-btn').disabled = false;

    state.timer.intervalId = setInterval(() => {
        if (state.timer.remainingSeconds > 0) {
            state.timer.remainingSeconds--;
            updateTimerDisplay();
        } else {
            pauseTimer();
            alert('🚨 TIME IS UP! Submit your project now!');
        }
    }, 1000);
}

function pauseTimer() {
    state.timer.isRunning = false;
    if (state.timer.intervalId) {
        clearInterval(state.timer.intervalId);
        state.timer.intervalId = null;
    }
    const startBtn = document.getElementById('timer-start-btn');
    const pauseBtn = document.getElementById('timer-pause-btn');
    if (startBtn) startBtn.disabled = false;
    if (pauseBtn) pauseBtn.disabled = true;
}

function resetTimer() {
    pauseTimer();
    state.timer.remainingSeconds = state.timer.totalSeconds;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const hours = Math.floor(state.timer.remainingSeconds / 3600);
    const minutes = Math.floor((state.timer.remainingSeconds % 3600) / 60);
    const seconds = state.timer.remainingSeconds % 60;

    const formatted = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const mainClock = document.getElementById('timer-main-clock');
    if (mainClock) mainClock.textContent = formatted;

    const dashClock = document.getElementById('dash-timer-display');
    if (dashClock) dashClock.textContent = formatted;
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
