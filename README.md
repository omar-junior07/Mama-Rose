# Mama Rose Bread Shop

A personal website project I created for my mother, Mama Rose, to showcase her bread shop in Akyem Anyinam, Ghana. The page shares the shop’s story, introduces its partner bakeries and bread selection, and gives customers ways to place an order or get in touch.

## Features

- Responsive layout for desktop and mobile screens
- Shop story, partner bakery, bread menu, and contact sections
- Bakery filters for browsing menu items
- Mobile navigation and WhatsApp order links
- Fallback artwork when an externally hosted image cannot load
- Contact form that opens a prefilled email in the visitor’s email app

## Project files

```text
MamaRoseBread/
├── index.html          # Page content and structure
├── style.css           # Custom styling and responsive adjustments
├── script.js           # Navigation, menu filters, image fallback, and contact form behavior
├── tailwind-config.js  # Tailwind theme colors and fonts
└── assets/             # Local image assets
```

## Run locally

This is a static website and does not require a build step or backend.

1. Download or clone the repository.
2. Open `index.html` in a web browser.

For a local web server, use the Live Server extension in Visual Studio Code and choose **Open with Live Server** for `index.html`.

The page loads Tailwind CSS, Google Fonts, Font Awesome, and some bread photography from external services. An internet connection is needed for those external resources. The site’s custom styles are in `style.css`.

## Contact form behavior

The contact form uses a `mailto:` link to prepare an email to `rose.baah070@gmail.com`. It does not send submissions to a server, so visitors need an email app configured on their device. WhatsApp order links open a conversation with the shop.

## Deployment

The site can be hosted on any static web host. To publish it with GitHub Pages, push the project files to a GitHub repository, then enable Pages in the repository settings and publish from the branch and folder containing `index.html`.