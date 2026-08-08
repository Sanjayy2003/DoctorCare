import React, { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Emergency = () => {
  const { backendUrl, token, userData } = useContext(AppContext)
  const navigate = useNavigate()
  const emergencyNumber = import.meta.env.VITE_EMERGENCY_NUMBER || '112'
  const [location, setLocation] = useState('')
  const [details, setDetails] = useState('')
  const [sending, setSending] = useState(false)

  const sendRequest = async (event) => {
    event.preventDefault()
    if (!token) return navigate('/login')
    setSending(true)
    try {
      const { data } = await axios.post(backendUrl + '/api/user/emergency-requests', { location, details }, { headers: { token } })
      if (!data.success) return toast.error(data.message)
      toast.success(data.message)
      setLocation('')
      setDetails('')
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to send urgent callback request')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className='max-w-3xl mx-auto py-10 animate-fade-in-up'>
      <div className='rounded-2xl p-7 sm:p-10 bg-red-50 border border-red-200 text-center'>
        <div className='w-16 h-16 rounded-full bg-red-500 text-white mx-auto flex items-center justify-center text-2xl'><i className='fas fa-phone-alt'></i></div>
        <h1 className='text-3xl font-bold text-red-700 mt-5'>Emergency assistance</h1>
        <p className='text-red-700/80 mt-3 max-w-xl mx-auto'>For life-threatening symptoms, do not wait for an online response. Call your local emergency service immediately.</p>
        <a href={`tel:${emergencyNumber}`} className='inline-flex items-center justify-center gap-2 mt-6 bg-red-600 hover:bg-red-700 text-white font-bold px-9 py-4 rounded-xl text-lg'><i className='fas fa-phone-alt'></i>Call {emergencyNumber}</a>
        <p className='text-xs text-red-700/70 mt-3'>Emergency number can be configured with <code>VITE_EMERGENCY_NUMBER</code>.</p>
      </div>

      <div className='glass-card rounded-2xl p-6 mt-6'>
        <h2 className='text-xl font-bold text-gray-800'>Request an urgent callback</h2>
        <p className='text-sm text-gray-500 mt-2'>Send your location and details to the DoctorCare team. This request is not a replacement for emergency services.</p>
        {!token && <p className='text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mt-4'>Please sign in to send an urgent callback request.</p>}
        <form onSubmit={sendRequest} className='mt-5 space-y-4'>
          <label className='block text-sm font-medium text-gray-700'>Your location<input value={location} onChange={(event) => setLocation(event.target.value)} className='input-glow w-full mt-1 px-4 py-3 rounded-xl' placeholder='Address, landmark, or ward' required /></label>
          <label className='block text-sm font-medium text-gray-700'>What is happening?<textarea value={details} onChange={(event) => setDetails(event.target.value)} className='input-glow w-full mt-1 px-4 py-3 rounded-xl resize-none' rows='4' placeholder='Briefly describe the emergency and any immediate risk.' required /></label>
          <p className='text-xs text-gray-400'>Callback will use the phone number in your profile{userData?.phone ? ` (${userData.phone})` : ''}.</p>
          <button disabled={sending} className='btn-glow px-7 py-3 rounded-xl text-sm font-medium disabled:opacity-60'>{sending ? 'Sending...' : 'Send urgent callback request'}</button>
        </form>
      </div>
    </div>
  )
}

export default Emergency
