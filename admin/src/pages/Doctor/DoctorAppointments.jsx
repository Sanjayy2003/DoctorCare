import React, { useState } from 'react'
import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const PrescriptionForm = ({ appointmentId, existingPrescription, onClose, onSubmit }) => {
  const [diagnosis, setDiagnosis] = useState(existingPrescription?.diagnosis || '')
  const [notes, setNotes] = useState(existingPrescription?.notes || '')
  const [medicines, setMedicines] = useState(
    existingPrescription?.medicines || [{ name: '', dosage: '', duration: '' }]
  )

  const addMedicineRow = () => {
    setMedicines([...medicines, { name: '', dosage: '', duration: '' }])
  }

  const removeMedicineRow = (index) => {
    if (medicines.length > 1) {
      setMedicines(medicines.filter((_, i) => i !== index))
    }
  }

  const updateMedicine = (index, field, value) => {
    const updated = [...medicines]
    updated[index][field] = value
    setMedicines(updated)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!diagnosis.trim()) return alert('Please enter a diagnosis')
    if (medicines.some(m => !m.name.trim())) return alert('Please fill all medicine names')

    const prescription = {
      diagnosis,
      medicines: medicines.filter(m => m.name.trim()),
      notes,
      date: new Date().toLocaleDateString('en-IN'),
    }
    onSubmit(appointmentId, prescription)
    onClose()
  }

  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4' onClick={onClose}>
      <div className='bg-white rounded-xl shadow-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6' onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className='flex items-center justify-between mb-5'>
          <div>
            <h3 className='text-lg font-semibold text-gray-800'>
              {existingPrescription ? 'Edit Prescription' : 'Write Prescription'}
            </h3>
            <p className='text-xs text-gray-400'>Fill in the prescription details for this appointment</p>
          </div>
          <button onClick={onClose} className='w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all'>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Diagnosis */}
          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Diagnosis *</label>
            <input
              type='text'
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder='e.g., Viral Fever with Allergic Rhinitis'
              className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'
              required
            />
          </div>

          {/* Medicines */}
          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Prescribed Medicines *</label>
            {medicines.map((med, index) => (
              <div key={index} className='flex gap-2 mb-2 items-start'>
                <div className='flex-1'>
                  <input
                    type='text'
                    value={med.name}
                    onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                    placeholder='Medicine name'
                    className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'
                    required
                  />
                </div>
                <div className='flex-1'>
                  <input
                    type='text'
                    value={med.dosage}
                    onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                    placeholder='Dosage (e.g., 1 tab twice)'
                    className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'
                  />
                </div>
                <div className='w-24'>
                  <input
                    type='text'
                    value={med.duration}
                    onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                    placeholder='Duration'
                    className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'
                  />
                </div>
                {medicines.length > 1 && (
                  <button type='button' onClick={() => removeMedicineRow(index)} className='w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all flex-shrink-0 mt-0.5'>
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type='button'
              onClick={addMedicineRow}
              className='text-sm text-primary hover:text-primary/80 font-medium mt-1'
            >
              + Add another medicine
            </button>
          </div>

          {/* Notes */}
          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Doctor's Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder='Additional instructions, follow-up advice...'
              rows={3}
              className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary'
            />
          </div>

          {/* Actions */}
          <div className='flex gap-3'>
            <button type='submit' className='flex-1 bg-primary text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors'>
              {existingPrescription ? 'Update Prescription' : 'Save Prescription'}
            </button>
            <button type='button' onClick={onClose} className='px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors'>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const DoctorAppointments = () => {

  const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment, addPrescription } = useContext(DoctorContext)
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext)
  const navigate = useNavigate()

  const [showPrescriptionForm, setShowPrescriptionForm] = useState(null) // appointmentId or null

  useEffect(() => {
    if (dToken) {
      getAppointments()
    }
  }, [dToken])

  const handleAddPrescription = (appointmentId, prescription) => {
    addPrescription(appointmentId, prescription)
  }

  return (
    <div className='w-full max-w-6xl m-5 '>

      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
        <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1.5fr] gap-1 py-3 px-6 border-b'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>
        {appointments.map((item, index) => (
          <div className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1.5fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
            <p className='max-sm:hidden'>{index}</p>
            <div className='flex items-center gap-2'>
              <img src={item.userData.image} className='w-8 rounded-full' alt="" /> <p>{item.userData.name}</p>
            </div>
            <div>
              <p className='text-xs inline border border-primary px-2 rounded-full'>
                {item.payment?'Online':'CASH'}
              </p>
            </div>
            <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <p>{currency}{item.amount}</p>
            {item.cancelled
              ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
              : item.isCompleted
                ? <div className='flex flex-col gap-1'>
                    <p className='text-green-500 text-xs font-medium'>Completed</p>
                    <button onClick={() => navigate(`/doctor-consultation/${item._id}`)} className='text-xs px-2 py-1 rounded-full bg-teal-50 text-teal-600 border border-teal-200 hover:bg-teal-100'>Consult</button>
                    <button
                      onClick={() => setShowPrescriptionForm(item._id)}
                      className={`text-xs px-2 py-1 rounded-full font-medium transition-colors ${
                        item.prescription
                          ? 'bg-purple-50 text-purple-600 border border-purple-200 hover:bg-purple-100'
                          : 'bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100'
                      }`}
                    >
                      {item.prescription ? '✏️ Edit Rx' : '📋 Write Rx'}
                    </button>
                  </div>
                : <div className='flex flex-col gap-1'>
                    <button onClick={() => navigate(`/doctor-consultation/${item._id}`)} className='text-xs px-2 py-1 rounded-full bg-teal-50 text-teal-600 border border-teal-200 hover:bg-teal-100'>Consult</button>
                    <div className='flex'>
                    <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
                    <img onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="" />
                    </div>
                  </div>
            }
          </div>
        ))}
      </div>

      {/* Prescription Form Modal */}
      {showPrescriptionForm && (
        <PrescriptionForm
          appointmentId={showPrescriptionForm}
          existingPrescription={appointments.find(a => a._id === showPrescriptionForm)?.prescription}
          onClose={() => setShowPrescriptionForm(null)}
          onSubmit={handleAddPrescription}
        />
      )}

    </div>
  )
}

export default DoctorAppointments
