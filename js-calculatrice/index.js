// Fonction pour ajouter un chiffre ou un opérateur au champ d'entrée
function appendValue(value) {
  document.getElementById("result").value += value;
}

// Fonction pour effacer le contenu du champ d'entrée
function clearResult() {
  document.getElementById("result").value = "";
}

// Fonction pour calculer l'expression mathématique dans le champ d'entrée
function calculate() {
  try {
    let result = eval(document.getElementById("result").value); // Évalue l'expression
    document.getElementById("result").value = result; // Affiche le résultat
  } catch (e) {
    document.getElementById("result").value = "Erreur"; // Affiche une erreur si l'expression est invalide
  }
}
