// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 7 : 🧩 การแก้ไขปัญหาเครือข่าย (Network Troubleshooting)
      </h1>
      
      <p className="text-gray-600 mb-6">
     บทเรียนสุดท้ายเน้นการแก้ไขปัญหาจริงในเครือข่ายโดยอ้างอิงจาก OSI Model และใช้เครื่องมือวิเคราะห์เครือข่าย เพื่อนำไปประยุกต์ใช้ในการทำงานจริง
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>หลักการวิเคราะห์ปัญหาตาม OSI Model</li>
        <li>การแก้ไขปัญหา LAN / WiFi พื้นฐาน</li>
        <li>การปรับปรุงประสิทธิภาพเครือข่าย (Optimization)</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** ผู้เรียนจะได้รับโจทย์สถานการณ์จริงเพื่อฝึกแก้ปัญหา เช่น ใช้งานอินเทอร์เน็ตไม่ได้ แชร์ไฟล์ไม่ได้ หรือ Ping ไม่ผ่าน
      </div>
    </div>
  );
}