import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const medicineCategories = [
    { name: 'All', icon: '🏥' },
    { name: 'Tablets', icon: '💊' },
    { name: 'Syrups', icon: '🧴' },
    { name: 'Capsules', icon: '🔵' },
    { name: 'Ointments', icon: '🧴' },
    { name: 'Drops', icon: '💧' },
    { name: 'Vitamins', icon: '🌿' },
]

export const medicines = [
    {
        _id: 'med1',
        name: 'Paracetamol 500mg',
        category: 'Tablets',
        price: 35,
        description: 'Paracetamol is used to treat mild to moderate pain including headache, toothache, muscle pain, and cold/flu symptoms. It also helps reduce fever.',
        dosage: '1-2 tablets every 4-6 hours. Maximum 8 tablets in 24 hours.',
        sideEffects: 'Rarely causes side effects when taken at recommended doses. Overdose can cause liver damage.',
        stock: 150,
        manufacturer: 'Cipla Ltd.',
        requiresPrescription: false,
        rating: 4.5,
    },
    {
        _id: 'med2',
        name: 'Amoxicillin 250mg',
        category: 'Capsules',
        price: 120,
        description: 'Amoxicillin is a penicillin-type antibiotic used to treat a wide variety of bacterial infections including ear, nose, throat, urinary tract, and skin infections.',
        dosage: '1 capsule every 8 hours for 7-10 days as prescribed.',
        sideEffects: 'Nausea, vomiting, diarrhea, rash. Stop if allergic reaction occurs.',
        stock: 80,
        manufacturer: 'Sun Pharma',
        requiresPrescription: true,
        rating: 4.3,
    },
    {
        _id: 'med3',
        name: 'Cough Syrup DX',
        category: 'Syrups',
        price: 85,
        description: 'An effective cough suppressant syrup for dry cough and throat irritation. Provides fast relief from persistent coughing.',
        dosage: '10ml three times a day after meals. Adults only.',
        sideEffects: 'Drowsiness, dizziness, nausea. Avoid driving after use.',
        stock: 60,
        manufacturer: 'Dabur India',
        requiresPrescription: false,
        rating: 4.0,
    },
    {
        _id: 'med4',
        name: 'Vitamin D3 Supplements',
        category: 'Vitamins',
        price: 250,
        description: 'Cholecalciferol 60000 IU sachets for Vitamin D deficiency. Essential for calcium absorption and bone health.',
        dosage: '1 sachet weekly or as directed by physician.',
        sideEffects: 'Generally safe. Excess intake may cause hypercalcemia.',
        stock: 200,
        manufacturer: 'Abbott India',
        requiresPrescription: false,
        rating: 4.7,
    },
    {
        _id: 'med5',
        name: 'Betadine Ointment',
        category: 'Ointments',
        price: 75,
        description: 'Povidone-iodine antiseptic ointment for minor wounds, cuts, burns, and skin infections. Kills bacteria on contact.',
        dosage: 'Apply a thin layer on affected area 1-3 times daily.',
        sideEffects: 'Mild skin irritation or redness. Discontinue if irritation persists.',
        stock: 90,
        manufacturer: 'Win-Medicare',
        requiresPrescription: false,
        rating: 4.4,
    },
    {
        _id: 'med6',
        name: 'Ciprofloxacin Eye Drops',
        category: 'Drops',
        price: 65,
        description: 'Antibiotic eye drops for bacterial conjunctivitis and corneal ulcers. Effective against a wide spectrum of eye infections.',
        dosage: '1-2 drops in affected eye every 4 hours for 7 days.',
        sideEffects: 'Temporary burning/stinging, blurred vision, eye discomfort.',
        stock: 45,
        manufacturer: 'Alcon Labs',
        requiresPrescription: true,
        rating: 4.2,
    },
    {
        _id: 'med7',
        name: 'Ibuprofen 400mg',
        category: 'Tablets',
        price: 45,
        description: 'Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID) for pain relief, inflammation reduction, and fever reduction.',
        dosage: '1 tablet every 6-8 hours with food. Maximum 3 tablets daily.',
        sideEffects: 'Stomach upset, heartburn, nausea. Take with food to reduce stomach issues.',
        stock: 120,
        manufacturer: 'Dr. Reddy\'s',
        requiresPrescription: false,
        rating: 4.3,
    },
    {
        _id: 'med8',
        name: 'Cetirizine 10mg',
        category: 'Tablets',
        price: 30,
        description: 'Antihistamine used for relief from allergies including runny nose, sneezing, itchy/watery eyes, and skin rashes.',
        dosage: '1 tablet once daily, preferably at bedtime.',
        sideEffects: 'Drowsiness, dry mouth, fatigue. Avoid alcohol.',
        stock: 200,
        manufacturer: 'Cipla Ltd.',
        requiresPrescription: false,
        rating: 4.6,
    },
    {
        _id: 'med9',
        name: 'Omeprazole 20mg',
        category: 'Capsules',
        price: 95,
        description: 'Proton pump inhibitor used for acidity, gastric ulcers, GERD, and heartburn. Reduces stomach acid production.',
        dosage: '1 capsule before breakfast for 2-4 weeks.',
        sideEffects: 'Headache, nausea, diarrhea, stomach pain.',
        stock: 110,
        manufacturer: 'Lupin Ltd.',
        requiresPrescription: false,
        rating: 4.5,
    },
    {
        _id: 'med10',
        name: 'Multivitamin Complex',
        category: 'Vitamins',
        price: 320,
        description: 'Complete multivitamin supplement with essential vitamins A, B-complex, C, D, E, and minerals like zinc, iron, and calcium.',
        dosage: '1 tablet daily after breakfast.',
        sideEffects: 'Generally safe. May cause mild stomach upset if taken empty stomach.',
        stock: 180,
        manufacturer: 'Abbott India',
        requiresPrescription: false,
        rating: 4.8,
    },
    {
        _id: 'med11',
        name: 'Dolo 650mg',
        category: 'Tablets',
        price: 32,
        description: 'Paracetamol 650mg for moderate to severe pain and high fever. Widely trusted fever medicine in India.',
        dosage: '1 tablet every 4-6 hours. Maximum 4 tablets in 24 hours.',
        sideEffects: 'Liver damage with overdose. Do not exceed recommended dose.',
        stock: 250,
        manufacturer: 'Micro Labs',
        requiresPrescription: false,
        rating: 4.7,
    },
    {
        _id: 'med12',
        name: 'Volini Spray',
        category: 'Ointments',
        price: 190,
        description: 'Fast-acting pain relief spray for muscle pain, joint pain, sprains, and sports injuries. Non-greasy formula.',
        dosage: 'Spray on affected area 3-4 times daily. Do not apply on open wounds.',
        sideEffects: 'Skin irritation or redness at application site.',
        stock: 70,
        manufacturer: 'Ranbaxy',
        requiresPrescription: false,
        rating: 4.1,
    },
    {
        _id: 'med13',
        name: 'ORS Sachets (Pack of 10)',
        category: 'Syrups',
        price: 40,
        description: 'Oral Rehydration Salts for dehydration due to diarrhea, vomiting, or heat exhaustion. WHO-approved formula.',
        dosage: 'Dissolve 1 sachet in 1 liter of clean water. Sip frequently.',
        sideEffects: 'None when used as directed.',
        stock: 300,
        manufacturer: 'FDC Ltd.',
        requiresPrescription: false,
        rating: 4.6,
    },
    {
        _id: 'med14',
        name: 'Azithromycin 500mg',
        category: 'Tablets',
        price: 110,
        description: 'Broad-spectrum antibiotic for respiratory infections, throat infections, ear infections, and skin infections.',
        dosage: '1 tablet daily for 3 days on an empty stomach.',
        sideEffects: 'Nausea, vomiting, diarrhea, abdominal pain.',
        stock: 65,
        manufacturer: 'Alkem Labs',
        requiresPrescription: true,
        rating: 4.4,
    },
    {
        _id: 'med15',
        name: 'Nasivion Nasal Drops',
        category: 'Drops',
        price: 55,
        description: 'Oxymetazoline nasal drops for blocked nose due to cold, sinusitis, or allergies. Provides quick relief from nasal congestion.',
        dosage: '2-3 drops in each nostril twice daily. Do not use for more than 5 days.',
        sideEffects: 'Nasal dryness, sneezing, temporary burning sensation.',
        stock: 85,
        manufacturer: 'Merck India',
        requiresPrescription: false,
        rating: 4.3,
    },
    {
        _id: 'med16',
        name: 'B-Complex Forte',
        category: 'Vitamins',
        price: 85,
        description: 'Comprehensive Vitamin B complex supplement for energy, nerve health, and overall vitality. Contains B1, B2, B6, B12, and folic acid.',
        dosage: '1 tablet daily after meals.',
        sideEffects: 'May cause bright yellow urine. Generally very safe.',
        stock: 160,
        manufacturer: 'Abbott India',
        requiresPrescription: false,
        rating: 4.5,
    },
    {
        _id: 'med17',
        name: 'Soframycin Cream',
        category: 'Ointments',
        price: 60,
        description: 'Antibiotic skin cream for bacterial skin infections, minor wounds, burns, and infected cuts.',
        dosage: 'Apply thin layer on affected area 2-3 times daily.',
        sideEffects: 'Skin sensitization, contact dermatitis in rare cases.',
        stock: 100,
        manufacturer: 'Sanofi India',
        requiresPrescription: false,
        rating: 4.2,
    },
    {
        _id: 'med18',
        name: 'Pantoprazole 40mg',
        category: 'Tablets',
        price: 75,
        description: 'Proton pump inhibitor for the treatment of acid reflux, peptic ulcers, and Zollinger-Ellison syndrome.',
        dosage: '1 tablet daily before breakfast for 4-8 weeks.',
        sideEffects: 'Headache, diarrhea, nausea, abdominal pain, flatulence.',
        stock: 140,
        manufacturer: 'Sun Pharma',
        requiresPrescription: false,
        rating: 4.4,
    },
]

export const samplePrescriptions = {
    prescription1: {
        medicines: [
            { name: 'Paracetamol 500mg', dosage: '1 tablet twice daily', duration: '5 days' },
            { name: 'Cetirizine 10mg', dosage: '1 tablet at bedtime', duration: '7 days' },
            { name: 'Vitamin C 500mg', dosage: '1 tablet daily', duration: '14 days' },
        ],
        diagnosis: 'Viral Fever with Allergic Rhinitis',
        notes: 'Drink plenty of fluids. Rest for 2-3 days. Follow up if fever persists beyond 5 days.',
        date: '10_07_2025',
    },
    prescription2: {
        medicines: [
            { name: 'Amoxicillin 250mg', dosage: '1 capsule every 8 hours', duration: '7 days' },
            { name: 'Ibuprofen 400mg', dosage: '1 tablet after meals if pain', duration: '3 days' },
        ],
        diagnosis: 'Bacterial Throat Infection',
        notes: 'Complete the full course of antibiotics. Gargle with warm salt water.',
        date: '05_07_2025',
    },
}

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
]