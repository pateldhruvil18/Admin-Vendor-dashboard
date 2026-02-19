import Navbar from "./Navbar";

export default function Layout({ children }: any) {
  return (
    <div className="h-screen flex flex-col bg-gray-50 font-sans text-gray-900 overflow-hidden">
      <Navbar />

      {/* ================= CONTENT ================= */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
