import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddressForm from '../components/AddressForm';

const AddAddress: React.FC = () => {
  const navigate = useNavigate();

  const handleSave = (address: any) => {
    console.log('Saving address:', address);
    // TODO: Save to backend/state management
    alert('Address saved successfully!');
    navigate(-1);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md px-4 py-3 flex items-center gap-4 border-b border-primary/5">
        <button onClick={handleCancel} className="p-2 -ml-2">
          <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
        </button>
        <h1 className="text-lg font-sans font-bold text-primary">Add New Address</h1>
      </header>

      <AddressForm onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
};

export default AddAddress;
