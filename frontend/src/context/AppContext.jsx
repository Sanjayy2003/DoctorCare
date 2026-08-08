import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'
import { medicines as staticMedicines } from '../assets/assets'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

    const [doctors, setDoctors] = useState([])
    const [medicines, setMedicines] = useState([])
    const [medicineLoading, setMedicineLoading] = useState(true)
    const [medicineError, setMedicineError] = useState('')
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(false)

    // Cart state
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('doctorcare_cart')
        return saved ? JSON.parse(saved) : []
    })

    // Orders state
    const [orders, setOrders] = useState([])

    // Persist cart to localStorage
    useEffect(() => {
        localStorage.setItem('doctorcare_cart', JSON.stringify(cartItems))
    }, [cartItems])

    // Cart functions
    const addToCart = (medicineId) => {
        setCartItems(prev => {
            const existing = prev.find(item => item._id === medicineId)
            if (existing) {
                toast.success(`Quantity updated`)
                return prev.map(item =>
                    item._id === medicineId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            const medicine = medicines.find(m => m._id === medicineId)
            if (medicine) {
                toast.success(`${medicine.name} added to cart`)
                return [...prev, { ...medicine, quantity: 1 }]
            }
            return prev
        })
    }

    const removeFromCart = (medicineId) => {
        setCartItems(prev => prev.filter(item => item._id !== medicineId))
    }

    const updateCartQuantity = (medicineId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(medicineId)
            return
        }
        setCartItems(prev =>
            prev.map(item =>
                item._id === medicineId ? { ...item, quantity } : item
            )
        )
    }

    const clearCart = () => {
        setCartItems([])
    }

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    }

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0)
    }

    // Get user orders from backend
    const getUserOrders = async () => {
        if (!token) return
        try {
            const { data } = await axios.post(backendUrl + '/api/order/user-orders', {}, { headers: { token } })
            if (data.success) {
                setOrders(data.orders)
            }
        } catch (error) {
            console.log(error)
        }
    }

    // Place order
    const placeOrder = async (address) => {
        if (!token) {
            toast.error('Please login to place order')
            return false
        }
        try {
            const items = cartItems.map(({ _id, name, quantity, price }) => ({ medicineId: _id, name, quantity, price }))
            const totalAmount = getCartTotal() - Math.floor(getCartTotal() * 0.05) // Apply 5% discount
            const { data } = await axios.post(backendUrl + '/api/order/place', { items, totalAmount, address }, { headers: { token } })
            if (!data.success) {
                toast.error(data.message)
                return false
            }
            clearCart()
            toast.success(data.message)
            await getUserOrders()
            return true
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || 'Unable to place order')
            return false
        }
    }

    // Getting Doctors using API
    const getDoctosData = async () => {

        try {

            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    // Getting Medicines using API with static fallback
    const getMedicinesData = async () => {
        setMedicineLoading(true)
        setMedicineError('')
        try {
            const { data } = await axios.get(backendUrl + '/api/medicine/list')
            if (data.success && data.medicines.length > 0) {
                setMedicines(data.medicines)
            } else {
                // Fallback to static data if DB is empty
                console.log('Using static medicine data (DB empty or unreachable)')
                setMedicines(staticMedicines)
            }
        } catch (error) {
            console.log('Backend unreachable, using static medicine data')
            setMedicines(staticMedicines)
        } finally {
            setMedicineLoading(false)
        }
    }

    // Getting User Profile using API
    const loadUserProfileData = async () => {

        try {

            const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })

            if (data.success) {
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    useEffect(() => {
        getDoctosData()
        getMedicinesData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
            getUserOrders()
        } else {
            setOrders([])
        }
    }, [token])

    const value = {
        doctors, getDoctosData,
        medicines, medicineLoading, medicineError, getMedicinesData,
        currencySymbol,
        backendUrl,
        token, setToken,
        userData, setUserData, loadUserProfileData,
        cartItems, addToCart, removeFromCart, updateCartQuantity, clearCart, getCartTotal, getCartCount,
        orders, getUserOrders, placeOrder,
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider
