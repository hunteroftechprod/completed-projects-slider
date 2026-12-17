'use strict';

// All information about each project is stored in one array.
const slides = [
  {
    city: 'Rostov-on-Don',
    complex: 'LCD admiral',
    area: '81 m2',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'images/admiral.jpg',
    alt: 'Admiral apartment with two armchairs by the window'
  },
  {
    city: 'Sochi',
    complex: 'Thieves',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request',
    image: 'images/sochi.jpg',
    alt: 'Sochi apartment with a geometric wall and dining table'
  },
  {
    city: 'Rostov-on-Don',
    complex: 'Patriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request',
    image: 'images/patriotic.jpg',
    alt: 'Patriotic apartment with a modern white living room'
  }
];

const slider = document.querySelector('.projects');
const image = slider.querySelector('.projects__image');
const fields = slider.querySelectorAll('[data-field]');
const links = slider.querySelectorAll('.projects__link');
const dots = slider.querySelectorAll('.projects__dot');
const arrows = slider.querySelectorAll('.projects__arrow');
let currentIndex = 0;

// One universal function updates the entire slider, including active states.
function showSlide(index) {
  // Double modulo also handles negative indices (previous from slide 1).
  currentIndex = ((index % slides.length) + slides.length) % slides.length;
  const slide = slides[currentIndex];

  image.src = slide.image;
  image.alt = slide.alt;

  fields.forEach((field) => {
    field.textContent = slide[field.dataset.field];
  });

  [...links, ...dots].forEach((control) => {
    const isActive = Number(control.dataset.index) === currentIndex;
    control.classList.toggle('is-active', isActive);
    if (isActive) {
      control.setAttribute('aria-current', 'true');
    } else {
      control.removeAttribute('aria-current');
    }
  });
}

arrows.forEach((arrow) => {
  arrow.addEventListener('click', () => {
    showSlide(currentIndex + Number(arrow.dataset.direction));
  });
});

[...links, ...dots].forEach((control) => {
  control.addEventListener('click', (event) => {
    event.preventDefault();
    showSlide(Number(control.dataset.index));
  });
});

// Optional keyboard navigation while focus is inside the slider.
slider.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

showSlide(0);
