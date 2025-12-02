"use client"; 
import { useState } from "react";

export default function GradePage() {
  const [score, setScore] = useState("");
  const n = Number(score);

  let grade = "";
  if (n >= 80) grade = "A";
  else if (n >= 75) grade = "B+";
  else if (n >= 70) grade = "B";
  else if (n >= 65) grade = "C+";
  else if (n >= 60) grade = "C";
  else if (n >= 55) grade = "D+";
  else if (n >= 50) grade = "D";
  else grade = "F";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-100 to-teal-200 p-8">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-teal-700">
          คำนวณเกรด
        </h1>

        <input
          type="number"
          className="w-full border border-teal-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
          placeholder="กรอกคะแนน"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <div className="mt-6 text-center text-2xl font-semibold text-teal-800">
          เกรด: <span className="text-3xl font-bold">{score ? grade : "-"}</span>
        </div>

        <button
          onClick={() => setScore("")}
          className="mt-6 w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition-colors"
        >
          รีเซ็ต
        </button>
      </div>
    </div>
  );
}
