# scripts/test

`stub-store-columns.mjs` replaces `fetch` so `scripts/fetch-catalog.mjs` can be run without the network.
Use it whenever a column is added to `stores`: the catalogue lists the store columns one by one, so a new
one that is not added to the `select` in `readSupabase` silently reaches the quiz as empty.

    node --import ./scripts/test/stub-store-columns.mjs scripts/fetch-catalog.mjs
    node -e "console.log(require('./src/data/catalog.json')[0].stores[0])"

It answers as a database where every column exists. Set `globalThis.__VIEUX__ = true` before importing it
to answer as an older database instead, and check that the fallback still returns the other columns.
