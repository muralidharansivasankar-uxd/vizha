/* Vizha, Painted Courtyard template.
   schema: every detail a customer can change, in page order. sample: what the preview shows.
   Field: [key, label, type, keep]. keep = 1 means our wording stays if the client leaves it blank. */
window.INVITE = {
  published: false, /* true hides the Customise button for everyone */
  schema: [
    {id: 'couple', title: 'Couple and date', always: 1, fields: [
      ['one', 'First name on the invite', 'text'], ['two', 'Second name on the invite', 'text'],
      ['top', 'Line above the names', 'text', 1], ['bottom', 'Line below the names', 'text', 1],
      ['intro', 'Line above the date', 'text', 1], ['date', 'Wedding date', 'date'], ['time', 'Muhurtham time', 'text'], ['place', 'Hall and city, in one line', 'text'],
      ['music', 'Background music (MP3)', 'audio']]},
    {id: 'families', title: 'Families', fields: [
      ['bless', 'Blessing line at the top', 'text', 1], ['message', 'Invitation message', 'long', 1],
      ['brideName', 'Bride full name', 'text'], ['brideParents', 'Bride parents', 'long'], ['brideMore', 'Bride grandparents or native place', 'long'],
      ['groomName', 'Groom full name', 'text'], ['groomParents', 'Groom parents', 'long'], ['groomMore', 'Groom grandparents or native place', 'long']]},
    {id: 'story', title: 'Our story', fields: [['heading', 'Story heading', 'text', 1]],
      list: {name: 'Moment', max: 4, form: 3, fields: [['title', 'title', 'text'], ['text', 'story', 'long'], ['photo', 'photo', 'photo']]}},
    {id: 'events', title: 'Functions', fields: [['heading', 'Functions heading', 'text', 1]],
      list: {name: 'Function', max: 7, form: 5, fields: [['name', 'name', 'text'], ['date', 'date', 'date'], ['time', 'time', 'text'], ['place', 'place', 'text'], ['map', 'Google Maps link', 'text'], ['note', 'note', 'long'], ['art', 'picture', 'art']]}},
    {id: 'countdown', title: 'Countdown and calendar', fields: [['heading', 'Countdown heading', 'text', 1]]},
    {id: 'venue', title: 'Venue and travel', fields: [
      ['heading', 'Venue heading', 'text', 1], ['name', 'Hall name', 'text'], ['address', 'Hall address', 'long'], ['map', 'Hall Google Maps link', 'text'],
      ['train', 'Nearest railway station', 'long'], ['bus', 'Nearest bus stand', 'long'], ['air', 'Nearest airport', 'long'], ['parking', 'Parking', 'long'], ['stay', 'Rooms for guests', 'long'], ['photo', 'Photo of the hall', 'photo']]},
    {id: 'feast', title: 'Wedding feast', fields: [['heading', 'Feast heading', 'text', 1], ['text', 'Feast message', 'long', 1]],
      list: {name: 'Meal', max: 4, form: 3, fields: [['title', 'name and time', 'text'], ['text', 'dishes', 'long']]}},
    {id: 'wear', title: 'What to wear', fields: [['heading', 'Dress heading', 'text', 1], ['text', 'Dress message', 'long', 1]],
      list: {name: 'Dress code', max: 5, form: 3, fields: [['name', 'function', 'text'], ['text', 'colours in words', 'text'], ['c1', 'colour 1', 'color'], ['c2', 'colour 2', 'color'], ['c3', 'colour 3', 'color']]}},
    {id: 'gallery', title: 'Photos', fields: [['heading', 'Photos heading', 'text', 1]],
      list: {name: 'Photo', max: 12, form: 0, fields: [['photo', 'photo', 'photo'], ['text', 'caption', 'text']]}},
    {id: 'live', title: 'Watch live', fields: [['heading', 'Live heading', 'text', 1], ['text', 'Live message', 'long', 1], ['link', 'Live video link', 'text']]},
    {id: 'info', title: 'Good to know', fields: [['heading', 'Good to know heading', 'text', 1]],
      list: {name: 'Note', max: 8, form: 4, fields: [['title', 'question', 'text'], ['text', 'answer', 'long']]}},
    {id: 'gifts', title: 'Gifts', fields: [['heading', 'Gifts heading', 'text', 1], ['text', 'Gifts message', 'long']]},
    {id: 'rsvp', title: 'RSVP on WhatsApp', fields: [['heading', 'RSVP heading', 'text', 1], ['text', 'RSVP message', 'long', 1], ['phone', 'WhatsApp number for replies', 'text'], ['by', 'Reply before (date)', 'date']]},
    {id: 'contact', title: 'Family contacts', fields: [['heading', 'Contacts heading', 'text', 1]],
      list: {name: 'Contact', max: 6, form: 4, fields: [['name', 'name', 'text'], ['role', 'relation', 'text'], ['phone', 'phone', 'text']]}},
    {id: 'bye', title: 'Closing scene', fields: [['heading', 'Closing line', 'text', 1], ['text', 'Closing message', 'long', 1], ['tag', 'Hashtag', 'text']]}
  ],
  sample: {
    show: {live: false, gifts: false, rsvp: false},
    couple: {one: 'Nila', two: 'Kavin', top: 'With our families’ blessings', bottom: 'are getting married', intro: 'Join us for the wedding on', date: '2027-03-12', time: 'Muhurtham, 9:00 to 10:30 am', place: 'Thamarai Mahal, Coimbatore', music: ''},
    families: {bless: 'With the blessings of Sri Vinayagar', message: 'With joy in our hearts, we invite you and your family to the wedding of our children. Please come and bless them.',
      brideName: 'Nila Senthil', brideParents: 'Thiru. Senthil Kumar\nThirumathi. Kavitha Senthil', brideMore: 'Granddaughter of Thiru. Ramasamy and Thirumathi. Saroja, Pollachi',
      groomName: 'Kavin Prakash', groomParents: 'Thiru. Prakash Raj\nThirumathi. Meena Prakash', groomMore: 'Grandson of Thiru. Velusamy and Thirumathi. Kamala, Erode'},
    story: {heading: 'How we got here', items: [
      {title: 'We met', text: 'Two seats left on the evening bus to Coimbatore, and we took both.', photo: ''},
      {title: 'We said yes', text: 'One long walk at Marudhamalai, one nervous question, one quick answer.', photo: ''},
      {title: 'Our families met', text: 'Filter coffee, twelve cousins and a date fixed before lunch.', photo: ''}]},
    events: {heading: 'Come for every function', items: [
      {name: 'Nalangu', date: '2027-03-10', time: '10:00 am onwards', place: 'Bride’s home, Race Course', map: '', note: 'Turmeric will fly. Wear something you can wash.', art: 'haldi'},
      {name: 'Mehendi', date: '2027-03-10', time: '4:00 pm onwards', place: 'Bride’s home, Race Course', map: '', note: 'Henna, chaat and old songs.', art: 'mehendi'},
      {name: 'Sangeet', date: '2027-03-11', time: '11:00 am onwards', place: 'Thamarai Mahal, lawn', map: '', note: 'Both families dance. Yours can too.', art: 'music'},
      {name: 'Reception', date: '2027-03-11', time: '6:30 pm onwards', place: 'Thamarai Mahal, main hall', map: '', note: 'Dinner from 7:30 pm.', art: 'reception'},
      {name: 'Muhurtham', date: '2027-03-12', time: '9:00 to 10:30 am', place: 'Thamarai Mahal, main hall', map: '', note: 'Breakfast from 7:00 am, wedding lunch after.', art: 'wedding'}]},
    countdown: {heading: 'Days to go'},
    venue: {heading: 'Find your way', name: 'Thamarai Mahal', address: '12 Lotus Garden Road,\nCoimbatore, Tamil Nadu', map: '', train: 'Coimbatore Junction, 20 minutes by road', bus: 'Gandhipuram bus stand, 15 minutes by road', air: 'Coimbatore International Airport, 35 minutes by road', parking: 'Free parking inside the hall for 150 cars', stay: 'Rooms are kept for guests from outside Coimbatore. Call us and we will book one for you.', photo: ''},
    feast: {heading: 'Eat well, please', text: 'A full vegetarian meal on a banana leaf. Come hungry and stay for payasam.', items: [
      {title: 'Reception dinner, 7:30 pm', text: 'Idiyappam, parotta, vegetable kurma, bisi bele bath, curd rice, gulab jamun'},
      {title: 'Wedding breakfast, 7:00 am', text: 'Ghee pongal, idli, medu vadai, sambar, three chutneys, kesari, filter coffee'},
      {title: 'Wedding lunch, 11:30 am', text: 'Rice, sambar, rasam, kootu, poriyal, avial, appalam, vadai, payasam'}]},
    wear: {heading: 'Colours to wear', text: 'Only if you like. Come in whatever makes you happy.', items: [
      {name: 'Nalangu', text: 'Turmeric yellow and leaf green', c1: '#FFC21F', c2: '#FF9A1F', c3: '#4FAE5B'},
      {name: 'Reception', text: 'Lilac, violet and silver', c1: '#B596EC', c2: '#7A58C8', c3: '#D9DCE6'},
      {name: 'Muhurtham', text: 'Kanchipuram reds, rose and gold', c1: '#C2185B', c2: '#E8453C', c3: '#E9A83A'}]},
    gallery: {heading: 'The two of us', items: [{photo: '', text: 'Engagement day'}, {photo: '', text: 'First Pongal together'}, {photo: '', text: 'Ooty, in the rain'}, {photo: '', text: 'With both families'}]},
    live: {heading: 'Watch it live', text: 'Far away? Join us online from 8:45 am on the wedding day.', link: ''},
    info: {heading: 'Good to know', items: [
      {title: 'Can we bring the children?', text: 'Yes, please do. There is a play corner next to the dining hall.'},
      {title: 'Is there a place to rest?', text: 'Yes. The family room on the ground floor is open for elders and mothers with babies.'},
      {title: 'Is the hall easy for wheelchairs?', text: 'Yes. Use the ramp near the car park. The dining hall is on the ground floor.'}]},
    gifts: {heading: 'About gifts', text: 'Your presence is the best gift. No boxed gifts, please.'},
    rsvp: {heading: 'Will you come?', text: 'Tell us so we can keep a leaf ready for you.', phone: '+91 00000 00000', by: '2027-03-01'},
    contact: {heading: 'Call us any time', items: [
      {name: 'Senthil Kumar', role: 'Father of the bride', phone: '+91 00000 00000'}, {name: 'Prakash Raj', role: 'Father of the groom', phone: '+91 00000 00000'}]},
    bye: {heading: 'With love,', text: 'We can’t wait to see you.', tag: '#NilaKavin2027'}
  }
};
