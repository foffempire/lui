import React from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import PageTitle from '../components/PageTitle'
import PageLoader from "../components/PageLoader";
import { CgWebsite } from 'react-icons/cg';

const Contact = () => {
  return (
    <>
    <PageTitle label="Get In Touch" />
      <section id="contact" className="py-16 px-4 md:px-18 lg:px-24">
        <div className="container mx-auto px-4">
          
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2 bg-gray-50 py-8 px-4 md:px-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <FiPhone className="text-orange-500 text-xl mt-1 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-800">Phone</h4>
                    <p className="text-gray-600">+234 8030930300</p>
                    <p className="text-gray-600">+234 8056053955</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FiMail className="text-orange-500 text-xl mt-1 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-800">Email</h4>
                    <p className="text-gray-600">info@enixcoultimateventures.com</p>
                    <p className="text-gray-600">contact@enixcoultimateventures.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CgWebsite className="text-orange-500 text-xl mt-1 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-800">Website</h4>
                    <p className="text-gray-600">www.enixcoultimateventures.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-gray-50 py-8 px-4 md:px-8 rounded-lg">
              
              <div className="space-y-6">
                
                <div className="flex items-start">
                  <FiMapPin className="text-orange-500 text-xl mt-1 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-800">Office</h4>
                    <p className="text-gray-600">Enixco Yard by Elf Road End, Ogunu, Warri</p>
                    <p className="text-gray-600">Delta State, Nigeria</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="font-bold text-gray-800 mb-4">Business Hours</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 2:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* <div className="lg:w-1/2">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Your Name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Your Email" />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Phone</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Your Phone Number" />
                </div>
                <div>
                  <label htmlFor="service" className="block text-gray-700 font-medium mb-2">Service Interested In</label>
                  <select id="service" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="">Select a service</option>
                    <option value="residential">Residential Construction</option>
                    <option value="commercial">Commercial Projects</option>
                    <option value="remodeling">Remodeling Services</option>
                    <option value="management">Project Management</option>
                    <option value="consulting">Consulting Services</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea id="message" rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Tell us about your project"></textarea>
                </div>
                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
                  Send Message
                </button>
              </form>
            </div> */}
          </div>
        </div>
      </section>
      <PageLoader />
    </>
  )
}

export default Contact