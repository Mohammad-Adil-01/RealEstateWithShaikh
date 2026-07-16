"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import GlobalSearch from "./GlobalSearch";
export default function Banner({setSelectedType}) {
  return (
    <section className="banner p-5 h-screen text-white bg-zinc-800 ">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="h-full flex flex-col items-center w-full gap-5"
      >
        <motion.div 
        whileHover={{scale:1.1}}
        transition={{duration:2}}
        className="w-fit"
        >
      <Image 
      src="/realEstate-2.png" alt="Logo" width={"325"} height={325} className="spin" /></motion.div>
        {/* <h1 className="text-4xl md:text-4xl lg:text-5xl font-bold z-20 text-transparent bg-clip-text bg-linear-to-r from-blue-900 to-zinc-600">
          <span className="text-white-600 z-10">WELCOME</span>{" "}
          <span className="text-white-600">HOME !</span>
        </h1> */}
        <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-black text-white">
          Find Your Dream Property with Confidence
        <p className="text-sm md:text-1xl font-light text-center mt-2 text-white  text-black bg-clip-text bg-linear-to-r from-zinc-900 to-blue-900 ">
          Buy, Sell & Rent Premium Properties with Trusted Real Estate Experts.
        </p>
        </h2>
        <div className="flex flex-row justify-between items-center gap-3 text-lg font-bold">
          <button onClick={()=>setSelectedType("buy")} className="p-2 rounded-xl w-25  hover:bg-green-200 hover:text-black transition-all duration-300 translate hover:-translate-y-1">BUY</button>
          <button onClick={()=>setSelectedType("sell")} className=" p-2 rounded-xl w-25 hover:bg-green-200 hover:text-black transition-all duration-300 translate hover:-translate-y-1">SELL</button>
          <button onClick={()=>setSelectedType("rent")} className=" p-2 rounded-xl w-25 hover:bg-green-200 hover:text-black transition-all duration-300 translate hover:-translate-y-1">RENT</button>
          <button onClick={()=>setSelectedType("loan")} className=" p-2 rounded-xl w-25 hover:bg-green-200 hover:text-black transition-all duration-300 translate hover:-translate-y-1">LOAN</button>
          <button onClick={()=>setSelectedType("interior")} className=" p-2 rounded-xl w-25 hover:bg-green-200 hover:text-black transition-all duration-300 translate hover:-translate-y-1">INTERIOR</button>
        </div>
        <GlobalSearch/>
      </motion.div>
    </section>
  );
}
// "use client";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import GlobalSearch from "./GlobalSearch";
// export default function Banner() {
//   return (
//     <section className="banner h-screen text-white bg-zinc-800">
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 2 }}
//         className=" flex flex-col justify-center items-center w-full gap-5"
//       >
//       <Image src="/realEstate-2.png" alt="Logo" width={"250"} height={250} />
//         <h1 className="text-4xl md:text-4xl lg:text-5xl font-bold z-20 text-transparent bg-clip-text bg-linear-to-r from-blue-900 to-zinc-600">
//           <span className="text-white z-10">WELCOME</span>{" "}
//           <span className="text-white">HOME !</span>
//         </h1>
//         <h2 className="text-lg md:text-2xl lg:text-4xl font-bold text-white">
//           Find Your Dream Property with Confidence
//         </h2>
//         <p className="text-sm md:text-2xl font-bold text-white bg-clip-text bg-linear-to-r from-zinc-900 to-blue-900 ">
//           Buy, Sell & Rent Premium Properties with Trusted Real Estate Experts.
//         </p>
//         <GlobalSearch/>
//       </motion.div>
//     </section>
//   );
// }

