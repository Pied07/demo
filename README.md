# Northstar Studio demo

A small Next.js storefront and admin demo. Local development uses `data/store.json`. On Vercel, the same JSON document is stored in a private Vercel Blob so API writes persist across function invocations.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The showcase admin login is `admin` / `admin`.

## Enable persistent Vercel data

1. In the Vercel project, open **Storage** and create a **private Blob** store.
2. Connect the Blob store to this project. This adapter reads the store ID from `BLOB_READ_WRITE_TOKEN_STORE_ID` (the custom prefix shown in the project setup) or `BLOB_STORE_ID` (the default prefix). Vercel OIDC supplies authorization to connected deployments.
3. Deploy the latest project code again.

The first API request seeds `northstar/store.json` in Blob storage from `data/store.json`. Further admin and enquiry updates are written to that private JSON file. Local development continues to use `data/store.json`.

Do not use a public Blob for this store; customer and enquiry records belong in private storage.
