import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate()

    return (
        <div className='relative overflow-hidden rounded-2xl'>
            {/* Animated Gradient Background */}
            <div className='bg-gradient-primary rounded-2xl px-6 md:px-10 lg:px-20 relative overflow-hidden' style={{backgroundSize: '200% 200%', animation: 'gradient-shift 8s ease infinite'}}>

                {/* Floating Orbs */}
                <div className='orb orb-1'></div>
                <div className='orb orb-2'></div>
                <div className='orb orb-3'></div>

                {/* Dot pattern overlay */}
                <div className='absolute inset-0 opacity-10' style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}></div>

                <div className='flex flex-col md:flex-row flex-wrap'>
                    {/* --------- Header Left --------- */}
                    <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px] relative z-10'>
                        <p className='text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight md:leading-tight lg:leading-tight font-inter animate-fade-in-up'>
                            Your Health, <br /> Our <span className='text-indigo-200'>Priority</span>
                        </p>
                        <p className='text-white/70 text-sm md:text-base animate-fade-in-up opacity-0 max-w-md' style={{animationDelay: '150ms', animationFillMode: 'forwards'}}>
                            Book appointments with trusted doctors, order medicines online, and manage your health — all in one place.
                        </p>

                        {/* Stats Row */}
                        <div className='flex items-center gap-6 animate-fade-in-up opacity-0' style={{animationDelay: '250ms', animationFillMode: 'forwards'}}>
                            <div className='text-center'>
                                <p className='text-2xl md:text-3xl font-bold text-white'>100+</p>
                                <p className='text-white/60 text-xs'>Doctors</p>
                            </div>
                            <div className='w-px h-10 bg-white/20'></div>
                            <div className='text-center'>
                                <p className='text-2xl md:text-3xl font-bold text-white'>50K+</p>
                                <p className='text-white/60 text-xs'>Patients</p>
                            </div>
                            <div className='w-px h-10 bg-white/20'></div>
                            <div className='text-center'>
                                <p className='text-2xl md:text-3xl font-bold text-white'>200+</p>
                                <p className='text-white/60 text-xs'>Medicines</p>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className='flex items-center gap-3 animate-fade-in-up opacity-0 m-auto md:m-0' style={{animationDelay: '400ms', animationFillMode: 'forwards'}}>
                            <a href='#speciality' className='flex items-center gap-2 bg-white px-7 py-3 rounded-full text-gray-700 text-sm hover:shadow-glow hover:scale-105 transition-all duration-300 font-semibold'>
                                Book Appointment <img className='w-3' src={assets.arrow_icon} alt="" />
                            </a>
                            <button onClick={() => navigate('/medicines')} className='flex items-center gap-2 bg-white/15 backdrop-blur-sm px-7 py-3 rounded-full text-white text-sm hover:bg-white/25 transition-all duration-300 font-medium border border-white/20'>
                                <i className='fas fa-pills text-xs'></i> Order Medicines
                            </button>
                        </div>

                        {/* Trust Badge */}
                        <div className='flex items-center gap-3 text-white/80 text-xs animate-fade-in-up opacity-0' style={{animationDelay: '550ms', animationFillMode: 'forwards'}}>
                            <img className='w-24' src={assets.group_profiles} alt="" />
                            <p>Trusted by thousands of patients across India</p>
                        </div>
                    </div>

                    {/* --------- Header Right --------- */}
                    <div className='md:w-1/2 relative z-10'>
                        <img className='w-full md:absolute bottom-0 h-auto rounded-lg animate-fade-in-right opacity-0' style={{animationDelay: '300ms', animationFillMode: 'forwards'}} src={assets.header_img} alt="" />
                    </div>
                </div>
            </div>

            {/* Bottom Feature Cards */}
            <div className='grid grid-cols-2 md:grid-cols-4 gap-3 mt-4'>
                {[
                    { icon: '🩺', title: 'Book Doctors', desc: 'Find specialists', color: 'from-blue-500/10 to-indigo-500/10' },
                    { icon: '💊', title: 'Order Medicines', desc: 'Delivered fast', color: 'from-emerald-500/10 to-teal-500/10' },
                    { icon: '📋', title: 'Prescriptions', desc: 'Digital records', color: 'from-purple-500/10 to-violet-500/10' },
                    { icon: '🛡️', title: 'Secure Payments', desc: '100% safe', color: 'from-amber-500/10 to-orange-500/10' },
                ].map((item, i) => (
                    <div key={i} className={`bg-gradient-to-br ${item.color} rounded-xl p-4 flex items-center gap-3 border border-white/50 hover:shadow-card transition-all duration-300 cursor-pointer group`}
                        style={{animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${600 + i * 100}ms`, opacity: 0}}>
                        <span className='text-2xl group-hover:scale-110 transition-transform duration-300'>{item.icon}</span>
                        <div>
                            <p className='font-semibold text-gray-800 text-sm font-inter'>{item.title}</p>
                            <p className='text-xs text-gray-400'>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Header