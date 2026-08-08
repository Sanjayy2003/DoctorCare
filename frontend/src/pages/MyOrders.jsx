import React, { useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const MyOrders = () => {
    const { orders, currencySymbol, getUserOrders, token } = useContext(AppContext)
    const navigate = useNavigate()

    useEffect(() => {
        if (token) getUserOrders()
    }, [token])

    const getStatusColor = (status) => {
        switch (status) {
            case 'Ordered': return 'bg-blue-50 text-blue-600 border-blue-200'
            case 'Approved': return 'bg-emerald-50 text-emerald-600 border-emerald-200'
            case 'Processing': return 'bg-amber-50 text-amber-600 border-amber-200'
            case 'Shipped': return 'bg-purple-50 text-purple-600 border-purple-200'
            case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-200'
            case 'Rejected': return 'bg-red-50 text-red-600 border-red-200'
            case 'Cancelled': return 'bg-gray-50 text-gray-500 border-gray-200'
            default: return 'bg-gray-50 text-gray-600 border-gray-200'
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Ordered': return 'fas fa-clipboard-check'
            case 'Approved': return 'fas fa-check-double'
            case 'Processing': return 'fas fa-cog fa-spin'
            case 'Shipped': return 'fas fa-truck'
            case 'Delivered': return 'fas fa-check-circle'
            case 'Rejected': return 'fas fa-times-circle'
            case 'Cancelled': return 'fas fa-ban'
            default: return 'fas fa-box'
        }
    }

    const statusSteps = ['Ordered', 'Approved', 'Processing', 'Shipped', 'Delivered']

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        })
    }

    if (orders.length === 0) {
        return (
            <div className='min-h-[60vh] flex flex-col items-center justify-center animate-fade-in-up'>
                <span className='text-7xl mb-4'>📦</span>
                <h2 className='text-2xl font-bold font-inter text-gray-800'>No Orders Yet</h2>
                <p className='text-gray-400 mt-2'>Start shopping to see your orders here</p>
                <button onClick={() => navigate('/medicines')} className='btn-glow px-8 py-3 rounded-xl mt-6 text-sm font-medium'>
                    Browse Medicines
                </button>
            </div>
        )
    }

    return (
        <div className='animate-fade-in-up py-6'>
            <h1 className='text-3xl font-bold font-inter mb-1'>
                My <span className='gradient-text'>Orders</span>
            </h1>
            <p className='text-gray-400 text-sm mb-6'>{orders.length} order{orders.length > 1 ? 's' : ''} placed</p>

            <div className='flex flex-col gap-5'>
                {orders.map((order, index) => (
                    <div key={order._id} className='glass-card rounded-2xl p-6'
                        style={{ animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 100}ms`, opacity: 0 }}>

                        {/* Order Header */}
                        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4'>
                            <div>
                                <p className='text-xs text-gray-400'>Order ID</p>
                                <p className='font-mono text-sm text-gray-700 font-medium'>{order._id}</p>
                            </div>
                            <div className='flex items-center gap-3'>
                                <p className='text-sm text-gray-500'>{formatDate(order.date)}</p>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                                    <i className={`${getStatusIcon(order.status)} mr-1`}></i>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        <div className='h-px bg-gradient-to-r from-primary/10 to-transparent mb-4'></div>

                        {/* Order Items */}
                        <div className='space-y-3'>
                            {order.items.map((item, i) => (
                                <div key={i} className='flex items-center gap-4'>
                                    <div className='w-10 h-10 rounded-lg bg-gradient-primary/10 flex items-center justify-center flex-shrink-0'>
                                        <span className='text-lg'>💊</span>
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <p className='text-sm font-medium text-gray-800 truncate'>{item.name}</p>
                                        <p className='text-xs text-gray-400'>Qty: {item.quantity}</p>
                                    </div>
                                    <p className='text-sm font-semibold text-gray-700'>{currencySymbol}{item.price * item.quantity}</p>
                                </div>
                            ))}
                        </div>

                        <div className='h-px bg-gradient-to-r from-primary/10 to-transparent my-4'></div>

                        {/* Order Footer */}
                        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
                            <div className='text-xs text-gray-400'>
                                <i className='fas fa-map-marker-alt mr-1'></i>
                                {order.address?.line1 || 'N/A'}, {order.address?.city || ''} - {order.address?.pincode || ''}
                            </div>
                            <div className='flex items-center gap-2'>
                                <span className='text-sm text-gray-500'>Total:</span>
                                <span className='text-xl font-bold gradient-text'>{currencySymbol}{order.totalAmount}</span>
                            </div>
                        </div>

                        {/* Rejected/Cancelled Notice */}
                        {order.status === 'Rejected' && (
                            <div className='mt-4 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600 flex items-center gap-2'>
                                <i className='fas fa-exclamation-circle'></i>
                                <span>This order was rejected by the admin. Your refund will be processed shortly.</span>
                            </div>
                        )}

                        {/* Progress Bar (only for active orders) */}
                        {!['Rejected', 'Cancelled'].includes(order.status) && (
                            <>
                                <div className='mt-5 flex items-center gap-1'>
                                    {statusSteps.map((step, i) => (
                                        <React.Fragment key={step}>
                                            <div className={`w-3 h-3 rounded-full flex-shrink-0 transition-all ${
                                                statusSteps.indexOf(order.status) >= i
                                                    ? 'bg-gradient-primary shadow-glow scale-110'
                                                    : 'bg-gray-200'
                                            }`}></div>
                                            {i < statusSteps.length - 1 && (
                                                <div className={`flex-1 h-1 rounded-full transition-all ${
                                                    statusSteps.indexOf(order.status) > i
                                                        ? 'bg-gradient-primary'
                                                        : 'bg-gray-200'
                                                }`}></div>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                                <div className='flex justify-between mt-1'>
                                    {statusSteps.map((step) => (
                                        <p key={step} className='text-[10px] text-gray-400'>{step}</p>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyOrders
