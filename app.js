(function(){
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var count = document.getElementById('count');
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      var f = chip.getAttribute('data-f');
      chips.forEach(function(c){ c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      var shown = 0;
      cards.forEach(function(card){
        var ok = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hide', !ok);
        if (ok) shown++;
      });
      count.textContent = shown + (shown === 1 ? ' проект' : ' проектов') + ' · с GitHub';
    });
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
