import React from "react";

const RoomList = ({ rooms, onBook }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">ห้องที่มีให้จอง</h2>
      <ul>
        {rooms.map((room) => (
          <li key={room.id} className="mb-3">
            <span>
              {room.type} - {room.price} บาท
            </span>
            {room.available ? (
              <button
                className="ml-4 px-3 py-1 bg-green-500 text-white rounded"
                onClick={() => onBook(room.id)}
              >
                จองเลย
              </button>
            ) : (
              <span className="ml-4 text-red-500">ไม่ว่างแล้ว</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RoomList;