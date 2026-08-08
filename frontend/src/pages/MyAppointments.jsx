import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const PrescriptionCard = ({ prescription, doctorName, onClose }) => {
    if (!prescription) return null

    return (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-up' onClick={onClose}>
            <div className='glass-card rounded-2xl p-6 max-w-lg w-full shadow-elevated max-h-[80vh] overflow-y-auto' onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className='flex items-center justify-between mb-4'>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center'>
                            <i className='fas fa-file-prescription text-white'></i>
                        </div>
                        <div>
                            <h3 className='font-bold font-inter text-gray-800'>Prescription</h3>
                            <p className='text-xs text-gray-400'>by {doctorName || 'Doctor'}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className='w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all'>
                        <i className='fas fa-times'></i>
                    </button>
                </div>

                <div className='h-px bg-gradient-to-r from-primary/20 to-transparent mb-4'></div>

                {/* Diagnosis */}
                <div className='bg-primary/5 rounded-xl p-4 mb-4'>
                    <p className='text-xs text-primary font-semibold uppercase tracking-wider'>Diagnosis</p>
                    <p className='font-semibold text-gray-800 mt-1 font-inter'>{prescription.diagnosis}</p>
                </div>

                {/* Date */}
                {prescription.date && (
                    <p className='text-xs text-gray-400 mb-3'>
                        <i className='fas fa-calendar-alt mr-1'></i> Prescribed on: {prescription.date}
                    </p>
                )}

                {/* Medicines */}
                <p className='text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3'>Prescribed Medicines</p>
                <div className='space-y-2 mb-4'>
                    {prescription.medicines && prescription.medicines.map((med, i) => (
                        <div key={i} className='flex items-center gap-3 p-3 rounded-xl bg-white/50 border border-indigo-50'>
                            <div className='w-8 h-8 rounded-lg bg-gradient-primary/10 flex items-center justify-center flex-shrink-0'>
                                <span className='text-sm'>💊</span>
                            </div>
                            <div className='flex-1'>
                                <p className='font-semibold text-sm text-gray-800'>{med.name}</p>
                                <p className='text-xs text-gray-400'>
                                    {med.dosage && <span>{med.dosage}</span>}
                                    {med.dosage && med.duration && <span> • </span>}
                                    {med.duration && <span>{med.duration}</span>}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Notes */}
                {prescription.notes && (
                    <div className='bg-amber-50 rounded-xl p-4 border border-amber-100'>
                        <p className='text-xs text-amber-600 font-semibold flex items-center gap-1'>
                            <i className='fas fa-sticky-note'></i> Doctor's Notes
                        </p>
                        <p className='text-sm text-gray-600 mt-1 leading-relaxed'>{prescription.notes}</p>
                    </div>
                )}

                {/* Print Button */}
                <button onClick={() => window.print()} className='btn-glow w-full py-3 rounded-xl mt-5 text-sm font-medium'>
                    <i className='fas fa-print mr-2'></i> Print Prescription
                </button>
            </div>
        </div>
    )
}

const MyAppointments = () => {

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [payment, setPayment] = useState('')
    const [activePrescription, setActivePrescription] = useState(null)
    const [activeDoctorName, setActiveDoctorName] = useState('')

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    // Getting User Appointments Data Using API
    const getUserAppointments = async () => {
        try {

            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            setAppointments(data.appointments.reverse())

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Function to cancel appointment Using API
    const cancelAppointment = async (appointmentId) => {

        try {

            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                getUserAppointments()
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    const initPay = (order) => {
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: 'Appointment Payment',
            description: "Appointment Payment",
            order_id: order.id,
            receipt: order.receipt,
            handler: async (response) => {

                console.log(response)

                try {
                    const { data } = await axios.post(backendUrl + "/api/user/verifyRazorpay", response, { headers: { token } });
                    if (data.success) {
                        navigate('/my-appointments')
                        getUserAppointments()
                    }
                } catch (error) {
                    console.log(error)
                    toast.error(error.message)
                }
            }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    // Function to make payment using razorpay
    const appointmentRazorpay = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
            if (data.success) {
                initPay(data.order)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Function to make payment using stripe
    const appointmentStripe = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-stripe', { appointmentId }, { headers: { token } })
            if (data.success) {
                const { session_url } = data
                window.location.replace(session_url)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }



    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    const openPrescription = (item) => {
        if (item.prescription) {
            setActivePrescription(item.prescription)
            setActiveDoctorName(item.docData.name)
        } else {
            toast.info('Prescription not yet added by the doctor')
        }
    }

    return (
        <div className='animate-fade-in-up'>
            <p className='pb-3 mt-12 text-xl font-bold text-gray-800 border-b border-indigo-100 font-inter'>
                My <span className='gradient-text'>Appointments</span>
            </p>
            <div>
                {appointments.map((item, index) => (
                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-5 border-b border-indigo-50 hover:bg-white/50 rounded-xl px-2 transition-all duration-300'
                        style={{animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 80}ms`, opacity: 0}}>
                        <div>
                            <img className='w-36 bg-indigo-50/80 rounded-xl' src={item.docData.image} alt="" />
                        </div>
                        <div className='flex-1 text-sm text-gray-500'>
                            <p className='text-gray-800 text-base font-bold font-inter'>{item.docData.name}</p>
                            <p className='text-primary font-medium'>{item.docData.speciality}</p>
                            <p className='text-gray-600 font-semibold mt-2'>Address:</p>
                            <p>{item.docData.address.line1}</p>
                            <p>{item.docData.address.line2}</p>
                            <p className='mt-2'><span className='text-sm text-gray-700 font-semibold'>Date & Time:</span> {slotDateFormat(item.slotDate)} |  {item.slotTime}</p>
                        </div>
                        <div></div>
                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>
                            {!item.cancelled && !item.payment && !item.isCompleted && payment !== item._id && <button onClick={() => setPayment(item._id)} className='btn-outline-glow sm:min-w-48 py-2 rounded-xl text-sm font-medium'>Pay Online</button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentStripe(item._id)} className='sm:min-w-48 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.stripe_logo} alt="" /></button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentRazorpay(item._id)} className='sm:min-w-48 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.razorpay_logo} alt="" /></button>}
                            {!item.cancelled && item.payment && !item.isCompleted && <button className='sm:min-w-48 py-2 rounded-xl text-primary bg-primary/10 font-semibold border border-primary/20'>Paid</button>}

                            {item.isCompleted && <button className='sm:min-w-48 py-2 border border-emerald-200 rounded-xl text-emerald-500 bg-emerald-50 font-semibold'>Completed</button>}

                            {/* Prescription button for completed appointments */}
                            {item.isCompleted && (
                                <button
                                    onClick={() => openPrescription(item)}
                                    className={`sm:min-w-48 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                                        item.prescription
                                            ? 'text-purple-600 bg-purple-50 border border-purple-200 hover:bg-purple-100'
                                            : 'text-gray-400 bg-gray-50 border border-gray-200 cursor-default'
                                    }`}
                                >
                                    <i className='fas fa-file-prescription text-xs'></i>
                                    {item.prescription ? 'View Prescription' : 'Prescription Pending'}
                                </button>
                            )}

                            {!item.cancelled && <button onClick={() => navigate(`/consultation/${item._id}`)} className='sm:min-w-48 py-2 rounded-xl text-primary bg-primary/10 font-semibold border border-primary/20 hover:bg-primary hover:text-white transition-all duration-300'><i className='fas fa-comments mr-2'></i>Consult online</button>}

                            {!item.cancelled && !item.isCompleted && <button onClick={() => cancelAppointment(item._id)} className='sm:min-w-48 py-2 border border-gray-200 rounded-xl text-gray-500 hover:bg-red-500 hover:text-white hover:border-transparent transition-all duration-300 font-medium'>Cancel appointment</button>}
                            {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-200 rounded-xl text-red-400 bg-red-50 font-semibold'>Appointment cancelled</button>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Prescription Modal */}
            {activePrescription && (
                <PrescriptionCard
                    prescription={activePrescription}
                    doctorName={activeDoctorName}
                    onClose={() => { setActivePrescription(null); setActiveDoctorName('') }}
                />
            )}
        </div>
    )
}

export default MyAppointments
