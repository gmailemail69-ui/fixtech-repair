import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function MyOrders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/myorders');
      setOrders(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="text-center py-20 text-xl">Please login to view your orders</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-10">My Repair Orders</h1>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center py-20 text-gray-500">You have no repair orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order._id} className="bg-white p-6 rounded-3xl shadow flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-mono font-bold text-lg">{order.orderId}</span>
                  <span className={`px-4 py-1 rounded-full text-sm ${order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.status}
                  </span>
                </div>
                <h3 className="font-semibold text-xl mt-3">
                  {order.deviceType} - {order.brand} {order.model}
                </h3>
                <p className="text-gray-600 mt-2">{order.issue}</p>
                <p className="text-sm text-gray-500 mt-4">
                  {new Date(order.createdAt).toLocaleDateString('en-KE')}
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600">KSh {order.price}</div>
                <button className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}