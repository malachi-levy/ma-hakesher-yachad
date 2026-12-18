# ma-hakesher-rooms (Cloudflare Worker + Durable Object)

Real-time multiplayer room sync server for **מה הקשר? יחד** using Cloudflare Workers and SQLite-backed Durable Objects (free-plan compatible) with WebSocket Hibernation API.

## Deploy Steps

1. Install Wrangler globally:
   ```bash
   npm i -g wrangler
   ```

2. Authenticate with your Cloudflare account:
   ```bash
   wrangler login
   ```

3. Deploy the Worker and Durable Object:
   ```bash
   cd worker && wrangler deploy
   ```
   Wrangler will print the deployed Worker URL, for example:
   `https://ma-hakesher-rooms.<your-subdomain>.workers.dev`

4. Configure the frontend:
   - Open `app.js` in the repository root.
   - Update `ROOMS_API` at the top of `app.js` to your deployed URL (replace `WORKERS_SUBDOMAIN` with your Workers subdomain):
     ```js
     const ROOMS_API = 'https://ma-hakesher-rooms.<your-subdomain>.workers.dev';
     ```
   - Commit and push to GitHub so GitHub Pages updates.

### Local Development

You can run the Worker locally with:
```bash
cd worker && wrangler dev
```
And point `ROOMS_API` temporarily to `http://127.0.0.1:8787` while serving the static site from `http://localhost:8080`.

---

## API Summary

Allowed CORS origins: `https://malachi-levy.github.io` and `localhost` / `127.0.0.1` / `[::1]` origins.

### `GET /health`
Health check endpoint.
- Response `200`: `{ "ok": true }`

### `POST /rooms`
Create a new 48-hour live multiplayer room (`application/json`, body limit 8 KB).
- Body:
  ```json
  {
    "words": ["...16 unique non-empty strings..."],
    "title": "הלוח היומי",
    "source": "הארץ — מה הקשר",
    "date": "2026-12-18"
  }
  ```
- Response `201`: `{ "roomId": "<>=16 char random id>", "expiresAt": 1700000000000 }`
- Errors: `400` (validation error), `413` (body too large), `415` (non-JSON).

### `GET /rooms/:id`
Fetch current room metadata, words, players (with live presence, without private reconnect tokens), and `playerGroups`/`playerGroupNames` — each player's own four group colors (`playerGroups[player][tile]` = sorted array of groupIds 0..3 — a tile can carry several of that player's colors). Legacy `groups`/`groupNames`/`marks` mirrors are included for old clients.
- Response `200`: Room snapshot JSON.
- Errors: `404` (room not found), `410` (room expired after 48h).

### `GET /rooms/:id/ws`
WebSocket upgrade endpoint routed to the `Room` Durable Object (`?token=<reconnectToken>` optional).
- Maximum 4 distinct players per room (slots 1–4, each with a fixed color and private `reconnectToken` returned only in `welcome` to that player).
- A 5th distinct player receives `{ "type": "error", "code": "ROOM_FULL", "message": "..." }` and socket close `4003`.
- Expired rooms return HTTP `410` and refuse joins.

#### WebSocket Client Messages
- `{ "type": "ping" }` -> `{ "type": "pong", "ts": ... }`
- `{ "type": "setName", "name": "..." }` (max 18 chars)
- `{ "type": "setMyGroup", "tileIndex": 0..15, "groupId": 0..3, "toggle": true }` — toggle one of **my own** colors on a tile, keeping my other colors on it (max 4 tiles per my group, enforced server-side). Without `toggle` (old clients) the tile's set is replaced by the single group, or cleared when `groupId` is null. Server enforces own-row: there is no way to mutate another player's row.
- `{ "type": "setMyGroupName", "groupId": 0..3, "name": "..." }` — name **my own** group (max 40 chars).
- `{ "type": "clearMyGroup", "groupId": 0..3 }` — clear my own group + its name.
- `{ "type": "clearMyAssignments" }` — clear all my own assignments.
- Legacy aliases `setGroup`/`setGroupLegacy`, `setGroupName`/`setGroupNameLegacy`, `toggleMark`, `clearMyMarks` are mapped onto the sender's own row. `clearAll` is rejected (`OWN_ONLY`) — nobody can clear other players' groupings.

*(Undo is client-local only.)*

#### WebSocket Server Messages
- `{ "type": "welcome", "roomId", "playerIndex", "slot", "reconnectToken", "state" }` (sent only to joining socket)
- `{ "type": "state", "event", "actorIndex", "state" }` (broadcast on mutations)
- `{ "type": "presence", "event": "join" | "leave", "playerIndex", "players" }` (broadcast on connect/disconnect)
- `{ "type": "error", "code", "message" }`
