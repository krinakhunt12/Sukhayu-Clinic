export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sukhayu.example",
  whatsapp: "https://wa.me/917940005225",
  name: "Sukhayu",
  suffix: "Clinic",
  tagline: "Healthy living for a long, happy life",
  phone: "+91 79 4000 5225",
  phoneHref: "tel:+917940005225",
  email: "care@sukhayu.example",
  address: "12 Ring Road Square, Satellite, Ahmedabad, Gujarat 380015",
  hours: [
    { days: "Monday - Thursday", time: "8.00 - 17.00" },
    { days: "Friday", time: "9.00 - 18.00" },
    { days: "Saturday", time: "9.00 - 14.00" },
    { days: "Sunday", time: "Emergency only" },
  ],
};

export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Facilities", href: "/facilities" },
      { label: "Services", href: "/services" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Departments", href: "/departments", children: "departments" as const },
  { label: "Doctors", href: "/doctors" },
  {
    label: "Patients",
    href: "/patient-info",
    children: [
      { label: "Patient Guide", href: "/patient-info" },
      { label: "Emergency Care", href: "/emergency" },
      { label: "Health Camps", href: "/events" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Timetable", href: "/timetable" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  {
    label: "Contact",
    href: "/contact",
    children: [
      { label: "Contact Us", href: "/contact" },
      { label: "Book Appointment", href: "/appointment" },
    ],
  },
];

export type Department = {
  slug: string;
  name: string;
  icon: string;
  short: string;
  description: string;
  services: string[];
  hue: number;
};

export const departments: Department[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    icon: "heart-pulse",
    short: "Heart health, diagnostics and long-term cardiac care.",
    description:
      "Our cardiology team provides preventive screening, advanced diagnostics and personalised treatment plans for heart and vascular conditions. From a first ECG to long-term rehabilitation, you are supported by one coordinated team.",
    services: ["ECG & Stress Test", "Echocardiography", "Holter Monitoring", "Hypertension Clinic", "Cardiac Rehabilitation"],
    hue: 205,
  },
  {
    slug: "neurology",
    name: "Neurology",
    icon: "brain",
    short: "Diagnosis and treatment of brain, spine and nerve disorders.",
    description:
      "We assess and treat headaches, epilepsy, stroke recovery, movement disorders and neuropathies using modern diagnostics and evidence-based therapy, with clear communication at every step.",
    services: ["EEG & EMG", "Migraine Clinic", "Stroke Follow-up", "Epilepsy Care", "Neuro-rehabilitation"],
    hue: 225,
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    icon: "baby",
    short: "Gentle, child-friendly care from newborn to teenage years.",
    description:
      "Our paediatricians combine warm bedside manner with thorough medical expertise. Well-baby visits, vaccinations, growth monitoring and acute illness care are all delivered in a calm, child-friendly space.",
    services: ["Well-baby Checkups", "Vaccination", "Growth & Nutrition", "Childhood Allergies", "Adolescent Health"],
    hue: 190,
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    icon: "bone",
    short: "Bone, joint and sports injury treatment and rehabilitation.",
    description:
      "From fractures and arthritis to sports injuries and posture problems, our orthopaedic specialists and physiotherapists help you move without pain again, with surgical and non-surgical options.",
    services: ["Fracture Care", "Joint Pain Clinic", "Sports Injury", "Physiotherapy", "Spine & Posture"],
    hue: 215,
  },
  {
    slug: "dentistry",
    name: "Dentistry",
    icon: "smile",
    short: "Preventive, restorative and cosmetic dental care.",
    description:
      "Routine cleanings, fillings, root canals, aligners and whitening - our dental team keeps your smile healthy with painless, modern techniques and clear treatment estimates.",
    services: ["Dental Checkup & Cleaning", "Root Canal", "Braces & Aligners", "Teeth Whitening", "Dental Implants"],
    hue: 180,
  },
  {
    slug: "gynecology",
    name: "Gynecology & Maternity",
    icon: "flower",
    short: "Women's health, pregnancy care and family birth center.",
    description:
      "From adolescent health to menopause, and from antenatal care to delivery and post-natal support, our family birth center offers leading care in a comfortable, nurturing setting.",
    services: ["Antenatal Care", "Delivery & Post-natal", "Fertility Counselling", "Ultrasound", "Menopause Clinic"],
    hue: 320,
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    icon: "sparkles",
    short: "Skin, hair and nail conditions treated with expertise.",
    description:
      "We treat acne, eczema, psoriasis, pigmentation, hair loss and more - combining medical dermatology with gentle cosmetic procedures tailored to your skin.",
    services: ["Acne & Scar Treatment", "Eczema & Psoriasis", "Hair Loss Clinic", "Laser Procedures", "Skin Allergy Testing"],
    hue: 30,
  },
  {
    slug: "laboratory",
    name: "Laboratory & Radiology",
    icon: "flask-conical",
    short: "Accurate in-house diagnostics with fast digital reports.",
    description:
      "Our NABL-standard laboratory and digital imaging suite deliver accurate results quickly. Most blood reports are available the same day and shared securely online.",
    services: ["Blood & Urine Tests", "Digital X-Ray", "Ultrasound", "Health Packages", "Home Sample Collection"],
    hue: 160,
  },
];

export type Doctor = {
  slug: string;
  name: string;
  role: string;
  dept: string;
  exp: number;
  bio: string;
  education: string[];
  languages: string[];
  hue: number;
  schedule: { day: string; time: string }[];
};

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const doctors: Doctor[] = [
  {
    slug: "dr-aarav-mehta",
    name: "Dr. Aarav Mehta",
    role: "Senior Cardiologist",
    dept: "cardiology",
    exp: 18,
    bio: "Dr. Mehta leads the cardiology department with a focus on preventive cardiology and hypertension management. He believes in explaining every test and treatment so patients feel in control of their heart health.",
    education: ["MBBS, B.J. Medical College", "MD Medicine, AIIMS Delhi", "DM Cardiology, SGPGI Lucknow"],
    languages: ["English", "Hindi", "Gujarati"],
    hue: 205,
    schedule: [
      { day: "Monday", time: "09:00 - 13:00" },
      { day: "Wednesday", time: "09:00 - 13:00" },
      { day: "Friday", time: "14:00 - 18:00" },
    ],
  },
  {
    slug: "dr-nisha-kapoor",
    name: "Dr. Nisha Kapoor",
    role: "Consultant Neurologist",
    dept: "neurology",
    exp: 12,
    bio: "Dr. Kapoor specialises in migraine, epilepsy and stroke recovery. Her patient-first approach pairs careful diagnostics with practical lifestyle guidance.",
    education: ["MBBS, Government Medical College Baroda", "MD Medicine, KEM Mumbai", "DM Neurology, NIMHANS"],
    languages: ["English", "Hindi", "Marathi"],
    hue: 225,
    schedule: [
      { day: "Tuesday", time: "10:00 - 14:00" },
      { day: "Thursday", time: "10:00 - 14:00" },
      { day: "Saturday", time: "09:00 - 12:00" },
    ],
  },
  {
    slug: "dr-riya-shah",
    name: "Dr. Riya Shah",
    role: "Consultant Pediatrician",
    dept: "pediatrics",
    exp: 10,
    bio: "Dr. Shah is known for her calm, playful approach with children. She focuses on vaccination, nutrition and early developmental screening.",
    education: ["MBBS, NHL Medical College", "MD Pediatrics, B.J. Medical College", "Fellowship in Neonatology"],
    languages: ["English", "Hindi", "Gujarati"],
    hue: 190,
    schedule: [
      { day: "Monday", time: "10:00 - 16:00" },
      { day: "Tuesday", time: "10:00 - 16:00" },
      { day: "Thursday", time: "10:00 - 16:00" },
      { day: "Saturday", time: "09:00 - 13:00" },
    ],
  },
  {
    slug: "dr-karan-patel",
    name: "Dr. Karan Patel",
    role: "Orthopedic Surgeon",
    dept: "orthopedics",
    exp: 15,
    bio: "Dr. Patel treats sports injuries, joint replacements and spine conditions, always starting with the least invasive option that will work.",
    education: ["MBBS, Smt. NHL Medical College", "MS Orthopaedics, Maulana Azad Medical College", "Fellowship in Joint Replacement"],
    languages: ["English", "Hindi", "Gujarati"],
    hue: 215,
    schedule: [
      { day: "Monday", time: "14:00 - 18:00" },
      { day: "Wednesday", time: "14:00 - 18:00" },
      { day: "Friday", time: "09:00 - 13:00" },
    ],
  },
  {
    slug: "dr-meera-joshi",
    name: "Dr. Meera Joshi",
    role: "Chief Dental Surgeon",
    dept: "dentistry",
    exp: 11,
    bio: "Dr. Joshi offers painless general and cosmetic dentistry. Patients appreciate her clear treatment plans and upfront cost estimates.",
    education: ["BDS, Government Dental College", "MDS Conservative Dentistry & Endodontics"],
    languages: ["English", "Hindi", "Gujarati"],
    hue: 180,
    schedule: [
      { day: "Tuesday", time: "09:00 - 17:00" },
      { day: "Wednesday", time: "09:00 - 17:00" },
      { day: "Friday", time: "09:00 - 17:00" },
    ],
  },
  {
    slug: "dr-anjali-desai",
    name: "Dr. Anjali Desai",
    role: "Obstetrician & Gynecologist",
    dept: "gynecology",
    exp: 16,
    bio: "Dr. Desai heads our Family Birth Center, supporting mothers through pregnancy, delivery and recovery with compassion and clinical excellence.",
    education: ["MBBS, B.J. Medical College", "MS Obstetrics & Gynecology", "Fellowship in Maternal-Fetal Medicine"],
    languages: ["English", "Hindi", "Gujarati"],
    hue: 320,
    schedule: [
      { day: "Monday", time: "09:00 - 13:00" },
      { day: "Thursday", time: "09:00 - 13:00" },
      { day: "Friday", time: "10:00 - 14:00" },
      { day: "Saturday", time: "09:00 - 12:00" },
    ],
  },
  {
    slug: "dr-vikram-rao",
    name: "Dr. Vikram Rao",
    role: "Consultant Dermatologist",
    dept: "dermatology",
    exp: 9,
    bio: "Dr. Rao treats medical and cosmetic skin concerns, with special interest in acne, pigmentation and hair restoration.",
    education: ["MBBS, Osmania Medical College", "MD Dermatology, Venereology & Leprosy"],
    languages: ["English", "Hindi", "Telugu"],
    hue: 30,
    schedule: [
      { day: "Tuesday", time: "14:00 - 18:00" },
      { day: "Thursday", time: "14:00 - 18:00" },
      { day: "Saturday", time: "09:00 - 13:00" },
    ],
  },
  {
    slug: "dr-sana-qureshi",
    name: "Dr. Sana Qureshi",
    role: "Pathologist & Lab Director",
    dept: "laboratory",
    exp: 14,
    bio: "Dr. Qureshi oversees our laboratory and radiology quality systems, ensuring every report is accurate, timely and clearly explained.",
    education: ["MBBS, Grant Medical College", "MD Pathology, Tata Memorial"],
    languages: ["English", "Hindi", "Urdu"],
    hue: 160,
    schedule: [
      { day: "Monday", time: "08:00 - 16:00" },
      { day: "Wednesday", time: "08:00 - 16:00" },
      { day: "Friday", time: "08:00 - 16:00" },
    ],
  },
];

export const stats = [
  { icon: "bed", value: 20537, label: "Hospitalizations" },
  { icon: "dna", value: 16205, label: "Ambulatory Cases" },
  { icon: "users", value: 10852, label: "Happy Patients" },
  { icon: "flask-conical", value: 12460, label: "Laboratory Tests" },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string[];
  hue: number;
};

export const posts: Post[] = [
  {
    slug: "heart-healthy-habits",
    title: "7 Everyday Habits That Protect Your Heart",
    category: "Cardiology",
    date: "2026-11-24",
    author: "Dr. Aarav Mehta",
    readTime: "5 min read",
    excerpt: "Small, consistent changes in food, movement and sleep can lower your cardiac risk more than you think.",
    hue: 205,
    content: [
      "Heart disease is often described as a lifestyle condition, and that is good news: much of the risk is within your control. You do not need an extreme overhaul - consistent, realistic habits matter most.",
      "Start with movement. Aim for at least 150 minutes of moderate activity a week. A brisk walk after dinner counts, and it also helps steady blood sugar.",
      "Next, look at your plate. Favour vegetables, whole grains, legumes, nuts and fish, and reduce deeply fried and heavily processed foods. Cutting back on added salt is one of the most effective steps for blood pressure.",
      "Sleep and stress are underrated. Seven to eight hours of sleep and a daily wind-down routine lower stress hormones that strain the heart.",
      "Finally, know your numbers. Blood pressure, cholesterol and blood sugar checks once a year after 30 give you an early warning long before symptoms appear.",
    ],
  },
  {
    slug: "child-vaccination-guide",
    title: "A Parent's Guide to Childhood Vaccination",
    category: "Pediatrics",
    date: "2026-11-12",
    author: "Dr. Riya Shah",
    readTime: "6 min read",
    excerpt: "What each vaccine protects against, when to schedule it and how to make visits easier for your child.",
    hue: 190,
    content: [
      "Vaccines are among the safest and most effective tools in preventive medicine. Following the recommended schedule protects your child and the community around them.",
      "In the first year, your baby receives vaccines against tuberculosis, hepatitis B, polio, diphtheria, tetanus, pertussis and more. Keep the vaccination card safe and bring it to every visit.",
      "Mild fever, fussiness or a sore arm after a vaccine is common and usually settles within a day or two. Call us if fever is high or lasts longer than expected.",
      "To make visits easier, schedule around nap time, bring a favourite toy, and stay calm - children copy our reactions.",
    ],
  },
  {
    slug: "managing-migraines",
    title: "Understanding and Managing Migraines",
    category: "Neurology",
    date: "2026-10-30",
    author: "Dr. Nisha Kapoor",
    readTime: "4 min read",
    excerpt: "Triggers, warning signs and treatment options that help you take back your days from migraine.",
    hue: 225,
    content: [
      "Migraine is more than a bad headache. It is a neurological condition that can include nausea, light sensitivity and visual disturbances.",
      "Keeping a simple diary of sleep, meals, stress and screen time helps identify personal triggers. Irregular meals and poor sleep are the most common culprits.",
      "Treatment ranges from acute medication taken early in an attack to preventive therapy for frequent migraines. Avoid overusing painkillers, which can worsen headaches.",
      "See a doctor if headaches change pattern, wake you at night, or come with weakness, confusion or vision loss.",
    ],
  },
  {
    slug: "joint-pain-and-exercise",
    title: "Joint Pain: When to Rest and When to Move",
    category: "Orthopedics",
    date: "2026-10-18",
    author: "Dr. Karan Patel",
    readTime: "5 min read",
    excerpt: "Gentle strengthening often helps more than rest. Here is how to tell the difference.",
    hue: 215,
    content: [
      "Many people stop moving when a joint hurts, but prolonged rest can weaken the muscles that support it and make pain worse.",
      "Low-impact exercise such as walking, cycling and swimming nourishes cartilage and strengthens surrounding muscle. Start slowly and increase gradually.",
      "Rest and ice are appropriate after an acute injury with swelling. If pain persists beyond a week or the joint feels unstable, get it checked.",
      "A physiotherapist can design a safe programme tailored to your joint and your goals.",
    ],
  },
  {
    slug: "healthy-pregnancy-checklist",
    title: "Your Trimester-by-Trimester Pregnancy Checklist",
    category: "Maternity",
    date: "2026-10-05",
    author: "Dr. Anjali Desai",
    readTime: "7 min read",
    excerpt: "Tests, nutrition and warning signs to keep in mind at each stage of pregnancy.",
    hue: 320,
    content: [
      "A healthy pregnancy starts with regular antenatal visits. Early registration lets us plan tests and supplements from the beginning.",
      "In the first trimester, folic acid, a dating scan and baseline blood tests are essential. In the second, the anomaly scan and glucose screening take centre stage.",
      "The third trimester focuses on growth monitoring, birth planning and recognising labour. Reduced baby movements, bleeding or severe headaches need prompt attention.",
      "Gentle exercise, balanced meals and enough rest help both mother and baby. Our Family Birth Center offers classes to prepare you and your partner.",
    ],
  },
  {
    slug: "seasonal-skin-care",
    title: "Skin Care That Works for Every Season",
    category: "Dermatology",
    date: "2026-09-21",
    author: "Dr. Vikram Rao",
    readTime: "4 min read",
    excerpt: "Simple routines to keep skin balanced through heat, humidity and dry winter air.",
    hue: 30,
    content: [
      "Good skin care does not need ten products. A gentle cleanser, a moisturiser suited to your skin type and daily sunscreen cover the essentials.",
      "In humid months, choose lightweight gel textures. In winter, switch to a richer cream and avoid very hot showers that strip natural oils.",
      "Sunscreen is the single best anti-ageing and pigmentation-prevention step, even on cloudy days.",
      "Persistent acne, new moles or rashes that do not settle deserve a professional look.",
    ],
  },
];

export const testimonials = [
  {
    name: "Pooja Trivedi",
    role: "Mother of two",
    text: "From the first call to the follow-up, everyone was kind and organised. Our paediatrician explained everything in a way my kids understood.",
  },
  {
    name: "Harshad Parmar",
    role: "Cardiology patient",
    text: "I was anxious about my test results, but the team walked me through every step. The online reports and reminders make life easy.",
  },
  {
    name: "Farah Sheikh",
    role: "Maternity patient",
    text: "The Family Birth Center felt like a second home. The nurses were attentive and the doctors were always available.",
  },
];

export const faqs = [
  { q: "How do I book an appointment?", a: "Use the online booking form, call our reception, or walk in during opening hours. Online bookings are confirmed by phone or email within a few hours." },
  { q: "Do I need an appointment for emergencies?", a: "No. Emergency cases are seen immediately. Call our emergency number if you cannot travel and we will advise you on the fastest option." },
  { q: "Which insurance providers do you accept?", a: "We work with most major health insurers and offer cashless treatment for empanelled plans. Please carry your insurance card and a photo ID." },
  { q: "When will I get my lab reports?", a: "Most routine blood tests are ready the same day. Reports are shared securely by email and are available to download from our front desk." },
  { q: "Can I reschedule or cancel my appointment?", a: "Yes. Please let us know at least four hours in advance by phone or email so we can offer your slot to another patient." },
  { q: "Do you offer home sample collection?", a: "Yes, our phlebotomists visit homes within 10 km for blood and urine samples between 7 am and 10 am. Book at least one day ahead." },
];

export const plans = [
  {
    name: "Basic Health Check",
    price: 1499,
    badge: "",
    items: ["Complete blood count", "Blood sugar (fasting)", "Lipid profile", "Doctor consultation"],
  },
  {
    name: "Family Wellness",
    price: 3999,
    badge: "Most popular",
    items: ["Everything in Basic", "Thyroid & liver panel", "ECG", "Vitamin D & B12", "Dietitian consult"],
  },
  {
    name: "Executive Screening",
    price: 7499,
    badge: "",
    items: ["Everything in Wellness", "Echocardiography", "Chest X-ray", "Ultrasound abdomen", "Specialist consult x2"],
  },
];

export const galleryCategories = ["All", "Facility", "Team", "Care", "Events"];

export const gallery = [
  { id: 1, title: "Reception & Lounge", cat: "Facility", hue: 205, ratio: "tall" },
  { id: 2, title: "Consultation Room", cat: "Facility", hue: 195, ratio: "wide" },
  { id: 3, title: "Our Cardiology Team", cat: "Team", hue: 225, ratio: "wide" },
  { id: 4, title: "Pediatric Play Area", cat: "Care", hue: 180, ratio: "tall" },
  { id: 5, title: "Digital Laboratory", cat: "Facility", hue: 160, ratio: "wide" },
  { id: 6, title: "Health Camp 2026", cat: "Events", hue: 30, ratio: "wide" },
  { id: 7, title: "Family Birth Suite", cat: "Care", hue: 320, ratio: "tall" },
  { id: 8, title: "Nursing Staff", cat: "Team", hue: 210, ratio: "wide" },
  { id: 9, title: "Dental Studio", cat: "Facility", hue: 185, ratio: "wide" },
  { id: 10, title: "World Heart Day", cat: "Events", hue: 350, ratio: "tall" },
  { id: 11, title: "Physiotherapy Gym", cat: "Care", hue: 215, ratio: "wide" },
  { id: 12, title: "Annual Doctors' Meet", cat: "Events", hue: 240, ratio: "wide" },
];

export const getDepartment = (slug: string) => departments.find((d) => d.slug === slug);
export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
