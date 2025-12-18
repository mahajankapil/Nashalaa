import React, { useState } from 'react';

interface AddressFormData {
  country: string;
  firstName: string;
  lastName: string;
  mobile: string;
  pincode: string;
  flat: string;
  area: string;
  city: string;
  state: string;
  landmark: string;
  deliveryInstructions: string;
  addressType: 'Home' | 'Work' | 'Other';
  isDefault: boolean;
}

interface AddressFormProps {
  onSave: (address: AddressFormData) => void;
  onCancel?: () => void;
  initialData?: Partial<AddressFormData>;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const AddressForm: React.FC<AddressFormProps> = ({ onSave, onCancel, initialData }) => {
  const [formData, setFormData] = useState<AddressFormData>({
    country: 'India',
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    mobile: initialData?.mobile || '',
    pincode: initialData?.pincode || '',
    flat: initialData?.flat || '',
    area: initialData?.area || '',
    city: initialData?.city || '',
    state: initialData?.state || '',
    landmark: initialData?.landmark || '',
    deliveryInstructions: initialData?.deliveryInstructions || '',
    addressType: initialData?.addressType || 'Home',
    isDefault: initialData?.isDefault || false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AddressFormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AddressFormData, boolean>>>({});

  const validateField = (name: keyof AddressFormData, value: string): string => {
    switch (name) {
      case 'firstName':
        return value.trim() ? '' : 'First name is required';
      case 'lastName':
        return value.trim() ? '' : 'Last name is required';
      case 'mobile':
        if (!value) return 'Mobile number is required';
        if (!/^\d{10}$/.test(value)) return 'Mobile number must be exactly 10 digits';
        return '';
      case 'pincode':
        if (!value) return 'Pincode is required';
        if (!/^\d{6}$/.test(value)) return 'Pincode must be exactly 6 digits';
        return '';
      case 'flat':
        return value.trim() ? '' : 'Flat/House number is required';
      case 'area':
        return value.trim() ? '' : 'Area/Street is required';
      case 'city':
        return value.trim() ? '' : 'City is required';
      case 'state':
        return value ? '' : 'State is required';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    const newValue = type === 'checkbox' ? checked : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    if (touched[name as keyof AddressFormData]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name as keyof AddressFormData, value) }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name as keyof AddressFormData, value) }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AddressFormData, string>> = {};
    const requiredFields: (keyof AddressFormData)[] = ['firstName', 'lastName', 'mobile', 'pincode', 'flat', 'area', 'city', 'state'];
    
    requiredFields.forEach(field => {
      const error = validateField(field, formData[field] as string);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    setTouched(Object.fromEntries(requiredFields.map(f => [f, true])));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  const inputClass = (fieldName: keyof AddressFormData) => 
    `w-full px-4 py-3 rounded-lg border ${
      touched[fieldName] && errors[fieldName] 
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
        : 'border-primary/20 focus:border-primary focus:ring-primary/20'
    } focus:outline-none focus:ring-2 transition-all text-base`;

  return (
    <form onSubmit={handleSubmit} className="min-h-screen bg-background pb-24">
      <div className="p-4 space-y-4">
        {/* Country (Read-only) */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">Country / Region</label>
          <input
            type="text"
            value={formData.country}
            readOnly
            className="w-full px-4 py-3 rounded-lg border border-primary/10 bg-gray-50 text-text-muted cursor-not-allowed"
          />
        </div>

        {/* Name Fields */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass('firstName')}
              placeholder="Enter first name"
            />
            {touched.firstName && errors.firstName && (
              <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass('lastName')}
              placeholder="Enter last name"
            />
            {touched.lastName && errors.lastName && (
              <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={10}
            inputMode="numeric"
            pattern="[0-9]*"
            className={inputClass('mobile')}
            placeholder="10-digit mobile number"
          />
          {touched.mobile && errors.mobile && (
            <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
          )}
        </div>

        {/* Pincode */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Pincode <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={6}
            inputMode="numeric"
            pattern="[0-9]*"
            className={inputClass('pincode')}
            placeholder="6-digit pincode"
          />
          {touched.pincode && errors.pincode && (
            <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>
          )}
        </div>

        {/* Flat/House Number */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Flat / House No / Building / Apartment <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="flat"
            value={formData.flat}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass('flat')}
            placeholder="e.g., Flat 401, Building A"
          />
          {touched.flat && errors.flat && (
            <p className="text-red-500 text-xs mt-1">{errors.flat}</p>
          )}
        </div>

        {/* Area/Street */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Area / Street / Sector / Village <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="area"
            value={formData.area}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass('area')}
            placeholder="e.g., Sector 12, MG Road"
          />
          {touched.area && errors.area && (
            <p className="text-red-500 text-xs mt-1">{errors.area}</p>
          )}
        </div>

        {/* Landmark (Optional) */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">Landmark (Optional)</label>
          <input
            type="text"
            name="landmark"
            value={formData.landmark}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
            placeholder="Near Apollo Hospital"
          />
          <p className="text-xs text-text-muted mt-1">e.g., Near Apollo Hospital</p>
        </div>

        {/* City + State */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">
              Town / City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass('city')}
              placeholder="Enter city"
            />
            {touched.city && errors.city && (
              <p className="text-red-500 text-xs mt-1">{errors.city}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">
              State <span className="text-red-500">*</span>
            </label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass('state')}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
            {touched.state && errors.state && (
              <p className="text-red-500 text-xs mt-1">{errors.state}</p>
            )}
          </div>
        </div>

        {/* Delivery Instructions (Optional) */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">Delivery Instructions (Optional)</label>
          <textarea
            name="deliveryInstructions"
            value={formData.deliveryInstructions}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all resize-none"
            placeholder="Gate code, call before delivery, etc."
          />
        </div>

        {/* Address Type */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-3">Address Type</label>
          <div className="flex gap-3">
            {(['Home', 'Work', 'Other'] as const).map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, addressType: type }))}
                className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                  formData.addressType === type
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-text-main border border-primary/20'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Set as Default */}
        <label className="flex items-center gap-3 bg-white p-4 rounded-lg border border-primary/10 cursor-pointer">
          <input
            type="checkbox"
            name="isDefault"
            checked={formData.isDefault}
            onChange={handleChange}
            className="w-5 h-5 text-primary border-primary/30 rounded focus:ring-primary focus:ring-2"
          />
          <span className="text-sm font-medium text-text-main">Set as Default Address</span>
        </label>
      </div>

      {/* Sticky Save Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-primary/10 p-4 pb-safe z-50">
        <div className="flex gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 rounded-lg font-bold text-primary bg-white border border-primary/20"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex-1 py-3 rounded-lg font-bold text-white bg-primary shadow-lg active:scale-95 transition-transform"
          >
            Save Address
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddressForm;
