You are improving the existing SafarPK app.
Make ONLY these specific changes:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 1 — APP NAME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Change every "KarachiTransit" to "SafarPK"
everywhere in the app — navbar, login, signup,
footer, admin, driver panel, notifications,
browser tab title.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 2 — BUS TYPES (IMPORTANT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Remove Mini Bus completely from the app.

Keep only these 4 bus types:

1. RED BUS — Active ✅ (Live tracking ON)
   People's Bus Service — all real routes below

2. GREEN BUS — Coming Soon 🔜
   Show locked card with "Coming Soon" badge

3. PINK BUS — Coming Soon 🔜
   Women only — Show locked card with
   "Coming Soon" badge

4. EV BUS — Coming Soon 🔜
   Electric Vehicle Bus — Show locked card
   with "Coming Soon" badge
   Color: White with teal/green accent

On Landing Page Bus Types section:
- Red Bus card = fully colored, active, clickable
- Green/Pink/EV Bus cards = slightly greyed out
  with "Coming Soon" overlay badge
- This shows SafarPK is growing

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 3 — RED BUS REAL ROUTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Use ONLY these real Karachi PBS routes.
Remove all fake routes.

R-1: Model Colony → Tower (Dockyard)
Stops: Model Colony, Malir Halt, Nata Khan,
Drig Road, Karsaz, Nursery, FTC, Metropole,
Regal Chowk, Cantt Station, Tower

R-2: North Karachi → Landhi
Stops: North Karachi, New Karachi,
Orangi, Liaquatabad, Saddar, Landhi

R-3: UP More → Korangi (Shaan Chowrangi)
Stops: UP More, Nagan Chowrangi,
Sakhi Hasan, Nazimabad, Liaquatabad,
Civic Centre, National Stadium,
Karsaz, Nursery, FTC, Korangi

R-4: Power House Chowrangi → KPT Interchange
Stops: Power House Chowrangi, Nagan Chowrangi,
Nazimabad, Guru Mandir, Numaish,
Saddar, KPT Interchange

R-9: Gulshan-e-Hadeed → KPT Interchange
Stops: Gulshan-e-Hadeed, Steel Town,
Landhi, Korangi, Malir, Drigh Road,
Numaish, Saddar, KPT Interchange
Fare: PKR 100 (PKR 150 after Malir Halt)

R-10: Numaish Chowrangi → Ibrahim Hyderi
Stops: Numaish, Saddar, Tower,
KPT Interchange, Ibrahim Hyderi

R-12: Khokrapar → Lucky Star Saddar
Stops: Khokrapar, Quaidabad,
Korangi Crossing, Landhi, Saddar

R-8: Yusuf Goth → Tower
Stops: Yusuf Goth, Orangi Town,
North Karachi, Saddar, Tower

EV-3: Malir Cantt → Numaish
Stops: Malir Cantt, Johar Chowrangi,
Bahria University, Gulshan, Numaish
(Show this under EV Bus — Coming Soon)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 4 — REALISTIC FARES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Red Bus (PBS): PKR 100 flat fare
R-9 after Malir Halt: PKR 150
Pink Bus (when active): PKR 100
EV Bus (when active): PKR 150
Green Bus (when active): PKR 120

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 5 — LANGUAGE TOGGLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add [ EN | اردو ] pill toggle in navbar.
Use Noto Nastaliq Urdu Google Font.
RTL text direction when Urdu selected.
Save in localStorage.

Translate these when اردو selected:

"Never Miss Your Bus Again"
→ "اپنی بس کبھی مت چھوڑیں"

"Start Tracking Free" → "مفت ٹریکنگ شروع کریں"
"Sign In" → "داخل ہوں"
"Get Started" → "شروع کریں"
"Login" → "لاگ ان"
"Live tracking active — 5 buses online"
→ "لائیو ٹریکنگ فعال — 5 بسیں آن لائن"
"Daily Users" → "روزانہ صارفین"
"Active Routes" → "فعال روٹس"
"On-Time Rate" → "وقت پر آمد"
"Real-Time Tracking" → "لائیو ٹریکنگ"
"Smart Route Finder" → "روٹ ڈھونڈیں"
"Arrival Alerts" → "آمد کی اطلاع"
"How it works" → "یہ کیسے کام کرتا ہے"
"Search Your Route" → "اپنا روٹ تلاش کریں"
"Track in Real-Time" → "لائیو ٹریک کریں"
"Board and Travel" → "سوار ہوں اور سفر کریں"
"All Bus Types Covered" → "تمام بس اقسام"
"Coming Soon" → "جلد آ رہا ہے"
"Where do you want to go?" → "کہاں جانا ہے؟"
"Track Bus" → "بس ٹریک کریں"
"Empty" → "خالی"
"Medium" → "درمیانہ رش"
"Full" → "بھری ہوئی"
"Find Your Route" → "اپنا روٹ ڈھونڈیں"
"Route Dhundho" → "روٹ ڈھونڈیں"
"Popular Stops" → "مشہور اسٹاپ"
"Notifications" → "اطلاعات"
"Mark all read" → "سب پڑھا ہوا نشان کریں"
"Clear all" → "سب صاف کریں"
"Unread" → "نہ پڑھے"
"min ago" → "منٹ پہلے"
"hr ago" → "گھنٹہ پہلے"
"Yesterday" → "کل"
"Driver Panel" → "ڈرائیور پینل"
"START TRIP" → "سفر شروع کریں"
"END TRIP" → "سفر ختم کریں"
"Quick Reply" → "فوری جواب"
"5 min mein" → "5 منٹ میں"
"Bus full" → "بس بھری ہوئی ہے"
"Traffic hai" → "ٹریفک ہے"
"Dashboard Overview" → "ڈیش بورڈ کا جائزہ"
"Active Buses" → "فعال بسیں"
"Total Routes" → "کل روٹس"
"Passengers Today" → "آج کے مسافر"
"Drivers Online" → "آن لائن ڈرائیور"
"Sign in" → "داخل ہوں"
"Email Address" → "ای میل"
"Password" → "پاس ورڈ"
"Forgot password?" → "پاس ورڈ بھول گئے؟"
"Welcome back to SafarPK"
→ "دوبارہ خوش آمدید — SafarPK"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 6 — DARK MODE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add moon/sun icon in navbar.
Dark mode: Background #0F172A,
Cards #1E293B, Text #F1F5F9,
Borders #334155.
Keep #2ECC71, #F39C12, #1B4F72 same.
Smooth transition. Save in localStorage.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 7 — MAP IMPROVEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Make map look like real Karachi city:
- Light grey road network background
- White road lines
- Show these area names clearly:
  Saddar, Clifton, DHA, Gulshan-e-Iqbal,
  Korangi, Landhi, North Karachi, Malir,
  Orangi, Nazimabad, Liaquatabad,
  Model Colony, Steel Town, Ibrahim Hyderi
- Red Bus route lines in RED color on roads
- Stop pins as small red circles on route
- Moving bus: red circle with route number
  inside (R-1, R-2 etc) with pulse animation
- Bottom floating card on Live Tracking:
  "بس X منٹ میں آئے گی — Y km دور"
  with green progress bar

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 8 — CROWD INDICATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
On all bus cards:
🟢 خالی — Seats available
🟡 درمیانہ رش — Getting full
🔴 بھری ہوئی — No seats
Make dots bigger and clearly visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE 9 — DRIVER QUICK REPLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When driver taps quick reply, passenger
gets notification automatically:

"5 min mein" tap →
"ڈرائیور نے بتایا: 5 منٹ میں پہنچ رہے ہیں"

"Bus full" tap →
"ڈرائیور نے بتایا: بس بھری ہوئی ہے، اگلی بس لیں"

"Traffic hai" tap →
"ڈرائیور نے بتایا: ٹریفک کی وجہ سے تاخیر ہے"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STRICT RULES — DO NOT CHANGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Landing page design and layout
- Login page layout
- Admin dashboard layout
- Notifications page layout
- No chat screen — quick reply only
- No Hindi words anywhere
- "رش" for crowd, never "بھیڑ"
- Red Bus stays active only
- Green, Pink, EV = Coming Soon only