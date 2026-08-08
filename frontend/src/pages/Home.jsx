import React, { useContext } from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'
import { useNavigate } from 'react-router-dom'
import { medicineCategories } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const MedicineShowcase = () => {
    const navigate = useNavigate()
    const { medicines, currencySymbol } = useContext(AppContext)
    const featuredMedicines = medicines.slice(0, 6)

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

    if (featuredMedicines.length === 0) return null

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-[#262626] md:mx-10'>
            <h1 className='text-3xl font-semibold font-inter animate-fade-in-up'>
                Order <span className='gradient-text'>Medicines</span> Online
            </h1>
            <p className='sm:w-1/3 text-center text-sm text-gray-500 animate-fade-in-up opacity-0' style={{animationDelay: '100ms', animationFillMode: 'forwards'}}>
                Get quality medicines delivered at your doorstep with great discounts.
            </p>
            <div className='section-divider mt-2'></div>

            <div className='w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-5'>
                {featuredMedicines.map((med, index) => (
                    <div key={med._id}
                        onClick={() => { navigate(`/medicine/${med._id}`); scrollTo(0, 0) }}
                        className='glass-card rounded-xl overflow-hidden cursor-pointer group'
                        style={{animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 80 + 200}ms`, opacity: 0}}>
                        <div className={`bg-gradient-to-br ${getCategoryColor(med.category)} p-4 flex items-center justify-center`}>
                            <span className='text-3xl group-hover:scale-110 transition-transform duration-300'>
                                {medicineCategories.find(c => c.name === med.category)?.icon || '💊'}
                            </span>
                        </div>
                        <div className='p-3'>
                            <h4 className='font-semibold text-xs text-gray-800 truncate group-hover:text-primary transition-colors'>{med.name}</h4>
                            <p className='text-[10px] text-gray-400 mt-0.5'>{med.manufacturer}</p>
                            <p className='font-bold gradient-text text-sm mt-1'>{currencySymbol}{med.price}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={() => { navigate('/medicines'); scrollTo(0, 0) }} className='btn-glow px-12 py-3 rounded-full mt-6 text-sm font-medium'>
                <i className='fas fa-pills mr-2'></i> View All Medicines
            </button>
        </div>
    )
}

const Home = () => {
  return (
    <div>
      <Header />
      <SpecialityMenu />
      <TopDoctors />
      <MedicineShowcase />
      <Banner />
    </div>
  )
}

export default Home
