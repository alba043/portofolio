# Alba’s Minecraft portfolio

[View the portfolio](https://alba043.github.io/portofolio/)

## Edit the portfolio

1. Sign in to [Pages CMS](https://app.pagescms.org/) with the `alba043` GitHub account.
2. Install the Pages CMS GitHub App for **Only select repositories** and choose `alba043/portofolio`.
3. Open **Portfolio** on the `main` branch to edit the introduction, timeline, hiring message, and Discord username.
4. Save to publish the changes through GitHub Pages. The deployment progress appears on the repository’s **Actions** tab.

To keep editing owner-only, keep repository write access and Pages CMS collaborator invitations limited to the owner.

## Develop locally

```sh
npm ci
npm run dev
npm run build
```

The public page is generated from `src/data/portfolio.json`. GitHub Actions builds and deploys it whenever `main` changes. The GitHub Pages source is **GitHub Actions**.
