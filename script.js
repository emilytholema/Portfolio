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


// ----- Hochschulseite -----
// Lightbox für die Modulpläne: natives <dialog> (hält den Fokus im Dialog, Esc schließt).
// Schließen außerdem über den Button und per Klick neben das Bild; der Fokus springt danach
// zurück auf den Modulplan, der geöffnet wurde. "Heranzoomen" zeigt das Bild in Lesegröße.
const lightbox = document.getElementById("lightbox");
const lightboxTriggers = document.querySelectorAll("[data-lightbox-src]");

if (lightbox && lightboxTriggers.length > 0 && typeof lightbox.showModal === "function") {
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxStage = document.getElementById("lightboxStage");
    const lightboxZoom = document.getElementById("lightboxZoom");
    const lightboxClose = document.getElementById("lightboxClose");
    const zoomLabel = lightboxZoom.querySelector(".lightbox__zoom-label");
    let lastTrigger = null;

    const setZoomed = (isZoomed) => {
        lightboxStage.classList.toggle("is-zoomed", isZoomed);
        lightboxZoom.setAttribute("aria-pressed", String(isZoomed));
        zoomLabel.textContent = isZoomed ? "Ganzes Bild" : "Heranzoomen";

        // herangezoomt lässt sich der Bereich auch mit den Pfeiltasten scrollen
        if (isZoomed) {
            lightboxStage.setAttribute("tabindex", "0");
            lightboxStage.setAttribute("aria-label", "Vergrößerter Modulplan, mit Pfeiltasten verschiebbar");
        } else {
            lightboxStage.removeAttribute("tabindex");
            lightboxStage.removeAttribute("aria-label");
            lightboxStage.scrollTo(0, 0);
        }
    };

    lightboxTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            lastTrigger = trigger;
            lightboxImage.src = trigger.dataset.lightboxSrc;
            lightboxImage.alt = trigger.dataset.lightboxAlt || "";
            lightboxTitle.textContent = trigger.dataset.lightboxTitle || "Modulplan";
            setZoomed(false);
            lightbox.showModal();
            lightboxClose.focus();
        });
    });

    lightboxZoom.addEventListener("click", () => {
        setZoomed(!lightboxStage.classList.contains("is-zoomed"));
    });

    // Klick aufs Bild wechselt zwischen ganzem Bild und Lesegröße
    lightboxImage.addEventListener("click", () => {
        setZoomed(!lightboxStage.classList.contains("is-zoomed"));
    });

    lightboxClose.addEventListener("click", () => {
        lightbox.close();
    });

    // Klick neben das Bild (Hintergrund oder freie Fläche) schließt
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox || event.target === lightboxStage) {
            lightbox.close();
        }
    });

    lightbox.addEventListener("close", () => {
        setZoomed(false);
        if (lastTrigger) {
            lastTrigger.focus();
        }
    });
}
