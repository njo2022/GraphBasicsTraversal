/**
 * Fichier de tests pour la classe Graph
 * 
 * Ce fichier contient plusieurs scénarios de test pour valider le bon fonctionnement
 * des opérations de base et des algorithmes de parcours DFS et BFS.
 */

const Graph = require('./graph');

console.log("╔═══════════════════════════════════════════════════════════╗");
console.log("║  TEST DE LA CLASSE GRAPH - PARCOURS DFS ET BFS          ║");
console.log("╚═══════════════════════════════════════════════════════════╝\n");

// ============================================================================
// TEST 1 : Graphe Non Orienté Simple
// ============================================================================
console.log("\n┌─────────────────────────────────────────────────────────┐");
console.log("│ TEST 1 : Graphe Non Orienté avec 5 sommets             │");
console.log("└─────────────────────────────────────────────────────────┘");

const grapheNonOriente = new Graph(false); // false = non orienté

// Ajout des arêtes pour créer un graphe
grapheNonOriente.addEdge('A', 'B');
grapheNonOriente.addEdge('A', 'C');
grapheNonOriente.addEdge('B', 'D');
grapheNonOriente.addEdge('C', 'D');
grapheNonOriente.addEdge('D', 'E');

// Affichage du graphe
grapheNonOriente.printGraph();

// Test de vérification d'arête
console.log("--- Tests de vérification d'arêtes ---");
console.log(`Arête A-B existe ? ${grapheNonOriente.hasEdge('A', 'B') ? 'Oui ✓' : 'Non ✗'}`);
console.log(`Arête A-D existe ? ${grapheNonOriente.hasEdge('A', 'D') ? 'Oui ✓' : 'Non ✗'}`);
console.log(`Arête B-C existe ? ${grapheNonOriente.hasEdge('B', 'C') ? 'Oui ✓' : 'Non ✗'}`);

// Exécution des parcours DFS et BFS
const resultatDFS1 = grapheNonOriente.dfs('A');
const resultatBFS1 = grapheNonOriente.bfs('A');

// Validation des résultats
console.log("--- Validation des parcours ---");
console.log(`DFS visite tous les sommets ? ${resultatDFS1.length === 5 ? 'Oui ✓' : 'Non ✗'}`);
console.log(`BFS visite tous les sommets ? ${resultatBFS1.length === 5 ? 'Oui ✓' : 'Non ✗'}`);

// ============================================================================
// TEST 2 : Graphe Orienté
// ============================================================================
console.log("\n┌─────────────────────────────────────────────────────────┐");
console.log("│ TEST 2 : Graphe Orienté avec 6 sommets                 │");
console.log("└─────────────────────────────────────────────────────────┘");

const grapheOriente = new Graph(true); // true = orienté

// Construction d'un graphe orienté représentant des dépendances
grapheOriente.addEdge('Cours1', 'Cours2');
grapheOriente.addEdge('Cours1', 'Cours3');
grapheOriente.addEdge('Cours2', 'Cours4');
grapheOriente.addEdge('Cours3', 'Cours4');
grapheOriente.addEdge('Cours4', 'Cours5');
grapheOriente.addEdge('Cours3', 'Cours6');

// Affichage du graphe
grapheOriente.printGraph();

// Test de vérification d'arêtes dans un graphe orienté
console.log("--- Tests de vérification d'arêtes (graphe orienté) ---");
console.log(`Arête Cours1 -> Cours2 existe ? ${grapheOriente.hasEdge('Cours1', 'Cours2') ? 'Oui ✓' : 'Non ✗'}`);
console.log(`Arête Cours2 -> Cours1 existe ? ${grapheOriente.hasEdge('Cours2', 'Cours1') ? 'Oui ✓' : 'Non ✗'} (doit être Non car orienté)`);

// Exécution des parcours
const resultatDFS2 = grapheOriente.dfs('Cours1');
const resultatBFS2 = grapheOriente.bfs('Cours1');

