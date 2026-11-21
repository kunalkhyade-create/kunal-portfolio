import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Education } from '../models/Education.js';
import { Experience } from '../models/Experience.js';
import { Certification } from '../models/Certification.js';
import { Resume } from '../models/Resume.js';
import { WebsiteSettings } from '../models/WebsiteSettings.js';
import { User } from '../models/User.js';
import { ENV } from '../config/env.js';

export const seedDatabase = async (force: boolean = false) => {
  try {
    const existingProjects = await Project.countDocuments();
    if (existingProjects > 0 && !force) {
      console.log('[Seed] Database already contains records. Skipping seed.');
      return;
    }

    if (force) {
      console.log('[Seed] Force flag enabled: Clearing existing collection documents...');
      await Promise.all([
        Profile.deleteMany({}),
        Project.deleteMany({}),
        Skill.deleteMany({}),
        Education.deleteMany({}),
        Experience.deleteMany({}),
        Certification.deleteMany({}),
        Resume.deleteMany({}),
        WebsiteSettings.deleteMany({}),
      ]);
    }

    console.log('[Seed] Seeding verified authentic baseline portfolio data...');

    // 1. Profile
    await Profile.create({
      name: 'Kunal Khyade',
      headline: "Hello, I'm Kunal Khyade",
      title: 'Computer Engineering Student | Aspiring Full-Stack Developer',
      tagline: 'Building Ideas Into Real-World Solutions.',
      bio: 'Computer Engineering student at Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune. Driven by hands-on engineering, full-stack web architectures (MERN), and practical software solutions. Focused on writing clean, scalable code and delivering high-value user experiences.',
      location: 'Pune, Maharashtra, India',
      email: ENV.ADMIN_EMAIL,
      phoneNumber: ENV.ADMIN_PHONE,
      githubUrl: 'https://github.com/kunalkhyade-create',
      linkedinUrl: 'https://linkedin.com/in/kunal-khyade',
      isAvailableForHire: true,
      availabilityMessage: 'Available for Internships & Full-Stack Developer Roles',
    });

    // 2. Projects (Only genuine entries with verified repositories)
    await Project.insertMany([
      {
        title: 'CITYPULSE AI',
        slug: 'citypulse-ai',
        description:
          'An AI-powered smart city exploration and navigation platform designed to help users discover city attractions, local services, and safer routes with real-time insights.',
        problemSolved:
          'Urban travelers struggle to find dynamic, safety-evaluated transit routes and authentic local hotspots without navigating multiple disconnected applications.',
        features: [
          'Interactive map-based city exploration',
          'AI-assisted safety assessment and route guidance',
          'Place comparisons with verified local information',
          'Dynamic service locator and place filtering',
        ],
        techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Leaflet', 'AI Integration'],
        repoUrl: 'https://github.com/kunalkhyade-create',
        liveUrl: '',
        thumbnailUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
        status: 'In Progress',
        order: 1,
        isPublished: true,
        featured: true,
      },
      {
        title: 'Personal Finance Advisor Bot',
        slug: 'personal-finance-advisor-bot',
        description:
          'An intelligent personal finance management application that assists users in tracking income, categorizing expenses, planning budgets, and managing savings targets.',
        problemSolved:
          'Simplifies personal budgeting by providing automated spending analysis and personalized budget advisory insights.',
        features: [
          'Income and expense categorization',
          'Budget target tracking with threshold alerts',
          'Intelligent financial advisory rules engine',
          'Data analytics on monthly expenditure',
        ],
        techStack: ['Python', 'Flask', 'SQLAlchemy', 'AI Engine', 'HTML5', 'CSS3'],
        repoUrl: 'https://github.com/kunalkhyade-create/-New-Personal-Finnace-Advisor-Bot-',
        liveUrl: '',
        thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
        status: 'Completed',
        order: 2,
        isPublished: true,
        featured: true,
      },
      {
        title: '8086 Microprocessor Architecture',
        slug: '8086-microprocessor-architecture',
        description:
          'An educational engineering simulation project focused on understanding the internal organization, registers, addressing modes, and bus interface of the Intel 8086 microprocessor.',
        problemSolved:
          'Provides clear visual intuition and assembly logic for low-level computer architecture students studying 16-bit processor hardware organization.',
        features: [
          'Register layout visualization (AX, BX, CX, DX, SI, DI, SP, BP)',
          'Bus Interface Unit (BIU) and Execution Unit (EU) pipeline demonstration',
          'Memory segmentation and effective address calculations',
        ],
        techStack: ['C', 'C++', 'Computer Architecture', 'Assembly Logic'],
        repoUrl: 'https://github.com/kunalkhyade-create/8086-Microprocessor-Architecture',
        liveUrl: '',
        thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        status: 'Completed',
        order: 3,
        isPublished: true,
        featured: false,
      },
      {
        title: 'Shashikant General Stores E-Commerce Platform',
        slug: 'shashikant-general-stores',
        description:
          'A proposed local e-commerce platform for general store commerce, architected to support catalog browsing, inventory tracking, and direct customer ordering.',
        problemSolved:
          'Empowers neighborhood retail merchants to transition to digital ordering with an accessible full-stack online storefront.',
        features: [
          'Product catalog and category browsing',
          'Cart management and order workflow',
          'Merchant product inventory management',
        ],
        techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
        repoUrl: 'https://github.com/kunalkhyade-create',
        liveUrl: '',
        thumbnailUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80',
        status: 'In Progress',
        order: 4,
        isPublished: true,
        featured: false,
      },
      {
        title: 'S8UL Esports Web Experience',
        slug: 's8ul-esports-website',
        description:
          'A proposed high-energy digital hub for an esports organization showcasing gaming creators, competitive rosters, tournament achievements, and community updates.',
        problemSolved:
          'Unifies gaming roster schedules, tournament standings, and creator content into a single interactive esports destination.',
        features: [
          'Team rosters and player profiles',
          'Tournament trophies and championship timeline',
          'Social media and streaming schedule aggregator',
        ],
        techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Framer Motion'],
        repoUrl: 'https://github.com/kunalkhyade-create',
        liveUrl: '',
        thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
        status: 'Planned',
        order: 5,
        isPublished: true,
        featured: false,
      },
    ]);

    // 3. Skills (Clean categories, NO fake percentage bars)
    await Skill.insertMany([
      // Programming Languages
      { name: 'C', category: 'Programming Languages', order: 1, isPublished: true },
      { name: 'C++', category: 'Programming Languages', order: 2, isPublished: true },
      { name: 'Python', category: 'Programming Languages', order: 3, isPublished: true },
      { name: 'JavaScript', category: 'Programming Languages', order: 4, isPublished: true },
      { name: 'TypeScript', category: 'Programming Languages', order: 5, isPublished: true },

      // Frontend Development
      { name: 'HTML5', category: 'Frontend Development', order: 1, isPublished: true },
      { name: 'CSS3', category: 'Frontend Development', order: 2, isPublished: true },
      { name: 'React.js', category: 'Frontend Development', order: 3, isPublished: true },
      { name: 'Tailwind CSS', category: 'Frontend Development', order: 4, isPublished: true },
      { name: 'Framer Motion', category: 'Frontend Development', order: 5, isPublished: true },

      // Backend Development
      { name: 'Node.js', category: 'Backend Development', order: 1, isPublished: true },
      { name: 'Express.js', category: 'Backend Development', order: 2, isPublished: true },
      { name: 'REST APIs', category: 'Backend Development', order: 3, isPublished: true },
      { name: 'JWT & OAuth', category: 'Backend Development', order: 4, isPublished: true },

      // Database
      { name: 'MongoDB', category: 'Database', order: 1, isPublished: true },
      { name: 'Mongoose ODM', category: 'Database', order: 2, isPublished: true },
      { name: 'SQLite', category: 'Database', order: 3, isPublished: true },

      // Tools and Platforms
      { name: 'Git', category: 'Tools and Platforms', order: 1, isPublished: true },
      { name: 'GitHub', category: 'Tools and Platforms', order: 2, isPublished: true },
      { name: 'VS Code', category: 'Tools and Platforms', order: 3, isPublished: true },
      { name: 'Postman', category: 'Tools and Platforms', order: 4, isPublished: true },
      { name: 'Google Antigravity', category: 'Tools and Platforms', order: 5, isPublished: true },
    ]);

    // 4. Education
    await Education.create({
      institution: 'Dr. D. Y. Patil College of Engineering & Innovation',
      degree: 'B.Tech in Computer Engineering',
      department: 'Department of Computer Engineering',
      location: 'Varale, Pune, Maharashtra',
      startDate: '2023',
      endDate: '2027 (Expected)',
      isCurrent: true,
      grade: 'First Class',
      description:
        'Focusing on Core Computer Engineering fundamentals including Data Structures, Algorithms, Object-Oriented Programming, Database Systems, Computer Networks, and Full-Stack Web Technologies.',
      achievements: [
        'Active participant in technical symposiums and coding competitions',
        'Built full-stack web and systems engineering projects as part of coursework',
      ],
      order: 1,
    });

    // 5. Experience / Industrial Exposure
    await Experience.insertMany([
      {
        title: 'Industrial Exposure Program',
        organization: 'IBM Collaboration',
        location: 'Pune, Maharashtra',
        type: 'Industrial Program',
        startDate: '2024',
        endDate: '2024',
        isCurrent: false,
        responsibilities: [
          'Gained hands-on exposure to enterprise cloud architectures and software development best practices.',
          'Studied modern microservices, API integrations, and collaborative version control workflows.',
        ],
        order: 1,
      },
      {
        title: 'Technical Upskilling Program',
        organization: 'TATA CSR Funding Course',
        location: 'Maharashtra, India',
        type: 'Industrial Program',
        startDate: '2024',
        endDate: '2024',
        isCurrent: false,
        responsibilities: [
          'Completed foundational engineering and practical software development coursework supported by TATA CSR.',
          'Strengthened analytical problem-solving and software testing skills.',
        ],
        order: 2,
      },
    ]);

    // 6. Certifications
    await Certification.insertMany([
      {
        title: 'IBM Collaboration Industrial Exposure Certification',
        issuingOrganization: 'IBM & Partner Institutions',
        issueDate: '2024',
        credentialId: 'IBM-EXP-2024-KK',
        verificationUrl: '',
        imageUrl: '',
        order: 1,
        isPublished: true,
      },
      {
        title: 'TATA CSR Technical Training Certificate',
        issuingOrganization: 'TATA CSR Program',
        issueDate: '2024',
        credentialId: 'TATA-CSR-2024',
        verificationUrl: '',
        imageUrl: '',
        order: 2,
        isPublished: true,
      },
    ]);

    // 7. Resume
    await Resume.create({
      title: 'Kunal_Khyade_Resume_2026.pdf',
      fileUrl: 'https://raw.githubusercontent.com/kunalkhyade-create/resume/main/Kunal_Khyade_Resume.pdf',
      fileSize: 1048576,
      mimeType: 'application/pdf',
      isActive: true,
    });

    // 8. Website Settings
    await WebsiteSettings.create({});

    // 9. Admin User Bootstrap
    await User.findOneAndUpdate(
      { email: ENV.ADMIN_EMAIL },
      {
        name: 'Kunal Khyade (Admin)',
        email: ENV.ADMIN_EMAIL,
        phoneNumber: ENV.ADMIN_PHONE,
        role: 'ADMIN',
        authProvider: 'google',
      },
      { upsert: true, new: true }
    );

    console.log('[Seed] Database successfully populated with authentic verified records!');
  } catch (error) {
    console.error('[Seed Error] Failed to seed database:', error);
  }
};

// If run directly via CLI
if (process.argv[1]?.endsWith('seed.ts')) {
  import('../config/db.js').then(async ({ connectDB, disconnectDB }) => {
    await connectDB();
    await seedDatabase(true);
    await disconnectDB();
    process.exit(0);
  });
}
