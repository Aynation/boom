import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <footer className="bg-gradient-to-tr from-[#210b2c] to-[#6e2592] text-gray-300 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div>
          <img src={assets.logo} alt="" />
          <p className="text-gray-400 text-sm">
            Fast, reliable, and hassle-free dropshipping for your business.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-purple-400">Home</a></li>
            <li><a href="#" className="hover:text-purple-400">Shop</a></li>
            <li><a href="#" className="hover:text-purple-400">About Us</a></li>
            <li><a href="#" className="hover:text-purple-400">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-purple-400">FAQ</a></li>
            <li><a href="#" className="hover:text-purple-400">Returns</a></li>
            <li><a href="#" className="hover:text-purple-400">Shipping Info</a></li>
            <li><a href="#" className="hover:text-purple-400">Track Order</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-purple-400"><FaFacebook /></a>
            <a href="#" className="hover:text-purple-400"><FaTwitter /></a>
            <a href="#" className="hover:text-purple-400"><FaInstagram /></a>
            <a href="#" className="hover:text-purple-400"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Estate. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer
