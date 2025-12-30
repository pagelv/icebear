import React from 'react';
import { Room } from '../types';
import { Button } from './Button';

interface RoomCardProps {
  room: Room;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <div className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-stone-100 overflow-hidden flex flex-col h-full">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 sepia-warm"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <span className="text-white font-serif text-xl">{room.name}</span>
        </div>
        <div className="absolute top-4 right-4 bg-vintage-paper/90 px-3 py-1 font-serif text-tropical-teal border border-tropical-teal shadow-sm">
          ${room.price} <span className="text-xs font-sans text-dark-wood">/ Night</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1 bg-vintage-paper">
        <p className="text-dark-wood/80 font-sans text-sm mb-6 flex-1 leading-relaxed">
          {room.description}
        </p>
        
        <div className="mb-6">
          <h4 className="font-serif text-xs uppercase tracking-widest text-terracotta mb-3 border-b border-terracotta/20 pb-1 inline-block">Authentic Details</h4>
          <div className="flex flex-wrap gap-2">
            {room.amenities.map(amenity => (
              <span key={amenity} className="text-xs bg-white text-stone-600 px-2 py-1 border border-stone-200 shadow-sm">
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <Button fullWidth variant="primary">
          Check Availability
        </Button>
      </div>
    </div>
  );
};