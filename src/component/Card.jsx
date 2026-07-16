import { ViewColumnsIcon } from "@heroicons/react/16/solid";
import { CaretDownIcon, PipeIcon } from "@phosphor-icons/react";
import { h1 } from "framer-motion/client";
import { CardSim, CardSimIcon, ViewIcon, WalletCardsIcon } from "lucide-react";
import Image from "next/image";

const Card = ({ selectedType }) => {
  const properties = [
  {
    id: 1,
    title: "Deraiya",
    type: "buy",
    price: "₹85 Lakh",
    image: "/realEstate.jpg",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    type: "buy",
    price: "₹80 Lakh",
    image: "/realEstate-2.png",
  },
  {
    id: 3,
    title: "2BHK for Rent",
    type: "rent",
    price: "₹25,000/month",
    image: "/state1.jpg",
  },
  {
    id: 4,
    title: "Property for Sale",
    type: "sell",
    price: "₹1.2 Crore",
    image: "/state2.jpg",
  },
  {
    id: 5,
    title: "Deraiya Phase 2",
    type: "buy",
    price: "₹90 Lakh",
    image: "/realEstate.jpg",
  },
  {
    id: 6,
    title: "Luxury Apartment Plus",
    type: "buy",
    price: "₹95 Lakh",
    image: "/realEstate-2.png",
  },
  {
    id: 7,
    title: "1BHK for Rent",
    type: "rent",
    price: "₹18,000/month",
    image: "/state1.jpg",
  },
  {
    id: 8,
    title: "Villa for Sale",
    type: "sell",
    price: "₹2.5 Crore",
    image: "/state2.jpg",
  },
  {
    id: 9,
    title: "Deraiya Premium",
    type: "buy",
    price: "₹1.1 Crore",
    image: "/realEstate.jpg",
  },
  {
    id: 10,
    title: "Skyline Apartment",
    type: "buy",
    price: "₹75 Lakh",
    image: "/realEstate-2.png",
  },
  {
    id: 11,
    title: "3BHK for Rent",
    type: "rent",
    price: "₹40,000/month",
    image: "/state1.jpg",
  },
  {
    id: 12,
    title: "Commercial Property",
    type: "sell",
    price: "₹3 Crore",
    image: "/state2.jpg",
  }
];

  const filterProperties =
    selectedType === "all"
      ? properties  
      : properties.filter((properites) => properites.type === selectedType ); 

    if(filterProperties.length === 0){
      return  <h1 className="text-center text-2xl font-bold">
      No Properties Found
    </h1>
    }

  return (
    <div
      className=" card flex flex-row  flex-wrap gap-3  p-3 rounded-2xl bg-[#e3e9e5]
      shadow-[0px_0px_10px_#8C9092]
      border hover:border-blue-700 transition-all duration-300 hover:-translate-y-1 "
    >
      {filterProperties.map((items) => {
        return (
          <div
  key={items.id}
  className="flex flex-col w-[350px] overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
>
  {/* Image */}
  <div className="relative h-56 w-full">
    <Image
      src={items.image}
      alt={items.title}
      fill
      className="object-cover"
    />

    <span
      className={`absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-semibold text-white
      ${
        items.type === "buy"
          ? "bg-green-600"
          : items.type === "rent"
          ? "bg-blue-600"
          : "bg-orange-600"
      }`}
    >
      {items.type.toUpperCase()}
    </span>
  </div>

  {/* Content */}
  <div className="p-5">
    <p className="text-2xl font-bold text-[#0D2B45]">
      {items.price}
    </p>

    <h2 className="mt-1 text-xl font-semibold text-gray-800">
      {items.title}
    </h2>

    <p className="mt-2 text-sm text-gray-500">
      📍 Mumbai, Maharashtra
    </p>

    {/* Features */}
    <div className="mt-4 flex justify-between text-sm text-gray-600">
      <span>🛏 3 Beds</span>
      <span>🚿 2 Baths</span>
      <span>📐 1200 sqft</span>
    </div>

    {/* Buttons */}
    <div className="mt-5 flex gap-3">
      <button className="flex-1 rounded-xl bg-[#0D2B45] py-3 text-white transition hover:bg-[#123e63]">
        View Details
      </button>

      <button className="rounded-xl border px-4 transition hover:bg-gray-100">
        ❤️
      </button>
    </div>
  </div>
</div>
        );
      })}
    </div>
  );
};

export default Card;
