# Priya Roy — Multi-page Full Stack Developer Portfolio

A responsive dark portfolio built using Next.js App Router, TypeScript, React, Tailwind CSS v4, custom CSS, and a resume-based portfolio assistant. Content is personalized to the supplied resume; the design is an original interpretation of the requested dark portfolio reference.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

For a production build:

```bash
npm run build
npm start
```

## Included

- Six actual Next.js App Router pages with a shared responsive navbar, active route indicator and mobile menu
- Preserved custom golden logo, dark theme, hero, about and skills design
- Reference-inspired glowing experience timeline with company-wise responsibilities
- Education timeline, filterable professional and personal project gallery, and certificate document gallery
- Original resume PDF, GitHub and LinkedIn buttons
- Top-right Priya AI Agent on every route
- Project detail dialogs, smooth page transitions and contact email draft form

| Page | Route |
|---|---|
| Home — Hero, About Me, Skills | / |
| Experience | /experience |
| Education | /education |
| Projects | /projects |
| Certificates | /certificates |
| Contact Me | /contact |

## Add certificate documents

Place original, verified certificate PDFs or images in `public/certificates/`. Edit `src/lib/certificates.ts` to set the title, issuer, date, and `file: "/certificates/your-certificate.pdf"`. For an image preview, supply a `preview` property with the image path. The gallery activates **View Certificate** when a file is configured. A training card without a certificate file is explicitly labelled and has a disabled view button; no fake certificates are included.

## Portfolio assistant

The default assistant works without an API key. It provides local, resume-based answers for common questions about experience, projects, skills, education, GitHub and the resume. This mode is not a generative AI model.

Optional: add a server-side OpenAI key for AI-generated responses using the server route.

```bash
cp .env.example .env.local
```

Set OPENAI_API_KEY in .env.local and restart the dev server. The optional OPENAI_MODEL can also be configured. Requests are sent from the server, not from the browser, and locally generated answers are used if the server API is unavailable. OpenAI API usage is separate from ChatGPT and may incur charges. Do not commit .env.local or place a secret in NEXT_PUBLIC variables.

The API uses a basic in-memory rate limiter; for a public deployment with a paid API key, add a persistent or provider-level rate limit and budget controls. Verify the AI route with your own API key before public deployment.

## Customize

| File | Change |
|---|---|
| public/Priya-Resume.pdf | Replace with updated resume |
| public/images/profile-avatar.webp | Replace the illustrated placeholder with your own portrait |
| src/lib/data.ts | Resume facts, skills, project entries, contact details |
| src/lib/assistant.ts | Local Q&A and suggestions |
| public/images/logo.png | Custom golden logo (preserved from supplied project) |
| src/components/Portfolio.tsx | Home hero, about and skills |
| src/components/SiteShell.tsx | Shared navbar, footer and AI chat |
| src/components/ExperienceTimeline.tsx | Career timeline |
| src/components/ProjectsPage.tsx | Projects and filterable gallery |
| src/components/EducationPage.tsx | Education timeline using the same styles as Experience |
| src/components/ContactPage.tsx | Contact form |
| src/lib/certificates.ts | Certificate files and details |
| src/components/ChatAgent.tsx | Chat interface |
| src/app/globals.css | Responsive design and colors |
| src/app/layout.tsx | Page title, description and fonts |
| src/app/api/chat/route.ts | Optional server-side AI integration |

The avatar is an original generated illustration, not a photograph of Priya. The project thumbnails are illustrated previews, not actual project screenshots. Replace these with your own real images if desired. No recorded intro video is required for this design.

The contact form validates the fields and opens a pre-filled email draft in the visitor's email app; it does not submit messages to a hosted mail service. The contact details and resume are included as provided; review them before publishing. GitHub and LinkedIn links go to the supplied account profiles. Project thumbnail cards are illustrated previews, not screenshots.

## Deploy

Use a Next.js-compatible hosting service (for example, Vercel). The project uses a server route for the optional AI integration, so a static-only export is not configured.
