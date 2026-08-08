import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Cart = () => {
    const { cartItems, updateCartQuantity, removeFromCart, getCartTotal, clearCart, currencySymbol, placeOrder, token } = useContext(AppContext)
    const navigate = useNavigate()
    const [showCheckout, setShowCheckout] = useState(false)
    const [address, setAddress] = useState({ line1: '', line2: '', city: '', pincode: '' })

    const handlePlaceOrder = async () => {
        if (!token) {
            navigate('/login')
            return
        }
        if (!address.line1 || !address.city || !address.pincode) return
        const placed = await placeOrder(address)
        if (placed) {
            setShowCheckout(false)
            navigate('/my-orders')
        }
    }

    if (cartItems.length === 0) {
        return (
            <div className='min-h-[60vh] flex flex-col items-center justify-center animate-fade-in-up'>
                <span className='text-7xl mb-4'>🛒</span>
                <h2 className='text-2xl font-bold font-inter text-gray-800'>Your Cart is Empty</h2>
                <p className='text-gray-400 mt-2'>Add medicines to your cart to see them here</p>
                <button onClick={() => navigate('/medicines')} className='btn-glow px-8 py-3 rounded-xl mt-6 text-sm font-medium'>
                    Browse Medicines
                </button>
            </div>
        )
    }

    return (
        <div className='animate-fade-in-up py-6'>
            <h1 className='text-3xl font-bold font-inter mb-1'>
                Shopping <span className='gradient-text'>Cart</span>
            </h1>
            <p className='text-gray-400 text-sm mb-6'>{cartItems.length} item{cartItems.length > 1 ? 's' : ''} in your cart</p>

            <div className='flex flex-col lg:flex-row gap-8'>
                {/* Cart Items */}
                <div className='flex-1 flex flex-col gap-4'>
                    {cartItems.map((item, index) => (
                        <div key={item._id} className='glass-card rounded-2xl p-5 flex items-center gap-5'
                            style={{ animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 80}ms`, opacity: 0 }}>

                            {/* Medicine Icon */}
                            <div className='w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0'>
                                <span className='text-2xl'>💊</span>
                            </div>

                            {/* Info */}
                            <div className='flex-1 min-w-0'>
                                <h3 className='font-semibold text-gray-800 font-inter truncate'>{item.name}</h3>
                                <p className='text-xs text-gray-400 mt-0.5'>{item.manufacturer}</p>
                                <p className='font-bold gradient-text mt-1'>{currencySymbol}{item.price}</p>
                            </div>

                            {/* Quantity Controls */}
                            <div className='flex items-center gap-2'>
                                <button
                                    onClick={() => updateCartQuantity(item._id, item.quantity - 1)}
                                    className='w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-all'
                                >
                                    <i className='fas fa-minus text-xs'></i>
                                </button>
                                <span className='w-8 text-center font-semibold text-gray-800'>{item.quantity}</span>
                                <button
                                    onClick={() => updateCartQuantity(item._id, item.quantity + 1)}
                                    className='w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-all'
                                >
                                    <i className='fas fa-plus text-xs'></i>
                                </button>
                            </div>

                            {/* Subtotal */}
                            <p className='font-bold text-gray-800 w-20 text-right'>{currencySymbol}{item.price * item.quantity}</p>

                            {/* Remove */}
                            <button
                                onClick={() => removeFromCart(item._id)}
                                className='w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all'
                            >
                                <i className='fas fa-trash-alt text-sm'></i>
                            </button>
                        </div>
                    ))}

                    <button onClick={clearCart} className='self-start text-sm text-gray-400 hover:text-red-500 transition-colors mt-2'>
                        <i className='fas fa-trash mr-1'></i> Clear Cart
                    </button>
                </div>

                {/* Order Summary */}
                <div className='lg:w-80'>
                    <div className='glass-card rounded-2xl p-6 shadow-glass-lg sticky top-24'>
                        <h3 className='font-bold font-inter text-gray-800 text-lg'>Order Summary</h3>
                        <div className='h-px bg-gradient-to-r from-primary/20 to-transparent my-4'></div>

                        <div className='space-y-3'>
                            <div className='flex justify-between text-sm'>
                                <span className='text-gray-500'>Subtotal ({cartItems.length} items)</span>
                                <span className='font-medium text-gray-800'>{currencySymbol}{getCartTotal()}</span>
                            </div>
                            <div className='flex justify-between text-sm'>
                                <span className='text-gray-500'>Delivery</span>
                                <span className='font-medium text-emerald-500'>FREE</span>
                            </div>
                            <div className='flex justify-between text-sm'>
                                <span className='text-gray-500'>Discount</span>
                                <span className='font-medium text-emerald-500'>-{currencySymbol}{Math.floor(getCartTotal() * 0.05)}</span>
                            </div>
                        </div>

                        <div className='h-px bg-gradient-to-r from-primary/20 to-transparent my-4'></div>

                        <div className='flex justify-between items-center'>
                            <span className='font-bold text-gray-800 text-lg'>Total</span>
                            <span className='font-bold gradient-text text-2xl'>{currencySymbol}{getCartTotal() - Math.floor(getCartTotal() * 0.05)}</span>
                        </div>

                        {!showCheckout ? (
                            <button
                                onClick={() => setShowCheckout(true)}
                                className='btn-glow w-full py-3 rounded-xl mt-6 font-medium text-sm'
                            >
                                Proceed to Checkout
                            </button>
                        ) : (
                            <div className='mt-4 animate-fade-in-up'>
                                <p className='font-semibold text-gray-700 text-sm mb-3'>Delivery Address</p>
                                <div className='flex flex-col gap-2'>
                                    <input
                                        type="text" placeholder="Address Line 1" value={address.line1}
                                        onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                                        className='input-glow rounded-lg px-3 py-2 text-sm w-full' required
                                    />
                                    <input
                                        type="text" placeholder="Address Line 2" value={address.line2}
                                        onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                                        className='input-glow rounded-lg px-3 py-2 text-sm w-full'
                                    />
                                    <div className='flex gap-2'>
                                        <input
                                            type="text" placeholder="City" value={address.city}
                                            onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                            className='input-glow rounded-lg px-3 py-2 text-sm flex-1' required
                                        />
                                        <input
                                            type="text" placeholder="Pincode" value={address.pincode}
                                            onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                                            className='input-glow rounded-lg px-3 py-2 text-sm w-28' required
                                        />
                                    </div>
                                </div>
                                <button onClick={handlePlaceOrder} className='btn-glow w-full py-3 rounded-xl mt-4 font-medium text-sm'>
                                    <i className='fas fa-check mr-2'></i> Place Order
                                </button>
                            </div>
                        )}

                        <p className='text-[10px] text-gray-400 text-center mt-3'>
                            <i className='fas fa-shield-alt mr-1'></i> 100% secure payment
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
