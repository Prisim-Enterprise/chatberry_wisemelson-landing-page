// Bengaluru pages: the city page and four industry pages for local search.
// Each page also shows the "Visit us" section with the office address (see OFFICE in build.cjs).
// Search titles and descriptions for these pages are in seo.cjs.
const P = {};

P['whatsapp-business-api-bangalore'] = {
  name: 'Bengaluru', local: true,
  h1: ['WhatsApp automation,', 'set up in Bengaluru.'],
  lede: 'Prisim’s Bengaluru team gets your business on the WhatsApp Business API, sets up your AI chatbot and CRM in Chatberry, and trains your staff. Meet us at our MSRE Road office or online.',
  vis: 'chat', v: [['in', 'Hi, do you have an office in Bangalore?'], ['out', 'Yes! We’re on MSRE Road. Want to drop by for a demo?'], ['in', 'Saturday 11 am?'], ['out', 'Booked ✓ See you then!']],
  stmt: 'Most Bengaluru businesses already sell on WhatsApp, but from one phone and one person’s memory. We move that onto the official API, so every enquiry is answered, assigned and followed up, even after office hours.',
  pains: [
    ['Enquiries pile up after hours', 'Leads from ads, portals and your website arrive at night and on weekends, and by Monday they have spoken to someone else.'],
    ['One phone, many people', 'Sales and support share a personal WhatsApp number, nobody knows who replied, and chats are lost when someone leaves.'],
    ['Numbers getting blocked', 'Bulk messages from the normal WhatsApp app get reported and banned. The official API with approved templates avoids this.'],
    ['Support that is far away', 'Most WhatsApp tools offer email tickets only. You want someone in your city who can sit with your team.'],
  ],
  feats: [
    ['Official WhatsApp Business API', 'We help you register your number, verify your business with Meta and get approved message templates.'],
    ['AI chatbot that answers 24×7', 'Trained on your prices, FAQs and documents. It answers, qualifies and books, then hands over to your team.'],
    ['CRM and shared inbox', 'Every chat, lead and customer in one place, assigned to the right person, with follow-ups that do not slip.'],
    ['Set up and trained locally', 'Our Bengaluru team configures everything with you and trains your staff in person or online.'],
  ],
  steps: [
    ['Talk to us', 'Message us on WhatsApp or visit our MSRE Road office. We look at how your team handles chats today.'],
    ['Get approved', 'We guide you through Meta business verification, number registration and your first message templates.'],
    ['Go live', 'Chatbot, inbox, CRM and campaigns are set up in Chatberry, with templates in English, Kannada or Hindi.'],
    ['Grow', 'Training for your team, then ongoing help from the same local people as you add journeys and automations.'],
  ],
  uses: ['Real estate', 'Schools and colleges', 'Hotels and restaurants', 'Distributors', 'Clinics', 'Retail stores'],
  faq: [
    ['Where is your office in Bangalore?', 'Prisim is at 3rd floor, Ramachandra Arcade, No. 21, MSRE Road, Bengaluru 560054. Message us on WhatsApp before you come so the right person is there. It is a short drive from Yeshwanthpur, Malleshwaram and Peenya.'],
    ['Do you help us get the WhatsApp Business API?', 'Yes. We guide you through Meta business verification, connecting your number and getting your message templates approved. Meta makes the final approval decisions.'],
    ['Can we send messages in Kannada?', 'Yes. WhatsApp message templates can be written in Kannada, Hindi, English and other languages, and you can choose the language for each customer group.'],
    ['How much does it cost?', 'There are two parts: Meta’s per-message charges for template messages, and your Chatberry plan. Message us with your monthly volume and we will send a clear quote.'],
    ['Do you only work with businesses in Bangalore?', 'No. We set up businesses across India online. Bengaluru businesses can also meet the team in person for setup and training.'],
    ['Can we keep our existing WhatsApp number?', 'Usually yes. The number moves from the WhatsApp app to the API. We explain the steps and what changes before you switch.'],
  ],
  rel: ['bangalore/whatsapp-chatbot-for-real-estate', 'bangalore/whatsapp-for-schools-and-colleges', 'bangalore/whatsapp-for-distributors'],
};

