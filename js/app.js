(function () {
  var card = document.getElementById('hero-card');
  if (!card) return;

  var cards = ['img/student-card.png', 'img/glossy-card.png'];
  var index = 0;

  setInterval(function () {
    index = (index + 1) % cards.length;
    card.src = cards[index];
  }, 5 * 1000);
})();