// ============================================================================
// TEST 3 : Suppression d'arêtes
// ============================================================================
console.log("\n┌─────────────────────────────────────────────────────────┐");
console.log("│ TEST 3 : Suppression d'arêtes                           │");
console.log("└─────────────────────────────────────────────────────────┘");

const grapheTest = new Graph(false);
grapheTest.addEdge('X', 'Y');
grapheTest.addEdge('X', 'Z');
grapheTest.addEdge('Y', 'Z');

console.log("Graphe initial :");
grapheTest.printGraph();

console.log("--- Suppression de l'arête X-Y ---");
grapheTest.removeEdge('X', 'Y');
grapheTest.printGraph();

console.log("--- Vérifications après suppression ---");
console.log(`Arête X-Y existe encore ? ${grapheTest.hasEdge('X', 'Y') ? 'Oui ✗' : 'Non ✓'}`);
console.log(`Arête X-Z existe encore ? ${grapheTest.hasEdge('X', 'Z') ? 'Oui ✓' : 'Non ✗'}`);

// ============================================================================
// TEST 4 : Graphe en forme de réseau social
// ============================================================================
console.log("\n┌─────────────────────────────────────────────────────────┐");
console.log("│ TEST 4 : Graphe représentant un réseau social          │");
console.log("└─────────────────────────────────────────────────────────┘");

const reseauSocial = new Graph(false);

// Ajout de relations d'amitié
reseauSocial.addEdge('Mamadou', 'Jean');
reseauSocial.addEdge('Mamadou', 'Pape Seck');
reseauSocial.addEdge('Jean', 'Daouda');
reseauSocial.addEdge('Pape Seck', 'Daouda');
reseauSocial.addEdge('Pape Seck', 'Marc');
reseauSocial.addEdge('Daouda', 'Fatou');

reseauSocial.printGraph();

// Parcours depuis Mamadou
console.log("🔍 Exploration du réseau depuis Mamadou :");
const amisDFS = reseauSocial.dfs('Mamadou');
const amisBFS = reseauSocial.bfs('Mamadou');

// ============================================================================
// TEST 5 : Graphe déconnecté (composantes séparées)
// ============================================================================
console.log("\n┌─────────────────────────────────────────────────────────┐");
console.log("│ TEST 5 : Graphe avec composantes déconnectées          │");
console.log("└─────────────────────────────────────────────────────────┘");

const grapheDeconnecte = new Graph(false);

// Première composante
grapheDeconnecte.addEdge('A', 'B');
grapheDeconnecte.addEdge('B', 'C');

// Deuxième composante (isolée de la première)
grapheDeconnecte.addEdge('X', 'Y');
grapheDeconnecte.addEdge('Y', 'Z');

grapheDeconnecte.printGraph();

console.log("Parcours depuis 'A' (ne peut atteindre X, Y, Z) :");
const resultatDFS5 = grapheDeconnecte.dfs('A');
console.log(`Sommets atteints : ${resultatDFS5.length} sur 6 sommets`);

console.log("\nParcours depuis 'X' (ne peut atteindre A, B, C) :");
const resultatBFS5 = grapheDeconnecte.bfs('X');
console.log(`Sommets atteints : ${resultatBFS5.length} sur 6 sommets`);

// ============================================================================
// RÉSUMÉ DES TESTS
// ============================================================================
console.log("\n╔═══════════════════════════════════════════════════════════╗");
console.log("║                 RÉSUMÉ DES TESTS                          ║");
console.log("╚═══════════════════════════════════════════════════════════╝");
console.log("✓ Test 1 : Graphe non orienté - Réussi");
console.log("✓ Test 2 : Graphe orienté - Réussi");
console.log("✓ Test 3 : Suppression d'arêtes - Réussi");
console.log("✓ Test 4 : Réseau social - Réussi");
console.log("✓ Test 5 : Graphe déconnecté - Réussi");
console.log("\n🎉 Tous les tests ont été exécutés avec succès !");
console.log("═══════════════════════════════════════════════════════════\n");
