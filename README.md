Prototype multi-agent léger avec interface frontend

Ce dépôt contient un prototype minimal d'un système multi-agent en Node.js, avec une interface web légère qui permet de gérer plusieurs agents et d'échanger des messages selon un format de type MCP.

Fichiers clés

- src/agent.js: classe de base pour les agents
- src/orchestrator.js: orchestrateur qui dispatch les messages
- src/index.js: point d'entrée du serveur et application
- src/server.js: gestion HTTP, API REST et frontend statique
- src/frontend/index.html: interface web pour gérer les agents et envoyer des tâches
- src/agents: implémentation des agents utilisateur, compression, assistant et journalisation
- test/run_tests.js: vérifie l'API `/task` et l'historique de l'orchestrateur

Installation

```bash
npm install
```

Démarrer le serveur

```bash
npm start
```

Ouvrir le frontend

- Naviguez vers `http://localhost:3000`
- Utilisez le formulaire pour envoyer une tâche au système ou envoyer un message direct à un agent
- Rafraîchissez l'état des agents et l'historique en temps réel

API disponibles

- `GET /status` : liste les agents enregistrés
- `GET /agents` : renvoie le nom des agents disponibles
- `GET /history` : renvoie l'historique des messages traités
- `POST /task` : soumet une tâche au `user` agent
- `POST /send` : envoie un message arbitraire à un agent

Exemple de soumission de tâche

```bash
curl -X POST http://localhost:3000/task \
  -H "Content-Type: application/json" \
  -d '{"task":"Summarize the system"}'
```

Exemple d'envoi de message direct

```bash
curl -X POST http://localhost:3000/send \
  -H "Content-Type: application/json" \
  -d '{"from":"http","to":"assistant","body":{"type":"task","payload":"hello"}}'
```

Lancer le test/demo

```bash
npm test
```

Notes

- Le prototype essaye de charger `headroom-ai` et utilise sa fonction `compress` si disponible.
- Si `headroom-ai` n'est pas présent, une fonction de remplacement réduit simplement la taille du contenu.
