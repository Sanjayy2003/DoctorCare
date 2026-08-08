import React from 'react';
import { assets } from '../assets/assets';

const Contact = () => {
  return (
    <div className="py-12">
      <div className='text-center animate-fade-in-up'>
        <p className='font-inter font-bold text-3xl'>CONTACT <span className='gradient-text'>US</span></p>
        <div className='section-divider mt-3'></div>
      </div>

      <div className='my-16 flex flex-col justify-center md:flex-row gap-16 md:gap-24 text-sm px-4 md:px-16'>
        {/* Left Section: Image */}
        <div className="flex justify-center md:w-1/2 animate-fade-in-left">
          <img
            className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-2xl shadow-glass-lg hover:scale-105 transition-transform duration-500"
            src={assets.contact_image}
            alt="Contact"
          />
        </div>

        {/* Right Section: Information */}
        <div className="flex flex-col justify-center items-start gap-6 md:w-1/2 animate-fade-in-right opacity-0" style={{animationDelay: '200ms', animationFillMode: 'forwards'}}>
          <p className='font-bold text-xl text-gray-800 font-inter'>OUR OFFICE</p>
          <p className='text-gray-500 text-base leading-relaxed'>
            Asansol Engineering College <br />
            Asansol, West Bengal, India
          </p>
          <p className='text-gray-500 text-base'>
            Tel: <a href="tel:+918250957026" className='gradient-text font-semibold hover:underline'>+91-8250957026</a> <br />
            Email: <a href="mailto:deepsambhav@gmail.com" className='gradient-text font-semibold hover:underline'>deepsambhav@gmail.com</a>
          </p>

          <p className='font-bold text-xl text-gray-800 mt-8 font-inter'>CAREERS AT DOCTORCARE</p>
          <p className='text-gray-500 text-base'>Learn more about our teams and job openings.</p>
          <button className='btn-outline-glow px-8 py-3 text-sm font-semibold rounded-xl'>
            Explore Jobs
          </button>

          {/* Contact Form */}
          <p className='font-bold text-xl text-gray-800 mt-12 font-inter'>SEND US A MESSAGE</p>
          <p className='text-gray-500 text-base'>We would love to hear from you. Drop us a message below.</p>

          <form className='flex flex-col gap-5 mt-4 w-full'>
            <input
              type="text"
              placeholder="Your Name"
              className="input-glow px-4 py-3 rounded-xl w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="input-glow px-4 py-3 rounded-xl w-full"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="input-glow px-4 py-3 rounded-xl w-full resize-none"
            />
            <button type="submit" className='btn-glow px-8 py-3 text-sm font-semibold rounded-xl w-fit'>
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Social Media Links */}
      <div className='my-16 text-center animate-fade-in-up'>
        <p className='font-bold text-xl text-gray-800 font-inter'>FOLLOW <span className='gradient-text'>US</span></p>
        <div className='section-divider mt-3 mb-6'></div>
        <div className='flex justify-center gap-6 mt-6'>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-500 hover:text-primary hover:shadow-glow transition-all duration-300 hover:-translate-y-1'>
            <i className="fab fa-facebook-f text-lg"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-500 hover:text-primary hover:shadow-glow transition-all duration-300 hover:-translate-y-1'>
            <i className="fab fa-twitter text-lg"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-500 hover:text-primary hover:shadow-glow transition-all duration-300 hover:-translate-y-1'>
            <i className="fab fa-linkedin-in text-lg"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-500 hover:text-pink-500 hover:shadow-glow transition-all duration-300 hover:-translate-y-1'>
            <i className="fab fa-instagram text-lg"></i>
          </a>
        </div>
      </div>

      {/* Google Map Section */}
      <div className='my-16 animate-fade-in-up'>
        <p className='text-center text-xl font-bold text-gray-800 mb-2 font-inter'>VISIT US ON THE <span className='gradient-text'>MAP</span></p>
        <div className='section-divider mb-6'></div>
        <div className='flex justify-center'>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.402071291011!2d78.7120302749682!3d21.12037421010397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdad648e8a16d63%3A0x241517e914b90771!2sIndian%20Institute%20of%20Information%20Technology%2C%20Nagpur!5e0!3m2!1sen!2sin!4v1683782659577!5m2!1sen!2sin"
            width="600"
            height="450"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-none rounded-2xl shadow-glass-lg w-full max-w-2xl"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
