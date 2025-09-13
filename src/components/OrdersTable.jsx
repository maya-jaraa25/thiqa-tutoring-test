function OrdersTable({ orders, updateOrderStatus }) {
  return (
    <div className="overflow-x-auto  rounded-lg mb-7">
      <table className="w-full border-0">
        <thead className="bg-[#4f46e5] text-[#f9fafb] ">
          <tr>
            <th className="p-3 text-left ">Customer Name</th>
            <th className="p-3 text-left ">Date</th>
            <th className="p-3 text-left ">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="bg-gray-50">
              <td className="p-3 ">{order.customerName}</td>
              <td className="p-3 ">{order.createdAt}</td>
              <td className="p-3 ">
                <select
                  value={order.status}
                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  className={`border p-1 rounded
                    ${order.status === 'New' ? 'bg-red-100 text-red-800' : ''}
                    ${order.status === 'In Progress' ? 'bg-orange-100 text-orange-800' : ''}
                    ${order.status === 'Done' ? 'bg-green-100 text-green-800' : ''}
                  `}
                >
                  <option value="New">New</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrdersTable;
