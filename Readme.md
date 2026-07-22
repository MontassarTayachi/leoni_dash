# API Express + MongoDB — Authentification JWT & Gestion de rôles

API REST avec authentification JWT et deux rôles : `user` et `admin`.
L'admin dispose des opérations CRUD complètes sur les utilisateurs.

## 📁 Structure du projet

```
express-auth-api/
├── config/
│   └── db.js               # Connexion MongoDB
├── models/
│   └── User.js              # Schéma Mongoose (name, email, password, role)
├── middleware/
│   └── auth.js              # protect (JWT) + authorize (rôles)
├── controllers/
│   ├── authController.js    # register, login, me
│   └── userController.js    # CRUD utilisateurs (admin)
├── routes/
│   ├── authRoutes.js
│   └── userRoutes.js
├── utils/
│   └── generateToken.js
├── server.js                 # Point d'entrée
├── package.json
└── .env.example
```

## ⚙️ Installation

```bash
cd express-auth-api
npm install
cp .env.example .env
```

Modifier `.env` avec vos propres valeurs :

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/auth_db
JWT_SECRET=change_this_secret_key_in_production
JWT_EXPIRES_IN=1d
```

## ▶️ Démarrage

```bash
npm run dev     # avec nodemon
# ou
npm start
```

Assurez-vous que MongoDB tourne localement, ou utilisez une URI MongoDB Atlas dans `MONGO_URI`.

## 🔐 Fonctionnement de l'authentification

1. `POST /api/auth/register` crée un utilisateur avec le rôle `user` par défaut.
2. `POST /api/auth/login` renvoie un token JWT signé (contenant `id` et `role`).
3. Ce token doit être envoyé dans le header `Authorization: Bearer <token>` pour toute route protégée.
4. Le middleware `protect` vérifie le token et charge `req.user`.
5. Le middleware `authorize('admin')` vérifie que `req.user.role === 'admin'`.

Pour créer votre premier compte admin, vous pouvez soit :
- Créer un utilisateur normal puis changer son `role` directement dans MongoDB (`db.users.updateOne({email: "..."}, {$set: {role: "admin"}})`), soit
- Utiliser un admin existant pour créer d'autres admins via `POST /api/users`.

## 📌 Routes disponibles

### Authentification (`/api/auth`) — publiques sauf `/me`

| Méthode | Route              | Description                  | Accès   |
|---------|---------------------|-------------------------------|---------|
| POST    | /api/auth/register  | Inscription (rôle = user)     | Public  |
| POST    | /api/auth/login     | Connexion, retourne un token  | Public  |
| GET     | /api/auth/me        | Profil de l'utilisateur connecté | Privé (token requis) |

**Exemple - Inscription**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ali","email":"ali@test.com","password":"123456"}'
```

**Exemple - Connexion**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ali@test.com","password":"123456"}'
```

### Utilisateurs (`/api/users`) — réservées à l'admin

| Méthode | Route            | Description                  |
|---------|-------------------|--------------------------------|
| GET     | /api/users        | Liste tous les utilisateurs   |
| GET     | /api/users/:id    | Détail d'un utilisateur       |
| POST    | /api/users        | Créer un utilisateur (peut définir le rôle) |
| PUT     | /api/users/:id    | Modifier un utilisateur (infos, rôle, statut actif) |
| DELETE  | /api/users/:id    | Supprimer un utilisateur      |

**Exemple - Liste des utilisateurs (admin)**
```bash
curl http://localhost:5000/api/users \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

**Exemple - Créer un utilisateur admin**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Authorization: Bearer <TOKEN_ADMIN>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Boss","email":"boss@test.com","password":"123456","role":"admin"}'
```

**Exemple - Modifier un utilisateur**
```bash
curl -X PUT http://localhost:5000/api/users/<ID> \
  -H "Authorization: Bearer <TOKEN_ADMIN>" \
  -H "Content-Type: application/json" \
  -d '{"role":"admin","isActive":false}'
```

**Exemple - Supprimer un utilisateur**
```bash
curl -X DELETE http://localhost:5000/api/users/<ID> \
  -H "Authorization: Bearer <TOKEN_ADMIN>"
```

## 🛡️ Sécurité mise en place

- Mots de passe hashés avec `bcryptjs` (jamais stockés en clair, jamais renvoyés dans les réponses).
- Le champ `role` est ignoré lors de l'inscription publique (impossible de s'auto-promouvoir admin).
- Token JWT signé avec expiration configurable.
- Middleware `authorize()` réutilisable pour n'importe quelle combinaison de rôles.
- Un admin ne peut pas se supprimer lui-même par erreur.
- Vérification du statut `isActive` (permet de désactiver un compte sans le supprimer).

## 🚀 Pistes d'amélioration possibles

- Rafraîchissement de token (refresh token)
- Vérification d'email / réinitialisation de mot de passe
- Rate limiting sur `/login` (contre le brute-force)
- Validation plus poussée avec `express-validator` ou `joi`