/**
 * Exemple Simple - Introduction aux Graphes
 * 
 * Ce fichier contient un exemple minimal pour comprendre 
 * rapidement comment utiliser la classe Graph.
 */

const Graph = require('./graph');

console.log("=== EXEMPLE SIMPLE D'UTILISATION ===\n");

// ============================================================================
// ÉTAPE 1 : Créer un graphe non orienté
// ============================================================================
console.log("📌 ÉTAPE 1 : Création d'un graphe non orienté");
console.log("Un graphe non orienté : si A est lié à B, alors B est aussi lié à A\n");

const monGraphe = new Graph(false); // false = non orienté

// ============================================================================
// ÉTAPE 2 : Ajouter des arêtes (connexions entre sommets)
// ============================================================================
console.log("📌 ÉTAPE 2 : Ajout des arêtes");
console.log("Nous allons créer un petit réseau de villes :\n");

monGraphe.addEdge('Paris', 'Lyon');
monGraphe.addEdge('Paris', 'Marseille');
monGraphe.addEdge('Lyon', 'Marseille');
monGraphe.addEdge('Lyon', 'Nice');

console.log("Arêtes ajoutées :");
console.log("  - Paris ↔ Lyon");
console.log("  - Paris ↔ Marseille");
console.log("  - Lyon ↔ Marseille");
console.log("  - Lyon ↔ Nice\n");

// ============================================================================
// ÉTAPE 3 : Afficher le graphe
// ============================================================================
console.log("📌 ÉTAPE 3 : Visualisation du graphe");
monGraphe.printGraph();

// ============================================================================
// ÉTAPE 4 : Vérifier l'existence d'arêtes
// ============================================================================
console.log("📌 ÉTAPE 4 : Vérification d'arêtes");
console.log(`Paris est-il connecté à Lyon ? ${monGraphe.hasEdge('Paris', 'Lyon') ? 'OUI' : 'NON'}`);
console.log(`Paris est-il connecté à Nice ? ${monGraphe.hasEdge('Paris', 'Nice') ? 'OUI' : 'NON'}`);
console.log();

// ============================================================================
// ÉTAPE 5 : Parcours DFS (Profondeur)
// ============================================================================
console.log("📌 ÉTAPE 5 : Parcours DFS (Depth-First Search)");
console.log("Le DFS explore le plus profondément possible avant de revenir.\n");

const resultatDFS = monGraphe.dfs('Paris');
console.log(`✓ Sommets visités par DFS : ${resultatDFS.join(', ')}\n`);

// ============================================================================
// ÉTAPE 6 : Parcours BFS (Largeur)
// ============================================================================
console.log("📌 ÉTAPE 6 : Parcours BFS (Breadth-First Search)");
console.log("Le BFS explore niveau par niveau (voisins proches d'abord).\n");

const resultatBFS = monGraphe.bfs('Paris');
console.log(`✓ Sommets visités par BFS : ${resultatBFS.join(', ')}\n`);

// ============================================================================
// ÉTAPE 7 : Supprimer une arête
// ============================================================================
console.log("📌 ÉTAPE 7 : Suppression d'une arête");
console.log("Suppression de la connexion Paris ↔ Lyon\n");

monGraphe.removeEdge('Paris', 'Lyon');

console.log("Graphe après suppression :");
monGraphe.printGraph();

console.log(`Paris est-il encore connecté à Lyon ? ${monGraphe.hasEdge('Paris', 'Lyon') ? 'OUI' : 'NON'}`);
console.log();

// ============================================================================
// COMPARAISON : Graphe Orienté vs Non Orienté
// ============================================================================
console.log("\n=== BONUS : DIFFÉRENCE ENTRE ORIENTÉ ET NON ORIENTÉ ===\n");

console.log("➡️ Graphe ORIENTÉ (une direction) :");
const grapheOriente = new Graph(true); // true = orienté
grapheOriente.addEdge('A', 'B');
grapheOriente.printGraph();
console.log(`A → B existe ? ${grapheOriente.hasEdge('A', 'B') ? 'OUI ✓' : 'NON'}`);
console.log(`B → A existe ? ${grapheOriente.hasEdge('B', 'A') ? 'OUI' : 'NON ✓'} (car orienté)\n`);

console.log("↔️ Graphe NON ORIENTÉ (deux directions) :");
const grapheNonOriente = new Graph(false); // false = non orienté
grapheNonOriente.addEdge('A', 'B');
grapheNonOriente.printGraph();
console.log(`A ↔ B existe ? ${grapheNonOriente.hasEdge('A', 'B') ? 'OUI ✓' : 'NON'}`);
console.log(`B ↔ A existe ? ${grapheNonOriente.hasEdge('B', 'A') ? 'OUI ✓' : 'NON'} (car non orienté)\n`);

console.log("=== FIN DE L'EXEMPLE ===");
console.log("💡 Pour des tests plus complets, exécutez : node test.js\n");
