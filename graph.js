/**
 * Classe Graph - Représentation d'un graphe avec liste d'adjacence
 * 
 * Cette classe permet de manipuler un graphe (orienté ou non orienté) 
 * et d'effectuer des opérations de base ainsi que des parcours DFS et BFS.
 */
class Graph {
  /**
   * Constructeur de la classe Graph
   * @param {boolean} estOriente - Indique si le graphe est orienté (true) ou non orienté (false)
   */
  constructor(estOriente = false) {
    // Liste d'adjacence : Map où chaque clé est un sommet et la valeur est un tableau de voisins
    this.listeAdjacence = new Map();
    // Indique si le graphe est orienté ou non
    this.estOriente = estOriente;
  }

  /**
   * Ajoute un sommet au graphe
   * @param {*} sommet - Le sommet à ajouter
   */
  ajouterSommet(sommet) {
    // Si le sommet n'existe pas déjà, on l'ajoute avec une liste vide
    if (!this.listeAdjacence.has(sommet)) {
      this.listeAdjacence.set(sommet, []);
    }
  }

  /**
   * Ajoute une arête entre deux sommets
   * @param {*} sommet1 - Premier sommet
   * @param {*} sommet2 - Deuxième sommet
   */
  addEdge(sommet1, sommet2) {
    // S'assurer que les deux sommets existent
    this.ajouterSommet(sommet1);
    this.ajouterSommet(sommet2);

    // Ajouter sommet2 dans la liste d'adjacence de sommet1
    if (!this.listeAdjacence.get(sommet1).includes(sommet2)) {
      this.listeAdjacence.get(sommet1).push(sommet2);
    }

    // Si le graphe n'est pas orienté, ajouter aussi sommet1 dans la liste de sommet2
    if (!this.estOriente) {
      if (!this.listeAdjacence.get(sommet2).includes(sommet1)) {
        this.listeAdjacence.get(sommet2).push(sommet1);
      }
    }
  }

  /**
   * Supprime une arête entre deux sommets
   * @param {*} sommet1 - Premier sommet
   * @param {*} sommet2 - Deuxième sommet
   * @returns {boolean} - true si l'arête a été supprimée, false sinon
   */
  removeEdge(sommet1, sommet2) {
    // Vérifier que les deux sommets existent
    if (!this.listeAdjacence.has(sommet1) || !this.listeAdjacence.has(sommet2)) {
      return false;
    }

    // Supprimer sommet2 de la liste d'adjacence de sommet1
    let liste1 = this.listeAdjacence.get(sommet1);
    let index1 = liste1.indexOf(sommet2);
    if (index1 !== -1) {
      liste1.splice(index1, 1);
    }

    // Si le graphe n'est pas orienté, supprimer aussi sommet1 de la liste de sommet2
    if (!this.estOriente) {
      let liste2 = this.listeAdjacence.get(sommet2);
      let index2 = liste2.indexOf(sommet1);
      if (index2 !== -1) {
        liste2.splice(index2, 1);
      }
    }

    return true;
  }

  /**
   * Vérifie si une arête existe entre deux sommets
   * @param {*} sommet1 - Premier sommet
   * @param {*} sommet2 - Deuxième sommet
   * @returns {boolean} - true si l'arête existe, false sinon
   */
  hasEdge(sommet1, sommet2) {
    // Vérifier que les deux sommets existent
    if (!this.listeAdjacence.has(sommet1) || !this.listeAdjacence.has(sommet2)) {
      return false;
    }

    // Vérifier si sommet2 est dans la liste d'adjacence de sommet1
    return this.listeAdjacence.get(sommet1).includes(sommet2);
  }

  /**
   * Affiche le graphe sous forme de liste d'adjacence
   */
  printGraph() {
    console.log("\n=== Représentation du graphe (Liste d'adjacence) ===");
    console.log(`Type: ${this.estOriente ? 'Orienté' : 'Non orienté'}\n`);

    // Parcourir chaque sommet et afficher ses voisins
    for (let [sommet, voisins] of this.listeAdjacence) {
      console.log(`${sommet} -> ${voisins.join(', ')}`);
    }
    console.log("===================================================\n");
  }

