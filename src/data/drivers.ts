export type DriverStatus   = "Active" | "On leave" | "Off duty" | "Suspended";
export type VehicleKind    = "car" | "van" | "truck" | "scooter";
export type ComplianceFlag =
  | "Clean"
  | "License 7d"
  | "License 14d"
  | "License 30d"
  | "Hazmat 11d"
  | "Coaching due"
  | "Insurance 3d"
  | "Medical 21d";

export type DriverEntry = {
  id:           number;
  name:         string;
  gender:       "M" | "F";
  region:       string;
  regionFlag:   string;
  vehicle:      string;
  vehicleKind:  VehicleKind;
  status:       DriverStatus;
  currentRoute: string;
  trips:        number;
  rating:       number;
  compliance:   ComplianceFlag;
};

export const driverEntries: DriverEntry[] = [
  { id:  1, name: "Ngozi Eze",       gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-041", vehicleKind: "car",     status: "Active",    currentRoute: "Oshodi → Ikeja",     trips: 142, rating: 4.9, compliance: "Clean"         },
  { id:  2, name: "Emeka Okeke",     gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-007", vehicleKind: "van",     status: "Active",    currentRoute: "Ikorodu → VI",       trips:  30, rating: 4.7, compliance: "License 7d"    },
  { id:  3, name: "Fatima Bello",    gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "TRK-055", vehicleKind: "truck",   status: "Active",    currentRoute: "Yaba → Surulere",    trips: 132, rating: 4.2, compliance: "Hazmat 11d"    },
  { id:  4, name: "Segun Adebayo",   gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-014", vehicleKind: "scooter", status: "On leave",  currentRoute: "Tin Can → Ajah",     trips: 131, rating: 4.5, compliance: "Coaching due"  },
  { id:  5, name: "Nkechi Obi",      gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "TRK-017", vehicleKind: "truck",   status: "Active",    currentRoute: "Apapa → Lekki",      trips: 323, rating: 4.8, compliance: "License 14d"   },
  { id:  6, name: "Chidi Okoro",     gender: "M", region: "Kano",         regionFlag: "🇳🇬", vehicle: "TRK-029", vehicleKind: "truck",   status: "Active",    currentRoute: "Kano → Zaria",       trips:  99, rating: 4.4, compliance: "Insurance 3d"  },
  { id:  7, name: "Halima Bala",     gender: "F", region: "Port Harcourt",regionFlag: "🇳🇬", vehicle: "TRK-222", vehicleKind: "truck",   status: "Active",    currentRoute: "PH → Aba",           trips:  29, rating: 4.3, compliance: "Medical 21d"   },
  { id:  8, name: "Tunde Usman",     gender: "M", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "SCT-333", vehicleKind: "scooter", status: "On leave",  currentRoute: "Benue → Katsina",    trips: 120, rating: 4.1, compliance: "License 30d"   },
  { id:  9, name: "May Adewale",     gender: "F", region: "Kaduna",       regionFlag: "🇳🇬", vehicle: "VAN-012", vehicleKind: "van",     status: "Active",    currentRoute: "Kogi → Kwara",       trips: 280, rating: 4.6, compliance: "Clean"         },
  { id: 10, name: "Sule Dangiwa",    gender: "M", region: "Ibadan",       regionFlag: "🇳🇬", vehicle: "CAR-444", vehicleKind: "car",     status: "Active",    currentRoute: "Yobe → Ondo",        trips:  43, rating: 4.0, compliance: "Clean"         },
  { id: 11, name: "Ibrahim Baba",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-555", vehicleKind: "car",     status: "Off duty",  currentRoute: "Ogun → Ekiti",       trips:  54, rating: 4.5, compliance: "Coaching due"  },
  { id: 12, name: "Funke Hassan",    gender: "F", region: "Accra",        regionFlag: "🇬🇭", vehicle: "TRK-666", vehicleKind: "truck",   status: "Active",    currentRoute: "Osun → Taraba",      trips:  78, rating: 3.8, compliance: "Insurance 3d"  },
  { id: 13, name: "Bayo Williams",   gender: "M", region: "Nairobi",      regionFlag: "🇰🇪", vehicle: "VAN-018", vehicleKind: "van",     status: "Active",    currentRoute: "Gombe → Adamawa",    trips:  91, rating: 4.2, compliance: "Clean"         },
  { id: 14, name: "Kemi Adeyemi",    gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-112", vehicleKind: "car",     status: "Active",    currentRoute: "Lagos → Ibadan",     trips: 198, rating: 4.7, compliance: "Clean"         },
  { id: 15, name: "Ola Okonkwo",     gender: "M", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "TRK-008", vehicleKind: "truck",   status: "Active",    currentRoute: "Abuja → Kano",       trips:  88, rating: 4.0, compliance: "License 7d"    },
  { id: 16, name: "Yemi Abubakar",   gender: "M", region: "Ibadan",       regionFlag: "🇳🇬", vehicle: "VAN-145", vehicleKind: "van",     status: "Active",    currentRoute: "Ibadan → Lagos",     trips: 165, rating: 4.6, compliance: "Clean"         },
  { id: 17, name: "Taiwo Adebisi",   gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-112", vehicleKind: "scooter", status: "Active",    currentRoute: "Lekki → VI",         trips:  48, rating: 4.4, compliance: "Coaching due"  },
  { id: 18, name: "Obinna Eze",      gender: "M", region: "Port Harcourt",regionFlag: "🇳🇬", vehicle: "TRK-113", vehicleKind: "truck",   status: "Active",    currentRoute: "Aba → PH",           trips: 182, rating: 4.3, compliance: "Clean"         },
  { id: 19, name: "Amara Osei",      gender: "F", region: "Kano",         regionFlag: "🇳🇬", vehicle: "CAR-237", vehicleKind: "car",     status: "Off duty",  currentRoute: "Zaria → Kano",       trips:  15, rating: 4.1, compliance: "Medical 21d"   },
  { id: 20, name: "Kofi Mensah",     gender: "M", region: "Accra",        regionFlag: "🇬🇭", vehicle: "TRK-009", vehicleKind: "truck",   status: "Active",    currentRoute: "Kaduna → Abuja",     trips: 276, rating: 4.8, compliance: "Clean"         },
  { id: 21, name: "Ngozi Adeyemi",   gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-234", vehicleKind: "van",     status: "Active",    currentRoute: "Warri → Benin",      trips: 193, rating: 4.5, compliance: "License 14d"   },
  { id: 22, name: "Emeka Diallo",    gender: "M", region: "Enugu",        regionFlag: "🇳🇬", vehicle: "CAR-389", vehicleKind: "car",     status: "Active",    currentRoute: "Enugu → Calabar",    trips:  58, rating: 4.3, compliance: "Clean"         },
  { id: 23, name: "Adaeze Nwosu",    gender: "F", region: "Kano",         regionFlag: "🇳🇬", vehicle: "TRK-227", vehicleKind: "truck",   status: "On leave",  currentRoute: "Maiduguri → Kano",   trips:  87, rating: 3.9, compliance: "Insurance 3d"  },
  { id: 24, name: "Bola Adewale",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-224", vehicleKind: "scooter", status: "Active",    currentRoute: "Ajah → Lekki",       trips:  39, rating: 4.6, compliance: "Clean"         },
  { id: 25, name: "Segun Okonkwo",   gender: "M", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "TRK-334", vehicleKind: "truck",   status: "Active",    currentRoute: "Jos → Abuja",        trips: 171, rating: 4.4, compliance: "Hazmat 11d"    },
  { id: 26, name: "Chisom Okafor",   gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-445", vehicleKind: "car",     status: "Off duty",  currentRoute: "Ikeja → Oshodi",     trips:   0, rating: 4.2, compliance: "Coaching due"  },
  { id: 27, name: "Kunle Bankole",   gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-389", vehicleKind: "van",     status: "Active",    currentRoute: "Benin → Lagos",      trips: 184, rating: 4.7, compliance: "Clean"         },
  { id: 28, name: "Zainab Musa",     gender: "F", region: "Kano",         regionFlag: "🇳🇬", vehicle: "TRK-441", vehicleKind: "truck",   status: "Active",    currentRoute: "Katsina → Kano",     trips:  67, rating: 4.3, compliance: "License 30d"   },
  { id: 29, name: "Musa Ibrahim",    gender: "M", region: "Kwara",        regionFlag: "🇳🇬", vehicle: "CAR-612", vehicleKind: "car",     status: "Active",    currentRoute: "Kwara → Oyo",        trips: 151, rating: 4.5, compliance: "Clean"         },
  { id: 30, name: "Ada Okafor",      gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-336", vehicleKind: "scooter", status: "On leave",  currentRoute: "Surulere → Yaba",    trips:   0, rating: 4.0, compliance: "Medical 21d"   },
  { id: 31, name: "Dayo Oladele",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "TRK-558", vehicleKind: "truck",   status: "Active",    currentRoute: "Ondo → Lagos",       trips: 179, rating: 4.6, compliance: "Clean"         },
  { id: 32, name: "Chika Obi",       gender: "F", region: "Enugu",        regionFlag: "🇳🇬", vehicle: "CAR-721", vehicleKind: "car",     status: "Active",    currentRoute: "Enugu → Onitsha",    trips: 112, rating: 4.4, compliance: "License 14d"   },
  { id: 33, name: "Femi Olawale",    gender: "M", region: "Ibadan",       regionFlag: "🇳🇬", vehicle: "VAN-502", vehicleKind: "van",     status: "Active",    currentRoute: "Ibadan → Ogbomosho", trips:  73, rating: 4.2, compliance: "Clean"         },
  { id: 34, name: "Rukayat Bello",   gender: "F", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "TRK-119", vehicleKind: "truck",   status: "Suspended", currentRoute: "—",                  trips:  42, rating: 3.5, compliance: "Insurance 3d"  },
  { id: 35, name: "Gbenga Adewumi",  gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-448", vehicleKind: "scooter", status: "Active",    currentRoute: "VI → Ikoyi",         trips:  88, rating: 4.7, compliance: "Clean"         },
  { id: 36, name: "Aisha Usman",     gender: "F", region: "Kano",         regionFlag: "🇳🇬", vehicle: "VAN-631", vehicleKind: "van",     status: "Active",    currentRoute: "Kano → Kaduna",      trips: 207, rating: 4.5, compliance: "Hazmat 11d"    },
  { id: 37, name: "Tope Ajayi",      gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-883", vehicleKind: "car",     status: "Active",    currentRoute: "Yaba → Mushin",      trips:  64, rating: 4.3, compliance: "Clean"         },
  { id: 38, name: "Ngozi Nwachukwu", gender: "F", region: "Port Harcourt",regionFlag: "🇳🇬", vehicle: "TRK-774", vehicleKind: "truck",   status: "On leave",  currentRoute: "Eleme → PH",         trips: 138, rating: 4.1, compliance: "Coaching due"  },
  { id: 39, name: "Uche Okafor",     gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-990", vehicleKind: "van",     status: "Active",    currentRoute: "Badagry → Seme",     trips:  95, rating: 4.4, compliance: "Clean"         },
  { id: 40, name: "Sade Olabisi",    gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-321", vehicleKind: "car",     status: "Active",    currentRoute: "Magodo → Ojodu",     trips: 243, rating: 4.8, compliance: "License 7d"    },
  { id: 41, name: "Hakeem Salami",   gender: "M", region: "Ibadan",       regionFlag: "🇳🇬", vehicle: "TRK-662", vehicleKind: "truck",   status: "Active",    currentRoute: "Ibadan → Oyo",       trips: 117, rating: 4.2, compliance: "Clean"         },
  { id: 42, name: "Patience Eze",    gender: "F", region: "Enugu",        regionFlag: "🇳🇬", vehicle: "VAN-445", vehicleKind: "van",     status: "Off duty",  currentRoute: "Nsukka → Enugu",     trips:  33, rating: 4.0, compliance: "Medical 21d"   },
  { id: 43, name: "Lanre Balogun",   gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-551", vehicleKind: "scooter", status: "Active",    currentRoute: "Agege → Ikeja",      trips:  77, rating: 4.5, compliance: "Clean"         },
  { id: 44, name: "Miriam Adebayo",  gender: "F", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "CAR-716", vehicleKind: "car",     status: "Active",    currentRoute: "Wuse → Garki",       trips: 154, rating: 4.6, compliance: "License 14d"   },
  { id: 45, name: "Kabir Musa",      gender: "M", region: "Kano",         regionFlag: "🇳🇬", vehicle: "TRK-887", vehicleKind: "truck",   status: "Active",    currentRoute: "Kano → Jos",         trips: 203, rating: 4.3, compliance: "Clean"         },
  { id: 46, name: "Vera Okonkwo",    gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-238", vehicleKind: "van",     status: "On leave",  currentRoute: "Festac → Mile 2",    trips:  61, rating: 4.1, compliance: "Insurance 3d"  },
  { id: 47, name: "Danladi Sani",    gender: "M", region: "Kaduna",       regionFlag: "🇳🇬", vehicle: "TRK-993", vehicleKind: "truck",   status: "Active",    currentRoute: "Kaduna → Kafanchan", trips: 128, rating: 4.4, compliance: "Clean"         },
  { id: 48, name: "Chidinma Ude",    gender: "F", region: "Enugu",        regionFlag: "🇳🇬", vehicle: "CAR-574", vehicleKind: "car",     status: "Active",    currentRoute: "Oji River → Enugu",  trips:  49, rating: 4.7, compliance: "Coaching due"  },
  { id: 49, name: "Remi Fashola",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "SCT-667", vehicleKind: "scooter", status: "Active",    currentRoute: "Ojota → Maryland",   trips:  86, rating: 4.5, compliance: "Clean"         },
  { id: 50, name: "Juliet Obi",      gender: "F", region: "Port Harcourt",regionFlag: "🇳🇬", vehicle: "VAN-772", vehicleKind: "van",     status: "Active",    currentRoute: "Trans Amadi → PH",   trips: 174, rating: 4.3, compliance: "License 30d"   },
  { id: 51, name: "Seun Adeyemi",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "TRK-124", vehicleKind: "truck",   status: "Active",    currentRoute: "Mile 2 → Apapa",     trips: 261, rating: 4.6, compliance: "Clean"         },
  { id: 52, name: "Blessing Okoro",  gender: "F", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "CAR-839", vehicleKind: "car",     status: "Off duty",  currentRoute: "Maitama → CBD",      trips:  22, rating: 4.0, compliance: "Medical 21d"   },
  { id: 53, name: "Festus Bello",    gender: "M", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "VAN-556", vehicleKind: "van",     status: "Active",    currentRoute: "Amuwo → Ojo",        trips: 143, rating: 4.4, compliance: "Clean"         },
  { id: 54, name: "Hadiza Aliyu",    gender: "F", region: "Kano",         regionFlag: "🇳🇬", vehicle: "TRK-241", vehicleKind: "truck",   status: "Active",    currentRoute: "Hadejia → Kano",     trips:  97, rating: 4.2, compliance: "Hazmat 11d"    },
  { id: 55, name: "Emeka Chukwu",    gender: "M", region: "Enugu",        regionFlag: "🇳🇬", vehicle: "SCT-782", vehicleKind: "scooter", status: "Active",    currentRoute: "Enugu → Awka",       trips:  53, rating: 4.6, compliance: "Clean"         },
  { id: 56, name: "Yetunde Afolabi", gender: "F", region: "Lagos",        regionFlag: "🇳🇬", vehicle: "CAR-913", vehicleKind: "car",     status: "Active",    currentRoute: "Iponri → Orile",     trips: 189, rating: 4.8, compliance: "License 7d"    },
  { id: 57, name: "Aliyu Garba",     gender: "M", region: "Kaduna",       regionFlag: "🇳🇬", vehicle: "TRK-458", vehicleKind: "truck",   status: "On leave",  currentRoute: "Zaria → Kaduna",     trips:  71, rating: 4.1, compliance: "Coaching due"  },
  { id: 58, name: "Chinwe Ikenna",   gender: "F", region: "Port Harcourt",regionFlag: "🇳🇬", vehicle: "VAN-864", vehicleKind: "van",     status: "Active",    currentRoute: "Rumuola → PH",       trips: 116, rating: 4.5, compliance: "Clean"         },
  { id: 59, name: "Wale Oduola",     gender: "M", region: "Ibadan",       regionFlag: "🇳🇬", vehicle: "CAR-177", vehicleKind: "car",     status: "Active",    currentRoute: "Moniya → Challenge", trips: 237, rating: 4.7, compliance: "Insurance 3d"  },
  { id: 60, name: "Amina Yahya",     gender: "F", region: "Abuja",        regionFlag: "🇳🇬", vehicle: "TRK-395", vehicleKind: "truck",   status: "Active",    currentRoute: "Gwagwalada → CBD",   trips: 159, rating: 4.4, compliance: "Clean"         },
];

export const DRV_PAGE_SIZE = 10;

export const drvKpis = {
  activeDrivers:   { value: "189 / 248", delta: "+3",    label: "Active drivers",   sub: "From yesterday",  positive: true  },
  onLeave:         { value: "23",        delta: "+12",   label: "On leave",         sub: "From last week",  positive: false },
  complianceRate:  { value: "94.2%",     delta: "-2.3%", label: "Compliance rate",  sub: "From last week",  positive: false },
  avgRating:       { value: "4.6",       delta: "-3",    label: "Avg. driver rating",sub: "From last month", positive: false },
} as const;
