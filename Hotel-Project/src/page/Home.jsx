import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Exclusiveoffers from '../components/Exclusiveoffers';

function Home() {

    const rooms = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500",
      title: "Deluxe Ocean View",
      description: "Spacious room with panoramic sea view, king-size bed, and private balcony.",
      price: 299,
      amenities: ["WiFi", "Breakfast", "Mini Bar", "Sea View"],
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500",
      title: "Executive Suite",
      description: "Luxury suite with separate living area, work desk, and city skyline view.",
      price: 459,
      amenities: ["WiFi", "Breakfast", "Jacuzzi", "City View", "VIP Lounge"],
    },
     {
      id: 2,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500",
      title: "Executive Suite",
      description: "Luxury suite with separate living area, work desk, and city skyline view.",
      price: 459,
      amenities: ["WiFi", "Breakfast", "Jacuzzi", "City View", "VIP Lounge"],
    },
  
  ];

  const handleBook = (roomTitle) => {
    alert(`Booking: ${roomTitle}`);
    // You can integrate booking logic here
  };

  return (
    <>
    <Hero/>
    {/* <Card/> */}
       <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Hotel Rooms</h1>
      <div className="flex flex-wrap gap-6 justify-center">
        {rooms.map(room => (
          
        <Card
          key={room.id}
            image={room.image}
            title={room.title}
            description={room.description}
            price={room.price}
            amenities={room.amenities}
            onBook={() => handleBook(room.title)}/>
            
        ))}
      </div>
    </div>
    <Exclusiveoffers/>
    </>
  )
}

export default Home