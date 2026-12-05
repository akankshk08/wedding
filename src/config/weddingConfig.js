/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR INVITATION DETAILS — edit this file only.
 * ─────────────────────────────────────────────────────────────────────────────
 *  How to edit:
 *   • Change only the text between the quote marks '…'. Keep the quotes and commas.
 *   • Everything in [square brackets] is a placeholder. Replace it with the real detail.
 *   • Text is shown exactly as typed (no HTML), so any characters are safe.
 *   • To remove an optional line, set it to '' (two quote marks with nothing between).
 *   • After saving, the site rebuilds automatically on Vercel/Netlify once you push.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const weddingConfig = {
  // The couple. "name" is the short name used in big script letters.
  bride: {
    name: '[Bride]',
    fullName: '[Bride Full Name]',
    parents: 'Daughter of [Mrs. & Mr. Bride’s Parents]',
  },
  groom: {
    name: '[Groom]',
    fullName: '[Groom Full Name]',
    parents: 'Son of [Mrs. & Mr. Groom’s Parents]',
  },

  // Small words shown on the first scenes.
  occasionLabel: 'The Wedding Celebration of',
  tagline: 'An evening of love by the lake',

  // Messages. Leave as they are, or write your own.
  messages: {
    welcome: 'Step inside — a royal celebration awaits you',
    blessing: 'With the blessings of our elders and the love of our families',
    families: 'The [Bride’s Family] & [Groom’s Family] families',
    invitation: 'request the pleasure of your company at the wedding of',
    celebrationsTitle: 'The Celebrations',
    saveTheDate: 'Save the Date',
    venueTitle: 'The Venue',
    thankYou: 'Your presence is the greatest blessing',
    closing: 'With love and gratitude',
  },

  // Every event, in order. Add or remove blocks { … } as needed (up to 6 look good).
  // Set "main: true" on the ceremony itself; it gets its own scene with the mandap.
  events: [
    {
      name: 'Mehendi',
      date: '[Day, DD Month YYYY]',
      time: '[4:00 PM onwards]',
      venue: '[Venue name]',
      city: '[City]',
      note: '[Dress code: shades of green]',
    },
    {
      name: 'Sangeet',
      date: '[Day, DD Month YYYY]',
      time: '[7:00 PM onwards]',
      venue: '[Venue name]',
      city: '[City]',
      note: '',
    },
    {
      name: 'Wedding Ceremony',
      main: true,
      date: '[Day, DD Month YYYY]',
      time: '[Muhurtham: 7:30 PM]',
      venue: '[Venue name]',
      city: '[City]',
      note: '',
    },
    {
      name: 'Reception',
      date: '[Day, DD Month YYYY]',
      time: '[8:00 PM onwards]',
      venue: '[Venue name]',
      city: '[City]',
      note: '',
    },
  ],

  // The big "save the date" scene.
  saveTheDate: {
    date: '[DD · MM · YYYY]',
    place: '[City, State]',
  },

  // Main venue. mapUrl must start with https:// (e.g. a Google Maps share link) or stay ''.
  // If it is empty or not https, the "View on Map" button is simply hidden.
  venue: {
    name: '[Venue / Palace Name]',
    address: '[Street address]',
    city: '[City, State, PIN]',
    mapUrl: '',
  },

  // Music. mode: 'ambience' = built-in gentle Rajasthani-style music (no file needed)
  //              'file'     = your own MP3: put it in public/assets/audio/ and set file below
  //              'none'     = no music and no music button
  music: {
    mode: 'ambience',
    file: 'assets/audio/music.mp3',
    volume: 0.7, // 0 = silent, 1 = full
  },

  // How long each scene stays on screen, in seconds. The last scene stays until Replay.
  timings: {
    approach: 7,
    doors: 8,
    blessing: 7.5,
    invitation: 11,
    vows: 10,
    celebrations: 12,
    saveTheDate: 8,
    venue: 9,
    closing: 0,
  },
};
