'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart,
  FaHandshake,
  FaArrowRight,
  FaUsers,
  FaCalendarAlt,
  FaFlag,
  FaNewspaper,
  FaImages,
  FaVideo,
  FaTiktok,
  FaSpinner,
  FaCheck,
} from 'react-icons/fa';

// ==========================================
// JIRANI MZALENDO ASILI PARTY - PREMIUM FOOTER
// Authoritative dark navy with gold accents
// ==========================================

const footerLinks = {
  ourParty: [
    { name: 'Our Story', href: '/about/our-story' },
    { name: 'Leadership', href: '/about/leadership' },
    { name: 'Vision 2027', href: '/about/vision-2027' },
    { name: 'Manifesto', href: '/about/manifesto' },
  ],
  newsMedia: [
    { name: 'News Hub', href: '/news-hub' },
    { name: 'Events', href: '/events' },
    { name: 'Photo Gallery', href: '/gallery' },
    { name: 'Videos', href: '/videos' },
  ],
  getInvolved: [
    { name: 'Join Us', href: '/join-us' },
    { name: 'Donate', href: '/support' },
    { name: 'Diaspora', href: '/diaspora' },
    { name: 'Youth/GenZ', href: '/youth' },
    { name: 'Contact', href: '/contact' },
  ],
  resources: [
    { name: 'Press & Media', href: '/press' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
};

const socialLinks = [
  { icon: FaFacebook, href: 'https://facebook.com/Jengakenya', label: 'Facebook', color: '#1877F2' },
  { icon: FaTwitter, href: 'https://twitter.com/Jengakenya', label: 'Twitter', color: '#1DA1F2' },
  { icon: FaInstagram, href: 'https://instagram.com/Jengakenya', label: 'Instagram', color: '#E4405F' },
  { icon: FaYoutube, href: 'https://youtube.com/@Jengakenya', label: 'YouTube', color: '#FF0000' },
  { icon: FaTiktok, href: 'https://tiktok.com/@Jengakenya', label: 'TikTok', color: '#000000' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      setMessage(data.message);
      setStatus(data.success ? 'success' : 'error');
      if (data.success) {
        setEmail('');
        setName('');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <footer className="relative text-white overflow-hidden">
      {/* Dark Navy Background */}
      <div className="absolute inset-0 bg-[#0F172A]" />
      
      {/* Subtle Kenyan Coat of Arms Watermark */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url('https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Coat_of_arms_of_Kenya_%28Official%29.svg/1200px-Coat_of_arms_of_Kenya_%28Official%29.svg.png')`,
          backgroundSize: 'contain',
          backgroundPosition: 'center 70%',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Subtle Kenyan Flag Hint - Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 h-1 flex opacity-30">
        <div className="flex-1 bg-black" />
        <div className="flex-1 bg-[#DC2626]" />
        <div className="flex-1 bg-[#006600]" />
      </div>
      
      {/* Subtle Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1E3A8A 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column with Logo */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-4 mb-6 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-lg ring-2 ring-[#1E3A8A]/30 group-hover:ring-[#1E3A8A]/60 transition-all duration-300"
              >
                <Image
                  src="/jmap-party-mark.svg"
                  alt="JIRANI MZALENDO ASILI PARTY"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <div>
                <span className="font-slogan text-base sm:text-lg text-white group-hover:text-[#1E3A8A] transition-colors block leading-tight">
                  JIRANI MZALENDO
                  <span className="block">ASILI PARTY</span>
                </span>
                <span className="text-sm text-[#1E3A8A]">Kenya&apos;s Hope 2027</span>
              </div>
            </Link>
            <p className="text-white/70 mb-6 max-w-sm leading-relaxed">
              Kenya&apos;s Hope. A movement for economic transformation, zero corruption, 
              and a brighter future for all Kenyans. Committed to the service of Kenyans.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:info@jengakenya.com" 
                className="flex items-center gap-3 text-white/60 hover:text-[#1E3A8A] transition-colors"
              >
                <FaEnvelope className="w-5 h-5 text-[#1E3A8A]" />
                info@jengakenya.com
              </a>
              <a 
                href="tel:+12036759354" 
                className="flex items-center gap-3 text-white/60 hover:text-[#1E3A8A] transition-colors"
              >
                <FaPhone className="w-5 h-5 text-[#1E3A8A]" />
                +1 (203) 675-9354
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <FaMapMarkerAlt className="w-5 h-5 text-[#1E3A8A]" />
                Nairobi, Kenya
              </div>
            </div>

            {/* Minimal Newsletter */}
            <div className="mt-6">
              <h4 className="font-semibold text-white mb-3 text-sm">Subscribe for Updates</h4>
              {status === 'success' ? (
                <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 rounded-lg px-3 py-2">
                  <FaCheck className="w-4 h-4" />
                  <span>{message}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      required
                      className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#1E3A8A] transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="px-4 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-semibold hover:bg-[#B91C1C] transition-colors disabled:opacity-70 flex items-center gap-2"
                    >
                      {status === 'loading' ? (
                        <>
                          <FaSpinner className="w-4 h-4 animate-spin" />
                        </>
                      ) : (
                        'Subscribe'
                      )}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name (optional)"
                    className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#1E3A8A] transition-colors"
                  />
                  {status === 'error' && (
                    <p className="text-red-400 text-xs">{message}</p>
                  )}
                </form>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-[#1E3A8A] transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Our Movement Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1E3A8A] rounded-full" />
              Our Movement
            </h4>
            <ul className="space-y-3">
              {footerLinks.ourParty.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#1E3A8A] transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* News & Media Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1E3A8A] rounded-full" />
              News & Media
            </h4>
            <ul className="space-y-3">
              {footerLinks.newsMedia.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#1E3A8A] transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#1E3A8A] rounded-full" />
              Get Involved
            </h4>
            <ul className="space-y-3">
              {footerLinks.getInvolved.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#1E3A8A] transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Resources Sub-section */}
            <h4 className="font-semibold text-white mb-4 mt-8 flex items-center gap-2">
              <span className="w-1 h-4 bg-white/50 rounded-full" />
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#1E3A8A] transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Professional Copyright */}
      <div className="relative border-t border-white/10">
        {/* Gold accent line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-[#1E3A8A] to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              &copy; {currentYear} JIRANI MZALENDO ASILI PARTY. All rights reserved.
            </p>
            <p className="text-white/40 text-sm flex items-center gap-2">
              Made with <FaHeart className="w-4 h-4 text-[#1E3A8A]" /> for Kenya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
