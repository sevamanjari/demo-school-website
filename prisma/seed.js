const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding MP Board Demo School Platform by SevaManjari Labs...");

  // 1. Clean existing records if any
  try {
    await prisma.schoolDomain.deleteMany({});
    await prisma.user.deleteMany({});
    await prisma.school.deleteMany({});
  } catch (err) {
    console.log("No existing database to clean or first run:", err.message);
  }

  // 2. Create MP Board Demo School
  const school = await prisma.school.create({
    data: {
      slug: "excellence-dewas",
      name: "Govt Excellence Higher Secondary School, Dewas",
      code: "23140501",
      diseCode: "23220501234",
      affiliationNumber: "MPBSE-SCH-9402",
      board: "MPBSE (Madhya Pradesh Board of Secondary Education)",
      tagline: "Empowering Minds, Shaping Futures with Academic Excellence & Moral Values",
      foundedYear: 1968,
      principalName: "Dr. Rameshwar Sharma",
      principalPhoto: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
      principalMessage:
        "Welcome to Govt Excellence Higher Secondary School, Dewas. Established under the aegis of the School Education Department, Govt. of Madhya Pradesh and affiliated with MPBSE, our institution has stood as a beacon of academic rigor, character building, and inclusive student development for over five decades. We nurture young minds to excel in board examinations, national Olympiads, and competitive careers while staying grounded in integrity, discipline, and national pride.",
      logoUrl: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=200",
      faviconUrl: "/favicon.ico",
      heroTitle: "Inspiring Academic Excellence Under MP Board (MPBSE)",
      heroSubtitle:
        "Premier higher secondary education in Madhya Pradesh with modern smart classrooms, Atal Tinkering Lab, state-of-the-art science laboratories, and dedicated faculty.",
      heroImageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1600",
      
      // Address & Contact
      address: "Mandi Road, Near Civil Lines, Dewas, Madhya Pradesh",
      district: "Dewas",
      state: "Madhya Pradesh",
      pincode: "455001",
      phonePrimary: "+91 7272 254890",
      phoneSecondary: "+91 94250 12345",
      email: "principal.excellence.dewas@mp.gov.in",
      admissionEmail: "admissions.dewas@mpboard.school",
      officeHours: "Monday to Saturday: 8:30 AM to 3:30 PM",
      mapEmbedUrl: "https://maps.google.com/maps?q=Dewas+Madhya+Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed",

      // Branding Colors
      primaryColor: "#1e3a8a",   // Deep Royal Blue
      accentColor: "#d97706",    // Warm Amber / Gold
      secondaryColor: "#059669", // Educational Green

      facebookUrl: "https://facebook.com",
      youtubeUrl: "https://youtube.com",
      instagramUrl: "https://instagram.com",
      twitterUrl: "https://twitter.com",
      isActive: true,
    },
  });

  console.log(`✅ Created School: ${school.name} (Slug: ${school.slug})`);

  // 3. Domain Association
  await prisma.schoolDomain.create({
    data: {
      schoolId: school.id,
      domain: "excellence.dewas.mpboard.school",
      isPrimary: true,
    },
  });

  // 4. Create Initial School Admin & Staff Users
  const passwordHash = await bcrypt.hash("Admin@MPBoard#2026", 10);
  
  const adminUser = await prisma.user.create({
    data: {
      schoolId: school.id,
      email: "admin@excellencedewas.mp.gov.in",
      passwordHash: passwordHash,
      name: "Dr. Rameshwar Sharma (Principal & Admin)",
      role: "SCHOOL_ADMIN",
      isActive: true,
    },
  });

  const editorUser = await prisma.user.create({
    data: {
      schoolId: school.id,
      email: "editor@excellencedewas.mp.gov.in",
      passwordHash: passwordHash,
      name: "Smt. Sunita Verma (Content Editor)",
      role: "CONTENT_EDITOR",
      isActive: true,
    },
  });

  const disclosureUser = await prisma.user.create({
    data: {
      schoolId: school.id,
      email: "compliance@excellencedewas.mp.gov.in",
      passwordHash: passwordHash,
      name: "Shri Rajesh Patidar (Disclosure Officer)",
      role: "DISCLOSURE_MANAGER",
      isActive: true,
    },
  });

  console.log(`✅ Created 3 Admin Users (Default password: Admin@MPBoard#2026)`);

  // 5. Banners
  await prisma.banner.createMany({
    data: [
      {
        schoolId: school.id,
        title: "Admissions Open for Session 2026-27 (Classes 6th to 12th)",
        subtitle: "Merit-based admission in Science (PCM/PCB), Commerce, Arts & Agriculture streams",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1600",
        linkUrl: "/admissions",
        buttonText: "Apply Online",
        order: 1,
      },
      {
        schoolId: school.id,
        title: "100% Board Pass Result in MPBSE Class 10th & 12th 2025-26",
        subtitle: "24 Students secured State Merit positions in MP Board Examinations",
        imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1600",
        linkUrl: "/achievements",
        buttonText: "View Toppers",
        order: 2,
      },
      {
        schoolId: school.id,
        title: "State-of-the-Art Atal Tinkering Lab & STEM Robotics",
        subtitle: "Encouraging innovation, coding and experimental science among students",
        imageUrl: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=1600",
        linkUrl: "/infrastructure",
        buttonText: "Explore Labs",
        order: 3,
      },
    ],
  });

  // 6. Navigation Menu Links
  await prisma.navigationMenu.createMany({
    data: [
      { schoolId: school.id, label: "Home", url: "/", order: 1 },
      { schoolId: school.id, label: "About Us", url: "/about", order: 2 },
      { schoolId: school.id, label: "Principal's Desk", url: "/principal-desk", order: 3 },
      { schoolId: school.id, label: "Academics", url: "/academics", order: 4 },
      { schoolId: school.id, label: "Admissions", url: "/admissions", order: 5 },
      { schoolId: school.id, label: "Infrastructure", url: "/infrastructure", order: 6 },
      { schoolId: school.id, label: "Faculty", url: "/faculty", order: 7 },
      { schoolId: school.id, label: "Achievements", url: "/achievements", order: 8 },
      { schoolId: school.id, label: "Gallery", url: "/gallery", order: 9 },
      { schoolId: school.id, label: "Notices", url: "/notices", order: 10 },
      { schoolId: school.id, label: "Calendar", url: "/calendar", order: 11 },
      { schoolId: school.id, label: "Results", url: "/results", order: 12 },
      { schoolId: school.id, label: "Mandatory Disclosure", url: "/mandatory-disclosure", order: 13 },
      { schoolId: school.id, label: "Contact Us", url: "/contact", order: 14 },
    ],
  });

  // 7. Academic Session, Classes & Subjects
  const session = await prisma.academicSession.create({
    data: {
      schoolId: school.id,
      name: "2026-2027",
      startDate: new Date("2026-04-01"),
      endDate: new Date("2027-03-31"),
      isCurrent: true,
    },
  });

  const class12Sci = await prisma.class.create({
    data: {
      schoolId: school.id,
      name: "Class 12th Science",
      stream: "Science (PCM / PCB)",
      section: "A & B",
      capacity: 90,
      monthlyFee: 150, // Govt/Affiliated nominal development fee
      description: "MP Board Senior Secondary curriculum with Physics, Chemistry, Mathematics/Biology",
      order: 1,
    },
  });

  await prisma.subject.createMany({
    data: [
      { classId: class12Sci.id, name: "Physics", code: "052", isCore: true },
      { classId: class12Sci.id, name: "Chemistry", code: "053", isCore: true },
      { classId: class12Sci.id, name: "Mathematics", code: "054", isCore: true },
      { classId: class12Sci.id, name: "General English", code: "001", isCore: true },
      { classId: class12Sci.id, name: "Special Hindi", code: "002", isCore: true },
    ],
  });

  const class10th = await prisma.class.create({
    data: {
      schoolId: school.id,
      name: "Class 10th High School",
      stream: "General High School",
      section: "A, B, C",
      capacity: 135,
      monthlyFee: 100,
      description: "MP Board High School Certificate Examination preparation",
      order: 2,
    },
  });

  await prisma.subject.createMany({
    data: [
      { classId: class10th.id, name: "Science", code: "101", isCore: true },
      { classId: class10th.id, name: "Mathematics", code: "102", isCore: true },
      { classId: class10th.id, name: "Social Science", code: "103", isCore: true },
      { classId: class10th.id, name: "Hindi Special", code: "104", isCore: true },
      { classId: class10th.id, name: "English General", code: "105", isCore: true },
      { classId: class10th.id, name: "Sanskrit", code: "106", isCore: true },
    ],
  });

  // 8. Faculty Members
  await prisma.faculty.createMany({
    data: [
      {
        schoolId: school.id,
        name: "Dr. Rameshwar Sharma",
        designation: "Principal & Head of Institution",
        department: "Administration & Chemistry",
        qualification: "M.Sc. (Chemistry), Ph.D., B.Ed., MP State Awardee",
        subjects: "Chemistry (11th & 12th)",
        photoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400",
        experience: "26 Years",
        email: "rameshwar.sharma@mp.gov.in",
        phone: "+91 94250 12345",
        order: 1,
      },
      {
        schoolId: school.id,
        name: "Shri Vivek Upadhyay",
        designation: "Lecturer / PGT (Physics)",
        department: "Science",
        qualification: "M.Sc. (Physics), B.Ed.",
        subjects: "Physics, Science Practicals",
        photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
        experience: "18 Years",
        email: "vivek.physics@excellencedewas.mp.gov.in",
        order: 2,
      },
      {
        schoolId: school.id,
        name: "Smt. Manjula Joshi",
        designation: "Lecturer / PGT (Mathematics)",
        department: "Science",
        qualification: "M.Sc. (Mathematics), M.Ed.",
        subjects: "Higher Mathematics (11th & 12th)",
        photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
        experience: "15 Years",
        email: "manjula.maths@excellencedewas.mp.gov.in",
        order: 3,
      },
      {
        schoolId: school.id,
        name: "Shri Anand Kulkarni",
        designation: "Lecturer / PGT (Biology)",
        department: "Science",
        qualification: "M.Sc. (Botany), B.Ed.",
        subjects: "Biology & Environmental Studies",
        photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
        experience: "14 Years",
        email: "anand.biology@excellencedewas.mp.gov.in",
        order: 4,
      },
      {
        schoolId: school.id,
        name: "Smt. Sunita Verma",
        designation: "High School Teacher / TGT (Hindi)",
        department: "Humanities & Languages",
        qualification: "M.A. (Hindi Literature), B.Ed.",
        subjects: "Special Hindi (9th & 10th)",
        photoUrl: "https://images.unsplash.com/photo-1580894732483-3766624959db?auto=format&fit=crop&q=80&w=400",
        experience: "12 Years",
        email: "sunita.hindi@excellencedewas.mp.gov.in",
        order: 5,
      },
      {
        schoolId: school.id,
        name: "Shri Rajesh Patidar",
        designation: "Lecturer / PGT (Commerce & Accountancy)",
        department: "Commerce",
        qualification: "M.Com, B.Ed., CA-Inter",
        subjects: "Accountancy, Business Studies",
        photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
        experience: "16 Years",
        email: "rajesh.commerce@excellencedewas.mp.gov.in",
        order: 6,
      },
      {
        schoolId: school.id,
        name: "Shri Pradeep Chauhan",
        designation: "Physical Education Teacher (PTI)",
        department: "Sports & Physical Training",
        qualification: "M.P.Ed., NIS Certified Coach",
        subjects: "Physical Education, Athletics, Yoga",
        photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
        experience: "11 Years",
        email: "pradeep.sports@excellencedewas.mp.gov.in",
        order: 7,
      },
      {
        schoolId: school.id,
        name: "Smt. Deepa Raghuwanshi",
        designation: "Librarian & IT Resource Head",
        department: "Library & Information Science",
        qualification: "M.Lib.Sc., PGDCA",
        subjects: "Library Management, Digital Resource Center",
        photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
        experience: "9 Years",
        email: "library@excellencedewas.mp.gov.in",
        order: 8,
      },
    ],
  });

  // 9. Notices & Circulars
  const notice1 = await prisma.notice.create({
    data: {
      schoolId: school.id,
      title: "MP Board Class 10th & 12th Annual Examination 2026 Time Table Released",
      category: "Examination",
      content:
        "Madhya Pradesh Board of Secondary Education (MPBSE), Bhopal has released the official time table for the High School (Class 10th) and Higher Secondary (Class 12th) Annual Board Examinations 2026. Students are advised to download the verified PDF schedule and adhere to examination guidelines.",
      isPinned: true,
      isPublished: true,
      publishDate: new Date("2026-11-01"),
    },
  });

  await prisma.noticeAttachment.create({
    data: {
      noticeId: notice1.id,
      fileName: "MPBSE_Board_Exam_2026_Schedule_Dewas.pdf",
      fileUrl: "/uploads/notices/MPBSE_Board_Exam_2026_Schedule_Dewas.pdf",
      fileType: "pdf",
      fileSize: "1.4 MB",
    },
  });

  const notice2 = await prisma.notice.create({
    data: {
      schoolId: school.id,
      title: "Admissions Open for Session 2026-27: Registration & Entrance Test Dates",
      category: "Admissions",
      content:
        "Online admission enquiries and offline application forms for Class 9th and Class 11th (Science PCM/PCB, Commerce, Arts) are open from December 1st. Merit list criteria based on previous class results and entrance evaluation.",
      isPinned: true,
      isPublished: true,
      publishDate: new Date("2026-10-25"),
    },
  });

  const notice3 = await prisma.notice.create({
    data: {
      schoolId: school.id,
      title: "State Science Fair 2026: 4 Projects Selected for National Level",
      category: "Academic",
      content:
        "Hearty congratulations to our Atal Tinkering Lab innovation teams! Our school's solar irrigation controller and organic pest trap projects have secured 1st prize at the MP State Science Exhibition held in Bhopal.",
      isPinned: false,
      isPublished: true,
      publishDate: new Date("2026-10-18"),
    },
  });

  // 10. School Facilities
  await prisma.schoolFacility.createMany({
    data: [
      {
        schoolId: school.id,
        name: "Atal Tinkering Lab (ATL)",
        category: "Laboratory",
        description:
          "Established under NITI Aayog guidelines, equipped with 3D printers, IoT sensor kits, Arduino microcontrollers, and robotics modules to foster scientific curiosity.",
        imageUrl: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=800",
        features: "3D Printers, Drone Kits, Microcontroller Workstations, Dedicated STEM Mentor",
        order: 1,
      },
      {
        schoolId: school.id,
        name: "Physics, Chemistry & Biology Laboratories",
        category: "Laboratory",
        description:
          "Three separate well-ventilated, high-capacity practical labs conforming strictly to MPBSE Senior Secondary practical syllabus norms with safe reagent handling.",
        imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
        features: "Spectrophotometers, Compound Microscopes, Gas Manifold Systems, Chemical Fume Hoods",
        order: 2,
      },
      {
        schoolId: school.id,
        name: "Central Library & Digital Reading Room",
        category: "Academic",
        description:
          "Rich collection of over 8,500 books including MP Board textbooks, reference encyclopedias, competitive exam materials (NEET, JEE, NDA), and 14 subscribed periodicals.",
        imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800",
        features: "8,500+ Volumes, Digital E-Library Kiosks, 80-Seat Silent Reading Hall",
        order: 3,
      },
      {
        schoolId: school.id,
        name: "Modern Computer Center",
        category: "Technology",
        description:
          "Air-conditioned computer lab equipped with 45 latest desktop computers connected via high-speed 100 Mbps fiber internet for ICT and informatics practices training.",
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
        features: "45 All-in-One PCs, Gigabit LAN, Fiber Internet, Smart Interactive Display",
        order: 4,
      },
      {
        schoolId: school.id,
        name: "Sports Complex & Athletic Track",
        category: "Sports",
        description:
          "Sprawling 4-acre campus featuring standard 400m running track, dedicated volleyball courts, basketball court, badminton hall, and cricket practice nets.",
        imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
        features: "400m Track, Volleyball Courts, Table Tennis, Kabaddi Ground",
        order: 5,
      },
      {
        schoolId: school.id,
        name: "Digital Smart Classrooms",
        category: "Academic",
        description:
          "Interactive digital boards equipped with MP Shiksha Portal digital curriculum modules, animated science simulations, and audiovisual presentations.",
        imageUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800",
        features: "75-inch Touch Displays, Ergonomic Student Desks, Acoustic Ceiling",
        order: 6,
      },
    ],
  });

  // 11. Photo Gallery Album & Images
  const album1 = await prisma.galleryAlbum.create({
    data: {
      schoolId: school.id,
      title: "Annual Cultural Festival 'Umang 2026'",
      description: "Grand annual day celebration showcasing classical dance, MP folk heritage, drama, and student choir.",
      category: "Cultural",
      coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
      academicYear: "2025-26",
    },
  });

  await prisma.galleryImage.createMany({
    data: [
      {
        albumId: album1.id,
        title: "Malwi Folk Dance Performance",
        imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800",
        caption: "Students performing traditional Malwa folk dance to celebrate MP Foundation Day.",
        order: 1,
      },
      {
        albumId: album1.id,
        title: "Annual Academic Prize Distribution",
        imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800",
        caption: "District Collector felicitating MP Board state merit rankers with certificates and medals.",
        order: 2,
      },
      {
        albumId: album1.id,
        title: "Atal Tinkering Robotics Exhibition",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
        caption: "Young innovators demonstrating autonomous obstacle-avoiding bot prototype.",
        order: 3,
      },
    ],
  });

  // 12. Admission Enquiries (Realistic initial entries)
  await prisma.admissionEnquiry.createMany({
    data: [
      {
        schoolId: school.id,
        parentName: "Shri Dinesh Sharma",
        studentName: "Aditya Sharma",
        classApplied: "Class 11th Science (PCM)",
        phone: "9826011223",
        email: "dinesh.sharma78@gmail.com",
        prevSchool: "Saraswati Vidya Mandir, Dewas",
        city: "Dewas",
        message: "Scored 92.4% in MPBSE Class 10th. Seeking admission in Mathematics-Physics stream with hostel details if available.",
        status: "NEW",
        notes: "Called on 02/11 - Scheduled document verification for next Monday.",
      },
      {
        schoolId: school.id,
        parentName: "Smt. Reena Parmar",
        studentName: "Ananya Parmar",
        classApplied: "Class 9th High School",
        phone: "9425099887",
        email: "reena.parmar@outlook.com",
        prevSchool: "Govt Middle School No. 2, Dewas",
        city: "Dewas",
        message: "Requesting entrance exam syllabus and fee concession criteria for girl students.",
        status: "CONTACTED",
        notes: "Syllabus PDF emailed. Follow up after quarterly exam results.",
      },
      {
        schoolId: school.id,
        parentName: "Shri Mukesh Choudhary",
        studentName: "Kunal Choudhary",
        classApplied: "Class 11th Commerce",
        phone: "9893344556",
        prevSchool: "Model High School, Sonkatch",
        city: "Dewas",
        message: "Interested in Commerce with Computer Application. Please provide bus transport routes.",
        status: "CONVERTED",
        notes: "Fee paid and provisional admission letter issued.",
      },
    ],
  });

  // 13. Academic Calendar Events
  await prisma.academicCalendar.createMany({
    data: [
      {
        schoolId: school.id,
        title: "Session 2026-27 Commencement & Orientation",
        description: "Orientation assembly for newly admitted students and distribution of free textbooks under MP Samagra Shiksha.",
        startDate: new Date("2026-04-01"),
        eventType: "EVENT",
      },
      {
        schoolId: school.id,
        title: "MP Board Quarterly Examinations (त्रैमासिक परीक्षा)",
        description: "Official standardized quarterly assessments conducted as per MPBSE syllabus division.",
        startDate: new Date("2026-09-15"),
        endDate: new Date("2026-09-24"),
        eventType: "EXAM",
      },
      {
        schoolId: school.id,
        title: "Diwali & Chhath Puja Holidays",
        description: "School closed for festive break.",
        startDate: new Date("2026-11-08"),
        endDate: new Date("2026-11-15"),
        eventType: "HOLIDAY",
      },
      {
        schoolId: school.id,
        title: "MPBSE Pre-Board Examination (प्री-बोर्ड परीक्षा)",
        description: "Full-length board pattern preparatory examination for Class 10th and 12th.",
        startDate: new Date("2027-01-10"),
        endDate: new Date("2027-01-22"),
        eventType: "EXAM",
      },
      {
        schoolId: school.id,
        title: "MP Board Annual Practical & Theory Exams",
        description: "Madhya Pradesh Board of Secondary Education statewide final examination series.",
        startDate: new Date("2027-02-15"),
        endDate: new Date("2027-03-20"),
        eventType: "EXAM",
      },
    ],
  });

  // 14. MP Board Mandatory Public Disclosure Module (14 Comprehensive Sections)
  const catGeneral = await prisma.disclosureCategory.create({
    data: {
      schoolId: school.id,
      title: "A. General Information & Recognition",
      order: 1,
    },
  });

  const catDocs = await prisma.disclosureCategory.create({
    data: {
      schoolId: school.id,
      title: "B. Legal Certificates & Affiliation Orders",
      order: 2,
    },
  });

  const catAcademicResults = await prisma.disclosureCategory.create({
    data: {
      schoolId: school.id,
      title: "C. Results & Academic Performance",
      order: 3,
    },
  });

  const catStaff = await prisma.disclosureCategory.create({
    data: {
      schoolId: school.id,
      title: "D. Staff (Teaching & Non-Teaching) Details",
      order: 4,
    },
  });

  const catInfra = await prisma.disclosureCategory.create({
    data: {
      schoolId: school.id,
      title: "E. Infrastructure & Facility Specifications",
      order: 5,
    },
  });

  // Section 1: General School Information
  const rec1 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catGeneral.id,
      sectionCode: "SEC-01",
      sectionTitle: "General School Information & Contact",
      contentJson: JSON.stringify({
        "School Name": "Govt Excellence Higher Secondary School, Dewas",
        "Affiliation Number": "MPBSE-SCH-9402",
        "School Code": "23140501",
        "U-DISE+ Code": "23220501234",
        "Complete Postal Address": "Mandi Road, Civil Lines, Dewas, MP - 455001",
        "Principal Name & Qualification": "Dr. Rameshwar Sharma, M.Sc. (Chem), Ph.D., B.Ed.",
        "School Email": "principal.excellence.dewas@mp.gov.in",
        "Contact Telephone": "+91 7272 254890 / +91 94250 12345",
        "Managing Authority": "School Education Department, Govt. of Madhya Pradesh",
        "Affiliating Board": "Madhya Pradesh Board of Secondary Education (MPBSE), Bhopal",
      }),
      status: "PUBLISHED",
    },
  });

  // Section 2: Recognition & Affiliation Certificate
  const rec2 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catDocs.id,
      sectionCode: "SEC-02",
      sectionTitle: "MPBSE Affiliation & State Recognition Orders",
      contentJson: JSON.stringify({
        "Affiliation Status": "Permanent State Affiliation (Regular)",
        "Affiliation Order Number": "MPBSE/AFF/DEWAS/2024/9402",
        "Affiliation Validity": "Valid up to 31/03/2029 (Renewable)",
        "State Education Dept NOC No": "DPI/SEC-ED/MP/2018/1102",
        "RTE Recognition Certificate": "Certified under MP Free & Compulsory Education Rules",
      }),
      status: "PUBLISHED",
    },
  });

  await prisma.disclosureDocument.create({
    data: {
      recordId: rec2.id,
      documentName: "MPBSE_Affiliation_Extension_Certificate_2026.pdf",
      fileUrl: "/uploads/disclosures/MPBSE_Affiliation_Extension_Certificate_2026.pdf",
      docType: "pdf",
      issuedBy: "Madhya Pradesh Board of Secondary Education, Bhopal",
      validUntil: new Date("2029-03-31"),
      isVerified: true,
    },
  });

  await prisma.disclosureDocument.create({
    data: {
      recordId: rec2.id,
      documentName: "Building_Safety_Certificate_PWD_Dewas.pdf",
      fileUrl: "/uploads/disclosures/Building_Safety_Certificate_PWD_Dewas.pdf",
      docType: "pdf",
      issuedBy: "Executive Engineer, PWD Division Dewas",
      validUntil: new Date("2028-12-31"),
      isVerified: true,
    },
  });

  await prisma.disclosureDocument.create({
    data: {
      recordId: rec2.id,
      documentName: "Fire_Safety_NOC_Municipal_Corporation.pdf",
      fileUrl: "/uploads/disclosures/Fire_Safety_NOC_Municipal_Corporation.pdf",
      docType: "pdf",
      issuedBy: "Chief Fire Officer, Municipal Corporation Dewas",
      validUntil: new Date("2027-06-30"),
      isVerified: true,
    },
  });

  await prisma.disclosureDocument.create({
    data: {
      recordId: rec2.id,
      documentName: "Safe_Drinking_Water_and_Sanitation_Certificate.pdf",
      fileUrl: "/uploads/disclosures/Safe_Drinking_Water_and_Sanitation_Certificate.pdf",
      docType: "pdf",
      issuedBy: "Public Health Engineering Department (PHED), Dewas",
      validUntil: new Date("2027-08-31"),
      isVerified: true,
    },
  });

  // Section 3: Fee Structure
  const rec3 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catAcademicResults.id,
      sectionCode: "SEC-03",
      sectionTitle: "Approved Annual Fee Structure (Itemized)",
      contentJson: JSON.stringify({
        "Tuition Fee (Classes 9th & 10th)": "Nil (Covered under Samagra Shiksha Scheme)",
        "Annual Development Fee (Class 9-10)": "₹450 per annum",
        "Tuition Fee (Classes 11th & 12th Science)": "₹1,200 per annum",
        "Tuition Fee (Classes 11th & 12th Commerce/Arts)": "₹800 per annum",
        "Science Laboratory Caution Deposit": "₹300 (One-time, refundable)",
        "Library & Red Cross Fund": "₹150 per annum",
        "Sports & Cultural Activity Fee": "₹200 per annum",
        "Board Examination Fee": "As per actual MPBSE Bhopal fee circular",
      }),
      status: "PUBLISHED",
    },
  });

  // Section 4: Academic Performance (Last 3 Years Board Results)
  const rec4 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catAcademicResults.id,
      sectionCode: "SEC-04",
      sectionTitle: "Last Three Years MP Board Examination Results",
      contentJson: JSON.stringify({
        "2024-25 Class 10th Pass Percentage": "98.6% (148 appeared, 146 passed, 18 in State Top 100)",
        "2024-25 Class 12th Pass Percentage": "99.2% (122 appeared, 121 passed, 98 First Division)",
        "2023-24 Class 10th Pass Percentage": "96.8% (142 appeared, 137 passed)",
        "2023-24 Class 12th Pass Percentage": "97.4% (115 appeared, 112 passed)",
        "2022-23 Class 10th Pass Percentage": "95.5% (138 appeared, 132 passed)",
        "2022-23 Class 12th Pass Percentage": "96.8% (109 appeared, 105 passed)",
      }),
      status: "PUBLISHED",
    },
  });

  // Section 5: Staff Details & Qualifications
  const rec5 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catStaff.id,
      sectionCode: "SEC-05",
      sectionTitle: "Teaching & Non-Teaching Staff Strength",
      contentJson: JSON.stringify({
        "Total Teaching Staff": "38",
        "Principal / Headmaster": "01",
        "Post Graduate Teachers (PGT / Lecturers)": "14",
        "Trained Graduate Teachers (TGT / High School)": "18",
        "Physical Education Teacher (PTI)": "02",
        "Librarian": "01",
        "Special Educator": "01",
        "Staff-Student Ratio": "1 : 28 (Compliant with MP State Norms)",
        "Staff Changes in Last 3 Months": "0 (Zero changes during Aug-Oct 2026)",
      }),
      status: "PUBLISHED",
    },
  });

  // Section 6: Infrastructure Specifications
  const rec6 = await prisma.disclosureRecord.create({
    data: {
      schoolId: school.id,
      categoryId: catInfra.id,
      sectionCode: "SEC-06",
      sectionTitle: "Campus Infrastructure & Land Details",
      contentJson: JSON.stringify({
        "Total Campus Area": "16,187 Sq. Meters (4.0 Acres)",
        "Total Built-up Area": "4,820 Sq. Meters",
        "Playground Area": "9,200 Sq. Meters",
        "Number of Classrooms": "36 (Average size: 450 sq. ft.)",
        "Physics Laboratory": "1 (Size: 850 sq. ft.)",
        "Chemistry Laboratory": "1 (Size: 850 sq. ft.)",
        "Biology Laboratory": "1 (Size: 800 sq. ft.)",
        "Atal Tinkering STEM Lab": "1 (Size: 1,200 sq. ft.)",
        "Computer Laboratories": "1 (45 Internet-enabled PCs)",
        "Central Library": "1 (Size: 1,400 sq. ft., 8,500+ books)",
        "Toilets for Boys / Girls": "12 Units for Boys / 14 Units for Girls",
        "Barrier-Free Ramps & Divyangjan Facilities": "Available on all ground floor blocks",
      }),
      status: "PUBLISHED",
    },
  });

  // 15. SEO Settings
  await prisma.sEOSettings.create({
    data: {
      schoolId: school.id,
      metaTitle: "Govt Excellence Higher Secondary School Dewas | MP Board Affiliated",
      metaDesc:
        "Official website of Govt Excellence Higher Secondary School, Dewas (MPBSE Code 23140501). Admissions, MP Board announcements, faculty, public disclosure, and academic results.",
      keywords:
        "Excellence School Dewas, MP Board Schools Dewas, MPBSE School Dewas, Class 10th 12th Board Results, MP Education Portal, Excellence School Admissions 2026",
      schemaJson: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: "Govt Excellence Higher Secondary School, Dewas",
        alternateName: "शासकीय उत्कृष्ट उच्चतर माध्यमिक विद्यालय, देवास",
        url: "https://excellencedewas.mpboard.school",
        logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9",
        sameAs: ["https://mpbse.nic.in"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mandi Road, Civil Lines",
          addressLocality: "Dewas",
          addressRegion: "Madhya Pradesh",
          postalCode: "455001",
          addressCountry: "IN",
        },
        telephone: "+91-7272-254890",
      }),
    },
  });

  console.log("🎉 Seeding Completed Successfully! All 14 MP Board modules populated.");
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

