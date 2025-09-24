import React, { useState } from "react";

const BookingForm = () => {
  const [name, setName] = useState("");
  const [days, setDays] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`คุณ ${name} จองห้องพัก ${days} วันเรียบร้อยแล้ว ✅`);
    setName("");
    setDays(1);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <h2 className="text-xl font-semibold mb-2">กรอกข้อมูลการจอง</h2>
      <input
        type="text"
        placeholder="ชื่อผู้จอง"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded mb-2 block w-full"
        required
      />
      <input
        type="number"
        min="1"
        value={days}
        onChange={(e) => setDays(e.target.value)}
        className="border p-2 rounded mb-2 block w-full"
        required
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        ยืนยันการจอง
      </button>
    </form>
  );
};

export default BookingForm;