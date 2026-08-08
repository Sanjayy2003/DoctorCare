import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const EmergencyRequests = () => {
  const { aToken } = useContext(AdminContext)
  const { backendUrl } = useContext(AppContext)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const loadRequests = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(backendUrl + '/api/admin/emergency-requests', { headers: { aToken } })
      if (data.success) setRequests(data.requests)
      else toast.error(data.message)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to load emergency requests')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { if (aToken) loadRequests() }, [aToken])

  const updateStatus = async (requestId, status) => {
    try {
      const { data } = await axios.patch(backendUrl + `/api/admin/emergency-requests/${requestId}`, { status }, { headers: { aToken } })
      if (!data.success) return toast.error(data.message)
      toast.success(data.message)
      loadRequests()
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to update emergency request')
    }
  }

  const statusStyle = { new: 'bg-red-50 text-red-600 border-red-200', acknowledged: 'bg-amber-50 text-amber-600 border-amber-200', resolved: 'bg-emerald-50 text-emerald-600 border-emerald-200' }

  return <div className='m-5 w-full max-w-6xl'>
    <div className='flex items-center justify-between mb-3'><div><p className='text-lg font-medium text-red-600'>Emergency Requests</p><p className='text-xs text-gray-500 mt-1'>Urgent callback requests submitted by patients.</p></div><button onClick={loadRequests} className='text-primary text-sm'>Refresh</button></div>
    <div className='bg-white border rounded overflow-x-auto'>
      {loading ? <p className='p-5 text-sm text-gray-500'>Loading requests...</p> : <table className='w-full text-sm text-left'><thead className='bg-gray-50 text-gray-500'><tr><th className='p-3'>Patient</th><th className='p-3'>Location & details</th><th className='p-3'>Received</th><th className='p-3'>Status</th><th className='p-3'>Action</th></tr></thead><tbody>{requests.map((request) => <tr key={request._id} className='border-t align-top'><td className='p-3'><p className='font-medium text-gray-800'>{request.patientName}</p>{request.phone && <a href={`tel:${request.phone}`} className='text-primary text-xs'>{request.phone}</a>}</td><td className='p-3 max-w-md'><p className='font-medium'>{request.location}</p><p className='text-gray-500 mt-1 whitespace-pre-wrap'>{request.details}</p></td><td className='p-3 text-gray-500 whitespace-nowrap'>{new Date(request.createdAt).toLocaleString()}</td><td className='p-3'><span className={`inline-block px-2 py-1 rounded-full border text-xs capitalize ${statusStyle[request.status]}`}>{request.status}</span></td><td className='p-3'><select value={request.status} onChange={(event) => updateStatus(request._id, event.target.value)} className='border rounded px-2 py-1 text-xs'><option value='new'>New</option><option value='acknowledged'>Acknowledged</option><option value='resolved'>Resolved</option></select></td></tr>)}{!requests.length && <tr><td colSpan='5' className='p-5 text-center text-gray-500'>No emergency requests.</td></tr>}</tbody></table>}
    </div>
  </div>
}

export default EmergencyRequests
