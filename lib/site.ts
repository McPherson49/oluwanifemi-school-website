/**
 * ─────────────────────────────────────────────────────────────
 *  SCHOOL DETAILS — edit this one file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 *  Anything marked TODO is a placeholder: replace it with the
 *  school's real information before going live (Google uses the
 *  phone, email and address here in search results).
 */

export const site = {
  name: "Oluwanifesimi College",
  shortName: "Oluwanifesimi",
  // Other names people may search for. Google uses these to match the school.
  alternateNames: ["Oluwanifesimi College Ilupeju", "Oluwanifesimi Secondary School"],
  tagline: "Knowledge, Character & Excellence",
  motto: "Excellence in Learning and Character", // TODO: the school's real motto
  description:
    "Oluwanifesimi College is a secondary school in Ilupeju-Ekiti, Ekiti State, Nigeria, offering quality Junior and Senior Secondary education (JSS1–SSS3) with qualified teachers, strong moral values and thorough preparation for BECE, WAEC and NECO.",

  // TODO: set NEXT_PUBLIC_SITE_URL in your hosting dashboard to your real domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://oluwanifesimi.com.ng").replace(/\/$/, ""),

  address: {
    street: "Ilupeju-Ekiti", // TODO: add street / road name, e.g. "Oke-Ayo Road"
    town: "Ilupeju-Ekiti",
    lga: "Oye Local Government Area",
    state: "Ekiti State",
    country: "Nigeria",
    countryCode: "NG",
    postalCode: "", // optional
  },

  phone: "+234 800 000 0000", // TODO: real phone number
  whatsapp: "2348000000000", // TODO: WhatsApp number, digits only, with country code
  email: "info@oluwanifesimi.com.ng",
  officeHours: "Monday – Friday, 7:30am – 4:00pm",

  // Google Maps embed (works without an API key). Adjust the query to the school's exact location.
  mapQuery: "Ilupeju-Ekiti, Ekiti State, Nigeria",

  socials: {
    // Add the school's own Facebook page URL here.
    // NOTE: facebook.com/p/Ifeoluwa-International-School-Ado-Ekiti-100085975616218 was left out on purpose:
    // the Ekiti State Ministry of Education register (May 2025) lists Ifeoluwa International School, Ado-Ekiti
    // as a separate school. Linking another school's page here tells Google the two are the same organisation.
    // Paste it back only if they truly are.
    facebook: "",
    instagram: "",
    x: "",
    youtube: "",
  },

  keywords: [
    "Oluwanifesimi College",
    "Oluwanifesimi College Ilupeju",
    "Oluwanifesimi College Ilupeju-Ekiti",
    "secondary school in Ilupeju-Ekiti",
    "school in Ilupeju Ekiti",
    "secondary school in Ekiti State",
    "best secondary school in Ekiti State",
    "private secondary school Ekiti",
    "secondary schools in Oye Ekiti",
    "college in Ekiti State Nigeria",
    "JSS SSS school Ekiti",
    "WAEC NECO school Ekiti",
    "admission into secondary school Ekiti",
  ],
} as const;

/* ─────────────── Photos ───────────────
 * You don't need to edit paths. Just add files (see lib/photos.ts):
 *   public/images/hero-bg.jpg                      (homepage background)
 *   public/images/hero.jpg, hero-2.jpg, hero-3.jpg, hero-4.jpg  (homepage photo collage)
 *   public/images/about.jpg, principal.jpg, admissions.jpg, campus.jpg
 *   public/images/gallery/<any-name>.jpg   (as many as you like)
 * The .svg placeholders below are used only until a real photo is found.
 * Edit the alt text to describe each photo (Google Images uses it).
 */
export const images = {
  "hero-bg": { src: "/images/hero.svg", alt: "Students of Oluwanifesimi College, Ilupeju-Ekiti, seated in the school hall with a teacher" },
  hero: { src: "/images/hero.svg", alt: "Graduating students of Oluwanifesimi College in their gowns" },
  "hero-2": { src: "/images/hero.svg", alt: "Students in traditional attire on cultural day" },
  "hero-3": { src: "/images/hero.svg", alt: "A teacher reading with a student" },
  "hero-4": { src: "/images/hero.svg", alt: "Students doing classwork at their desks" },
  about: { src: "/images/about.svg", alt: "A teacher with students in a classroom at Oluwanifesimi College" },
  principal: { src: "/images/principal.svg", alt: "Principal of Oluwanifesimi College" },
  admissions: { src: "/images/admissions.svg", alt: "A student studying at her desk" },
  campus: { src: "/images/campus.svg", alt: "Students studying in the library corner" },
};

