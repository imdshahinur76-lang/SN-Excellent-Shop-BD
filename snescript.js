// অনুবাদের ডিকশনারি
const translations = {
    "en": {
        "nav_app": "Save More on App",
        "nav_seller": "Become a Seller",
        "nav_support": "Help & Support",
        "nav_login": "Login",
        "nav_signup": "Sign Up",
        "lang_label": "Language"
    },
    "bn": {
        "nav_app": "অ্যাপে আরও সাশ্রয় করুন",
        "nav_seller": "সেলার হোন",
        "nav_support": "সহায়তা",
        "nav_login": "লগইন",
        "nav_signup": "সাইন আপ",
        "lang_label": "ভাষা"
    }
};

function changeLanguage(lang) {
    // সব data-key যুক্ত এলিমেন্ট আপডেট করা
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // ড্রপডাউন বাটনের লেখা আপডেট করা
    const langBtn = document.getElementById('selected-lang');
    if(lang === 'bn'){
        langBtn.innerHTML = '<i class="fas fa-globe"></i> ভাষা <i class="fas fa-chevron-down" style="font-size: 10px;"></i>';
    } else {
        langBtn.innerHTML = '<i class="fas fa-globe"></i> Language <i class="fas fa-chevron-down" style="font-size: 10px;"></i>';
    }

    // ইউজারের চয়েস ব্রাউজারে সেভ করে রাখা
    localStorage.setItem('userLang', lang);
}

// পেজ লোড হলে সেভ করা ভাষা চেক করা
window.onload = () => {
    const savedLang = localStorage.getItem('userLang') || 'en'; // ডিফল্ট ইংলিশ
    changeLanguage(savedLang);
};