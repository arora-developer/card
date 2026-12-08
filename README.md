# Arav Arora — digital card

Static glass contact card, ready for GitHub Pages. No dependencies or build step.

## Publish

1. Create a public repository named `card` under `arora-developer`.
2. Upload all files from this folder to the repository root (not inside another folder).
3. In Settings → Pages, choose Deploy from a branch, main, /(root), and Save.
4. Wait for GitHub Pages to complete deployment. The expected address is https://arora-developer.github.io/card/ — it is not live until deployment succeeds.
5. Write that HTTPS address to the NFC tag as a URL record.

The page and source include the displayed phone number and email, so a public repository exposes both. Visitors need no account or app after publication. iPhone NFC opens a notification to tap, then the browser card.

## Edit

Edit index.html for visible details and arav-arora.vcf for the saved contact. style.css controls appearance. Keep the page and contact file in sync.
