# Connecting the RSVP (about 5 minutes)

The RSVP form stays hidden until it is connected, so guests never see a form
that cannot save. Replies are saved to a Google Sheet you own.

1. Create a new Google Sheet, for example "Reception RSVPs".
2. In the sheet: Extensions > Apps Script. Replace everything with the contents
   of `docs/rsvp-apps-script.gs` and save.
3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access:
   Anyone. Deploy, allow the permissions, and copy the web-app URL
   (it ends in `/exec`).
4. Open `src/data/content.js` and paste the URL into `rsvpEndpoint: ''`.
5. Commit and push. Vercel redeploys, and the RSVP appears above the closing screen.

To test: send one reply from the site and check that a row appears in the sheet.
The guest only sees "Thank you" after the sheet confirms the row was saved.

Optional: change `maxGuests` in the same file to set how many accompanying
guests one person may add.
