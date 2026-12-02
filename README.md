# Arctaris Labs website

Static English-language company website for `arctarislabs.com`. HTML, CSS, SVG and vanilla JavaScript run directly from the repository root.

## Local development

Open `index.html` directly in your browser for a local preview. To preview the site over HTTP, run this from the repository root and open http://localhost:8000/:

```sh
python3 -m http.server 8000
```

To preview the custom error page locally, open `404.html`. GitHub Pages serves it automatically for missing routes.

## Before public launch

- General inquiries and app support use `info@alexmehanic.com`, configured in [assets/js/config.js](assets/js/config.js). Test inbound delivery before launch. Update the static email link in the Impressum if the address changes.
- The [Impressum](legal/index.html) includes the proprietor, business address, contact details and VAT ID. Confirm any applicable registered business name, registered seat, Firmenbuch number and court, trade authorization and location, GISA number, authority, professional or chamber details, applicable rules and Mediengesetz disclosure. Confirm which requirements apply using [WKO guidance by legal form](https://www.wko.at/internetrecht/impressumsvorschriften-fuer-websites-und-e-mails-nach-rec).
- Review whether a separate website privacy notice is needed. Assess GitHub Pages hosting logs, incoming emails, their purposes and retention. This repository loads no analytics, tracking scripts or cookies of its own.
- Verify each application’s description, release status, supported platforms, store URLs and official artwork. The supplied roadmap identifies Organic Chemistry Naming as the flagship, its Android version as in development, and Network Lab as in development. Other platform and release details are pending. Store links and official app artwork are omitted until supplied.
- Verify the disclosures for all six application policy drafts before submitting any of their URLs to a store. Confirm the controller, data collection, local storage, sync, third parties, purchases, analytics, retention, user rights and contact details separately for each app and platform.

## GitHub Pages and custom domain

1. Push the project files, including `.nojekyll` and `CNAME`, to `main`. A public repository can use GitHub Pages on GitHub Free.
2. In the repository’s **Settings → Pages**, set **Source** to **Deploy from a branch**. Choose **main** and **/(root)**, then save. [GitHub publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. In the GitHub user or organization’s Pages settings, verify ownership of `arctarislabs.com` using the exact DNS TXT record GitHub provides. In the repository’s Pages settings, set **Custom domain** to `arctarislabs.com`. Keep the root `CNAME` file with that exact value. [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [GitHub custom domain configuration](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. In Host Europe’s KIS, open **Produktverwaltung → Domainservices → Administration → Nameserver- / DNS-Einträge bearbeiten** and edit the active DNS zone. If another provider operates the authoritative nameservers, apply the records there. [Host Europe DNS instructions](https://www.hosteurope.de/faq/domains/verwaltung/nameserver-eintraege/)

   | Host | Type | Value |
   | --- | --- | --- |
   | Apex | A | `185.199.108.153` |
   | Apex | A | `185.199.109.153` |
   | Apex | A | `185.199.110.153` |
   | Apex | A | `185.199.111.153` |
   | `www` | CNAME | `OWNER.github.io` |

   Use the apex host representation shown in KIS. Replace `OWNER` with the GitHub organization or username. Clear conflicting web A/AAAA records for the apex and conflicting records at `www`. Preserve records serving mail and existing verifications. For optional IPv6, use the apex AAAA values in GitHub’s custom domain guide. Use explicit DNS records instead of a wildcard.

5. When GitHub’s DNS check passes and certificate provisioning completes, enable **Enforce HTTPS** in Pages settings. Confirm the apex serves the site over HTTPS and the `www` hostname redirects if configured. [GitHub HTTPS documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

Pages use relative links and assets. Canonical URLs and sitemap entries use the custom domain and clean directory URLs.

## Google Search Console and Play Console

Use `Alexander Mehanic` as the legal organization name in Dun & Bradstreet, Google Payments and Play Console, and for billing. Use `Arctaris Labs` as the public developer name and brand. Keep the legal address consistent across the verification records.

1. In Search Console, add a **Domain** property for `arctarislabs.com` using the existing Google account. Add the supplied verification TXT value at the apex in Host Europe KIS or the active DNS provider. Click **Verify** once the TXT record resolves and keep it in place. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Submit `https://arctarislabs.com/sitemap.xml` in Search Console after launch.
3. In the Google Play organization account, enter `https://arctarislabs.com/` as the official website and send the verification request from **Account details**. Confirm the association appears. If the accounts differ, the verified Search Console owner approves the request. [Play Console website verification](https://support.google.com/googleplay/android-developer/answer/13205715)

## Maintain the site

### Add or update an application

Copy an `article.app-card` in [apps/index.html](apps/index.html) and assign a unique, stable slug to its ID. Update its name, description, category, platforms and status. Add only verified listings to its `.card-links` block. Keep its privacy URL and support URL tied to the slug. In [support/index.html](support/index.html), add an option with that `data-slug`. Add the new policy page and link it in [the policy overview](privacy/index.html).

### Publish a verified privacy policy

Edit the app’s `privacy/<slug>/index.html` and replace the draft prompts with verified disclosures and an effective date. Update its title, description and social metadata, revise the visible draft labels on the policy overview and app card, and then remove the page’s `noindex` directive and add its canonical URL to [sitemap.xml](sitemap.xml). Keep the overview’s explanation accurate while any drafts remain. Once the legal notice is complete and published, update its metadata, remove its `noindex`, and include its canonical URL in the sitemap. The drafts are publicly reachable when deployed and `noindex` controls indexing only.

### Replace icons and add screenshots

Brand graphics live in `assets/icons/`. Put approved app icons there and add an `img.app-icon` with intrinsic dimensions and empty alt text when the app name already identifies the icon. Put optimized screenshots in `assets/images/`, specify their intrinsic dimensions, describe meaningful content in alt text and use lazy loading for images below the fold. Keep these assets local.

## Site checks

After changes, review every route at narrow and wide widths. Use Tab, Shift+Tab, Enter and Escape to check the skip link, menu, FAQ and support selector. Inspect verified email subjects and ensure local assets load. Check that `sitemap.xml` contains only canonical, indexable URLs and that its URL matches the sitemap directive in `robots.txt`.
