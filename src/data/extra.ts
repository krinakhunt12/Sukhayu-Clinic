import type { SceneName } from "@/components/Scene";

export const deptScene: Record<string, SceneName> = {
  cardiology: "heart", neurology: "brain", pediatrics: "child", orthopedics: "bone",
  dentistry: "tooth", gynecology: "family", dermatology: "skin", laboratory: "lab",
};
export const categoryScene: Record<string, SceneName> = {
  Cardiology: "heart", Pediatrics: "child", Neurology: "brain", Orthopedics: "bone",
  Maternity: "family", Dermatology: "skin", Dentistry: "tooth", Laboratory: "lab",
};
export const galleryScene: Record<number, SceneName> = {
  1: "reception", 2: "room", 3: "heart", 4: "child", 5: "lab", 6: "event",
  7: "family", 8: "team", 9: "tooth", 10: "event", 11: "bone", 12: "team",
};

export const deptExtra: Record<string, { conditions: string[]; faqs: { q: string; a: string }[]; stats: [string, string][] }> = {
  cardiology: {
    conditions: ["High blood pressure", "Coronary artery disease", "Heart rhythm problems", "Heart failure", "High cholesterol", "Chest pain evaluation"],
    faqs: [
      { q: "When should I get a heart checkup?", a: "Adults over 30, or anyone with diabetes, high blood pressure, smoking history or a family history of heart disease, should have an annual cardiac risk assessment." },
      { q: "Is an ECG painful?", a: "Not at all. Small stickers are placed on your chest and the test takes under five minutes." },
    ],
    stats: [["18+", "Years of experience"], ["4,200", "Echo scans / year"], ["98%", "Patient satisfaction"]],
  },
  neurology: {
    conditions: ["Migraine & headaches", "Epilepsy & seizures", "Stroke recovery", "Parkinson's disease", "Neuropathy", "Dizziness & vertigo"],
    faqs: [
      { q: "Which headaches need urgent attention?", a: "A sudden severe headache, headache with weakness, confusion, fever or vision loss should be assessed immediately." },
      { q: "Do you offer EEG testing?", a: "Yes, routine and sleep-deprived EEG are available on site with same-day reporting." },
    ],
    stats: [["12+", "Years of experience"], ["2,800", "Patients / year"], ["95%", "Patient satisfaction"]],
  },
  pediatrics: {
    conditions: ["Fever & infections", "Asthma & allergies", "Growth & nutrition concerns", "Vaccination schedule", "Developmental delay", "Adolescent health"],
    faqs: [
      { q: "At what age should vaccinations start?", a: "Immunisation begins at birth and follows a national schedule through childhood. We give you a reminder card and calls before each due date." },
      { q: "Can parents stay with the child?", a: "Always. Parents are encouraged to stay throughout consultations and procedures." },
    ],
    stats: [["10+", "Years of experience"], ["6,500", "Children / year"], ["99%", "Parent satisfaction"]],
  },
  orthopedics: {
    conditions: ["Fractures", "Arthritis & joint pain", "Ligament injuries", "Back & neck pain", "Frozen shoulder", "Sports injuries"],
    faqs: [
      { q: "Do all joint problems need surgery?", a: "No. Most cases improve with medication, injections or physiotherapy. Surgery is advised only when other options fail." },
      { q: "Is physiotherapy available on site?", a: "Yes, our physiotherapy gym is open six days a week with personalised programmes." },
    ],
    stats: [["15+", "Years of experience"], ["3,100", "Procedures / year"], ["96%", "Patient satisfaction"]],
  },
  dentistry: {
    conditions: ["Tooth decay & cavities", "Gum disease", "Impacted wisdom teeth", "Crooked teeth", "Missing teeth", "Stained teeth"],
    faqs: [
      { q: "How often should I visit the dentist?", a: "Every six months for a cleaning and checkup, or sooner if you have pain or bleeding gums." },
      { q: "Are root canals painful?", a: "With modern anaesthesia and techniques, the procedure feels similar to getting a filling." },
    ],
    stats: [["11+", "Years of experience"], ["5,400", "Smiles treated"], ["97%", "Patient satisfaction"]],
  },
  gynecology: {
    conditions: ["Pregnancy care", "PCOS & irregular periods", "Fibroids & cysts", "Infertility", "Menopause symptoms", "Contraception"],
    faqs: [
      { q: "When should I book my first antenatal visit?", a: "As soon as you confirm pregnancy - ideally within the first 8 to 10 weeks." },
      { q: "Can my partner be with me during delivery?", a: "Yes. Our birth suites are designed for partners to stay with you throughout." },
    ],
    stats: [["16+", "Years of experience"], ["1,900", "Births / year"], ["98%", "Mother satisfaction"]],
  },
  dermatology: {
    conditions: ["Acne & scars", "Eczema", "Psoriasis", "Pigmentation", "Hair loss", "Fungal infections"],
    faqs: [
      { q: "How long do acne treatments take?", a: "Most plans show improvement in 6 to 8 weeks, with full results in 3 to 4 months." },
      { q: "Are laser procedures safe for Indian skin?", a: "Yes, when settings are tailored by an experienced dermatologist. We always do a patch test first." },
    ],
    stats: [["9+", "Years of experience"], ["3,600", "Patients / year"], ["95%", "Patient satisfaction"]],
  },
  laboratory: {
    conditions: ["Diabetes monitoring", "Thyroid disorders", "Anaemia", "Infections", "Liver & kidney function", "Annual health screening"],
    faqs: [
      { q: "Do I need to fast before blood tests?", a: "Only for some tests such as fasting glucose and lipid profile. We tell you at booking." },
      { q: "How do I receive reports?", a: "By secure email, and printed copies at the front desk. Most are ready the same day." },
    ],
    stats: [["14+", "Years of experience"], ["48,000", "Tests / year"], ["99.2%", "Report accuracy"]],
  },
};

