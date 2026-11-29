// Curated project details and screenshots for the portfolio Projects section.
// - Set "featured: true" on at most one project to show it in the large
//   featured layout at the top of the Projects section.
// - "images" is an array that can hold one or several screenshots. With more
//   than one, the project card shows arrows and dots to browse them.
//   Screenshots are loaded automatically from one folder per project in
//   src/assets/images/projects/ (jpg, jpeg or png, sorted by filename) —
//   just drop new files into the folder. A project with no screenshots yet
//   falls back to "/placeholder-project.svg".
// - Leave "github" or "demo" as null if a link isn't ready; unavailable
//   project links are hidden rather than pointing to a placeholder.

// Sorts the modules returned by import.meta.glob by file path, so the
// screenshot order is always alphabetical by filename.
const sortByPath = (modules) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url);

const circuitMonitoringImages = sortByPath(
  import.meta.glob("../assets/images/projects/circuit-monitoring/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const fireExtinguisherImages = sortByPath(
  import.meta.glob("../assets/images/projects/fire-extinguisher/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const medicubeImages = sortByPath(
  import.meta.glob("../assets/images/projects/medicube_skincare/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const powergridImages = sortByPath(
  import.meta.glob("../assets/images/projects/power_grid/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const hospitalQueueImages = sortByPath(
  import.meta.glob("../assets/images/projects/hospital_queue/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const projectManagementImages = sortByPath(
  import.meta.glob("../assets/images/projects/project-management/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

const smartWasteBinImages = sortByPath(
  import.meta.glob("../assets/images/projects/smart-waste-bin/*.{jpg,jpeg,png}", {
    eager: true,
    import: "default",
  })
);

export const projects = [
  {
    id: "medicube-ecommerce",
    type: "web",
    featured: false,
    name: "Medicube Skincare E-commerce Store",
    description:
      "An online store for Medicube skincare products (in progress). Customers browse and choose products, add them to a cart, pay online and have their order delivered to their location.",
    // No screenshots yet — add files to src/assets/images/projects/medicube-ecommerce/
    images: medicubeImages.length ? medicubeImages : ["/placeholder-project.svg"],
    technologies: ["JavaScript", "PHP", "CSS", "HTML"],
    features: [
      "Product browsing and selection",
      "Shopping cart",
      "Online purchase and checkout",
      "Delivery to the customer's location",
    ],
    github: "https://github.com/andreacleopatra058-code/MEDICUBE-SKINCARE",
    demo: null,
  },
  {
    id: "powergrid-website",
    type: "web",
    featured: false,
    name: "Powergrid Engineering Company Website",
    description:
      "A live business website for Powergrid Engineering Co. Ltd, a Dar es Salaam solar and electrical engineering company. It presents the company's services, a project media gallery and a quote request form.",
    // No screenshots yet — add files to src/assets/images/projects/powergrid-website/
    images: powergridImages.length ? powergridImages : ["/placeholder-project.svg"],
    technologies: ["Business Website", "Services Pages", "Media Gallery", "Quote Request Form"],
    features: [
      "Services overview",
      "Media gallery of project photos and videos",
      "Quote request form",
    ],
    github: null,
    demo: "https://powergridengineering.co.tz/",
  },
  {
    id: "hospital-queue",
    type: "web", // filter group: "web" | "iot"
    featured: false,
    name: "Dynamic Hospital Queue Management System",
    description:
      "A dynamic hospital queue management system designed to manage patient queues and improve the flow of patients through different hospital departments.",
    // No screenshots added yet — falls back to the placeholder until files
    // are added to src/assets/images/projects/hospital-queue/.
    images: hospitalQueueImages.length
      ? hospitalQueueImages
      : ["/placeholder-project.svg"],
    technologies: [
      "React",
      "Tailwind CSS",
      "Laravel",
      "Laravel Reverb",
      "Ant Design",
      "PHP",
      "Blade",
    ],
    features: [
      "Patient registration",
      "Normal and emergency queues",
      "Doctor, laboratory and pharmacy queues",
      "Billing and queue ticket management",
      "Priority management",
      "Real-time queue updates",
      "Voice queue announcements",
      "Role-based dashboards",
      "Reporting and analytics",
    ],
    github: "https://github.com/andreacleopatra058-code/DYNAMIC-HOSPITAL-QUEUE-MANAGEMENT-SYSTEM",
    demo: null,
  },
  {
    id: "hospital-appointment-system",
    type: "web",
    featured: false,
    name: "Hospital Appointment System",
    description:
      "A Hospital Appointment Management System developed using Python and Django to streamline patient appointment booking, doctor scheduling, and hospital appointment management.",
    images: ["/placeholder-project.svg"],
    technologies: ["Python", "Django", "HTML"],
    features: [
      "Patient appointment booking",
      "Doctor scheduling",
      "Hospital appointment management",
    ],
    github:
      "https://github.com/andreacleopatra058-code/HOSPITAL-APPOINTMENT-SYSTEM",
    demo: null,
  },
  {
    id: "project-management-system",
    type: "web", // filter group: "web" | "iot"
    featured: true,
    name: "Project Management System",
    description:
      "Designed to streamline project planning, implementation tracking, document management, workflow approvals, and project monitoring through role-based access control.",
    images: projectManagementImages,
    technologies: [
      "React 19",
      "Vite",
      "Laravel 13",
      "PostgreSQL",
      "JavaScript",
      "PHP",
      "Blade",
      "CSS",
      "HTML",
    ],
    features: [
      "Project planning",
      "Implementation tracking",
      "Project document management",
      "Workflow approvals",
      "Project monitoring",
      "Role-based access control",
    ],
    github: "https://github.com/andreacleopatra058-code/PROJECT-MANAGEMENT-SYSTEM",
    demo: "http://147.182.164.148/",
  },
  {
    id: "smart-waste-bin",
    type: "iot", // filter group: "web" | "iot"
    featured: false,
    name: "Smart Solid Waste Bin Fill-Level Monitoring System",
    category: "IoT Project",
    description:
      "An IoT system designed to monitor the fill level of solid waste bins in urban market areas and provide information that can help with waste collection management.",
    images: smartWasteBinImages,
    technologies: [
      "ESP32",
      "LoRa",
      "Ultrasonic Sensors",
      "Node.js",
      "MySQL",
      "Socket.IO",
    ],
    features: [
      "Real-time bin fill-level monitoring",
      "Web dashboard for collection status",
      "Long-range communication via LoRa",
    ],
    github: null,
    demo: null,
  },
  {
    id: "fire-extinguishing-system",
    type: "iot", // filter group: "web" | "iot"
    featured: false,
    name: "IoT Automatic Fire Extinguishing System",
    category: "IoT Project",
    description:
      "An IoT project designed to detect fire conditions and automatically activate a fire-extinguishing mechanism.",
    images: fireExtinguisherImages,
    technologies: ["IoT", "Sensors", "Embedded Systems"],
    features: [
      "Automatic fire condition detection",
      "Automated extinguishing activation",
    ],
    github: null,
    demo: null,
  },
  {
    id: "smart-energy-monitoring",
    type: "iot", // filter group: "web" | "iot"
    featured: false,
    name: "Smart Energy Monitoring and Load Management System",
    category: "IoT Project",
    description:
      "A university team project (Computer Systems and Networks, Ardhi University) building an embedded system that monitors voltage, current and power consumption in real time and automatically manages a connected electrical load. Built around an Arduino Uno with voltage and current sensors, an LDR for ambient light sensing, a relay module and a buzzer, it detects overvoltage, undervoltage and overcurrent conditions, disconnects the load automatically to protect equipment, and controls lighting based on day/night conditions.",
    images: circuitMonitoringImages,
    technologies: [
      "Arduino Uno",
      "ACS712 Current Sensor",
      "Voltage Sensor Module",
      "LDR (Light Sensor)",
      "Relay Module",
      "Buzzer",
      "Arduino IDE (C/C++)",
      "C++",
    ],
    features: [
      "Real-time voltage, current and power monitoring",
      "Automatic overvoltage, undervoltage and overcurrent fault detection",
      "Automatic load disconnection via relay during fault conditions",
      "Buzzer alarm on abnormal electrical conditions",
      "Automatic day/night lamp control using an LDR sensor",
      "Live sensor data output via serial communication",
      "Calibrated sensors (voltage error below 1%, current error below 3%)",
    ],
    github: "https://github.com/andreacleopatra058-code/SMART-ENERGY-MONITORING-SYSTEM",
    demo: null,
  },
];
