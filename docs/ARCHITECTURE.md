# Architecture

## Client

Expo Router separates unauthenticated and protected routes with `(auth)` and `(app)` route groups. `AuthContext` restores the SecureStore JWT and retrieves the current user. All HTTP calls flow through one timeout-enabled API wrapper using `EXPO_PUBLIC_API_URL`. `LanguageContext` detects or restores English/Hebrew preferences, provides translations, and drives LTR/RTL presentation. Expo Speech speaks the localized home summary.

## Server

`server.js` loads environment configuration, connects to MongoDB, and starts the listener. `src/app.js` constructs Express independently for modularity. Routes call validation and authentication middleware, controllers, Mongoose models, and the transfer service. Central middleware produces consistent 404 and error responses.

## Persistence and transfers

The `users` collection stores normalized account data, a hidden password hash, and numeric balance. The `transfers` collection references sender and recipient users. Transfer execution uses a MongoDB session and transaction, with a conditional debit that prevents concurrent requests from overspending the available balance.

## Security boundaries

Passwords are hashed with bcryptjs. JWT middleware reloads the authenticated user for every protected request. Administrator authorization is enforced by the server, not only by client navigation. Sensitive hashes are excluded from normal selection and serialization.
