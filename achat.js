/* Le débat en poche : ordre des boutons Amazon.
   Aucun cookie, aucun service extérieur : seulement la langue et le fuseau horaire du navigateur.
   Lecteur en Belgique probable : Amazon.be passe en premier. Sinon Amazon.fr reste en premier. */
(function () {
  var be = false;
  try {
    var l = (navigator.language || '').toLowerCase();
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    be = l.indexOf('nl') === 0 || l === 'fr-be' || l === 'de-be' || tz === 'Europe/Brussels';
  } catch (e) {}
  if (!be) return;
  var blocs = document.querySelectorAll('[data-buy]');
  for (var i = 0; i < blocs.length; i++) {
    var fr = blocs[i].querySelector('[data-store="fr"]');
    var b = blocs[i].querySelector('[data-store="be"]');
    if (!fr || !b) continue;
    fr.parentNode.insertBefore(b, fr);
    b.classList.remove('amazon-alt'); b.classList.add('amazon');
    fr.classList.remove('amazon'); fr.classList.add('amazon-alt');
  }
})();
