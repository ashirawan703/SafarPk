You are improving an existing app. The app is a 
Pakistani public bus tracking system.

CHANGE 1 — APP NAME & BRANDING
Change every instance of "KarachiTransit" to "SafarPK"
- Navbar logo text: SafarPK
- Login page: "Welcome back to SafarPK"
- Signup page: "Join SafarPK"
- Footer copyright: "© 2025 SafarPK"
- Browser tab title: SafarPK
- Admin dashboard header: SafarPK
- Driver panel header: SafarPK
- All notification text mentioning app name

CHANGE 2 — HERO SECTION UPDATE
Keep "Never Miss Your Bus Again." as main headline
Keep all stats: 15K+ Daily Users, 68 Active Routes, 98% On-Time Rate
Only change app name references to SafarPK

CHANGE 3 — URDU / ENGLISH LANGUAGE TOGGLE
Add [ EN | اردو ] pill toggle in navbar top right.
When اردو selected, translate EVERY text in app:

NAVBAR:
"Login" → "لاگ ان"
"Get Started" → "شروع کریں"
"Dashboard" → "ڈیش بورڈ"
"Find Routes" → "روٹ ڈھونڈیں"
"Live Tracking" → "لائیو ٹریکنگ"

HERO SECTION:
"Never Miss Your Bus Again." → "اپنی بس کبھی مت چھوڑیں"
"Real-time bus tracking for Karachi. Find routes, 
track buses live, and get arrival alerts — right 
from your browser." 
→ "کراچی کی بسوں کو لائیو ٹریک کریں۔ روٹ ڈھونڈیں، 
بس آنے کا وقت جانیں — براہ راست اپنے براؤزر سے۔"
"Start Tracking Free" → "مفت ٹریکنگ شروع کریں"
"Sign In" → "داخل ہوں"
"Live tracking active — 5 buses online" 
→ "لائیو ٹریکنگ فعال — 5 بسیں آن لائن"
"Daily Users" → "روزانہ صارفین"
"Active Routes" → "فعال روٹس"
"On-Time Rate" → "وقت پر آمد"

PASSENGER DASHBOARD:
"Where do you want to go?" → "کہاں جانا ہے؟"
"Track Bus" → "بس ٹریک کریں"
"Empty" → "خالی"
"Medium" → "درمیانہ رش"
"Full" → "بھری ہوئی"
"Notifications" → "اطلاعات"
"View all routes" → "تمام روٹ دیکھیں"
"LIVE" → "لائیو"

ROUTE FINDER:
"Find Your Route" → "اپنا روٹ ڈھونڈیں"
"From — Apni jagah" → "سے — اپنی جگہ"
"To — Kahan jana hai?" → "تک — کہاں جانا ہے؟"
"Route Dhundho" → "روٹ ڈھونڈیں"
"Popular Stops" → "مشہور اسٹاپ"

LIVE TRACKING:
"Bus arriving in X min" → "بس X منٹ میں آئے گی"
"km away" → "کلومیٹر دور"
"stops remaining" → "اسٹاپ باقی ہیں"

NOTIFICATIONS:
"Mark all read" → "سب پڑھا ہوا نشان کریں"
"Clear all" → "سب صاف کریں"
"Unread" → "نہ پڑھے"
"min ago" → "منٹ پہلے"
"hr ago" → "گھنٹہ پہلے"
"Yesterday" → "کل"

DRIVER PANEL:
"Driver Panel" → "ڈرائیور پینل"
"Apna Route Select Karo" → "اپنا روٹ منتخب کریں"
"START TRIP" → "سفر شروع کریں"
"END TRIP" → "سفر ختم کریں"
"Quick Reply" → "فوری جواب"
"5 min mein" → "5 منٹ میں"
"Bus full" → "بس بھری ہوئی ہے"
"Traffic hai" → "ٹریفک ہے"
"Location" → "مقام"

ADMIN DASHBOARD:
"Dashboard Overview" → "ڈیش بورڈ کا جائزہ"
"Active Buses" → "فعال بسیں"
"Total Routes" → "کل روٹس"
"Passengers Today" → "آج کے مسافر"
"Drivers Online" → "آن لائن ڈرائیور"
"Routes Management" → "روٹس کا انتظام"
"Add Route" → "روٹ شامل کریں"
"On Duty" → "ڈیوٹی پر"

LOGIN PAGE:
"Welcome back to KarachiTransit" 
→ "دوبارہ خوش آمدید — SafarPK"
"Sign in" → "داخل ہوں"
"Email Address" → "ای میل"
"Password" → "پاس ورڈ"
"Forgot password?" → "پاس ورڈ بھول گئے؟"
"Quick Demo Login" → "فوری ڈیمو لاگ ان"

Use Noto Nastaliq Urdu Google Font for all Urdu text.
Text alignment: right-to-left when Urdu is selected.
Save language preference in localStorage.

CHANGE 4 — DARK MODE
Add moon/sun icon toggle in navbar.
Dark mode colors:
- Background: #0F172A
- Cards: #1E293B
- Text: #F1F5F9
- Borders: #334155
- Keep #2ECC71 green and #F39C12 amber
- Keep #1B4F72 for buttons
Smooth transition. Save in localStorage.

CHANGE 5 — REALISTIC FARES
Update all fares:
- Mini Bus: PKR 80-120
- Green Bus: PKR 100-150
- Red Bus BRT: PKR 120-180
- Pink Bus: PKR 80-120
- AC Bus: PKR 150-250

CHANGE 6 — MAP IMPROVEMENT
Make map look like real city:
- Light grey road network background
- White road lines
- Karachi area labels: Saddar, Clifton, DHA,
  Gulshan-e-Iqbal, Korangi, Landhi, 
  North Karachi, Malir, Orangi, Nazimabad,
  Liaquatabad, Bahria Town
- Solid colored route lines on roads
- Small circle stop pins on routes
- Bus icon: colored circle with number,
  subtle pulse animation
- Floating bottom card on Live Tracking:
  "Bus X min mein aa rahi hai — Y km door"
  with green progress bar

CHANGE 7 — DRIVER QUICK REPLY → PASSENGER NOTIFICATION
When driver taps any quick reply button,
passenger receives notification:
"5 min mein" tap → passenger notification:
"ڈرائیور نے بتایا: 5 منٹ میں پہنچ رہے ہیں"
"Bus full" tap → passenger notification:
"ڈرائیور نے بتایا: بس بھری ہوئی ہے، اگلی بس لیں"
"Traffic hai" tap → passenger notification:
"ڈرائیور نے بتایا: ٹریفک کی وجہ سے تاخیر ہے"

CHANGE 8 — CROWD INDICATOR
On all bus cards:
🟢 خالی — Seats available
🟡 درمیانہ رش — Getting full  
🔴 بھری ہوئی — No seats

Make dots bigger, label clearly visible.

IMPORTANT RULES:
- Do NOT change landing page design
- Do NOT change login page layout
- Do NOT change admin dashboard layout
- Do NOT change notifications page layout
- Do NOT add any chat screen
- Quick reply templates ONLY — no real chat
- All Urdu must be proper Urdu script
- No Hindi words anywhere in the app
- "رش" for crowd, NOT "بھیڑ" or "भीड़"