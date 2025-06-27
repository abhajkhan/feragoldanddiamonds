import React from 'react';

interface CollectionCardProps {
  name: string;
  image: string;
  onView?: () => void;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ name, image }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden flex flex-col">
      <img
        src={image}
        alt={name}
        className="w-full aspect-[4/5] object-cover"
      />
      {/* <div className="p-4 flex-1 flex flex-col justify-between">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{name}</h3>
        {onView && (
          <button
            className="mt-auto bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition"
            onClick={onView}
          >
            View Collection
          </button>
        )}
      </div> */}
    </div>
  );
};

export default CollectionCard; 