# ZenCoastalHair website

The Jekyll site for Zen Coastal Hair, built and published by GitHub Pages.

Live test address: https://zencoastalhair.github.io/zencoastalhair-site/

## Everyday edits

- **Services and prices:** `_data/services.yml`
- **Shop products:** `_data/products.yml` (add the Amazon code after `/dp/` as `asin`; the Associates tag is added automatically)
- **Booking link, phone, address, Instagram:** `_config.yml`

Edit a file on GitHub, commit, and GitHub Pages rebuilds the site in a minute or two.
The Actions tab shows each build; a red X means something needs fixing.

## GitHub Pages settings

- Settings > Pages > Source: Deploy from a branch, `main`, `/ (root)`

## Still to do

- Put the Square Appointments booking link in `_config.yml` (`book_url`) before the domain moves.
- Confirm the Instagram handle and fill in `instagram` in `_config.yml`.
- Replace the sample products in `_data/products.yml`.
- Add gallery photos to `assets/img/` (not yet copied from the Square site).
- Point zencoastalhair.co at GitHub Pages (Settings > Pages > Custom domain) when ready to switch.
