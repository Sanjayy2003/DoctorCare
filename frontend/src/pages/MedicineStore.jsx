import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { medicineCategories } from '../assets/assets'

const MedicineStore = () => {
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')
    const [sortBy, setSortBy] = useState('default')
    const navigate = useNavigate()
    const { addToCart, currencySymbol, medicines, medicineLoading } = useContext(AppContext)

    let filteredMedicines = medicines.filter(med => {
        const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory
        const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            med.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            med.category.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    if (sortBy === 'price-low') filteredMedicines.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-high') filteredMedicines.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') filteredMedicines.sort((a, b) => b.rating - a.rating)
    if (sortBy === 'name') filteredMedicines.sort((a, b) => a.name.localeCompare(b.name))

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

    if (medicineLoading) {
        return (
            <div className='min-h-[60vh] flex flex-col items-center justify-center animate-fade-in-up'>
                <div className='w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin'></div>
                <p className='text-gray-400 mt-4'>Loading medicines...</p>
            </div>
        )
    }

    return (
        <div className='animate-fade-in-up'>
            {/* Page Header */}
            <div className='text-center pt-8 pb-6'>
                <h1 className='text-3xl font-bold font-inter'>
                    Medicine <span className='gradient-text'>Store</span>
                </h1>
                <p className='text-gray-500 mt-2 text-sm'>Order medicines online with fast delivery at your doorstep</p>
                <div className='section-divider mt-3'></div>
            </div>

            {/* Search & Sort Bar */}
            <div className='flex flex-col sm:flex-row gap-3 mb-6'>
                <div className='flex-1 relative'>
                    <i className='fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'></i>
                    <input
                        type="text"
                        placeholder="Search medicines, brands..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className='input-glow w-full pl-11 pr-4 py-3 rounded-xl'
                    />
                </div>
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className='input-glow px-4 py-3 rounded-xl text-sm text-gray-600 min-w-[160px]'
                >
                    <option value="default">Sort By</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">Name A-Z</option>
                </select>
            </div>

            {/* Category Filters */}
            <div className='flex gap-3 overflow-x-auto pb-4 mb-6'>
                {medicineCategories.map((cat, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                            selectedCategory === cat.name
                                ? 'bg-gradient-primary text-white shadow-glow'
                                : 'glass-card hover:border-primary/30'
                        }`}
                    >
                        <span className='text-lg'>{cat.icon}</span>
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Results Count */}
            <p className='text-sm text-gray-500 mb-4'>
                Showing <span className='font-semibold text-gray-700'>{filteredMedicines.length}</span> medicines
                {selectedCategory !== 'All' && <span> in <span className='text-primary font-medium'>{selectedCategory}</span></span>}
            </p>

            {/* Medicine Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16'>
                {filteredMedicines.map((med, index) => (
                    <div
                        key={med._id}
                        className='glass-card rounded-2xl overflow-hidden group'
                        style={{ animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 60}ms`, opacity: 0 }}
                    >
                        {/* Medicine Color Header */}
                        <div className={`bg-gradient-to-br ${getCategoryColor(med.category)} p-6 relative overflow-hidden`}>
                            <div className='absolute top-3 right-3 w-16 h-16 bg-white/10 rounded-full'></div>
                            <div className='absolute -bottom-3 -left-3 w-20 h-20 bg-white/5 rounded-full'></div>
                            <span className='text-4xl'>{medicineCategories.find(c => c.name === med.category)?.icon || '💊'}</span>
                            <p className='text-white/80 text-xs font-medium mt-2'>{med.category}</p>
                            {med.requiresPrescription && (
                                <span className='absolute top-3 left-3 bg-white/20 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full font-medium'>
                                    ℞ Prescription
                                </span>
                            )}
                        </div>

                        {/* Medicine Info */}
                        <div className='p-4'>
                            <h3 className='font-semibold text-gray-800 font-inter text-base leading-tight'>{med.name}</h3>
                            <p className='text-gray-400 text-xs mt-1'>{med.manufacturer}</p>

                            {/* Rating */}
                            <div className='flex items-center gap-1 mt-2'>
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={`fas fa-star text-xs ${i < Math.floor(med.rating) ? 'text-amber-400' : 'text-gray-200'}`}></i>
                                ))}
                                <span className='text-xs text-gray-500 ml-1'>{med.rating}</span>
                            </div>

                            {/* Price & Actions */}
                            <div className='flex items-center justify-between mt-3'>
                                <p className='text-xl font-bold gradient-text'>{currencySymbol}{med.price}</p>
                                <div className='flex gap-2'>
                                    <button
                                        onClick={() => navigate(`/medicine/${med._id}`)}
                                        className='px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 text-xs font-medium hover:border-primary/30 hover:text-primary transition-all duration-300'
                                    >
                                        Details
                                    </button>
                                    <button
                                        onClick={() => addToCart(med._id)}
                                        className='px-3 py-1.5 rounded-lg bg-gradient-primary text-white text-xs font-medium hover:shadow-glow transition-all duration-300'
                                    >
                                        <i className='fas fa-cart-plus mr-1'></i> Add
                                    </button>
                                </div>
                            </div>

                            {/* Stock indicator */}
                            <div className='mt-3 flex items-center gap-2'>
                                <div className='flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden'>
                                    <div
                                        className={`h-full rounded-full ${med.stock > 100 ? 'bg-emerald-500' : med.stock > 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                                        style={{ width: `${Math.min(med.stock / 3, 100)}%` }}
                                    ></div>
                                </div>
                                <span className='text-[10px] text-gray-400'>{med.stock > 100 ? 'In Stock' : med.stock > 50 ? 'Limited' : 'Low Stock'}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredMedicines.length === 0 && (
                <div className='text-center py-20 animate-fade-in-up'>
                    <span className='text-6xl'>🔍</span>
                    <p className='text-gray-500 mt-4 text-lg'>No medicines found</p>
                    <p className='text-gray-400 text-sm'>Try adjusting your search or category filter</p>
                </div>
            )}
        </div>
    )
}

export default MedicineStore
