// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 5 : 🛠️ การจัดการและดูแลระบบเครือข่าย (Network Administration)
      </h1>
      
      <p className="text-gray-600 mb-6">
      บทเรียนนี้เน้นการบริหารจัดการเครือข่ายในองค์กร เช่น การตรวจสอบระบบ การเก็บ Log การบริหารผู้ใช้ และการสำรองข้อมูลเพื่อให้ระบบทำงานได้อย่างต่อเนื่อง
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>การตรวจสอบสภาพเครือข่ายด้วยเครื่องมือต่าง ๆ (Ping, Traceroute, Netstat)</li>
        <li>การใช้โปรแกรม Monitoring เช่น PRTG / Zabbix</li>
        <li>การจัดการ Log ของอุปกรณ์และเซิร์ฟเวอร์</li>
        <li>การบริหารผู้ใช้งาน (User Management)</li>
        <li>การตั้งค่า Backup และ Restore</li>
        <li>การจัดการทรัพยากรเครือข่าย เช่น IP, Switch Port, Bandwidth</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** ผู้เรียนจะได้ฝึกใช้โปรแกรมตรวจสอบเครือข่ายและทดลองตั้งค่าการสำรองข้อมูลเพื่อป้องกันความเสียหายของระบบ
      </div>
    </div>
  );
}