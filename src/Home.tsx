// Home.tsx
import React from "react";
import { Collapse } from "antd";
import { Link } from "react-router-dom";

const { Panel } = Collapse;

const Home = () => {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-[#154871] mb-6">
        📘 Hướng dẫn sử dụng thiết bị
      </h1>

      {/* Grid menu */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bác sĩ */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            Bác sĩ
          </div>
          <div className="p-4">
            <Link
              to="/doctor1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💊 Hướng dẫn kê nhanh y lệnh thuốc TỜ ĐIỀU TRỊ
            </Link>
          </div>
        </div>

        {/* Điều dưỡng */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            Điều dưỡng
          </div>
          <div className="p-4">
            <Link
              to="/nurse1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💉 Hướng dẫn trả vỏ thuốc
            </Link>
          </div>
        </div>

        {/* Khoa Dược */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            Khoa Dược và Vật tư
          </div>
          <div className="p-4">
            <Link
              to="/pharmacy-department1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💉 Hướng dẫn ký số dược
            </Link>
          </div>
        </div>

        {/* KHTH */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            KHTH
          </div>
          <div className="p-4">
            <Link
              to="khth1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💉 KHTH
            </Link>
          </div>
        </div>

        {/* KHTH */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            PACS
          </div>
          <div className="p-4">
            <Link
              to="pacs1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💉 PACS
            </Link>
          </div>
        </div>

        {/* KHTH */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-[#154871] text-white px-4 py-2 font-medium">
            Tài chính kế toán
          </div>
          <div className="p-4">
            <Link
              to="accounting1"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              💉 Các bước nhập chi phí cũ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
