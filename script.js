function berechnen() {

  const preisPV =
    parseFloat(document.getElementById('preisPV').value) || 0;

  const preisNetz =
    parseFloat(document.getElementById('preisNetz').value) || 0;

  const preisOeff =
    parseFloat(document.getElementById('preisOeff').value) || 0;

  const anteilPV =
    parseFloat(document.getElementById('anteilPV').value) || 0;

  const anteilNetz =
    parseFloat(document.getElementById('anteilNetz').value) || 0;

  // Formel aus B8
  const anteilOeff = 1 - anteilPV - anteilNetz;

  document.getElementById('anteilOeff').value =
    anteilOeff.toFixed(2);

  // Werte speichern
  localStorage.setItem('preisPV', preisPV);
  localStorage.setItem('preisNetz', preisNetz);
  localStorage.setItem('preisOeff', preisOeff);
  localStorage.setItem('anteilPV', anteilPV);
  localStorage.setItem('anteilNetz', anteilNetz);

  // Formel aus D10
  const durchschnittPreis =
    preisPV * anteilPV +
    preisNetz * anteilNetz +
    preisOeff * anteilOeff;

  document.getElementById('durchschnittPreis').innerText =
    durchschnittPreis.toFixed(3) + ' €';
}

window.onload = function () {

  document.getElementById('preisPV').value =
    localStorage.getItem('preisPV') || 0.09;

  document.getElementById('preisNetz').value =
    localStorage.getItem('preisNetz') || 0.359;

  document.getElementById('preisOeff').value =
    localStorage.getItem('preisOeff') || 0.69;

  document.getElementById('anteilPV').value =
    localStorage.getItem('anteilPV') || 0.5;

  document.getElementById('anteilNetz').value =
    localStorage.getItem('anteilNetz') || 0.25;

  berechnen();

  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', berechnen);
  });
};
