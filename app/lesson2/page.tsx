// app/lesson1/page.tsx
export default function Lesson2Page() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      
      <h1 className="text-3xl font-extrabold text-blue-800 mb-4">
        บทที่ 2: 🔌 การกำหนดที่อยู่และการเชื่อมต่อ (Addressing and Connectivity)
      </h1>
      
      <p className="text-gray-600 mb-6">
       บทเรียนนี้เน้นทักษะการคำนวณและการวางแผนที่อยู่ เพื่อให้สามารถบริหารจัดการและจัดสรรทรัพยากร IP ได้อย่างมีประสิทธิภาพ
      </p>

      <h2 className="text-2xl font-semibold text-gray-700 mt-6 mb-3 border-b pb-2">
        หัวข้อสำคัญ
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
        <li>การทำความเข้าใจโครงสร้างและคลาสของ IPv4 และ IPv6</li>
        <li>ทักษะการคำนวณ Subnetting และ VLSM</li>
        <li>การทำงานของโปรโตคอล ARP (Address Resolution Protocol)</li>
      </ul>

      <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
        **หมายเหตุ:** การฝึกปฏิบัติในบทเรียนนี้ เน้นการคำนวณ IP และการกำหนดค่า IP Address, Subnet Mask และ Gateway บนเครื่องคอมพิวเตอร์จริงหรือจำลอง
      </div>
    </div>
  );
}