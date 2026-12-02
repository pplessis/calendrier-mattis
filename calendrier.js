// Calendrier de Mattis : neige, cases verrouillées, cases ouvertes et confettis
(function () {
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CLE = 'calendrier-mattis-ouverts';

  function lireOuverts() {
    try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { return []; }
  }

  function marquerOuvert(jour) {
    try {
      var ouverts = lireOuverts();
      if (ouverts.indexOf(jour) < 0) {
        ouverts.push(jour);
        localStorage.setItem(CLE, JSON.stringify(ouverts));
      }
    } catch (e) {}
  }

  // Dernier jour accessible : rien en novembre, jusqu'à aujourd'hui en décembre, tout le reste de l'année.
  // Ajouter ?tout à l'adresse pour tout débloquer (test par les parents).
  function dernierJourOuvert() {
    if (/[?&]tout\b/.test(location.search)) return 24;
    var d = new Date(), mois = d.getMonth();
    if (mois === 10) return 0;
    if (mois === 11) return d.getDate();
    return 24;
  }

  function neige() {
    if (reduit) return;
    var ciel = document.createElement('div');
    ciel.className = 'neige';
    ciel.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 30; i++) {
      var flocon = document.createElement('span');
      flocon.textContent = '❄';
      flocon.style.left = Math.random() * 100 + '%';
      flocon.style.fontSize = 0.6 + Math.random() * 1.2 + 'em';
      flocon.style.opacity = 0.4 + Math.random() * 0.6;
      flocon.style.animationDuration = 6 + Math.random() * 8 + 's';
      flocon.style.animationDelay = -Math.random() * 14 + 's';
      ciel.appendChild(flocon);
    }
    document.body.appendChild(ciel);
  }

  function confettis() {
    if (reduit || !document.body.animate) return;
    var couleurs = ['#e74c3c', '#f1c40f', '#2ecc71', '#3498db', '#ffffff', '#e67e22'];
    for (var i = 0; i < 80; i++) {
      var piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.background = couleurs[i % couleurs.length];
      document.body.appendChild(piece);
      var angle = Math.random() * Math.PI * 2, force = 120 + Math.random() * 220;
      var x = Math.cos(angle) * force, y = Math.sin(angle) * force - 120;
      piece.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + x * 0.7 + 'px,' + y + 'px) rotate(300deg)', opacity: 1, offset: 0.35 },
        { transform: 'translate(' + x + 'px,' + (y + 500) + 'px) rotate(' + Math.random() * 900 + 'deg)', opacity: 0 }
      ], { duration: 1600 + Math.random() * 1000, easing: 'ease-out' }).onfinish = piece.remove.bind(piece);
    }
  }

  function accueil(grille) {
    var max = dernierJourOuvert(), ouverts = lireOuverts(), d = new Date();
    var aujourdhui = d.getMonth() === 11 ? d.getDate() : 0;
    grille.querySelectorAll('a').forEach(function (a) {
      var jour = parseInt(a.textContent, 10);
      if (jour > max) {
        a.classList.add('verrouille');
        a.setAttribute('aria-disabled', 'true');
        a.title = 'Patience ! Cette case s\'ouvre le ' + jour + ' décembre.';
        a.addEventListener('click', function (e) {
          e.preventDefault();
          a.classList.remove('secoue');
          void a.offsetWidth; // relance l'animation
          a.classList.add('secoue');
        });
      } else if (ouverts.indexOf(jour) >= 0) {
        a.classList.add('ouvert');
      }
      if (jour === aujourdhui) a.classList.add('aujourdhui');
    });
  }

  function pageJour(jour) {
    if (jour > dernierJourOuvert()) {
      var carte = document.querySelector('.card');
      carte.className = 'card verrouillee';
      carte.innerHTML = '<h2>Pas si vite, petit lutin !</h2><p class="big">Cette case s\'ouvre le ' + jour +
        ' décembre. Reviens ce jour-là ! 🎅</p>';
      return;
    }
    marquerOuvert(jour);
    document.querySelectorAll('details.reponse').forEach(function (details) {
      details.addEventListener('toggle', function () { if (details.open) confettis(); });
    });
    if (jour === 24) setTimeout(confettis, 500);
  }

  neige();
  var jour = parseInt(document.body.dataset.jour, 10);
  if (jour) pageJour(jour);
  var grille = document.querySelector('.grid');
  if (grille) accueil(grille);
})();
