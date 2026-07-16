// "use client";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <motion.header
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//       className=" p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-around gap-5 md:gap-36"
//     >
//       <h1 className="text-1xl md:text-2xl  text-gray-300 flex flex-row gap-2 items-center justify-center">
//         {/* <Image src="/realEstate-logo.png" alt="Logo" width="80" height="80" /> */}
//         Welcome !{" "}
//       </h1>
//       <nav>
//         <ul className="flex flex-row gap-5 text-lg text-gray-300">
//           <motion.li whileTap={{ scale: 0.9 }}>
//             <Link href="/">Home</Link>
//             <hr/>
//           </motion.li>
//           <motion.li whileTap={{ scale: 0.9 }}>
//             <Link href="/aboutus">About us</Link>
//                         <hr className="hover:h-2 bg-white"/>

//           </motion.li>
//           <motion.li whileTap={{ scale: 0.9 }}>
//             <Link href="/service">Service</Link>
//                         <hr/>

//           </motion.li>
//           <motion.li whileTap={{ scale: 0.9 }}>
//             <Link href="/contactus">Contact us</Link>
//                         <hr/>

//           </motion.li>
//         </ul>
//       </nav>
//     </motion.header>
//   );
// }

"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-around gap-5 md:gap-36"
    >
      <h1 className="text-xl md:text-2xl text-gray-300 flex flex-row gap-2 items-center justify-center">
        Welcome!
      </h1>
      <nav>
        <ul className="flex flex-row gap-5 text-lg text-gray-300">
          {/* Home Link */}
          <motion.li whileTap={{ scale: 0.9 }} className="group relative pb-1">
            <Link href="/">Home</Link>
            {/* The animated underline */}
            <span className="absolute bottom-0 left-0 h-[2px] rounded-3xl w-0 bg-green-300 transition-all duration-300 ease-out group-hover:w-full" />
          </motion.li>

          {/* About us Link */}
          <motion.li whileTap={{ scale: 0.9 }} className="group relative pb-1">
            <Link href="/aboutus">About us</Link>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-green-300 transition-all duration-300 ease-out group-hover:w-full" />
          </motion.li>

          {/* Service Link */}
          <motion.li whileTap={{ scale: 0.9 }} className="group relative pb-1">
            <Link href="/service" className="group relative">
              Service
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-green-300 transition-all duration-300 ease-out group-hover:w-full" />
            </Link>
          </motion.li>

          {/* Contact us Link */}
          <motion.li whileTap={{ scale: 0.9 }} className="group relative pb-1">
            <Link href="/contactus">Contact us</Link>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-green-300 transition-all duration-300 ease-out group-hover:w-full" />
          </motion.li>
        </ul>
      </nav>
    </motion.header>
  );
}
