export type BulkUploadMode = "vehicle" | "shipment";

export type ReviewCard = {
  id: string;
  fileName: string;
  fileType: "pdf" | "image" | "other";
  status: "ready" | "needs-review";
  subtitle?: string;
  unreadable?: boolean;
  fields: Record<string, string>;
  lowConfidenceFields: string[];
};

// ── Mock pools (fallback for unrecognised filenames) ─────────

const VEHICLE_MOCKS: Array<{
  vehicleType: string; plateNumber: string; makeModel: string;
  year: string; capacity: string; status: "ready" | "needs-review"; lowConf: string[];
}> = [
  { vehicleType: "Truck",   plateNumber: "LA-2948-YT", makeModel: "Mercedes Actros",   year: "2021", capacity: "12000", status: "ready",        lowConf: [] },
  { vehicleType: "Van",     plateNumber: "AB-5631-KM", makeModel: "Ford Transit",       year: "2019", capacity: "1800",  status: "ready",        lowConf: [] },
  { vehicleType: "Truck",   plateNumber: "",           makeModel: "Volvo FH16",          year: "2022", capacity: "15000", status: "needs-review", lowConf: ["plateNumber"] },
  { vehicleType: "Car",     plateNumber: "EK-7823-PL", makeModel: "Toyota Camry",       year: "2023", capacity: "500",   status: "needs-review", lowConf: ["capacity"] },
  { vehicleType: "Van",     plateNumber: "KN-1047-RS", makeModel: "Volkswagen Crafter", year: "2020", capacity: "2100",  status: "ready",        lowConf: [] },
  { vehicleType: "Scooter", plateNumber: "EK-3312-AB", makeModel: "Yamaha NMAX",        year: "2023", capacity: "120",   status: "ready",        lowConf: [] },
];

const SHIPMENT_MOCKS: Array<{
  cargoType: string; origin: string; destination: string; pickupDate: string;
  weight: string; assignDriver: string; notes: string; status: "ready" | "needs-review"; lowConf: string[];
}> = [
  { cargoType: "Electronics",   origin: "Lagos",         destination: "Abuja",  pickupDate: "2026-06-01", weight: "450",  assignDriver: "", notes: "",                  status: "ready",        lowConf: [] },
  { cargoType: "Perishables",   origin: "Kano",          destination: "Lagos",  pickupDate: "2026-06-03", weight: "",     assignDriver: "", notes: "",                  status: "needs-review", lowConf: ["weight"] },
  { cargoType: "Machinery",     origin: "Port Harcourt", destination: "Abuja",  pickupDate: "2026-06-05", weight: "1200", assignDriver: "", notes: "",                  status: "ready",        lowConf: [] },
  { cargoType: "Textiles",      origin: "Lagos",         destination: "Ibadan", pickupDate: "2026-06-07", weight: "680",  assignDriver: "", notes: "Fragile packaging", status: "ready",        lowConf: [] },
  { cargoType: "General Cargo", origin: "Abuja",         destination: "Kano",   pickupDate: "2026-06-09", weight: "900",  assignDriver: "", notes: "",                  status: "needs-review", lowConf: ["destination"] },
];

// ── FAKE_EXTRACTION ──────────────────────────────────────────

type VehicleExtraction = {
  status: "ready" | "needs-review";
  flaggedFields: string[];
  fields: Record<string, string>;
};

type ShipmentRow = {
  referenceId: string;
  origin: string;
  destination: string;
  pickupDate: string;
  cargoType: string;
  weight: string;
  driver: string;
  notes: string;
  flaggedFields?: string[];
};

type ManifestExtraction = {
  status: "ready" | "needs-review";
  type: "manifest";
  shipments: ShipmentRow[];
};

const FAKE_EXTRACTION: Record<string, VehicleExtraction | ManifestExtraction> = {
  // ── Vehicle edge cases ────────────────────────────────────
  "damaged-cert.jpg": {
    status: "needs-review",
    flaggedFields: ["plateNumber", "year"],
    fields: {
      vehicleId:   "SCT-041",
      vehicleType: "Scooter",
      plateNumber: "",
      makeModel:   "Bajaj Boxer 150",
      year:        "",
      capacity:    "120",
    },
  },
  "handwritten-cert.png": {
    status: "needs-review",
    flaggedFields: ["vehicleId", "vehicleType", "plateNumber", "makeModel", "year", "capacity"],
    fields: {
      vehicleId:   "",
      vehicleType: "",
      plateNumber: "",
      makeModel:   "",
      year:        "",
      capacity:    "",
    },
  },

  // ── Shipment manifest edge cases ──────────────────────────
  "Incomplete_Manifest.csv": {
    status: "needs-review",
    type: "manifest",
    shipments: [
      { referenceId: "SHP-7201", origin: "Ikeja",          destination: "Lekki",   pickupDate: "20/05/2026", cargoType: "Electronics",          weight: "340",  driver: "Ngozi Eze",    notes: "Handle with care" },
      { referenceId: "SHP-7202", origin: "Victoria Island", destination: "",        pickupDate: "20/05/2026", cargoType: "Documents",            weight: "18",   driver: "Chidi Okoro",  notes: "Destination missing from manifest",  flaggedFields: ["destination"] },
      { referenceId: "SHP-7203", origin: "Surulere",        destination: "Yaba",   pickupDate: "21/05/2026", cargoType: "Furniture",            weight: "1100", driver: "",             notes: "Driver not assigned yet",            flaggedFields: ["driver"] },
      { referenceId: "SHP-7204", origin: "",                destination: "Ajah",   pickupDate: "21/05/2026", cargoType: "Medical supplies",     weight: "205",  driver: "Adaeze Nwosu", notes: "Origin field unclear",               flaggedFields: ["origin"] },
      { referenceId: "SHP-7205", origin: "Maryland",        destination: "Gbagada", pickupDate: "22/05/2026", cargoType: "",                    weight: "780",  driver: "Tunde Balogun", notes: "Cargo type not specified",          flaggedFields: ["cargoType"] },
      { referenceId: "SHP-7206", origin: "Ikoyi",           destination: "Festac", pickupDate: "22/05/2026", cargoType: "Construction materials", weight: "1450", driver: "Emeka Okafor", notes: "" },
      { referenceId: "SHP-7207", origin: "Apapa",           destination: "Badagry", pickupDate: "",          cargoType: "Pharmaceuticals",      weight: "92",   driver: "Funke Adeyemi", notes: "Pickup date missing",               flaggedFields: ["pickupDate"] },
    ],
  },
  "Corrupted_File.xlsx": {
    status: "needs-review",
    type: "manifest",
    shipments: [],
  },
};

