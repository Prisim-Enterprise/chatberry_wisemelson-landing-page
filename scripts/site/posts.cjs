// Blog posts and comparison pages. build.cjs passes in the shared links.
//   Blog posts:       /blog/<slug>/    (newest first in the list below is not required; build.cjs sorts by date)
//   Comparison pages: /compare/<slug>/
// seoTitle: shown in Google, " | Chatberry" is added (keep it to 48 characters or fewer).
// desc: 140–160 characters.
module.exports = ({ APP, DEMO, WA }) => {
  const posts = [];
  const compare = [];
  const meta = 'https://developers.facebook.com/docs/whatsapp/pricing';

  /* ------------------------------------------------------------------ pricing */
  posts.push({
    slug: 'whatsapp-business-api-pricing-india', date: '2026-12-05', dateH: '5 Dec 2026', read: '7 min read',
    title: 'WhatsApp Business API pricing in India, explained',
    seoTitle: 'WhatsApp Business API Pricing in India (2026)',
    desc: 'How WhatsApp Business API pricing works in India: per-message charges, marketing vs utility rates, free service replies, GST, and a worked monthly example.',
    body: `
<p class="lead">The WhatsApp Business API is not free, but it is also much cheaper than most people expect. You pay Meta for certain messages, plus a platform for the software you use to send them. Here is how each part works for Indian businesses.</p>
<h2 id="two-parts">Two parts to your bill</h2>
<p>Every business on the WhatsApp Business Platform pays for two things:</p>
<ul>
<li><b>Meta’s message charges.</b> Meta charges for template messages your business sends, by category and by the recipient’s country.</li>
<li><b>Your platform plan.</b> The software you use, such as Chatberry, for the inbox, chatbot, CRM, campaigns and automation.</li>
</ul>
<p>GST applies on top. Keep both parts in mind when you compare providers: a low platform price with high markups on messages can cost more than it looks.</p>
<h2 id="per-message">Meta charges per message</h2>
<p>Since 1 July 2025, Meta charges per delivered template message instead of per 24-hour conversation. A template is a message format that WhatsApp has approved in advance, and you need one whenever <em>you</em> start the conversation. Each template belongs to a category:</p>
<div class="tbl"><table>
<thead><tr><th>Category</th><th>Used for</th><th>Charged?</th></tr></thead>
<tbody>
<tr><td>Marketing</td><td>Offers, launches, festival greetings, re-engagement</td><td>Yes, the highest rate</td></tr>
<tr><td>Utility</td><td>Order updates, booking confirmations, payment reminders</td><td>Yes, low rate. Free inside an open service window</td></tr>
<tr><td>Authentication</td><td>One-time passwords</td><td>Yes, low rate</td></tr>
<tr><td>Service</td><td>Your replies after a customer messages you</td><td>Free</td></tr>
</tbody></table></div>
<h2 id="india-rates">India rates in 2026</h2>
<p>Meta publishes a rate card for each country and updates it from time to time. For recipients in India, the rates reported for 2026 are roughly:</p>
<div class="tbl"><table>
<thead><tr><th>Category</th><th>Approximate rate per message</th></tr></thead>
<tbody>
<tr><td>Marketing</td><td>about ₹0.86</td></tr>
<tr><td>Utility</td><td>about ₹0.12</td></tr>
<tr><td>Authentication</td><td>about ₹0.12</td></tr>
</tbody></table></div>
<p>These are Meta’s charges before GST and before any platform fees. Utility and authentication messages also get volume discounts at high monthly volumes. Always check the current figures on <a href="${meta}" target="_blank" rel="noopener">Meta’s pricing page</a> before you plan a large campaign.</p>
<h2 id="free">What is free</h2>
<ul>
<li><b>Replies inside the customer service window.</b> When a customer messages you, a 24-hour window opens. Your replies in that window are free, as many as you need.</li>
<li><b>Utility templates inside that window.</b> An order update sent while the window is open is not charged.</li>
<li><b>Click-to-WhatsApp ads.</b> When someone starts a chat from a Click-to-WhatsApp ad or your Facebook Page button, messages in the next 72 hours are free.</li>
</ul>
<p>This is why a good setup encourages customers to message you first: a QR code at your shop, a WhatsApp button on your website or a Click-to-WhatsApp ad all open free windows.</p>
<h2 id="example">A worked monthly example</h2>
<p>A Bengaluru real estate developer sends, in one month:</p>
<ul>
<li>10,000 marketing messages for a project launch</li>
<li>5,000 utility messages for site-visit confirmations and reminders</li>
<li>Unlimited replies to buyers who message first</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Item</th><th>Calculation</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Marketing</td><td>10,000 × ₹0.86</td><td>₹8,600</td></tr>
<tr><td>Utility</td><td>5,000 × ₹0.12</td><td>₹600</td></tr>
<tr><td>Service replies</td><td>Inside the 24-hour window</td><td>₹0</td></tr>
<tr><td>GST at 18%</td><td>on ₹9,200</td><td>₹1,656</td></tr>
<tr><td><b>Meta charges</b></td><td></td><td><b>about ₹10,856</b></td></tr>
</tbody></table></div>
<p>Add your platform plan to this. If even a handful of those 10,000 messages turn into site visits, the cost per visit is far below most ad channels.</p>
<h2 id="save">Five ways to spend less</h2>
<ol>
<li><b>Send marketing to the right people only.</b> Segment by interest and past behaviour. Fewer, better messages cost less and get blocked less.</li>
<li><b>Use utility templates for real updates.</b> Confirmations and reminders cost a fraction of marketing messages. Do not dress offers up as updates: Meta re-categorises them.</li>
<li><b>Get customers to message first.</b> QR codes, website buttons and Click-to-WhatsApp ads open free windows.</li>
<li><b>Answer inside the window.</b> An AI chatbot that replies in seconds keeps conversations in the free service window.</li>
<li><b>Ask how your provider charges for messages.</b> Some pass on Meta’s rate, others add a markup per message.</li>
</ol>
<h2 id="next">Get a quote for your volume</h2>
<p>Tell us roughly how many messages you send each month and what they are for, and we will show you what you would pay. <a href="${DEMO}">Message us on WhatsApp</a> or <a href="${APP}">start with Chatberry for free</a>. You can also read <a href="/blog/getting-started-with-whatsapp-automation/">what to automate first</a>.</p>`,
  });

  /* ------------------------------------------------------------------ real estate */
  posts.push({
    slug: 'whatsapp-for-real-estate', date: '2026-12-05', dateH: '5 Dec 2026', read: '6 min read',
    title: 'How real estate teams use WhatsApp to get more site visits',
    seoTitle: 'WhatsApp for Real Estate: A Practical Guide',
    desc: 'A practical WhatsApp playbook for builders and brokers: instant replies to property enquiries, buyer qualification, site-visit booking and follow-ups.',
    body: `
<p class="lead">Property buyers enquire with several projects at once, usually in the evening. The developer who replies first, with the right brochure and a clear next step, gets the site visit. WhatsApp is where that race is won.</p>
<h2 id="why">Why WhatsApp works for property sales</h2>
<p>Buyers already use WhatsApp to share listings with family, ask about loans and plan visits. It handles brochures, floor plans, videos and location pins in one thread, and messages are read far more often than emails. The problem is not the channel. It is that most sales teams run it from personal phones, with no record and no follow-up system.</p>
<h2 id="first-reply">Step 1: reply in seconds, at any hour</h2>
<p>Every enquiry, from portals, ads, your website or a hoarding QR code, should get a WhatsApp reply within a minute. A good first message:</p>
<ul>
<li>Thanks the buyer and names the project they asked about.</li>
<li>Sends the brochure, price range and location pin.</li>
<li>Asks one easy question, such as “Are you looking for a 2BHK or 3BHK?”</li>
</ul>
<p>An AI chatbot trained on your project details can do this at 11 pm on a Sunday, which is exactly when many enquiries arrive.</p>
<h2 id="qualify">Step 2: qualify before your team calls</h2>
<p>Instead of calling every lead cold, let the chat collect the basics: configuration, budget range, preferred location, timeline and whether they need a home loan. Tag buyers as hot, warm or cold. Your sales team starts each day with the hot list.</p>
<div class="tbl"><table>
<thead><tr><th>Question</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Configuration (2BHK, 3BHK, villa, plot)</td><td>Send the right floor plans</td></tr>
<tr><td>Budget range</td><td>Match to inventory and payment plans</td></tr>
<tr><td>Timeline</td><td>Separates buyers from browsers</td></tr>
<tr><td>Home loan needed?</td><td>Bring in your loan partner early</td></tr>
</tbody></table></div>
<h2 id="visits">Step 3: book the site visit in the chat</h2>
<p>Offer two or three slots directly in WhatsApp. Once booked, send a confirmation with the location pin, a reminder the day before and another two hours before. Reminders are utility messages, which cost a fraction of marketing messages and noticeably reduce no-shows.</p>
<h2 id="follow-up">Step 4: follow up after the visit</h2>
<p>Most bookings happen after the second or third conversation. Set up a short journey for visitors who did not book: a thank-you message the same day, a payment-plan summary a few days later, and news about construction progress or a new tower later on. Hand the chat to a salesperson the moment the buyer replies.</p>
<h2 id="launch">Running a project launch on WhatsApp</h2>
<ul>
<li>Get your launch templates approved by Meta a week in advance.</li>
<li>Send the launch message only to buyers who showed interest in that location or budget.</li>
<li>Open a Click-to-WhatsApp ad campaign: conversations from ads are free for 72 hours.</li>
<li>Give the sales team a shared inbox so no enquiry depends on one person’s phone.</li>
</ul>
<h2 id="measure">What to measure</h2>
<p>Track four numbers: first reply time, percentage of enquiries qualified, site visits booked and site visits that actually happen. If visits are booked but not attended, improve your reminders. If enquiries are not qualifying, improve the first questions.</p>
<h2 id="next">Next step</h2>
<p>See how this works in Chatberry on our <a href="/industries/real-estate/">real estate page</a>, or, if you are in Bengaluru, on our <a href="/bangalore/whatsapp-chatbot-for-real-estate/">Bangalore real estate page</a>. When you are ready, <a href="${DEMO}">book a demo on WhatsApp</a>.</p>`,
  });

  /* ------------------------------------------------------------------ schools */
  posts.push({
    slug: 'whatsapp-for-schools', date: '2026-12-05', dateH: '5 Dec 2026', read: '6 min read',
    title: 'WhatsApp for schools: admissions, fees and parent updates',
    seoTitle: 'WhatsApp for Schools: Admissions and Parents',
    desc: 'How schools, colleges and coaching centres use WhatsApp for admission enquiries, fee reminders and parent updates, without overloading the front office.',
    body: `
<p class="lead">Parents expect quick answers on WhatsApp, especially during admission season. Schools that set it up properly answer more enquiries, collect fees faster and spend less time on phone calls.</p>
<h2 id="problem">The problem with personal numbers and groups</h2>
<p>Many schools run parent communication through a front-office phone and class groups. Messages get lost, teachers share personal numbers, nobody can see who replied to whom, and important circulars disappear under group chatter. The official WhatsApp Business API fixes this with one verified school number, a shared inbox for staff and messages sent to exactly the right parents.</p>
<h2 id="admissions">Admission enquiries</h2>
<p>During admission season, the same questions arrive hundreds of times: Are seats available? What are the fees? Which documents are needed? Is there a bus to my area? A chatbot can answer these instantly, at any hour:</p>
<ul>
<li>Share the prospectus and fee structure for the right grade or course.</li>
<li>Answer transport questions by area.</li>
<li>Open an application or enquiry form inside WhatsApp.</li>
<li>Book a campus visit and send a reminder.</li>
</ul>
<p>Every enquiry lands in an admission pipeline, so the admissions team can see how many enquiries became visits, applications and admissions.</p>
<h2 id="fees">Fee reminders that get paid</h2>
<p>Send scheduled reminders only to parents with pending fees, with the amount, due date and a payment link. A polite reminder on WhatsApp gets paid faster than a call, and staff no longer spend days on the phone. Fee reminders are utility messages, which are charged at a low rate.</p>
<h2 id="updates">Parent updates people actually read</h2>
<p>Group parents by grade, section or bus route and send each group only what matters to them: holidays, exam schedules, results, events and transport changes. Messages can be written in English, Kannada, Hindi or other languages, and parents do not need to have saved the school number to receive them.</p>
<h2 id="teachers">Teachers and the shared inbox</h2>
<p>When parents reply, the message goes to a shared inbox, not a personal phone. Roles control who sees what: a class teacher sees only their class, the office sees fee questions, and the principal can see everything. The school keeps a record of every conversation.</p>
<h2 id="calendar">A simple yearly calendar</h2>
<div class="tbl"><table>
<thead><tr><th>When</th><th>What to send</th></tr></thead>
<tbody>
<tr><td>Admission season</td><td>Instant enquiry replies, visit booking, application reminders</td></tr>
<tr><td>Start of term</td><td>Timetables, transport routes, uniform and book lists</td></tr>
<tr><td>Every fee cycle</td><td>Reminders with payment links, receipts</td></tr>
<tr><td>Exams</td><td>Schedules, results, parent-teacher meeting slots</td></tr>
<tr><td>Year round</td><td>Holidays, events, emergency notices</td></tr>
</tbody></table></div>
<h2 id="consent">Consent and good practice</h2>
<p>Only message parents who have shared their number with the school and agreed to receive updates, for example on the admission form. Keep marketing messages to a minimum and make it easy to reach a person.</p>
<h2 id="next">Next step</h2>
<p>See the details on our <a href="/industries/education/">education page</a>, or our <a href="/bangalore/whatsapp-for-schools-and-colleges/">page for Bengaluru schools and colleges</a>. Then <a href="${DEMO}">book a demo on WhatsApp</a>.</p>`,
  });

  /* ------------------------------------------------------------------ hospitality */
  posts.push({
    slug: 'whatsapp-for-hotels-and-restaurants', date: '2026-12-05', dateH: '5 Dec 2026', read: '6 min read',
    title: 'WhatsApp for hotels and restaurants: bookings, guests and reviews',
    seoTitle: 'WhatsApp for Hotels and Restaurants: A Guide',
    desc: 'How hotels and restaurants use WhatsApp to take bookings, send guest information automatically, collect Google reviews and bring past guests back.',
    body: `
<p class="lead">Guests already message hotels and restaurants on WhatsApp to ask about tables, rooms and timings. Set it up properly and that same chat takes the booking, sends the details and brings the guest back next month.</p>
<h2 id="bookings">Take bookings in the chat</h2>
<p>Add a WhatsApp button to your Google Business Profile, Instagram and website. When a guest messages, a chatbot can offer available slots or room types, confirm instantly and pass special requests to your team. You keep the guest’s details, and there is no commission to pay on a direct booking.</p>
<h2 id="guest-messages">Send guest information automatically</h2>
<ul>
<li><b>Restaurants:</b> booking confirmation, directions and parking on the day, and a reminder two hours before.</li>
<li><b>Hotels:</b> pre-arrival details, check-in time and ID requirements, Wi-Fi and breakfast timings on arrival, and check-out reminders.</li>
</ul>
<p>These are utility messages: low cost, high value and no staff time.</p>
<h2 id="peak">Handle peak hours</h2>
<p>During dinner service or a busy check-in, nobody has time to answer the phone. The chatbot answers common questions about menus, timings, outdoor seating, parking and pets, and hands anything unusual to a person through a shared inbox.</p>
<h2 id="reviews">Collect more Google reviews</h2>
<p>Send a short message after the visit or check-out asking how it went. Guests who reply positively get a direct link to your Google review page. Anyone unhappy goes straight to a manager, so you can fix the problem before it becomes a public review. More recent, positive reviews also help you show up in Google Maps searches.</p>
<h2 id="repeat">Bring guests back</h2>
<p>Most restaurants and hotels never contact a guest again after the first visit. With WhatsApp you can send, to guests who opted in:</p>
<ul>
<li>New menus and seasonal specials</li>
<li>Festival and weekend offers</li>
<li>Events, live music and private dining</li>
<li>Birthday and anniversary offers</li>
</ul>
<p>Segment by what guests booked or ordered before, and send less often but more relevantly.</p>
<h2 id="corporate">Corporate and group bookings</h2>
<p>Route corporate stays, banquets and large group enquiries to a separate team with its own follow-ups and quotes, so they are not lost among table bookings.</p>
<h2 id="measure">What to measure</h2>
<p>Track direct bookings from WhatsApp, no-show rate, number of new Google reviews and repeat visits from WhatsApp offers.</p>
<h2 id="next">Next step</h2>
<p>See our <a href="/industries/hospitality/">hospitality page</a> or the <a href="/bangalore/whatsapp-for-hotels-and-restaurants/">page for Bengaluru hotels and restaurants</a>, then <a href="${DEMO}">book a demo on WhatsApp</a>.</p>`,
  });

  /* ------------------------------------------------------------------ distribution */
  posts.push({
    slug: 'whatsapp-ordering-for-distributors', date: '2026-12-05', dateH: '5 Dec 2026', read: '6 min read',
    title: 'WhatsApp ordering for distributors and manufacturers',
    seoTitle: 'WhatsApp Ordering for Distributors: A Guide',
    desc: 'How manufacturers and distributors take dealer orders, share price lists, send payment reminders and coordinate field teams on WhatsApp.',
    body: `
<p class="lead">Dealers and retailers already order on WhatsApp, as messages, photos and voice notes to whichever salesperson they know. Put that in one system and you stop losing orders, chasing payments by phone and arguing over old price lists.</p>
<h2 id="problem">Where orders get lost today</h2>
<ul>
<li>Orders arrive on several salespeople’s phones and are typed up again by someone in the office.</li>
<li>Dealers order from an old price list and invoices are disputed.</li>
<li>Payment follow-ups depend on the accounts team calling one by one.</li>
<li>When a salesperson leaves, their dealer conversations leave with them.</li>
</ul>
<h2 id="catalogue">Share the right catalogue and price list</h2>
<p>Keep one current catalogue and price list in the system and send it on request or on a schedule. Different dealer groups, such as region, tier or distributor versus retailer, can each receive their own prices.</p>
<h2 id="orders">Take orders without retyping</h2>
<p>An order form inside WhatsApp lets dealers pick products and quantities and submit. The order goes straight to your team or your billing system through an export, API or webhook, and the dealer gets an instant confirmation with an order number.</p>
<h2 id="payments">Payment reminders</h2>
<p>Send scheduled reminders to dealers with dues, showing the invoice numbers, amounts and a payment link. Statements can go out monthly. Reminders are utility messages and are charged at a low rate.</p>
<h2 id="field">Coordinate the field team</h2>
<p>Assign each dealer to a salesperson, log visits and see every conversation in one shared inbox. Managers can see which dealers have not ordered recently and plan visits around them.</p>
<h2 id="language">Use your dealers’ language</h2>
<p>Templates and order messages can be written in Kannada, Hindi, English and other languages, so dealers across a state can order comfortably.</p>
<h2 id="rollout">A simple rollout plan</h2>
<ol>
<li>Start with your top 50 dealers and one product category.</li>
<li>Send them the WhatsApp ordering link and the current price list.</li>
<li>Add payment reminders once ordering works smoothly.</li>
<li>Bring in the rest of your dealers and categories.</li>
</ol>
<h2 id="measure">What to measure</h2>
<p>Track orders received on WhatsApp, time from order to confirmation, order errors, and days to collect payment.</p>
<h2 id="next">Next step</h2>
<p>See our <a href="/industries/manufacturing-distribution/">manufacturing and distribution page</a> or the <a href="/bangalore/whatsapp-for-distributors/">page for Bengaluru distributors</a>, then <a href="${DEMO}">book a demo on WhatsApp</a>.</p>`,
  });

  /* ------------------------------------------------------------------ comparisons */
  // Keep statements about other products general and factual. Their features and prices change.
  const vs = (c) => ({
    slug: 'chatberry-vs-' + c.key,
    title: `Chatberry vs ${c.name}`,
    seoTitle: `Chatberry vs ${c.name}: ${c.short}`,
    desc: c.desc,
    body: `
<p class="lead">${c.intro}</p>
<p class="note">Based on public information in December 2026. ${c.name} is a trademark of its owner, and Chatberry and Prisim are not affiliated with it. Features and prices change, so check ${c.name}’s own website for current details.</p>
<h2 id="same">What both give you</h2>
<p>Both are platforms for the official WhatsApp Business API. With either, you can expect:</p>
<ul>
<li>A verified business number on the WhatsApp Business API</li>
<li>A shared team inbox</li>
<li>Broadcast campaigns with approved templates</li>
<li>Chatbots and automated replies</li>
<li>Integrations with other business tools</li>
</ul>
<h2 id="different">Where Chatberry is different</h2>
<p>Chatberry is built as a full customer operating system around WhatsApp, not only a messaging tool:</p>
<ul>
<li><b>Customer OS.</b> A CRM you shape to your business, with custom records and a full view of every customer. <a href="/products/customer-os/">See Customer OS</a>.</li>
<li><b>AI agents.</b> Answer, qualify, book and hand over, trained on your own knowledge base. <a href="/products/ai-agents/">See AI agents</a>.</li>
<li><b>Webviews.</b> Forms, booking pages and mini-apps that open inside WhatsApp. <a href="/products/webviews/">See webviews</a>.</li>
<li><b>Ticketing, voice calling and team meetings</b> in the same workspace.</li>
<li><b>MCP.</b> Connect AI assistants to your Chatberry workspace. <a href="/products/mcp/">See MCP</a>.</li>
<li><b>A local team.</b> Prisim sets up, trains and supports you, with an office in Bengaluru. <a href="/whatsapp-business-api-bangalore/">Visit us</a>.</li>
</ul>
<h2 id="table">Side by side: what to check</h2>
<div class="tbl"><table>
<thead><tr><th>What to compare</th><th>Chatberry</th><th>Ask ${c.name}</th></tr></thead>
<tbody>
<tr><td>Official WhatsApp Business API</td><td>Yes</td><td>Yes</td></tr>
<tr><td>CRM with custom records</td><td>Yes, Customer OS</td><td>How customisable are records?</td></tr>
<tr><td>AI agents on your own documents</td><td>Yes</td><td>Which AI features are on your plan?</td></tr>
<tr><td>Forms and mini-apps inside WhatsApp</td><td>Yes, webviews</td><td>What can open inside the chat?</td></tr>
<tr><td>Ticketing and helpdesk</td><td>Yes</td><td>Is ticketing included?</td></tr>
<tr><td>Voice calling and AI voice agents</td><td>Yes</td><td>Is calling supported?</td></tr>
<tr><td>In-person setup and training</td><td>Yes, in Bengaluru; online across India</td><td>Who sets you up, and where?</td></tr>
<tr><td>Message charges</td><td>Ask us for a clear quote</td><td>Are Meta charges marked up per message?</td></tr>
</tbody></table></div>
<h2 id="choose-them">When ${c.name} may suit you better</h2>
<p>${c.them}</p>
<h2 id="choose-us">When Chatberry is the better fit</h2>
<ul>
<li>You want WhatsApp, CRM, AI, ticketing and team tools in one place instead of several subscriptions.</li>
<li>You need custom workflows or records shaped around how your business works.</li>
<li>You want a local team to set it up with you and train your staff.</li>
</ul>
<h2 id="switch">Switching to Chatberry</h2>
<p>You can usually keep your WhatsApp number. Export your contacts, then we help you move the number, recreate your templates and set up your flows. Read <a href="/blog/whatsapp-business-api-pricing-india/">how WhatsApp API pricing works</a> to compare costs fairly, then <a href="${DEMO}">book a demo on WhatsApp</a> or <a href="${APP}">start for free</a>.</p>`,
  });
  compare.push(vs({
    key: 'wati', name: 'Wati', short: 'Compare WhatsApp Tools',
    desc: 'Chatberry vs Wati compared: what both WhatsApp Business API platforms offer, where Chatberry differs with CRM, AI agents and local support, and how to choose.',
    intro: 'Wati is a well-known WhatsApp Business API platform with a shared team inbox, broadcasts, a chatbot builder and integrations, popular with small and mid-sized businesses. If you are comparing it with Chatberry, this page sets out what is the same, what is different and the questions worth asking.',
    them: 'If you only need a shared WhatsApp inbox and broadcasts, prefer a widely used self-serve tool with a large online help library, and do not need CRM, ticketing or custom workflows in the same place, Wati may be enough for you.',
  }));
  compare.push(vs({
    key: 'aisensy', name: 'AiSensy', short: 'Compare WhatsApp Tools',
    desc: 'Chatberry vs AiSensy compared: broadcasts and campaigns on both, plus where Chatberry adds CRM, AI agents, ticketing and local Bengaluru support.',
    intro: 'AiSensy is an Indian WhatsApp Business API platform known for broadcast campaigns, drip marketing and ready-made chatbot templates. If marketing broadcasts are your main need, both will do the job. The differences show up when you need more than campaigns.',
    them: 'If your main use is sending broadcast campaigns, you want ready-made chatbot templates to start quickly, and you do not need CRM, ticketing or custom records in the same workspace, AiSensy may suit you.',
  }));
  compare.push(vs({
    key: 'interakt', name: 'Interakt', short: 'Which One to Choose',
    desc: 'Chatberry vs Interakt compared: shared inbox and WhatsApp commerce on both, and where Chatberry adds a full CRM, AI agents, ticketing and local support.',
    intro: 'Interakt is a WhatsApp Business API platform from the Haptik group, often chosen by small businesses for its shared inbox, simple automation and WhatsApp catalogue features for online stores. Here is how it compares with Chatberry and how to decide.',
    them: 'If you run a small online store, mainly need a simple shared inbox, catalogue and order notifications, and want a straightforward self-serve setup, Interakt may be a good fit.',
  }));

  return { posts, compare };
};
