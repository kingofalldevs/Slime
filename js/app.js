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

(function () {
  var sections = document.querySelectorAll('.hero-alt');
  if (!sections.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(function (el) {
    observer.observe(el);
  });
})();
