# Kohila Karnan – Portfolio

## Run locally (Windows CMD, Node.js 20.19+ or 22.12+)
    cd portfolio
    npm install
    npm run dev
Open http://localhost:5173. Production build: `npm run build`, then `npm run preview`.

## Customise
- Photo: `public/images/profile.jpg` (square works best; initials show until added)
- Resume: `public/resume.pdf`
- Email, LinkedIn, GitHub: `src/data/profile.js`
- Project repository and demo links: `src/data/projects.js`

## Contact form
It opens the visitor's email app with a pre-filled draft (mailto). Set your real email in `src/data/profile.js`.
No message is sent by the website itself; for that, connect a service such as EmailJS or Formspree.

## Deploy (GitHub + Vercel)
1. Create an empty GitHub repository named `portfolio`.
2. In the project folder:

        git init
        git add .
        git commit -m "Portfolio"
        git branch -M main
        git remote add origin https://github.com/Kohila26/portfolio.git
        git push -u origin main

3. At vercel.com, sign in with GitHub, choose Add New > Project, import the repository and click Deploy (framework: Vite).
