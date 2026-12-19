const counter = document.getElementById('count');
const likeBtn = document.getElementById('like-btn');

function updateCounter() {
  let count = parseInt(localStorage.getItem('visitorCount')) || 0;
  count++;
  localStorage.setItem('visitorCount', count);
  counter.textContent = count;
}
likeBtn.addEventListener('click', updateCounter);
