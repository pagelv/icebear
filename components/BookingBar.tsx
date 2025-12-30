import React, { useState } from 'react';
import { Button } from './Button';

export const BookingBar: React.FC = () => {
  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm text-dark-wood shadow-md border-b-4 border-terracotta">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="hidden md:block">
            <span className="font-serif text-xl tracking-widest text-tropical-teal font-bold">RESERVE YOUR STAY</span>
          </div>

          <div className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:flex-initial">
              <label className="block text-xs text-tropical-teal uppercase tracking-wider mb-1">Check In</label>
              <input 
                type="date" 
                className="w-full bg-vintage-paper border border-stone-300 text-dark-wood px-3 py-2 text-sm focus:border-tropical-teal focus:outline-none font-sans"
              />
            </div>
            <div className="flex-1 md:flex-initial">
              <label className="block text-xs text-tropical-teal uppercase tracking-wider mb-1">Check Out</label>
              <input 
                type="date" 
                className="w-full bg-vintage-paper border border-stone-300 text-dark-wood px-3 py-2 text-sm focus:border-tropical-teal focus:outline-none font-sans"
              />
            </div>
            <div className="w-24">
              <label className="block text-xs text-tropical-teal uppercase tracking-wider mb-1">Guests</label>
              <select 
                className="w-full bg-vintage-paper border border-stone-300 text-dark-wood px-3 py-2 text-sm focus:border-tropical-teal focus:outline-none font-sans"
                defaultValue="2"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
            <div className="w-full md:w-auto mt-4 md:mt-0">
               <Button variant="secondary" fullWidth className="md:h-[58px] mt-auto">Check Availability</Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};