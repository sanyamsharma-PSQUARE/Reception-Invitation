# Prabhsimran & Aarzoo: Block your calendar

The evening companion to the wedding invitation: a short page asking guests to
keep the reception free.

- Wedding reception, Monday 1 February 2027, 8 PM
- AKM Resorts, Patiala Road, near Swastik Vihar, Zirakpur, Punjab 140603

The page opens with the same envelope and gold wax seal as the wedding
invitation (three.js, with a CSS fallback), then the night haveli, the date
circled on a calendar card with Add to calendar, the venue with directions, and
"Formal invitation to follow".

All details live in `src/data/content.js`.

## Run

    npm install
    npm run dev      # local preview
    npm run build    # output in dist/

Deploys on Vercel as a Vite project (settings in `vercel.json`).
