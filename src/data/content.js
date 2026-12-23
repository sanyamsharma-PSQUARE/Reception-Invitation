// Everything a non-developer may want to change lives in this one file.

const place = 'AKM Resorts, Patiala Road, near Swastik Vihar, Zirakpur, Punjab 140603';

export const RECEPTION = {
  // RSVP: paste the Google Apps Script web-app URL here (see docs/RSVP-SETUP.md).
  // While it is empty the RSVP section stays hidden, so guests never see a
  // form that cannot save their reply.
  rsvpEndpoint: '',
  maxGuests: 4, // accompanying guests a guest may add
  // Music: path to a track you are licensed to use, e.g. 'audio/reception.mp3'
  // (put the file in public/audio/). Empty = no music control is shown.
  music: '',

  at: '2027-02-01T20:00:00+05:30', // countdown target, India time
  venue: 'AKM Resorts',
  address: ['Patiala Road, near Swastik Vihar', 'Zirakpur, Punjab 140603'],
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
  // the same event, as a file for Apple Calendar, Outlook and others
  ics: [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Prabhsimran and Aarzoo//Reception//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', 'UID:reception-20270201@prabhsimran-aarzoo', 'DTSTAMP:20261223T000000Z',
    'DTSTART:20270201T143000Z', 'DTEND:20270201T183000Z',
    'SUMMARY:Prabhsimran & Aarzoo: Wedding reception',
    `LOCATION:${place.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Wedding reception of Prabhsimran and Aarzoo. Formal invitation to follow.',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n'),
  calendarUrl: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Prabhsimran & Aarzoo: Wedding reception')}&dates=20270201T143000Z/20270201T183000Z&location=${encodeURIComponent(place)}`,
};