// ── generateReviewCards ──────────────────────────────────────

export function generateReviewCards(
  files: Array<{ id: string; name: string; fileType: "pdf" | "image" | "other" }>,
  mode: BulkUploadMode,
  startIndex = 0,
): ReviewCard[] {
  const pool = mode === "vehicle" ? VEHICLE_MOCKS : SHIPMENT_MOCKS;
  let fallbackCount = 0;

  return files.flatMap((file) => {
    const extraction = FAKE_EXTRACTION[file.name];

    // ── Filename matched: use extraction data ──────────────
    if (extraction) {
      if ("type" in extraction) {
        // Manifest: one card per shipment row, or unreadable card if empty
        if (extraction.shipments.length === 0) {
          return [{
            id:                  file.id,
            fileName:            file.name,
            fileType:            file.fileType,
            status:              "needs-review" as const,
            unreadable:          true,
            fields:              {},
            lowConfidenceFields: [],
          }];
        }
        return extraction.shipments.map((row, i): ReviewCard => {
          const flagged = (row.flaggedFields ?? []).map(f => f === "driver" ? "assignDriver" : f);
          return {
            id:       `${file.id}-${i}`,
            fileName: file.name,
            fileType: file.fileType,
            status:   flagged.length > 0 ? "needs-review" : "ready",
            fields: {
              refId:        row.referenceId,
              cargoType:    row.cargoType,
              origin:       row.origin,
              destination:  row.destination,
              pickupDate:   row.pickupDate,
              weight:       row.weight,
              assignDriver: row.driver,
              notes:        row.notes,
            },
            lowConfidenceFields: flagged,
          };
        });
      }

      // Vehicle document
      const allEmpty = Object.values(extraction.fields).every(v => v === "");
      return [{
        id:                  file.id,
        fileName:            file.name,
        fileType:            file.fileType,
        status:              extraction.status,
        subtitle:            allEmpty ? "Unable to extract data — please fill manually" : undefined,
        fields:              { ...extraction.fields },
        lowConfidenceFields: extraction.flaggedFields,
      }];
    }

    // ── Fallback: rotate through mock pool ─────────────────
    const idx = startIndex + fallbackCount;
    fallbackCount++;
    const m = pool[idx % pool.length];

    const fields: Record<string, string> =
      mode === "vehicle"
        ? {
            vehicleId:   `VHC-${String(idx + 1).padStart(3, "0")}`,
            vehicleType: (m as typeof VEHICLE_MOCKS[0]).vehicleType,
            plateNumber: (m as typeof VEHICLE_MOCKS[0]).plateNumber,
            makeModel:   (m as typeof VEHICLE_MOCKS[0]).makeModel,
            year:        (m as typeof VEHICLE_MOCKS[0]).year,
            capacity:    (m as typeof VEHICLE_MOCKS[0]).capacity,
          }
        : {
            refId:        `SHP-${String(idx + 1).padStart(3, "0")}`,
            cargoType:    (m as typeof SHIPMENT_MOCKS[0]).cargoType,
            origin:       (m as typeof SHIPMENT_MOCKS[0]).origin,
            destination:  (m as typeof SHIPMENT_MOCKS[0]).destination,
            pickupDate:   (m as typeof SHIPMENT_MOCKS[0]).pickupDate,
            weight:       (m as typeof SHIPMENT_MOCKS[0]).weight,
            assignDriver: (m as typeof SHIPMENT_MOCKS[0]).assignDriver,
            notes:        (m as typeof SHIPMENT_MOCKS[0]).notes,
          };

    return [{
      id:                  file.id,
      fileName:            file.name,
      fileType:            file.fileType,
      status:              m.status,
      fields,
      lowConfidenceFields: m.lowConf,
    }];
  });
}