P['bangalore/whatsapp-chatbot-for-real-estate'] = {
  name: 'Real Estate, Bengaluru', local: true,
  h1: ['More site visits', 'from every launch.'],
  lede: 'For Bengaluru builders, brokers and channel partners: answer every property enquiry on WhatsApp in seconds, qualify buyers and fill your site-visit calendar.',
  vis: 'leads',
  stmt: 'A buyer comparing projects on Sarjapur Road or in North Bengaluru enquires with five builders in one evening. The first one to reply with the right details usually gets the site visit.',
  pains: [
    ['Portal leads go cold', 'Leads from property portals and ads arrive in bursts during a launch, and the sales team cannot call them all the same day.'],
    ['Same questions, all day', 'Price, carpet area, possession date, loan options. Your team types the same answers again and again.'],
    ['Site visits that never happen', 'Buyers say yes to a Saturday visit, then forget. Nobody reminds them on Friday.'],
  ],
  feats: [
    ['Instant replies to every enquiry', 'The AI chatbot sends the brochure, price list and location pin the moment a buyer messages, day or night.'],
    ['Qualify by budget, BHK and location', 'Buyers are tagged hot, warm or cold, so your sales team calls the ready ones first.'],
    ['Site visits booked and reminded', 'Buyers pick a slot in the chat and get reminders before the visit, with directions to the project.'],
    ['Follow-ups after the visit', 'Automatic messages for offers, payment plans and new towers keep the conversation going until booking.'],
  ],
  steps: [['Connect your lead sources', 'Ads, property portals, your website and your WhatsApp number all flow into Chatberry.'], ['Let AI qualify', 'The chatbot asks the right questions and books visits.'], ['Sales closes', 'Your team gets hot buyers with full context and follows up until booking.']],
  uses: ['Builders and developers', 'Brokers', 'Channel partners', 'Plotted developments', 'Villa projects'],
  faq: [
    ['Can the chatbot share our brochure and floor plans?', 'Yes. It sends PDFs, images and location pins, or an interactive project page that buyers can browse inside WhatsApp.'],
    ['Can we capture leads from property portals?', 'Yes, where the portal can send leads by email, webhook or export. We set up the connection with you.'],
    ['Will it work for multiple projects?', 'Yes. Each project can have its own chatbot flow, brochure, sales team and campaign.'],
    ['Can buyers ask in Kannada or Hindi?', 'Message templates can be in Kannada, Hindi or English. We set up the chatbot’s answers in the languages your buyers use.'],
    ['Can you set it up before our launch?', 'Yes. Talk to us early. Meta template approval can take time, so we plan your launch messages in advance.'],
  ],
  rel: ['whatsapp-business-api-bangalore', 'industries/real-estate', 'solutions/ai-lead-qualification'],
};

P['bangalore/whatsapp-for-schools-and-colleges'] = {
  name: 'Education, Bengaluru', local: true,
  h1: ['Admissions answered,', 'parents informed.'],
  lede: 'For Bengaluru schools, colleges and coaching centres: answer admission enquiries instantly, share fee and transport details, and keep parents updated on WhatsApp.',
  vis: 'chat', v: [['in', 'Is Grade 1 admission open for next year?'], ['out', 'Yes! Here is the admission form and fee structure.'], ['in', 'Do you have a bus to Hebbal?'], ['out', 'Yes, route 4 covers Hebbal. Shall I book a campus visit?']],
  stmt: 'During admission season, parents across the city message several schools at once. Fast, clear answers about fees, transport and visits decide where they apply.',
  pains: [
    ['Admission season overload', 'The front office gets hundreds of the same questions about seats, fees and documents, often outside school hours.'],
    ['Circulars that are not read', 'Notices sent through broadcast lists and personal groups get lost, and parents call to ask again.'],
    ['Fee follow-ups take time', 'Staff spend days calling parents about pending fees one by one.'],
  ],
  feats: [
    ['Admission enquiries answered 24×7', 'The chatbot shares the prospectus, fee structure, transport routes and documents needed, and books campus visits.'],
    ['Enquiry to admission pipeline', 'Track every enquiry from first message to application and admission, by grade or course.'],
    ['Fee reminders and receipts', 'Scheduled reminders with payment links, sent only to parents with pending fees.'],
    ['Updates parents actually see', 'Holidays, exam schedules, results and events sent as official WhatsApp messages, by class or bus route.'],
  ],
  steps: [['Share your details', 'Prospectus, fees, routes and FAQs go into the chatbot’s knowledge.'], ['Go live for admissions', 'Enquiries from your website, ads and WhatsApp are answered and tracked.'], ['Run the year', 'Use the same number for fee reminders, circulars and parent support.']],
  uses: ['Schools', 'PU colleges', 'Degree colleges', 'Coaching centres', 'Preschools'],
  faq: [
    ['Can parents apply through WhatsApp?', 'Yes. An application form can open inside WhatsApp, and the details go straight into your admission pipeline.'],
    ['Can we send messages to one class only?', 'Yes. Group parents by grade, section, bus route or fee status and send each group only what concerns them.'],
    ['Can circulars be sent in Kannada?', 'Yes. Templates can be written in Kannada, English or Hindi, and you can choose the language for each group.'],
    ['Do parents need to save our number?', 'No. Official template messages reach parents who have shared their number with you, even if they have not saved yours.'],
    ['Can teachers reply to parents?', 'Yes, from a shared inbox with roles, so teachers see only their own classes and the school keeps a record.'],
  ],
  rel: ['whatsapp-business-api-bangalore', 'industries/education', 'solutions/lead-nurturing'],
};