export const doctorExtra: Record<string, { interests: string[]; awards: string[]; patients: string; rating: string }> = {
  "dr-aarav-mehta": { interests: ["Preventive cardiology", "Hypertension", "Heart failure clinic"], awards: ["Best Young Cardiologist 2014", "Excellence in Patient Care 2022"], patients: "9,000+", rating: "4.9" },
  "dr-nisha-kapoor": { interests: ["Migraine", "Epilepsy", "Stroke rehabilitation"], awards: ["Neurology Research Fellowship 2018"], patients: "5,500+", rating: "4.8" },
  "dr-riya-shah": { interests: ["Vaccination", "Child nutrition", "Newborn care"], awards: ["Child Health Champion 2021"], patients: "7,200+", rating: "5.0" },
  "dr-karan-patel": { interests: ["Sports injuries", "Knee replacement", "Arthroscopy"], awards: ["Orthopaedic Innovation Award 2019"], patients: "6,100+", rating: "4.9" },
  "dr-meera-joshi": { interests: ["Cosmetic dentistry", "Endodontics", "Paediatric dentistry"], awards: ["Smile Makeover Excellence 2023"], patients: "5,800+", rating: "4.9" },
  "dr-anjali-desai": { interests: ["High-risk pregnancy", "Natural birth", "Menopause care"], awards: ["Women's Health Leader 2020", "Compassionate Care Award 2023"], patients: "8,300+", rating: "5.0" },
  "dr-vikram-rao": { interests: ["Acne & scars", "Hair restoration", "Laser dermatology"], awards: ["Young Dermatologist Award 2022"], patients: "4,700+", rating: "4.8" },
  "dr-sana-qureshi": { interests: ["Clinical pathology", "Quality systems", "Cytology"], awards: ["Laboratory Quality Excellence 2021"], patients: "30,000+ reports", rating: "4.9" },
};

export const whyUs = [
  { icon: "award", t: "Certified Specialists", d: "Board-certified doctors with years of hands-on experience." },
  { icon: "microscope", t: "In-house Diagnostics", d: "Lab and imaging on the same floor - faster answers." },
  { icon: "clock", t: "Minimal Waiting", d: "Smart scheduling keeps average waiting under 12 minutes." },
  { icon: "shield", t: "Safe & Hygienic", d: "Hospital-grade sterilisation and strict infection control." },
];

export const careSteps = [
  { t: "Book", d: "Choose a doctor and slot online or by phone." },
  { t: "Consult", d: "Unhurried consultation with a clear explanation." },
  { t: "Diagnose", d: "Same-day tests where required, reports shared digitally." },
  { t: "Recover", d: "Personal care plan with follow-up reminders." },
];

export const insurers = ["Star Health", "HDFC ERGO", "ICICI Lombard", "Niva Bupa", "Care Health", "Bajaj Allianz", "New India Assurance", "Tata AIG"];

export const accreditations = [["NABL", "Accredited Laboratory"], ["ISO 9001", "Quality Management"], ["NABH", "Entry-level Certified"], ["IAP", "Pediatric Care Partner"]];

