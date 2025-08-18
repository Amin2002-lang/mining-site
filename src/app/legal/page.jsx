"use client";

import { useState } from 'react';
import SideMenu from '../../components/SideMenu';

const RequestQuotePage = () => {
  const [activeMenuItem, setActiveMenuItem] = useState('request-quote');
  const [formData, setFormData] = useState({
    // Company Information
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    
    // Project Details
    projectType: '',
    projectLocation: '',
    projectDuration: '',
    startDate: '',
    
    // Service Requirements
    services: [],
    equipmentNeeded: '',
    depth: '',
    geology: '',
    
    // Additional Information
    projectDescription: '',
    budget: '',
    urgency: '',
    additionalRequirements: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = [
    'Surface Mining',
    'Exploration Drilling',
    'Grade Control Drilling',
    'Blast Hole Drilling',
    'Load & Haul',
    'Drill and Blast',
    'Equipment Rental',
    'Tailings Dams Construction',
    'Technical Assistance'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'services') {
        setFormData(prev => ({
          ...prev,
          services: checked 
            ? [...prev.services, value]
            : prev.services.filter(service => service !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required fields
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.projectType) newErrors.projectType = 'Project type is required';
    if (!formData.projectLocation.trim()) newErrors.projectLocation = 'Project location is required';
    if (formData.services.length === 0) newErrors.services = 'Please select at least one service';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle success
      alert('Quote request submitted successfully! We will contact you within 24 hours.');
      
      // Reset form
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        country: '',
        projectType: '',
        projectLocation: '',
        projectDuration: '',
        startDate: '',
        services: [],
        equipmentNeeded: '',
        depth: '',
        geology: '',
        projectDescription: '',
        budget: '',
        urgency: '',
        additionalRequirements: ''
      });
      
    } catch (error) {
      alert('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] sm:h-[50vh] lg:h-[60vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/dep.png" 
          alt="Request Quote" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Request a Quote
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto">
            Get a personalized quote for your mining project
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto sm:mx-7 px-4 py-6 sm:py-10 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
          
          {/* Side Menu */}
          <div className="w-full lg:w-1/12 order-2 lg:order-1">
            <div className="lg:sticky lg:top-8">
              <SideMenu activeMenuItem={activeMenuItem} setActiveMenuItem={setActiveMenuItem} />
            </div>
          </div>

          {/* Form Content */}
          <div className="w-full lg:w-10/12 relative order-1 lg:order-2 mt-[-3rem] lg:mt-[-6rem] z-[20]">
            <div className="max-w-full lg:max-w-12xl bg-white rounded-lg shadow-xl p-6 sm:p-8 lg:p-12">
              
              {/* Form Header */}
              <div className="mb-8 lg:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Get Your Project Quote
                </h2>
                <p className="text-base sm:text-lg text-gray-700">
                  Fill out this form to receive a detailed quote for your mining project. Our team will review your requirements and get back to you within 24 hours.
                </p>
              </div>

              {/* Quote Request Form */}
              <div className="space-y-8">
                
                {/* Company Information Section */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <span className="w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                    Company Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.companyName ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Your company name"
                      />
                      {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Full name"
                      />
                      {errors.contactPerson && <p className="text-red-500 text-sm mt-1">{errors.contactPerson}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="your.email@company.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="+226 XX XX XX XX"
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Country"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Details Section */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <span className="w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                    Project Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.projectType ? 'border-red-500' : 'border-gray-300'}`}
                      >
                        <option value="">Select project type</option>
                        <option value="gold-mining">Gold Mining</option>
                        <option value="copper-mining">Copper Mining</option>
                        <option value="iron-ore">Iron Ore</option>
                        <option value="exploration">Exploration</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Location *
                      </label>
                      <input
                        type="text"
                        name="projectLocation"
                        value={formData.projectLocation}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${errors.projectLocation ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="City, Region, Country"
                      />
                      {errors.projectLocation && <p className="text-red-500 text-sm mt-1">{errors.projectLocation}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expected Project Duration
                      </label>
                      <select
                        name="projectDuration"
                        value={formData.projectDuration}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      >
                        <option value="">Select duration</option>
                        <option value="1-3-months">1-3 months</option>
                        <option value="3-6-months">3-6 months</option>
                        <option value="6-12-months">6-12 months</option>
                        <option value="1-year-plus">1+ years</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expected Start Date
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Requirements Section */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <span className="w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                    Service Requirements
                  </h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Required Services * (Select all that apply)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {serviceOptions.map((service) => (
                        <label key={service} className="flex items-center">
                          <input
                            type="checkbox"
                            name="services"
                            value={service}
                            checked={formData.services.includes(service)}
                            onChange={handleInputChange}
                            className="w-4 h-4 text-yellow-600 bg-gray-100 border-gray-300 rounded focus:ring-yellow-500 focus:ring-2"
                          />
                          <span className="ml-2 text-sm text-gray-700">{service}</span>
                        </label>
                      ))}
                    </div>
                    {errors.services && <p className="text-red-500 text-sm mt-1">{errors.services}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Equipment Needed
                      </label>
                      <textarea
                        name="equipmentNeeded"
                        value={formData.equipmentNeeded}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Specify equipment requirements..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Drilling Depth (if applicable)
                      </label>
                      <input
                        type="text"
                        name="depth"
                        value={formData.depth}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="e.g., 100-500 meters"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information Section */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <span className="w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                    Additional Information
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Description
                      </label>
                      <textarea
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Provide details about your project, objectives, and specific requirements..."
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Estimated Budget Range
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-100k">Under $100,000</option>
                          <option value="100k-500k">$100,000 - $500,000</option>
                          <option value="500k-1m">$500,000 - $1,000,000</option>
                          <option value="1m-5m">$1,000,000 - $5,000,000</option>
                          <option value="over-5m">Over $5,000,000</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Urgency Level
                        </label>
                        <select
                          name="urgency"
                          value={formData.urgency}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        >
                          <option value="">Select urgency</option>
                          <option value="low">Low - Planning stage</option>
                          <option value="medium">Medium - Need quote in 1-2 weeks</option>
                          <option value="high">High - Need quote ASAP</option>
                          <option value="urgent">Urgent - Need to start immediately</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Section */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready to submit?</h4>
                    <p className="text-sm text-gray-600">
                      Our team will review your requirements and provide a detailed quote within 24 hours. 
                      For urgent requests, please call us directly at +226 XX XX XX XX.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`w-full py-4 px-8 rounded-lg font-semibold text-lg transition-colors ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'
                    }`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestQuotePage;