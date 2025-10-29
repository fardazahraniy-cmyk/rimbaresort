"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/navbar"; 
import Image from "next/image";

export default function CheckoutPage() {
  const searchParams = useSearchParams();

  const [room, setRoom] = useState({ name: "", type: "", price: 0, img: "" });
  const [step, setStep] = useState(1); // 1: form, 2: pilih pembayaran, 3: ringkasan
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false); // untuk loading API
  const [midtransResult, setMidtransResult] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    checkIn: "",
    checkOut: "",
  });

  useEffect(() => {
    const name = searchParams.get("name") || "";
    const type = searchParams.get("type") || "";
    const price = Number(searchParams.get("price")) || 0;
    const img = searchParams.get("img") || "";
    setRoom({ name, type, price, img });
  }, [searchParams]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleStep1Submit = () => {
    if (!form.fullName || !form.email || !form.checkIn || !form.checkOut) {
      alert("Please fill all fields");
      return;
    }
    setStep(2);
  };

  const handleStep2Submit = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    if (paymentMethod === "GoPay") {
      setLoading(true);
      try {
        const orderId = `ROOM-${Date.now()}`; // generate ID unik sederhana
        const res = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: room.price, orderId }),
        });

        const data = await res.json();
        setMidtransResult(data);
        setStep(3);
      } catch (err) {
        console.error(err);
        alert("Payment error. Check console.");
      } finally {
        setLoading(false);
      }
    } else {
      // untuk metode lain bisa ditambahkan nanti
      setStep(3);
    }
  };

  const handleFinish = () => {
    alert(`Booking complete for ${form.fullName}!`);
  };

  return (
    <div className="bg-yellow-50 min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-6 text-amber-900 text-center">Checkout</h1>

        {/* Ringkasan kamar */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row gap-6 mb-8">
          {room.img && (
            <div className="relative w-full md:w-1/3 h-48 md:h-40">
              <Image src={room.img} alt={room.name} fill className="object-cover rounded-lg" unoptimized />
            </div>
          )}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{room.name}</h2>
              <p className="text-gray-700 mt-1">Type: {room.type}</p>
              <p className="text-gray-700 mt-1">Price: IDR {Number(room.price).toLocaleString()}/night</p>
            </div>
          </div>
        </div>

        {/* STEP 1: Form pemesan */}
        {step === 1 && (
          <form className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
            <h3 className="text-xl font-semibold mb-2 text-amber-900">Enter Your Details</h3>

            <input type="text" name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" />

            <div className="flex flex-col md:flex-row gap-4">
              <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 flex-1" />
              <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 flex-1" />
            </div>

            <button type="button" onClick={handleStep1Submit} className="mt-4 bg-amber-400 text-amber-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-amber-500 transition">
              Pay Now
            </button>
          </form>
        )}

        {/* STEP 2: Pilih metode pembayaran */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
            <h3 className="text-xl font-semibold mb-2 text-amber-900">Select Payment Method</h3>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value="">-- Choose Payment --</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="OVO">OVO</option>
              <option value="GoPay">GoPay</option>
            </select>

            <div className="flex gap-4 mt-4">
              <button type="button" onClick={() => setStep(1)} className="bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-400 transition">
                Back
              </button>
              <button type="button" onClick={handleStep2Submit} className="bg-amber-400 text-amber-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-amber-500 transition" disabled={loading}>
                {loading ? "Processing..." : "Confirm Payment"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Ringkasan pembayaran */}
        {step === 3 && (
          <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h3 className="text-xl font-semibold mb-2 text-amber-900">Payment Summary</h3>
            <p>Name: {form.fullName}</p>
            <p>Email: {form.email}</p>
            <p>Room: {room.name}</p>
            <p>Type: {room.type}</p>
            <p>Total: IDR {Number(room.price).toLocaleString()}</p>
            <p>Payment Method: {paymentMethod}</p>

            {midtransResult && paymentMethod === "GoPay" && (
              <div className="mt-4 p-4 bg-green-100 rounded">
                <p>GoPay Payment Link:</p>
                <a href={midtransResult.actions?.[0]?.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  {midtransResult.actions?.[0]?.url}
                </a>
              </div>
            )}

            <div className="flex gap-4 mt-4">
              <button onClick={() => setStep(2)} className="bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-400 transition">
                Back
              </button>
              <button onClick={handleFinish} className="bg-amber-400 text-amber-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-amber-500 transition">
                Finish Booking
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