/* ---------- Added detail ---------- */
export const facilities: { t: string; d: string; scene: SceneName; hue: number; points: string[] }[] = [
  { t: "Digital Diagnostics Lab", d: "NABL-standard laboratory with automated analysers and same-day reporting.", scene: "lab", hue: 165, points: ["Fully automated analysers", "Same-day reports", "Home sample collection"] },
  { t: "Family Birth Suites", d: "Private, home-like suites with partner stay, continuous monitoring and lactation support.", scene: "family", hue: 330, points: ["Private suites", "Partner stays free", "Lactation consultants"] },
  { t: "Consultation Rooms", d: "Quiet, air-conditioned rooms with digital records so you never repeat your history.", scene: "room", hue: 200, points: ["Digital health records", "Privacy-first layout", "Interpreter on request"] },
  { t: "Paediatric Play Zone", d: "A bright waiting and play area that makes visits calmer for children and parents.", scene: "child", hue: 45, points: ["Play corner", "Feeding room", "Child-height equipment"] },
  { t: "Cardiac Care Unit", d: "ECG, echo, stress test and Holter monitoring in one coordinated wing.", scene: "heart", hue: 350, points: ["2D echo", "Treadmill stress test", "24-hour Holter"] },
  { t: "Physio & Rehab Gym", d: "Supervised rehabilitation with modern equipment for joints, spine and sports injuries.", scene: "bone", hue: 215, points: ["Personal programmes", "Hydrotherapy-ready", "Progress tracking"] },
  { t: "Dental Studio", d: "Painless dentistry with digital X-ray, intra-oral cameras and sterilised instruments.", scene: "tooth", hue: 185, points: ["Digital OPG", "Single-sitting root canals", "Aligners"] },
  { t: "Reception & Lounge", d: "Comfortable seating, free Wi-Fi, filtered water and a wheelchair-accessible entrance.", scene: "reception", hue: 205, points: ["Wheelchair access", "Free Wi-Fi", "Token display"] },
];

export const events = [
  { id: "heart-camp", date: "2027-01-17", t: "Free Heart Health Camp", time: "9:00 - 13:00", place: "Sukhayu Clinic, Satellite", scene: "heart" as SceneName, hue: 350, d: "Free BP, ECG and blood sugar screening with a cardiologist consultation. Walk-ins welcome; registration recommended." },
  { id: "vaccine", date: "2027-01-30", t: "Child Vaccination Drive", time: "10:00 - 16:00", place: "Paediatric Play Zone", scene: "child" as SceneName, hue: 45, d: "Catch-up vaccinations and growth checks for children up to 12 years, with free nutrition counselling." },
  { id: "women", date: "2027-02-14", t: "Women's Wellness Day", time: "9:00 - 14:00", place: "Family Birth Center", scene: "family" as SceneName, hue: 330, d: "Pap smear, breast examination guidance, thyroid and anaemia screening at special camp prices." },
  { id: "dental", date: "2027-03-07", t: "Dental Check-up Camp", time: "9:00 - 17:00", place: "Dental Studio", scene: "tooth" as SceneName, hue: 185, d: "Free dental screening, scaling demonstration and oral hygiene workshop for families." },
  { id: "joint", date: "2027-03-24", t: "Bone & Joint Awareness Talk", time: "17:00 - 18:30", place: "Seminar room", scene: "bone" as SceneName, hue: 215, d: "A talk on arthritis, posture and exercise by our orthopaedic team, followed by Q&A." },
];

export const jobs = [
  { t: "Staff Nurse", dept: "Nursing", type: "Full-time", exp: "2+ years", d: "Provide bedside care across OPD and the Family Birth Center. GNM or B.Sc Nursing required." },
  { t: "Front Desk Executive", dept: "Operations", type: "Full-time", exp: "1+ year", d: "Greet patients, manage appointments and billing. Fluent Gujarati, Hindi and English preferred." },
  { t: "Lab Technician", dept: "Laboratory", type: "Full-time", exp: "2+ years", d: "Run and validate routine tests on automated analysers. DMLT or B.Sc MLT required." },
  { t: "Physiotherapist", dept: "Orthopedics", type: "Part-time", exp: "3+ years", d: "Design and supervise rehabilitation programmes. BPT / MPT with state registration." },
  { t: "Digital Marketing Associate", dept: "Marketing", type: "Full-time", exp: "1+ year", d: "Manage social media, patient education content and local search presence." },
];
export const benefits = [
  { icon: "award", t: "Learning budget", d: "Annual CME and course allowance for every team member." },
  { icon: "shield", t: "Health cover", d: "Family health insurance and free yearly checkups." },
  { icon: "clock", t: "Fair schedules", d: "Predictable rosters and paid leave that is actually approved." },
  { icon: "users", t: "Kind culture", d: "Patient-first, blame-free teams that celebrate small wins." },
];

