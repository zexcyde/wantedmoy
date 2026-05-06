/* -----------------------------------------------------------
   CONFIGURATIONS & DONNÉES
----------------------------------------------------------- */
const phrasesJangTech = [
    "WantedMoy : L'excellence au bout des doigts...",
    "Chargement de ton avenir...",
    "Le succès n'attend pas, WantedMoy arrive !",
    "Connexion au serveur de la réussite...",
    "Préparation de tes outils de révision..."
];

const configClasses = {
    'College': ['6ème', '5ème', '4ème', '3ème'],
    'Lycee': ['Seconde', 'Première', 'Terminale']
};

const configSeries = {
    'Seconde': ['S', 'L', 'T1', 'T2'],
    'Première': ['S1', 'S2', 'L2', "L'", 'T1', 'T2'],
    'Terminale': ['S1', 'S2', 'L2', "L'", 'T1', 'T2']
};

// Base de données des matières
const matieresData = {
    'College': [
        {m: 'Maths', c: 4}, {m: 'Français', c: 5}, {m: 'PC', c: 2},
        {m: 'SVT', c: 2}, {m: 'HG', c: 3}, {m: 'Anglais', c: 3},
        {m: 'EPS', c: 2}, {m: 'Art/Musique', c: 1}
    ],
    'S': [
        {m: 'Maths', c: 5}, {m: 'PC', c: 6}, {m: 'SVT', c: 6},
        {m: 'Français', c: 3}, {m: 'HG', c: 2}, {m: 'Anglais', c: 2},
        {m: 'EPS', c: 1}
    ],
    'L': [
        {m: 'Français', c: 5}, {m: 'HG', c: 4}, {m: 'Anglais', c: 4},
        {m: 'Philo', c: 2}, {m: 'Maths', c: 2}, {m: 'SVT', c: 2},
        {m: 'EPS', c: 2}
    ],
    'T1': [
        {m: 'Maths', c: 4}, {m: 'PC', c: 3}, {m: 'Construction Mécanique', c: 5},
        {m: 'Technologies de Fabrication', c: 5}, {m: 'Technologie & Automatisme', c: 4},
        {m: 'TP Fabrication Mécanique', c: 3}, {m: 'Électricité', c: 2},
        {m: 'Métallurgie', c: 2}, {m: 'Anglais / TEC', c: 2}, {m: 'EPS', c: 1}
    ],
    'T2': [
        {m: 'Maths', c: 4}, {m: 'PC', c: 3}, {m: 'Électrotechnique / Électronique', c: 6},
        {m: 'Construction Électromécanique', c: 3}, {m: 'Schémas Auto & Informatique', c: 4},
        {m: 'Construction Électrique (TP)', c: 3}, {m: 'Essais et Mesures', c: 2},
        {m: 'Anglais / TEC', c: 2}, {m: 'EPS', c: 1}
    ]
};

let currentLevel = '';
let currentType = '';

/* -----------------------------------------------------------
   GESTION DU CHARGEMENT AVEC BARRE DE PROGRESSION
----------------------------------------------------------- */
window.onload = () => {
    const loaderText = document.querySelector('#loader p');
    if (loaderText) {
        loaderText.innerText = phrasesJangTech[Math.floor(Math.random() * phrasesJangTech.length)];
    }

    const progressBar = document.getElementById('progress-bar');
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        progressBar.style.width = progress + '%';
        if (progress >= 100) clearInterval(interval);
    }, 150);

    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    }, 1500);
};

function showSection(id) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    if(id === 'calc-page') showStep('step-0');
    window.scrollTo(0, 0);
}

function showStep(id) {
    ['step-0', 'step-1', 'step-2', 'step-3'].forEach(s => {
        const step = document.getElementById(s);
        if(step) step.style.display = 'none';
    });
    document.getElementById(id).style.display = 'block';
    window.scrollTo(0, 0);
}

