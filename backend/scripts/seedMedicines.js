import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/mongodb.js';
import medicineModel from '../models/medicineModel.js';

const medicines = [
  ['Paracetamol 500mg', 'Tablets', 35, 'Paracetamol is used to treat mild to moderate pain and fever.', '1-2 tablets every 4-6 hours. Maximum 8 tablets in 24 hours.', 'Rarely causes side effects at recommended doses. Overdose can cause liver damage.', 150, 'Cipla Ltd.', false, 4.5],
  ['Amoxicillin 250mg', 'Capsules', 120, 'A penicillin-type antibiotic used for bacterial infections.', '1 capsule every 8 hours for 7-10 days as prescribed.', 'Nausea, vomiting, diarrhea, rash. Stop if an allergic reaction occurs.', 80, 'Sun Pharma', true, 4.3],
  ['Cough Syrup DX', 'Syrups', 85, 'Cough suppressant syrup for dry cough and throat irritation.', '10ml three times a day after meals. Adults only.', 'Drowsiness, dizziness, nausea. Avoid driving after use.', 60, 'Dabur India', false, 4],
  ['Vitamin D3 Supplements', 'Vitamins', 250, 'Cholecalciferol supplement for Vitamin D deficiency and bone health.', '1 sachet weekly or as directed by a physician.', 'Generally safe. Excess intake may cause hypercalcemia.', 200, 'Abbott India', false, 4.7],
  ['Betadine Ointment', 'Ointments', 75, 'Povidone-iodine antiseptic ointment for minor wounds, cuts, and burns.', 'Apply a thin layer on the affected area 1-3 times daily.', 'Mild skin irritation or redness. Discontinue if irritation persists.', 90, 'Win-Medicare', false, 4.4],
  ['Ciprofloxacin Eye Drops', 'Drops', 65, 'Antibiotic eye drops for bacterial conjunctivitis and corneal ulcers.', '1-2 drops in the affected eye every 4 hours for 7 days.', 'Temporary burning, blurred vision, and eye discomfort.', 45, 'Alcon Labs', true, 4.2],
  ['Ibuprofen 400mg', 'Tablets', 45, 'NSAID for pain relief, inflammation reduction, and fever reduction.', '1 tablet every 6-8 hours with food. Maximum 3 tablets daily.', 'Stomach upset, heartburn, nausea. Take with food.', 120, "Dr. Reddy's", false, 4.3],
  ['Cetirizine 10mg', 'Tablets', 30, 'Antihistamine for allergy symptoms and skin rashes.', '1 tablet once daily, preferably at bedtime.', 'Drowsiness, dry mouth, fatigue. Avoid alcohol.', 200, 'Cipla Ltd.', false, 4.6],
  ['Omeprazole 20mg', 'Capsules', 95, 'Proton pump inhibitor for acidity, gastric ulcers, GERD, and heartburn.', '1 capsule before breakfast for 2-4 weeks.', 'Headache, nausea, diarrhea, stomach pain.', 110, 'Lupin Ltd.', false, 4.5],
  ['Multivitamin Complex', 'Vitamins', 320, 'Complete multivitamin supplement with essential vitamins and minerals.', '1 tablet daily after breakfast.', 'Generally safe. May cause mild stomach upset if taken empty stomach.', 180, 'Abbott India', false, 4.8],
  ['Dolo 650mg', 'Tablets', 32, 'Paracetamol 650mg for moderate pain and high fever.', '1 tablet every 4-6 hours. Maximum 4 tablets in 24 hours.', 'Liver damage with overdose. Do not exceed the recommended dose.', 250, 'Micro Labs', false, 4.7],
  ['Volini Spray', 'Ointments', 190, 'Fast-acting pain relief spray for muscle and joint pain.', 'Spray on the affected area 3-4 times daily. Do not apply on open wounds.', 'Skin irritation or redness at the application site.', 70, 'Ranbaxy', false, 4.1],
  ['ORS Sachets (Pack of 10)', 'Syrups', 40, 'Oral Rehydration Salts for dehydration due to diarrhea, vomiting, or heat exhaustion.', 'Dissolve 1 sachet in 1 litre of clean water. Sip frequently.', 'None when used as directed.', 300, 'FDC Ltd.', false, 4.6],
  ['Azithromycin 500mg', 'Tablets', 110, 'Broad-spectrum antibiotic for respiratory, throat, ear, and skin infections.', '1 tablet daily for 3 days on an empty stomach.', 'Nausea, vomiting, diarrhea, abdominal pain.', 65, 'Alkem Labs', true, 4.4],
  ['Nasivion Nasal Drops', 'Drops', 55, 'Oxymetazoline nasal drops for blocked nose and congestion.', '2-3 drops in each nostril twice daily. Do not use for more than 5 days.', 'Nasal dryness, sneezing, and temporary burning sensation.', 85, 'Merck India', false, 4.3],
  ['B-Complex Forte', 'Vitamins', 85, 'Vitamin B complex supplement for energy, nerve health, and vitality.', '1 tablet daily after meals.', 'May cause bright yellow urine. Generally safe.', 160, 'Abbott India', false, 4.5],
  ['Soframycin Cream', 'Ointments', 60, 'Antibiotic skin cream for minor wounds, burns, and infected cuts.', 'Apply a thin layer on the affected area 2-3 times daily.', 'Skin sensitization or contact dermatitis in rare cases.', 100, 'Sanofi India', false, 4.2],
  ['Pantoprazole 40mg', 'Tablets', 75, 'Proton pump inhibitor for acid reflux and peptic ulcers.', '1 tablet daily before breakfast for 4-8 weeks.', 'Headache, diarrhea, nausea, abdominal pain, flatulence.', 140, 'Sun Pharma', false, 4.4],
].map(([name, category, price, description, dosage, sideEffects, stock, manufacturer, requiresPrescription, rating]) => ({
  name, category, price, description, dosage, sideEffects, stock, manufacturer, requiresPrescription, rating,
  customData: { source: 'initial-catalogue' },
}));

try {
  await connectDB();
  const operations = medicines.map((medicine) => ({
    updateOne: {
      filter: { name: medicine.name, manufacturer: medicine.manufacturer },
      update: { $setOnInsert: medicine },
      upsert: true,
    },
  }));
  const result = await medicineModel.bulkWrite(operations);
  console.log(`Medicine seed complete: ${result.upsertedCount} added, ${result.matchedCount} already present.`);
} catch (error) {
  console.error('Medicine seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
