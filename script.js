// Menü: auf Smartphones per Button auf-/zuklappen (ab 768px ist die Navigation immer sichtbar)
const menuContainer = document.querySelector(".menu-container");
const menuButton = document.getElementById("menuButton");
const menuDropdown = document.getElementById("menuDropdown");

if (menuContainer && menuButton && menuDropdown) {
    const setMenuOpen = (isOpen) => {
        menuDropdown.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
    };

    menuButton.addEventListener("click", () => {
        setMenuOpen(!menuDropdown.classList.contains("open"));
    });

    // Klick außerhalb schließt das Menü
    document.addEventListener("click", (event) => {
        if (!menuContainer.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    // Escape schließt das Menü und setzt den Fokus zurück auf den Button
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuDropdown.classList.contains("open")) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });
}


// ----- Startseite -----
// Hinweis: verblasst nach dem Laden (CSS), über das Info-Symbol wieder ein- und ausblendbar.
// Beim Öffnen werden die interaktiven Gegenstände kurz hervorgehoben und beschriftet.
const scene = document.getElementById("scene");
const hint = document.getElementById("hint");
const hintToggle = document.getElementById("hintToggle");

if (scene && hint && hintToggle) {
    const hintBox = hint.parentElement;

    // Animation zum Hervorheben (neu) starten
    const nudgeHotspots = () => {
        scene.classList.remove("is-nudging");
        void scene.offsetWidth;
        scene.classList.add("is-nudging");
    };

    const setHintOpen = (isOpen) => {
        hintBox.classList.toggle("is-open", isOpen);
        hintBox.classList.toggle("is-closed", !isOpen);
        hintToggle.setAttribute("aria-expanded", String(isOpen));
        scene.classList.toggle("show-labels", isOpen);
        if (isOpen) {
            nudgeHotspots();
        }
    };

    nudgeHotspots();

    // nach dem automatischen Ausblenden gilt der Hinweis als geschlossen
    hint.addEventListener("animationend", () => {
        if (!hintBox.classList.contains("is-open")) {
            setHintOpen(false);
        }
    }, { once: true });

    hintToggle.addEventListener("click", () => {
        setHintOpen(hintToggle.getAttribute("aria-expanded") !== "true");
    });

    // Escape schließt einen geöffneten Hinweis
    hintBox.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && hintToggle.getAttribute("aria-expanded") === "true") {
            setHintOpen(false);
            hintToggle.focus();
        }
    });
}

// Schreibtischlampe per Klick, Enter oder Leertaste ein- und ausschalten
const lampSwitch = document.getElementById("lampSwitch");

if (lampSwitch) {
    const lampState = lampSwitch.querySelector(".lamp-switch__state");

    lampSwitch.addEventListener("click", () => {
        const isOn = lampSwitch.getAttribute("aria-pressed") !== "true";
        lampSwitch.setAttribute("aria-pressed", String(isOn));
        if (lampState) {
            lampState.textContent = isOn ? "ausschalten" : "einschalten";
        }
    });
}
