export type VehicleStatus = "In transit" | "Delayed" | "Idle" | "Upcoming";
export type VehicleKind   = "car" | "van" | "truck" | "scooter";

export type FleetEntry = {
  id:          number;
  driver:      string;
  gender:      "M" | "F";
  vehicle:     string;
  kind:        VehicleKind;
  status:      VehicleStatus;
  origin:      string;
  destination: string;
  load:        number;   // 0-100
  lastCheckin: string;
  fuel:        number;   // 0-100
  serviceDays: number;   // ≤ 0 = overdue
};

export const fleetEntries: FleetEntry[] = [
  { id:  1, driver: "Ngozi Eze",       gender: "F", vehicle: "CAR-041", kind: "car",     status: "In transit", origin: "Oshodi",    destination: "Ikeja",      load:  33, lastCheckin: "2 mins ago",       fuel:  89, serviceDays:  11 },
  { id:  2, driver: "Emeka Okeke",     gender: "M", vehicle: "VAN-007", kind: "van",     status: "In transit", origin: "Ikorodu",   destination: "VI",         load:  99, lastCheckin: "4 mins ago",       fuel:  61, serviceDays:   8 },
  { id:  3, driver: "Fatima Bello",    gender: "F", vehicle: "TRK-055", kind: "truck",   status: "In transit", origin: "Yaba",      destination: "Surulere",   load:  89, lastCheckin: "8 mins ago",       fuel:  87, serviceDays:   2 },
  { id:  4, driver: "Segun Adebayo",   gender: "M", vehicle: "SCT-014", kind: "scooter", status: "Idle",       origin: "Tin Can",   destination: "Ajah",       load:  32, lastCheckin: "10 mins ago",      fuel: 100, serviceDays:  -1 },
  { id:  5, driver: "Nkechi Obi",      gender: "F", vehicle: "TRK-017", kind: "truck",   status: "In transit", origin: "Apapa",     destination: "Lekki",      load:  44, lastCheckin: "12 mins ago",      fuel:  69, serviceDays:  21 },
  { id:  6, driver: "Chidi Okoro",     gender: "M", vehicle: "TRK-029", kind: "truck",   status: "Delayed",    origin: "Kano",      destination: "Zaria",      load: 100, lastCheckin: "16 mins ago",      fuel:  64, serviceDays:  18 },
  { id:  7, driver: "Halima Bala",     gender: "F", vehicle: "TRK-222", kind: "truck",   status: "In transit", origin: "PH",        destination: "Aba",        load:  24, lastCheckin: "20 mins ago",      fuel:  68, serviceDays:   4 },
  { id:  8, driver: "Tunde Usman",     gender: "M", vehicle: "SCT-333", kind: "scooter", status: "Idle",       origin: "Benue",     destination: "Katsina",    load:  20, lastCheckin: "24 mins ago",      fuel:  35, serviceDays:  33 },
  { id:  9, driver: "May Adewale",     gender: "F", vehicle: "VAN-015", kind: "van",     status: "In transit", origin: "Kogi",      destination: "Kwara",      load:  61, lastCheckin: "29 mins ago",      fuel:  23, serviceDays:  -1 },
  { id: 10, driver: "Sule Dangiwa",    gender: "M", vehicle: "CAR-444", kind: "car",     status: "In transit", origin: "Yobe",      destination: "Ondo",       load:  43, lastCheckin: "46 mins ago",      fuel:  69, serviceDays:  24 },
  { id: 11, driver: "Ibrahim Baba",    gender: "M", vehicle: "CAR-555", kind: "car",     status: "In transit", origin: "Ogun",      destination: "Ekiti",      load:  54, lastCheckin: "56 mins ago",      fuel:  54, serviceDays:   5 },
  { id: 12, driver: "Funke Hassan",    gender: "F", vehicle: "VAN-018", kind: "van",     status: "Upcoming",   origin: "Osun",      destination: "Taraba",     load:  78, lastCheckin: "1 hr ago",         fuel:  52, serviceDays:  -1 },
  { id: 13, driver: "Bayo Williams",   gender: "M", vehicle: "TRK-666", kind: "truck",   status: "In transit", origin: "Gombe",     destination: "Adamawa",    load:  91, lastCheckin: "2 hr ago",         fuel:  32, serviceDays:  10 },
  { id: 14, driver: "Kemi Adeyemi",    gender: "F", vehicle: "CAR-112", kind: "car",     status: "In transit", origin: "Lagos",     destination: "Ibadan",     load:  72, lastCheckin: "3 mins ago",       fuel:  78, serviceDays:  15 },
  { id: 15, driver: "Ola Okonkwo",     gender: "M", vehicle: "TRK-008", kind: "truck",   status: "Delayed",    origin: "Abuja",     destination: "Kano",       load:  88, lastCheckin: "5 mins ago",       fuel:  45, serviceDays:  -2 },
  { id: 16, driver: "Yemi Abubakar",   gender: "M", vehicle: "VAN-145", kind: "van",     status: "In transit", origin: "Ibadan",    destination: "Lagos",      load:  65, lastCheckin: "7 mins ago",       fuel:  91, serviceDays:  12 },
  { id: 17, driver: "Taiwo Adebisi",   gender: "M", vehicle: "SCT-112", kind: "scooter", status: "In transit", origin: "Lekki",     destination: "VI",         load:  48, lastCheckin: "9 mins ago",       fuel:  62, serviceDays:   6 },
  { id: 18, driver: "Obinna Eze",      gender: "M", vehicle: "TRK-113", kind: "truck",   status: "In transit", origin: "Aba",       destination: "PH",         load:  82, lastCheckin: "11 mins ago",      fuel:  74, serviceDays:   9 },
  { id: 19, driver: "Amara Osei",      gender: "F", vehicle: "CAR-237", kind: "car",     status: "Idle",       origin: "Zaria",     destination: "Kano",       load:  15, lastCheckin: "15 mins ago",      fuel:  38, serviceDays:  19 },
  { id: 20, driver: "Kofi Mensah",     gender: "M", vehicle: "TRK-009", kind: "truck",   status: "In transit", origin: "Kaduna",    destination: "Abuja",      load:  76, lastCheckin: "18 mins ago",      fuel:  83, serviceDays:   3 },
  { id: 21, driver: "Ngozi Adeyemi",   gender: "F", vehicle: "VAN-234", kind: "van",     status: "In transit", origin: "Warri",     destination: "Benin",      load:  93, lastCheckin: "22 mins ago",      fuel:  55, serviceDays:  11 },
  { id: 22, driver: "Emeka Diallo",    gender: "M", vehicle: "CAR-389", kind: "car",     status: "In transit", origin: "Enugu",     destination: "Calabar",    load:  58, lastCheckin: "25 mins ago",      fuel:  71, serviceDays:   7 },
  { id: 23, driver: "Adaeze Nwosu",    gender: "F", vehicle: "TRK-227", kind: "truck",   status: "Delayed",    origin: "Maiduguri", destination: "Kano",       load:  87, lastCheckin: "28 mins ago",      fuel:  42, serviceDays:  -1 },
  { id: 24, driver: "Bola Adewale",    gender: "M", vehicle: "SCT-224", kind: "scooter", status: "In transit", origin: "Ajah",      destination: "Lekki",      load:  39, lastCheckin: "31 mins ago",      fuel:  88, serviceDays:  14 },
  { id: 25, driver: "Segun Okonkwo",   gender: "M", vehicle: "TRK-334", kind: "truck",   status: "In transit", origin: "Jos",       destination: "Abuja",      load:  71, lastCheckin: "33 mins ago",      fuel:  67, serviceDays:  20 },
  { id: 26, driver: "Chisom Okafor",   gender: "F", vehicle: "CAR-445", kind: "car",     status: "Idle",       origin: "Ikeja",     destination: "Oshodi",     load:   0, lastCheckin: "36 mins ago",      fuel:  95, serviceDays:  28 },
  { id: 27, driver: "Kunle Bankole",   gender: "M", vehicle: "VAN-389", kind: "van",     status: "In transit", origin: "Benin",     destination: "Lagos",      load:  84, lastCheckin: "38 mins ago",      fuel:  79, serviceDays:   4 },
  { id: 28, driver: "Zainab Musa",     gender: "F", vehicle: "TRK-441", kind: "truck",   status: "In transit", origin: "Katsina",   destination: "Kano",       load:  67, lastCheckin: "41 mins ago",      fuel:  56, serviceDays:  16 },
  { id: 29, driver: "Musa Ibrahim",    gender: "M", vehicle: "CAR-612", kind: "car",     status: "In transit", origin: "Kwara",     destination: "Oyo",        load:  51, lastCheckin: "44 mins ago",      fuel:  82, serviceDays:  22 },
  { id: 30, driver: "Ada Okafor",      gender: "F", vehicle: "SCT-336", kind: "scooter", status: "Upcoming",   origin: "Surulere",  destination: "Yaba",       load:   0, lastCheckin: "47 mins ago",      fuel: 100, serviceDays:  30 },
  { id: 31, driver: "Dayo Oladele",    gender: "M", vehicle: "TRK-558", kind: "truck",   status: "In transit", origin: "Ondo",      destination: "Lagos",      load:  79, lastCheckin: "49 mins ago",      fuel:  48, serviceDays:   8 },
  { id: 32, driver: "Remi Adeleke",    gender: "M", vehicle: "VAN-456", kind: "van",     status: "Delayed",    origin: "Ekiti",     destination: "Ibadan",     load:  94, lastCheckin: "51 mins ago",      fuel:  37, serviceDays:   2 },
  { id: 33, driver: "Nonso Obi",       gender: "M", vehicle: "CAR-719", kind: "car",     status: "In transit", origin: "Ibadan",    destination: "Abeokuta",   load:  62, lastCheckin: "53 mins ago",      fuel:  85, serviceDays:  17 },
  { id: 34, driver: "Ify Eze",         gender: "F", vehicle: "TRK-661", kind: "truck",   status: "In transit", origin: "Adamawa",   destination: "Gombe",      load:  88, lastCheckin: "55 mins ago",      fuel:  72, serviceDays:  13 },
  { id: 35, driver: "Titi Olawale",    gender: "F", vehicle: "SCT-448", kind: "scooter", status: "Idle",       origin: "VI",        destination: "Lekki",      load:   0, lastCheckin: "57 mins ago",      fuel:  96, serviceDays:  25 },
  { id: 36, driver: "Gbenga Afolabi",  gender: "M", vehicle: "CAR-834", kind: "car",     status: "In transit", origin: "Abuja",     destination: "Kaduna",     load:  73, lastCheckin: "59 mins ago",      fuel:  61, serviceDays:   6 },
  { id: 37, driver: "Akin Ogunyemi",   gender: "M", vehicle: "VAN-567", kind: "van",     status: "In transit", origin: "PH",        destination: "Aba",        load:  45, lastCheckin: "1 hr ago",         fuel:  44, serviceDays:  18 },
  { id: 38, driver: "Femi Adeola",     gender: "M", vehicle: "TRK-774", kind: "truck",   status: "In transit", origin: "Lagos",     destination: "Ogun",       load:  86, lastCheckin: "1 hr ago",         fuel:  79, serviceDays:   3 },
  { id: 39, driver: "Sola Adeniyi",    gender: "M", vehicle: "CAR-901", kind: "car",     status: "Delayed",    origin: "Kano",      destination: "Abuja",      load:  77, lastCheckin: "1 hr ago",         fuel:  33, serviceDays:  -1 },
  { id: 40, driver: "Bunmi Okonkwo",   gender: "F", vehicle: "SCT-556", kind: "scooter", status: "In transit", origin: "Ikeja",     destination: "Oshodi",     load:  52, lastCheckin: "1 hr ago",         fuel:  77, serviceDays:  11 },
  { id: 41, driver: "Dele Akinwale",   gender: "M", vehicle: "TRK-883", kind: "truck",   status: "In transit", origin: "Calabar",   destination: "Enugu",      load:  68, lastCheckin: "1 hr 5 mins ago",  fuel:  65, serviceDays:   9 },
  { id: 42, driver: "Lanre Fadipe",    gender: "M", vehicle: "VAN-678", kind: "van",     status: "In transit", origin: "Surulere",  destination: "Yaba",       load:  91, lastCheckin: "1 hr 10 mins ago", fuel:  88, serviceDays:  23 },
  { id: 43, driver: "Wale Oduya",      gender: "M", vehicle: "CAR-123", kind: "car",     status: "Idle",       origin: "Ajah",      destination: "VI",         load:   5, lastCheckin: "1 hr 15 mins ago", fuel:  41, serviceDays:  31 },
  { id: 44, driver: "Kenny Balogun",   gender: "M", vehicle: "TRK-996", kind: "truck",   status: "In transit", origin: "Warri",     destination: "Lagos",      load:  74, lastCheckin: "1 hr 20 mins ago", fuel:  73, serviceDays:   5 },
  { id: 45, driver: "Shade Adesanya",  gender: "F", vehicle: "SCT-663", kind: "scooter", status: "In transit", origin: "Lekki",     destination: "Ikeja",      load:  38, lastCheckin: "1 hr 25 mins ago", fuel:  91, serviceDays:  12 },
  { id: 46, driver: "Tobi Oladipo",    gender: "M", vehicle: "VAN-789", kind: "van",     status: "Delayed",    origin: "Abuja",     destination: "Jos",        load:  83, lastCheckin: "1 hr 30 mins ago", fuel:  28, serviceDays:   1 },
  { id: 47, driver: "Lara Adekunle",   gender: "F", vehicle: "CAR-256", kind: "car",     status: "In transit", origin: "Benin",     destination: "Asaba",      load:  59, lastCheckin: "1 hr 35 mins ago", fuel:  67, serviceDays:  16 },
  { id: 48, driver: "Mike Okafor",     gender: "M", vehicle: "TRK-101", kind: "truck",   status: "In transit", origin: "Kano",      destination: "Sokoto",     load:  80, lastCheckin: "1 hr 40 mins ago", fuel:  82, serviceDays:   7 },
  { id: 49, driver: "Jane Ogechukwu",  gender: "F", vehicle: "SCT-771", kind: "scooter", status: "In transit", origin: "Oshodi",    destination: "Surulere",   load:  46, lastCheckin: "1 hr 45 mins ago", fuel:  94, serviceDays:  20 },
  { id: 50, driver: "Victor Obi",      gender: "M", vehicle: "VAN-890", kind: "van",     status: "Idle",       origin: "Lagos",     destination: "Ibadan",     load:  12, lastCheckin: "1 hr 50 mins ago", fuel:  52, serviceDays:  27 },
  { id: 51, driver: "Grace Nwosu",     gender: "F", vehicle: "TRK-202", kind: "truck",   status: "In transit", origin: "Enugu",     destination: "Abuja",      load:  76, lastCheckin: "1 hr 55 mins ago", fuel:  76, serviceDays:   4 },
  { id: 52, driver: "Peter Adewale",   gender: "M", vehicle: "CAR-378", kind: "car",     status: "In transit", origin: "PH",        destination: "Warri",      load:  88, lastCheckin: "2 hr ago",         fuel:  85, serviceDays:  14 },
  { id: 53, driver: "Helen Okonkwo",   gender: "F", vehicle: "SCT-883", kind: "scooter", status: "In transit", origin: "Ibadan",    destination: "Lagos",      load:  55, lastCheckin: "2 hr ago",         fuel:  63, serviceDays:   8 },
  { id: 54, driver: "Samuel Bello",    gender: "M", vehicle: "TRK-303", kind: "truck",   status: "Delayed",    origin: "Maiduguri", destination: "Jos",        load:  92, lastCheckin: "2 hr ago",         fuel:  31, serviceDays:  -1 },
  { id: 55, driver: "Ruth Adeyemi",    gender: "F", vehicle: "CAR-490", kind: "car",     status: "In transit", origin: "Abuja",     destination: "Lokoja",     load:  69, lastCheckin: "2 hr ago",         fuel:  88, serviceDays:  21 },
  { id: 56, driver: "Joseph Okeke",    gender: "M", vehicle: "VAN-123", kind: "van",     status: "In transit", origin: "Lagos",     destination: "Sagamu",     load:  83, lastCheckin: "2 hr ago",         fuel:  57, serviceDays:   6 },
  { id: 57, driver: "Mary Eze",        gender: "F", vehicle: "TRK-445", kind: "truck",   status: "Idle",       origin: "Kaduna",    destination: "Abuja",      load:   8, lastCheckin: "2 hr ago",         fuel:  46, serviceDays:  33 },
  { id: 58, driver: "David Olatunji",  gender: "M", vehicle: "CAR-561", kind: "car",     status: "In transit", origin: "Aba",       destination: "Uyo",        load:  77, lastCheckin: "2 hr ago",         fuel:  79, serviceDays:  10 },
  { id: 59, driver: "Stella Adaeze",   gender: "F", vehicle: "SCT-558", kind: "scooter", status: "In transit", origin: "Lekki",     destination: "VI",         load:  63, lastCheckin: "2 hr ago",         fuel:  88, serviceDays:   5 },
  { id: 60, driver: "Felix Okonkwo",   gender: "M", vehicle: "VAN-239", kind: "van",     status: "In transit", origin: "Kano",      destination: "Kaduna",     load:  85, lastCheckin: "2 hr ago",         fuel:  61, serviceDays:  18 },
];

export const PAGE_SIZE = 10;

export const fsKpis = [
  { key: "inTransit",      label: "In Transit",       icon: "roadLine",        value: "47 / 64", bars: [32,19,59,32,16,32,50,32,20], delta: "+3", note: "From yesterday" },
  { key: "idle",           label: "Idle",             icon: "timeDurationLine", value: "218",     bars: [32,19,20,39,16,32,16,32,20], delta: "+3", note: "From yesterday" },
  { key: "maintenance",    label: "Maintenance",      icon: "toolLine",        value: "91.4%",   bars: [32,19,59,32,59,32,59,32,20], delta: "+3", note: "From yesterday" },
  { key: "fleetEfficiency",label: "Fleet Efficiency", icon: "gasStationLine",  value: "87%",     bars: [20,19,40,20,16,32,27,32,20], delta: "+3", note: "From yesterday" },
] as const;
