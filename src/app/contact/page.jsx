"use client";

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Building, Users, Shield, Zap } from 'lucide-react';

const ContactUsPage = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    contactReason: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactReasons = [
    'General Inquiry',
    'Service Information',
    'Project Consultation',
    'Partnership Opportunity',
    'Technical Support',
    'Quote Request',
    'Other'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateContactForm = () => {
    const newErrors = {};
    
    if (!contactForm.name.trim()) newErrors.name = 'Name is required';
    if (!contactForm.email.trim()) newErrors.email = 'Email is required';
    if (!contactForm.message.trim()) newErrors.message = 'Message is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (contactForm.email && !emailRegex.test(contactForm.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContactSubmit = async () => {
    if (!validateContactForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      if (response.ok) {
        alert("Message sent successfully! We will get back to you soon.");
        setContactForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          message: "",
          contactReason: "",
        });
      } else {
        const errorData = await response.json();
        alert(`Failed to send message: ${errorData.error || "Unknown error"}`);
      }
    } catch (error) {
      alert("There was an error sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image */}
      <div className="relative h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <img 
          src="/img/dep.png" 
          alt="Contact Us" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-white"></div>
        
        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-yellow-500/90 backdrop-blur-sm px-6 py-3 rounded-full mb-6 shadow-xl">
              <Mail className="text-white" size={20} />
              <span className="text-white font-semibold">Let's Connect</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 text-white drop-shadow-2xl">
              Get In Touch
            </h1>
            <p className="text-xl sm:text-2xl text-white max-w-3xl mx-auto drop-shadow-lg">
              Ready to start your next mining project? Our team is here to help you every step of the way.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Cards - Overlapping Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Building,
              title: "Head Office",
              content: ["Ouagadougou, Burkina Faso", "Secteur 30, Rue 15.125", "01 BP 1234 Ouagadougou 01"],
            },
            {
              icon: Phone,
              title: "Phone",
              content: ["+226 55 99 00 00", "Available 24/7"],
            },
            {
              icon: Mail,
              title: "Email",
              content: ["info@umg.bf", "Response within 24h"],
            },
            {
              icon: Clock,
              title: "Working Hours",
              content: ["Mon - Fri: 8:00 - 18:00", "Saturday: 8:00 - 12:00", "Emergency: 24/7"],
            }
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="group bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-yellow-400 transition-all duration-300 hover:-translate-y-2 shadow-xl hover:shadow-2xl">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{card.title}</h3>
                <div className="space-y-1">
                  {card.content.map((line, i) => (
                    <p key={i} className="text-sm text-gray-600">{line}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-20">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border-2 border-gray-100 shadow-xl">
            <h3 className="text-3xl font-black mb-2 text-gray-900">
              Send us a Message
            </h3>
            <p className="text-gray-600 mb-8">Fill out the form and we'll be in touch soon</p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 bg-gray-50 border-2 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all ${
                      errors.name ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 bg-gray-50 border-2 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all ${
                      errors.email ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
                    placeholder="+226 XX XX XX XX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={contactForm.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reason for Contact
                </label>
                <select
                  name="contactReason"
                  value={contactForm.contactReason}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
                >
                  <option value="">Select a reason</option>
                  {contactReasons.map((reason) => (
                    <option key={reason} value={reason.toLowerCase().replace(/\s+/g, '-')}>
                      {reason}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
                  placeholder="Brief subject"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={contactForm.message}
                  onChange={handleInputChange}
                  rows="5"
                  className={`w-full px-4 py-3 bg-gray-50 border-2 rounded-xl text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all resize-none ${
                    errors.message ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.message}</p>}
              </div>

              <button
                type="button"
                onClick={handleContactSubmit}
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed text-white'
                    : 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105'
                }`}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Why Choose UMG Section */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 lg:p-10 border-2 border-gray-100 shadow-xl">
              <h3 className="text-3xl font-black mb-8 text-gray-900">
                Why Choose UMG?
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Users,
                    title: "Expert Team",
                    description: "Our experienced professionals bring decades of mining expertise to every project."
                  },
                  {
                    icon: Zap,
                    title: "Modern Equipment",
                    description: "State-of-the-art machinery and technology ensure efficient and safe operations."
                  },
                  {
                    icon: MapPin,
                    title: "Regional Coverage",
                    description: "Comprehensive mining services across West Africa with local expertise."
                  },
                  {
                    icon: Shield,
                    title: "Safety First",
                    description: "Committed to the highest safety standards and environmental protection."
                  }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                        <Icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center animate-pulse shadow-lg">
                  <AlertCircle size={24} className="text-white" />
                </div>
                <h4 className="text-xl font-bold text-red-800">Emergency Contact</h4>
              </div>
              <p className="text-red-700 text-sm mb-3">
                For urgent mining emergencies or safety concerns, call our 24/7 emergency line:
              </p>
              <p className="text-red-900 font-bold text-2xl">
                +226 70 XX XX XX
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="pb-20">
          <h3 className="text-4xl font-black mb-8 text-center text-gray-900">
            Find Us on the Map
          </h3>
          <div className="bg-white rounded-3xl overflow-hidden border-2 border-gray-100 shadow-2xl">
            <iframe
              title="Google Map - Ouagadougou, Burkina Faso"
              src="https://www.google.com/maps?q=Ouagadougou,+Burkina+Faso&output=embed"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUsPage;