// app/page.tsx
import Link from 'next/link';

// ข้อมูลสำหรับ 7 บทเรียน
const lessons = [
  { id: 1, title: 'บทที่ 1: พื้นฐานการติดตั้งและกำหนดค่าเครือข่ายเบื้องต้น', path: '/lesson1' },
  { id: 2, title: 'บทที่ 2: การกำหนดที่อยู่และการเชื่อมต่อ (Addressing and Connectivity)', path: '/lesson2' },
  { id: 3, title: 'บทที่ 3: การจัดการอุปกรณ์หลักและ VLAN', path: '/lesson3' },
  { id: 4, title: 'บทที่ 4: บริการเครือข่าย (Network Services)', path: '/lesson4' },
  { id: 5, title: 'บทที่ 5: การจัดการและดูแลระบบเครือข่าย (Network Administration)', path: '/lesson5' },
  { id: 6, title: 'บทที่ 6: ความปลอดภัยของเครือข่าย (Network Security)', path: '/lesson6' },
  { id: 7, title: 'บทที่ 7: การแก้ไขปัญหาเครือข่าย (Network Troubleshooting)', path: '/lesson7' },
];

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] p-4 sm:p-8"> {/* min-height เพื่อให้มีพื้นที่ว่างด้านล่าง */}
      
      {/* ส่วนต้อนรับ (Hero Section) */}
      <header className="text-center py-12 bg-blue-600 text-white rounded-xl shadow-xl mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-2">
          BSCCT604
        </h1>
        <h2 className="text-2xl sm:text-3xl font-light">
          การบริหารเครือข่ายคอมพิวเตอร์ (Computer Network Administration)
        </h2>
        <p className="mt-4 text-blue-200 italic">
          หลักสูตร 7 บทเรียนเพื่อศึกษาและฝึกปฏิบัติการบริหารจัดการเครือข่ายอย่างมืออาชีพ
        </p>
      </header>
      
      {/* ส่วนสารบัญบทเรียน */}
      <section>
        <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 pb-2">
          สารบัญหลักสูตร
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={lesson.path}>
              <div className="block p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:ring-2 hover:ring-blue-500 transition duration-300 transform hover:-translate-y-1">
                <span className="text-blue-500 font-semibold text-lg block mb-1">
                  บทที่ {lesson.id}
                </span>
                <p className="text-xl font-bold text-gray-800">
                  {lesson.title}
                </p>
                <span className="mt-3 inline-block text-sm text-blue-600 hover:underline">
                  เริ่มเรียน →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
            {/* เมนูโปรแกรมเพิ่มเติม */}
      <section className="mt-12">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 pb-2">
          เพิ่มเติม
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/sum">
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:ring-2 hover:ring-green-500 transition transform hover:-translate-y-1">
              <p className="text-xl font-bold text-gray-800">โปรแกรมบวกเลข</p>
              <span className="mt-3 inline-block text-sm text-green-600 hover:underline">
                เปิดโปรแกรม →
              </span>
            </div>
          </Link>

          <Link href="/grade">
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:ring-amber-500 transition transform hover:-translate-y-1">
              <p className="text-xl font-bold text-gray-800">โปรแกรมคำนวณเกรด</p>
              <span className="mt-3 inline-block text-sm text-amber-600 hover:underline">
                เปิดโปรแกรม →
              </span>
            </div>
          </Link>
        </div>
      </section>


    </div>
  );
}