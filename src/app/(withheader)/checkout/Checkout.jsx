'use client'

import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaGreaterThan } from "react-icons/fa";
import { toast } from "react-toastify";
import Cookies from 'js-cookie'
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";
import { useRouter } from "next/navigation";



const Checkout = () => {
    const [showShipping, setShowShipping] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [orderLoading, setOrderLoading] = useState(false);
    const [userProfile, setUserProfile] = useState({});
    const { error, isLoading, Razorpay } = useRazorpay();

    const router = useRouter();

    useEffect(() => {
        const oldCart = JSON.parse(localStorage.getItem('cart')) || [];
        console.log("CHECKOUT DATA =>", oldCart);
        setCartItems(oldCart);
    }, []);


    const subtotal = cartItems.reduce((total, item) => {
        return total + Number(item.newPrice || 0) * Number(item.quantity || 1)
    }, 0)

    const placeOrder = (event) => {
        console.log("PLACE ORDER CLICKED");
        event.preventDefault();

        var billing_address = {
            name: event.target.billing_name.value,
            email: event.target.billing_email.value,
            mobile_number: event.target.billing_mobile_number.value,
            address: event.target.billing_address.value,
            country: event.target.billing_country.value,
            state: event.target.billing_state.value,
            city: event.target.billing_city.value,
        }

        if (showShipping) {
            var shipping_address = {
                name: event.target.shipping_name.value,
                email: event.target.shipping_email.value,
                mobile_number: event.target.shipping_mobile_number.value,
                address: event.target.shipping_address.value,
                country: event.target.shipping_country.value,
                state: event.target.shipping_state.value,
                city: event.target.shipping_city.value,
            }
        } else {
            var shipping_address = billing_address
        }

        const isValidMobileNumber = (mobileNumber) => /^\d{10}$/.test(String(mobileNumber).trim());
        const hasCompleteAddress = (address) => (
            address.name?.trim() &&
            address.email?.trim() &&
            address.mobile_number?.trim() &&
            address.address?.trim() &&
            address.country?.trim() &&
            address.state?.trim() &&
            address.city?.trim()
        );

        if (cartItems.length === 0) {
            toast.error('Your cart is empty. Add a product before placing an order.');
            return;
        }

        if (!hasCompleteAddress(billing_address)) {
            toast.error('Please complete all billing address fields.');
            return;
        }

        if (!isValidMobileNumber(event.target.mobile_number.value) || !isValidMobileNumber(billing_address.mobile_number)) {
            toast.error('Please enter valid 10-digit mobile numbers.');
            return;
        }

        if (showShipping && (!hasCompleteAddress(shipping_address) || !isValidMobileNumber(shipping_address.mobile_number))) {
            toast.error('Please complete the shipping address with a valid 10-digit mobile number.');
            return;
        }

        setOrderLoading(true);

        console.log("DATA SENDING", {
            name: event.target.name?.value,
            mobile_number: event.target.mobile_number?.value,
            billing_name: event.target.billing_name?.value,
        });

        console.log(cartItems);
        axios.post(`${process.env.NEXT_PUBLIC_API_URL}checkout/place-order`, {
            name: event.target.name.value,
            mobile_number: event.target.mobile_number.value,
            total_amount: subtotal,
            discount_amount: 0,
            net_amount: subtotal,
            order_note: event.target.order_notes.value,
            product_info: cartItems,
            billing_address: billing_address,
            shipping_address: shipping_address,
        }, {
            headers: {
                Authorization: `Bearer ${Cookies.get('user_login')}`
            }
        })
            .then((result) => {
                setOrderLoading(false);

                if (result.data._status) {
                    handlePayment(result.data._data)
                } else {
                    toast.error(result.data._message);
                }
            })

            .catch((error) => {
                setOrderLoading(false);

                console.log("API ERROR =>", error);
                console.log("API RESPONSE =>", error.response);

                toast.error('Something went wrong !!')
            })
    }


    useEffect(() => {
        axios.post(`${process.env.NEXT_PUBLIC_API_URL}user/view-profile`, {}, {
            headers: {
                Authorization: `Bearer ${Cookies.get('user_login')}`
            }
        })
            .then((result) => {
                if (result.data._status) {
                    console.log(result.data._data);
                    setUserProfile(result.data._data);
                }
                else {
                    setUserProfile('');
                }
            })

            .catch(() => {
                toast.error('Something went wrong');
            })
    }, []);


    const handlePayment = (orderInfo) => {
        console.log("RAZORPAY KEY =>", process.env.NEXT_PUBLIC_razorpay_key_id);
        console.log("ORDER INFO =>", orderInfo);

        const options = {
            key: process.env.NEXT_PUBLIC_razorpay_key_id,
            amount: orderInfo.net_amount * 100, // Amount in paise
            currency: "INR",
            name: "Demo Company",
            description: "Test Transaction",
            order_id: orderInfo.order_id, // Generate order_id on server
            handler: (response) => {
                console.log(response);
                orderStatusChange(response.razorpay_payment_id, response.razorpay_order_id);
                // toast.success("Payment Successful!");
            },
            prefill: {
                name: userProfile.name,
                email: userProfile.email,
                contact: userProfile.mobile_number,
            },
            theme: {
                color: "#F37254",
            },
        };

        const razorpayInstance = new Razorpay(options);

        razorpayInstance.on("payment.failed", function (response) {
            // toast.error('Payment Failed !!');
            console.log(response);
            // orderStatusChange(response.error.metadata.payment_id, response.error.metadata.order_id )
            // alert(response.error.code);
            // alert(response.error.description);
            // alert(response.error.source);
            // alert(response.error.step);
            // alert(response.error.reason);
            // alert(response.error.metadata.order_id);
            // alert(response.error.metadata.payment_id);
        });

        razorpayInstance.open();

    };

    var orderStatusChange = (payment_id, order_id) => {
        axios.post(`${process.env.NEXT_PUBLIC_API_URL}checkout/order-status`, {
            payment_id: payment_id,
            order_id: order_id,
        }, {
            headers: {
                Authorization: `Bearer ${Cookies.get('user_login')}`
            }
        })
            .then((result) => {

                if (result.data._status) {

                    if (result.data._payment_status) {

                        toast.success(result.data._message);

                        localStorage.removeItem("cart");

                        router.push("/thankyou");

                    } else {

                        toast.error(result.data._message);

                    }

                } else {

                    toast.error(result.data._message);

                }

            })

            .catch((error) => {

                console.log("API ERROR =>", error);
                console.log("API RESPONSE =>", error.response);

                toast.error('Something went wrong !!')
            })
    }

    return (
        <>
            <div>
                <div className="text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8">
                    <p className="text-4xl font-medium text-[#242424]">
                        Checkout
                    </p>

                    <div className="flex justify-center items-center gap-2 pt-3">
                        <p className="hover:text-[#c09578] cursor-pointer">
                            Home
                        </p>

                        <FaGreaterThan size={10} className="mt-1" />

                        <p className="text-[#c09578]">
                            Checkout
                        </p>
                    </div>
                </div>

                <form onSubmit={placeOrder}>
                    <div className="w-[84%] mx-auto mt-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                            <div className="lg:col-span-7">


                                <div className="bg-black text-white px-4 py-3 font-semibold uppercase">
                                    Billing Details
                                </div>

                                <div className="mt-5">

                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="font-medium">
                                                Name*
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                defaultValue={userProfile.name}
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="font-medium">
                                                Mobile Number*
                                            </label>

                                            <input
                                                type="text"
                                                name="mobile_number"
                                                defaultValue={userProfile.mobile_number}
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5 mt-5">
                                        <div>
                                            <label className="font-medium">
                                                Billing Name*
                                            </label>

                                            <input
                                                type="text"
                                                name="billing_name"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="font-medium">
                                                Billing Email*
                                            </label>

                                            <input
                                                type="email"
                                                name="billing_email"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-5">
                                        <label className="font-medium">
                                            Billing Mobile Number*
                                        </label>

                                        <input
                                            type="text"
                                            name="billing_mobile_number"
                                            className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                        />
                                    </div>

                                    <div className="mt-5">
                                        <label className="font-medium">
                                            Billing Address*
                                        </label>

                                        <input
                                            type="text"
                                            name="billing_address"
                                            className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                        />
                                    </div>

                                    <div className="mt-5">
                                        <label className="font-medium">
                                            Country*
                                        </label>

                                        <select type="text" name="billing_country" className="w-full border border-gray-300 p-3 mt-2 outline-none">
                                            <option>Select Country</option>
                                            <option>India</option>
                                        </select>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5 mt-5">
                                        <div>
                                            <label className="font-medium">
                                                State*
                                            </label>

                                            <input
                                                type="text"
                                                name="billing_state"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="font-medium">
                                                City*
                                            </label>

                                            <input
                                                type="text"
                                                name="billing_city"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>


                                <div className="flex items-center gap-3 mt-10">
                                    <input
                                        type="checkbox"
                                        checked={showShipping}
                                        onChange={() =>
                                            setShowShipping(!showShipping)
                                        }
                                        className="h-5 w-5"
                                    />

                                    <div className="bg-black text-white px-4 py-2 font-semibold">
                                        Ship To A Different Address?
                                    </div>
                                </div>


                                {showShipping && (
                                    <div className="mt-8">

                                        <div className="grid md:grid-cols-2 gap-5">
                                            <div>
                                                <label className="font-medium">
                                                    Shipping Name*
                                                </label>

                                                <input
                                                    type="text"
                                                    name="shipping_name"
                                                    className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="font-medium">
                                                    Shipping Email*
                                                </label>

                                                <input
                                                    type="email"
                                                    name="shipping_email"
                                                    className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-5">
                                            <label className="font-medium">
                                                Shipping Mobile Number*
                                            </label>

                                            <input
                                                type="text"
                                                name="shipping_mobile_number"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>

                                        <div className="mt-5">
                                            <label className="font-medium">
                                                Shipping Address*
                                            </label>

                                            <input
                                                type="text"
                                                name="shipping_address"
                                                className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                            />
                                        </div>

                                        <div className="mt-5">
                                            <label className="font-medium">
                                                Country*
                                            </label>

                                            <select name="shipping_country" className="w-full border border-gray-300 p-3 mt-2 outline-none">
                                                <option>Select Country</option>
                                                <option>India</option>
                                            </select>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-5 mt-5">
                                            <div>
                                                <label className="font-medium">
                                                    State*
                                                </label>

                                                <input
                                                    type="text"
                                                    name="shipping_state"
                                                    className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="font-medium">
                                                    City*
                                                </label>

                                                <input
                                                    type="text"
                                                    name="shipping_city"
                                                    className="w-full border border-gray-300 p-3 mt-2 outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}


                                <div className="mt-10">
                                    <label className="font-medium">
                                        Order Notes
                                    </label>

                                    <textarea
                                        rows="5"
                                        name="order_notes"
                                        placeholder="Notes about your order..."
                                        className="w-full border border-gray-300 p-3 mt-2 outline-none resize-none"
                                    />
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="bg-black text-white px-4 py-3 font-semibold uppercase">
                                    Your Order
                                </div>


                                <table className="w-full mt-4">
                                    <thead>
                                        <tr className="border-b border-gray-300 bg-gray-50">
                                            <th className="py-4 text-left font-semibold">
                                                Product
                                            </th>

                                            <th className="py-4 text-center font-semibold">
                                                Qty
                                            </th>

                                            <th className="py-4 text-right font-semibold">
                                                Total
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            cartItems.map((v) => (
                                                <tr
                                                    key={v.id}
                                                    className="border-b border-gray-300"
                                                >
                                                    <td className="py-6">
                                                        {v.category}
                                                    </td>

                                                    <td className="py-6 text-center">
                                                        {v.quantity}
                                                    </td>

                                                    <td className="py-6 text-right">
                                                        Rs. {(Number(v.newPrice) * Number(v.quantity)).toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))
                                        }

                                        <tr className="border-b border-gray-300">
                                            <td className="py-5 font-semibold">
                                                Cart Subtotal
                                            </td>

                                            <td></td>

                                            <td className="py-5 text-right font-semibold">
                                                Rs. {subtotal.toLocaleString()}
                                            </td>
                                        </tr>

                                        <tr className="border-b border-gray-300">
                                            <td className="py-5 font-semibold">
                                                Discount (-)
                                            </td>

                                            <td></td>

                                            <td className="py-5 text-right">
                                                Rs. 0
                                            </td>
                                        </tr>

                                        <tr>
                                            <td className="py-5 font-bold text-lg">
                                                Order Total
                                            </td>

                                            <td></td>

                                            <td className="py-5 text-right font-bold text-lg">
                                                Rs. {subtotal.toLocaleString()}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>

                                <button className="mt-5 bg-[#c09578] hover:bg-[#b18467] text-white px-8 py-3 transition" disabled={orderLoading ? 'disabled' : ''}>
                                    {orderLoading ? 'Loading...' : 'PLACE ORDER'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
                <div className=' border-b border-gray-300 pt-9'></div>

            </div>
        </>
    );
};

export default Checkout;
























