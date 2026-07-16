import { SearchIcon } from 'lucide-react'
import React from 'react'

const GlobalSearch = () => {
  return (
   <div className="relative lg:w-1/2">
        <SearchIcon className="absolute top-3 left-3 text-black"/>
          <input
            type="text"
            name="globalSearch"
            id="search"
            className="px-12 py-3 w-full font-bold rounded-3xl  text-black bg-white border border-gray-600
            transition-all duration-300
            "
            placeholder="Search Anything ABout Real Estate...."
          />
        </div>
  )
}

export default GlobalSearch
