document.getElementById('year').textContent = new Date().getFullYear();

// Fade sections in as they scroll into view
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('hidden'); observer.unobserve(e.target); }
  });
});
document.querySelectorAll('.reveal').forEach(s => { s.classList.add('hidden'); observer.observe(s); });

// Show your public GitHub repositories as projects
async function loadRepos() {
  const status = document.getElementById('status');
  const grid = document.getElementById('repos');
  try {
    const res = await fetch('https://api.github.com/users/maiabhayhoon17-dot/repos?sort=updated');
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter(r => !r.fork).slice(0, 6);
    status.textContent = repos.length ? '' : 'Projects are coming soon.';
    repos.forEach(r => {
      const card = document.createElement('a');
      card.className = 'card';
      card.href = r.html_url;
      card.target = '_blank';
      card.rel = 'noopener';
      const title = document.createElement('h3');
      title.textContent = r.name;
      const text = document.createElement('p');
      text.textContent = r.description || r.language || 'View on GitHub';
      card.append(title, text);
      grid.append(card);
    });
  } catch {
    status.textContent = 'Couldn’t load projects right now. Use the GitHub button at the top.';
  }
}
loadRepos();
