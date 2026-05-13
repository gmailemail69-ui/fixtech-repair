import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';

export default function Home() {
  const { user } = useContext(AuthContext);
  const [modalOpen, setModalOpen] = useState(false);

  const openBooking = () => {
    if (!user) {
      alert("Please login or register first");
      document.getElementById('authModal').classList.remove('hidden');
      return;
    }
    setModalOpen(true);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg text-white py-32">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Expert Laptop & Computer Repair</h1>
          <p className="text-xl mb-10">Fast, Reliable & Professional Service in Nakuru</p>
          <button 
            onClick={openBooking}
            className="px-10 py-4 bg-white text-blue-700 text-xl font-semibold rounded-2xl hover:bg-gray-100 transition shadow-lg">
            Book Repair Now
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-center text-gray-600 mb-12">Professional repair services you can trust</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "fa-laptop", title: "Laptop Repair", desc: "Screen, keyboard, battery, overheating & more" },
              { icon: "fa-desktop", title: "Desktop & PC Repair", desc: "Hardware upgrades, virus removal, OS install" },
              { icon: "fa-hard-drive", title: "Data Recovery", desc: "Recover lost files from damaged drives" }
            ].map((service, i) => (
              <div key={i} onClick={openBooking}
                className="bg-white border-2 border-transparent hover:border-blue-600 rounded-3xl p-8 cursor-pointer transition-all shadow hover:shadow-xl">
                <i className={`fa-solid ${service.icon} text-5xl text-blue-600 mb-6`}></i>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
                <div className="mt-6 text-blue-600 font-medium">Starting at KSh 1,500 →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Simple Auth Modal */}
      <div id="authModal" className="hidden fixed inset-0 bg-black/70 flex items-center justify-center z-50">
        {/* You can expand this later with tabs for Login/Register */}
        <div className="bg-white rounded-3xl p-8 w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center">Login / Register</h2>
          <p className="text-center text-gray-600 mb-6">Please use the full app or expand this modal later.</p>
          <button 
            onClick={() => document.getElementById('authModal').classList.add('hidden')}
            className="w-full py-3 bg-gray-200 rounded-2xl"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}