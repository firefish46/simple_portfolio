      let editMode = false;
        let projects = [
            {id:1, name:'CAMPUS CONNECT', role:'Lead Designer & Developer', link:'campusconnect.free.nf', desc:'A resource-sharing platform for students, enabling them to upload and access academic materials.'},
            {id:2, name:'TEXT ME', role:'Solo Project', link:'textme.free.nf', desc:'An anonymous text messaging application inspired by NGL.'},
            {id:3, name:'MEDSEEK', role:'Capstone Project', link:'https://firefish46-medseekai.hf.space/', desc:'An AI-powered system to recommend doctors and hospitals.'},
            {id:4, name:'SMART HOME', role:'IoT Application', link:'', desc:'Built with Flutter to control smart home utilities.'},
            {id:5, name:'GAME DEVELOPMENT', role:'Java Swing', link:'', desc:'Snake and Ladder, Math Battle with mini-games.'}
        ];

        function renderProjects() {
            const grid = document.getElementById('projectsGrid');
            grid.innerHTML = projects.map(p => `
                <div class="project-item">
                <svg style="display: none;">
  <filter id="liquid-glass">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
  </filter>
</svg>
                    <button class="delete-btn" onclick="delProject(${p.id})">Delete</button>
                    <h3 class="editable" contenteditable="false">${p.name}</h3>
                    <p class="project-role editable" contenteditable="false">${p.role}</p>
                    ${p.link ? `<a href="http://${p.link}" class="project-link editable" contenteditable="false">🔗 ${p.link}</a>` : ''}
                    <p class="editable" contenteditable="false" style="color:rgba(255,255,255,0.8);">${p.desc}</p>
                </div>
            `).join('');
        }

        function toggleEdit() {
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
            const role = document.getElementById('pRole').value;
            const link = document.getElementById('pLink').value;
            const desc = document.getElementById('pDesc').value;
            
            if (name && role && desc) {
                projects.push({
                    id: Date.now(),
                    name, role, link, desc
                });
                renderProjects();
                closeModal();
                save();
            }
        }

        function delProject(id) {
            projects = projects.filter(p => p.id !== id);
            renderProjects();
            save();
        }

        renderProjects();