  /**
   * Parcours en Profondeur (DFS - Depth-First Search)
   * 
   * Principe : On explore le graphe en allant le plus profond possible avant de revenir en arrière.
   * Utilisation d'une pile (récursion implicite) pour gérer l'ordre de visite.
   * 
   * @param {*} sommetDepart - Le sommet de départ du parcours
   * @returns {Array} - Tableau contenant l'ordre de visite des sommets
   */
  dfs(sommetDepart) {
    // Vérifier que le sommet de départ existe
    if (!this.listeAdjacence.has(sommetDepart)) {
      console.log(`Erreur : Le sommet ${sommetDepart} n'existe pas dans le graphe.`);
      return [];
    }

    // Ensemble pour marquer les sommets visités
    const visites = new Set();
    // Tableau pour stocker l'ordre de visite
    const ordreVisite = [];

    // Fonction récursive auxiliaire pour le parcours DFS
    const dfsRecursif = (sommetActuel) => {
      // Marquer le sommet actuel comme visité
      visites.add(sommetActuel);
      // Ajouter le sommet à l'ordre de visite
      ordreVisite.push(sommetActuel);

      // Parcourir tous les voisins du sommet actuel
      const voisins = this.listeAdjacence.get(sommetActuel);
      for (let voisin of voisins) {
        // Si le voisin n'a pas encore été visité, on l'explore récursivement
        if (!visites.has(voisin)) {
          dfsRecursif(voisin);
        }
      }
    };

    // Lancer le parcours DFS à partir du sommet de départ
    dfsRecursif(sommetDepart);

    // Afficher le résultat
    console.log("\n--- Parcours DFS (Depth-First Search) ---");
    console.log(`Sommet de départ : ${sommetDepart}`);
    console.log(`Ordre de visite : ${ordreVisite.join(' -> ')}`);
    console.log("------------------------------------------\n");

    return ordreVisite;
  }

  /**
   * Parcours en Largeur (BFS - Breadth-First Search)
   * 
   * Principe : On explore le graphe niveau par niveau, en visitant d'abord tous les voisins
   * immédiats avant de passer aux voisins des voisins.
   * Utilisation d'une file (FIFO) pour gérer l'ordre de visite.
   * 
   * @param {*} sommetDepart - Le sommet de départ du parcours
   * @returns {Array} - Tableau contenant l'ordre de visite des sommets
   */
  bfs(sommetDepart) {
    // Vérifier que le sommet de départ existe
    if (!this.listeAdjacence.has(sommetDepart)) {
      console.log(`Erreur : Le sommet ${sommetDepart} n'existe pas dans le graphe.`);
      return [];
    }

    // Ensemble pour marquer les sommets visités
    const visites = new Set();
    // File pour gérer l'ordre de visite (FIFO - First In First Out)
    const file = [];
    // Tableau pour stocker l'ordre de visite
    const ordreVisite = [];

    // Marquer le sommet de départ comme visité et l'ajouter à la file
    visites.add(sommetDepart);
    file.push(sommetDepart);

    // Tant qu'il y a des sommets dans la file
    while (file.length > 0) {
      // Retirer le premier sommet de la file
      const sommetActuel = file.shift();
      // Ajouter le sommet à l'ordre de visite
      ordreVisite.push(sommetActuel);

      // Parcourir tous les voisins du sommet actuel
      const voisins = this.listeAdjacence.get(sommetActuel);
      for (let voisin of voisins) {
        // Si le voisin n'a pas encore été visité
        if (!visites.has(voisin)) {
          // Le marquer comme visité
          visites.add(voisin);
          // L'ajouter à la file pour le traiter plus tard
          file.push(voisin);
        }
      }
    }

    // Afficher le résultat
    console.log("\n--- Parcours BFS (Breadth-First Search) ---");
    console.log(`Sommet de départ : ${sommetDepart}`);
    console.log(`Ordre de visite : ${ordreVisite.join(' -> ')}`);
    console.log("-------------------------------------------\n");

    return ordreVisite;
  }
}

// Export de la classe pour pouvoir l'utiliser dans d'autres fichiers
module.exports = Graph;
