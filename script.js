// minimal comments per user preference

// background color buttons
const pageBody = document.body;
const colorButtonsContainer = document.querySelector('.buttons');
const supportedColors = ['red', 'yellow', 'green', 'black'];

colorButtonsContainer.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const color = target.getAttribute('data-color');
  if (!color) return;

  const chosen = color === 'random' 
    ? supportedColors[Math.floor(Math.random() * supportedColors.length)]
    : color;

  pageBody.style.backgroundColor = chosen;
  // adjust text color for contrast
  pageBody.style.color = (chosen === 'yellow') ? '#111' : '#f3f4f6';
});

// image carousel
const images = [
  { src: 'https://images.unsplash.com/photo-1603979649806-5299879db16b?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Mountain Lake' },
  { src: 'https://images.unsplash.com/photo-1720760585814-5c5280ea72d5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Forest Trail' },
  { src: 'https://images.unsplash.com/photo-1534298261662-f8fdd25317db?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'City Skyline' },
  { src: 'https://images.unsplash.com/photo-1629659343117-237c364e69ed?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Desert Dunes' },
  { src: 'https://images.unsplash.com/photo-1533371452382-d45a9da51ad9?q=80&w=1746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Ocean Sunset' }
];

let currentIndex = 0;
const imgEl = document.getElementById('gallery-image');
const titleEl = document.getElementById('image-title');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');

function renderImage(index) {
  const item = images[index];
  imgEl.src = item.src;
  imgEl.alt = item.title;
  titleEl.textContent = item.title;
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  renderImage(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderImage(currentIndex);
});

renderImage(currentIndex);


