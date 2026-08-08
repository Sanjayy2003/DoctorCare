import React, { useContext, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddMedicine = () => {

  const { aToken, backendUrl } = useContext(AdminContext)

  const [name, setName] = useState('')
  const [category, setCategory] = useState('Tablets')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [dosage, setDosage] = useState('')
  const [sideEffects, setSideEffects] = useState('')
  const [stock, setStock] = useState('')
  const [manufacturer, setManufacturer] = useState('')
  const [requiresPrescription, setRequiresPrescription] = useState(false)
  const [rating, setRating] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      const medicineData = {
        name, category, price, description, dosage,
        sideEffects, stock, manufacturer,
        requiresPrescription, rating
      }

      const { data } = await axios.post(backendUrl + '/api/medicine/add', medicineData, { headers: { aToken } })

      if (data.success) {
        toast.success(data.message)
        // Reset form
        setName(''); setPrice(''); setDescription(''); setDosage('')
        setSideEffects(''); setStock(''); setManufacturer(''); setRating('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>
      <p className='mb-3 text-lg font-medium'>Add Medicine</p>

      <div className='bg-white px-8 py-8 border rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>

        <div className='flex flex-col lg:flex-row gap-10'>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Medicine Name</p>
              <input onChange={(e) => setName(e.target.value)} value={name} className='border rounded px-3 py-2' type="text" placeholder='Medicine name' required />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Category</p>
              <select onChange={(e) => setCategory(e.target.value)} value={category} className='border rounded px-3 py-2'>
                <option value="Tablets">Tablets</option>
                <option value="Syrups">Syrups</option>
                <option value="Capsules">Capsules</option>
                <option value="Ointments">Ointments</option>
                <option value="Drops">Drops</option>
                <option value="Vitamins">Vitamins</option>
              </select>
            </div>

            <div className='flex gap-4'>
              <div className='flex-1 flex flex-col gap-1'>
                <p>Price (₹)</p>
                <input onChange={(e) => setPrice(e.target.value)} value={price} className='border rounded px-3 py-2' type="number" placeholder='Price' required />
              </div>
              <div className='flex-1 flex flex-col gap-1'>
                <p>Stock</p>
                <input onChange={(e) => setStock(e.target.value)} value={stock} className='border rounded px-3 py-2' type="number" placeholder='Stock qty' required />
              </div>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Manufacturer</p>
              <input onChange={(e) => setManufacturer(e.target.value)} value={manufacturer} className='border rounded px-3 py-2' type="text" placeholder='Manufacturer name' required />
            </div>

            <div className='flex gap-4 items-center'>
              <div className='flex-1 flex flex-col gap-1'>
                <p>Rating (0-5)</p>
                <input onChange={(e) => setRating(e.target.value)} value={rating} className='border rounded px-3 py-2' type="number" step="0.1" min="0" max="5" placeholder='4.5' />
              </div>
              <div className='flex items-center gap-2 mt-5'>
                <input onChange={(e) => setRequiresPrescription(e.target.checked)} checked={requiresPrescription} type="checkbox" id="prescription" />
                <label htmlFor="prescription" className='cursor-pointer'>Requires Prescription</label>
              </div>
            </div>

          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            <div className='flex-1 flex flex-col gap-1'>
              <p>Description</p>
              <textarea onChange={(e) => setDescription(e.target.value)} value={description} className='border rounded px-3 py-2 resize-none' rows={3} placeholder='Medicine description' required></textarea>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Dosage Instructions</p>
              <textarea onChange={(e) => setDosage(e.target.value)} value={dosage} className='border rounded px-3 py-2 resize-none' rows={2} placeholder='e.g., 1 tablet twice daily after meals' required></textarea>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Side Effects</p>
              <textarea onChange={(e) => setSideEffects(e.target.value)} value={sideEffects} className='border rounded px-3 py-2 resize-none' rows={2} placeholder='e.g., Nausea, dizziness...'></textarea>
            </div>
          </div>
        </div>

        <button type='submit' className='bg-primary px-10 py-3 mt-6 text-white rounded-full'>Add Medicine</button>
      </div>
    </form>
  )
}

export default AddMedicine
