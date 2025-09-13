import { useState } from 'react';

function OrderForm({ addOrder, showContent }) {
  const [customerName, setCustomerName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('New');
  const [errorName, setErrorName] = useState('');
  const [errorDescription, setErrorDescription] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!customerName) {
      setErrorName('please enter customer name!');
      valid = false;
    } else {
      setErrorName('');
    }

    if (!description) {
      setErrorDescription('please add a description!');
      valid = false;
    } else {
      setErrorDescription('');
    }

    if (!valid) return;

    const newOrder = {
      id: Date.now(),
      customerName,
      description,
      status,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addOrder(newOrder);
    setCustomerName('');
    setDescription('');
    setStatus('New');
    showContent(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-4 space-y-2 bg-[#f9fafb] p-4 rounded-md"
    >
      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className=" p-2 rounded w-full bg-[#e0e7ff]"
      />
      {errorName && <p className="text-red-500">{errorName}</p>}
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className=" p-2 rounded w-full bg-[#e0e7ff]"
      />
      {errorDescription && <p className="text-red-500">{errorDescription}</p>}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className=" p-2 rounded w-full bg-[#e0e7ff]"
      >
        <option className="bg-red-100 text-red-800 ">New</option>
        <option className="bg-orange-100 text-orange-800">In Progress</option>
        <option className="bg-green-100 text-green-800">Done</option>
      </select>
      <button
        type="submit"
        className="border p-3  bg-[#4f46e5] text-[#e0e7ff] rounded-md "
      >
        Add Order
      </button>
    </form>
  );
}

export default OrderForm;
