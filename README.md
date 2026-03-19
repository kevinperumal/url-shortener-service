# URL Shortener Service

A minimal URL shortening service built with Node.js, Express, and TypeScript.

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser, or use the API directly.

## API

**Shorten a URL**
```
POST /shorten
{ "url": "https://example.com/long/path", "expiresIn": 60 }
```

**Redirect**
```
GET /:code  →  302 redirect to original URL
```

## Assumptions

- In-memory store only — data resets on restart
- Short codes are base-36 encoded sequential IDs (e.g. `1`, `2`, `a`)
- The same URL submitted twice gets a new short code each time
- `expiresIn` is in seconds; expiration is checked at redirect time, not eagerly

## Optional Features

- URL expiration via `expiresIn` parameter
- Input validation (rejects invalid and non-http/https URLs)
- Click counter tracked per short code
