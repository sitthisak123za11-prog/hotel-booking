import React, { useState } from "react";
import RoomList from "./components/RoomList";
import BookingForm from "./components/BookingForm";

function App() {
  const [rooms, setRooms] = useState([
    { id: 1, type: "Standard", price: 1500, available: true },
    { id: 2, type: "Deluxe", price: 2500, available: true },
    { id: 3, type: "Suite", price: 4000, available: true },
  ]);

  const handleBooking = (id) => {
    setRooms(
      rooms.map((room) =>
        room.id === id ? { ...room, available: false } : room
      )
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">ระบบจองห้องพัก</h1>
      <RoomList rooms={rooms} onBook={handleBooking} />
      <BookingForm />
    </div>
  );
}

export default App;