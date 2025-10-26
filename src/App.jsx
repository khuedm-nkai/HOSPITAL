// App.tsx
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Doctor1 from "./components/doctor/Doctor1";
import Nurse1 from "./components/nurse/Nurse1";
import PharmacyDepartment1 from "./components/pharmacy_department/PharmacyDepartment1";
import KHTH1 from "./components/khth/KHTH1";
import Pacs1 from "./components/pacs/Pacs1";
import Accounting1 from "./components/accounting/Accounting1";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#154871] text-white py-4 shadow-md">
        <div className="max-w-[70%] mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-semibold hover:text-gray-200 transition-colors">
            🏥 Tài liệu Bệnh viện Nhiệt đới Trung ương
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[70%] mx-auto py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctor1" element={<Doctor1 />} />
          <Route path="/nurse1" element={<Nurse1 />} />
          <Route path="/pharmacy-department1" element={<PharmacyDepartment1 />} />
          <Route path="/khth1" element={<KHTH1 />} />
          <Route path="/pacs1" element={<Pacs1 />} />
          <Route path="/accounting1" element={<Accounting1 />} />
        </Routes>
      </main>
    </div>
  );
}
