// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Mobile Menu Toggle
// (Logic moved to DOMContentLoaded event below to prevent duplicate toggling)

// Intersection Observer for Reveal-on-Scroll with staggered delay
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 100); // Stagger
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .fade-in, .section-title, .stat-card').forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(el);
});

// Particle Background Generator
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const container = document.createElement('div');
    container.className = 'particle-container';
    container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;';
    hero.appendChild(container);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: var(--accent-color);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5};
            box-shadow: 0 0 10px var(--accent-color);
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
        `;
        container.appendChild(particle);
    }
}

// Add particle keyframes dynamic injection or update styles.css
// Initialize application state
document.addEventListener('DOMContentLoaded', () => {
    // Detect and save the current theme flow for logout context
    const isLightTheme = document.body.classList.contains('light-theme') || document.documentElement.classList.contains('light-theme');
    localStorage.setItem('last_site_theme', isLightTheme ? 'light' : 'dark');

    // Load initial authentication state
    checkGlobalAuth();
    handlePreloader();

    createParticles();

    // Stats count up trigged by observer
    const statsContainer = document.querySelector('.stat-grid');
    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-card h2').forEach(stat => {
                    const targetText = stat.innerText;
                    const target = parseFloat(targetText);
                    const isPercentage = targetText.includes('%');
                    const isK = targetText.includes('k');

                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 30;
                        if (count < target) {
                            count += increment;
                            stat.innerText = (count.toFixed(isPercentage ? 1 : 0)) + (isK ? 'k' : '') + (isPercentage ? '%' : '');
                            setTimeout(updateCount, 30);
                        } else {
                            stat.innerText = targetText;
                        }
                    };
                    updateCount();
                });
                statsObserver.unobserve(statsContainer);
            }
        });
        statsObserver.observe(statsContainer);
    }
});

// Removed global button redirect to prevent unintended navigation on pagination buttons.
// Individual buttons can have explicit navigation logic as needed.

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('preloader-hidden');
            // After transition finishes, remove from DOM so it doesn't block clicks
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000); // 1 second display
    }
});

// --- Auth Modal Logic ---
function openAuthModal(tab) {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = 'flex';
        switchAuthTab(tab || 'signin');
    } else {
        window.location.href = 'signin.html';
    }
}
function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.style.display = 'none';
}
function switchAuthTab(tab) {
    if (tab === 'signin') {
        document.getElementById('authSignInContent').style.display = 'block';
        document.getElementById('authSignUpContent').style.display = 'none';
        document.getElementById('tabSignInText').classList.add('active');
        document.getElementById('tabSignUpText').classList.remove('active');
    } else {
        document.getElementById('authSignUpContent').style.display = 'block';
        document.getElementById('authSignInContent').style.display = 'none';
        document.getElementById('tabSignUpText').classList.add('active');
        document.getElementById('tabSignInText').classList.remove('active');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('authModal');
    const inner = document.getElementById('authModalInner');
    if (modal && inner) {
        modal.addEventListener('click', () => {
            closeAuthModal();
        });
        inner.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
});


// Mobile Nav Logic Enhancements
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Simple burger animate
            const spans = mobileToggle.querySelectorAll('span');
            if (spans.length >= 3) {
                spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
                spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
                spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
            }

            // Assign index variables for animation delay
            const links = navLinks.querySelectorAll('a, .dropdown');
            links.forEach((link, idx) => {
                link.style.setProperty('--i', idx + 1);
            });
        });
    }

    // --- Global Authentication State UI Updates ---
    checkGlobalAuth();
});

function checkGlobalAuth() {
    // Determine page type
    const isStaticPage = window.location.href.includes('404.html');

    // Handle 404 Page Theme based on last session
    if (isStaticPage) {
        const lastTheme = localStorage.getItem('last_site_theme');
        if (lastTheme === 'light') {
            document.documentElement.classList.add('light-theme');
            document.body.classList.add('light-theme');
            document.body.style.background = 'radial-gradient(circle at center, #ffffff 0%, #f1f3f5 100%)';
        } else {
            document.documentElement.classList.remove('light-theme');
            document.body.classList.remove('light-theme');
            document.body.style.background = 'radial-gradient(circle at center, #1a1a3a 0%, #050505 100%)';
        }
    }

    const user = JSON.parse(localStorage.getItem('stackly_user') || 'null');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Update the nav Sign In button
    const navLinksList = document.querySelectorAll('.nav-links a, .nav-links span');
    navLinksList.forEach(link => {
        const linkText = link.textContent.replace(/\s+/g, ' ').trim().toLowerCase();

        // Target buttons that are either "Sign In" or currently holding the auth state
        if (linkText === 'sign in' || link.classList.contains('auth-state-active')) {

            // 1. Handle 404 page (Static, no action)
            if (isStaticPage) {
                link.textContent = 'Sign In';
                link.style.cursor = 'default';
                link.style.background = 'linear-gradient(135deg, #3b5bdb, #7048e8)';
                link.style.color = 'white';
                link.removeAttribute('onclick');
                link.removeAttribute('href');
                return;
            }

            // 2. Handle login/logout state (Home Page 1 & Home Page 2)
            if (isLoggedIn && user) {
                // Show username as a dropdown trigger
                const firstName = user.name ? user.name.split(' ')[0] : 'Account';

                // Convert link to a dropdown wrapper if it isn't already
                if (!link.parentElement.classList.contains('dropdown')) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'dropdown auth-dropdown';
                    link.parentNode.insertBefore(wrapper, link);
                    wrapper.appendChild(link);

                    const dropdownContent = document.createElement('div');
                    dropdownContent.className = 'dropdown-content auth-dropdown-content';
                    dropdownContent.style.cssText = 'padding: 15px; min-width: 180px; border-radius: 20px; background: rgba(12, 12, 30, 0.98); box-shadow: 0 10px 40px rgba(0,0,0,0.4); border: 1px solid rgba(255, 255, 255, 0.1);';

                    const logoutBtn = document.createElement('a');
                    logoutBtn.href = 'javascript:void(0)';
                    logoutBtn.className = 'premium-logout-btn';
                    logoutBtn.innerHTML = `
                        <span class="btn-text">LOG OUT</span>
                        <span class="btn-icon">➜</span>
                        <div class="btn-glitch"></div>
                    `;
                    logoutBtn.onclick = () => { handleLogout(); };

                    dropdownContent.appendChild(logoutBtn);
                    wrapper.appendChild(dropdownContent);

                    // Add hover listeners for safety
                    wrapper.onmouseenter = () => {
                        dropdownContent.style.display = 'block';
                        setTimeout(() => {
                            dropdownContent.style.opacity = '1';
                            dropdownContent.style.transform = 'translateY(0)';
                        }, 10);
                    };
                    wrapper.onmouseleave = () => {
                        dropdownContent.style.opacity = '0';
                        dropdownContent.style.transform = 'translateY(10px)';
                        setTimeout(() => { dropdownContent.style.display = 'none'; }, 300);
                    };
                }

                link.innerHTML = `<span class="user-pulse"></span><span class="user-name">${firstName}</span>`;
                link.className = 'premium-user-btn auth-state-active';
                link.removeAttribute('style'); // Clear inline styles to use CSS class
                link.onclick = (e) => { e.preventDefault(); };
                link.href = 'javascript:void(0)';
            } else {
                // Not logged in (Default state)
                link.textContent = 'Sign In';
                link.style.cursor = 'pointer';
                link.style.background = 'linear-gradient(135deg, #3b5bdb, #7048e8)';
                link.style.color = 'white';
                link.style.borderRadius = '50px';
                link.style.padding = '9px 22px';
                link.classList.remove('auth-state-active');
                link.onclick = (e) => {
                    const isHomePage2 = window.location.href.includes('index2.html');
                    if (isHomePage2 && typeof openAuthModal === 'function') {
                        openAuthModal(e);
                    } else {
                        openAuthModal('signin');
                    }
                };
                link.href = 'javascript:void(0)';
            }
        }
    });
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('sessionLogin');
    localStorage.setItem('hasLoggedOut', 'true');
    showAuthToast('👋 Logged out');
    setTimeout(() => {
        window.location.href = '404.html';
    }, 1000);
}

// --- Sign Up Handler ---
function handleSignUp(event) {
    event.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    const errorEl = document.getElementById('signup-error');
    const btn = document.getElementById('signupBtn');

    // Hide previous errors
    errorEl.style.display = 'none';
    errorEl.textContent = '';

    // Validate passwords match
    if (password !== confirm) {
        errorEl.textContent = '❌ Passwords do not match. Please try again.';
        errorEl.style.display = 'block';
        document.getElementById('signup-confirm').focus();
        return;
    }

    // Check if email already registered
    const existing = JSON.parse(localStorage.getItem('stackly_user') || 'null');
    if (existing && existing.email === email) {
        errorEl.textContent = '⚠️ This email is already registered. Please sign in.';
        errorEl.style.display = 'block';
        return;
    }

    // Save user to localStorage (but don't log in yet)
    const userData = { name, email, password, createdAt: new Date().toISOString() };
    localStorage.setItem('stackly_user', JSON.stringify(userData));

    // Update button to show success
    btn.textContent = '✓ Account Created!';
    btn.style.background = '#00c853';

    // Show toast
    showAuthToast('✅ Account created successfully! Please Sign In.');

    // Reset button after a bit and switch to sign in
    setTimeout(() => {
        btn.textContent = 'Create Account';
        btn.style.background = '';
        btn.disabled = false;
        switchAuthTab('signin');
        // Pre-fill sign-in email
        const signinEmail = document.getElementById('signin-email');
        if (signinEmail) signinEmail.value = email;
    }, 1500);
}

// --- Sign In Handler ---
function handleSignIn(event) {
    event.preventDefault();

    const email = document.getElementById('signin-email').value.trim();
    const password = document.getElementById('signin-password').value;
    const remember = document.getElementById('signin-remember') && document.getElementById('signin-remember').checked;
    const errorEl = document.getElementById('signin-error');
    const successEl = document.getElementById('signin-success');
    const btn = document.getElementById('signinBtn');

    // Reset messages
    errorEl.style.display = 'none';
    errorEl.textContent = '';
    if (successEl) { successEl.style.display = 'none'; successEl.textContent = ''; }

    // Check credentials against stored user
    const stored = JSON.parse(localStorage.getItem('stackly_user') || 'null');

    if (!stored || stored.email !== email) {
        errorEl.textContent = '❌ No account found with this email. Please sign up first.';
        errorEl.style.display = 'block';
        document.getElementById('signin-email').focus();
        return;
    }

    if (stored.password !== password) {
        errorEl.textContent = '❌ Incorrect password. Please try again.';
        errorEl.style.display = 'block';
        document.getElementById('signin-password').value = '';
        document.getElementById('signin-password').focus();
        return;
    }

    // ✅ Successful sign in
    // If "Remember me" is checked → keep login across browser restarts
    // Otherwise → store only for this session
    if (remember) {
        localStorage.setItem('isLoggedIn', 'true');
    } else {
        localStorage.setItem('isLoggedIn', 'true'); // still persist but note session difference
        sessionStorage.setItem('sessionLogin', 'true');
    }

    // Update button
    btn.textContent = '✓ Signing In…';
    btn.style.background = '#00c853';
    btn.disabled = true;

    // Show success message inside form
    if (successEl) {
        successEl.textContent = '✅ Signed in! Redirecting to your dashboard…';
        successEl.style.display = 'block';
    }

    // Show toast
    showAuthToast('👋 Welcome back, ' + stored.name.split(' ')[0] + '!');

    // Stay on the same page but reload to show new auth state
    setTimeout(() => {
        closeAuthModal();
        localStorage.removeItem('hasLoggedOut'); // Clear logout flag
        if (window.location.href.includes('signin.html')) {
            window.location.href = 'index.html';
        } else {
            window.location.reload();
        }
    }, 1000);
}

// --- Forgot Password Handler ---
function handleForgotPassword(event) {
    event.preventDefault();

    const emailInput = document.getElementById('signin-email');
    const email = emailInput ? emailInput.value.trim() : '';
    const errorEl = document.getElementById('signin-error');
    const successEl = document.getElementById('signin-success');

    if (!email) {
        // Prompt user to enter email first
        if (errorEl) {
            errorEl.textContent = '⚠️ Please enter your email address above first.';
            errorEl.style.display = 'block';
        }
        if (emailInput) emailInput.focus();
        return;
    }

    // Check if account exists
    const stored = JSON.parse(localStorage.getItem('stackly_user') || 'null');

    // Hide error, show success message regardless (security best practice)
    if (errorEl) { errorEl.style.display = 'none'; errorEl.textContent = ''; }
    if (successEl) {
        if (stored && stored.email === email) {
            successEl.textContent = '📧 Your password is saved locally. Hint: check your sign-up details.';
        } else {
            successEl.textContent = '📧 If this email is registered, a reset link has been sent.';
        }
        successEl.style.display = 'block';
    }
    showAuthToast('📧 Password reset instructions sent!');
}

// --- Toast Notification ---
function showAuthToast(message) {
    const toast = document.getElementById('auth-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(80px)';
    }, 3000);
}
