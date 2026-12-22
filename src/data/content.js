// Everything a non-developer may want to change lives in this one file.

const place = 'AKM Resorts, Patiala Road, near Swastik Vihar, Zirakpur, Punjab 140603';

export const RECEPTION = {
  at: '2027-02-01T20:00:00+05:30', // countdown target, India time
  venue: 'AKM Resorts',
  address: ['Patiala Road, near Swastik Vihar', 'Zirakpur, Punjab 140603'],
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
  calendarUrl: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Prabhsimran & Aarzoo: Wedding reception')}&dates=20270201T143000Z/20270201T183000Z&location=${encodeURIComponent(place)}`,
};
