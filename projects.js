// Portfolio project preview
const projects = [
  {
    title: 'Cinematic Storytelling',
    description: 'A documentary-style visual story.',
    url: 'https://files.catbox.moe/mt0fkx.mp4'
  }
];

const grid = document.querySelector('#projects');

projects.forEach((project) => {
  const card = document.createElement('article');
  card.className = 'project';

  const preview = document.createElement('div');
  preview.className = 'thumb video-preview';

  const video = document.createElement('video');
  video.className = 'project-video';
  video.setAttribute('autoplay', '');
  video.setAttribute('muted', '');
  video.setAttribute('loop', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('controls', '');
  video.setAttribute('preload', 'metadata');
  video.setAttribute('aria-label', project.title);

  const source = document.createElement('source');
  source.src = project.url;
  source.type = 'video/mp4';
  video.append(source);

  const fallback = document.createElement('p');
  fallback.className = 'video-fallback';
  fallback.textContent = 'This video could not be loaded. Please try again later.';
  video.append(fallback);

  preview.append(video);
  card.append(preview);

  const title = document.createElement('h3');
  title.textContent = project.title;
  card.append(title);

  const description = document.createElement('p');
  description.textContent = project.description;
  card.append(description);

  grid.append(card);

  // Explicit play attempt supports browsers that allow muted autoplay.
  video.play().catch(() => {
    // Browser autoplay policy may require the visitor to press Play.
  });
});
