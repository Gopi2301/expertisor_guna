import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import { assets } from '../../assets/assets';

    const images=[
        assets.m1,
        assets.m2,
        assets.m3,
        assets.m4,
        assets.m1,
        assets.m2,
        assets.m3,
        assets.m4,
        assets.m1,
        assets.m2,
        assets.m3,
        assets.m4,
    ] 

const PaginatedGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 9;

  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentCards = images.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(images.length / cardsPerPage);

  return (
    <div className="min-h-screen bg-black text-white p-8 px-3 sm:px-14 lg:px-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 ">
        {currentCards.map((img, idx) => (
          <ProfileCard key={idx} imgSrc={img} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center space-x-2">
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            className={`px-3 py-1  rounded ${
              currentPage === idx + 1 ? 'bg-yellow text-black' : 'bg-[#1A1A1A]'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaginatedGrid;
