// Global Variables
let currentUser = null;
const careers = {
    frontend: {
        name: "Frontend Development",
        salary: { entry: 65000, mid: 95000, senior: 130000 },
        demand: 95,
        growth: 22,
        difficulty: "Medium",
        skills: ["HTML", "CSS", "JavaScript", "React", "Vue", "Tailwind"]
    },
    cybersecurity: {
        name: "Cyber Security",
        salary: { entry: 75000, mid: 110000, senior: 160000 },
        demand: 98,
        growth: 32,
        difficulty: "High",
        skills: ["Networking", "Ethical Hacking", "Firewalls", "SIEM", "Python"]
    },
    ai: {
        name: "AI Engineering",
        salary: { entry: 90000, mid: 140000, senior: 220000 },
        demand: 97,
        growth: 40,
        difficulty: "Very High",
        skills: ["Python", "TensorFlow", "PyTorch", "ML Algorithms", "Deep Learning"]
    },
    data: {
        name: "Data Science",
        salary: { entry: 85000, mid: 120000, senior: 180000 },
        demand: 96,
        growth: 36,
        difficulty: "High",
        skills: ["Python", "R", "SQL", "Statistics", "Machine Learning"]
    },
    cloud: {
        name: "Cloud Computing",
        salary: { entry: 80000, mid: 115000, senior: 170000 },
        demand: 94,
        growth: 28,
        difficulty: "Medium",
        skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"]
    }
};

// DOM Elements
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');

// Initialize App
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    // Hide loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 2000);

    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Initialize Typed.js
    if (document.querySelector('.typed-text')) {
        new Typed('.typed-text', {
            strings: [
                'FutureScope AI',
                'Your Career Future',
                'Smart Career Simulator',
                'AI Career Intelligence'
            ],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        navbar.style.background = window.scrollY > 100 
            ? 'rgba(10, 10, 10, 0.95)' 
            : 'rgba(255, 255, 255, 0.1)';
    });

    // Theme toggle
    initThemeToggle();

    // Mobile menu
    initMobileMenu();

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Check auth state
    checkAuthState();
}

// Theme Toggle
function initThemeToggle() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

// Mobile Menu
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Authentication System
function checkAuthState() {
    currentUser = localStorage.getItem('currentUser');
    if (currentUser && window.location.pathname.includes('index.html')) {
        // Redirect to dashboard if logged in on landing page
        // window.location.href = 'pages/dashboard.html';
    }
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
        return true;
    }
    return false;
}

function signup(email, password, name) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user exists
    if (users.find(u => u.email === email)) {
        alert('User already exists!');
        return false;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        joined: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    window.location.href = 'dashboard.html';
    return true;
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = '../index.html';
}

