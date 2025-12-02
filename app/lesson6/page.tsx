// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 6 : 🔐 ความปลอดภัยของเครือข่าย (Network Security)
      </h1>
      
      <p className="text-gray-600 mb-6">
      บทเรียนนี้มุ่งเน้นความรู้เกี่ยวกับภัยคุกคามด้านเครือข่ายและวิธีการป้องกันทั้งในระดับอุปกรณ์และระดับระบบ เพื่อให้เครือข่ายมีความปลอดภัยและเสถียร
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>แนวคิดพื้นฐานด้าน Network Security</li>
        <li>การทำงานของ Firewall และการกำหนด Rule</li>
        <li>การป้องกันภัยคุกคาม เช่น Malware, Phishing, DoS</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** บทเรียนนี้จะมีการทดลองตั้งค่า Firewall เบื้องต้นบน Router/Switch รวมถึงการทดสอบการเข้ารหัสข้อมูลผ่าน VPN
      </div>
    </div>
  );
}