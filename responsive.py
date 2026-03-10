import os

css_path = 'styles.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()
    
mobile_css = """
/* Responsive & Mobile Animations */
.mobile-toggle {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 30px;
    height: 20px;
    cursor: pointer;
    z-index: 2000;
}

.mobile-toggle span {
    display: block;
    height: 3px;
    width: 100%;
    background: var(--accent-color);
    border-radius: 3px;
    transition: all 0.3s ease-in-out;
}

.mobile-toggle.active span:nth-child(1) {
    transform: translateY(8.5px) rotate(45deg);
}
.mobile-toggle.active span:nth-child(2) {
    opacity: 0;
}
.mobile-toggle.active span:nth-child(3) {
    transform: translateY(-8.5px) rotate(-45deg);
}

@keyframes slideInMobile {
    0% { transform: translateY(20px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
}

@media (max-width: 900px) {
    .news-grid {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    }
}

@media (max-width: 768px) {
    .mobile-toggle {
        display: flex;
    }
    
    .nav-links {
        position: fixed;
        right: -100%;
        top: 0;
        flex-direction: column;
        background: rgba(5, 5, 16, 0.98);
        width: 70%;
        height: 100vh;
        padding-top: 100px;
        align-items: center;
        transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        backdrop-filter: blur(15px);
        box-shadow: -10px 0 30px rgba(0,0,0,0.5);
    }
    
    .nav-links.active {
        right: 0;
    }
    
    .nav-links.active a {
        animation: slideInMobile 0.5s forwards;
        animation-delay: calc(0.1s * var(--i, 1));
        opacity: 0;
    }

    .hero h1 {
        font-size: 2.5rem;
    }
    .hero p {
        font-size: 1rem;
        padding: 0 15px;
    }
    .hero-btns {
        flex-direction: column;
        width: 100%;
        padding: 0 30px;
    }
    .hero-btns .btn {
        width: 100%;
        justify-content: center;
    }
    
    .news-grid {
        grid-template-columns: 1fr;
    }
    
    .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
    }
    
    .login-wrapper {
        flex-direction: column;
        padding: 15px;
        margin-top: 100px;
    }
    .login-image, .login-form-container {
        width: 100%;
    }
    .login-image {
        min-height: 200px;
    }
}

/* Micro & 320px adjustments */
@media (max-width: 480px) {
    .hero h1 {
        font-size: 2rem;
    }
    .logo {
        font-size: 1.2rem;
    }
    .container {
        padding: 0 15px;
    }
    .nav-links {
        width: 100%;
    }
    .custom-modal-card {
        width: 90vw;
    }
    .custom-modal-tabs {
        width: 100%;
    }
    .custom-modal-body {
        padding: 10px 20px 30px 20px;
    }
    
    /* Elegant Pop animation for mobile elements */
    .card {
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .card:active {
        transform: scale(0.96);
    }
}

@media (max-width: 350px) {
    .hero h1 {
        font-size: 1.7rem;
    }
    .btn {
        padding: 10px 20px;
        font-size: 0.9rem;
    }
}
"""

if "/* Responsive & Mobile Animations */" not in css_content:
    with open(css_path, 'a', encoding='utf-8') as f:
        f.write("\n" + mobile_css)

js_path = 'script.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_content = f.read()

# Make sure toggle connects
mobile_js_fix = """
// Mobile Nav Logic Enhancements
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Assign index variables for animation delay
            const links = navLinks.querySelectorAll('a, .dropdown');
            links.forEach((link, idx) => {
                link.style.setProperty('--i', idx + 1);
            });
        });
    }
});
"""

if "// Mobile Nav Logic Enhancements" not in js_content:
    with open(js_path, 'a', encoding='utf-8') as f:
        f.write("\n" + mobile_js_fix)
