# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Contact form email

The contact form sends enquiries through EmailJS. To configure it:

1. Create an EmailJS email service and template, and set the template recipient to `chourasiarrc@gmail.com`.
2. Match the EmailJS template variables to the form: `name`, `time`, `from_name`, `email`, `from_email`, `phone`, `subject`, `enquiry_type`, and `message`.
3. Copy `.env.example` to `.env.local` and fill in the EmailJS public key, service ID, and template ID from your EmailJS account.
4. Restart the Vite development server or rebuild and redeploy the site so the values are included.

These `VITE_` variables are exposed in the browser bundle; use the EmailJS public key and restrict allowed origins in the EmailJS dashboard. If the values are missing, the form will not send and will show the direct contact email as a fallback.

## Legal pages

The production build includes standalone `terms.html`, `privacy-policy.html`, and `disclaimer.html` pages linked from the site footer. Before publication, confirm the governing-law jurisdiction, registered-office details, privacy/grievance contact requirements, and actual Cloudflare, EmailJS, mailbox and data-retention settings. The legal wording is a draft for review, not legal advice or a claim of statutory compliance.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
