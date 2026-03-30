// ══════════════════════════════════════
//  DESIGN CUSTOMIZATION
// ══════════════════════════════════════

function setCVAccent(color, el) {
    // Update CSS Variable
    document.documentElement.style.setProperty('--cv-accent', color);
    
    // Update Active State in UI
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
    el.classList.add('active');
    
    // Refresh CV if already generated
    if (cvGenerated) liveUpdate();
}

let photoDataUrl = null;
let expCount = 0;
let eduCount = 0;
let skillCount = 0;
let cvGenerated = false;

// ══════════════════════════════════════
//  INITIALIZATION
// ══════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
    // Add default sections to show the user how it works
    addExp('Développeur Frontend', 'Tech Solutions, Paris', '2021 - Présent', 'Développement de composants UI complexes avec React.\nOptimisation des performances web de 40%.\nCollaboration étroite avec l\'équipe design.');
    addEdu('Master Informatique', 'Université de Technologie', '2019 - 2021');
    addSkill('JavaScript / TypeScript', 90);
    addSkill('React & Next.js', 85);
    addSkill('Design System (CSS)', 95);

    // Photo input listener
    document.getElementById('photoInput').addEventListener('change', handlePhoto);

    // Sidebar Resizer Logic
    const resizer = document.getElementById('resizer');
    const sidebar = document.getElementById('sidebar');
    let isResizing = false;

    resizer.addEventListener('mousedown', (e) => {
        isResizing = true;
        document.body.style.cursor = 'col-resize';
        resizer.classList.add('dragging');
    });

    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        
        let newWidth = e.clientX;
        // Constraints
        if (newWidth < 300) newWidth = 300;
        if (newWidth > 800) newWidth = 800;
        
        sidebar.style.width = `${newWidth}px`;
    });

    document.addEventListener('mouseup', () => {
        isResizing = false;
        document.body.style.cursor = 'default';
        resizer.classList.remove('dragging');
    });

    // Initial render trigger (optional, show empty state if preferred)
    // generateCV(); 
});

// ══════════════════════════════════════
//  PHOTO MANAGEMENT
// ══════════════════════════════════════
function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        alert("La photo est trop lourde (max 2Mo)");
        return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
        photoDataUrl = ev.target.result;
        const preview = document.getElementById('photoPreview');
        preview.innerHTML = `<img src="${photoDataUrl}" alt="Photo de profil">`;
        
        // Show remove button
        document.getElementById('btnRemovePhoto').style.display = 'block';
        
        liveUpdate();
    };
    reader.readAsDataURL(file);
}

function removePhoto() {
    photoDataUrl = null;
    document.getElementById('photoInput').value = '';
    document.getElementById('photoPreview').innerHTML = `<span style="font-size: 2rem; opacity: 0.2;">👤</span>`;
    document.getElementById('btnRemovePhoto').style.display = 'none';
    liveUpdate();
}

// ══════════════════════════════════════
//  DYNAMIC SECTIONS (Add/Remove)
// ══════════════════════════════════════

function addExp(role = '', company = '', date = '', desc = '') {
    const id = expCount++;
    const container = document.getElementById('expContainer');
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = `exp-${id}`;

    div.innerHTML = `
        <button type="button" class="btn-remove" onclick="removeBlock('exp-${id}')">✕</button>
        <div class="input-group">
            <div class="field">
                <label>Poste</label>
                <input type="text" class="exp-role" value="${role}" placeholder="ex: Chef de Projet" oninput="liveUpdate()">
            </div>
            <div class="field">
                <label>Dates</label>
                <input type="text" class="exp-date" value="${date}" placeholder="ex: 2020 - 2023" oninput="liveUpdate()">
            </div>
        </div>
        <div class="input-group full">
            <div class="field">
                <label>Entreprise / Lieu</label>
                <input type="text" class="exp-company" value="${company}" placeholder="ex: Google, Dublin" oninput="liveUpdate()">
            </div>
        </div>
        <div class="field">
            <label>Description (un point par ligne)</label>
            <textarea class="exp-desc" placeholder="Décrivez vos missions..." oninput="liveUpdate()">${desc}</textarea>
        </div>
    `;
    container.appendChild(div);
    liveUpdate();
}

function addEdu(degree = '', school = '', date = '') {
    const id = eduCount++;
    const container = document.getElementById('eduContainer');
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = `edu-${id}`;

    div.innerHTML = `
        <button type="button" class="btn-remove" onclick="removeBlock('edu-${id}')">✕</button>
        <div class="input-group">
            <div class="field">
                <label>Diplôme</label>
                <input type="text" class="edu-degree" value="${degree}" placeholder="ex: Master..." oninput="liveUpdate()">
            </div>
            <div class="field">
                <label>Année</label>
                <input type="text" class="edu-date" value="${date}" placeholder="ex: 2018" oninput="liveUpdate()">
            </div>
        </div>
        <div class="field">
            <label>Établissement</label>
            <input type="text" class="edu-school" value="${school}" placeholder="ex: Sorbonne" oninput="liveUpdate()">
        </div>
    `;
    container.appendChild(div);
    liveUpdate();
}

function addSkill(name = '', level = 70) {
    const id = skillCount++;
    const container = document.getElementById('skillContainer');
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = `skill-${id}`;
    div.style.padding = "0.75rem";

    div.innerHTML = `
        <button type="button" class="btn-remove" onclick="removeBlock('skill-${id}')">✕</button>
        <div style="display: flex; gap: 1rem; align-items: flex-end;">
            <div class="field" style="flex: 2;">
                <label>Compétence</label>
                <input type="text" class="skill-name" value="${name}" placeholder="ex: Photoshop" oninput="liveUpdate()">
            </div>
            <div class="field" style="flex: 1;">
                <label>Niveau (${level}%)</label>
                <input type="range" class="skill-level" min="0" max="100" value="${level}" oninput="this.previousElementSibling.innerText='Niveau ('+this.value+'%)'; liveUpdate()">
            </div>
        </div>
    `;
    container.appendChild(div);
    liveUpdate();
}

function removeBlock(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        setTimeout(() => {
            el.remove();
            liveUpdate();
        }, 300);
    }
}

// ══════════════════════════════════════
//  CORE RENDERING ENGINE
// ══════════════════════════════════════

function collectData() {
    return {
        firstName: document.getElementById('fPrenom').value || 'Prénom',
        lastName: document.getElementById('fNom').value || 'Nom',
        title: document.getElementById('fTitre').value || 'Votre Titre Professionnel',
        phone: document.getElementById('fTel').value || '',
        email: document.getElementById('fEmail').value || '',
        location: document.getElementById('fVille').value || '',
        linkedin: document.getElementById('fLinkedin').value || '',
        summary: document.getElementById('fProfil').value || '',
        photo: photoDataUrl,
        experiences: [...document.querySelectorAll('#expContainer .dynamic-item')].map(item => ({
            role: item.querySelector('.exp-role').value,
            date: item.querySelector('.exp-date').value,
            company: item.querySelector('.exp-company').value,
            desc: item.querySelector('.exp-desc').value.split('\n').filter(line => line.trim() !== '')
        })),
        education: [...document.querySelectorAll('#eduContainer .dynamic-item')].map(item => ({
            degree: item.querySelector('.edu-degree').value,
            date: item.querySelector('.edu-date').value,
            school: item.querySelector('.edu-school').value
        })),
        skills: [...document.querySelectorAll('#skillContainer .dynamic-item')].map(item => ({
            name: item.querySelector('.skill-name').value,
            level: item.querySelector('.skill-level').value
        })),
        interests: document.getElementById('fInterests').value.split(',').map(s => s.trim()).filter(s => s !== '')
    };
}

function buildCV(data) {
    const photoCircle = data.photo
        ? `<div class="cv-photo-container"><img src="${data.photo}"></div>`
        : '';

    const contactHtml = [
        data.phone ? `<li class="cv-contact-item"><span>📞</span> ${data.phone}</li>` : '',
        data.email ? `<li class="cv-contact-item"><span>✉️</span> ${data.email}</li>` : '',
        data.location ? `<li class="cv-contact-item"><span>📍</span> ${data.location}</li>` : '',
        data.linkedin ? `<li class="cv-contact-item"><span>🔗</span> ${data.linkedin}</li>` : ''
    ].join('');

    const expHtml = data.experiences.map(exp => `
        <div class="cv-exp-item">
            <div class="cv-exp-header">
                <span class="cv-exp-role">${exp.role}</span>
                <span class="cv-exp-date">${exp.date}</span>
            </div>
            <div class="cv-exp-company">${exp.company}</div>
            <div class="cv-exp-desc">
                ${exp.desc.length > 0 ? `<ul>${exp.desc.map(line => `<li>${line}</li>`).join('')}</ul>` : ''}
            </div>
        </div>
    `).join('');

    const eduHtml = data.education.map(edu => `
        <div class="cv-exp-item">
            <div class="cv-exp-header">
                <span class="cv-exp-role">${edu.degree}</span>
                <span class="cv-exp-date">${edu.date}</span>
            </div>
            <div class="cv-exp-company">${edu.school}</div>
        </div>
    `).join('');

    const skillHtml = data.skills.map(s => `
        <div class="cv-skill-item">
            <div class="cv-skill-header">
                <span>${s.name}</span>
                <span>${s.level}%</span>
            </div>
            <div class="cv-skill-bar-bg">
                <div class="cv-skill-bar-fill" style="width: ${s.level}%"></div>
            </div>
        </div>
    `).join('');

    const interestHtml = data.interests.length > 0
        ? `<div class="cv-sidebar-section">
            <h3 class="cv-sidebar-title">Intérêts</h3>
            <p style="font-size: 0.8125rem; color: #d1d5db;">${data.interests.join(' • ')}</p>
          </div>`
        : '';

    return `
        <div class="cv-container">
            <aside class="cv-sidebar">
                ${photoCircle}
                
                <div class="cv-sidebar-section">
                    <h3 class="cv-sidebar-title">Contact</h3>
                    <ul class="cv-contact-list">
                        ${contactHtml}
                    </ul>
                </div>

                <div class="cv-sidebar-section">
                    <h3 class="cv-sidebar-title">Compétences</h3>
                    ${skillHtml}
                </div>

                ${interestHtml}
            </aside>

            <main class="cv-main">
                <div class="cv-header-info">
                    <h1 class="cv-name">${data.firstName} ${data.lastName}</h1>
                    <div class="cv-role">${data.title}</div>
                    ${data.summary ? `<div class="cv-summary">${data.summary}</div>` : ''}
                </div>

                <section class="cv-section">
                    <h2 class="cv-section-title">Expériences Professionnelles</h2>
                    ${expHtml || '<p style="font-size: 0.875rem; color: #999;">Aucune expérience ajoutée.</p>'}
                </section>

                <section class="cv-section">
                    <h2 class="cv-section-title">Formation</h2>
                    ${eduHtml || '<p style="font-size: 0.875rem; color: #999;">Aucune formation ajoutée.</p>'}
                </section>
            </main>
        </div>
    `;
}

function liveUpdate() {
    if (!cvGenerated) return;
    const data = collectData();
    const doc = document.getElementById('cvDoc');
    doc.innerHTML = buildCV(data);
}

function generateCV() {
    cvGenerated = true;
    liveUpdate();
    // Smooth scroll to preview on mobile
    if (window.innerWidth < 1024) {
        document.querySelector('.preview-panel').scrollIntoView({ behavior: 'smooth' });
    }
}

function downloadCV() {
    if (!cvGenerated) generateCV();
    window.print();
}