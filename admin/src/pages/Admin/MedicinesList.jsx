import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const MedicinesList = () => {

  const { aToken, backendUrl } = useContext(AdminContext)
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)

  const getMedicines = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/medicine/list')
      if (data.success) {
        setMedicines(data.medicines)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const deleteMedicine = async (medicineId) => {
    if (!window.confirm('Are you sure you want to delete this medicine?')) return
    try {
      const { data } = await axios.post(backendUrl + '/api/medicine/delete', { medicineId }, { headers: { aToken } })
      if (data.success) {
        toast.success(data.message)
        getMedicines()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const seedDatabase = async () => {
    if (!window.confirm('This will replace ALL medicines in the database with default data. Continue?')) return

    try {
      const defaultMedicines = [
        { name: 'Paracetamol 500mg', category: 'Tablets', price: 35, description: 'Used to treat mild to moderate pain including headache, toothache, muscle pain, and cold/flu symptoms.', dosage: '1-2 tablets every 4-6 hours. Maximum 8 tablets in 24 hours.', sideEffects: 'Rarely causes side effects. Overdose can cause liver damage.', stock: 150, manufacturer: 'Cipla Ltd.', requiresPrescription: false, rating: 4.5 },
        { name: 'Amoxicillin 250mg', category: 'Capsules', price: 120, description: 'Penicillin-type antibiotic for bacterial infections of ear, nose, throat, urinary tract, and skin.', dosage: '1 capsule every 8 hours for 7-10 days.', sideEffects: 'Nausea, vomiting, diarrhea, rash.', stock: 80, manufacturer: 'Sun Pharma', requiresPrescription: true, rating: 4.3 },
        { name: 'Cough Syrup DX', category: 'Syrups', price: 85, description: 'Effective cough suppressant syrup for dry cough and throat irritation.', dosage: '10ml three times a day after meals.', sideEffects: 'Drowsiness, dizziness, nausea.', stock: 60, manufacturer: 'Dabur India', requiresPrescription: false, rating: 4.0 },
        { name: 'Vitamin D3 60000 IU', category: 'Vitamins', price: 250, description: 'Cholecalciferol sachets for Vitamin D deficiency. Essential for bone health.', dosage: '1 sachet weekly or as directed.', sideEffects: 'Generally safe. Excess may cause hypercalcemia.', stock: 200, manufacturer: 'Abbott India', requiresPrescription: false, rating: 4.7 },
        { name: 'Betadine Ointment', category: 'Ointments', price: 75, description: 'Povidone-iodine antiseptic for minor wounds, cuts, burns, and skin infections.', dosage: 'Apply thin layer on affected area 1-3 times daily.', sideEffects: 'Mild skin irritation or redness.', stock: 90, manufacturer: 'Win-Medicare', requiresPrescription: false, rating: 4.4 },
        { name: 'Ciprofloxacin Eye Drops', category: 'Drops', price: 65, description: 'Antibiotic eye drops for bacterial conjunctivitis and corneal ulcers.', dosage: '1-2 drops in affected eye every 4 hours for 7 days.', sideEffects: 'Temporary burning/stinging, blurred vision.', stock: 45, manufacturer: 'Alcon Labs', requiresPrescription: true, rating: 4.2 },
        { name: 'Ibuprofen 400mg', category: 'Tablets', price: 45, description: 'NSAID for pain relief, inflammation reduction, and fever reduction.', dosage: '1 tablet every 6-8 hours with food. Max 3 daily.', sideEffects: 'Stomach upset, heartburn, nausea.', stock: 120, manufacturer: "Dr. Reddy's", requiresPrescription: false, rating: 4.3 },
        { name: 'Cetirizine 10mg', category: 'Tablets', price: 30, description: 'Antihistamine for allergies, runny nose, sneezing, and skin rashes.', dosage: '1 tablet once daily at bedtime.', sideEffects: 'Drowsiness, dry mouth, fatigue.', stock: 200, manufacturer: 'Cipla Ltd.', requiresPrescription: false, rating: 4.6 },
        { name: 'Omeprazole 20mg', category: 'Capsules', price: 95, description: 'Proton pump inhibitor for acidity, ulcers, GERD, and heartburn.', dosage: '1 capsule before breakfast for 2-4 weeks.', sideEffects: 'Headache, nausea, diarrhea.', stock: 110, manufacturer: 'Lupin Ltd.', requiresPrescription: false, rating: 4.5 },
        { name: 'Multivitamin Complex', category: 'Vitamins', price: 320, description: 'Complete multivitamin with A, B-complex, C, D, E, zinc, iron, calcium.', dosage: '1 tablet daily after breakfast.', sideEffects: 'Generally safe. Mild stomach upset possible.', stock: 180, manufacturer: 'Abbott India', requiresPrescription: false, rating: 4.8 },
        { name: 'Dolo 650mg', category: 'Tablets', price: 32, description: 'Paracetamol 650mg for moderate to severe pain and high fever.', dosage: '1 tablet every 4-6 hours. Max 4 daily.', sideEffects: 'Liver damage with overdose.', stock: 250, manufacturer: 'Micro Labs', requiresPrescription: false, rating: 4.7 },
        { name: 'Volini Spray', category: 'Ointments', price: 190, description: 'Fast-acting pain relief spray for muscle, joint pain, and sprains.', dosage: 'Spray on affected area 3-4 times daily.', sideEffects: 'Skin irritation or redness.', stock: 70, manufacturer: 'Ranbaxy', requiresPrescription: false, rating: 4.1 },
        { name: 'ORS Sachets (10 pack)', category: 'Syrups', price: 40, description: 'Oral Rehydration Salts for dehydration due to diarrhea or vomiting.', dosage: 'Dissolve 1 sachet in 1L water. Sip frequently.', sideEffects: 'None when used as directed.', stock: 300, manufacturer: 'FDC Ltd.', requiresPrescription: false, rating: 4.6 },
        { name: 'Azithromycin 500mg', category: 'Tablets', price: 110, description: 'Broad-spectrum antibiotic for respiratory, throat, ear, and skin infections.', dosage: '1 tablet daily for 3 days on empty stomach.', sideEffects: 'Nausea, vomiting, diarrhea.', stock: 65, manufacturer: 'Alkem Labs', requiresPrescription: true, rating: 4.4 },
        { name: 'Nasivion Nasal Drops', category: 'Drops', price: 55, description: 'Oxymetazoline nasal drops for blocked nose and nasal congestion.', dosage: '2-3 drops in each nostril twice daily. Max 5 days.', sideEffects: 'Nasal dryness, sneezing.', stock: 85, manufacturer: 'Merck India', requiresPrescription: false, rating: 4.3 },
        { name: 'B-Complex Forte', category: 'Vitamins', price: 85, description: 'Vitamin B complex supplement for energy, nerve health, and vitality.', dosage: '1 tablet daily after meals.', sideEffects: 'May cause bright yellow urine.', stock: 160, manufacturer: 'Abbott India', requiresPrescription: false, rating: 4.5 },
        { name: 'Soframycin Cream', category: 'Ointments', price: 60, description: 'Antibiotic skin cream for bacterial skin infections, minor wounds, and burns.', dosage: 'Apply thin layer 2-3 times daily.', sideEffects: 'Skin sensitization in rare cases.', stock: 100, manufacturer: 'Sanofi India', requiresPrescription: false, rating: 4.2 },
        { name: 'Pantoprazole 40mg', category: 'Tablets', price: 75, description: 'PPI for acid reflux, peptic ulcers, and Zollinger-Ellison syndrome.', dosage: '1 tablet daily before breakfast for 4-8 weeks.', sideEffects: 'Headache, diarrhea, nausea.', stock: 140, manufacturer: 'Sun Pharma', requiresPrescription: false, rating: 4.4 },
      ]

      const { data } = await axios.post(backendUrl + '/api/medicine/seed', { medicines: defaultMedicines }, { headers: { aToken } })
      if (data.success) {
        toast.success(data.message)
        getMedicines()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    getMedicines()
  }, [])

  const getCategoryBadge = (cat) => {
    const colors = {
      'Tablets': 'bg-blue-50 text-blue-600',
      'Syrups': 'bg-amber-50 text-amber-600',
      'Capsules': 'bg-emerald-50 text-emerald-600',
      'Ointments': 'bg-pink-50 text-pink-600',
      'Drops': 'bg-cyan-50 text-cyan-600',
      'Vitamins': 'bg-green-50 text-green-600',
    }
    return colors[cat] || 'bg-gray-50 text-gray-600'
  }

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll w-full'>
      <div className='flex items-center justify-between mb-3'>
        <p className='text-lg font-medium'>All Medicines ({medicines.length})</p>
        <button onClick={seedDatabase} className='bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors'>
          🌱 Seed Database with Default Data
        </button>
      </div>

      {loading ? (
        <p className='text-gray-400 text-center py-20'>Loading medicines...</p>
      ) : medicines.length === 0 ? (
        <div className='text-center py-20 bg-white rounded-xl border'>
          <p className='text-5xl mb-3'>💊</p>
          <p className='text-gray-500 font-medium'>No medicines in database</p>
          <p className='text-gray-400 text-sm mt-1'>Click "Seed Database" to add default medicines</p>
        </div>
      ) : (
        <div className='bg-white border rounded-xl text-sm overflow-hidden'>
          {/* Table Header */}
          <div className='hidden sm:grid grid-cols-[0.5fr_2fr_1fr_0.8fr_0.8fr_1fr_1fr] gap-1 py-3 px-6 border-b bg-gray-50 font-medium text-gray-600'>
            <p>#</p>
            <p>Medicine</p>
            <p>Category</p>
            <p>Price</p>
            <p>Stock</p>
            <p>Manufacturer</p>
            <p>Action</p>
          </div>

          {/* Table Rows */}
          {medicines.map((med, index) => (
            <div key={med._id} className='flex flex-wrap justify-between max-sm:gap-2 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_0.8fr_0.8fr_1fr_1fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50 transition-colors'>
              <p className='max-sm:hidden'>{index + 1}</p>
              <div>
                <p className='font-medium text-gray-800'>{med.name}</p>
                {med.requiresPrescription && <p className='text-[10px] text-red-400 font-medium'>℞ Prescription Required</p>}
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium inline-block w-fit ${getCategoryBadge(med.category)}`}>
                {med.category}
              </span>
              <p className='font-semibold text-gray-800'>₹{med.price}</p>
              <p className={`font-medium ${med.stock > 100 ? 'text-green-500' : med.stock > 50 ? 'text-amber-500' : 'text-red-500'}`}>
                {med.stock}
              </p>
              <p className='text-xs'>{med.manufacturer}</p>
              <div className='flex gap-2'>
                <button onClick={() => deleteMedicine(med._id)} className='text-red-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors text-xs font-medium'>
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MedicinesList
