'use client';

import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaGreaterThan } from "react-icons/fa6";

export default function Order() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}checkout/my-orders`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${Cookies.get('user_login')}`,
                },
            }
        )
            .then((result) => {
                if (result.data._status) {
                    setOrders(result.data._data);
                }
            })
            .catch((error) => {
                console.error('Unable to load orders:', error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const getStatus = (status) => {
        const statuses = {
            1: 'Order Placed',
            2: 'Confirmed',
            3: 'In Transit',
            4: 'Out For Delivery',
            5: 'Delivered',
            6: 'Cancelled',
            7: 'Failed',
        };

        return statuses[status] || 'Pending';
    };

    return (
        <>
            <div>
                <div className='text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8'>
                    <p className='text-4xl font-medium text-[#242424]'>
                        My Dashboard
                    </p>

                    <div className='flex justify-center items-center gap-2 pt-3'>
                        <p className='hover:text-[#c09578]'>
                            Home
                        </p>

                        <FaGreaterThan size={10} className='mt-1' />

                        <p className='text-[#c09578]'>
                            My Dashboard
                        </p>
                    </div>
                </div>

                <div className="flex gap-6 py-8 w-[84%] mx-auto ">

                    <div className="w-[260px] shrink-0">
                        <Link href={'/my-dashboard'}>
                            <div className=" bg-[black] hover:bg-[#c89b7d] text-white font-semibold px-4 py-3 rounded mb-2">
                                My Dashboard
                            </div>
                        </Link>

                        <Link href={'/order'}>
                            <div className="bg-[#222] text-white font-semibold px-4 py-3 rounded mb-2 hover:bg-[#c89b7d]">
                                Orders
                            </div>
                        </Link>


                        <Link href={'/address'}>
                            <div className="bg-[#222] text-white font-semibold px-4 py-3 rounded mb-2 hover:bg-[#c89b7d]">
                                Addresses
                            </div>
                        </Link>

                        <Link href={'/my-profile'}>
                            <div className="bg-[#222] text-white font-semibold px-4 py-3 rounded mb-2 hover:bg-[#c89b7d]">
                                My Profile
                            </div>
                        </Link>

                        <Link href={'/change-password'}>
                            <div className="bg-[#222] text-white font-semibold px-4 py-3 rounded mb-2 hover:bg-[#c89b7d]">
                                Change Password
                            </div>
                        </Link>

                        <Link href={'/'}>
                            <div className="bg-[#222] text-white font-semibold px-4 py-3 rounded hover:bg-[#c89b7d]">
                                Logout
                            </div>
                        </Link>

                    </div>

                    <div className="flex-1">
                        <h3 className="text-2xl font-semibold mb-4 text-[#242424]">
                            Orders
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="w-full border border-gray-300 border-collapse">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="p-4 text-center font-semibold">Order</th>
                                        <th className="p-4 text-center font-semibold">Date</th>
                                        <th className="p-4 text-center font-semibold">Status</th>
                                        <th className="p-4 text-center font-semibold">Total</th>
                                        <th className="p-4 text-center font-semibold">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center border border-gray-300">Loading orders...</td>
                                        </tr>
                                    ) : orders.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center border border-gray-300">No orders found.</td>
                                        </tr>
                                    ) : (
                                        orders.map((order, index) => (
                                            <tr key={order._id || order.order_id}>
                                                <td className="p-4 text-center border border-gray-300">{order.order_number || index + 1}</td>
                                                <td className="p-4 text-center border border-gray-300">
                                                    {order.created_at ? new Date(order.created_at).toLocaleDateString() : '-'}
                                                </td>
                                                <td className="p-4 text-center border border-gray-300">{getStatus(order.order_status)}</td>
                                                <td className="p-4 text-center border border-gray-300">
                                                    Rs. {Number(order.net_amount || 0).toLocaleString()} for {order.product_info?.length || 0} item{order.product_info?.length === 1 ? '' : 's'}
                                                </td>
                                                <td className="p-4 text-center border border-gray-300 text-[#c09578] font-semibold">
                                                    <Link
                                                        href={`/order-details?order_id=${encodeURIComponent(order.order_id)}`}
                                                        className="hover:underline"
                                                    >
                                                        View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className='border-b border-gray-300 p-5'></div>
            </div>
        </>
    )
}
