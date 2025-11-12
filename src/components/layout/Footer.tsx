import { Gamepad2, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-primary-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-secondary-500 p-2 rounded-lg">
                <Gamepad2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">TopUpGaming</h3>
                <p className="text-xs text-neutral-300">Marketplace Gaming Terpercaya</p>
              </div>
            </div>
            <p className="text-neutral-300 text-sm">
              Platform top-up game terpercaya dengan proses cepat dan harga terjangkau.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/')} className="text-neutral-300 hover:text-white transition-colors">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/transactions')} className="text-neutral-300 hover:text-white transition-colors">
                  Transaksi
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/profile')} className="text-neutral-300 hover:text-white transition-colors">
                  Profile
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/wishlist')} className="text-neutral-300 hover:text-white transition-colors">
                  Wishlist
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Bantuan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigate('/guide')} className="text-neutral-300 hover:text-white transition-colors">
                  Panduan Transaksi
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/guide')} className="text-neutral-300 hover:text-white transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-300">
                <Mail className="h-4 w-4 mr-2" />
                support@topupgaming.com
              </li>
              <li className="flex items-center text-neutral-300">
                <Phone className="h-4 w-4 mr-2" />
                +62 812-3456-7890
              </li>
              <li className="flex items-center text-neutral-300">
                <MapPin className="h-4 w-4 mr-2" />
                Jakarta, Indonesia
              </li>
            </ul>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="bg-white bg-opacity-10 p-2 rounded-lg hover:bg-opacity-20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 p-2 rounded-lg hover:bg-opacity-20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 p-2 rounded-lg hover:bg-opacity-20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 p-2 rounded-lg hover:bg-opacity-20 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white border-opacity-10 mt-8 pt-8 text-center">
          <p className="text-neutral-300 text-sm">
            © 2024 TopUpGaming. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