P['bangalore/whatsapp-for-hotels-and-restaurants'] = {
  name: 'Hospitality, Bengaluru', local: true,
  h1: ['Bookings on WhatsApp,', 'guests who return.'],
  lede: 'For Bengaluru hotels, service apartments and restaurants: take table and room bookings on WhatsApp, send guest details automatically and bring diners back.',
  vis: 'chat', v: [['in', 'Table for 6 on Saturday, 8 pm?'], ['out', 'Yes! Indoor or rooftop?'], ['in', 'Rooftop please'], ['out', 'Booked ✓ We’ll send directions on Saturday.']],
  stmt: 'Weekend tables fill up fast and corporate guests book stays at short notice. The place that confirms on WhatsApp in seconds gets the booking.',
  pains: [
    ['Missed calls at peak hours', 'Phones ring during dinner service and staff cannot answer every booking request.'],
    ['Booking platforms take a cut', 'Commission on every reservation adds up, even for guests who already know you.'],
    ['Guests visit once', 'There is no easy way to invite last month’s guests back for a new menu or offer.'],
  ],
  feats: [
    ['Bookings in the chat', 'Guests book a table or room in WhatsApp and get an instant confirmation.'],
    ['Automatic guest messages', 'Directions, check-in details, Wi-Fi and menus sent at the right time, without staff typing them.'],
    ['Reviews and feedback', 'A short message after the visit asks for feedback and invites happy guests to leave a Google review.'],
    ['Offers that bring guests back', 'Send festival menus, weekday offers and events to past guests, grouped by what they ordered or booked.'],
  ],
  steps: [['Set up your menus and rooms', 'Booking options, timings and FAQs go into Chatberry.'], ['Take bookings', 'Guests book from your Instagram, Google listing or website straight into WhatsApp.'], ['Bring them back', 'Feedback, reviews and offers run automatically after each visit.']],
  uses: ['Restaurants', 'Cafés and pubs', 'Hotels', 'Service apartments', 'Banquet halls'],
  faq: [
    ['Can guests book from our Google listing?', 'Yes. Add your WhatsApp link to your Google Business Profile and Instagram, and bookings start in the chat.'],
    ['Can we collect Google reviews?', 'Yes. After a visit, guests get a message with a direct link to your Google review page.'],
    ['Can we handle corporate bookings?', 'Yes. Corporate enquiries can go to a separate team with their own follow-ups and quotes.'],
    ['Will it work with our POS or PMS?', 'Many systems can connect through APIs or webhooks. Tell us which one you use and we will check.'],
    ['Can we send offers to past guests?', 'Yes, to guests who agreed to receive messages from you, using approved marketing templates.'],
  ],
  rel: ['whatsapp-business-api-bangalore', 'industries/hospitality', 'products/campaigns'],
};

P['bangalore/whatsapp-for-distributors'] = {
  name: 'Distribution, Bengaluru', local: true,
  h1: ['Dealer orders', 'on WhatsApp.'],
  lede: 'For Bengaluru manufacturers, wholesalers and distributors: take dealer orders, share catalogues and price lists, and send payment reminders on WhatsApp across Karnataka.',
  vis: 'chat', v: [['in', 'Send this week’s price list'], ['out', 'Here it is. Want to place an order?'], ['in', '20 cartons of item 114'], ['out', 'Order #2291 confirmed ✓ Dispatch tomorrow.']],
  stmt: 'Your dealers already order on WhatsApp, as voice notes, photos and messages to whichever salesperson they know. Put that in one place and nothing gets missed.',
  pains: [
    ['Orders lost in chats', 'Orders arrive as messages to different salespeople and someone has to type them up again.'],
    ['Old price lists in circulation', 'Dealers order from a list you changed two weeks ago, and every invoice becomes an argument.'],
    ['Payment follow-ups', 'Your accounts team calls dealer after dealer about outstanding payments.'],
  ],
  feats: [
    ['Catalogue and price list in the chat', 'Dealers always get the current catalogue, prices and stock, by category or region.'],
    ['Orders captured, not retyped', 'Order forms inside WhatsApp send the order straight to your team or system.'],
    ['Payment reminders', 'Scheduled reminders with invoice details and payment links for dealers with dues.'],
    ['Field team coordination', 'Assign dealers to salespeople, track visits and see every conversation in one place.'],
  ],
  steps: [['Load your catalogue', 'Products, prices and dealer lists go into Chatberry.'], ['Take orders', 'Dealers order through WhatsApp forms and get instant confirmations.'], ['Collect payments', 'Reminders and statements go out automatically.']],
  uses: ['Manufacturers', 'Wholesalers', 'Distributors', 'FMCG', 'Building materials', 'Electrical and hardware'],
  faq: [
    ['Can dealers order in Kannada?', 'Yes. Order messages and templates can be in Kannada, English or Hindi.'],
    ['Can orders go into our billing software?', 'Many systems, including Tally-based setups, can connect through exports, APIs or webhooks. Tell us what you use.'],
    ['Can different dealers see different prices?', 'Yes. Group dealers by region or tier and send each group its own price list.'],
    ['Can we track our field sales team?', 'Yes. Assign dealers to salespeople, log visits and see every conversation.'],
    ['Do you support businesses outside Bengaluru?', 'Yes. Your dealers can be anywhere in India, and setup can be online.'],
  ],
  rel: ['whatsapp-business-api-bangalore', 'industries/manufacturing-distribution', 'products/webviews'],
};

