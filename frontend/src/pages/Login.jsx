import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Login = () => {

  const [state, setState] = useState('Login')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const navigate = useNavigate()
  const { backendUrl, setToken } = useContext(AppContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const endpoint = state === 'Sign Up' ? '/api/user/register' : '/api/user/login'
      const payload = state === 'Sign Up' ? { name, email, password } : { email, password }
      const { data } = await axios.post(backendUrl + endpoint, payload)
      if (!data.success) return toast.error(data.message)

      localStorage.setItem('token', data.token)
      setToken(data.token)
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='min-h-[85vh] flex items-center justify-center relative overflow-hidden py-10'>

      {/* Background Decorations */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {/* Large gradient orbs */}
        <div className='absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/15 to-accent/10 rounded-full filter blur-3xl animate-float'></div>
        <div className='absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-accent/15 to-primary/10 rounded-full filter blur-3xl animate-float-slow'></div>
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-br from-indigo-300/10 to-violet-300/10 rounded-full filter blur-2xl'></div>

        {/* Floating medical icons */}
        <div className='absolute top-20 left-[15%] text-4xl opacity-10 animate-float' style={{animationDelay: '0.5s'}}>🩺</div>
        <div className='absolute top-40 right-[20%] text-3xl opacity-10 animate-float-slow' style={{animationDelay: '1s'}}>💊</div>
        <div className='absolute bottom-32 left-[25%] text-3xl opacity-10 animate-float' style={{animationDelay: '1.5s'}}>❤️</div>
        <div className='absolute bottom-20 right-[15%] text-4xl opacity-10 animate-float-slow' style={{animationDelay: '2s'}}>🏥</div>

        {/* Dot pattern */}
        <div className='absolute inset-0 opacity-[0.03]' style={{
          backgroundImage: 'radial-gradient(circle, #4F46E5 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Main Card */}
      <div className='relative z-10 w-full max-w-md mx-4 animate-scale-in'>
        <form onSubmit={onSubmitHandler}>
          <div className='glass-card rounded-3xl shadow-elevated overflow-hidden'>

            {/* Top Gradient Banner */}
            <div className='bg-gradient-primary px-8 py-8 text-center relative overflow-hidden'>
              <div className='absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2'></div>
              <div className='absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2'></div>

              <img src={assets.logo} alt="DoctorCare" className='w-32 mx-auto mb-4 brightness-0 invert rounded-lg' />

              <h2 className='text-2xl font-bold text-white font-inter'>
                {state === 'Sign Up' ? 'Create Your Account' : 'Welcome Back'}
              </h2>
              <p className='text-white/60 text-sm mt-1'>
                {state === 'Sign Up'
                  ? 'Join thousands of patients on DoctorCare'
                  : 'Log in to manage your appointments'}
              </p>
            </div>

            {/* Form Fields */}
            <div className='px-8 py-6 flex flex-col gap-4'>

              {/* Name Field (Sign Up only) */}
              {state === 'Sign Up' && (
                <div className='animate-fade-in-up'>
                  <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block'>Full Name</label>
                  <div className='relative'>
                    <i className='fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm'></i>
                    <input
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                      className='w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white/80 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-gray-800 placeholder:text-gray-300'
                      type="text"
                      placeholder='Enter your full name'
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block'>Email Address</label>
                <div className='relative'>
                  <i className='fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm'></i>
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className='w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white/80 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-gray-800 placeholder:text-gray-300'
                    type="email"
                    placeholder='name@example.com'
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block'>Password</label>
                <div className='relative'>
                  <i className='fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm'></i>
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    className='w-full pl-11 pr-12 py-3.5 rounded-xl border border-gray-200 bg-white/80 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-gray-800 placeholder:text-gray-300'
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    required
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                  </button>
                </div>
              </div>

              {/* Forgot Password (Login only) */}
              {state === 'Login' && (
                <div className='text-right -mt-1'>
                  <span className='text-xs text-primary hover:underline cursor-pointer font-medium'>Forgot password?</span>
                </div>
              )}

              {/* Submit Button */}
              <button disabled={submitting} className='w-full py-3.5 rounded-xl bg-gradient-primary text-white font-semibold text-sm mt-2 hover:shadow-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group disabled:opacity-60'>
                <span className='relative z-10'>{submitting ? 'Please wait...' : state === 'Sign Up' ? 'Create Account' : 'Sign In'}</span>
                <div className='absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12'></div>
              </button>

              {/* Divider */}
              <div className='flex items-center gap-3 my-1'>
                <div className='flex-1 h-px bg-gray-200'></div>
                <span className='text-xs text-gray-400 font-medium'>or</span>
                <div className='flex-1 h-px bg-gray-200'></div>
              </div>

              {/* Social Login Buttons */}
              <div className='flex gap-3'>
                <button type='button' className='flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:border-gray-300'>
                  <svg className='w-4 h-4' viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  <span className='text-sm text-gray-600 font-medium'>Google</span>
                </button>
                <button type='button' className='flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all duration-300 hover:border-gray-300'>
                  <i className='fab fa-github text-gray-800'></i>
                  <span className='text-sm text-gray-600 font-medium'>GitHub</span>
                </button>
              </div>

              {/* Toggle State */}
              <p className='text-center text-sm text-gray-500 mt-2'>
                {state === 'Sign Up'
                  ? <>Already have an account? <span onClick={() => setState('Login')} className='gradient-text font-semibold cursor-pointer hover:underline'>Sign In</span></>
                  : <>Don't have an account? <span onClick={() => setState('Sign Up')} className='gradient-text font-semibold cursor-pointer hover:underline'>Create one</span></>
                }
              </p>

            </div>

            {/* Bottom Trust Bar */}
            <div className='px-8 py-4 bg-gray-50/80 border-t border-gray-100'>
              <div className='flex items-center justify-center gap-4 text-[10px] text-gray-400'>
                <span className='flex items-center gap-1'><i className='fas fa-shield-alt text-primary/60'></i> SSL Secured</span>
                <span className='flex items-center gap-1'><i className='fas fa-lock text-primary/60'></i> Encrypted</span>
                <span className='flex items-center gap-1'><i className='fas fa-user-shield text-primary/60'></i> HIPAA Compliant</span>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
