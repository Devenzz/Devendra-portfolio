# Devendra Gangurde – Portfolio

Personal portfolio of Devendra Gangurde (Business Analyst, AI & Process Automation), with an AI assistant and a phone-friendly admin panel.

## Stack
Next.js 16 (App Router, server rendering + 60 s ISR), React 19, Tailwind CSS 4, Motion, Lenis, Firebase (Auth + Firestore) as the CMS, Groq for the AI assistant.

## Features
- Animated hero with the homepage photo, floating role tags and an "Ask AI" box. **The photo is changed from `/admin` → Overview → Homepage photo**, which works from a phone (take a photo or pick one, crop, Save).
- Skills marquee and proficiency bars, projects, experience timeline, education, certifications with lightbox, optional activities and "My Corner" posts.
- **Nova**, the AI assistant: answers anything about Devendra from his full resume plus the live site content, streams replies, suggests questions, voice input (English / मराठी / हिंदी), read-aloud, multilingual answers.
- Ctrl/Cmd+K quick menu, contact form (Formspree, or the visitor's email app if not set), WhatsApp/phone/email links, resume download.
- Installable PWA with offline support, SEO metadata, generated Open Graph image, sitemap and robots.
- Until Firebase is connected, the site shows the resume content built in, so it works on day one.

## Setup
1. **Firebase** (free Spark plan): create a project, add a Web app, enable **Authentication → Email/Password** and add one user (that's the admin login), then create **Firestore** with these rules:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```
2. **Groq** API key for Nova (console.groq.com, free tier).
3. Copy `.env.example` to `.env.local`, fill in the values, then:
   ```bash
   npm install
   npm run dev
   ```
4. Open `/admin`, sign in, and press **Reset to resume content** on the Overview tab once to load the resume into Firestore. Then edit anything, including the homepage photo.

## Deploy on Vercel
Import the repo in Vercel (framework: Next.js), add the same environment variables, deploy.