/* -----------------------------------------------------------
   LOGIQUE DE SÉLECTION (Collège/Lycée/Séries)
----------------------------------------------------------- */
function goToLevel(level) {
    currentLevel = level;
    showStep('step-1');
    const list = document.getElementById('class-list');
    list.innerHTML = '';
    configClasses[level].forEach(cl => {
        list.innerHTML += `<button class="btn-opt fade-in" onclick="handleClassClick('${cl}')">${cl}</button>`;
    });
}

function handleClassClick(classe) {
    if (currentLevel === 'Lycee') {
        showStep('step-2');
        const list = document.getElementById('serie-list');
        list.innerHTML = '';
        configSeries[classe].forEach(s => {
            list.innerHTML += `<button class="btn-opt fade-in" onclick="initCalc('${s}')">Série <strong>${s}</strong></button>`;
        });
    } else {
        initCalc('College');
    }
}

function handleBackFromStep3() {
    if (currentLevel === 'College') showStep('step-1');
    else showStep('step-2');
}

/* -----------------------------------------------------------
   GÉNÉRATION & CALCUL DES MATIÈRES
----------------------------------------------------------- */
function initCalc(typeKey) {
    showStep('step-3');
    const container = document.getElementById('matieres-container');
    container.innerHTML = '';

    document.getElementById('calc-title').innerText = "Notes : " + typeKey;

    let key;
    if (typeKey === 'College') key = 'College';
    else if (typeKey === 'T1') key = 'T1';
    else if (typeKey === 'T2') key = 'T2';
    else if (typeKey.startsWith('S')) key = 'S';
    else key = 'L';
    currentType = key;

    matieresData[key].forEach(item => ajouterMatiere(item.m, item.c));
}

function ajouterMatiere(nom = "Matière", coeff = 2) {
    const container = document.getElementById('matieres-container');
    const div = document.createElement('div');
    div.className = 'matiere-item fade-in';

    const nbDevoirs = currentType === 'College' ? 3 : 2;

    let inputsHTML = '<div class="inputs-row">';
    for (let i = 1; i <= nbDevoirs; i++) {
        inputsHTML += `
            <div class="devoir-group">
                <label>D${i}</label>
                <input type="number" placeholder="D${i}" class="m-d${i}" min="0" max="20" step="0.5">
            </div>
        `;
    }

    inputsHTML += `
        <div class="devoir-group">
            <label>Comp</label>
            <input type="number" placeholder="Comp" class="m-comp" min="0" max="20" step="0.5">
        </div>
    `;

    if (currentType === 'College') {
        inputsHTML += `
            <div class="devoir-actions">
                <button class="btn-add-devoir" onclick="ajouterDevoir(this)">+</button>
                <button class="btn-remove-devoir" onclick="supprimerDevoir(this)">-</button>
            </div>
        `;
    }

    inputsHTML += '</div>';

    div.innerHTML = `
        <div class="matiere-head">
            <input type="text" value="${nom}" placeholder="Nom de la matière">
            <div class="coeff-edit">Coeff: <input type="number" class="m-coeff" value="${coeff}" min="0" max="10" step="0.5"></div>
            <button class="btn-delete" onclick="this.parentElement.parentElement.remove()" title="Supprimer">🗑️</button>
        </div>
        ${inputsHTML}
    `;
    container.appendChild(div);
}

/* -----------------------------------------------------------
   GESTION DES DEVOIRS (Ajout/Suppression)
----------------------------------------------------------- */
function ajouterDevoir(btn) {
    const inputsRow = btn.closest('.inputs-row');
    const devoirGroups = inputsRow.querySelectorAll('.devoir-group');
    const nbDevoirs = devoirGroups.length - 1;

    if (nbDevoirs < 5) {
        const newDevoir = document.createElement('div');
        newDevoir.className = 'devoir-group';
        newDevoir.innerHTML = `
            <label>D${nbDevoirs + 1}</label>
            <input type="number" placeholder="D${nbDevoirs + 1}" class="m-d${nbDevoirs + 1}" min="0" max="20" step="0.5">
        `;
        inputsRow.insertBefore(newDevoir, btn.closest('.devoir-actions'));
    } else {
        alert('Maximum 5 devoirs par matière !');
    }
}

