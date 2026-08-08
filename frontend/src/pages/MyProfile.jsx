import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyProfile = () => {

    const [isEdit, setIsEdit] = useState(false)

    const [image, setImage] = useState(false)

    const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

    // Function to update user profile data using API
    const updateUserProfileData = async () => {

        try {

            const formData = new FormData();

            formData.append('name', userData.name)
            formData.append('phone', userData.phone)
            formData.append('address', JSON.stringify(userData.address))
            formData.append('gender', userData.gender)
            formData.append('dob', userData.dob)

            image && formData.append('image', image)

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                await loadUserProfileData()
                setIsEdit(false)
                setImage(false)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    return userData ? (
        <div className='max-w-lg flex flex-col gap-2 text-sm pt-5 animate-fade-in-up'>

            {/* Profile Image */}
            <div className='relative inline-block'>
                {isEdit
                    ? <label htmlFor='image' >
                        <div className='inline-block relative cursor-pointer group'>
                            <div className='absolute -inset-1 bg-gradient-primary rounded-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 blur-sm'></div>
                            <img className='w-36 rounded-xl opacity-75 relative' src={image ? URL.createObjectURL(image) : userData.image} alt="" />
                            <img className='w-10 absolute bottom-12 right-12' src={image ? '' : assets.upload_icon} alt="" />
                        </div>
                        <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                    </label>
                    : <div className='relative inline-block'>
                        <div className='absolute -inset-1 bg-gradient-primary rounded-xl opacity-20 blur-sm'></div>
                        <img className='w-36 rounded-xl relative' src={userData.image} alt="" />
                    </div>
                }
            </div>

            {/* Name */}
            {isEdit
                ? <input className='input-glow rounded-xl text-3xl font-bold font-inter max-w-60 p-2 mt-3' type="text" onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))} value={userData.name} />
                : <p className='font-bold text-3xl text-gray-800 mt-4 font-inter'>{userData.name}</p>
            }

            <div className='h-px bg-gradient-to-r from-primary/30 to-transparent my-2'></div>

            {/* Contact Information */}
            <div>
                <p className='text-primary font-semibold mt-3 uppercase tracking-wider text-xs'>Contact Information</p>
                <div className='grid grid-cols-[1fr_3fr] gap-y-3 mt-3 text-gray-600'>
                    <p className='font-semibold text-gray-700'>Email id:</p>
                    <p className='gradient-text font-medium'>{userData.email}</p>
                    <p className='font-semibold text-gray-700'>Phone:</p>

                    {isEdit
                        ? <input className='input-glow rounded-lg max-w-52 px-3 py-1.5' type="text" onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))} value={userData.phone} />
                        : <p className='gradient-text font-medium'>{userData.phone}</p>
                    }

                    <p className='font-semibold text-gray-700'>Address:</p>

                    {isEdit
                        ? <p>
                            <input className='input-glow rounded-lg px-3 py-1.5 w-full' type="text" onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={userData.address.line1} />
                            <br />
                            <input className='input-glow rounded-lg px-3 py-1.5 mt-1 w-full' type="text" onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={userData.address.line2} />
                        </p>
                        : <p className='text-gray-500'>{userData.address.line1} <br /> {userData.address.line2}</p>
                    }

                </div>
            </div>

            {/* Basic Information */}
            <div>
                <p className='text-primary font-semibold mt-4 uppercase tracking-wider text-xs'>Basic Information</p>
                <div className='grid grid-cols-[1fr_3fr] gap-y-3 mt-3 text-gray-600'>
                    <p className='font-semibold text-gray-700'>Gender:</p>

                    {isEdit
                        ? <select className='input-glow rounded-lg max-w-24 px-3 py-1.5' onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender} >
                            <option value="Not Selected">Not Selected</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        : <p className='text-gray-500'>{userData.gender}</p>
                    }

                    <p className='font-semibold text-gray-700'>Birthday:</p>

                    {isEdit
                        ? <input className='input-glow rounded-lg max-w-36 px-3 py-1.5' type='date' onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
                        : <p className='text-gray-500'>{userData.dob}</p>
                    }

                </div>
            </div>

            {/* Action Button */}
            <div className='mt-10'>
                {isEdit
                    ? <button onClick={updateUserProfileData} className='btn-glow px-8 py-2.5 rounded-full font-medium text-sm'>Save information</button>
                    : <button onClick={() => setIsEdit(true)} className='btn-outline-glow px-8 py-2.5 rounded-full font-medium text-sm'>Edit</button>
                }
            </div>
        </div>
    ) : null
}

export default MyProfile