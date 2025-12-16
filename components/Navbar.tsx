// components/Navbar.tsx
import Link from 'next/link';

const lessons = [
  { name: 'หน้าแรก', path: '/' },
  { name: 'บทที่ 1', path: '/lesson1' },
  { name: 'บทที่ 2', path: '/lesson2' },
  { name: 'บทที่ 3', path: '/lesson3' },
  { name: 'บทที่ 4', path: '/lesson4' },
  { name: 'บทที่ 5', path: '/lesson5' },
  { name: 'บทที่ 6', path: '/lesson6' },
  { name: 'บทที่ 7', path: '/lesson7' },
  { name: 'บวกเลข', path: '/sum' },
  { name: 'คำนวณเกรด', path: '/grade' },
  { name: 'การสื่อสารข้อมูล', path: '/lesson8/communication' },
  { name: 'แบบฝึกหัด IP Address', path: '/lesson8/ip' },
];

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-blue-600">
              BSCCT604
            </Link>
          </div>

          {/* เมนูนำทาง (แถวเดียว เลื่อนได้) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4 whitespace-nowrap overflow-x-auto">
              {lessons.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className="px-3 py-2 whitespace-nowrap rounded-md text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition duration-150"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <span className="text-sm text-gray-500">Menu</span>
          </div>

        </div>
      </div>
    </nav>
  );
}