export const reviews = [
  { name: "Pooja Trivedi", role: "Mother of two", dept: "Pediatrics", rating: 5, text: "From the first call to the follow-up, everyone was kind and organised. Our paediatrician explained everything in a way my kids understood." },
  { name: "Harshad Parmar", role: "Cardiology patient", dept: "Cardiology", rating: 5, text: "I was anxious about my test results, but the team walked me through every step. Online reports and reminders make life easy." },
  { name: "Farah Sheikh", role: "Maternity patient", dept: "Gynecology", rating: 5, text: "The Family Birth Center felt like a second home. The nurses were attentive and the doctors were always available." },
  { name: "Mahesh Solanki", role: "Orthopedics patient", dept: "Orthopedics", rating: 5, text: "After my knee injury I was walking properly in six weeks. The physiotherapy plan was clear and the progress tracking kept me motivated." },
  { name: "Ritu Bhatt", role: "Dental patient", dept: "Dentistry", rating: 4, text: "Painless root canal in a single sitting and a clear estimate beforehand. Highly recommend." },
  { name: "Imran Memon", role: "Neurology patient", dept: "Neurology", rating: 5, text: "My migraines were ruined my weekends for years. A proper diary and treatment plan changed that completely." },
  { name: "Kavita Rathod", role: "Dermatology patient", dept: "Dermatology", rating: 5, text: "Honest advice, no unnecessary products. My skin has never been better." },
  { name: "Jignesh Vyas", role: "Health package", dept: "Laboratory", rating: 4, text: "Quick sample collection at home and reports by evening. Smooth experience." },
  { name: "Sunita Chauhan", role: "Parent", dept: "Pediatrics", rating: 5, text: "The play zone made my toddler forget she was at a clinic. Doctor was patient and thorough." },
];

export const patientChecklist = {
  before: ["Book online or call to avoid waiting", "Carry previous reports and prescriptions", "Note your symptoms and questions", "Fast for 8-10 hours only if lab tests need it"],
  bring: ["Photo ID", "Insurance card / e-card", "Previous medical records", "List of current medicines"],
  after: ["Collect your digital summary and bill", "Book follow-up before leaving", "Reports arrive by email or at the front desk", "Call us if symptoms worsen"],
};
export const rights = [
  "To be treated with dignity, respect and privacy",
  "To receive clear information about diagnosis, options and cost",
  "To give or refuse consent for any procedure",
  "To a second opinion without any bias",
  "To access and receive copies of your medical records",
  "To raise a concern and receive a response within 48 hours",
];
export const firstAid = [
  { t: "Chest pain", d: "Sit the person down, loosen tight clothes and call emergency immediately. Give aspirin only if advised." },
  { t: "Severe bleeding", d: "Apply firm direct pressure with a clean cloth. Do not remove soaked cloth - add more on top." },
  { t: "Burns", d: "Cool under running water for 20 minutes. Do not apply ice, butter or toothpaste." },
  { t: "Choking", d: "Encourage coughing. If they cannot breathe or speak, give back blows and abdominal thrusts." },
  { t: "Fainting", d: "Lay the person flat, raise their legs and make sure they have fresh air." },
  { t: "High fever in a child", d: "Dress lightly, give fluids and paracetamol as per weight. Come in if fever lasts over 3 days or child is lethargic." },
];

export const branches = [
  { name: "Satellite (Main)", area: "Satellite, Ahmedabad", address: "12 Ring Road Square, Satellite, Ahmedabad 380015", phone: "+91 79 4000 5225", hours: "Mon-Sat 8:00 - 20:00", scene: "building" as SceneName, hue: 165, tags: ["All departments", "Birth Center", "24/7 Emergency"] },
  { name: "Navrangpura", area: "Navrangpura, Ahmedabad", address: "5 Law Garden Road, Navrangpura, Ahmedabad 380009", phone: "+91 79 4000 5226", hours: "Mon-Sat 9:00 - 19:00", scene: "reception" as SceneName, hue: 180, tags: ["OPD", "Lab collection", "Dental"] },
  { name: "Bopal", area: "Bopal, Ahmedabad", address: "21 Shilaj Circle Road, Bopal, Ahmedabad 380058", phone: "+91 79 4000 5227", hours: "Mon-Sat 9:00 - 19:00", scene: "room" as SceneName, hue: 155, tags: ["Pediatrics", "Gynecology", "Diagnostics"] },
];
