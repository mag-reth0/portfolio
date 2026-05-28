// Change this to your Render URL after deployment
const API_URL = 'http://localhost:3000';

fetch(`${API_URL}/api/profile`)
  .then(res => res.json())
  .then(data => {

    // Update bio
    document.getElementById('bio-text').textContent = data.bio;

    // Fill skills
    const skillsGrid = document.getElementById('skills-grid');
    data.skills.forEach(skill => {
      const tag = document.createElement('div');
      tag.className = 'skill-tag';
      tag.textContent = skill;
      skillsGrid.appendChild(tag);
    });

    // Fill qualifications
    const qualList = document.getElementById('qualifications-list');
    data.qualifications.forEach(q => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML = `
        <div class="timeline-icon">🎓</div>
        <div>
          <h3>${q.title}</h3>
          <p>${q.institution} — ${q.year}</p>
        </div>
      `;
      qualList.appendChild(item);
    });

    // Fill projects
    const projectsGrid = document.getElementById('projects-grid');
    data.projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      `;
      projectsGrid.appendChild(card);
    });

  })
  .catch(err => {
    console.log('Could not connect to backend:', err);
  });