import { 
  GraduationCap, 
  BookOpen, 
  Library, 
  Hotel, 
  Home, 
  Building2, 
  Heart, 
  Wallet, 
  Package, 
  Ship, 
  Plane, 
  Dumbbell, 
  Wifi, 
  UtensilsCrossed, 
  Milk, 
  Droplet, 
  ShieldCheck, 
  Trophy, 
  Music, 
  Users, 
  Briefcase, 
  ParkingCircle 
} from "lucide-react";

export interface ModuleData {
  id: string;
  icon: any;
  name: string;
  color: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
  image: string;
  videoUrl: string;
}

export const modulesData: ModuleData[] = [
  {
    id: "tuition-coaching",
    icon: GraduationCap,
    name: "Tuition & Coaching Management",
    color: "from-blue-500 to-blue-600",
    title: "Tuition & Coaching Management System",
    description: "Streamline your coaching classes with automated fee collection, attendance tracking, and student management.",
    detailedDescription: "Our Tuition & Coaching Management module is designed specifically for educational institutions and coaching centers. Automate fee collection with flexible payment schedules, track student attendance, manage batches, send automated reminders, and generate comprehensive reports. Perfect for coaching classes, tuition centers, and educational institutes of all sizes.",
    features: [
      "Automated fee collection with flexible schedules",
      "Student attendance tracking and management",
      "Batch and course management",
      "Automated payment reminders via WhatsApp & SMS",
      "Performance tracking and report cards",
      "Parent communication portal",
      "Multi-location support for franchises"
    ],
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "elearning-courses",
    icon: BookOpen,
    name: "E-Learning & Course Subscriptions",
    color: "from-purple-500 to-purple-600",
    title: "E-Learning & Course Subscription Platform",
    description: "Manage online courses, subscriptions, and digital content delivery with automated recurring billing.",
    detailedDescription: "Transform your online education business with our comprehensive E-Learning module. Handle course subscriptions, manage digital content access, automate recurring payments, track student progress, and deliver certificates. Ideal for online course creators, digital academies, and educational content providers.",
    features: [
      "Subscription-based course access management",
      "Automated recurring billing (monthly/quarterly/yearly)",
      "Digital certificate generation",
      "Student progress tracking",
      "Content drip scheduling",
      "Multi-tier subscription plans",
      "Integrated payment gateway"
    ],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "library-membership",
    icon: Library,
    name: "Library & Study Circle Membership",
    color: "from-indigo-500 to-indigo-600",
    title: "Library & Study Circle Management",
    description: "Manage library memberships, study room bookings, and automated subscription renewals effortlessly.",
    detailedDescription: "Our Library Management module helps you run modern libraries and study circles efficiently. Manage member subscriptions, track book inventory, handle study room bookings, automate late fee collection, and send renewal reminders. Perfect for libraries, reading rooms, and study centers.",
    features: [
      "Membership subscription management",
      "Book inventory and lending tracking",
      "Study room booking system",
      "Automated late fee calculation",
      "Membership renewal reminders",
      "Digital library card generation",
      "Fine and deposit management"
    ],
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "hostel-dormitory",
    icon: Hotel,
    name: "Hostel & Dormitory Administration",
    color: "from-pink-500 to-pink-600",
    title: "Hostel & Dormitory Management System",
    description: "Complete hostel management with rent collection, room allocation, and mess billing automation.",
    detailedDescription: "Simplify hostel operations with our comprehensive management system. Handle room allocations, collect monthly rent, manage mess billing, track maintenance requests, and automate deposit management. Ideal for student hostels, dormitories, and residential facilities.",
    features: [
      "Automated monthly rent collection",
      "Room allocation and occupancy tracking",
      "Mess billing management",
      "Maintenance request tracking",
      "Security deposit handling",
      "Visitor management system",
      "Expense tracking and reporting"
    ],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "pg-coliving",
    icon: Home,
    name: "PG & Co-Living Management",
    color: "from-rose-500 to-rose-600",
    title: "PG & Co-Living Space Management",
    description: "Streamline paying guest and co-living operations with automated rent, utilities, and amenity billing.",
    detailedDescription: "Modern PG and co-living management made easy. Automate rent collection, split utility bills, manage shared amenities, track occupancy, handle advance payments, and maintain tenant records. Perfect for PG owners, co-living spaces, and shared accommodation providers.",
    features: [
      "Automated monthly rent and utilities billing",
      "Shared amenity cost splitting",
      "Advance payment and deposit tracking",
      "Occupancy and vacancy management",
      "Maintenance and complaint tracking",
      "Tenant agreement management",
      "Utility meter reading automation"
    ],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "housing-society",
    icon: Building2,
    name: "Housing Society & RWA Maintenance",
    color: "from-orange-500 to-orange-600",
    title: "Housing Society & RWA Management",
    description: "Comprehensive society management with maintenance billing, amenity booking, and complaint tracking.",
    detailedDescription: "Transform your housing society operations with our all-in-one management platform. Automate maintenance collection, manage vendor payments, handle amenity bookings, track complaints, conduct polls, and maintain comprehensive records. Ideal for housing societies, apartment complexes, and RWAs.",
    features: [
      "Automated maintenance bill generation",
      "Amenity booking and management",
      "Visitor and vehicle management",
      "Complaint and request tracking",
      "Online voting and polling system",
      "Vendor and staff management",
      "Financial reports and transparency"
    ],
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "ngo-trust",
    icon: Heart,
    name: "NGO & Trust Fund Management",
    color: "from-red-500 to-red-600",
    title: "NGO & Trust Fund Management System",
    description: "Transparent fund management for NGOs with automated donation tracking and audit-ready reports.",
    detailedDescription: "Empower your NGO with transparent financial management. Track donations, manage recurring contributors, generate receipts, maintain donor database, create audit reports, and ensure compliance. Perfect for NGOs, charitable trusts, and non-profit organizations.",
    features: [
      "Automated donation receipt generation",
      "Recurring donor management",
      "Fund allocation tracking",
      "80G certificate generation",
      "Donor communication portal",
      "Campaign and project tracking",
      "Audit-ready financial reports"
    ],
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "zakat-donation",
    icon: Wallet,
    name: "Zakat & Cash Donation Management",
    color: "from-green-500 to-green-600",
    title: "Zakat & Cash Donation System",
    description: "Specialized system for managing Zakat collections and cash donations with complete transparency.",
    detailedDescription: "Manage Islamic charitable giving with our specialized Zakat management system. Handle Zakat al-Mal, Zakat al-Fitr, Sadaqah, and other donations. Automated calculations, transparent tracking, beneficiary management, and comprehensive reporting. Ideal for mosques, Islamic centers, and charitable organizations.",
    features: [
      "Zakat calculation tools",
      "Automated donation collection",
      "Beneficiary management and distribution",
      "Campaign-specific tracking",
      "Transparent fund utilization reports",
      "Receipt and acknowledgment automation",
      "Multi-currency support"
    ],
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "material-donation",
    icon: Package,
    name: "Material Donation Management (In-Kind)",
    color: "from-teal-500 to-teal-600",
    title: "Material & In-Kind Donation Management",
    description: "Track and manage non-monetary donations including goods, materials, and in-kind contributions.",
    detailedDescription: "Complete in-kind donation management solution. Track material donations, manage inventory, handle donor acknowledgments, maintain warehouse records, and generate tax receipts. Perfect for organizations handling food drives, clothing donations, and material contributions.",
    features: [
      "Material donation tracking",
      "Inventory management",
      "Donor acknowledgment system",
      "Warehouse and storage management",
      "Distribution tracking",
      "Valuation and tax receipt generation",
      "Photo documentation support"
    ],
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "qurbani-management",
    icon: Ship,
    name: "Qurbani & Seasonal Sacrifice Management",
    color: "from-cyan-500 to-cyan-600",
    title: "Qurbani & Sacrifice Management System",
    description: "Manage seasonal sacrifice programs with booking, payment collection, and distribution tracking.",
    detailedDescription: "Specialized system for managing Qurbani and seasonal sacrifice programs. Handle advance bookings, collect payments, manage distribution lists, track logistics, and generate reports. Ideal for Islamic organizations, mosques, and charitable trusts during Eid and other occasions.",
    features: [
      "Advance booking and payment collection",
      "Share-based and full sacrifice management",
      "Distribution list management",
      "Beneficiary tracking",
      "Vendor and logistics coordination",
      "Photo and video documentation",
      "Real-time status updates"
    ],
    image: "https://images.unsplash.com/photo-1583521214690-73421a1829a9?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "pilgrimage-travel",
    icon: Plane,
    name: "Pilgrimage & Travel Booking Management",
    color: "from-sky-500 to-sky-600",
    title: "Pilgrimage & Travel Management System",
    description: "Complete travel management for pilgrimage groups with booking, payment plans, and itinerary tracking.",
    detailedDescription: "Comprehensive solution for managing pilgrimage and religious travel. Handle group bookings, installment payments, visa processing, accommodation management, and itinerary planning. Perfect for travel agencies, religious organizations, and pilgrimage operators.",
    features: [
      "Group booking management",
      "Installment payment collection",
      "Visa and documentation tracking",
      "Accommodation and transport coordination",
      "Itinerary management",
      "Emergency contact database",
      "Travel insurance integration"
    ],
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "fitness-wellness",
    icon: Dumbbell,
    name: "Fitness & Wellness Club Management",
    color: "from-lime-500 to-lime-600",
    title: "Fitness & Wellness Club System",
    description: "All-in-one gym and fitness center management with membership, classes, and payment automation.",
    detailedDescription: "Transform your fitness business with our comprehensive management system. Automate membership billing, manage class schedules, track attendance, handle personal training sessions, and maintain equipment logs. Perfect for gyms, fitness studios, yoga centers, and wellness clubs.",
    features: [
      "Automated membership renewal",
      "Class scheduling and booking",
      "Attendance tracking with biometric integration",
      "Personal trainer session management",
      "Equipment maintenance tracking",
      "Body metrics and progress tracking",
      "Mobile app for members"
    ],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "cable-isp",
    icon: Wifi,
    name: "Cable & ISP Subscriber Management",
    color: "from-violet-500 to-violet-600",
    title: "Cable & ISP Management System",
    description: "Subscriber management for cable TV and internet providers with automated billing and support.",
    detailedDescription: "Comprehensive solution for cable operators and ISPs. Manage subscribers, automate monthly billing, handle plan changes, track service requests, monitor payment collections, and generate revenue reports. Ideal for cable TV operators, internet service providers, and broadband companies.",
    features: [
      "Subscriber lifecycle management",
      "Automated monthly billing",
      "Plan upgrade/downgrade handling",
      "Service request tracking",
      "Payment collection automation",
      "Technician dispatch management",
      "Revenue and collection reports"
    ],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "tiffin-mess",
    icon: UtensilsCrossed,
    name: "Daily Tiffin & Mess Management",
    color: "from-amber-500 to-amber-600",
    title: "Tiffin & Mess Service Management",
    description: "Streamline tiffin and mess services with subscription management, menu planning, and delivery tracking.",
    detailedDescription: "Complete management solution for tiffin services and mess operations. Handle subscriptions, plan menus, track deliveries, manage customer preferences, automate billing, and maintain quality standards. Perfect for tiffin services, mess contractors, and meal delivery businesses.",
    features: [
      "Subscription plan management",
      "Menu planning and rotation",
      "Delivery route optimization",
      "Customer dietary preference tracking",
      "Automated billing and payment",
      "Feedback and rating system",
      "Inventory and ingredient management"
    ],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "milk-newspaper",
    icon: Milk,
    name: "Milk & Newspaper Delivery Manager",
    color: "from-yellow-500 to-yellow-600",
    title: "Milk & Newspaper Delivery System",
    description: "Manage daily delivery subscriptions with automated billing, route planning, and customer communication.",
    detailedDescription: "Optimize your daily delivery business with our specialized management system. Handle subscriptions, automate daily billing, plan delivery routes, track deliveries, manage customer pauses, and maintain delivery staff records. Ideal for milk dairies, newspaper vendors, and daily delivery services.",
    features: [
      "Subscription and recurring billing",
      "Daily delivery tracking",
      "Route optimization",
      "Vacation pause management",
      "Delivery staff management",
      "Customer notification system",
      "Payment collection tracking"
    ],
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "water-supply",
    icon: Droplet,
    name: "Water Jar Supply Chain",
    color: "from-blue-400 to-blue-500",
    title: "Water Jar Supply Management",
    description: "Complete solution for water jar delivery business with order management and automated billing.",
    detailedDescription: "Streamline your water jar delivery business. Manage customer subscriptions, track jar inventory, automate billing, schedule deliveries, handle deposits, and maintain quality standards. Perfect for packaged water suppliers, jar delivery services, and water distribution businesses.",
    features: [
      "Customer subscription management",
      "Jar inventory and deposit tracking",
      "Automated delivery scheduling",
      "Quality testing records",
      "Delivery route planning",
      "Payment and deposit management",
      "Customer order history"
    ],
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "security-agency",
    icon: ShieldCheck,
    name: "Security Guard Agency Management",
    color: "from-gray-600 to-gray-700",
    title: "Security Agency Management System",
    description: "Manage security services with client billing, guard scheduling, and attendance tracking.",
    detailedDescription: "Comprehensive solution for security service providers. Manage client contracts, schedule guards, track attendance, automate billing, handle payroll, and maintain incident reports. Ideal for security agencies, guard services, and facility management companies.",
    features: [
      "Client contract management",
      "Guard scheduling and rostering",
      "Attendance tracking with GPS",
      "Automated client billing",
      "Guard payroll management",
      "Incident report tracking",
      "Performance monitoring"
    ],
    image: "https://images.unsplash.com/photo-1574607383476-f517f260d30b?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "sports-academy",
    icon: Trophy,
    name: "Sports Academy & Athlete Management",
    color: "from-emerald-500 to-emerald-600",
    title: "Sports Academy Management System",
    description: "Complete sports academy solution with training schedules, fee management, and performance tracking.",
    detailedDescription: "Empower your sports academy with specialized management tools. Handle admissions, collect fees, schedule training sessions, track athlete performance, manage tournaments, and communicate with parents. Perfect for sports academies, athletic training centers, and sports clubs.",
    features: [
      "Student enrollment and fee collection",
      "Training schedule management",
      "Performance and progress tracking",
      "Tournament and event management",
      "Attendance tracking",
      "Parent communication portal",
      "Equipment and facility booking"
    ],
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "performing-arts",
    icon: Music,
    name: "Performing Arts & Studio Administration",
    color: "from-fuchsia-500 to-fuchsia-600",
    title: "Performing Arts Studio Management",
    description: "Manage music, dance, and art studios with class scheduling, fee automation, and event planning.",
    detailedDescription: "Tailored solution for performing arts studios. Manage class schedules, collect fees, book practice rooms, track student progress, plan recitals and events, and maintain instructor records. Ideal for music schools, dance studios, theater groups, and art academies.",
    features: [
      "Class and workshop scheduling",
      "Automated fee collection",
      "Practice room booking",
      "Student progress tracking",
      "Event and recital management",
      "Instructor payment tracking",
      "Parent communication system"
    ],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "social-club",
    icon: Users,
    name: "Social Club & Gymkhana Management",
    color: "from-slate-500 to-slate-600",
    title: "Social Club & Gymkhana System",
    description: "Comprehensive club management with membership, events, facilities, and billing automation.",
    detailedDescription: "Complete management solution for social clubs and gymkhanas. Handle memberships, collect dues, manage facilities, book amenities, organize events, track guest visits, and maintain financial transparency. Perfect for social clubs, gymkhanas, country clubs, and community centers.",
    features: [
      "Membership tier management",
      "Automated dues collection",
      "Facility and amenity booking",
      "Event management and ticketing",
      "Guest management system",
      "Food and beverage billing",
      "Committee and governance tools"
    ],
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "coworking-space",
    icon: Briefcase,
    name: "Coworking & Flex-Space Administration",
    color: "from-zinc-500 to-zinc-600",
    title: "Coworking Space Management System",
    description: "Manage coworking spaces with desk booking, membership plans, and amenity access control.",
    detailedDescription: "Modern solution for coworking space operators. Manage memberships, book desks and meeting rooms, track access, automate billing, handle visitor management, and analyze space utilization. Perfect for coworking spaces, shared offices, and flexible workspace providers.",
    features: [
      "Flexible membership plans",
      "Desk and room booking system",
      "Access control integration",
      "Automated billing and invoicing",
      "Visitor and guest management",
      "Meeting room scheduling",
      "Space utilization analytics"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "parking-system",
    icon: ParkingCircle,
    name: "Corporate & Monthly Parking Pass System",
    color: "from-stone-500 to-stone-600",
    title: "Parking Management System",
    description: "Automate parking pass sales, subscriptions, and access control for corporate and monthly parking.",
    detailedDescription: "Comprehensive parking management solution. Handle monthly passes, collect subscription fees, manage access control, track vehicle entries, automate renewals, and generate revenue reports. Ideal for parking lot operators, corporate campuses, and commercial complexes.",
    features: [
      "Monthly pass management",
      "Automated subscription renewal",
      "Access control system integration",
      "Vehicle registration and tracking",
      "Payment collection automation",
      "Guest parking management",
      "Revenue and occupancy reports"
    ],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1200&h=675&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

export function getModuleById(id: string): ModuleData | undefined {
  return modulesData.find(module => module.id === id);
}
