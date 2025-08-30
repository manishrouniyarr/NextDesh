import { Instagram, Linkedin, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-brand-blue text-white font-bold text-lg w-10 h-10 rounded-lg flex items-center justify-center mr-2">N</div>
              <h3 className="font-bold text-xl">NextDesh</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Making study abroad simple for Nepali students
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-brand-blue transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-brand-blue transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-gray-900">Quick Links</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#features" className="hover:text-brand-blue transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-blue transition-colors">How It Works</a></li>
              <li><a href="#testimonials" className="hover:text-brand-blue transition-colors">Testimonials</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-gray-900">Services</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Consultancies</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Application Tracking</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Travel Support</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">AI Mentor</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-gray-900">Contact</h4>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-brand-blue" />
                <span>hello@nextdesh.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-brand-blue" />
                <span>+977 01-123456</span>
              </li>
              <li>
                <address className="not-italic">
                  Biratnagar, Morang<br />
                  Nepal
                </address>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 mb-4 md:mb-0">&copy; {new Date().getFullYear()} NextDesh. All rights reserved.</p>
          <div className="flex space-x-6 text-sm text-gray-600">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
