# Sofacation Pay

Official static QRIS payment portal for **Sofacation**.

**Sofacation Pay** provides one permanent, fast, and memorable web destination for customers and clients to access Sofacation's QRIS payment information directly.

- **Website Domain**: [https://pay.sofacation.com](https://pay.sofacation.com)
- **Target Hosting**: GitHub Pages
- **Brand**: Sofacation

---

## Overview

- **Minimalist & Professional**: Clean aesthetics with subtle green accents tailored for a modern tech brand.
- **QRIS as Focal Point**: Unobstructed, high-contrast QR display preserving aspect ratio for instant camera scanning.
- **Native QRIS Download**: Native HTML download capability for offline payment and mobile gallery scanning.
- **Mobile-First & Responsive**: Optimized 2-column desktop layout (~48% / 52%) collapsing gracefully into an intuitive single-column mobile view.
- **High Performance**: 100% static, zero build tools, zero external CSS/JS libraries, utilizing modern system typography.
- **SEO & Social Ready**: Meta tags, Open Graph, Twitter Cards, Schema.org JSON-LD, `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

- **HTML5**: Semantic tags, accessible headings, schema structured data.
- **CSS3**: Custom properties (CSS variables), CSS Grid, Flexbox, touch-friendly tap targets.
- **Vanilla JavaScript**: Lightweight helpers (clipboard copy link with toast notification, dynamic copyright year).
- **Deployment**: Static file hosting on GitHub Pages with custom domain support.

---

## Project Structure

```text
sofacation-pay/
├── index.html                  # Main entry point & semantic markup
├── CNAME                       # Custom domain for GitHub Pages (pay.sofacation.com)
├── robots.txt                  # Search engine crawler instructions
├── sitemap.xml                 # Search engine sitemap
├── README.md                   # Project documentation
├── .gitignore                  # Git ignore file
└── assets/
    ├── css/
    │   └── style.css           # Design system, layout, and responsive styles
    ├── js/
    │   └── script.js           # Lightweight copy and year interaction
    └── images/
        ├── logo.svg            # Sofacation brand vector logo
        ├── favicon.svg         # Favicon icon
        └── qris.png            # Official Sofacation QRIS image asset
```

---

## QRIS Asset Handling

The official Sofacation QRIS image is installed at `assets/images/qris.png` (804x1133 px).

### Future QRIS Updates:
1. Export the updated official Sofacation QRIS image as a high-resolution PNG file.
2. Rename the file to `qris.png`.
3. Save it to `assets/images/qris.png`.
4. Verify that:
   - The image is clear, scannable, and undistorted.
   - The download button downloads the file as `QRIS-Sofacation.png`.
   - The merchant name displayed on the QR matches **Sofacation**.

---

## Local Development & Preview

Because this is a pure static website with no build dependencies, you can preview it immediately using any local web server or browser.

### Option 1: Python HTTP Server (if Python is installed)
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

### Option 2: Node.js (npx serve or http-server)
```bash
npx serve .
```

### Option 3: Direct Browser Open
Simply double-click `index.html` to open it in your browser.

---

## GitHub Pages Deployment

The repository is pre-configured for direct GitHub Pages deployment:

1. **GitHub Repository Settings**:
   - Go to your repository on GitHub: `Settings` > `Pages`.
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select branch: `main`, folder: `/ (root)`.
   - Click **Save**.

2. **Custom Domain**:
   - The `CNAME` file in the root directory specifies `pay.sofacation.com`.
   - In GitHub Pages settings under **Custom domain**, ensure `pay.sofacation.com` is entered.
   - Enable **Enforce HTTPS** once the SSL certificate has provisioned.

3. **DNS Configuration** (to be performed in your DNS provider / Cloudflare / registrar):
   - Add a `CNAME` record:
     - **Type**: `CNAME`
     - **Name / Host**: `pay`
     - **Target / Value**: `<your-github-username>.github.io`
   - *Note: DNS propagation may take up to 24–48 hours depending on TTL settings.*

---

## SEO & Accessibility

- **Target Primary Keyword**: `Bayar Sofacation`
- **Secondary Keywords**: `Pembayaran Sofacation`, `QRIS Sofacation`, `Payment Sofacation`, `Sofacation Payment`
- **Page Title**: `Bayar Sofacation | Official Payment Portal`
- **Meta Description**: `Portal pembayaran resmi Sofacation. Lakukan pembayaran secara praktis melalui QRIS menggunakan aplikasi pembayaran yang Anda pilih.`
- **Accessibility**:
  - Proper heading hierarchy (`H1`, `H2`).
  - High contrast color palette conforming to WCAG AA.
  - Descriptive `alt` attributes (`QRIS pembayaran Sofacation`).
  - Clear `:focus-visible` keyboard focus indicators.
  - ARIA attributes for toast announcements and icons.

---

## License & Copyright

© Sofacation. All rights reserved.
Official Payment Portal — [pay.sofacation.com](https://pay.sofacation.com)
