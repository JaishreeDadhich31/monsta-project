'use client';

import axios from "axios";
import Cookies from "js-cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBoxOpen, FaCalendarAlt, FaShoppingBag, FaRupeeSign } from "react-icons/fa";

export default function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}checkout/my-orders`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${Cookies.get("user_login")}`,
                },
            }
        )
            .then((result) => {

                if (result.data._status) {
                    console.log(result.data._data.product_info);
                    setOrders(result.data._data);
                }

            })
            .catch((err) => {
                console.log(err);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    const getStatus = (status) => {

        switch (status) {

            case 1:
                return ["Order Placed", "bg-yellow-100 text-yellow-700"];

            case 2:
                return ["Confirmed", "bg-green-100 text-green-700"];

            case 3:
                return ["In Transit", "bg-blue-100 text-blue-700"];

            case 4:
                return ["Out For Delivery", "bg-purple-100 text-purple-700"];

            case 5:
                return ["Delivered", "bg-green-200 text-green-800"];

            case 6:
                return ["Cancelled", "bg-red-100 text-red-700"];

            case 7:
                return ["Failed", "bg-gray-200 text-gray-700"];

            default:
                return ["Pending", "bg-gray-100 text-gray-700"];
        }
    };

    if (loading) {

        return (
            <div className="min-h-screen flex justify-center items-center text-xl font-semibold">
                Loading...
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-gray-50 py-12 px-4">

            <div className="max-w-5xl mx-auto">

                <div className="text-center mb-10">

                    <h1 className="text-4xl font-bold text-gray-800">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track and manage your recent orders.
                    </p>

                </div>

                {
                    orders.length === 0 ?

                        <div className="bg-white rounded-2xl shadow-md p-14 text-center">

                            <FaBoxOpen
                                size={70}
                                className="mx-auto text-[#c09578]"
                            />

                            <h2 className="text-2xl font-semibold mt-6">
                                No Orders Found
                            </h2>

                            <p className="text-gray-500 mt-3">
                                You haven't placed any orders yet.
                            </p>

                            <Link
                                href="/"
                                className="inline-block mt-8 bg-[#c09578] hover:bg-[#b18467] text-white px-8 py-3 rounded-lg"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                        :

                        <div className="space-y-6">

                            {
                                orders.map((order) => {

                                    const [statusText, statusColor] = getStatus(order.order_status);

                                    const product = order.product_info?.[0];

                                    return (

                                        <div
                                            key={order._id}
                                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6"
                                        >


                                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">

                                                <div className="flex gap-5 items-center">

                                                    <img
                                                        src={product?.image?.startsWith('http')
                                                            ? product.image
                                                            : `https://monsta-backend-kn4h.onrender.com/uploads/products/${product?.image}`}
                                                        alt={product?.title}
                                                        className="w-28 h-28 object-cover rounded-lg border"
                                                    />

                                                    <div>

                                                        <h2 className="text-xl font-bold text-gray-800">
                                                            {product?.title}
                                                        </h2>

                                                        <p className="text-gray-500">
                                                            {product?.category}
                                                        </p>

                                                        <p className="mt-2">
                                                            Qty : {product?.quantity}
                                                        </p>

                                                        <p className="text-red-500">
                                                            {order.order_number}
                                                        </p>

                                                        <p className="text-blue-500 break-all">
                                                            {order.order_id}
                                                        </p>

                                                        <p className="font-semibold text-[#c09578]">
                                                            ₹ {product?.newPrice}
                                                        </p>

                                                        <div className="flex flex-wrap gap-5 mt-4 text-gray-600">

                                                            <div className="flex items-center gap-2">
                                                                <FaCalendarAlt />
                                                                {new Date(order.created_at).toLocaleDateString()}
                                                            </div>

                                                            <div className="flex items-center gap-2">
                                                                <FaShoppingBag />
                                                                {order.product_info.length} Items
                                                            </div>

                                                            <div className="flex items-center gap-2">
                                                                <FaRupeeSign />
                                                                {order.net_amount}
                                                            </div>

                                                        </div>

                                                    </div>

                                                </div>

                                                <div className="text-right">

                                                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColor}`}>
                                                        {statusText}
                                                    </span>

                                                    <div className="mt-5">

                                                        <Link
                                                            href={`/order-details?order_id=${order.order_id}`}
                                                            className="inline-block bg-[#c09578] hover:bg-[#b18467] text-white px-6 py-3 rounded-lg"
                                                        >
                                                            View Details
                                                        </Link>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                }

            </div>

        </div>

    );

}
