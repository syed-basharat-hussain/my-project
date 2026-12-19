import React from 'react';
const roomsData = [
  {
    id: 1,
    name: 'Standard Single Room',
    price: 6500,
    guests: 1,
    beds: '1 Single Bed',
    description: 'Comfortable room for solo travelers.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  },
  {
    id: 2,
    name: 'Deluxe Double Room',
    price: 9500,
    guests: 2,
    beds: '1 King Bed',
    description: 'Spacious room with modern interior.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
  },
  {
    id: 3,
    name: 'Executive Suite',
    price: 15000,
    guests: 2,
    beds: '1 King Bed',
    description: 'Luxury suite with living area.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
  },
];

function Rooms() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-amber-900 mb-8">Our Rooms</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomsData.map((room) => (
          <Card key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}

export default Rooms;