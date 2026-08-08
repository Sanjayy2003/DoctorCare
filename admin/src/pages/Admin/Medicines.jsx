import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const initialForm = {
  name: '', category: 'Tablets', price: '', description: '', dosage: '', sideEffects: '',
  stock: '', manufacturer: '', image: '', requiresPrescription: false, rating: '0', available: true,
  customData: '{}',
}

const Medicines = () => {
  const { aToken } = useContext(AdminContext)
  const { backendUrl, currency } = useContext(AppContext)
  const [medicines, setMedicines] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const fetchMedicines = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(backendUrl + '/api/medicine/list', { params: { limit: 100, sort: 'newest' } })
      if (data.success) setMedicines(data.medicines)
      else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load medicines')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (aToken) fetchMedicines()
  }, [aToken])

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const resetForm = () => {
    setForm(initialForm)
    setEditingId('')
  }

  const submitForm = async (event) => {
    event.preventDefault()

    let customData
    try {
      customData = JSON.parse(form.customData || '{}')
      if (Array.isArray(customData) || customData === null || typeof customData !== 'object') throw new Error()
    } catch {
      return toast.error('Custom data must be a valid JSON object')
    }

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      rating: Number(form.rating),
      customData,
    }

    setSaving(true)
    try {
      const request = editingId
        ? axios.patch(backendUrl + `/api/medicine/${editingId}`, payload, { headers: { aToken } })
        : axios.post(backendUrl + '/api/medicine/add', payload, { headers: { aToken } })
      const { data } = await request
      if (!data.success) return toast.error(data.message)

      toast.success(data.message)
      resetForm()
      fetchMedicines()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save medicine')
    } finally {
      setSaving(false)
    }
  }

  const editMedicine = (medicine) => {
    setEditingId(medicine._id)
    setForm({
      name: medicine.name || '', category: medicine.category || 'Tablets', price: String(medicine.price ?? ''),
      description: medicine.description || '', dosage: medicine.dosage || '', sideEffects: medicine.sideEffects || '',
      stock: String(medicine.stock ?? 0), manufacturer: medicine.manufacturer || '', image: medicine.image || '',
      requiresPrescription: Boolean(medicine.requiresPrescription), rating: String(medicine.rating ?? 0),
      available: medicine.available !== false, customData: JSON.stringify(medicine.customData || {}, null, 2),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteMedicine = async (medicine) => {
    if (!window.confirm(`Delete ${medicine.name}? This cannot be undone.`)) return
    try {
      const { data } = await axios.delete(backendUrl + `/api/medicine/${medicine._id}`, { headers: { aToken } })
      if (!data.success) return toast.error(data.message)
      toast.success(data.message)
      if (editingId === medicine._id) resetForm()
      fetchMedicines()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete medicine')
    }
  }

  return (
    <div className='m-5 w-full max-w-6xl'>
      <div className='flex items-center justify-between mb-3'>
        <p className='text-lg font-medium'>{editingId ? 'Edit Medicine' : 'Add Medicine'}</p>
        {editingId && <button onClick={resetForm} className='text-sm text-primary'>Cancel edit</button>}
      </div>

      <form onSubmit={submitForm} className='bg-white border rounded px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600'>
        <label className='flex flex-col gap-1'>Medicine name<input name='name' value={form.name} onChange={updateField} className='border rounded px-3 py-2' required /></label>
        <label className='flex flex-col gap-1'>Manufacturer<input name='manufacturer' value={form.manufacturer} onChange={updateField} className='border rounded px-3 py-2' required /></label>
        <label className='flex flex-col gap-1'>Category
          <select name='category' value={form.category} onChange={updateField} className='border rounded px-3 py-2' required>
            <option>Tablets</option><option>Capsules</option><option>Syrups</option><option>Ointments</option><option>Drops</option><option>Vitamins</option>
          </select>
        </label>
        <label className='flex flex-col gap-1'>Price<input name='price' value={form.price} onChange={updateField} className='border rounded px-3 py-2' type='number' min='0' step='0.01' required /></label>
        <label className='flex flex-col gap-1'>Stock<input name='stock' value={form.stock} onChange={updateField} className='border rounded px-3 py-2' type='number' min='0' required /></label>
        <label className='flex flex-col gap-1'>Rating (0–5)<input name='rating' value={form.rating} onChange={updateField} className='border rounded px-3 py-2' type='number' min='0' max='5' step='0.1' /></label>
        <label className='flex flex-col gap-1 md:col-span-2'>Image URL (optional)<input name='image' value={form.image} onChange={updateField} className='border rounded px-3 py-2' type='url' placeholder='https://example.com/medicine.jpg' /></label>
        <label className='flex flex-col gap-1 md:col-span-2'>Description<textarea name='description' value={form.description} onChange={updateField} className='border rounded px-3 py-2' rows='3' required /></label>
        <label className='flex flex-col gap-1 md:col-span-2'>Dosage<textarea name='dosage' value={form.dosage} onChange={updateField} className='border rounded px-3 py-2' rows='2' required /></label>
        <label className='flex flex-col gap-1 md:col-span-2'>Side effects<textarea name='sideEffects' value={form.sideEffects} onChange={updateField} className='border rounded px-3 py-2' rows='2' /></label>
        <label className='flex flex-col gap-1 md:col-span-2'>Custom data (JSON)<textarea name='customData' value={form.customData} onChange={updateField} className='border rounded px-3 py-2 font-mono' rows='4' placeholder='{"packSize":"15 tablets","strength":"500 mg"}' /></label>
        <div className='flex flex-wrap gap-6 md:col-span-2'>
          <label className='flex items-center gap-2'><input name='requiresPrescription' checked={form.requiresPrescription} onChange={updateField} type='checkbox' />Prescription required</label>
          <label className='flex items-center gap-2'><input name='available' checked={form.available} onChange={updateField} type='checkbox' />Available for purchase</label>
        </div>
        <button disabled={saving} type='submit' className='bg-primary text-white rounded-full px-8 py-3 w-fit disabled:opacity-60 md:col-span-2'>{saving ? 'Saving...' : editingId ? 'Update medicine' : 'Add medicine'}</button>
      </form>

      <div className='mt-8 bg-white border rounded overflow-x-auto'>
        <div className='flex items-center justify-between p-4 border-b'><p className='font-medium'>Medicine Catalogue</p><button onClick={fetchMedicines} className='text-sm text-primary'>Refresh</button></div>
        {loading ? <p className='p-5 text-sm text-gray-500'>Loading medicines...</p> : (
          <table className='w-full text-sm text-left'>
            <thead className='bg-gray-50 text-gray-500'><tr><th className='p-3'>Medicine</th><th className='p-3'>Category</th><th className='p-3'>Price</th><th className='p-3'>Stock</th><th className='p-3'>Status</th><th className='p-3'>Actions</th></tr></thead>
            <tbody>
              {medicines.map((medicine) => <tr key={medicine._id} className='border-t'><td className='p-3'><p className='font-medium text-gray-800'>{medicine.name}</p><p className='text-xs text-gray-500'>{medicine.manufacturer}</p></td><td className='p-3'>{medicine.category}</td><td className='p-3'>{currency}{medicine.price}</td><td className='p-3'>{medicine.stock}</td><td className='p-3'>{medicine.available ? 'Available' : 'Hidden'}</td><td className='p-3 whitespace-nowrap'><button onClick={() => editMedicine(medicine)} className='text-primary mr-3'>Edit</button><button onClick={() => deleteMedicine(medicine)} className='text-red-600'>Delete</button></td></tr>)}
              {!medicines.length && <tr><td colSpan='6' className='p-5 text-center text-gray-500'>No medicines found.</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Medicines
