/* =====================================================
   LEARNHUB - COMPLETE JAVASCRIPT
   Features: Auth, Cart, Courses, Quizzes, Dashboard,
             Search, Filters, Progress Tracking, Animations
   ===================================================== */

// ===== COURSE DATA =====
const COURSES = [
    {
        id: 1, title: "Complete Web Development Bootcamp 2024",
        description: "Learn HTML, CSS, JavaScript, React, Node.js and more to become a full-stack developer.",
        instructor: "John Smith", initials: "JS", category: "Development",
        price: 4999, rating: 4.9, hours: 42, lessons: 156,
        badge: "Bestseller", gradient: "linear-gradient(135deg, #667eea, #764ba2)",
        curriculum: ["Intro to HTML & CSS", "JavaScript Fundamentals", "React.js Basics", "Node.js & Express", "MongoDB Database", "REST APIs", "Final Project"],
        quizId: 1
    },
    {
        id: 2, title: "UI/UX Design Masterclass: From Beginner to Pro",
        description: "Master Figma, design systems, user research, and create stunning interfaces.",
        instructor: "Rahul Verma", initials: "RV", category: "Design",
        price: 3499, rating: 4.8, hours: 28, lessons: 98,
        badge: "New", gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
        curriculum: ["Design Principles", "Figma Basics", "Typography", "Color Theory", "User Research", "Prototyping", "Design Systems"],
        quizId: 2
    },
    {
        id: 3, title: "Data Science & Machine Learning with Python",
        description: "Complete guide to data analysis, visualization, and machine learning algorithms.",
        instructor: "Yogesh Mehta", initials: "YM", category: "Data Science",
        price: 5999, rating: 4.7, hours: 35, lessons: 124,
        badge: null, gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
        curriculum: ["Python Basics", "NumPy & Pandas", "Data Visualization", "ML Algorithms", "Neural Networks", "Model Deployment"],
        quizId: 3
    },
    {
        id: 4, title: "Digital Marketing: Complete Strategy Guide",
        description: "SEO, social media, content marketing, and paid advertising strategies.",
        instructor: "Sarah Johnson", initials: "SJ", category: "Marketing",
        price: 2999, rating: 4.9, hours: 18, lessons: 72,
        badge: null, gradient: "linear-gradient(135deg, #a8edea, #fed6e3)",
        curriculum: ["SEO Fundamentals", "Google Ads", "Social Media Marketing", "Email Marketing", "Analytics", "Content Strategy"],
        quizId: 4
    },
    {
        id: 5, title: "Photography Fundamentals: Capture Stunning Images",
        description: "Learn composition, lighting, editing and develop your unique style.",
        instructor: "David Lee", initials: "DL", category: "Photography",
        price: 2999, rating: 4.8, hours: 22, lessons: 88,
        badge: "Popular", gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        curriculum: ["Camera Basics", "Composition Rules", "Lighting Techniques", "Post Processing", "Portrait Photography", "Landscape"],
        quizId: null
    },
    {
        id: 6, title: "AWS Cloud Practitioner Certification Prep",
        description: "Complete preparation for AWS certification with hands-on labs.",
        instructor: "Alex Parker", initials: "AP", category: "Cloud",
        price: 5999, rating: 4.6, hours: 30, lessons: 110,
        badge: null, gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        curriculum: ["Cloud Concepts", "AWS Core Services", "Security & Identity", "Billing & Pricing", "Practice Exams", "Mock Tests"],
        quizId: 5
    },
    {
        id: 7, title: "React.js Advanced Patterns & Performance",
        description: "Deep dive into React hooks, context, Redux, and performance optimization.",
        instructor: "Priya Kapoor", initials: "PK", category: "Development",
        price: 3999, rating: 4.9, hours: 25, lessons: 92,
        badge: "New", gradient: "linear-gradient(135deg, #43e97b, #38f9d7)",
        curriculum: ["Advanced Hooks", "Context API", "Redux Toolkit", "Performance Optimization", "Testing", "Deployment"],
        quizId: 1
    },
    {
        id: 8, title: "Business Analytics with Excel & Power BI",
        description: "Master data analysis and visualization for business decision making.",
        instructor: "Mark Thomas", initials: "MT", category: "Business",
        price: 3499, rating: 4.7, hours: 20, lessons: 80,
        badge: null, gradient: "linear-gradient(135deg, #fa709a, #fee140)",
        curriculum: ["Excel Advanced", "Power BI Basics", "DAX Language", "Dashboard Design", "Business KPIs", "Case Studies"],
        quizId: null
    }
];

