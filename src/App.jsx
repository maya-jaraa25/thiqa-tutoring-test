import { useState, useEffect } from 'react';
import OrdersTable from './components/OrdersTable';
import OrderForm from './components/OrderForm';
import Filter from './components/Filter';
import Header from './components/Header';

function App() {
  const [orders, setOrders] = useState([]);
  const [filteredStatus, setFilteredStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    fetch('/orders.json')
      .then((res) => {
        if (!res.ok) throw new Error('an error occured while fetching data');
        return res.json();
      })
      .then((data) => setOrders(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders =
    filteredStatus === 'All'
      ? orders
      : orders.filter((order) => order.status === filteredStatus);

  const addOrder = (order) => {
    setOrders([...orders, order]);
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };
  const handleClick = () => {
    setShowContent(!showContent);
  };
  if (loading) return <p>is Loading</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <>
      <Header />
      <div
        className={`p-6 ${showContent ? 'h-full' : 'h-screen'}  bg-[#e0e7ff]`}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-[#4f46e5] font-visby">
            Orders Managment{' '}
          </h1>
          <div className="flex justify-end">
            <Filter setFilteredStatus={setFilteredStatus} />
          </div>
          <OrdersTable
            orders={filteredOrders}
            updateOrderStatus={updateOrderStatus}
          />
          <div className="flex justify-end mb-3">
            <button
              className="border p-3  bg-[#4f46e5] text-[#e0e7ff] rounded-md "
              onClick={handleClick}
            >
              Add New Order
            </button>
          </div>
          {showContent && (
            <OrderForm addOrder={addOrder} showContent={setShowContent} />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
