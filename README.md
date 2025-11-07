# Buildora Web Studio — Portfolio

This is a responsive portfolio website for Shivam Kumar (Buildora Web Studio). Built with React, Vite and TailwindCSS.

Website name: Buildora Web Studio
Owner: Shivam Kumar (Freelance Web & App Developer)
Tagline: We build websites and apps that help your business grow.

## Features
- React + Vite
- TailwindCSS
- Responsive (mobile, tablet, desktop)
- Smooth fade-in animations
- Contact form wired to EmailJS (placeholders provided)
- Pages: Home, Services, Portfolio, About, Contact

## Local setup (Windows PowerShell)
1. Install Node.js (LTS) if you don't have it: https://nodejs.org/
2. Open PowerShell in this project folder (`k:\Downloads\Buildora Web Studio`).

3. Install dependencies:

```powershell
npm install
```

4. Start dev server:

```powershell
npm run dev
```

Open the provided localhost URL in your browser.

## EmailJS setup (Contact form)
This project uses EmailJS to send contact form messages. To make the form work:

1. Create a free account on https://www.emailjs.com/
2. Add an email service (e.g., Gmail) and create an email template. In your template, include variables: `from_name`, `from_email`, `phone`, `message`.
3. Obtain the following IDs:
   - Service ID (e.g. `service_xxx`)
   - Template ID (e.g. `template_xxx`)
   - Public Key / User ID
4. Create a `.env` file at the project root with these values (Vite requires `VITE_` prefix):

```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

5. Restart the dev server. The form will use these values automatically.

If you prefer Firebase or another backend, replace the ContactForm implementation in `src/components/ContactForm.jsx`.

## Notes
- Replace placeholder project images/links in `src/data/projects.js` with real screenshots and URLs.
- Add SEO meta tags per-page using `react-helmet-async` in components/pages if you want per-route custom titles.

## Build

```powershell
npm run build
npm run preview
```

## Contact
Email: buildorawebstudio@gmail.com
WhatsApp: https://wa.me/9368904498

---
Generated scaffold includes all requested components and pages. Replace placeholders (EmailJS IDs, project links/images) before deploying.
