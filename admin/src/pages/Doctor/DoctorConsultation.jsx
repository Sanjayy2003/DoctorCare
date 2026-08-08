import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'

const DoctorConsultation = () => {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const { dToken } = useContext(DoctorContext)
  const { backendUrl } = useContext(AppContext)
  const [consultation, setConsultation] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  const loadConsultation = async () => {
    try {
      const { data } = await axios.get(backendUrl + `/api/doctor/consultation/${appointmentId}`, { headers: { dToken } })
      if (data.success) setConsultation(data.consultation)
      else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load consultation')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!dToken) return
    loadConsultation()
    const poller = setInterval(loadConsultation, 5000)
    return () => clearInterval(poller)
  }, [appointmentId, dToken])

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!message.trim()) return
    setSending(true)
    try {
      const { data } = await axios.post(backendUrl + `/api/doctor/consultation/${appointmentId}/messages`, { text: message }, { headers: { dToken } })
      if (!data.success) return toast.error(data.message)
      setConsultation(data.consultation)
      setMessage('')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send message')
    } finally {
      setSending(false)
    }
  }

  const endChat = async () => {
    if (!window.confirm('End this consultation? This will close chat and video access for the patient too.')) return
    try {
      const { data } = await axios.post(backendUrl + `/api/doctor/consultation/${appointmentId}/end`, {}, { headers: { dToken } })
      if (!data.success) return toast.error(data.message)
      setConsultation(data.consultation)
      toast.success(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to end consultation')
    }
  }

  if (loading) return <div className='m-5 w-full text-gray-500'>Loading consultation...</div>
  if (!consultation) return <div className='m-5 w-full'><p className='text-gray-500'>Consultation unavailable.</p><button onClick={() => navigate('/doctor-appointments')} className='mt-3 text-primary'>Back to appointments</button></div>

  return (
    <div className='m-5 w-full max-w-4xl'>
      <div className='flex flex-wrap items-center justify-between gap-3 mb-4'><div><p className='text-xs text-primary font-medium uppercase'>Online consultation</p><h1 className='text-lg font-medium'>{consultation.appointment.patientName}</h1><p className='text-xs text-gray-500'>{consultation.appointment.slotDate}, {consultation.appointment.slotTime}</p></div><div className='flex gap-2'><button disabled={consultation.ended} onClick={() => window.open(`https://meet.jit.si/${encodeURIComponent(consultation.roomId)}`, '_blank', 'noopener,noreferrer')} className='bg-primary text-white px-5 py-2.5 rounded-full text-sm disabled:opacity-60'><i className='fas fa-video mr-2'></i>Start video call</button>{!consultation.ended && <button onClick={endChat} className='text-red-600 border border-red-200 px-4 py-2.5 rounded-full text-sm hover:bg-red-50'>End chat</button>}</div></div>
      <div className='bg-white border rounded overflow-hidden'>
        <div className='p-4 border-b'><p className='font-medium'>Consultation messages</p><p className='text-xs text-gray-500 mt-1'>{consultation.ended ? 'This consultation has ended.' : 'Messages refresh automatically and are visible only to you and the patient.'}</p></div>
        <div className='h-[420px] overflow-y-auto p-4 space-y-3 bg-gray-50'>
          {!consultation.messages.length && <p className='text-center text-sm text-gray-400 pt-20'>No messages yet.</p>}
          {consultation.messages.map((item) => <div key={item._id || `${item.createdAt}-${item.text}`} className={`flex ${item.senderRole === 'doctor' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] px-4 py-3 rounded-xl text-sm ${item.senderRole === 'doctor' ? 'bg-primary text-white' : 'bg-white border text-gray-700'}`}><p className='text-[11px] font-medium opacity-75 mb-1'>{item.senderRole === 'doctor' ? 'You' : item.senderName}</p><p className='whitespace-pre-wrap'>{item.text}</p><p className='text-[10px] opacity-70 mt-1'>{new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p></div></div>)}
        </div>
        {!consultation.ended && <form onSubmit={sendMessage} className='p-4 border-t flex gap-3'><input value={message} onChange={(event) => setMessage(event.target.value)} maxLength='2000' className='flex-1 border rounded px-3 py-2 text-sm' placeholder='Type a message for the patient...' /><button disabled={sending} className='bg-primary text-white px-5 rounded text-sm disabled:opacity-60'>{sending ? 'Sending...' : 'Send'}</button></form>}
      </div>
    </div>
  )
}

export default DoctorConsultation
