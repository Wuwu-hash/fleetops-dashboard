export type NavItem = {
  label: string;
  icon: string;
  active?: boolean;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export type Metric = {
  label: string;
  icon: string;
  value: string;
  comparison: string;
  delta: string;
  tone: "positive" | "negative";
};

export type ScheduleItem = {
  driver: string;
  vehicleIcon: string;
  time: string;
  orderId: string;
  origin: string;
  destination: string;
  muted?: boolean;
};

export type ShipmentRow = {
  id: string;
  vehicle: string;
  vehicleType: "roadster" | "truck" | "ebike";
  driver: string;
  route: [string, string];
  eta: string;
  status: "In transit" | "Delayed" | "Idle" | "Upcoming" | "Delivered" | "Cancelled";
};

export type ActiveDriver = {
  name: string;
  status: "In transit" | "Idle" | "On break";
  origin: string;
  destination: string;
};

export type VehicleImageType = "truck-svg" | "scooter-svg" | "truck-png" | "car-png" | "van-svg";

export type MaintenanceItem = {
  vehicleId: string;
  status: string;
  statusTone: "danger" | "warning" | "neutral";
  serviceType: string;
  vehicleImage: VehicleImageType;
};

export const navSections: NavSection[] = [
  {
    label: "Main menu",
    items: [
      { label: "Overview", icon: "overview-fill", active: true },
      { label: "Fleet status", icon: "truck-fill" },
      { label: "Drivers", icon: "group-line" },
      { label: "Analytics", icon: "pie-chart-2-line" }
    ]
  },
  {
    label: "Operations",
    items: [
      { label: "Shipments", icon: "map-line" },
      { label: "Routes", icon: "guide-fill" }
    ]
  },
  {
    label: "Resources",
    items: [
      { label: "Documents", icon: "file-list-3-line" },
      { label: "Inventory", icon: "archive-stack-line" }
    ]
  },
  {
    label: "",
    items: [
      { label: "Finance", icon: "currency-line" }
    ]
  }
];

export const supportItems: NavItem[] = [
  { label: "User guide", icon: "chat-smile-2-line" },
  { label: "FAQ", icon: "questionnaire-line" },
  { label: "Help", icon: "user-voice-line" },
  { label: "Settings", icon: "settings-line" }
];

export const metrics: Metric[] = [
  {
    label: "Active vehicles",
    icon: "truck-fill",
    value: "47 / 64",
    comparison: "From yesterday",
    delta: "+3",
    tone: "positive"
  },
  {
    label: "Deliveries today",
    icon: "box-3-fill",
    value: "218",
    comparison: "From yesterday",
    delta: "+12",
    tone: "positive"
  },
  {
    label: "On-time rate",
    icon: "map-pin-time-line",
    value: "91.4%",
    comparison: "From last week",
    delta: "-2.3%",
    tone: "negative"
  },
  {
    label: "Exceptions",
    icon: "error-warning-line",
    value: "9",
    comparison: "3 critical",
    delta: "-3",
    tone: "negative"
  }
];

export const schedule: ScheduleItem[] = [
  {
    driver: "Ngozi Eze",
    vehicleIcon: "roadster-line",
    time: "07:45am",
    orderId: "#NDI-1047",
    origin: "Oshodi",
    destination: "Ikeja"
  },
  {
    driver: "Emeka Okeke",
    vehicleIcon: "truck-line",
    time: "09:30am",
    orderId: "#NDI-1052",
    origin: "Ikorodu",
    destination: "Victoria Island"
  },
  {
    driver: "Aisha Musa",
    vehicleIcon: "e-bike-2-line",
    time: "11:00am",
    orderId: "#NDI-1078",
    origin: "Apapa",
    destination: "Lekki phase 1",
    muted: true
  }
];

export const activeDrivers: ActiveDriver[] = [
  { name: "Ngozi Eze",     status: "In transit", origin: "Oshodi",  destination: "Ikeja"  },
  { name: "Emeka Okeke",   status: "In transit", origin: "Ikorodu", destination: "VI"     },
  { name: "Segun Adebayo", status: "Idle",       origin: "Abuja",   destination: "Lokoja" },
  { name: "Chidi Okoro",   status: "On break",   origin: "Kano",    destination: "Kaduna" },
  { name: "Tunde Bakare",  status: "On break",   origin: "Lagos",   destination: "Ibadan" },
];

export const maintenanceItems: MaintenanceItem[] = [
  { vehicleId: "TRK-001", status: "Overdue 2 days", statusTone: "danger",  serviceType: "Full service",    vehicleImage: "truck-svg"   },
  { vehicleId: "SCT-029", status: "Overdue 1 day",  statusTone: "danger",  serviceType: "Oil change",      vehicleImage: "scooter-svg" },
  { vehicleId: "TRK-009", status: "In 5 days",      statusTone: "warning", serviceType: "Tyre check",      vehicleImage: "truck-png"   },
  { vehicleId: "CAR-092", status: "In 11 days",     statusTone: "neutral", serviceType: "Routine service", vehicleImage: "car-png"     },
  { vehicleId: "VAN-015", status: "In 18 days",     statusTone: "neutral", serviceType: "Brake inspection", vehicleImage: "van-svg"    },
];

export const shipments: ShipmentRow[] = [
  // Today
  { id: "#NDI-9318", vehicle: "CAR-041", vehicleType: "roadster", driver: "Ngozi Eze",      route: ["Oshodi", "Ikeja"],      eta: "Today, 10:15am",     status: "In transit" },
  { id: "#NDI-9319", vehicle: "VAN-007", vehicleType: "truck",    driver: "Emeka Okeke",    route: ["Ikorodu", "VI"],        eta: "Today, 11:30am",     status: "In transit" },
  { id: "#NDI-9320", vehicle: "TRK-055", vehicleType: "truck",    driver: "Fatima Bello",   route: ["Yaba", "Surulere"],     eta: "Today, 01:00pm",     status: "Delayed"    },
  { id: "#NDI-9321", vehicle: "SCT-014", vehicleType: "ebike",    driver: "Segun Adebayo",  route: ["Tin Can", "Ajah"],      eta: "Today, 12:45pm",     status: "Idle"       },
  { id: "#NDI-9322", vehicle: "TRK-017", vehicleType: "truck",    driver: "Aisha Musa",     route: ["Apapa", "Lekki"],       eta: "Today, 03:20pm",     status: "Delivered"  },
  { id: "#NDI-9325", vehicle: "SCT-021", vehicleType: "ebike",    driver: "Bola Adewale",   route: ["Mushin", "Ojota"],      eta: "Today, 02:10pm",     status: "Cancelled"  },
  // Yesterday
  { id: "#NDI-9310", vehicle: "TRK-044", vehicleType: "truck",    driver: "Kofi Mensah",    route: ["Ikeja", "Festac"],      eta: "Yesterday, 09:30am", status: "Delivered"  },
  { id: "#NDI-9311", vehicle: "VAN-003", vehicleType: "truck",    driver: "Amara Osei",     route: ["Gbagada", "VI"],        eta: "Yesterday, 11:00am", status: "Delivered"  },
  { id: "#NDI-9312", vehicle: "CAR-018", vehicleType: "roadster", driver: "Taiwo Adebisi",  route: ["Maryland", "Lekki"],    eta: "Yesterday, 02:45pm", status: "Cancelled"  },
  { id: "#NDI-9313", vehicle: "TRK-031", vehicleType: "truck",    driver: "Obinna Eze",     route: ["Apapa", "Surulere"],    eta: "Yesterday, 04:00pm", status: "Delayed"    },
  // Upcoming
  { id: "#NDI-9323", vehicle: "TRK-029", vehicleType: "truck",    driver: "Chidi Okoro",    route: ["Kano", "Zaria"],        eta: "09 Mar, 2026",       status: "Upcoming"   },
  { id: "#NDI-9324", vehicle: "VAN-012", vehicleType: "truck",    driver: "Adaeze Nnamdi",  route: ["PH", "Aba"],            eta: "10 Mar, 2026",       status: "Upcoming"   },
];
