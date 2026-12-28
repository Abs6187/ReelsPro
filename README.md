# ReelsPro

[Live App](https://reels-pro-11-qdkr.vercel.app/) · [Documentation Site](https://abs6187.github.io/ReelsPro/) · [Demo Part 1](https://youtu.be/V4u56VDxRTY) · [Demo Part 2](https://youtu.be/b4--EaAh6wA) · [LinkedIn Announcement](https://www.linkedin.com/posts/abhay-gupta-197b17264_id8devhub-microsoft-hacksrit-activity-7327716169660989440-rhot)

A safe, short-form video sharing platform built with Next.js 15, MongoDB, ImageKit, Gemini AI content moderation, and a Groq-powered assistant. Developed by **Team TechMatrix Solvers** — **1st Place Winner (₹15,000)** at [Hack SRIT 2025](https://unstop.com/hackathons/hacksrit-shri-ram-group-of-institutions-jabalpur-1471613).

## Previews

| [Live Web App](https://reels-pro-11-qdkr.vercel.app/) | [Demo Part 1](https://youtu.be/V4u56VDxRTY) | [Demo Part 2](https://youtu.be/b4--EaAh6wA) |
| :---: | :---: | :---: |
| [![ReelsPro landing page preview](public/landing-page.png)](https://reels-pro-11-qdkr.vercel.app/) | [![ReelsPro Part 1 presentation](https://img.youtube.com/vi/V4u56VDxRTY/maxresdefault.jpg)](https://youtu.be/V4u56VDxRTY) | [![ReelsPro Part 2 presentation](https://img.youtube.com/vi/b4--EaAh6wA/hqdefault.jpg)](https://youtu.be/b4--EaAh6wA) |

## Hack SRIT 2025 — 1st Place Winner (₹15,000)

ReelsPro won first place at [Hack SRIT 2025](https://unstop.com/hackathons/hacksrit-shri-ram-group-of-institutions-jabalpur-1471613), hosted by Shri Ram Group, Jabalpur (May 10–11, 2025).

| Winning team | Award ceremony |
| :---: | :---: |
| ![TechMatrix Solvers holding the Hack SRIT 2025 winner cheque](public/hackathon/winner-team.jpg) | ![Award ceremony on stage at Hack SRIT 2025](public/hackathon/award-stage.jpg) |
| Trophy and certificates | Newspaper feature |
| ![Hack SRIT 2025 winner trophy and certificates](public/hackathon/trophy-certificates.jpg) | ![Hack SRIT 2025 featured in Dainik Bhaskar](public/hackathon/newspaper-feature.jpg) |

## Key Features

- **Video sharing & streaming:** Upload and serve short-form videos and thumbnails via ImageKit.
- **AI content moderation:** Automatic moderation of video descriptions and comments powered by Gemini (`gemini-3.5-flash-lite`) with an admin review queue (`/admin/moderation`).
- **AI helper chatbot:** Interactive assistant powered by Groq (`llama-3.1-8b-instant`) and the Vercel AI SDK (`/api/chatbot`).
- **Authentication:** Credentials-based sign-up and sign-in via NextAuth v4 and bcryptjs with MongoDB persistence.
- **Companion browser extension:** Includes `ReelsPRO_Extension/` for client-side NSFW filtering using TensorFlow.js.
- **Responsive UI:** Built with Tailwind CSS, daisyUI, shadcn/ui, and Magic UI.

## Tech Stack

- **Frontend:** Next.js 15 (`15.1.12`), React 19, TypeScript, Tailwind CSS, daisyUI, shadcn/ui
- **Backend & Auth:** Next.js App Router API routes, NextAuth v4, Mongoose / MongoDB Atlas
- **Media:** ImageKit (`imagekit`, `imagekitio-next`)
- **AI:** Google Gemini API (moderation), Groq API + Vercel AI SDK (chatbot)

## Local Setup

Use Node.js LTS and install dependencies with legacy peer deps:

```bash
npm install --legacy-peer-deps
```

Create `.env.local` in the project root:

```env
MONGODB_URI=<your-mongodb-connection-string>
NEXTAUTH_SECRET=<your-random-secret>
NEXTAUTH_URL=http://localhost:3000

NEXT_PUBLIC_PUBLIC_KEY=<your-imagekit-public-key>
IMAGEKIT_PRIVATE_KEY=<your-imagekit-private-key>
NEXT_PUBLIC_URL_ENDPOINT=https://ik.imagekit.io/<your-imagekit-id>

GEMINI_API_KEY=<your-gemini-api-key>
GEMINI_API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
MODERATION_ENABLED=true

GROQ_API_KEY=<your-groq-api-key>
# Optional: GROQ_API_MODEL=llama-3.1-8b-instant
# Optional for local dev without MongoDB: USE_MOCK_DB=true
```

Start the development server or verify a production build:

```bash
npm run dev
# or
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
ReelsPro/
├── app/
│   ├── (app)/                # Authenticated routes (dashboard, upload)
│   ├── (auth)/               # Login and register pages
│   ├── admin/                # Moderation review and settings pages
│   ├── api/                  # API routes (auth, videos, comments, chatbot, imagekit-auth, moderation)
│   ├── components/           # Shared UI components
│   ├── about/                # About page with Hack SRIT 2025 showcase & team
│   ├── contact/, privacy/, services/
│   └── page.tsx              # Landing page
├── components/               # Reusable shadcn/ui & Magic UI components
├── data/                     # Team info, FAQs, features, reviews
├── lib/                      # DB connection, NextAuth config, AI moderation, env helper
├── models/                   # Mongoose models (User, Video, Comment)
├── public/
│   ├── team/                 # Team member photos
│   ├── hackathon/            # Hack SRIT 2025 photos
│   └── landing-page.png      # App preview screenshot
├── ReelsPRO_Extension/       # Companion browser extension
├── next.config.ts
└── package.json
```

## Team — TechMatrix Solvers

| Kripanshu Gupta | Abhay Gupta | Jay Kumar | Simran Koshta |
| :---: | :---: | :---: | :---: |
| <img src="public/team/kripanshu.jpg" alt="Kripanshu Gupta" width="120" /> | <img src="public/team/abhay.jpg" alt="Abhay Gupta" width="120" /> | <img src="public/team/jay.jpg" alt="Jay Kumar" width="120" /> | <img src="public/team/simran.jpg" alt="Simran Koshta" width="120" /> |
| MERN Stack Developer | ML & Full-Stack Developer | ML & Front-end Developer | Full Stack Developer |
| 2022–2026 | 2022–2026 | 2022–2026 | 2023–2027 |
| [LinkedIn](https://www.linkedin.com/in/kripanshu-gupta-a66349261/) | [LinkedIn](https://www.linkedin.com/in/abhay-gupta-197b17264/) | [LinkedIn](https://www.linkedin.com/in/jay-kumar-jk/) | [LinkedIn](https://www.linkedin.com/in/simran-koshta-40b3b2289/) |

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes and open a pull request.
