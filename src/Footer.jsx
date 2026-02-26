import React from 'react';
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube,
  ArrowRight,
  Clock,
  MessageCircle
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  /* ✅ Links */
  const GOOGLE_FORM = "https://forms.gle/YOUR_FORM_LINK"; // apna form link daale
  const WHATSAPP = "https://wa.me/917095301077"; // apna number
  const EMAIL = "mailto:Dikota147@gmail.com";

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
    { name: 'Google Form', href: GOOGLE_FORM },
    { name: 'WhatsApp', href: WHATSAPP }
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', href: '#', color: 'hover:bg-blue-600' },
    { icon: Instagram, name: 'Instagram', href: 'https://www.instagram.com/dikota_13?igsh=OWJ0c2xodHllNWN6&utm_source=qr', color: 'hover:bg-pink-600' },
    { icon: Linkedin, name: 'LinkedIn', href: 'https://www.linkedin.com/company/dikota-company/?viewAsMember=true', color: 'hover:bg-blue-700' },
    { icon: Youtube, name: 'YouTube', href: 'https://www.youtube.com/@Dikotas', color: 'hover:bg-red-600' },
    { icon: MessageCircle, name: 'WhatsApp', href: WHATSAPP, color: 'hover:bg-green-600' }
  ];

  return (
    <footer className="bg-gray-900 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          
          {/* Company */}
          <div>
            <div className="flex items-center mb-6">
              <Zap className="w-10 h-10 text-orange-500 mr-2" />
              <span className="text-2xl font-bold">dikota</span>
            </div>

            <p className="text-gray-400 mb-6">
              Professional Web, App & Digital Solutions Company.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>

            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-orange-500 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 text-orange-500 opacity-0 group-hover:opacity-100" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>

            <ul className="space-y-3 text-gray-400">
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>UI/UX Design</li>
              <li>Digital Marketing</li>
              <li>E-Commerce</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>

            <ul className="space-y-4">

              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                <span className="text-gray-400">
                  Karnal, Haryana, India
                </span>
              </li>

              <li className="flex items-center">
                <Phone className="w-5 h-5 text-orange-500 mr-3" />
                <a
                  href="tel:+917095301077"
                  className="text-gray-400 hover:text-orange-500"
                >
                  +91 70953 01077
                </a>
              </li>

              <li className="flex items-center">
                <Mail className="w-5 h-5 text-orange-500 mr-3" />
                <a
                  href={EMAIL}
                  className="text-gray-400 hover:text-orange-500"
                >
                  Dikota147@gmail.com
                </a>
              </li>

              <li className="flex items-center">
                <Clock className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-gray-400">
                  Mon - Sat (9AM - 7PM)
                </span>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-gray-800 py-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8">

          <div>
            <h4 className="text-xl font-bold mb-2">
              Join Our Community
            </h4>

            <p className="text-gray-400">
              Fill Google Form or contact us on WhatsApp.
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">

            <a
              href={GOOGLE_FORM}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Google Form
            </a>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-700"
            >
              WhatsApp
            </a>

            <a
              href={EMAIL}
              className="bg-orange-500 px-6 py-3 rounded-xl font-semibold hover:bg-orange-600"
            >
              Email Us
            </a>

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © {currentYear} <span className="text-orange-500 font-bold">dikota</span>
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-orange-500">
              Privacy
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-500">
              Terms
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-500">
              Cookies
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            Made with ❤️ by dikota
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;