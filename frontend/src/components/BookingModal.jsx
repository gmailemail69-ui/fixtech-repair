import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function BookingModal({ isOpen, onClose }) {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    deviceType: '',
    brand: '',
    model: '',
    issue: '',
    address: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login first");

    setLoading(true);
    try {
      const res = await api.post('/orders', formData);
      alert(`✅ Repair request submitted successfully!\nOrder ID: ${res.data.orderId}`);
      onClose();
      setFormData({ deviceType: '', brand: '', model: '', issue: '', address: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit order');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Book Repair Service</h2>
            <button onClick={onClose} className="text-4xl leading-none">&times;</button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Device Type</label>
                <select name="deviceType" value={formData.deviceType} onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3" required>
                  <option value="">Select Device</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop PC">Desktop PC</option>
                  <option value="MacBook">MacBook</option>
                  <option value="All-in-One">All-in-One</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Brand</label>
                <input type="text" name="brand" value={formData.brand} onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3" placeholder="Dell, HP, Lenovo..." required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Model</label>
                <input type="text" name="model" value={formData.model} onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3" placeholder="XPS 15, ThinkPad..." required />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Describe the Problem</label>
                <textarea name="issue" value={formData.issue} onChange={handleChange} rows="4"
                  className="w-full border rounded-3xl px-4 py-3" placeholder="Screen cracked, not turning on, slow performance..." required></textarea>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Pickup / Delivery Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange}
                  className="w-full border rounded-2xl px-4 py-3" placeholder="Your full address in Nakuru" />
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button type="button" onClick={onClose}
                className="flex-1 py-4 border rounded-2xl font-semibold">Cancel</button>
              <button type="submit" disabled={loading}
                className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 disabled:opacity-70">
                {loading ? 'Submitting...' : 'Submit Repair Request'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}