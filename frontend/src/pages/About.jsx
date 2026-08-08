import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      {/* PAGE HEADING */}
      <div className='text-center text-2xl pt-10 animate-fade-in-up'>
        <p className='font-inter font-bold text-3xl'>ABOUT <span className='gradient-text'>US</span></p>
        <div className='section-divider mt-3'></div>
      </div>

      {/* ABOUT PROJECT */}
      <div className='my-14 flex flex-col md:flex-row gap-14 items-center px-4 md:px-16'>
        <img
          className='w-56 h-56 object-cover rounded-2xl shadow-glass-lg animate-fade-in-left hover:scale-105 transition-transform duration-500'
          src={assets.about_image}
          alt="DoctorCare Project"
        />

        <div className='flex flex-col gap-6 md:w-2/4 text-sm text-gray-600 animate-fade-in-right opacity-0' style={{animationDelay: '200ms', animationFillMode: 'forwards'}}>
          <p>
            <b className='text-gray-800 font-inter'>DoctorCare</b> is a healthcare appointment
            and patient management system developed as a
            <b> Final Year Engineering Project</b> by students of
            <b> Asansol Engineering College</b>.
          </p>

          <p>
            The platform simplifies doctor appointment booking and
            enhances healthcare accessibility through a modern web interface.
          </p>

          <b className='text-gray-800 font-inter text-base'>Our Vision</b>
          <p>
            To bridge the gap between patients and healthcare providers
            using technology-driven solutions.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className='text-xl my-10 text-center animate-fade-in-up'>
        <p className='font-inter font-bold text-2xl'>WHY <span className='gradient-text'>CHOOSE US</span></p>
        <div className='section-divider mt-3'></div>
      </div>

      <div className='flex flex-col md:flex-row gap-6 mb-20 px-4 md:px-16'>
        {[
          {
            title: 'ACADEMIC FOUNDATION',
            desc: 'Built as a structured final year engineering project with industry-standard practices.',
            icon: '🎓',
          },
          {
            title: 'REAL-WORLD PROBLEM',
            desc: 'Solves real healthcare appointment management challenges effectively.',
            icon: '🏥',
          },
          {
            title: 'USER FRIENDLY',
            desc: 'Clean UI with focus on accessibility, usability and modern design.',
            icon: '✨',
          },
        ].map((item, i) => (
          <div
            key={i}
            className='glass-card rounded-2xl px-10 py-10 flex flex-col gap-4 text-[15px] text-gray-600 cursor-pointer group hover:bg-gradient-primary hover:text-white'
            style={{animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: `${i * 150 + 200}ms`, opacity: 0}}
          >
            <span className='text-4xl mb-2 group-hover:scale-110 transition-transform duration-300'>{item.icon}</span>
            <b className='font-inter text-lg'>{item.title}</b>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* TEAM SECTION */}
      <div className='text-xl my-10 text-center animate-fade-in-up'>
        <p className='font-inter font-bold text-2xl'>OUR <span className='gradient-text'>TEAM</span></p>
        <div className='section-divider mt-3'></div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-20 px-4 md:px-20'>
        {[
          { name: 'Sanjay Kumar Mandal', img: '/team/Sanjay.jpg' },
          { name: 'Sankalp Shauray', img: '/team/Sankalp.jpeg' },
          { name: 'Sambhav Deep', img: '/team/Sambhav.jpg' },
          { name: 'Neloofar Yasmeen', img: '/team/Neloofar.jpeg' },
        ].map((member, index) => (
          <div key={index} className='flex flex-col items-center text-center gap-4 group'
            style={{animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: `${index * 100 + 200}ms`, opacity: 0}}>
            <div className='relative'>
              <div className='absolute -inset-1 bg-gradient-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm'></div>
              <img
                src={member.img}
                alt={member.name}
                className='w-28 h-28 object-cover rounded-full shadow-glass relative ring-3 ring-white group-hover:scale-105 transition-transform duration-300'
              />
            </div>
            <h3 className='font-semibold text-gray-800 font-inter'>{member.name}</h3>
            <p className='text-sm text-gray-500'>Final Year Student</p>
          </div>
        ))}
      </div>

      {/* MENTOR SECTION */}
      <div className='text-xl my-10 text-center animate-fade-in-up'>
        <p className='font-inter font-bold text-2xl'>PROJECT <span className='gradient-text'>MENTOR</span></p>
        <div className='section-divider mt-3'></div>
      </div>

      <div className='flex justify-center mb-24 animate-fade-in-up'>
        <div className='flex flex-col items-center text-center gap-4 group'>
          <div className='relative'>
            <div className='absolute -inset-2 bg-gradient-primary rounded-full opacity-30 group-hover:opacity-70 transition-opacity duration-500 blur-md animate-pulse-glow'></div>
            <img
              src="/team/Mentor.jpg"
              alt="Amit Kumar Jha"
              className='w-32 h-32 object-cover rounded-full shadow-elevated relative ring-4 ring-white'
            />
          </div>
          <h3 className='font-bold text-gray-800 text-lg font-inter'>
            Amit Kumar Jha
          </h3>
          <p className='text-sm gradient-text font-semibold'>Project Mentor</p>
          <p className='text-sm text-gray-500'>
            Asansol Engineering College
          </p>
        </div>
      </div>

    </div>
  )
}

export default About
