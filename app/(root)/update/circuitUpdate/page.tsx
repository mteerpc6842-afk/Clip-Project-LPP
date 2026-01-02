
import SearchFilter from '@/components/search/circuitSearch/SearchFilter';
import React from 'react';
// import Update from './Update'; // assuming Update component is in the same folder

function UpdatePage() {
  return (
    <div className="flex justify-center items-center flex-col mx-auto p-6">
      {/* Heading Section */}
      <header className=" max-w-4xl  text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Update Your Circuit Records
        </h1>
        <p className="text-gray-600 text-lg">
          Made a mistake while uploading records? No worries fix it here!!
        </p>
      </header>

      {/* Existing Update Component */}
      <div className="bg-white shadow-md rounded-lg p-6 w-full h-full ">
        <SearchFilter />
      </div>
    </div>
  );
}

export default UpdatePage;
