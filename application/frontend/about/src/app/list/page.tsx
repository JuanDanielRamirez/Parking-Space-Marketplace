'use client';

import { useState, useEffect } from 'react';
import { useAuth } from "../context/AuthContext";

import { useRouter } from 'next/navigation';

export default function ListSpacePage() {


  const { user, isLoading } = useAuth();

  const router = useRouter();
  
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    city: '',

    state: '',

    zipCode: '',

    spaceType: 'driveway',
    price: '',

    description: '',
    rules: '',
    amenities: [] as string[],
     availability: {

      monday: { available: true, start: '09:00', end: '17:00' },

      tuesday: { available: true, start: '09:00', end: '17:00' },

       wednesday: { available: true, start: '09:00', end: '17:00' },

      thursday: { available: true, start: '09:00', end: '17:00' },

      friday: { available: true, start: '09:00', end: '17:00' },

       saturday: { available: true, start: '09:00', end: '17:00' },

      sunday: { available: true, start: '09:00', end: '17:00' }
    }
  });

  const [photos, setPhotos] = useState<File[]>([]);

  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {


    if (!isLoading && !user) {

      router.push('/login');
    }


  }, [user, isLoading, router]);

  
  if (isLoading) {
    return (

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">

          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-spin">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>

          <p className="text-slate-600 font-medium">Loading listing form...</p>

        </div>
      </div>
    );
  }

  // Don't render anything if user is not logged in (will redirect)
  if (!user) {
    return null;
  }

  const amenityOptions = [

    'EV Charging', 'Covered', 'Security Camera', '24/7 Access', 

    'Accessible', 'Well Lit', 'Gated', 'Near Public Transit',

    'Valet Service', 'Car Wash', 'Reserved Spot'
  ];

  const spaceTypes = [
    { value: 'driveway', label: 'Driveway' },

    { value: 'garage', label: 'Garage' },

     { value: 'lot', label: 'Parking Lot' },

    { value: 'street', label: 'Street Parking' },

    { value: 'covered', label: 'Covered Space' }
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {

    if (e.target.files) {

      const newFiles = Array.from(e.target.files);

       setPhotos(prev => [...prev, ...newFiles].slice(0, 10));
    }
  };

  const removePhoto = (index: number) => {

    setPhotos(prev => prev.filter((_, i) => i !== index));
  };


  const handleAmenityToggle = (amenity: string) => {

    setFormData(prev => ({

      ...prev,

      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleAvailabilityChange = (day: string, field: string, value: boolean | string) => {

    setFormData(prev => ({

      ...prev,

      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day as keyof typeof prev.availability],
           [field]: value
        }
       }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();

    
    console.log('Form submitted:', formData);

    console.log('Photos:', photos);
    
    

    router.push('/listing-success');
  };


  const nextStep = () => {


    if (currentStep < 4) {

      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {

    if (currentStep > 1) {

      setCurrentStep(currentStep - 1);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}

        <div className="text-center mb-12">

          <h1 className="text-4xl font-bold text-slate-900 mb-4">List Your Parking Space</h1>
           <p className="text-xl text-slate-600">Share your space, earn money</p>
        </div>

        {/* Step Indicator */}

        <div className="flex justify-center mb-8">

          <div className="flex items-center space-x-2">
            {[1, 2, 3, 4].map((step) => (

              <div key={step} className="flex items-center">
                <div

                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                     step <= currentStep
                      ? 'bg-blue-600 text-white'
                       : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step}
                </div>
                {step < 4 && (
                  <div

                    className={`w-8 h-1 mx-2 ${

                      step < currentStep ? 'bg-blue-600' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-8">

          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>

                 <h2 className="text-2xl font-semibold text-slate-900 mb-6">Basic Information</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Space Title</label>
                <input
                  type="text"
                  required

                   value={formData.title}

                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}

                   placeholder="e.g., Secure Driveway Near Downtown"

                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Street Address</label>
                <input

                  type="text"
                   required
                  value={formData.address}

                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="1234 Main Street"

                   className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
                  <input
                    type="text"

                    required
                    value={formData.city}

                     onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="San Francisco"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
                  <input
                    type="text"
                     required
                    value={formData.state}

                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="CA"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ZIP Code</label>
                  <input

                    type="text"
                    required

                     value={formData.zipCode}

                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    placeholder="94102"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Space Type</label>
                <select
                  value={formData.spaceType}

                   onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  {spaceTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Price per Hour ($)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="12"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>
          )}

          {/* Step 2: Photos */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>

                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Photos</h2>
                 <p className="text-slate-600 mb-6">Upload high-quality photos of your parking space. Good photos help you get more bookings!</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Upload Photos (Max 10)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"

                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload"
                  />

                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    <h3 className="text-lg font-medium text-slate-900 mb-2">Click to upload photos</h3>
                     <p className="text-slate-600">or drag and drop</p>
                    <p className="text-sm text-slate-500 mt-2">PNG, JPG, GIF up to 10MB each</p>
                  </label>
                </div>

                {photos.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Uploaded Photos ({photos.length}/10)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {photos.map((photo, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-slate-200 rounded-xl overflow-hidden">
                            <img
                              src={URL.createObjectURL(photo)}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            onClick={() => removePhoto(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Amenities & Details */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>

                <h2 className="text-2xl font-semibold text-slate-900 mb-6">Amenities & Details</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-4">Amenities</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {amenityOptions.map(amenity => (
                     <label key={amenity} className="flex items-center space-x-3 cursor-pointer">
                      <input

                        type="checkbox"

                        checked={formData.amenities.includes(amenity)}
                         onChange={() => handleAmenityToggle(amenity)}

                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-slate-700">{amenity}</span>
                     </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea

                  value={formData.description}

                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                   placeholder="Describe your parking space, its location, and any important details..."
                  rows={4}

                   className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rules & Instructions</label>
                <textarea

                  value={formData.rules}

                  onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                  placeholder="Any specific rules or instructions for renters..."

                  rows={3}

                   className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>
          )}

          {/* Step 4: Availability */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>

                 <h2 className="text-2xl font-semibold text-slate-900 mb-6">Availability</h2>

                <p className="text-slate-600 mb-6">Set your weekly availability schedule</p>
              </div>

              <div className="space-y-4">
                {Object.entries(formData.availability).map(([day, schedule]) => (
                  <div key={day} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-24">
                      <span className="text-sm font-medium text-slate-700 capitalize">{day}</span>
                    </div>
                    
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={schedule.available}
                        onChange={(e) => handleAvailabilityChange(day, 'available', e.target.checked)}

                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-slate-700">Available</span>
                    </label>

                    {schedule.available && (

                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-slate-600">from</span>
                        <input
                          type="time"
                          value={schedule.start}
                          onChange={(e) => handleAvailabilityChange(day, 'start', e.target.value)}

                          className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        />
                        <span className="text-sm text-slate-600">to</span>
                        <input
                          type="time"
                          value={schedule.end}
                          onChange={(e) => handleAvailabilityChange(day, 'end', e.target.value)}

                           className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-slate-200">
            <button

              type="button"
              onClick={prevStep}

               disabled={currentStep === 1}

              className="px-6 py-3 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {currentStep < 4 ? (
              <button
                type="button"

                onClick={nextStep}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold"
              >
                 Next

              </button>
            ) : (
              <button

                type="submit"
                
                 className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-xl hover:from-emerald-700 hover:to-blue-700 transition-all transform hover:scale-105 font-semibold"
              >
                List My Space
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
} 