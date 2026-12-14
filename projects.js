
const projects = [
  {
    title: 'Cinematic Storytelling',
    description: 'A documentary-style visual story.',
    url: 'https://files.catbox.moe/mt0fkx.mp4',
    image: ''
  }
];

const grid = document.querySelector('#projects');

projects.forEach((project, index) => {
  const card = document.createElement('article');
  card.className = 'project';

  const thumb = document.createElement('div');
  thumb.className = 'thumb';
  thumb.textContent = String(index + 1).padStart(2, '0');
  card.append(thumb);

  const title = document.createElement('h3');
  title.textContent = project.title;
  card.append(title);

  const description = document.createElement('p');
  description.textContent = project.description;
  card.append(description);

  const link = document.createElement('a');
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Watch project ↗';
  card.append(link);

  grid.append(card);
});