export const gallery = [
  { src: "/images/gallery-1.svg", alt: "School building at Oluwanifesimi College", caption: "Our campus", tall: true },
  { src: "/images/gallery-2.svg", alt: "Students learning in a classroom", caption: "Classroom learning" },
  { src: "/images/gallery-3.svg", alt: "Science laboratory practical", caption: "Science laboratory" },
  { src: "/images/gallery-4.svg", alt: "Morning assembly", caption: "Morning assembly", tall: true },
  { src: "/images/gallery-5.svg", alt: "Inter-house sports competition", caption: "Inter-house sports" },
  { src: "/images/gallery-6.svg", alt: "Students in the computer room", caption: "ICT & computer studies" },
  { src: "/images/gallery-7.svg", alt: "Cultural day celebration", caption: "Cultural day", tall: true },
  { src: "/images/gallery-8.svg", alt: "Graduation and prize-giving day", caption: "Graduation day" },
  { src: "/images/gallery-9.svg", alt: "Students reading in the library", caption: "Library" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

// Edit numbers/labels freely. They count up when scrolled into view.
export const stats = [
  { value: 6, suffix: "", label: "Class levels", detail: "JSS1 – SSS3" },
  { value: 3, suffix: "", label: "Senior departments", detail: "Science · Arts · Commercial" },
  { value: 20, suffix: "+", label: "Subjects offered", detail: "Nigerian national curriculum" },
  { value: 3, suffix: "", label: "External exams", detail: "BECE · WAEC · NECO" },
];

export const values = [
  "Academic Excellence",
  "Discipline",
  "Integrity",
  "Godly Character",
  "Leadership",
  "Creativity",
  "Respect",
  "Hard Work",
];

export const highlights = [
  {
    icon: "GraduationCap",
    title: "Qualified, caring teachers",
    text: "Experienced teachers who know every student by name and follow up on each child's progress.",
  },
  {
    icon: "FlaskConical",
    title: "Practical science learning",
    text: "Hands-on practicals in Biology, Chemistry and Physics that build understanding and exam confidence.",
  },
  {
    icon: "ShieldCheck",
    title: "Discipline & strong values",
    text: "A safe, orderly environment where good character, respect and integrity are taught every day.",
  },
  {
    icon: "Trophy",
    title: "Exam-ready students",
    text: "Structured preparation for BECE, WAEC and NECO, with regular tests, revision and mock examinations.",
  },
  {
    icon: "Laptop",
    title: "ICT & digital skills",
    text: "Computer studies that prepare students for a modern, technology-driven world.",
  },
  {
    icon: "Users",
    title: "Clubs, sports & leadership",
    text: "Sports, debate, press club, cultural activities and prefect roles that grow confident leaders.",
  },
] as const;

// Each programme appears as a card on the Academics page (and the first two on the homepage).
export const programs = [
  {
    level: "Junior Secondary School",
    classes: "JSS1 – JSS3",
    summary:
      "A broad foundation across core and elective subjects under the Universal Basic Education curriculum, ending with the Basic Education Certificate Examination (BECE).",
    subjects: [
      "English Language",
      "Mathematics",
      "Basic Science & Technology",
      "Social & Citizenship Studies",
      "Yoruba / French",
      "Computer Studies",
      "Business Studies",
      "Cultural & Creative Arts",
      "Christian Religious Studies",
      "Agricultural Science",
      "Physical & Health Education",
      "Home Economics",
    ],
  },
  {
    level: "Senior Secondary: Science",
    classes: "SSS1 – SSS3",
    summary:
      "For students heading towards medicine, engineering, pharmacy, agriculture and other science careers, with regular laboratory practicals.",
    subjects: ["Physics", "Chemistry", "Biology", "Further Mathematics", "Agricultural Science", "Geography"],
  },
  {
    level: "Senior Secondary: Arts",
    classes: "SSS1 – SSS3",
    summary: "For students heading towards law, mass communication, education, languages and the humanities.",
    subjects: ["Literature in English", "Government", "History", "Christian Religious Studies", "Yoruba", "Fine Arts"],
  },
  {
    level: "Senior Secondary: Commercial",
    classes: "SSS1 – SSS3",
    summary: "For students heading towards accounting, banking, business administration and entrepreneurship.",
    subjects: ["Economics", "Financial Accounting", "Commerce", "Marketing", "Office Practice", "Civic Education"],
  },
] as const;

export const admissionSteps = [
  { title: "Get the form", text: "Collect an admission form at the school office or request one by phone or WhatsApp." },
  { title: "Submit documents", text: "Return the completed form with the required documents listed below." },
  { title: "Entrance assessment", text: "The candidate sits a short entrance test in English and Mathematics." },
  { title: "Interview & placement", text: "A brief meeting with the parent and child, then placement into the right class." },
  { title: "Resume school", text: "Pay fees, collect the booklist and uniform details, and start learning." },
];

export const requirements = [
  "Completed admission form",
  "Two recent passport photographs",
  "Photocopy of birth certificate or age declaration",
  "Last school report card / transfer letter (for JSS2 – SSS2)",
  "Primary school leaving certificate (for JSS1)",
  "BECE result (for SSS1 entry)",
];

export const faqs = [
  {
    q: "Where is Oluwanifesimi College located?",
    a: "Oluwanifesimi College is a secondary school in Ilupeju-Ekiti, Oye Local Government Area, Ekiti State, Nigeria.",
  },
  {
    q: "Which classes does the school offer?",
    a: "We offer Junior Secondary (JSS1 – JSS3) and Senior Secondary (SSS1 – SSS3) education, with Science, Arts and Commercial departments at senior level.",
  },
  {
    q: "When is admission open?",
    a: "Admission is open throughout the year, subject to available space. The main intake is at the start of each academic session in September.",
  },
  {
    q: "Do you prepare students for WAEC and NECO?",
    a: "Yes. Students are prepared for BECE at JSS3 and for WAEC (WASSCE) and NECO at SSS3 through regular tests, revision classes and mock examinations.",
  },
  {
    q: "How can I contact the school?",
    a: "You can call or WhatsApp the school office, send an email, or visit the campus in Ilupeju-Ekiti during office hours. Contact details are on our Contact page.",
  },
];

export const fullAddress = [site.address.street, site.address.town !== site.address.street ? site.address.town : null, site.address.state, site.address.country]
  .filter(Boolean)
  .join(", ");