P['whatsapp-business-api-yeshwanthpur'] = {
  name: 'Yeshwanthpur', local: true,
  h1: ['WhatsApp automation', 'near Yeshwanthpur.'],
  lede: 'Prisim’s office on MSRE Road is minutes from Yeshwanthpur. We set up the WhatsApp Business API, AI chatbots and CRM for businesses across North and West Bengaluru, with in-person demos and training.',
  vis: 'chat', v: [['in', 'Are you near Yeshwanthpur?'], ['out', 'Yes, we’re on MSRE Road, a short drive away.'], ['in', 'Can I see a demo tomorrow?'], ['out', 'Of course. 11 am works? ✓']],
  stmt: 'From Peenya’s factories to Yeshwanthpur’s traders and Malleshwaram’s shops, businesses in this part of the city already run on WhatsApp. We help them do it properly, with a local team that can sit with your staff.',
  pains: [
    ['Dealer and trader orders by message', 'Manufacturers and wholesalers get orders as WhatsApp messages and voice notes to different salespeople, and someone retypes them.'],
    ['Enquiries after shop hours', 'Customers message in the evening and on Sundays. By the time you reply, they have bought elsewhere.'],
    ['No one to set it up', 'Most WhatsApp tools are self-serve. You want someone nearby who can visit, explain and train your team.'],
  ],
  feats: [
    ['Official WhatsApp Business API', 'A verified business number, approved templates and no risk of bans from bulk messaging on the normal app.'],
    ['Orders, catalogues and payment reminders', 'Built for manufacturers, distributors and traders: price lists, order forms and dues reminders on WhatsApp.'],
    ['AI chatbot and shared inbox', 'Answers customers 24×7 and passes conversations to the right person in your team.'],
    ['Local setup and training', 'Meet us at our MSRE Road office, or we plan the setup with you and train your staff.'],
  ],
  steps: [['Visit or message us', 'Drop by our MSRE Road office or message us on WhatsApp.'], ['Get approved', 'We guide you through Meta verification and your first templates.'], ['Go live', 'Chatbot, inbox, CRM and campaigns set up in Chatberry, in English, Kannada or Hindi.'], ['Grow', 'Ongoing help from the same local team.']],
  uses: ['Manufacturers', 'Wholesalers and traders', 'Retail shops', 'Clinics', 'Colleges and coaching', 'Real estate'],
  faq: [
    ['How far is your office from Yeshwanthpur?', 'Our office is at 3rd floor, Ramachandra Arcade, No. 21, MSRE Road, Bengaluru 560054, a short drive from Yeshwanthpur. Message us before you visit so the right person is there.'],
    ['Do you work with businesses in Peenya and Malleshwaram?', 'Yes. We work with businesses across North and West Bengaluru, including Peenya, Malleshwaram, Rajajinagar, Mathikere and Jalahalli, and across India online.'],
    ['Can dealers and traders order on WhatsApp?', 'Yes. Send current price lists, take orders through forms inside WhatsApp and send payment reminders automatically.'],
    ['Can messages be in Kannada?', 'Yes. WhatsApp templates can be written in Kannada, Hindi or English, and you choose the language for each customer group.'],
    ['How much does it cost?', 'Meta charges per template message, plus your Chatberry plan. Read our pricing guide or message us with your volume for a quote.'],
  ],
  rel: ['whatsapp-business-api-bangalore', 'bangalore/whatsapp-for-distributors', 'industries/manufacturing-distribution'],
};

module.exports = P;
