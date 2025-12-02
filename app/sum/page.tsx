"use client";
import { useState } from "react";

export default function SumPage() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const sum = Number(a) + Number(b);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200 p-8">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-purple-700">
          บวกเลข
        </h1>

        <div className="flex flex-col space-y-4">
          <input
            type="number"
            className="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="ตัวเลขที่ 1"
            value={a}
            onChange={(e) => setA(e.target.value)}
          />

          <input
            type="number"
            className="border border-purple-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="ตัวเลขที่ 2"
            value={b}
            onChange={(e) => setB(e.target.value)}
          />
        </div>

        <div className="mt-6 text-center text-2xl font-semibold text-purple-800">
          ผลลัพธ์: <span className="text-3xl font-bold">{sum}</span>
        </div>

        <button
          onClick={() => { setA(""); setB(""); }}
          className="mt-6 w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors"
        >
          รีเซ็ต
        </button>
      </div>
    </div>
  );
}
