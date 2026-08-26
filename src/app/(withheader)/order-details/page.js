'use client';

import axios from "axios";
import Cookies from "js-cookie";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

export default function OrderDetails() {
    return (
        <Suspense fallback={<OrderDetailsLoading />}>
            <OrderDetailsContent />
        </Suspense>
    );
}

function OrderDetailsLoading() {
    return (
        <div className="min-h-screen flex justify-center items-center text-xl">
            Loading...
        </div>
    );
}

function OrderDetailsContent() {

    const searchParams = useSearchParams();
    const orderId = searchParams.get("order_id");

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}checkout/order-details`,
            {
                order_id: orderId
            },
            {
                headers: {
                    Authorization: `Bearer ${Cookies.get("user_login")}`
                }
            }
        )
            .then((result) => {

                if (result.data._status) {
                    setOrder(result.data._data);
                }

                setLoading(false);

            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, [orderId]);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center text-xl">
                Loading...
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex justify-center items-center text-xl">
                Order Not Found
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

                <h1 className="text-3xl font-bold mb-8">
                    Order Details
                </h1>

                {
                    order.product_info.map((product, index) => (

                        <div
                            key={index}
                            className="flex gap-5 border-b pb-5 mb-5"
                        >

                            <img
                                src={product.image?.startsWith('http')
                                    ? product.image
                                    : `https://monsta-backend-kn4h.onrender.com/uploads/products/${product.image}`}
                                alt={product.title}
                                className="w-32 h-32 object-cover rounded-lg border"
                            />

                            <div className="flex-1">

                                <h2 className="text-2xl font-semibold">
                                    {product.title}
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    {product.category}
                                </p>

                                <p className="mt-3">
                                    Quantity : <b>{product.quantity}</b>
                                </p>

                                <p>
                                    Price : <b>₹ {product.newPrice}</b>
                                </p>

                                <p>
                                    Total : <b>₹ {product.newPrice * product.quantity}</b>
                                </p>

                            </div>

                        </div>

                    ))
                }

                <div className="mt-8 border-t pt-6 space-y-3">

                    <p>
                        <b>Order Number :</b> {order.order_number}
                    </p>

                    <p>
                        <b>Payment ID :</b> {order.payment_id}
                    </p>

                    <p>
                        <b>Order ID :</b> {order.order_id}
                    </p>

                    <p>
                        <b>Status :</b> {order.order_status}
                    </p>

                    <p>
                        <b>Total Amount :</b> ₹ {order.net_amount}
                    </p>

                    <p>
                        <b>Order Date :</b>{" "}
                        {new Date(order.created_at).toLocaleDateString()}
                    </p>

                </div>

            </div>

        </div>

    );

}
