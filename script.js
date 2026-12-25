// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Typing effect
const roles = [
    "مهندس حاسوب وذكاء اصطناعي",
    "المدير التنفيذي لمركز خطوة الشبابي",
    "منسق التدريب وورشات الذكاء الاصطناعي",
    "مطور برمجيات وحلول ويب"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }
    setTimeout(typeEffect, speed);
}
typeEffect();

// Contact form handler
const form = document.getElementById('contact-form');
const statusMsg = document.getElementById('form-status');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusMsg.classList.remove('hidden');
    form.reset();
    setTimeout(() => {
        statusMsg.classList.add('hidden');
    }, 5000);
});
