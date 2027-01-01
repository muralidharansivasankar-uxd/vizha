/* Vizha, First Light template.
   schema: every detail a customer can change, in story order. sample: what the preview shows.
   Field: [key, label, type, keep]. keep = 1 means our wording stays if the client leaves it blank. */
window.INVITE = {
  published: false, /* true hides the Customise button for everyone */
  schema: [
    {id: 'couple', title: 'Couple and date', always: 1, fields: [
      ['one', 'First name on the invite', 'text'], ['two', 'Second name on the invite', 'text'],
      ['top', 'Line above the names', 'text', 1], ['bottom', 'Line below the names', 'text', 1],
      ['date', 'Wedding date', 'date'], ['time', 'Muhurtham time', 'text'], ['place', 'Hall and city, in one line', 'text'],
      ['music', 'Background music (MP3)', 'audio']]},
    {id: 'families', title: 'Families', fields: [
      ['brideName', 'Bride full name', 'text'], ['brideParents', 'Bride parents', 'long'], ['brideMore', 'Bride grandparents or native place', 'long'],
      ['groomName', 'Groom full name', 'text'], ['groomParents', 'Groom parents', 'long'], ['groomMore', 'Groom grandparents or native place', 'long']]},
    {id: 'events', title: 'Functions', fields: [],
      list: {name: 'Function', max: 6, form: 5, fields: [['name', 'name', 'text'], ['date', 'date', 'date'], ['time', 'time', 'text'], ['place', 'place', 'text'], ['map', 'Google Maps link', 'text'], ['note', 'note', 'long']]}},
    {id: 'countdown', title: 'Date and countdown', fields: [['heading', 'Countdown heading', 'text', 1]]},
    {id: 'venue', title: 'Venue and travel', fields: [
      ['heading', 'Venue heading', 'text', 1], ['name', 'Hall name', 'text'], ['address', 'Hall address', 'long'], ['map', 'Hall Google Maps link', 'text'],
      ['train', 'Nearest railway station', 'long'], ['bus', 'Nearest bus stand', 'long'], ['air', 'Nearest airport', 'long'], ['parking', 'Parking', 'long'], ['stay', 'Rooms for guests', 'long']]},
    {id: 'bye', title: 'Closing', fields: [['heading', 'Closing line', 'text', 1], ['text', 'Closing message', 'long', 1], ['tag', 'Hashtag', 'text']]},
    {id: 'contact', title: 'Family contacts', fields: [],
      list: {name: 'Contact', max: 3, form: 2, fields: [['name', 'name', 'text'], ['role', 'relation', 'text'], ['phone', 'phone', 'text']]}}
  ],
  sample: {
    show: {},
    couple: {one: 'Nila', two: 'Kavin', top: 'With our families’ blessings', bottom: 'are getting married', date: '2027-03-12', time: 'Muhurtham, 9:00 to 10:30 am', place: 'Thamarai Mahal, Coimbatore', music: ''},
    families: {
      brideName: 'Nila Senthil', brideParents: 'Thiru. Senthil Kumar\nThirumathi. Kavitha Senthil', brideMore: 'Granddaughter of Thiru. Ramasamy and Thirumathi. Saroja, Pollachi',
      groomName: 'Kavin Prakash', groomParents: 'Thiru. Prakash Raj\nThirumathi. Meena Prakash', groomMore: 'Grandson of Thiru. Velusamy and Thirumathi. Kamala, Erode'},
    events: {items: [
      {name: 'Nalangu', date: '2027-03-10', time: '10:00 am onwards', place: 'Bride’s home, Race Course', map: '', note: ''},
      {name: 'Mehendi', date: '2027-03-10', time: '4:00 pm onwards', place: 'Bride’s home, Race Course', map: '', note: ''},
      {name: 'Reception', date: '2027-03-11', time: '6:30 pm onwards', place: 'Thamarai Mahal, main hall', map: '', note: 'Dinner from 7:30 pm'},
      {name: 'Muhurtham', date: '2027-03-12', time: '9:00 to 10:30 am', place: 'Thamarai Mahal, main hall', map: '', note: 'Breakfast from 7:00 am'}]},
    countdown: {heading: 'The muhurtham is on'},
    venue: {heading: 'The wedding is at', name: 'Thamarai Mahal', address: '12 Lotus Garden Road,\nCoimbatore, Tamil Nadu', map: '', train: 'Coimbatore Junction, 20 minutes by road', bus: 'Gandhipuram bus stand, 15 minutes by road', air: 'Coimbatore International Airport, 35 minutes by road', parking: 'Free parking inside the hall for 150 cars', stay: 'Rooms are kept for guests from outside Coimbatore. Call us and we will book one for you.'},
    bye: {heading: 'Come and bless us', text: 'Your presence is the gift we are waiting for.', tag: '#NilaWedsKavin'},
    contact: {items: [{name: 'Senthil Kumar', role: 'Bride’s father', phone: '+91 90000 00001'}, {name: 'Prakash Raj', role: 'Groom’s father', phone: '+91 90000 00002'}]}
  }
};
