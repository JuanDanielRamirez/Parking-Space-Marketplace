'use client';

import { useState, useEffect } from 'react';
import { useAuth } from "../context/AuthContext";

import { useRouter } from 'next/navigation';

export default function ListSpacePage() {

  const { user } = useAuth();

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

    if (!user) {

      router.push('/login');
    }

  }, [user, router]);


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

  const toggleAmenity = (amenity: string) => {

    setFormData(prev => ({
      ...prev,

       amenities: prev.amenities.includes(amenity)

        ? prev.amenities.filter(a => a !== amenity)

        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = () => {
    
    router.push('/listing-success');
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));

  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Bar */}

        <div className="mb-8">

           <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (

              <div key={step} className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>

                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step 

                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {step}
                 </div>
                {step < 4 && (

                  <div className={`flex-1 h-1 mx-4 rounded-full ${

                    currentStep > step ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">List Your Parking Space</h1>
            <p className="text-slate-600">Step {currentStep} of 4</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          
          {/* Step 1: Basic Information */}

          {currentStep === 1 && (

            <div className="p-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-6">Basic Information</h2>
              
              <div className="space-y-6">
                <div>

                   <label className="block text-sm font-semibold text-slate-900 mb-2">Space Title</label>

                  <input

                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}

                    placeholder="e.g., Secure Driveway Near Downtown"

                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">Space Type</label>
                  <select

                     value={formData.spaceType}

                    onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}

                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  >
                    {spaceTypes.map(type => (

                      <option key={type.value} value={type.value}>{type.label}</option>

                    ))}
                  </select>
                </div>

                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">Full Address</label>
                   <input

                    type="text"
                    value={formData.address}

                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="123 Main Street"

                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>

                    <label className="block text-sm font-semibold text-slate-900 mb-2">City</label>
                    <input

                      type="text"

                      value={formData.city}

                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="San Francisco"

                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                   <div>

                    <label className="block text-sm font-semibold text-slate-900 mb-2">State</label>
                    <input

                      type="text"
                      value={formData.state}

                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="CA"

                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">ZIP Code</label>
                    <input
                      type="text"

                      value={formData.zipCode}

                       onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      placeholder="94102"

                       className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">Hourly Rate ($)</label>
                  <input

                    type="number"

                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}

                     placeholder="12"

                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Photos */}

          {currentStep === 2 && (
            <div className="p-8">

              <h2 className="text-2xl font-semibold text-slate-900 mb-6">Add Photos</h2>
              
              <div className="space-y-6">
                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">Upload Photos</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors">
                    <input

                      type="file"

                       multiple
                      accept="image/*"

                       onChange={handlePhotoUpload}
                      className="hidden"

                       id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer">

                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">

                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                         </svg>
                      </div>

                      <p className="text-lg font-medium text-slate-900 mb-2">Click to upload photos or drag and drop</p>

                       <p className="text-slate-600">PNG, JPG up to 5MB each (max 10 photos)</p>
                    </label>

                  </div>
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
            <div className="p-8">

              <h2 className="text-2xl font-semibold text-slate-900 mb-6">Amenities & Details</h2>
              
              <div className="space-y-6">

                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-4">Available Amenities</label>

                   <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                    {amenityOptions.map(amenity => (
                      <button

                        key={amenity}

                         onClick={() => toggleAmenity(amenity)}

                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          formData.amenities.includes(amenity)

                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {amenity}
                      </button>
                    ))}
                  </div>
                </div>

                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">Description</label>

                  <textarea
                    value={formData.description}

                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}

                    placeholder="Describe your parking space, location benefits, nearby landmarks..."
                    rows={4}

                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">Rules & Restrictions</label>
                  <textarea

                    value={formData.rules}

                    onChange={(e) => setFormData({ ...formData, rules: e.target.value })}

                     placeholder="No overnight parking, compact cars only, call before arrival..."
                    rows={3}

                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Availability */}

          {currentStep === 4 && (

            <div className="p-8">

              <h2 className="text-2xl font-semibold text-slate-900 mb-6">Availability Schedule</h2>
              
              <div className="space-y-4">

                {Object.entries(formData.availability).map(([day, schedule]) => (

                  <div key={day} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-24">

                      <span className="font-medium text-slate-900 capitalize">{day}</span>

                     </div>
                    <label className="flex items-center">
                       <input
                        type="checkbox"

                        checked={schedule.available}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          availability: {
                            ...prev.availability,
                            [day]: { ...schedule, available: e.target.checked }
                          }
                        }))}

                        className="w-4 h-4 text-blue-600 bg-slate-100 border-slate-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-slate-700">Available</span>
                    </label>

                     {schedule.available && (
                      <>
                        <input

                          type="time"
                          value={schedule.start}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,

                             availability: {

                              ...prev.availability,
                              [day]: { ...schedule, start: e.target.value }
                            }
                          }))}
                          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />

                        <span className="text-slate-600">to</span>

                        <input
                          type="time"

                          value={schedule.end}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,

                            availability: {

                              ...prev.availability,
                               [day]: { ...schedule, end: e.target.value }
                            }
                          }))}

                          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}

          <div className="px-8 py-6 bg-slate-50 border-t border-slate-200 flex justify-between">

            {currentStep > 1 && (
              <button

                onClick={prevStep}

                className="px-6 py-3 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Previous
              </button>
            )}
            <div className="ml-auto">

              {currentStep < 4 ? (
                <button

                  onClick={nextStep}

                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  Next Step
                 </button>
              ) : (
                <button

                  onClick={handleSubmit}

                   className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-xl hover:from-emerald-700 hover:to-blue-700 transition-all transform hover:scale-105 font-semibold"
                >
                  List My Space

                </button>
              )}
            </div>

           </div>
        </div>
        
      </div>
    </div>
  );
} 