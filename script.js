
let editMode = false;
let isAdmin = false; 
const ADMIN_PASSWORD = "1920"; // Set your password here

let projects = [
    {id: 1, name: 'CAMPUS CONNECT', role: 'Lead Designer & Developer', link: 'campusconnect.free.nf', desc: 'A resource-sharing platform for students.', tools: ['php-plain', 'mysql-plain', 'bootstrap-plain']},
    {id: 2, name: 'TEXT ME', role: 'Solo Project', link: 'textme.free.nf', desc: 'An anonymous text messaging application.', tools: ['nodejs-plain', 'javascript-plain']},
    {id: 3, name: 'MEDSEEK', role: 'capstone project -idea peaching & development', link: 'firefish46-medseekai.hf.space', desc: 'AI-powered system to recommend doctors.', tools: ['python-plain', 'tensorflow-original', 'flask-original','docker-plain','faiss-plain' ,'bert-plain ']},
    {id: 4, name: 'SMART HOME', role: 'fullstack -vibe coder', link: '', desc: 'Built with Flutter to control smart home utilities.', tools: ['flutter-plain', 'dart-plain', 'firebase-plain']},
    {id: 5, name: 'GAME DEVELOPMENT', role: 'fullstack - from scratch', link: '', desc: 'Snake and Ladder, Math Battle with mini-games.', tools: ['java-plain']}
];
function renderProjects() {
    const grid = document.getElementById('projectsGrid');   
    grid.innerHTML = projects.map(p => `
        <div class="project-item">
            <button class="delete-btn" onclick="delProject(${p.id})">Delete</button>
            <h3 class="editable">${p.name}</h3>
            <p class="project-role editable">${p.role}</p>
          
            <p class="editable" style="color:rgba(255,255,255,0.8);">${p.desc}</p>
            
            <div class="tech-stack">
                ${p.tools.map(tool => `
                    <span class="tag">
                        <i class="devicon-${tool} colored"></i> 
                        ${tool.split('-')[0].toUpperCase()}
                    </span>
                `).join('')}
            </div>
            ${p.link ? `<a href="https://${p.link}" target="_blank" class="project-link">Visit Site -><i class="fa-solid fa-laptop-code"></i></a>` : ''}
        </div>
    `).join('');
}
function toggleEdit() {
    // Password protection
    if (!isAdmin) {
        const pass = prompt("Enter Admin Password to Edit:");
        if (pass === ADMIN_PASSWORD) {
            isAdmin = true;
        } else {
            alert("Unauthorized Access.");
            return;
        }
    }

    editMode = !editMode;
    const btn = document.getElementById('editBtn');
    const els = document.querySelectorAll('.editable');
    
    if (editMode) {
        btn.textContent = '💾 Save';
        btn.classList.add('active');
        document.body.classList.add('editing');
        els.forEach(el => el.contentEditable = 'true');
    } else {
        btn.textContent = '✏️ Edit';
        btn.classList.remove('active');
        document.body.classList.remove('editing');
        els.forEach(el => el.contentEditable = 'false');
        save();
    }
}
        function save() {
            const notif = document.getElementById('notif');
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 2000);
        }

        function openModal() {
            document.getElementById('modal').classList.add('show');
        }

        function closeModal() {
            document.getElementById('modal').classList.remove('show');
            document.getElementById('pName').value = '';
            document.getElementById('pRole').value = '';
            document.getElementById('pLink').value = '';
            document.getElementById('pDesc').value = '';
        }

function addProject() {
    const name = document.getElementById('pName').value;
    const toolsInput = document.getElementById('pTools').value; // Example: "Java, SQL, PHP"
    
    if (name && toolsInput) {
        projects.push({
            id: Date.now(),
            name,
            role: document.getElementById('pRole').value,
            link: document.getElementById('pLink').value,
            desc: document.getElementById('pDesc').value,
            // Converts "Java, SQL" into ["Java", "SQL"]
            tools: toolsInput.split(',').map(t => t.trim())
        });
        renderProjects();
        closeModal();
        save();
    }
}    function delProject(id) {
            projects = projects.filter(p => p.id !== id);
            renderProjects();
            save();
        }

        renderProjects();
