# FootSim — instructions agent

React/TypeScript/Vite ; lire scripts package.json avant choix commandes.
Connexion `/connexion` via WebAuth puis échange `/api/footsim/session`, tester via vhost du stack.
Données métier via routes `/footsim` PR_API, pas DB navigateur.
Variables Vite via accès littéral `import.meta.env.VITE_FOO`, jamais indexation dynamique.
Utiliser encodeurs UTF-8 existants de `lib/github/api.ts`, pas btoa/atob brut sur noms et emojis.
Préserver déterminisme moteur et états done lors changement tactique ; tester régression ciblée.
Ne pas restaurer anciens vsTeams retirés. Vérifier workflow actuel avant prétendre déploiement Pages.
UI : banc racine si intégré, captures ouvertes desktop/narrow ; jamais base rts en test.

Référence détaillée : `docs/agent-reference.md`, seulement sections nécessaires.
Dans monorepo, compléter avec AGENTS.md racine et skills `.agents/skills/resurgence-*`.
Préserver modifications présentes, secrets, autorisations et données persistantes.
