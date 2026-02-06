import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';
import logo from '../assets/vamika-logo.png';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Column 1: Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <img src={logo} alt="Vamika Logo" className="h-10 w-auto brightness-200" />
                            <span className="text-2xl font-bold" style={{ fontFamily: '"Dancing Script", cursive' }}>
                                Vamika
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering communities with real-time disaster alerts, shelter information, and support systems.
                            Together, we build a safer tomorrow.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 border-b-2 border-red-600 inline-block pb-1">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Home</Link>
                            </li>
                            <li>
                                <Link to="/weather" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Weather Alerts</Link>
                            </li>
                            <li>
                                <Link to="/history" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Disaster History</Link>
                            </li>
                            <li>
                                <Link to="/shelters" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Find Shelter</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-red-400 transition-colors text-sm">About Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Support */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 border-b-2 border-red-600 inline-block pb-1">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/support" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Help Center</Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Safety Guidelines</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Emergency Contacts</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Donate</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors text-sm">Volunteer</a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 border-b-2 border-red-600 inline-block pb-1">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3 text-gray-400 text-sm">
                                <MapPin size={18} className="mt-1 text-red-500 shrink-0" />
                                <span>123 Safe Haven Road, New Delhi, India 110001</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Phone size={18} className="text-red-500 shrink-0" />
                                <span>+91 1800-123-4567 (Emergency)</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Mail size={18} className="text-red-500 shrink-0" />
                                <span>support@vamika.org</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Vamika. All rights reserved.</p>
                    <div className="flex items-center space-x-1 mt-2 md:mt-0">
                        <span>Made with</span>
                        <Heart size={14} className="text-red-500 fill-current" />
                        <span>for a safer world.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
