# BankingAppReact

BankingAppReact is an academic Android banking application built with Expo SDK 57, React Native, Express, and MongoDB. It demonstrates mobile authentication, protected routing, atomic balance transfers, localization, RTL layouts, and text-to-speech. It is not suitable for real financial use.

## Features

- Registration and ID/password login with bcrypt password hashing and JWT sessions
- Secure token persistence with Expo SecureStore
- Starting balance of `1000` for new users
- Atomic MongoDB transfers and incoming/outgoing history
- Administrator user list for authenticated ID `123`
- English and Hebrew interfaces with persistent selection and RTL support
- Spoken greeting and account balance through Expo Speech
- Configurable LAN API connection for Expo Go

## Structure

```text
client/   Expo Router mobile application
server/   Express API, Mongoose models, and administrator seed script
docs/     API and architecture documentation
```

## Prerequisites

- Node.js compatible with Expo SDK 57
- npm
- Expo Go on an Android phone
- MongoDB Atlas or a MongoDB replica set; transfers require transaction support

## Server setup

```powershell
cd server
npm.cmd install
Copy-Item .env.example .env
```

Edit `server/.env` and provide a private `JWT_SECRET`. Never commit `.env` or real credentials.

```env
PORT=5000
HOST=0.0.0.0
MONGO_URI=mongodb://127.0.0.1:27017/bankingApp
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
ADMIN_ID=123
ADMIN_FIRST_NAME=Admin
ADMIN_LAST_NAME=User
ADMIN_EMAIL=admin@example.com
ADMIN_PHONE=0000000000
ADMIN_PASSWORD=replace_with_a_secure_password
CLIENT_ORIGIN=*
```

Start the API:

```powershell
npm.cmd start
```

Optionally create or update the administrator from the environment values:

```powershell
npm.cmd run seed:admin
```

## Client setup and Expo Go

```powershell
cd client
npm.cmd install
```

Create `client/.env` locally:

```env
EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_LAN_IP:5000/api
```

Use the computer's LAN IPv4 address, not `localhost`: on a physical phone, `localhost` means the phone. The phone and computer must be on a network that permits device-to-device traffic. Start Expo with:

```powershell
npx.cmd expo start --clear
```

Scan the QR code with Expo Go. An Expo bundler tunnel exposes the JavaScript bundler only; it does not expose Express. If LAN access is unavailable, run a separate HTTPS tunnel for the backend and set `EXPO_PUBLIC_API_URL` to that tunnel's `/api` URL.

## Validation

Automated test suites were intentionally removed from this repository. Current validation is limited to:

```powershell
cd client
npx.cmd expo-doctor
npx.cmd expo export --platform android
```

The server can be syntax-checked with `node --check`. All banking workflows must be verified manually in Expo Go before treating the application as release-ready.

## Manual checklist

- Register two users and confirm their starting balances
- Log in and restart Expo Go to verify session persistence
- Transfer funds and verify both balances and both history directions
- Verify insufficient funds, invalid precision, missing recipient, and self-transfer errors
- Verify administrator and regular-user access behavior
- Switch English/Hebrew and inspect RTL layout
- Test English/Hebrew speech and logout

## Troubleshooting

- `Internal server error` after registration/login: confirm `JWT_SECRET` exists and restart the server.
- Network error in Expo Go: verify the LAN IP, port, firewall, and `EXPO_PUBLIC_API_URL`.
- Transfer transaction error: use Atlas or a replica-set MongoDB deployment.
- Stale frontend bundle: restart with `npx.cmd expo start --clear`.

## Known limitations

- Academic demonstration only; no real payment network or identity verification
- No password reset, email verification, biometrics, or account recovery
- Android with Expo Go is the target platform
- MongoDB transaction support is mandatory for transfers
- Registration currently permits ID `123`; because server authorization is ID-based, that account receives administrator privileges. Seed and control this ID carefully.
- Automated tests are not included

See [API documentation](docs/API.md) and [architecture](docs/ARCHITECTURE.md).
