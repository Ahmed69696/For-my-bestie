// script.js - adds floating heart animations
// Generates heart elements that float upwards and fade out.

function createHeart() {
  const heart = document.createElement('span');
  heart.classList.add('floating-heart');
  // Random size between 20-40px
  const size = Math.random() * 20 + 20;
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  // Random position across viewport width
  heart.style.left = `${Math.random() * 100}vw`;
  // Start slightly below view
  heart.style.top = `110vh`;
  // Random rotation
  heart.style.transform = `rotate(${Math.random() * 360}deg)`;
  document.body.appendChild(heart);
  // Remove after animation ends (3-5s)
  const lifetime = Math.random() * 2000 + 3000; // 3-5s
  setTimeout(() => heart.remove(), lifetime);
}

function startHearts() {
  // Create a heart every 300-600ms
  const interval = setInterval(() => {
    createHeart();
  }, Math.random() * 300 + 300);
  // Stop after 30 seconds to avoid endless generation
  setTimeout(() => clearInterval(interval), 30000);
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startHearts);
} else {
  startHearts();
}

// Theme toggle
function applySavedTheme() {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') {
    document.documentElement.classList.add('dark-theme');
  } else {
    document.documentElement.classList.remove('dark-theme');
  }
}
applySavedTheme();

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('theme-toggle')) {
    document.documentElement.classList.toggle('dark-theme');
    const isDark = document.documentElement.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
});
