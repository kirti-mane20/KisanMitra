let currentLang = "en";

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        el.innerText = translations[lang][key];
    });
}
window.onload = () => setLanguage(currentLang);



