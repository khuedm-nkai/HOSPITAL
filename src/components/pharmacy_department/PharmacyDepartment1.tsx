import React from "react";
import { FaArrowLeft, FaFilePdf } from "react-icons/fa";
import { Link } from "react-router-dom";

const PharmacyDepartment1 = () => {
  return (
    <div className="w-full h-[calc(100vh-145px)] flex flex-col items-center bg-gray-50">
      {/* Thanh trên cùng */}
      <div className="w-full flex items-center mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <FaArrowLeft className="text-white text-lg" />
          <span>Quay lại</span>
        </Link>

        <div className="flex items-center gap-2 text-gray-700 px-4 py-2 rounded-lg">
          <h1 className="text-[20px] font-bold">Hướng dẫn ký số dược</h1>
        </div>
      </div>
      <div className="w-full flex-1 rounded-lg overflow-hidden shadow-lg border border-gray-200">
        <iframe
          src="https://drive.google.com/file/d/1sWqcKaD_k4ZiNT8yYlG1231PboJP_3PM/preview"
          title="Hướng dẫn ký số dược"
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default PharmacyDepartment1;