// ===== QUIZ DATA =====
const QUIZZES = {
    1: {
        title: "Web Development Quiz",
        course: "Complete Web Development Bootcamp",
        questions: [
            {
                q: "Which HTML tag is used to define an internal stylesheet?",
                options: ["<script>", "<style>", "<link>", "<css>"],
                answer: 1,
                explanation: "The <style> tag is used to define CSS styles directly inside an HTML document."
            },
            {
                q: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style Syntax", "Cascading Style Sheets", "Cascading Simple Styling"],
                answer: 2,
                explanation: "CSS stands for Cascading Style Sheets, used to style and layout web pages."
            },
            {
                q: "Which JavaScript method is used to select an element by its ID?",
                options: ["querySelector()", "getElementsByClassName()", "getElementById()", "getElement()"],
                answer: 2,
                explanation: "getElementById() is used to select a single element using its unique ID attribute."
            },
            {
                q: "What is the correct way to declare a variable in modern JavaScript?",
                options: ["var x = 5;", "variable x = 5;", "let x = 5;", "int x = 5;"],
                answer: 2,
                explanation: "In modern JavaScript (ES6+), 'let' is used for declaring block-scoped variables."
            },
            {
                q: "Which HTTP method is used to send data to a server to create a resource?",
                options: ["GET", "PUT", "DELETE", "POST"],
                answer: 3,
                explanation: "The POST method sends data to a server to create a new resource."
            }
        ]
    },
    2: {
        title: "UI/UX Design Quiz",
        course: "UI/UX Design Masterclass",
        questions: [
            {
                q: "What does UX stand for in design?",
                options: ["User Extension", "Unique Experience", "User Experience", "Universal Execution"],
                answer: 2,
                explanation: "UX stands for User Experience — it focuses on how users interact with and experience a product."
            },
            {
                q: "Which principle states that elements that look similar will be perceived as related?",
                options: ["Proximity", "Similarity", "Closure", "Continuity"],
                answer: 1,
                explanation: "The Gestalt principle of Similarity states that similar elements are perceived as a group."
            },
            {
                q: "What is a wireframe?",
                options: ["A finished design", "A basic visual guide showing structure", "A prototype with interactions", "A style guide"],
                answer: 1,
                explanation: "A wireframe is a low-fidelity visual layout that shows the structure and hierarchy of content."
            },
            {
                q: "Which color model is used for screen/digital design?",
                options: ["CMYK", "Pantone", "RGB", "HSL only"],
                answer: 2,
                explanation: "RGB (Red, Green, Blue) is the color model used for digital screens and displays."
            },
            {
                q: "What is the recommended minimum touch target size for mobile UI?",
                options: ["20×20px", "44×44px", "10×10px", "100×100px"],
                answer: 1,
                explanation: "Apple and Google both recommend a minimum touch target size of 44×44px for usability."
            }
        ]
    },
    3: {
        title: "Data Science Quiz",
        course: "Data Science & Machine Learning with Python",
        questions: [
            {
                q: "Which Python library is primarily used for data manipulation?",
                options: ["NumPy", "Matplotlib", "Pandas", "Scikit-learn"],
                answer: 2,
                explanation: "Pandas is the primary Python library used for data manipulation and analysis with DataFrames."
            },
            {
                q: "What does 'overfitting' mean in machine learning?",
                options: ["Model performs well on all data", "Model memorizes training data but fails on new data", "Model is too simple", "Model has low accuracy"],
                answer: 1,
                explanation: "Overfitting occurs when a model learns the training data too well including noise, performing poorly on unseen data."
            },
            {
                q: "Which algorithm is used for classification tasks?",
                options: ["Linear Regression", "K-Means", "Random Forest", "PCA"],
                answer: 2,
                explanation: "Random Forest is a powerful ensemble algorithm used for both classification and regression tasks."
            },
            {
                q: "What does NaN stand for in Python/Pandas?",
                options: ["Not a Number", "Not an Numpy", "New and Null", "No Available Node"],
                answer: 0,
                explanation: "NaN stands for 'Not a Number' and represents missing or undefined values in datasets."
            }
        ]
    },
    4: {
        title: "Digital Marketing Quiz",
        course: "Digital Marketing: Complete Strategy Guide",
        questions: [
            {
                q: "What does SEO stand for?",
                options: ["Social Engine Optimization", "Search Engine Optimization", "Site Engagement Operations", "Search Experience Optimization"],
                answer: 1,
                explanation: "SEO stands for Search Engine Optimization — optimizing content to rank higher on search engines."
            },
            {
                q: "Which metric measures the percentage of visitors who leave after viewing only one page?",
                options: ["Click-Through Rate", "Conversion Rate", "Bounce Rate", "Impression Rate"],
                answer: 2,
                explanation: "Bounce Rate measures the percentage of visitors who leave a website without interacting further."
            },
            {
                q: "What does CPC stand for in digital advertising?",
                options: ["Cost Per Click", "Content Per Channel", "Click Price Count", "Customer Purchase Cost"],
                answer: 0,
                explanation: "CPC stands for Cost Per Click — the amount paid for each click on a digital advertisement."
            }
        ]
    },
    5: {
        title: "AWS Cloud Quiz",
        course: "AWS Cloud Practitioner Certification Prep",
        questions: [
            {
                q: "What does EC2 stand for in AWS?",
                options: ["Elastic Cloud Compute", "Elastic Compute Cloud", "Extended Computing Cloud", "Enhanced Cloud Compute"],
                answer: 1,
                explanation: "EC2 stands for Elastic Compute Cloud — AWS's virtual server service."
            },
            {
                q: "Which AWS service is used for object storage?",
                options: ["RDS", "EC2", "S3", "Lambda"],
                answer: 2,
                explanation: "Amazon S3 (Simple Storage Service) is used for scalable object/file storage in AWS."
            },
            {
                q: "What is the AWS Free Tier?",
                options: ["A paid plan", "A free plan for new users with usage limits", "An enterprise plan", "A developer-only plan"],
                answer: 1,
                explanation: "AWS Free Tier offers new users limited free access to AWS services for 12 months to explore the platform."
            }
        ]
    }
};

// ===== APP STATE =====
let state = {
    user: null,
    cart: [],
    enrolledCourses: {},  // { courseId: { progress: 0-100, completed: false } }
    wishlist: [],
    currentFilter: 'all',
    currentSort: 'popular',
    visibleCourses: 6,
    streak: 7,
    quizScores: {}
};

// Load state from localStorage
function loadState() {
    try {
        const saved = localStorage.getItem('learnhub_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        }
    } catch (e) { console.log('Fresh start'); }
}

function saveState() {
    try {
        localStorage.setItem('learnhub_state', JSON.stringify(state));
    } catch (e) {}
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderCourses();
    updateCartUI();
    updateNavAuth();
    updateHeroProgress();
    animateStats();
    initScrollAnimations();
    initScrollTopButton();
    initPasswordStrength();
    initNavScroll();
    addScrollTopBtn();
});

// ===== NAVIGATION =====
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('open');
}

function smoothScroll(selector) {
    event.preventDefault();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Close mobile menu
    document.getElementById('navLinks').classList.remove('open');
}

function initNavScroll() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('mainNav');
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ===== MODAL SYSTEM =====
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close buttons
document.getElementById('closeLogin').addEventListener('click', () => closeModal('loginModal'));
document.getElementById('closeSignup').addEventListener('click', () => closeModal('signupModal'));

function switchModal(fromId, toId) {
    event.preventDefault();
    closeModal(fromId + 'Modal');
    setTimeout(() => openModal(toId + 'Modal'), 200);
}

// ===== AUTH =====
function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    let valid = true;

    // Clear errors
    document.getElementById('loginEmailError').textContent = '';
    document.getElementById('loginPassError').textContent = '';
    document.getElementById('loginEmail').classList.remove('error');
    document.getElementById('loginPassword').classList.remove('error');

    if (!email || !isValidEmail(email)) {
        document.getElementById('loginEmailError').textContent = 'Please enter a valid email.';
        document.getElementById('loginEmail').classList.add('error');
        valid = false;
    }
    if (pass.length < 6) {
        document.getElementById('loginPassError').textContent = 'Password must be at least 6 characters.';
        document.getElementById('loginPassword').classList.add('error');
        valid = false;
    }
    if (!valid) return;

    // Simulate login
    const btn = document.getElementById('loginBtn');
    btn.textContent = 'Logging in...';
    btn.disabled = true;

    setTimeout(() => {
        const name = email.split('@')[0];
        const firstName = name.charAt(0).toUpperCase() + name.slice(1);
        state.user = { name: firstName + ' Sharma', email, initials: firstName[0].toUpperCase() + 'S' };
        saveState();
        closeModal('loginModal');
        updateNavAuth();
        showToast('🎉 Welcome back, ' + firstName + '!', 'success');
        btn.textContent = 'Log In';
        btn.disabled = false;
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    }, 1200);
}

function handleSignup() {
    const first = document.getElementById('signupFirst').value.trim();
    const last = document.getElementById('signupLast').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const pass = document.getElementById('signupPassword').value;
    const terms = document.getElementById('termsCheck').checked;
    let valid = true;

    document.getElementById('signupEmailError').textContent = '';
    document.getElementById('termsError').textContent = '';

    if (!email || !isValidEmail(email)) {
        document.getElementById('signupEmailError').textContent = 'Enter a valid email address.';
        valid = false;
    }
    if (!terms) {
        document.getElementById('termsError').textContent = 'You must accept the terms.';
        valid = false;
    }
    if (pass.length < 8) {
        showToast('Password must be at least 8 characters.', 'error');
        valid = false;
    }
    if (!valid) return;

    const fullName = ((first || 'User') + ' ' + (last || '')).trim();
    const initials = (first ? first[0] : 'U') + (last ? last[0] : '');

    state.user = { name: fullName, email, initials: initials.toUpperCase() };
    saveState();
    closeModal('signupModal');
    updateNavAuth();
    showToast('🚀 Welcome to LearnHub, ' + (first || 'there') + '!', 'success');
    // Reset form
    ['signupFirst','signupLast','signupEmail','signupPassword'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('termsCheck').checked = false;
}

function socialLogin(provider) {
    showToast(`Connecting with ${provider}...`);
    setTimeout(() => {
        state.user = { name: provider + ' User', email: 'user@' + provider.toLowerCase() + '.com', initials: provider[0] + 'U' };
        saveState();
        closeModal('loginModal');
        closeModal('signupModal');
        updateNavAuth();
        showToast('✅ Logged in via ' + provider + '!', 'success');
    }, 1500);
}

function handleLogout() {
    // Clear all user-specific data completely
    state.user = null;
    state.cart = [];
    state.enrolledCourses = {};
    state.wishlist = [];
    state.quizScores = {};
    state.streak = 7;
    state.visibleCourses = 6;
    state.currentFilter = 'all';
    state.currentSort = 'popular';

    // Clear localStorage
    localStorage.removeItem('learnhub_state');

    saveState();
    closeDashboard();
    updateNavAuth();
    updateCartUI();
    renderCourses();
    updateHeroProgress();
    showToast('👋 Logged out successfully.', 'success');
}

function updateNavAuth() {
    const area = document.getElementById('navAuthArea');
    if (state.user) {
        area.innerHTML = `
            <button class="btn btn-primary" style="display:flex;align-items:center;gap:.5rem" onclick="openDashboard('overview')">
                <span style="background:rgba(255,255,255,.25);border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700">${state.user.initials}</span>
                ${state.user.name.split(' ')[0]}
            </button>
        `;
    } else {
        area.innerHTML = `
            <a href="#" class="btn btn-outline" onclick="openModal('loginModal')">Log In</a>
            <a href="#" class="btn btn-primary" onclick="openModal('signupModal')">Sign Up Free</a>
        `;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁';
    }
}

// Password strength meter
function initPasswordStrength() {
    const passInput = document.getElementById('signupPassword');
    if (!passInput) return;
    passInput.addEventListener('input', () => {
        const val = passInput.value;
        const fill = document.getElementById('strengthFill');
        const label = document.getElementById('strengthLabel');
        let score = 0;
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;
        const levels = [
            { pct: 0, color: '#e2e8f0', txt: '' },
            { pct: 25, color: '#ef4444', txt: 'Weak' },
            { pct: 50, color: '#f59e0b', txt: 'Fair' },
            { pct: 75, color: '#0ea5e9', txt: 'Good' },
            { pct: 100, color: '#10b981', txt: 'Strong' }
        ];
        const lvl = levels[score];
        fill.style.width = lvl.pct + '%';
        fill.style.background = lvl.color;
        label.textContent = lvl.txt;
        label.style.color = lvl.color;
    });
}

// ===== COURSE RENDERING =====
function getFilteredCourses() {
    let filtered = [...COURSES];

    // Category filter
    if (state.currentFilter !== 'all') {
        filtered = filtered.filter(c => c.category === state.currentFilter);
    }

    // Sort
    switch (state.currentSort) {
        case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
        case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
        case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
        case 'newest': filtered.sort((a, b) => b.id - a.id); break;
        default: filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
}

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    const noResults = document.getElementById('noResults');
    const loadMore = document.getElementById('loadMoreBtn');
    const filtered = getFilteredCourses();
    const toShow = filtered.slice(0, state.visibleCourses);

    if (filtered.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        loadMore.style.display = 'none';
        return;
    }

    noResults.style.display = 'none';
    loadMore.style.display = filtered.length > state.visibleCourses ? 'inline-block' : 'none';

    grid.innerHTML = toShow.map(course => renderCourseCard(course)).join('');
}

function renderCourseCard(course) {
    const isEnrolled = state.enrolledCourses[course.id] !== undefined;
    const isInCart = state.cart.some(c => c.id === course.id);
    const isWishlisted = state.wishlist.includes(course.id);
    const progress = isEnrolled ? state.enrolledCourses[course.id].progress : 0;

    const stars = '★'.repeat(Math.floor(course.rating)) + (course.rating % 1 >= 0.5 ? '½' : '');

    return `
    <div class="course-card" id="course-card-${course.id}">
        <div class="course-image" style="background: ${course.gradient}">
            ${course.badge ? `<span class="course-badge">${course.badge}</span>` : ''}
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" 
                onclick="toggleWishlist(${course.id})" 
                title="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
                ${isWishlisted ? '❤️' : '🤍'}
            </button>
        </div>
        <div class="course-content">
            <div class="course-meta">
                <span class="rating">${stars} ${course.rating}</span>
                <span>•</span>
                <span>${course.hours} hrs</span>
                <span>•</span>
                <span>${course.lessons} lessons</span>
                ${isEnrolled ? '<span class="enrolled-tag">✅ Enrolled</span>' : ''}
            </div>
            <h3>${course.title}</h3>
            <p>${course.description}</p>

            ${isEnrolled ? `
            <div class="course-progress-wrap">
                <div class="course-progress-label">
                    <span>Progress</span>
                    <span>${progress}%</span>
                </div>
                <div class="mini-progress">
                    <div class="mini-progress-fill" style="width:${progress}%"></div>
                </div>
            </div>` : ''}

            <div class="course-footer">
                <div class="instructor">
                    <div class="instructor-avatar">${course.initials}</div>
                    <span>${course.instructor.split(' ')[0]}</span>
                </div>
                <span class="course-price">₹${course.price.toLocaleString()}</span>
            </div>
            <div class="course-actions">
                <button class="btn btn-outline" onclick="showCourseDetail(${course.id})">Details</button>
                ${isEnrolled
                    ? `<button class="btn btn-primary" onclick="openDashboard('courses')">Continue →</button>`
                    : isInCart
                    ? `<button class="btn" style="background:#10b981;color:white" onclick="toggleCart()">In Cart 🛒</button>`
                    : `<button class="btn btn-primary" onclick="addToCart(${course.id})">Add to Cart</button>`
                }
            </div>
            ${course.quizId ? `<button class="btn btn-outline" style="width:100%;margin-top:.5rem;font-size:.85rem" onclick="startQuiz(${course.quizId})">🎯 Take Quiz</button>` : ''}
        </div>
    </div>`;
}

function filterCourses(category, btn) {
    event.preventDefault();
    state.currentFilter = category;
    state.visibleCourses = 6;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCourses();
}

function filterByCategory(category) {
    event.preventDefault();
    state.currentFilter = category;
    state.visibleCourses = 6;
    // Update filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === category);
    });
    renderCourses();
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
}

