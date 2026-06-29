// Skills Data (Updated: C++ removed)
const skillsData = {
    languages: ['Python', 'MATLAB'],
    tools: ['SQL', 'Power BI', 'MS Excel', 'MS Word', 'MS PowerPoint', 'MS Office', 'Canva', 'Google Workspace (G-Suite)'],
    soft: ['Leadership', 'Team Management', 'Creative Writing']
};

// Skill tab switcher
function switchSkillTab(category, element) {
    document.querySelectorAll('.skills-tab').forEach(tab => tab.classList.remove('active'));
    
    if (element) {
        element.classList.add('active');
    } else {
        // Fallback for programmatic call: find active tab on load
        const tabs = document.querySelectorAll('.skills-tab');
        tabs.forEach(tab => {
            if (tab.getAttribute('onclick') && tab.getAttribute('onclick').includes(category)) {
                tab.classList.add('active');
            }
        });
    }
    
    const container = document.getElementById('skills-container');
    const skills = skillsData[category];
    
    container.innerHTML = skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('');
    
    // Wire up dynamic cursor hover check for the new elements
    wireCursorHoverEvents();
}

// Custom Cursor Trailing
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;
let mouseMoved = false;

document.addEventListener('mousemove', (e) => {
    if (!mouseMoved) {
        mouseMoved = true;
        document.body.classList.add('custom-cursor-active');
    }
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animation loop for smooth trailing
function animateCursor() {
    if (mouseMoved) {
        // Smooth interpolations
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;
    } else {
        // Position hidden or off-screen initially
        cursor.style.left = `-100px`;
        follower.style.left = `-100px`;
    }
    requestAnimationFrame(animateCursor);
}

// Add hover effect states for links/buttons
function wireCursorHoverEvents() {
    const interactables = document.querySelectorAll('a, button, input, textarea, select, .project-card, .skill-badge, .brand-badge');
    interactables.forEach(item => {
        item.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        item.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}

// Scroll HUD Tracker (Intersection Observer)
function initScrollObserver() {
    const sections = document.querySelectorAll('section');
    const hudItems = document.querySelectorAll('.hud-item');
    
    const options = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger near screen center
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Clear active states
                hudItems.forEach(item => item.classList.remove('active'));
                
                // Set active class
                const activeHud = document.getElementById(`hud-${id}`);
                if (activeHud) {
                    activeHud.classList.add('active');
                }
            }
        });
    }, options);
    
    sections.forEach(section => observer.observe(section));
}

// Contact form AJAX submission via FormSubmit
function handleContactSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const form = document.getElementById('portfolio-contact-form');
    
    btn.textContent = 'Sending Message...';
    btn.disabled = true;
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    fetch("https://formsubmit.co/ajax/adityatiwari01520@gmail.com", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        btn.textContent = 'Message Sent Successfully! ✔';
        btn.style.backgroundColor = '#10b981';
        btn.style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
        
        setTimeout(() => {
            form.reset();
            btn.textContent = 'Send Message';
            btn.disabled = false;
            btn.style.backgroundColor = '';
            btn.style.boxShadow = '';
        }, 3000);
    })
    .catch(error => {
        console.error("FormSubmit Error:", error);
        btn.textContent = 'Error Sending! Try again';
        btn.style.backgroundColor = '#ef4444';
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = 'Send Message';
            btn.style.backgroundColor = '';
        }, 3000);
    });
}

// Copy email to clipboard utility (Email Me Button)
function handleEmailClick(e) {
    e.preventDefault();
    const email = "adityatiwari01520@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.getElementById('email-me-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Email Copied! ✔';
        btn.style.borderColor = '#10b981';
        btn.style.color = '#10b981';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.borderColor = '';
            btn.style.color = '';
            // Trigger fallback mailto client launch
            window.location.href = `mailto:${email}`;
        }, 1500);
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    switchSkillTab('languages');
    animateCursor();
    wireCursorHoverEvents();
    initScrollObserver();
    
    // Wire up Email Me click helper
    const emailBtn = document.getElementById('email-me-btn');
    if (emailBtn) {
        emailBtn.addEventListener('click', handleEmailClick);
    }
});
