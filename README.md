# Al Arabi Shawarma

Website for Al Arabi Shawarma — signature shawarma, wraps and special platters.
Customers fill a bag and send the whole order as one WhatsApp message.

```bash
npm install
npm run dev
```

## Deploying

`npm run build` writes a static site to `out/`, which any static host can serve.
Pushing to `main` builds and publishes it to GitHub Pages, once Pages is set to
"GitHub Actions" in the repository settings. For a custom domain, set the
repository variable `NEXT_PUBLIC_BASE_PATH` to an empty value.