function sortCourses(value) {
    state.currentSort = value;
    renderCourses();
}

function loadMoreCourses() {
    state.visibleCourses += 3;
    renderCourses();
}

// ===== SEARCH =====
function handleSearch(query) {
    const resultsBox = document.getElementById('searchResults');
    query = query.trim().toLowerCase();

    if (!query) {
        resultsBox.style.display = 'none';
        return;
    }

    const matches = COURSES.filter(c =>
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        resultsBox.innerHTML = '<div style="padding:1.5rem;text-align:center;color:var(--gray)">No courses found for "' + query + '"</div>';
        resultsBox.style.display = 'block';
        return;
    }

    resultsBox.innerHTML = matches.map(c => `
        <div class="search-result-item" onclick="showCourseDetail(${c.id})">
            <div class="search-result-icon" style="background:${c.gradient}">▶</div>
            <div class="search-result-info">
                <h4>${c.title}</h4>
                <p>${c.category} • ${c.hours} hrs • ₹${c.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');
    resultsBox.style.display = 'block';
}

// Hide search results on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-section')) {
        const r = document.getElementById('searchResults');
        if (r) r.style.display = 'none';
    }
});

// ===== CART =====
function addToCart(courseId) {
    if (!state.user) {
        showToast('🔒 Please log in to add courses to cart!', 'warning');
        setTimeout(() => openModal('loginModal'), 500);
        return;
    }

    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;

    if (state.enrolledCourses[courseId] !== undefined) {
        showToast('✅ You are already enrolled in this course!');
        return;
    }

    if (state.cart.some(c => c.id === courseId)) {
        showToast('🛒 Already in cart!');
        toggleCart();
        return;
    }

    state.cart.push(course);
    saveState();
    updateCartUI();
    renderCourses();
    showToast(`🛒 "${course.title.substring(0, 30)}..." added to cart!`, 'success');
}

function removeFromCart(courseId) {
    state.cart = state.cart.filter(c => c.id !== courseId);
    saveState();
    updateCartUI();
    renderCourses();
    showToast('Removed from cart.');
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = sidebar.classList.contains('open');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    document.body.style.overflow = isOpen ? '' : 'hidden';
}

function updateCartUI() {
    const count = state.cart.length;
    const badge = document.getElementById('navCartBadge');
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'inline' : 'none'; }
    if (countEl) countEl.textContent = count;

    if (count === 0) {
        if (itemsEl) itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Browse courses to add some!</div>';
        if (footerEl) footerEl.style.display = 'none';
        return;
    }

    if (itemsEl) {
        itemsEl.innerHTML = state.cart.map(course => `
            <div class="cart-item">
                <div class="cart-item-thumb" style="background:${course.gradient}">▶</div>
                <div class="cart-item-info">
                    <h4>${course.title.substring(0, 40)}...</h4>
                    <p>${course.instructor} • ${course.hours} hrs</p>
                    <p class="cart-item-price">₹${course.price.toLocaleString()}</p>
                </div>
                <button class="cart-remove" onclick="removeFromCart(${course.id})" title="Remove">✕</button>
            </div>
        `).join('');
    }

    const total = state.cart.reduce((sum, c) => sum + c.price, 0);
    if (totalEl) totalEl.textContent = '₹' + total.toLocaleString();
    if (footerEl) footerEl.style.display = 'flex';
}

function handleCheckout() {
    if (!state.user) {
        showToast('🔒 Please log in first!', 'warning');
        toggleCart();
        setTimeout(() => openModal('loginModal'), 300);
        return;
    }

    // Simulate checkout
    showToast('💳 Processing payment...', 'success');
    setTimeout(() => {
        // Enroll all cart courses
        state.cart.forEach(course => {
            state.enrolledCourses[course.id] = { progress: 0, completed: false, enrolledAt: new Date().toISOString() };
        });
        state.cart = [];
        saveState();
        updateCartUI();
        toggleCart();
        renderCourses();
        updateHeroProgress();
        showToast('🎉 Enrolled in ' + Object.keys(state.enrolledCourses).length + ' course(s)! Happy learning!', 'success');
    }, 2000);
}

// ===== WISHLIST =====
function toggleWishlist(courseId) {
    if (!state.user) {
        showToast('🔒 Log in to save to wishlist!', 'warning');
        setTimeout(() => openModal('loginModal'), 400);
        return;
    }
    const idx = state.wishlist.indexOf(courseId);
    if (idx === -1) {
        state.wishlist.push(courseId);
        showToast('❤️ Added to wishlist!', 'success');
    } else {
        state.wishlist.splice(idx, 1);
        showToast('Removed from wishlist.');
    }
    saveState();
    renderCourses();
}

// ===== COURSE DETAIL MODAL =====
function showCourseDetail(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;
    const isEnrolled = state.enrolledCourses[courseId] !== undefined;
    const isInCart = state.cart.some(c => c.id === courseId);
    const progress = isEnrolled ? state.enrolledCourses[courseId].progress : 0;

    document.getElementById('courseModalContent').innerHTML = `
        <div class="course-detail-header" style="background:${course.gradient}">
            ${course.badge ? `<span class="course-detail-badge">${course.badge}</span>` : ''}
            ▶
        </div>
        <h2 style="font-size:1.5rem;margin-bottom:.5rem">${course.title}</h2>
        <p style="color:var(--gray);margin-bottom:1.5rem">${course.description}</p>
        
        <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1.5rem">
            <div class="instructor-avatar">${course.initials}</div>
            <div>
                <strong>${course.instructor}</strong>
                <div style="color:var(--gray);font-size:.85rem">${course.category} Expert</div>
            </div>
            <div style="margin-left:auto;text-align:right">
                <div style="color:var(--accent);font-size:1.1rem">★ ${course.rating}</div>
                <div style="color:var(--gray);font-size:.8rem">${course.lessons} students</div>
            </div>
        </div>

        <div class="course-detail-grid">
            <div class="course-detail-stat"><div class="val">${course.hours}</div><div class="key">Total Hours</div></div>
            <div class="course-detail-stat"><div class="val">${course.lessons}</div><div class="key">Lessons</div></div>
            <div class="course-detail-stat"><div class="val">★ ${course.rating}</div><div class="key">Rating</div></div>
            <div class="course-detail-stat"><div class="val">₹${course.price.toLocaleString()}</div><div class="key">Price</div></div>
        </div>

        ${isEnrolled ? `
        <div style="margin:1.5rem 0">
            <div style="display:flex;justify-content:space-between;margin-bottom:.5rem">
                <strong>Your Progress</strong>
                <span style="color:var(--primary);font-weight:700">${progress}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>` : ''}

        <div style="margin:1.5rem 0">
            <h3 style="margin-bottom:1rem">📚 Course Curriculum</h3>
            <ul class="curriculum-list">
                ${course.curriculum.map((item, i) => `
                    <li class="curriculum-item">
                        <span class="lesson-icon">${isEnrolled && progress > (i / course.curriculum.length * 100) ? '✅' : '📹'}</span>
                        <span>${i+1}. ${item}</span>
                        <span style="margin-left:auto;color:var(--gray);font-size:.8rem">${Math.floor(course.hours / course.curriculum.length * 60)} min</span>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div style="display:flex;gap:1rem;flex-wrap:wrap">
            ${isEnrolled
                ? `<button class="btn btn-primary" style="flex:1" onclick="closeModal('courseModal');openDashboard('courses')">Continue Learning →</button>`
                : isInCart
                ? `<button class="btn" style="flex:1;background:#10b981;color:white" onclick="closeModal('courseModal');toggleCart()">View in Cart 🛒</button>`
                : `<button class="btn btn-primary" style="flex:1" onclick="closeModal('courseModal');addToCart(${course.id})">Add to Cart — ₹${course.price.toLocaleString()}</button>`
            }
            ${course.quizId ? `<button class="btn btn-outline" onclick="closeModal('courseModal');startQuiz(${course.quizId})">🎯 Take Quiz</button>` : ''}
        </div>
    `;
    openModal('courseModal');
}

// ===== DASHBOARD - Single innerHTML approach =====
function openDashboard(tab) {
    if (!state.user) {
        showToast('🔒 Please log in to access your dashboard!', 'warning');
        setTimeout(() => openModal('loginModal'), 400);
        return;
    }

    const existing = document.getElementById('dashboardOverlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'dashboardOverlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(15,23,42,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:16px;font-family:DM Sans,sans-serif;';
    overlay.onclick = (e) => { if (e.target === overlay) closeDashboard(); };

    const activeTab = tab || 'overview';
    const tabs = [
        ['overview','📊','Overview'],
        ['courses','📚','My Courses'],
        ['quiz','🎯','Quizzes'],
        ['certificates','🏆','Certificates'],
        ['settings','⚙️','Settings']
    ];

    overlay.innerHTML = `
        <div style="width:100%;max-width:920px;height:82vh;background:#fff;border-radius:16px;box-shadow:0 25px 60px rgba(0,0,0,0.4);display:flex;flex-direction:row;overflow:hidden;position:relative;box-sizing:border-box;">

            <!-- SIDEBAR -->
            <div style="width:210px;min-width:210px;background:#1e293b;color:#fff;display:flex;flex-direction:column;align-items:center;padding:24px 14px;box-sizing:border-box;overflow-y:auto;flex-shrink:0;">
                <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#0ea5e9);display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700;margin-bottom:8px;flex-shrink:0;">${state.user.initials||'U'}</div>
                <div style="font-weight:700;font-size:.95rem;margin-bottom:3px;word-break:break-word;text-align:center;">${state.user.name||'User'}</div>
                <div style="color:rgba(255,255,255,.45);font-size:.72rem;margin-bottom:18px;word-break:break-all;text-align:center;">${state.user.email||''}</div>
                <div style="width:100%;display:flex;flex-direction:column;gap:4px;">
                    ${tabs.map(([t,icon,label])=>`
                        <button onclick="switchDashTab('${t}')" id="dashTab_${t}"
                            style="display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;border:none;
                            background:${t===activeTab?'rgba(255,255,255,.13)':'transparent'};
                            color:${t===activeTab?'#fff':'rgba(255,255,255,.55)'};
                            cursor:pointer;font-size:.85rem;font-weight:500;width:100%;text-align:left;
                            font-family:DM Sans,sans-serif;">
                            <span>${icon}</span><span>${label}</span>
                        </button>`).join('')}
                </div>
                <div style="flex:1;min-height:16px;"></div>
                <button onclick="handleLogout()"
                    style="width:100%;padding:9px;border-radius:9px;border:2px solid rgba(255,255,255,.18);
                    background:transparent;color:rgba(255,255,255,.65);cursor:pointer;font-size:.83rem;
                    font-family:DM Sans,sans-serif;margin-top:8px;"
                    onmouseover="this.style.background='rgba(255,255,255,.1)';this.style.color='#fff'"
                    onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,.65)'">
                    Logout
                </button>
            </div>

            <!-- MAIN CONTENT -->
            <div id="dashMain" style="flex:1;overflow-y:auto;padding:24px;background:#f8fafc;box-sizing:border-box;min-width:0;"></div>

            <!-- CLOSE BUTTON -->
            <button onclick="closeDashboard()"
                style="position:absolute;top:12px;right:12px;width:30px;height:30px;border-radius:50%;border:none;
                background:rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.2);font-size:16px;cursor:pointer;
                display:flex;align-items:center;justify-content:center;color:#64748b;z-index:10;line-height:1;"
                onmouseover="this.style.background='#fee2e2';this.style.color='#ef4444'"
                onmouseout="this.style.background='rgba(255,255,255,.9)';this.style.color='#64748b'">
                &times;
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    renderDashTab(activeTab);
}

function closeDashboard() {
    const overlay = document.getElementById('dashboardOverlay');
    if (overlay) overlay.remove();
    document.body.style.overflow = '';
}

function switchDashTab(tab) {
    // Update sidebar button styles
    ['overview','courses','quiz','certificates','settings'].forEach(t => {
        const btn = document.getElementById('dashTab_' + t);
        if (!btn) return;
        if (t === tab) {
            btn.style.background = 'rgba(255,255,255,0.12)';
            btn.style.color = 'white';
        } else {
            btn.style.background = 'transparent';
            btn.style.color = 'rgba(255,255,255,0.6)';
        }
    });
    renderDashTab(tab);
}

function renderDashTab(tab) {
    const main = document.getElementById('dashMain');
    if (!main) return;
    const enrolled = Object.entries(state.enrolledCourses);

    // Shared card style
    const card = `background:white;border-radius:12px;padding:16px;margin-bottom:12px;border:2px solid #e2e8f0;box-sizing:border-box`;
    const statGrid = `display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px`;
    const statCard = `background:white;border-radius:12px;padding:16px;text-align:center;border:2px solid #e2e8f0`;

    switch(tab) {
        case 'overview': {
            const completed = enrolled.filter(([,d]) => d.progress >= 100).length;
            main.innerHTML = `
                <h2 style="margin:0 0 20px;font-size:1.4rem;color:#1e293b">📊 Overview</h2>
                <div style="${statGrid}">
                    <div style="${statCard}"><div style="font-size:1.8rem;font-weight:800;color:#6366f1">${enrolled.length}</div><div style="font-size:.82rem;color:#64748b;margin-top:4px">Enrolled</div></div>
                    <div style="${statCard}"><div style="font-size:1.8rem;font-weight:800;color:#6366f1">${completed}</div><div style="font-size:.82rem;color:#64748b;margin-top:4px">Completed</div></div>
                    <div style="${statCard}"><div style="font-size:1.8rem;font-weight:800;color:#6366f1">${state.streak}</div><div style="font-size:.82rem;color:#64748b;margin-top:4px">Day Streak 🔥</div></div>
                    <div style="${statCard}"><div style="font-size:1.8rem;font-weight:800;color:#6366f1">${Object.keys(state.quizScores).length}</div><div style="font-size:.82rem;color:#64748b;margin-top:4px">Quizzes Done</div></div>
                </div>
                <h3 style="margin:0 0 12px;font-size:1rem;color:#1e293b">🎯 Continue Learning</h3>
                ${enrolled.length === 0 ? `<p style="color:#64748b">No courses yet. Browse and enroll!</p>` :
                    enrolled.slice(0,3).map(([id,data]) => {
                        const c = COURSES.find(x => x.id == id); if(!c) return '';
                        return `<div style="${card}">
                            <div style="font-weight:600;font-size:.9rem;margin-bottom:8px">${c.title}</div>
                            <div style="display:flex;justify-content:space-between;font-size:.78rem;color:#64748b;margin-bottom:4px"><span>Progress</span><span>${data.progress}%</span></div>
                            <div style="height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden">
                                <div style="height:100%;width:${data.progress}%;background:linear-gradient(90deg,#10b981,#34d399);border-radius:3px"></div>
                            </div>
                        </div>`;
                    }).join('')
                }
                ${state.cart.length > 0 ? `<div style="margin-top:16px;padding:16px;background:#ede9fe;border-radius:12px;border:2px dashed #c4b5fd">
                    <strong style="color:#4f46e5">🛒 ${state.cart.length} course(s) in cart</strong>
                    <p style="font-size:.82rem;color:#64748b;margin:6px 0">Complete your purchase to start learning!</p>
                    <button onclick="closeDashboard();setTimeout(toggleCart,200)" style="padding:8px 16px;background:#6366f1;color:white;border:none;border-radius:8px;cursor:pointer;font-size:.85rem;font-family:'DM Sans',sans-serif">View Cart →</button>
                </div>` : ''}
            `;
            break;
        }
        case 'courses': {
            main.innerHTML = `
                <h2 style="margin:0 0 20px;font-size:1.4rem;color:#1e293b">📚 My Courses</h2>
                ${enrolled.length === 0 ? `<div style="text-align:center;padding:32px;color:#64748b">
                    <div style="font-size:3rem">📚</div>
                    <p style="margin:12px 0">No courses enrolled yet.</p>
                    <button onclick="closeDashboard()" style="padding:10px 20px;background:#6366f1;color:white;border:none;border-radius:8px;cursor:pointer;font-family:'DM Sans',sans-serif">Browse Courses</button>
                </div>` :
                enrolled.map(([id,data]) => {
                    const c = COURSES.find(x => x.id == id); if(!c) return '';
                    return `<div style="${card}">
                        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:8px">
                            <div>
                                <div style="font-weight:700;font-size:.92rem;color:#1e293b;margin-bottom:3px">${c.title}</div>
                                <div style="font-size:.8rem;color:#64748b">${c.instructor} • ${c.hours} hrs • ${c.lessons} lessons</div>
                            </div>
                            <span style="background:${data.progress>=100?'#dcfce7':'#ede9fe'};color:${data.progress>=100?'#10b981':'#6366f1'};
                                padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:700;white-space:nowrap;flex-shrink:0">
                                ${data.progress >= 100 ? '✅ Done' : data.progress + '%'}
                            </span>
                        </div>
                        <div style="display:flex;justify-content:space-between;font-size:.78rem;color:#64748b;margin-bottom:4px"><span>Completion</span><span>${data.progress}%</span></div>
                        <div style="height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;margin-bottom:12px">
                            <div style="height:100%;width:${data.progress}%;background:linear-gradient(90deg,#10b981,#34d399);border-radius:3px;transition:width .5s"></div>
                        </div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap">
                            <button onclick="updateProgress(${id},-10)" style="padding:7px 14px;border-radius:8px;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:.8rem;font-family:'DM Sans',sans-serif">← -10%</button>
                            <button onclick="updateProgress(${id},10)" style="padding:7px 14px;border-radius:8px;border:none;background:#6366f1;color:white;cursor:pointer;font-size:.8rem;font-family:'DM Sans',sans-serif">+10% →</button>
                            <button onclick="updateProgress(${id},100,true)" style="padding:7px 14px;border-radius:8px;border:none;background:#dcfce7;color:#10b981;cursor:pointer;font-size:.8rem;font-family:'DM Sans',sans-serif;font-weight:600">Mark Complete ✅</button>
                            ${c.quizId ? `<button onclick="closeDashboard();setTimeout(()=>startQuiz(${c.quizId}),200)" style="padding:7px 14px;border-radius:8px;border:2px solid #e2e8f0;background:white;cursor:pointer;font-size:.8rem;font-family:'DM Sans',sans-serif">Quiz 🎯</button>` : ''}
                        </div>
                    </div>`;
                }).join('')}
            `;
            break;
        }
        case 'quiz': {
            const available = enrolled.map(([id]) => COURSES.find(c => c.id == id)).filter(c => c && c.quizId);
            main.innerHTML = `
                <h2 style="margin:0 0 20px;font-size:1.4rem;color:#1e293b">🎯 Quiz Center</h2>
                ${available.length === 0 ? `<p style="color:#64748b">Enroll in courses to unlock quizzes!</p>` :
                    available.map(c => {
                        const score = state.quizScores[c.quizId];
                        const quiz = QUIZZES[c.quizId];
                        return `<div style="${card};display:flex;justify-content:space-between;align-items:center;gap:12px">
                            <div>
                                <div style="font-weight:700;font-size:.92rem">${quiz.title}</div>
                                <div style="font-size:.8rem;color:#64748b;margin-top:3px">${quiz.questions.length} questions</div>
                                ${score !== undefined ? `<div style="color:#6366f1;font-size:.82rem;font-weight:600;margin-top:3px">Last score: ${score}/${quiz.questions.length}</div>` : ''}
                            </div>
                            <button onclick="closeDashboard();setTimeout(()=>startQuiz(${c.quizId}),200)"
                                style="padding:8px 16px;background:#6366f1;color:white;border:none;border-radius:8px;cursor:pointer;font-size:.85rem;white-space:nowrap;font-family:'DM Sans',sans-serif">
                                ${score !== undefined ? 'Retake' : 'Start'} →
                            </button>
                        </div>`;
                    }).join('')
                }
                <div style="margin-top:16px;padding:16px;background:white;border-radius:12px;border:2px solid #e2e8f0">
                    <div style="font-weight:600;margin-bottom:10px">💡 Try Sample Quizzes</div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                        ${Object.entries(QUIZZES).map(([id,q]) => `
                            <button onclick="closeDashboard();setTimeout(()=>startQuiz(${id}),200)"
                                style="padding:6px 12px;border:2px solid #e2e8f0;background:white;border-radius:8px;cursor:pointer;font-size:.8rem;font-family:'DM Sans',sans-serif">
                                ${q.title}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
            break;
        }
        case 'certificates': {
            const done = enrolled.filter(([,d]) => d.progress >= 100);
            main.innerHTML = `
                <h2 style="margin:0 0 20px;font-size:1.4rem;color:#1e293b">🏆 My Certificates</h2>
                ${done.length === 0 ? `<div style="text-align:center;padding:32px;color:#64748b">
                    <div style="font-size:3rem">🏆</div>
                    <p style="margin:10px 0">Complete courses to earn certificates!</p>
                </div>` :
                done.map(([id]) => {
                    const c = COURSES.find(x => x.id == id); if(!c) return '';
                    return `<div style="background:linear-gradient(135deg,#ede9fe,#e0e7ff);border:2px solid #c4b5fd;border-radius:16px;padding:20px;margin-bottom:12px;text-align:center">
                        <div style="font-size:2rem;margin-bottom:8px">🏆</div>
                        <div style="font-weight:700;color:#4f46e5;font-size:.95rem">${c.title}</div>
                        <div style="color:#64748b;font-size:.82rem;margin:6px 0">Awarded to ${state.user.name}</div>
                        <div style="color:#64748b;font-size:.75rem;margin-bottom:12px">Certificate ID: LH-${id}-${Date.now().toString().slice(-6)}</div>
                        <button onclick="downloadCertificate(${id})" style="padding:8px 18px;background:#6366f1;color:white;border:none;border-radius:8px;cursor:pointer;font-size:.85rem;font-family:'DM Sans',sans-serif">Download PDF</button>
                    </div>`;
                }).join('')}
            `;
            break;
        }
        case 'settings': {
            main.innerHTML = `
                <h2 style="margin:0 0 20px;font-size:1.4rem;color:#1e293b">⚙️ Settings</h2>
                <div style="background:white;border-radius:12px;padding:20px;margin-bottom:12px;border:2px solid #e2e8f0">
                    <h3 style="margin:0 0 16px;font-size:1rem">👤 Profile</h3>
                    <div style="margin-bottom:12px">
                        <label style="display:block;font-weight:600;font-size:.88rem;margin-bottom:5px">Full Name</label>
                        <input type="text" id="settingsName" value="${state.user.name}"
                            style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;font-size:.9rem;outline:none;box-sizing:border-box;font-family:'DM Sans',sans-serif">
                    </div>
                    <div style="margin-bottom:16px">
                        <label style="display:block;font-weight:600;font-size:.88rem;margin-bottom:5px">Email</label>
                        <input type="email" id="settingsEmail" value="${state.user.email}"
                            style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;font-size:.9rem;outline:none;box-sizing:border-box;font-family:'DM Sans',sans-serif">
                    </div>
                    <button onclick="saveSettings()" style="padding:10px 20px;background:#6366f1;color:white;border:none;border-radius:8px;cursor:pointer;font-size:.9rem;font-family:'DM Sans',sans-serif;font-weight:600">Save Changes</button>
                </div>
                <div style="background:white;border-radius:12px;padding:20px;border:2px solid #e2e8f0">
                    <h3 style="margin:0 0 12px;font-size:1rem">📊 Account Stats</h3>
                    <p style="color:#64748b;font-size:.88rem;margin:6px 0">Member since: ${new Date().toLocaleDateString('en-IN',{year:'numeric',month:'long'})}</p>
                    <p style="color:#64748b;font-size:.88rem;margin:6px 0">Courses enrolled: ${enrolled.length}</p>
                    <p style="color:#64748b;font-size:.88rem;margin:6px 0">Wishlist: ${state.wishlist.length} items</p>
                </div>
            `;
            break;
        }
    }
}

function showDashTab(tab, linkEl) {
    // legacy — now handled by switchDashTab
    switchDashTab(tab);
}

function updateProgress(courseId, delta, complete) {
    if (!state.enrolledCourses[courseId]) return;
    let current = state.enrolledCourses[courseId].progress;
    if (complete) {
        current = 100;
    } else {
        current = Math.max(0, Math.min(100, current + delta));
    }
    state.enrolledCourses[courseId].progress = current;
    state.enrolledCourses[courseId].completed = current >= 100;
    if (current >= 100) {
        state.streak++;
        showToast('🎉 Course completed! Certificate earned!', 'success');
    } else {
        showToast(`Progress updated: ${current}%`, 'success');
    }
    saveState();
    renderCourses();
    updateHeroProgress();
    // Refresh dashboard courses tab
    renderDashTab('courses');
    switchDashTab('courses');
}

function saveSettings() {
    const name = document.getElementById('settingsName').value.trim();
    const email = document.getElementById('settingsEmail').value.trim();
    if (!name || !email) { showToast('Please fill all fields.', 'error'); return; }
    state.user.name = name;
    state.user.email = email;
    state.user.initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    saveState();
    updateNavAuth();
    showToast('✅ Settings saved!', 'success');
}

function downloadCertificate(courseId) {
    const course = COURSES.find(c => c.id == courseId);
    showToast(`📄 Certificate for "${course.title.substring(0, 30)}..." downloading...`, 'success');
    // In a real app, this would generate a PDF
}

// ===== HERO PROGRESS UPDATE =====
function updateHeroProgress() {
    const enrolled = Object.entries(state.enrolledCourses);

    const heroName = document.getElementById('heroCourseName');
    const fill = document.getElementById('heroProgressFill');
    const label = document.getElementById('heroProgressLabel');
    const streakEl = document.getElementById('streakNum');
    const achEl = document.getElementById('heroAchievements');

    if (enrolled.length === 0) {
        // Reset to defaults when logged out or no courses
        if (heroName) heroName.textContent = 'Advanced JavaScript Patterns';
        if (fill) fill.style.width = '0%';
        if (label) label.textContent = '0% Complete';
        if (streakEl) streakEl.textContent = '0';
        if (achEl) achEl.textContent = '0 Courses Completed';
        return;
    }

    const lastCourse = enrolled[enrolled.length - 1];
    const course = COURSES.find(c => c.id == lastCourse[0]);
    if (course) {
        if (heroName) heroName.textContent = course.title.substring(0, 35) + '...';
        if (fill) fill.style.width = lastCourse[1].progress + '%';
        if (label) label.textContent = lastCourse[1].progress + '% Complete';
    }

    const completed = enrolled.filter(([, d]) => d.progress >= 100).length;
    if (streakEl) streakEl.textContent = state.streak;
    if (achEl) achEl.textContent = completed + ' Courses Completed';
}

// ===== QUIZ SYSTEM =====
let currentQuiz = null;
let quizState = {};

function startQuiz(quizId) {
    const quiz = QUIZZES[quizId];
    if (!quiz) { showToast('Quiz not found!', 'error'); return; }

    currentQuiz = quizId;
    quizState = {
        current: 0,
        answers: new Array(quiz.questions.length).fill(null),
        answered: new Array(quiz.questions.length).fill(false),
        quizId
    };

    renderQuestion();
    openModal('quizModal');
}

function renderQuestion() {
    const quiz = QUIZZES[quizState.quizId];
    const q = quiz.questions[quizState.current];
    const total = quiz.questions.length;
    const current = quizState.current;
    const answered = quizState.answered[current];
    const selected = quizState.answers[current];
    const pct = ((current) / total) * 100;

    document.getElementById('quizContent').innerHTML = `
        <div class="quiz-container">
            <div class="quiz-header">
                <h2>${quiz.title}</h2>
                <div class="quiz-meta">Question ${current + 1} of ${total} • ${quiz.course}</div>
                <div class="quiz-progress-bar">
                    <div class="quiz-progress-fill" style="width:${pct}%"></div>
                </div>
            </div>

            <div class="question-block">
                <div class="question-text">Q${current+1}. ${q.q}</div>
                <div class="options-list">
                    ${q.options.map((opt, i) => {
                        let cls = '';
                        if (answered) {
                            if (i === q.answer) cls = 'correct';
                            else if (i === selected && i !== q.answer) cls = 'wrong';
                            else if (i === selected) cls = 'selected';
                        } else if (i === selected) cls = 'selected';

                        return `<button class="option-btn ${cls}" 
                            onclick="selectAnswer(${i})" 
                            ${answered ? 'disabled' : ''}>
                            <span class="option-indicator">${String.fromCharCode(65 + i)}</span>
                            ${opt}
                            ${answered && i === q.answer ? ' ✅' : ''}
                            ${answered && i === selected && i !== q.answer ? ' ❌' : ''}
                        </button>`;
                    }).join('')}
                </div>
                ${answered ? `<div class="explanation">💡 <strong>Explanation:</strong> ${q.explanation}</div>` : ''}
            </div>

            <div class="quiz-nav">
                <button class="btn btn-outline" onclick="quizNav('prev')" ${current === 0 ? 'disabled style="opacity:.4"' : ''}>← Previous</button>
                <span style="color:var(--gray);font-size:.9rem">${quizState.answered.filter(Boolean).length}/${total} answered</span>
                ${current === total - 1 && answered
                    ? `<button class="btn btn-primary" onclick="finishQuiz()">Finish Quiz →</button>`
                    : `<button class="btn btn-primary" onclick="quizNav('next')" ${!answered ? 'disabled style="opacity:.4"' : ''}>
                        ${current === total - 1 ? 'Finish →' : 'Next →'}
                       </button>`
                }
            </div>
        </div>
    `;
}

function selectAnswer(optionIndex) {
    if (quizState.answered[quizState.current]) return;
    quizState.answers[quizState.current] = optionIndex;
    quizState.answered[quizState.current] = true;
    renderQuestion();
}

function quizNav(dir) {
    if (dir === 'prev' && quizState.current > 0) quizState.current--;
    else if (dir === 'next') {
        const quiz = QUIZZES[quizState.quizId];
        if (quizState.current < quiz.questions.length - 1) quizState.current++;
        else finishQuiz();
    }
    renderQuestion();
}

function finishQuiz() {
    const quiz = QUIZZES[quizState.quizId];
    const total = quiz.questions.length;
    const correct = quiz.questions.filter((q, i) => quizState.answers[i] === q.answer).length;
    const pct = Math.round((correct / total) * 100);

    state.quizScores[quizState.quizId] = correct;
    saveState();

    let emoji, msg, sub;
    if (pct >= 80) { emoji = '🎉'; msg = 'Excellent Work!'; sub = 'Outstanding performance! You have mastered this topic.'; }
    else if (pct >= 60) { emoji = '👍'; msg = 'Good Job!'; sub = 'Solid understanding. Review a few more concepts to improve.'; }
    else { emoji = '📚'; msg = 'Keep Practicing!'; sub = 'Review the course material and try again. You can do it!'; }

    document.getElementById('quizContent').innerHTML = `
        <div class="quiz-results">
            <div style="font-size:3rem">${emoji}</div>
            <div class="score-circle">
                <div class="score-num">${correct}</div>
                <div class="score-den">out of ${total}</div>
            </div>
            <div class="quiz-result-msg">${msg}</div>
            <div class="quiz-result-sub">${sub}</div>
            <div style="background:var(--light);border-radius:12px;padding:1.25rem;margin:1rem auto;max-width:300px">
                <div style="font-size:2rem;font-weight:800;color:${pct >= 60 ? 'var(--success)' : 'var(--danger)'};">${pct}%</div>
                <div style="color:var(--gray);font-size:.9rem;margin-top:.25rem">Score</div>
            </div>
            <div class="quiz-result-actions">
                <button class="btn btn-outline" onclick="startQuiz(${quizState.quizId})">🔄 Retake Quiz</button>
                <button class="btn btn-primary" onclick="closeModal('quizModal')">Continue Learning</button>
            </div>
        </div>
    `;
}

// ===== STATS COUNTER ANIMATION =====
function animateStats() {
    const statNums = document.querySelectorAll('.stat-number[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const suffix = target >= 1000 ? 'K+' : '+';
                const displayTarget = target >= 1000 ? target / 1000 : target;
                let start = 0;
                const step = displayTarget / 50;

                const timer = setInterval(() => {
                    start += step;
                    if (start >= displayTarget) {
                        el.textContent = displayTarget + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = (target >= 1000 ? start.toFixed(0) : Math.floor(start)) + suffix;
                    }
                }, 30);

                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const fadeEls = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    fadeEls.forEach(el => observer.observe(el));
}

// ===== SCROLL TO TOP =====
function addScrollTopBtn() {
    const btn = document.createElement('button');
    btn.className = 'scroll-top';
    btn.innerHTML = '↑';
    btn.title = 'Scroll to top';
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });
}

function initScrollTopButton() {} // placeholder

// ===== TOAST =====
let toastTimeout;
function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Escape closes all modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
            m.classList.remove('active');
            document.body.style.overflow = '';
        });
        const sidebar = document.getElementById('cartSidebar');
        if (sidebar && sidebar.classList.contains('open')) toggleCart();
        closeDashboard();
    }

    // Ctrl+K focuses search
    if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        const input = document.getElementById('searchInput');
        if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// ===== SEARCH INPUT KEYBOARD =====
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleSearch(searchInput.value);
        });
    }
});

// Demo: only show progress if user is actively logged in
setTimeout(() => {
    if (state.user && Object.keys(state.enrolledCourses).length === 0) {
        state.enrolledCourses[1] = { progress: 75, completed: false, enrolledAt: new Date().toISOString() };
        saveState();
        renderCourses();
        updateHeroProgress();
    }
}, 500);