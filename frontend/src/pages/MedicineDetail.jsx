import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { medicineCategories } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const MedicineDetail = () => {
    const { medId } = useParams()
    const navigate = useNavigate()
    const { addToCart, currencySymbol, medicines } = useContext(AppContext)

    const medicine = medicines.find(m => m._id === medId)

    if (!medicine) return (
        <div className='min-h-[60vh] flex flex-col items-center justify-center animate-fade-in-up'>
            <span className='text-6xl mb-4'>💊</span>
            <p className='text-gray-500 text-lg'>Medicine not found</p>
            <button onClick={() => navigate('/medicines')} className='btn-glow px-6 py-2 rounded-xl mt-4 text-sm'>Back to Store</button>
        </div>
    )

    const getCategoryColor = (category) => {
        const colors = {
            'Tablets': 'from-blue-500 to-indigo-600',
            'Syrups': 'from-amber-500 to-orange-600',
            'Capsules': 'from-emerald-500 to-teal-600',
            'Ointments': 'from-pink-500 to-rose-600',
            'Drops': 'from-cyan-500 to-blue-600',
            'Vitamins': 'from-green-500 to-emerald-600',
        }
        return colors[category] || 'from-primary to-accent'
    }

    const relatedMedicines = medicines.filter(m => m.category === medicine.category && m._id !== medicine._id).slice(0, 4)

    return (
        <div className='animate-fade-in-up py-6'>
            {/* Breadcrumb */}
            <div className='flex items-center gap-2 text-sm text-gray-500 mb-6'>
                <span onClick={() => navigate('/medicines')} className='hover:text-primary cursor-pointer transition-colors'>Medicine Store</span>
                <i className='fas fa-chevron-right text-xs text-gray-300'></i>
                <span onClick={() => navigate('/medicines')} className='hover:text-primary cursor-pointer transition-colors'>{medicine.category}</span>
                <i className='fas fa-chevron-right text-xs text-gray-300'></i>
                <span className='text-gray-700 font-medium'>{medicine.name}</span>
            </div>

            {/* Main Content */}
            <div className='flex flex-col lg:flex-row gap-8'>
                {/* Left - Medicine Visual */}
                <div className='lg:w-1/3'>
                    <div className={`bg-gradient-to-br ${getCategoryColor(medicine.category)} rounded-2xl p-12 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]`}>
                        <div className='absolute top-6 right-6 w-24 h-24 bg-white/10 rounded-full animate-float'></div>
                        <div className='absolute -bottom-6 -left-6 w-32 h-32 bg-white/5 rounded-full animate-float-slow'></div>
                        <span className='text-8xl relative z-10'>{medicineCategories.find(c => c.name === medicine.category)?.icon || '💊'}</span>
                        <p className='text-white/80 font-medium mt-4 text-lg relative z-10'>{medicine.category}</p>
                        {medicine.requiresPrescription && (
                            <span className='mt-3 bg-white/20 backdrop-blur-sm text-white text-xs px-4 py-1.5 rounded-full font-medium relative z-10'>
                                ℞ Prescription Required
                            </span>
                        )}
                    </div>
                </div>

                {/* Right - Medicine Info */}
                <div className='lg:w-2/3 flex flex-col gap-5'>
                    <div className='glass-card rounded-2xl p-6 shadow-glass'>
                        <div className='flex items-start justify-between'>
                            <div>
                                <h1 className='text-2xl font-bold font-inter text-gray-800'>{medicine.name}</h1>
                                <p className='text-gray-400 text-sm mt-1'>by {medicine.manufacturer}</p>
                            </div>
                            <p className='text-3xl font-bold gradient-text'>{currencySymbol}{medicine.price}</p>
                        </div>

                        {/* Rating */}
                        <div className='flex items-center gap-2 mt-3'>
                            <div className='flex items-center gap-1'>
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={`fas fa-star text-sm ${i < Math.floor(medicine.rating) ? 'text-amber-400' : 'text-gray-200'}`}></i>
                                ))}
                            </div>
                            <span className='text-sm text-gray-500'>{medicine.rating} / 5</span>
                        </div>

                        <p className='text-gray-600 mt-4 leading-relaxed'>{medicine.description}</p>

                        {/* Stock */}
                        <div className='flex items-center gap-3 mt-4'>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${medicine.stock > 100 ? 'bg-emerald-50 text-emerald-600' : medicine.stock > 50 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'}`}>
                                {medicine.stock > 100 ? '✓ In Stock' : medicine.stock > 50 ? '⚠ Limited Stock' : '⚡ Low Stock'}
                            </span>
                            <span className='text-xs text-gray-400'>{medicine.stock} units available</span>
                        </div>

                        {/* Action Buttons */}
                        <div className='flex gap-3 mt-6'>
                            <button
                                onClick={() => addToCart(medicine._id)}
                                className='btn-glow px-8 py-3 rounded-xl font-medium text-sm flex items-center gap-2'
                            >
                                <i className='fas fa-cart-plus'></i> Add to Cart
                            </button>
                            <button
                                onClick={() => { addToCart(medicine._id); navigate('/cart') }}
                                className='btn-outline-glow px-8 py-3 rounded-xl font-medium text-sm'
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>

                    {/* Details Grid */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div className='glass-card rounded-2xl p-5'>
                            <h3 className='font-semibold font-inter text-gray-800 flex items-center gap-2'>
                                <i className='fas fa-pills text-primary text-sm'></i> Dosage
                            </h3>
                            <p className='text-sm text-gray-500 mt-2 leading-relaxed'>{medicine.dosage}</p>
                        </div>
                        <div className='glass-card rounded-2xl p-5'>
                            <h3 className='font-semibold font-inter text-gray-800 flex items-center gap-2'>
                                <i className='fas fa-exclamation-triangle text-amber-500 text-sm'></i> Side Effects
                            </h3>
                            <p className='text-sm text-gray-500 mt-2 leading-relaxed'>{medicine.sideEffects}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Medicines */}
            {relatedMedicines.length > 0 && (
                <div className='mt-16'>
                    <h2 className='text-2xl font-bold font-inter text-center'>
                        Related <span className='gradient-text'>Medicines</span>
                    </h2>
                    <div className='section-divider mt-3 mb-8'></div>
                    <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                        {relatedMedicines.map((med, index) => (
                            <div
                                key={med._id}
                                onClick={() => { navigate(`/medicine/${med._id}`); scrollTo(0, 0) }}
                                className='glass-card rounded-xl p-4 cursor-pointer group'
                                style={{ animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 80}ms`, opacity: 0 }}
                            >
                                <div className={`bg-gradient-to-br ${getCategoryColor(med.category)} rounded-lg p-4 flex items-center justify-center mb-3`}>
                                    <span className='text-3xl'>{medicineCategories.find(c => c.name === med.category)?.icon || '💊'}</span>
                                </div>
                                <h4 className='font-semibold text-sm text-gray-800 group-hover:text-primary transition-colors'>{med.name}</h4>
                                <p className='text-xs text-gray-400 mt-1'>{med.manufacturer}</p>
                                <p className='font-bold gradient-text mt-2'>{currencySymbol}{med.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default MedicineDetail
