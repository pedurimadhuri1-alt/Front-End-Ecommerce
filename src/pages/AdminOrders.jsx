// import { useEffect, useState } from "react";
// import { getOrders, updateOrderStatus } from "../api/adminApi";

// export default function AdminOrders() {

//     const [orders, setOrders] = useState([]);

//     useEffect(() => {
//         loadOrders();
//     }, []);

//     const loadOrders = async () => {

//         try {

//             const res = await getOrders();

//             setOrders(res.data);

//         } catch (err) {

//             console.log(err);

//         }

//     };

//     const changeStatus = async (id, status) => {

//         try {

//             await updateOrderStatus(id, status);

//             loadOrders();

//             alert("Order Updated Successfully");

//         } catch (err) {

//             console.log(err);

//             alert("Update Failed");

//         }

//     };

//     return (

//         <div className="max-w-7xl mx-auto p-8">

//             <h1 className="text-3xl font-bold mb-8">
//                 Admin Orders
//             </h1>

//             <table className="w-full border">

//                 <thead className="bg-gray-200">

//                     <tr>

//                         <th className="p-3">Customer</th>

//                         <th>Total</th>

//                         <th>Status</th>

//                         <th>Action</th>

//                     </tr>

//                 </thead>

//                 <tbody>

//                     {

//                         orders.map(order => (

//                             <tr
//                                 key={order._id}
//                                 className="border text-center"
//                             >

//                                 <td className="p-4">

//                                     <p className="font-bold">
//                                         {order.userId?.name}
//                                     </p>

//                                     <p className="text-sm text-gray-500">
//                                         {order.userId?.email}
//                                     </p>

//                                 </td>

//                                 <td>

//                                     ₹ {order.finalAmount}

//                                 </td>

//                                 <td>

//                                     <select

//                                         value={order.status}

//                                         onChange={(e)=>{

//                                             const newOrders=[...orders];

//                                             const index=newOrders.findIndex(o=>o._id===order._id);

//                                             newOrders[index].status=e.target.value;

//                                             setOrders(newOrders);

//                                         }}

//                                         className="border px-3 py-2 rounded"

//                                     >

//                                         <option>pending</option>

//                                         <option>confirmed</option>

//                                         <option>packed</option>

//                                         <option>pickup scheduled</option>

//                                         <option>picked up</option>

//                                         <option>in transit</option>

//                                         <option>destination hub</option>

//                                         <option>out for delivery</option>

//                                         <option>delivered</option>

//                                         <option>cancelled</option>

//                                         <option>shipped</option>

//                                     </select>

//                                 </td>

//                                 <td>

//                                     <button

//                                         onClick={()=>changeStatus(order._id,order.status)}

//                                         className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"

//                                     >

//                                         Update

//                                     </button>

//                                 </td>

//                             </tr>

//                         ))

//                     }

//                 </tbody>

//             </table>

//         </div>

//     );

// }


import { useEffect, useState } from "react";
import {
    getOrders,
    updateOrderStatus,
    assignTracking
} from "../api/adminApi";

export default function AdminOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const res = await getOrders();

            setOrders(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    // ===========================
    // UPDATE ORDER STATUS
    // ===========================

    const changeStatus = async (id, status) => {

        try {

            await updateOrderStatus(id, status);

            alert("Order Status Updated");

            loadOrders();

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        }

    };

    // ===========================
    // HANDLE INPUT CHANGE
    // ===========================

    const handleTrackingChange = (index, field, value) => {

        const newOrders = [...orders];

        newOrders[index][field] = value;

        setOrders(newOrders);

    };

    // ===========================
    // SAVE TRACKING
    // ===========================

    const saveTracking = async (order) => {

        try {

            await assignTracking(order._id, {

                courierName: order.courierName,

                trackingId: order.trackingId,

                shippingStatus: order.shippingStatus,

                pickupDate: order.pickupDate,

                deliveryDate: order.deliveryDate

            });

            alert("Tracking Updated Successfully");

            loadOrders();

        } catch (err) {

            console.log(err);

            alert(err.response?.data?.message || "Tracking Update Failed");

        }

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">
                Admin Orders
            </h1>

            <div className="overflow-x-auto">

                <table className="w-full border border-gray-300">

                    <thead className="bg-gray-200">

                        <tr>

                            <th className="p-3">Customer</th>

                            <th>Total</th>

                            <th>Order Status</th>

                            <th>Courier</th>

                            <th>Tracking ID</th>

                            <th>Shipping Status</th>

                            <th>Pickup</th>

                            <th>Delivery</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>{orders.map((order, index) => (

    <tr
        key={order._id}
        className="border text-center"
    >

        <td className="p-4">

            <p className="font-bold">
                {order.userId?.name}
            </p>

            <p className="text-sm text-gray-500">
                {order.userId?.email}
            </p>

        </td>

        <td>
            ₹ {order.finalAmount}
        </td>

        {/* Order Status */}

        <td>

            <select
                value={order.status}
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "status",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1"
            >

                <option>pending</option>
                <option>confirmed</option>
                <option>packed</option>
                <option>pickup scheduled</option>
                <option>picked up</option>
                <option>shipped</option>
                <option>in transit</option>
                <option>destination hub</option>
                <option>out for delivery</option>
                <option>delivered</option>
                <option>cancelled</option>

            </select>

        </td>

        {/* Courier */}

        <td>

            <input
                type="text"
                value={order.courierName || ""}
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "courierName",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1 w-36"
                placeholder="Courier"
            />

        </td>

        {/* Tracking ID */}

        <td>

            <input
                type="text"
                value={order.trackingId || ""}
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "trackingId",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1 w-40"
                placeholder="Tracking ID"
            />

        </td>

        {/* Shipping Status */}

        <td>

            <select
                value={order.shippingStatus || "Not Assigned"}
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "shippingStatus",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1"
            >

                <option>Not Assigned</option>
                <option>Pickup Scheduled</option>
                <option>Picked Up</option>
                <option>In Transit</option>
                <option>Destination Hub</option>
                <option>Out For Delivery</option>
                <option>Delivered</option>

            </select>

        </td>

        {/* Pickup Date */}

        <td>

            <input
                type="date"
                value={
                    order.pickupDate
                        ? order.pickupDate.substring(0, 10)
                        : ""
                }
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "pickupDate",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1"
            />

        </td>

        {/* Delivery Date */}

        <td>

            <input
                type="date"
                value={
                    order.deliveryDate
                        ? order.deliveryDate.substring(0, 10)
                        : ""
                }
                onChange={(e) =>
                    handleTrackingChange(
                        index,
                        "deliveryDate",
                        e.target.value
                    )
                }
                className="border rounded px-2 py-1"
            />

        </td>

        {/* Actions */}

        <td className="space-y-2 p-2">

            <button
                onClick={() =>
                    changeStatus(order._id, order.status)
                }
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
            >
                Update Status
            </button>

            <button
                onClick={() => saveTracking(order)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full mt-2"
            >
                Save Tracking
            </button>

        </td>

    </tr>

))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}