function supprimerDevoir(btn) {
    const inputsRow = btn.closest('.inputs-row');
    const devoirGroups = inputsRow.querySelectorAll('.devoir-group');
    const nbDevoirs = devoirGroups.length - 1;

    if (nbDevoirs > 2) {
        devoirGroups[nbDevoirs - 1].remove();
    } else {
        alert('Minimum 2 devoirs requis !');
    }
}

/* -----------------------------------------------------------
   CALCUL DE LA MOYENNE
----------------------------------------------------------- */
function calculerMoyenne() {
    const matieres = document.querySelectorAll('.matiere-item');
    let pointsTotal = 0;
    let coeffsTotal = 0;

    matieres.forEach(matiere => {
        const devoirs = [];
        for (let i = 1; i <= 5; i++) {
            const input = matiere.querySelector(`.m-d${i}`);
            if (input) devoirs.push(parseFloat(input.value) || 0);
        }

        const comp = parseFloat(matiere.querySelector('.m-comp').value) || 0;
        const coeff = parseFloat(matiere.querySelector('.m-coeff').value) || 1;

        const notesValides = [...devoirs, comp].every(n => n >= 0 && n <= 20);
        if (!notesValides) {
            alert('Les notes doivent être comprises entre 0 et 20 !');
            return;
        }

        const moyDevoirs = devoirs.reduce((a, b) => a + b, 0) / devoirs.length;
        const moyMatiere = (moyDevoirs + comp) / 2;

        pointsTotal += (moyMatiere * coeff);
        coeffsTotal += coeff;
    });

    const resultat = (pointsTotal / coeffsTotal).toFixed(2);
    const scoreDisplay = document.getElementById('final-res');

    if (isNaN(resultat) || coeffsTotal === 0) {
        scoreDisplay.innerText = "0.00 / 20";
        scoreDisplay.style.color = "#e74c3c";
    } else {
        scoreDisplay.innerText = resultat + " / 20";
        scoreDisplay.style.color = resultat >= 10 ? '#2ecc71' : '#e74c3c';

        if(resultat >= 10) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#1e88e5', '#ffcc00', '#2ecc71']
            });
        }
    }
}

/* -----------------------------------------------------------
   SAUVEGARDE LOCALE
----------------------------------------------------------- */
function sauvegarderNotes() {
    const matieres = [];
    document.querySelectorAll('.matiere-item').forEach(item => {
        const devoirs = [];
        for (let i = 1; i <= 5; i++) {
            const input = item.querySelector(`.m-d${i}`);
            if (input) devoirs.push(input.value);
        }
        matieres.push({
            nom: item.querySelector('input[type="text"]').value,
            coeff: item.querySelector('.m-coeff').value,
            devoirs: devoirs,
            comp: item.querySelector('.m-comp').value
        });
    });

    localStorage.setItem('jangtechNotes', JSON.stringify({
        type: currentType,
        matieres: matieres
    }));

    const notification = document.createElement('div');
    notification.className = 'save-success';
    notification.innerText = '✅ Notes sauvegardées !';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

function chargerNotes() {
    const saved = localStorage.getItem('jangtechNotes');
    if (!saved) {
        alert('Aucune note sauvegardée trouvée !');
        return;
    }

    const data = JSON.parse(saved);
    if (data.type !== currentType) {
        alert('Attention : Les notes sauvegardées sont pour un autre type de classe !');
    }

    document.getElementById('matieres-container').innerHTML = '';

    data.matieres.forEach(m => {
        ajouterMatiere(m.nom, m.coeff);
        setTimeout(() => {
            const dernierItem = document.querySelector('.matiere-item:last-child');
            m.devoirs.forEach((val, idx) => {
                const input = dernierItem.querySelector(`.m-d${idx + 1}`);
                if (input) input.value = val;
            });
            dernierItem.querySelector('.m-comp').value = m.comp;
        }, 100);
    });
}

function reinitialiserNotes() {
    if (confirm('Voulez-vous vraiment effacer toutes les notes ?')) {
        document.querySelectorAll('.matiere-item input[type="number"]').forEach(input => {
            input.value = '';
        });
        document.getElementById('final-res').innerText = '-- / 20';
    }
}

/* ============================================
   BULLES D'EAU AU CLIC SUR LES BOUTONS
   ============================================ */

// Fonction pour créer une bulle d'eau depuis le bord d'un bouton
function createWaterBubble(button, x, y) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble-water';
    
    // Taille aléatoire de la bulle (entre 4px et 12px)
    const randomSize = 4 + Math.random() * 8;
    bubble.style.width = randomSize + 'px';
    bubble.style.height = randomSize + 'px';
    
    // Position de la bulle (sur le bord du bouton)
    bubble.style.left = (x - randomSize/2) + 'px';
    bubble.style.top = (y - randomSize/2) + 'px';
    
    document.body.appendChild(bubble);
    
    // Supprimer la bulle après l'animation
    setTimeout(() => {
        bubble.remove();
    }, 800);
}

