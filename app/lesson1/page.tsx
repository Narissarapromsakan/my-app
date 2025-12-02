// app/lesson1/page.tsx
export default function Lesson1Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 1: 🛠️ พื้นฐานการติดตั้งและกำหนดค่าเครือข่ายเบื้องต้น
      </h1>
      
      <p className="text-gray-600 mb-6">
        บทเรียนนี้เน้นการทำความเข้าใจแนวคิดพื้นฐานและโครงสร้างของเครือข่าย เพื่อให้ผู้เรียนมีรากฐานความรู้เชิงทฤษฎีก่อนเข้าสู่การปฏิบัติ
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>การติดตั้งสายสัญญาณและอุปกรณ์พื้นฐาน (Hub, Switch)</li>
        <li>การกำหนดค่าเบื้องต้นบนระบบปฏิบัติการ (Windows/Linux)</li>
        <li>การตรวจสอบการเชื่อมต่อด้วยคำสั่งพื้นฐาน (ping, tracert)</li>
        <li>การประยุกต์ใช้เครือข่ายในสำนักงานขนาดเล็ก (SOHO)</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
       **หมายเหตุ:** การฝึกปฏิบัติในบทเรียนนี้ เน้นการติดตั้งและเชื่อมต่อทางกายภาพของอุปกรณ์เบื้องต้น รวมถึงการใช้คำสั่งพื้นฐานในระบบปฏิบัติการ
      </div>
    </div>
  );
}