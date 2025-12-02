// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 4 : 🌐 บริการเครือข่าย (Network Services)
      </h1>
      
      <p className="text-gray-600 mb-6">
      บทเรียนนี้มุ่งเน้นการทำความเข้าใจการให้บริการบนเครือข่าย เช่น DNS, DHCP, Web Server และ File Server เพื่อให้ผู้เรียนสามารถติดตั้งและดูแลระบบบริการพื้นฐานขององค์กรได้
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>การทำงานและการตั้งค่า DHCP Server</li>
        <li>การทำงานและการตั้งค่า DNS Server</li>
        <li>การติดตั้งและดูแล File Server (แชร์ไฟล์ภายในองค์กร)</li>
        <li>การติดตั้ง Web Server (Apache / Nginx / IIS)</li>
        <li>บริการเสริม เช่น NTP, FTP, Print Server</li>
        <li>การกำหนดสิทธิ์การเข้าถึง (Permission & Sharing)</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** บทเรียนนี้เน้นการปฏิบัติจริงโดยติดตั้งบริการเครือข่ายบนระบบปฏิบัติการ Windows และ Linux รวมถึงทดสอบการเชื่อมต่อในเครือข่าย LAN
      </div>
    </div>
  );
}