# Checkpoint - Graph Basics & Traversal

## 📚 Description du Projet

Ce projet implémente une structure de données **Graphe** en JavaScript avec les opérations de base et les algorithmes de parcours classiques (DFS et BFS). Le code est entièrement commenté en français pour faciliter la compréhension.

## 🎯 Objectifs Pédagogiques

- Comprendre la représentation d'un graphe par liste d'adjacence
- Implémenter les opérations de base sur un graphe
- Maîtriser les algorithmes de parcours DFS et BFS
- Différencier les graphes orientés et non orientés

## 📁 Structure du Projet

```
checkpoint-GraphBasicsTraversal/
├── graph.js          # Classe Graph avec toutes les méthodes
├── test.js           # Fichier de tests et démonstrations
└── README.md         # Documentation du projet
```

## 🚀 Utilisation

### Installation
Aucune dépendance n'est nécessaire. Il suffit d'avoir Node.js installé.

### Exécution des tests
```bash
node test.js
```

## 📖 Explication des Algorithmes

### 🔍 DFS (Depth-First Search / Parcours en Profondeur)

**Principe :**
Le DFS explore le graphe en allant le plus profond possible avant de revenir en arrière. C'est comme explorer un labyrinthe en suivant toujours le même chemin jusqu'au bout avant de faire demi-tour.

**Fonctionnement :**
1. On part d'un sommet de départ
2. On le marque comme visité
3. Pour chaque voisin non visité, on applique récursivement le DFS
4. On utilise une **pile** (implicite via la récursion)

**Complexité :**
- Temps : O(V + E) où V = nombre de sommets, E = nombre d'arêtes
- Espace : O(V) pour stocker les sommets visités

**Exemple d'utilisation :**
```javascript
const graphe = new Graph(false);
graphe.addEdge('A', 'B');
graphe.addEdge('A', 'C');
graphe.addEdge('B', 'D');

// Parcours DFS depuis 'A'
const resultat = graphe.dfs('A');
// Résultat possible : ['A', 'B', 'D', 'C']
```

**Cas d'usage :**
- Détection de cycles dans un graphe
- Tri topologique
- Résolution de labyrinthes
- Trouver des composantes connexes

---

### 🌊 BFS (Breadth-First Search / Parcours en Largeur)

**Principe :**
Le BFS explore le graphe niveau par niveau. On visite d'abord tous les voisins immédiats, puis les voisins des voisins, etc. C'est comme une onde qui se propage dans l'eau.

**Fonctionnement :**
1. On part d'un sommet de départ
2. On le marque comme visité et on l'ajoute à une file
3. Tant que la file n'est pas vide :
   - On retire le premier élément de la file
   - On ajoute tous ses voisins non visités à la file
4. On utilise une **file FIFO** (First In, First Out)

**Complexité :**
- Temps : O(V + E) où V = nombre de sommets, E = nombre d'arêtes
- Espace : O(V) pour la file et les sommets visités

**Exemple d'utilisation :**
```javascript
const graphe = new Graph(false);
graphe.addEdge('A', 'B');
graphe.addEdge('A', 'C');
graphe.addEdge('B', 'D');

// Parcours BFS depuis 'A'
const resultat = graphe.bfs('A');
// Résultat : ['A', 'B', 'C', 'D']
```

**Cas d'usage :**
- Trouver le plus court chemin (graphe non pondéré)
- Parcours niveau par niveau (arbres)
- Réseau de relations sociales (amis d'amis)
- Algorithmes de recherche d'itinéraire

---

## 🔧 API de la Classe Graph

### Constructeur
```javascript
new Graph(estOriente)
```
- `estOriente` : `true` pour un graphe orienté, `false` pour non orienté

### Méthodes Principales

#### `addEdge(sommet1, sommet2)`
Ajoute une arête entre deux sommets. Si le graphe est non orienté, l'arête est bidirectionnelle.

#### `removeEdge(sommet1, sommet2)`
Supprime l'arête entre deux sommets.

#### `hasEdge(sommet1, sommet2)`
Vérifie si une arête existe entre deux sommets.
- Retourne : `boolean`

#### `printGraph()`
Affiche le graphe sous forme de liste d'adjacence dans la console.

#### `dfs(sommetDepart)`
Effectue un parcours en profondeur depuis un sommet donné.
- Retourne : `Array` - L'ordre de visite des sommets

#### `bfs(sommetDepart)`
Effectue un parcours en largeur depuis un sommet donné.
- Retourne : `Array` - L'ordre de visite des sommets

---

## 🎨 Différences entre DFS et BFS

| Critère | DFS | BFS |
|---------|-----|-----|
| **Structure de données** | Pile (récursion) | File (FIFO) |
| **Ordre de visite** | Profondeur d'abord | Largeur d'abord |
| **Plus court chemin** | Non garanti | Garanti (graphe non pondéré) |
| **Utilisation mémoire** | Moins (en général) | Plus (stocke tous les voisins) |
| **Applications** | Cycles, composantes, labyrinthes | Plus court chemin, niveaux |

---

## ✅ Tests Inclus

Le fichier `test.js` contient 5 scénarios de test :

1. **Graphe non orienté simple** - 5 sommets
2. **Graphe orienté** - Représentation de dépendances de cours
3. **Suppression d'arêtes** - Vérification des opérations
4. **Réseau social** - Application pratique
5. **Graphe déconnecté** - Composantes séparées

---

## 💡 Exemple Complet

```javascript
const Graph = require('./graph');

// Créer un graphe non orienté
const monGraphe = new Graph(false);

// Ajouter des arêtes
monGraphe.addEdge('Dakar', 'Thiès');
monGraphe.addEdge('Dakar', 'Fatick');
monGraphe.addEdge('Thiès', 'Mbour');
monGraphe.addEdge('Fatick', 'Mbour');

// Afficher le graphe
monGraphe.printGraph();

// Parcourir avec DFS
console.log("Parcours DFS depuis Dakar :");
monGraphe.dfs('Dakar');

// Parcourir avec BFS
console.log("Parcours BFS depuis Dakar :");
monGraphe.bfs('Dakar');

// Vérifier une arête
console.log(monGraphe.hasEdge('Dakar', 'Thiès')); // true
console.log(monGraphe.hasEdge('Dakar', 'Mbour')); // false

// Supprimer une arête
monGraphe.removeEdge('Dakar', 'Thiès');
console.log(monGraphe.hasEdge('Dakar', 'Thiès')); // false
```

---

## 📊 Critères d'Évaluation

- ✅ **Compétences Techniques** : Structures de données JavaScript (Map, Set, Array)
- ✅ **Qualité du Code** : Commentaires, indentation, nommage en français
- ✅ **Résolution de Problèmes** : Logique DFS/BFS correcte et complète
- ✅ **Gestion des cas limites** : Graphes orientés/non orientés, composantes déconnectées

---

## 🧠 Concepts Clés à Retenir

1. **Liste d'adjacence** : Structure efficace pour représenter un graphe
2. **DFS utilise une pile** : Explore en profondeur (récursion)
3. **BFS utilise une file** : Explore en largeur (niveau par niveau)
4. **Set pour les visités** : Évite les cycles infinis
5. **Graphe orienté vs non orienté** : Direction des arêtes
