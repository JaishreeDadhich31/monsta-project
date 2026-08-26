'use client';

import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";

export default function ThankYou() {

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-10 text-center">

                <FaCheckCircle
                    size={90}
                    className="mx-auto text-green-500"
                />

                <h1 className="text-4xl font-bold text-gray-800 mt-6">
                    Thank You!
                </h1>

                <p className="text-lg text-gray-600 mt-4">
                    Your order has been placed successfully.
                </p>

                <p className="text-gray-500 mt-2">
                    We have received your payment and your order is now being processed.
                </p>

                <div className="bg-green-50 border border-green-200 rounded-xl p-5 mt-8">

                    <p className="text-green-700 font-semibold text-lg">
                        ✓ Payment Completed Successfully
                    </p>

                    <p className="text-green-600 text-sm mt-2">
                        Thank you for shopping with us. You can track your order anytime from your account.
                    </p>

                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

                    <Link
                        href="/my-orders"
                        className="bg-[#c09578] hover:bg-[#ad8368] text-white px-8 py-3 rounded-lg transition-all duration-300 text-center"
                    >
                        View My Orders
                    </Link>

                    <Link
                        href="/"
                        className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-lg transition-all duration-300 text-center"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>

        </div>
    );
}