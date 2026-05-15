export type BulkUploadMode = "vehicle" | "shipment";

export type ReviewCard = {
  id: string;
  fileName: string;
  fileType: "pdf" | "image" | "other";
  status: "ready" | "needs-review";
  fields: Record<string, string>;
  lowConfidenceFields: string[];
};

const VEHICLE_MOCKS: Array<{
  vehicleType: string; plateNumber: string; makeModel: string;
  year: string; capacity: string; status: "ready" | "needs-review"; lowConf: string[];
}> = [
  { vehicleType: "Truck",   plateNumber: "LA-2948-YT", makeModel: "Mercedes Actros",     year: "2021", capacity: "12000", status: "ready",        lowConf: [] },
  { vehicleType: "Van",     plateNumber: "AB-5631-KM", makeModel: "Ford Transit",         year: "2019", capacity: "1800",  status: "ready",        lowConf: [] },
  { vehicleType: "Truck",   plateNumber: "",           makeModel: "Volvo FH16",            year: "2022", capacity: "15000", status: "needs-review", lowConf: ["plateNumber"] },
  { vehicleType: "Car",     plateNumber: "EK-7823-PL", makeModel: "Toyota Camry",         year: "2023", capacity: "500",   status: "needs-review", lowConf: ["capacity"] },
  { vehicleType: "Van",     plateNumber: "KN-1047-RS", makeModel: "Volkswagen Crafter",   year: "2020", capacity: "2100",  status: "ready",        lowConf: [] },
  { vehicleType: "Scooter", plateNumber: "EK-3312-AB", makeModel: "Yamaha NMAX",          year: "2023", capacity: "120",   status: "ready",        lowConf: [] },
];

const SHIPMENT_MOCKS: Array<{
  cargoType: string; origin: string; destination: string; pickupDate: string;
  weight: string; assignDriver: string; notes: string; status: "ready" | "needs-review"; lowConf: string[];
}> = [
  { cargoType: "Electronics",   origin: "Lagos",         destination: "Abuja",       pickupDate: "2026-06-01", weight: "450",  assignDriver: "", notes: "",                   status: "ready",        lowConf: [] },
  { cargoType: "Perishables",   origin: "Kano",          destination: "Lagos",       pickupDate: "2026-06-03", weight: "",     assignDriver: "", notes: "",                   status: "needs-review", lowConf: ["weight"] },
  { cargoType: "Machinery",     origin: "Port Harcourt", destination: "Abuja",       pickupDate: "2026-06-05", weight: "1200", assignDriver: "", notes: "",                   status: "ready",        lowConf: [] },
  { cargoType: "Textiles",      origin: "Lagos",         destination: "Ibadan",      pickupDate: "2026-06-07", weight: "680",  assignDriver: "", notes: "Fragile packaging",  status: "ready",        lowConf: [] },
  { cargoType: "General Cargo", origin: "Abuja",         destination: "Kano",        pickupDate: "2026-06-09", weight: "900",  assignDriver: "", notes: "",                   status: "needs-review", lowConf: ["destination"] },
];

export function generateReviewCards(
  files: Array<{ id: string; name: string; fileType: "pdf" | "image" | "other" }>,
  mode: BulkUploadMode,
  startIndex = 0,
): ReviewCard[] {
  const pool = mode === "vehicle" ? VEHICLE_MOCKS : SHIPMENT_MOCKS;

  return files.map((file, i) => {
    const m = pool[(startIndex + i) % pool.length];

    const fields: Record<string, string> =
      mode === "vehicle"
        ? {
            vehicleId:   `VHC-${String(startIndex + i + 1).padStart(3, "0")}`,
            vehicleType: (m as typeof VEHICLE_MOCKS[0]).vehicleType,
            plateNumber: (m as typeof VEHICLE_MOCKS[0]).plateNumber,
            makeModel:   (m as typeof VEHICLE_MOCKS[0]).makeModel,
            year:        (m as typeof VEHICLE_MOCKS[0]).year,
            capacity:    (m as typeof VEHICLE_MOCKS[0]).capacity,
          }
        : {
            refId:        `SHP-${String(startIndex + i + 1).padStart(3, "0")}`,
            cargoType:    (m as typeof SHIPMENT_MOCKS[0]).cargoType,
            origin:       (m as typeof SHIPMENT_MOCKS[0]).origin,
            destination:  (m as typeof SHIPMENT_MOCKS[0]).destination,
            pickupDate:   (m as typeof SHIPMENT_MOCKS[0]).pickupDate,
            weight:       (m as typeof SHIPMENT_MOCKS[0]).weight,
            assignDriver: (m as typeof SHIPMENT_MOCKS[0]).assignDriver,
            notes:        (m as typeof SHIPMENT_MOCKS[0]).notes,
          };

    return {
      id:                 file.id,
      fileName:           file.name,
      fileType:           file.fileType,
      status:             m.status,
      fields,
      lowConfidenceFields: m.lowConf,
    };
  });
}
