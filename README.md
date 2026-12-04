# ZenCoastalHair website

The Jekyll site for Zen Coastal Hair, built and published by Cloudflare Pages.

## Everyday edits

- **Services and prices:** `_data/services.yml`
- **Shop products:** `_data/products.yml` (add the Amazon code after `/dp/` as `asin`; the Associates tag is added automatically)
- **Booking link, phone, address, Instagram:** `_config.yml`

Edit a file on GitHub, commit, and Cloudflare rebuilds the site in a minute or two.

## Cloudflare Pages settings

- Framework preset: Jekyll
- Build command: `jekyll build`
- Build output directory: `_site`

## Still to do

- Put the Square Appointments booking link in `_config.yml` (`book_url`) before the domain moves.
- Confirm the Instagram handle and fill in `instagram` in `_config.yml`.
- Replace the sample products in `_data/products.yml`.
- Add gallery photos to `assets/img/` (not yet copied from the Square site).
