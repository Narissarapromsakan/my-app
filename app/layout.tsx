// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar'; // สมมติว่าใช้ alias @/components

export const metadata: Metadata = {
  title: 'BSCC T604 - การบริหารเครือข่ายคอมพิวเตอร์',
  description: '7 บทเรียนสำหรับวิชา Computer Network Administration',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
        {/* สามารถเพิ่ม Footer ได้ที่นี่ */}
      </body>
    </html>
  );
}