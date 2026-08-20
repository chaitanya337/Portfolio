const cursor = document.querySelector('.cursor');
const magneticButtons = document.querySelectorAll('.magnetic');
const reveals = document.querySelectorAll('.reveal');
const robotBackdrop = document.querySelector('.robot-backdrop');

if (cursor) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  const updateCursor = () => {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    cursor.style.left = `${currentX.toFixed(2)}px`;
    cursor.style.top = `${currentY.toFixed(2)}px`;
    window.requestAnimationFrame(updateCursor);
  };

  window.requestAnimationFrame(updateCursor);

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;

    if (robotBackdrop) {
      const x = (event.clientX / window.innerWidth - 0.5) * 6;
      const y = (event.clientY / window.innerHeight - 0.5) * -6;
      robotBackdrop.style.setProperty('--robot-tilt-x', `${y.toFixed(2)}deg`);
      robotBackdrop.style.setProperty('--robot-tilt-y', `${x.toFixed(2)}deg`);
    }
  });
}

magneticButtons.forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    const rect = button.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${offsetX * 0.12}px, ${offsetY * 0.12}px)`;
    if (cursor) {
      cursor.classList.add('active');
    }
  });

  button.addEventListener('pointerleave', () => {
    button.style.transform = 'translate(0, 0)';
    if (cursor) {
      cursor.classList.remove('active');
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => observer.observe(item));

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
