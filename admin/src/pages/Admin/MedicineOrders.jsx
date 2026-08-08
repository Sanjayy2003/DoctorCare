import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const MedicineOrders = () => {

  const { aToken, backendUrl } = useContext(AdminContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const getOrders = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/order/all-orders', { headers: { aToken } })
      if (data.success) {
        setOrders(data.orders)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/order/update-status', { orderId, status }, { headers: { aToken } })
      if (data.success) {
        toast.success(data.message)
        getOrders()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (aToken) getOrders()
  }, [aToken])

  const getStatusColor = (status) => {
    const colors = {
      'Ordered': 'bg-blue-50 text-blue-600 border-blue-200',
      'Approved': 'bg-emerald-50 text-emerald-600 border-emerald-200',
      'Processing': 'bg-amber-50 text-amber-600 border-amber-200',
      'Shipped': 'bg-purple-50 text-purple-600 border-purple-200',
      'Delivered': 'bg-green-50 text-green-700 border-green-200',
      'Rejected': 'bg-red-50 text-red-600 border-red-200',
      'Cancelled': 'bg-gray-50 text-gray-500 border-gray-200',
    }
    return colors[status] || 'bg-gray-50 text-gray-600 border-gray-200'
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <div className='m-5 w-full max-h-[90vh] overflow-y-scroll'>
      <p className='mb-3 text-lg font-medium'>Medicine Orders ({orders.length})</p>

      {loading ? (
        <p className='text-gray-400 text-center py-20'>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className='text-center py-20 bg-white rounded-xl border'>
          <p className='text-5xl mb-3'>📦</p>
          <p className='text-gray-500 font-medium'>No orders yet</p>
          <p className='text-gray-400 text-sm mt-1'>Orders from patients will appear here</p>
        </div>
      ) : (
        <div className='flex flex-col gap-4'>
          {orders.map((order, index) => (
            <div key={order._id} className='bg-white border rounded-xl p-5 hover:shadow-sm transition-shadow'>

              {/* Order Header */}
              <div className='flex flex-wrap items-center justify-between gap-3 mb-3'>
                <div>
                  <p className='text-xs text-gray-400'>Order #{index + 1}</p>
                  <p className='font-mono text-xs text-gray-500 mt-0.5'>{order._id}</p>
                </div>
                <div className='flex items-center gap-3'>
                  <p className='text-xs text-gray-400'>{formatDate(order.date)}</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <hr className='mb-3' />

              {/* Order Items */}
              <div className='space-y-2 mb-3'>
                {order.items.map((item, i) => (
                  <div key={i} className='flex items-center justify-between text-sm'>
                    <div className='flex items-center gap-2'>
                      <span className='text-base'>💊</span>
                      <p className='font-medium text-gray-700'>{item.name}</p>
                      <p className='text-gray-400'>x{item.quantity}</p>
                    </div>
                    <p className='font-semibold text-gray-700'>₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <hr className='mb-3' />

              {/* Order Footer */}
              <div className='flex flex-wrap items-center justify-between gap-3'>
                <div className='text-xs text-gray-400'>
                  <p>📍 {order.address?.line1 || 'N/A'}{order.address?.city ? `, ${order.address.city}` : ''}{order.address?.pincode ? ` - ${order.address.pincode}` : ''}</p>
                </div>

                <div className='flex items-center gap-2'>
                  <p className='font-bold text-gray-800'>Total: ₹{order.totalAmount}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className='flex flex-wrap gap-2 mt-4 pt-3 border-t'>
                {order.status === 'Ordered' && (
                  <>
                    <button onClick={() => updateStatus(order._id, 'Approved')} className='px-4 py-1.5 bg-emerald-500 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 transition-colors'>
                      ✅ Approve
                    </button>
                    <button onClick={() => updateStatus(order._id, 'Rejected')} className='px-4 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium hover:bg-red-600 transition-colors'>
                      ❌ Reject
                    </button>
                  </>
                )}
                {order.status === 'Approved' && (
                  <button onClick={() => updateStatus(order._id, 'Processing')} className='px-4 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-medium hover:bg-amber-600 transition-colors'>
                    ⚙️ Start Processing
                  </button>
                )}
                {order.status === 'Processing' && (
                  <button onClick={() => updateStatus(order._id, 'Shipped')} className='px-4 py-1.5 bg-purple-500 text-white rounded-lg text-xs font-medium hover:bg-purple-600 transition-colors'>
                    🚚 Mark Shipped
                  </button>
                )}
                {order.status === 'Shipped' && (
                  <button onClick={() => updateStatus(order._id, 'Delivered')} className='px-4 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors'>
                    📬 Mark Delivered
                  </button>
                )}
                {['Delivered', 'Rejected', 'Cancelled'].includes(order.status) && (
                  <p className='text-xs text-gray-400 italic'>No actions available</p>
                )}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MedicineOrders
