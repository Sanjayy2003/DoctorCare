import axios from 'axios'
import React, { useContext, useState } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

const Login = () => {

  const [state, setState] = useState('Admin')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const { setDToken } = useContext(DoctorContext)
  const { setAToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Admin') {

      const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
      if (data.success) {
        setAToken(data.token)
        localStorage.setItem('aToken', data.token)
      } else {
        toast.error(data.message)
      }

    } else {

      const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
      if (data.success) {
        setDToken(data.token)
        localStorage.setItem('dToken', data.token)
      } else {
        toast.error(data.message)
      }

    }

  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-50 relative overflow-hidden'>
      {/* Background Decorations */}
      <div className='absolute -top-40 -left-40 w-96 h-96 bg-indigo-100 rounded-full filter blur-3xl opacity-60'></div>
      <div className='absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-100 rounded-full filter blur-3xl opacity-60'></div>
      <div className='absolute top-1/3 right-1/4 w-32 h-32 bg-primary/5 rounded-full filter blur-2xl'></div>

      <form onSubmit={onSubmitHandler} className='relative z-10 w-full max-w-md mx-4'>
        <div className='bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden'>

          {/* Top Header */}
          <div className='bg-gradient-to-r from-primary to-indigo-600 px-8 py-7 text-center relative overflow-hidden'>
            <div className='absolute top-0 right-0 w-28 h-28 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2'></div>
            <div className='absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2'></div>

            {/* Role Toggle Tabs */}
            <div className='inline-flex bg-white/15 backdrop-blur-sm rounded-xl p-1 mb-4'>
              <button
                type='button'
                onClick={() => setState('Admin')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  state === 'Admin'
                    ? 'bg-white text-primary shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                🛡️ Admin
              </button>
              <button
                type='button'
                onClick={() => setState('Doctor')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  state === 'Doctor'
                    ? 'bg-white text-primary shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                🩺 Doctor
              </button>
            </div>

            <h2 className='text-xl font-bold text-white'>
              {state} Portal
            </h2>
            <p className='text-white/50 text-xs mt-1'>
              {state === 'Admin' ? 'Manage doctors, appointments & platform' : 'View appointments & manage patients'}
            </p>
          </div>

          {/* Form Fields */}
          <div className='px-8 py-6 flex flex-col gap-4'>
            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block'>Email Address</label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm'>📧</span>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  className='w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-gray-800 placeholder:text-gray-300 text-sm'
                  type="email"
                  placeholder='admin@example.com'
                  required
                />
              </div>
            </div>

            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block'>Password</label>
              <div className='relative'>
                <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm'>🔒</span>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className='w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-gray-800 placeholder:text-gray-300 text-sm'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors text-sm'
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button className='w-full py-3 rounded-xl bg-gradient-to-r from-primary to-indigo-600 text-white font-semibold text-sm mt-2 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group'>
              <span className='relative z-10'>Sign In as {state}</span>
              <div className='absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12'></div>
            </button>

            <p className='text-center text-sm text-gray-500 mt-1'>
              {state === 'Admin'
                ? <>Doctor Login? <span onClick={() => setState('Doctor')} className='text-primary font-semibold cursor-pointer hover:underline'>Click here</span></>
                : <>Admin Login? <span onClick={() => setState('Admin')} className='text-primary font-semibold cursor-pointer hover:underline'>Click here</span></>
              }
            </p>
          </div>

          {/* Bottom */}
          <div className='px-8 py-3 bg-gray-50/60 border-t border-gray-100 text-center'>
            <p className='text-[10px] text-gray-400'>🔒 Secure portal • All data encrypted</p>
          </div>

        </div>
      </form>
    </div>
  )
}

export default Login