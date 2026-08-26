"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaTimes } from "react-icons/fa";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const loadWishlist = () => {
      const data = JSON.parse(localStorage.getItem("wishlist")) || [];
      setWishlist(data);
    };

    loadWishlist();
    window.addEventListener("wishlistUpdated", loadWishlist);
    window.addEventListener("storage", loadWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", loadWishlist);
      window.removeEventListener("storage", loadWishlist);
    };
  }, []);

  const removeWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  const formatPrice = (price) => Number(String(price || 0).replace(/,/g, "")).toLocaleString();

  return (
    <>
      <section className="pb-14">
      <div className="w-[83%] mx-auto border-b border-gray-300 py-10 text-center">
        <h1 className="text-4xl font-serif font-bold text-[#242424]">My Wishlist</h1>
        <p className="mt-3 text-sm text-gray-600">Home <span className="mx-2 text-[#c89a74]">&gt;</span> My Wishlist</p>
      </div>

      <div className="w-[83%] mx-auto pt-11">
        {wishlist.length === 0 ? (
          <div className="mx-auto flex min-h-[360px] max-w-md flex-col items-center justify-center text-center">
            <div className="relative mb-7 flex h-36 w-36 items-center justify-center rounded-[42%] bg-[#faf7f4] rotate-[-8deg]">
              <div className="flex h-24 w-20 rotate-[8deg] flex-col justify-between rounded-xl border-2 border-[#505a61] bg-white p-4 shadow-sm">
                <span className="h-1.5 w-11 rounded-full bg-[#505a61]" />
                <span className="h-1.5 w-11 rounded-full bg-[#505a61]" />
                <span className="h-1.5 w-11 rounded-full bg-[#505a61]" />
                <span className="h-1.5 w-8 rounded-full bg-[#505a61]" />
              </div>
              <FaRegHeart className="absolute -bottom-2 -right-1 rotate-[8deg] bg-[#faf7f4] p-1 text-4xl text-[#c89a74]" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#242424]">Your wishlist is empty</h2>
            <p className="mt-3 text-gray-600">Save the pieces you love and they will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-gray-200">
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead className="border-b-2 border-[#c89a74] bg-[#faf9f8] font-serif text-[#242424]">
                <tr>
                  <th className="w-24 px-6 py-4 text-center">Delete</th>
                  <th className="px-6 py-4">Image</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Price</th>
                </tr>
              </thead>
              <tbody>
                {wishlist.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 last:border-b-0">
                    <td className="px-6 py-5 text-center">
                      <button onClick={() => removeWishlist(item.id)} aria-label={`Remove ${item.title} from wishlist`} className="text-lg text-[#c89a74] transition-colors hover:text-[#242424]">
                        <FaTimes />
                      </button>
                    </td>
                    <td className="px-6 py-3">
                      <img src={item.image} alt={item.title} className="h-28 w-40 object-cover" />
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-medium text-[#242424]">{item.title}</p>
                      <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="mr-2 text-sm text-gray-500 line-through">Rs. {formatPrice(item.oldPrice)}</span>
                      <span className="font-semibold text-[#c89a74]">Rs. {formatPrice(item.newPrice)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      </section>

      <div className="w-full border-b border-gray-300" />
    </>
  );
}
