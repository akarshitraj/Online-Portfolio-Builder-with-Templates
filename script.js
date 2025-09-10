document.getElementById('portfolioForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const about = document.getElementById('about').value;
  const skills = document.getElementById('skills').value.split(',');
  const projects = document.getElementById('projects').value.split(',');
  const social = document.getElementById('social').value.split(',');
  const template = document.getElementById('templateSelect').value;
  const preview = document.getElementById('portfolioPreview');
  const params = new URLSearchParams();
  params.set('name', name);
  params.set('about', about);
  params.set('skills', skills.join('|'));
  params.set('projects', projects.join('|'));
  params.set('social', social.join('|'));
  preview.src = `templates/${template}?${params.toString()}`;
});