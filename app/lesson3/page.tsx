// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 3: ⚙️ การจัดการอุปกรณ์หลักและ VLAN
      </h1>
      
      <p className="text-gray-600 mb-6">
      บทเรียนนี้เน้นการกำหนดค่าอุปกรณ์สวิตช์และการแบ่งเครือข่ายย่อยทางตรรกะ เพื่อเพิ่มประสิทธิภาพและความมั่นคงปลอดภัยภายใน LAN
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>การตั้งค่าพื้นฐานและโหมดการทำงานของ Switch</li>
        <li>การกำหนดค่าและจัดการ VLAN และ Trunking</li>
        <li>การติดตั้งและบริหารจัดการบริการ DHCP และ DNS</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** การฝึกปฏิบัติในบทเรียนนี้ เน้นการใช้ Command Line Interface (CLI) ในการกำหนดค่า Switch และการทดสอบการสื่อสารระหว่าง VLAN
      </div>
    </div>
  );
}