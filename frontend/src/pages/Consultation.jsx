import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const Consultation = () => {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const { backendUrl, token } = useContext(AppContext)
  const [consultation, setConsultation] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  const loadConsultation = async () => {
    try {
      const { data } = await axios.get(backendUrl + `/api/user/consultation/${appointmentId}`, { headers: { token } })
      if (data.success) setConsultation(data.consultation)
      else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to load consultation')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!token) return
    loadConsultation()
    const poller = setInterval(loadConsultation, 5000)
    return () => clearInterval(poller)
  }, [appointmentId, token])

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!message.trim()) return
    setSending(true)
    try {
      const { data } = await axios.post(backendUrl + `/api/user/consultation/${appointmentId}/messages`, { text: message }, { headers: { token } })
      if (!data.success) return toast.error(data.message)
      setConsultation(data.consultation)
      setMessage('')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send message')
    } finally {
      setSending(false)
    }
  }

  const joinVideoCall = () => {
    if (consultation?.roomId) window.open(`https://meet.jit.si/${encodeURIComponent(consultation.roomId)}`, '_blank', 'noopener,noreferrer')
  }

  const endChat = async () => {
    if (!window.confirm('End this consultation? New messages and video access will be closed for both participants.')) return
    try {
      const { data } = await axios.post(backendUrl + `/api/user/consultation/${appointmentId}/end`, {}, { headers: { token } })
      if (!data.success) return toast.error(data.message)
      setConsultation(data.consultation)
      toast.success(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to end consultation')
    }
  }

  if (loading) return <div className='min-h-[55vh] flex items-center justify-center text-gray-500'>Loading consultation...</div>
  if (!consultation) return <div className='min-h-[55vh] flex flex-col items-center justify-center'><p className='text-gray-500'>Consultation unavailable.</p><button onClick={() => navigate('/my-appointments')} className='btn-glow px-5 py-2 rounded-xl mt-4'>Back to appointments</button></div>

  return (
    <div className='max-w-4xl mx-auto py-8 animate-fade-in-up'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'>
        <div><p className='text-xs text-primary font-semibold uppercase tracking-wider'>Online consultation</p><h1 className='text-2xl font-bold text-gray-800'>Dr. {consultation.appointment.doctorName}</h1><p className='text-sm text-gray-500'>{consultation.appointment.slotDate} · {consultation.appointment.slotTime}</p></div>
        <div className='flex gap-2'><button disabled={consultation.ended} onClick={joinVideoCall} className='btn-glow px-5 py-3 rounded-xl text-sm font-medium disabled:opacity-60'><i className='fas fa-video mr-2'></i>Join video call</button>{!consultation.ended && <button onClick={endChat} className='px-4 py-3 rounded-xl text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50'>End chat</button>}</div>
      </div>
      <div className='glass-card rounded-2xl overflow-hidden'>
        <div className='p-4 border-b bg-primary/5'><p className='font-semibold text-gray-800'>Secure consultation messages</p><p className='text-xs text-gray-500 mt-1'>{consultation.ended ? 'This consultation has ended.' : 'Messages refresh automatically. Only you and your doctor can view them.'}</p></div>
        <div className='h-[420px] overflow-y-auto p-4 space-y-3 bg-white/40'>
          {!consultation.messages.length && <p className='text-center text-sm text-gray-400 pt-20'>Start the conversation with your doctor.</p>}
          {consultation.messages.map((item) => <div key={item._id || `${item.createdAt}-${item.text}`} className={`flex ${item.senderRole === 'patient' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${item.senderRole === 'patient' ? 'bg-primary text-white rounded-br-sm' : 'bg-gray-100 text-gray-700 rounded-bl-sm'}`}><p className='text-[11px] font-semibold opacity-75 mb-1'>{item.senderRole === 'patient' ? 'You' : item.senderName}</p><p className='whitespace-pre-wrap'>{item.text}</p><p className='text-[10px] opacity-70 mt-1'>{new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p></div></div>)}
        </div>
        {!consultation.ended && <form onSubmit={sendMessage} className='p-4 border-t flex gap-3'><input value={message} onChange={(event) => setMessage(event.target.value)} maxLength='2000' className='flex-1 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary' placeholder='Type a message for your doctor...' /><button disabled={sending} className='btn-glow px-5 rounded-xl text-sm disabled:opacity-60'>{sending ? 'Sending...' : 'Send'}</button></form>}
      </div>
    </div>
  )
}

export default Consultation
