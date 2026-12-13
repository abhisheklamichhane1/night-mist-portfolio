(async () => {
  const root = document.getElementById('project-list');
  if (!root) return;
  try {
    const response = await fetch('./projects.json');
    const projects = await response.json();
    root.innerHTML = projects.map((project, index) => {
      const image = `../assets/images/projects/${project.image}.png`;
      const fallback = `../assets/images/projects/${project.image}.PNG`; 
      return `<article class="project-card archive-card"><div class="project-image"><img src="${image}" onerror="this.onerror=null;this.src='${fallback}'" alt="${project.name}"><span class="project-number">${String(index + 1).padStart(2,'0')} / PROJECT</span><span class="project-arrow">↗</span></div><div class="project-meta"><div><h3>${project.name}</h3><p>${project.desc}</p></div></div></article>`;
    }).join('');
  } catch (error) {
    root.innerHTML = '<p class="heading-note">Projects could not be loaded right now. Please return to the homepage.</p>';
  }
})();