// Fonction pour créer plusieurs bulles autour du bouton
function burstWaterBubbles(button, clickX, clickY) {
    const rect = button.getBoundingClientRect();
    const buttonLeft = rect.left;
    const buttonRight = rect.right;
    const buttonTop = rect.top;
    const buttonBottom = rect.bottom;
    
    // Créer des bulles sur les 4 bords du bouton
    const bubblesCount = 8; // Nombre de bulles
    
    for (let i = 0; i < bubblesCount; i++) {
        setTimeout(() => {
            // Choisir un bord aléatoire
            const edge = Math.floor(Math.random() * 4);
            let x, y;
            
            switch(edge) {
                case 0: // Bord haut
                    x = buttonLeft + Math.random() * rect.width;
                    y = buttonTop - Math.random() * 10;
                    break;
                case 1: // Bord bas
                    x = buttonLeft + Math.random() * rect.width;
                    y = buttonBottom + Math.random() * 10;
                    break;
                case 2: // Bord gauche
                    x = buttonLeft - Math.random() * 10;
                    y = buttonTop + Math.random() * rect.height;
                    break;
                default: // Bord droit
                    x = buttonRight + Math.random() * 10;
                    y = buttonTop + Math.random() * rect.height;
                    break;
            }
            
            createWaterBubble(button, x, y);
        }, i * 30); // Espacement entre les bulles
    }
}

// Fonction pour ajouter l'effet à un bouton
function addWaterBubbleEffect(button) {
    if (button.hasAttribute('data-bubble-effect')) return;
    button.setAttribute('data-bubble-effect', 'true');
    
    button.addEventListener('click', function(event) {
        // Animation de compression du bouton
        this.classList.add('btn-click-effect');
        setTimeout(() => {
            this.classList.remove('btn-click-effect');
        }, 100);
        
        // Faire apparaître les bulles d'eau
        burstWaterBubbles(this, event.clientX, event.clientY);
    });
}

// Appliquer l'effet à tous les boutons existants
function applyBubbleEffectToAllButtons() {
    const buttons = document.querySelectorAll('button, .btn-menu, .btn-opt, .btn-back-fancy, .btn-calc-main, .btn-add-matiere, .btn-save, .btn-load, .btn-reset, .btn-plus, .btn-add-devoir, .btn-remove-devoir');
    
    buttons.forEach(button => {
        addWaterBubbleEffect(button);
    });
}

// Exécuter au chargement
window.addEventListener('load', () => {
    applyBubbleEffectToAllButtons();
});

// Observer les nouveaux boutons ajoutés dynamiquement
const bubbleObserver = new MutationObserver(() => {
    applyBubbleEffectToAllButtons();
});
bubbleObserver.observe(document.body, { childList: true, subtree: true });