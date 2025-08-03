import { Phone, Mail, MapPin, Clock, TrendingUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-gold to-gold-dark rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-navy" />
              </div>
              <span className="text-xl font-bold">Zuna Consultancy</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Your trusted partner for fast and reliable business setup services in Dubai. 
              We help entrepreneurs establish their presence in the UAE market.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-gold rounded-full"></div>
              <span>Licensed & DED Approved</span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <div className="space-y-3">
              <a href="#about" className="block text-gray-300 hover:text-gold transition-colors">About Us</a>
              <a href="#services" className="block text-gray-300 hover:text-gold transition-colors">Our Services</a>
              <a href="#contact" className="block text-gray-300 hover:text-gold transition-colors">Contact</a>
              <a href="#" className="block text-gray-300 hover:text-gold transition-colors">Free Consultation</a>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <div className="space-y-3">
              <p className="text-gray-300">Business Setup</p>
              <p className="text-gray-300">Trade License Registration</p>
              <p className="text-gray-300">DED Company Formation</p>
              <p className="text-gray-300">Document Services</p>
              <p className="text-gray-300">License Renewal</p>
            </div>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>+971 56 210 2211</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>zunaconsultancy@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Business Bay, Dubai</p>
                  <p>United Arab Emirates</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Sun-Thu: 9AM-6PM</p>
                  <p>Sat: 9AM-1PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Zuna Consultancy. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;