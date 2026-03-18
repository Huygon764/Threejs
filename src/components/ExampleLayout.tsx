"use client";

import Link from "next/link";
import { Leva } from "leva";
import { ReactNode } from "react";

interface ExampleLayoutProps {
  title: string;
  children: ReactNode;
}

// Layout wrapper cho mỗi example: hiển thị title, back button, Leva panel
export default function ExampleLayout({ title, children }: ExampleLayoutProps) {
  return (
    <div className="h-screen w-screen flex flex-col bg-black">
      <header className="flex items-center gap-4 p-4 bg-gray-900 text-white z-10">
        <Link
          href="/"
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm"
        >
          Back
        </Link>
        <h1 className="text-lg font-bold">{title}</h1>
      </header>
      <div className="flex-1 relative">
        <Leva collapsed={false} />
        {children}
      </div>
    </div>
  );
}
