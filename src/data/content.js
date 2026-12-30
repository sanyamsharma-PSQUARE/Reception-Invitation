// Everything a non-developer may want to change lives in this one file.

// full address: used only by the directions link and the calendar entries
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

  // names exactly as on the printed reception card
  hosts: ['S. Dalip Singh', 'Late Sdn. Narinder Kaur'],
  groomOf: ['S/o S. Rajinder Mohan Singh', '& Sdn. Prabhjot Kaur'],
  brideOf: ['D/o Late Mr. Dinesh Garg', '& Mrs. Kajal Garg'],
  specialInvitation: ['Gundeep Singh', '& Ambreen Kaur', 'Bani Amrit Kaur'],
  familyFlowers: ['Ganeev', 'Tarvar'],
  rsvp: 'IEE Lifts Pvt. Ltd.',

  at: '2027-02-01T19:00:00+05:30', // countdown target, India time
  venue: 'AKM Resorts',
  city: 'Zirakpur', // all the card shows; the full address stays in directions and calendar entries
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
  // the same event, as a file for Apple Calendar, Outlook and others
  ics: [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Prabhsimran and Arzoo//Reception//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', 'UID:reception-20270201@prabhsimran-aarzoo', 'DTSTAMP:20261223T000000Z',
    'DTSTART:20270201T133000Z', 'DTEND:20270201T183000Z',
    'SUMMARY:Prabhsimran & Arzoo: Wedding reception',
    `LOCATION:${place.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Wedding reception of Prabhsimran and Arzoo.',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n'),
  calendarUrl: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Prabhsimran & Arzoo: Wedding reception')}&dates=20270201T133000Z/20270201T183000Z&location=${encodeURIComponent(place)}`,
};