// Dashboard Charts (for dashboard.html)
function initDashboardCharts() {
    // Salary Growth Chart
    const ctx1 = document.getElementById('salaryChart')?.getContext('2d');
    if (ctx1) {
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['2024', '2025', '2026', '2027', '2028'],
                datasets: [{
                    label: 'Predicted Salary',
                    data: [75000, 92000, 112000, 137000, 168000],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: false }
                }
            }
        });
    }

    // Demand Chart
    const ctx2 = document.getElementById('demandChart')?.getContext('2d');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Current Demand', 'Future Demand'],
                datasets: [{
                    data: [85, 95],
                    backgroundColor: ['#f093fb', '#4facfe']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// Career Comparison Functions (for compare.html)
function generateCareerComparison() {
    const container = document.getElementById('comparisonContainer');
    if (!container) return;

    Object.values(careers).forEach((career, index) => {
        const card = document.createElement('div');
        card.className = 'career-compare-card';
        card.innerHTML = `
            <div class="career-header">
                <h3>${career.name}</h3>
                <div class="career-score">${career.demand}% Match</div>
            </div>
            <div class="career-stats">
                <div class="stat">
                    <span>Entry Salary</span>
                    <strong>$${career.salary.entry.toLocaleString()}</strong>
                </div>
                <div class="stat">
                    <span>Senior Salary</span>
                    <strong>$${career.salary.senior.toLocaleString()}</strong>
                </div>
                <div class="stat">
                    <span>Growth Rate</span>
                    <strong>${career.growth}%</strong>
                </div>
                <div class="stat">
                    <span>Difficulty</span>
                    <span class="difficulty ${career.difficulty.toLowerCase()}">${career.difficulty}</span>
                </div>
            </div>
            <div class="career-skills">
                ${career.skills.map(skill => `<span>${skill}</span>`).join('')}
            </div>
        `;
        container.appendChild(card);
    });
}

// Roadmap Generator (for roadmap.html)
function generateRoadmaps() {
    const roadmaps = {
        frontend: [
            { phase: "Beginner", skills: ["HTML", "CSS", "JavaScript"], duration: "2-3 months" },
            { phase: "Intermediate", skills: ["React", "Git", "Responsive Design"], duration: "3-4 months" },
            { phase: "Advanced", skills: ["Next.js", "TypeScript", "Testing"], duration: "4-6 months" },
            { phase: "Job Ready", skills: ["Portfolio", "Interviews", "Freelance"], duration: "1 month" }
        ],
        cybersecurity: [
            { phase: "Beginner", skills: ["Networking", "Linux"], duration: "2 months" },
            { phase: "Intermediate", skills: ["Ethical Hacking", "Firewalls"], duration: "4 months" },
            { phase: "Advanced", skills: ["SIEM", "Penetration Testing"], duration: "6 months" },
            { phase: "Job Ready", skills: ["Certifications", "CTF"], duration: "2 months" }
        ]
    };

    const container = document.getElementById('roadmapContainer');
    if (!container) return;

    Object.entries(roadmaps).forEach(([career, phases]) => {
        const roadmapCard = document.createElement('div');
        roadmapCard.className = 'roadmap-card';
        roadmapCard.innerHTML = `
            <div class="roadmap-header">
                <h3>${career.replace(/\b\w/g, l => l.toUpperCase())} Roadmap</h3>
            </div>
            <div class="roadmap-phases">
                ${phases.map((phase, idx) => `
                    <div class="roadmap-phase phase-${idx + 1}">
                        <div class="phase-number">${idx + 1}</div>
                        <div class="phase-content">
                            <h4>${phase.phase}</h4>
                            <p>${phase.duration}</p>
                            <div class="phase-skills">
                                ${phase.skills.map(skill => `<span>${skill}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(roadmapCard);
    });
}

// Resume Analyzer (for resume.html)
function initResumeAnalyzer() {
    const analyzeBtn = document.getElementById('analyzeResume');
    const fileInput = document.getElementById('resumeFile');
    const results = document.getElementById('resumeResults');

    if (analyzeBtn && fileInput && results) {
        analyzeBtn.addEventListener('click', () => {
            if (fileInput.files.length > 0) {
                // Simulate AI analysis
                setTimeout(() => {
                    results.innerHTML = `
                        <div class="resume-score">
                            <h3>Resume Score: 87/100</h3>
                            <div class="score-bar">
                                <div class="score-fill" style="width: 87%"></div>
                            </div>
                        </div>
                        <div class="analysis-results">
                            <div class="result-item">
                                <h4>ATS Compatibility: 92%</h4>
                                <p>Excellent ATS optimization</p>
                            </div>
                            <div class="result-item warning">
                                <h4>Missing Keywords</h4>
                                <p>Add: "React", "TypeScript", "AWS"</p>
                            </div>
                            <div class="result-item">
                                <h4>Strengths</h4>
                                <p>Strong technical skills, good experience</p>
                            </div>
                        </div>
                    `;
                    results.style.display = 'block';
                }, 2000);
            }
        });
    }
}

// Page-specific initialization
if (document.URL.includes('dashboard.html')) {
    initDashboardCharts();
} else if (document.URL.includes('compare.html')) {
    generateCareerComparison();
} else if (document.URL.includes('roadmap.html')) {
    generateRoadmaps();
} else if (document.URL.includes('resume.html')) {
    initResumeAnalyzer();
}

// Export functions for page-specific use
window.FutureScopeAI = {
    login,
    signup,
    logout,
    careers,
    checkAuthState
};

// MOBILE VIEWPORT FIX
function fixMobileViewport() {
    // Prevent zoom on input focus (iOS)
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
        document.addEventListener('touchstart', function() {}, true);
    }
    
    // Fix iOS Safari 100vh
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    window.addEventListener('resize', () => {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    });
}

// Force repaint on mobile
function forceRepaint() {
    if (window.innerWidth <= 480) {
        document.body.style.transform = 'translateZ(0)';
        setTimeout(() => {
            document.body.style.transform = '';
        }, 100);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    fixMobileViewport();
    forceRepaint();
});

window.addEventListener('resize', forceRepaint);
window.addEventListener('orientationchange', () => {
    setTimeout(forceRepaint, 300);
});