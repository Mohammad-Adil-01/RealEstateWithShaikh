'use client'
import {motion} from "framer-motion"
import {
  ArrowBigLeftDash,
  ArrowRight,
  ArrowUp10,
  ArrowUpRight,
  ArrowUpRightSquare,
  HousePlus,
  MedalIcon,
  PersonStanding,
  PlusIcon,
  SmileIcon,
  SmilePlusIcon,
} from "lucide-react";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { navigate } from "next/dist/client/components/segment-cache/navigation";

export default function AboutUs() {
  const navigate = useRouter();
  const handleClick = ()=>{ 
    if(window.location.pathname === "/aboutus"){
      navigate.push("/")
    }
  }
  return (
    <motion.section
    initial={{opacity:0,y:10}}
    animate={{opacity:1,y:0}}
    transition={{duration:1}}
    className="m-10 px-10 py-5 bg-gray-50 rounded-2xl flex flex-col justify-center items-center gap-5">
      <span className="text-1xl font-semibold text-orange-700">
        <span className="h-5 font-bold w-3xl text-xl ">~</span> Founder of{" "}
        <span className="h-3 font-bold text-xl">~</span>
      </span>
      <div className="text-center space-y-1.5">
        <h1 className="font-bold text-4xl ">Real Estate With Shaikh</h1>
        <p className="text-gray-600 text-xs">
          Helping People find their perfect space to live, work and grow
        </p>
      </div>
      <div className="profile-container flex flow-row gap-10 justify-center items-start border-gray-500 w-full ">
        <div className="relative profile-photo w-96 h-96 shadow-[0px_0px_100px_skyblue] rounded-xl">
          <Image
  src="/hameed-img.jpg"
  alt="Profile-photo"
  sizes="384px"
  fill
  priority
  style={{ objectFit: "cover" }}
  className="rounded-xl inset-10  shadow-[inset_X_Y_Blur_Spread_Color]"
/>
<div className="absolute inset-0 rounded-xl shadow-[inset_0_0_10px_10px_rgba(0,0,0,0.5)] pointer-events-none" />
        </div>
        <div className="profile-content flex flex-col gap-2">
          <h2 className="text-3xl font-thick font-lg">
            Building Dreams.
            <br />
            Creating Home.
          </h2>
          <hr />
          <p className="whitespace-pre-wrap font-lg text-gray-800">
            {`Real Estate with Shaikh was Founded with a Simple mission - to
make real estate simple, transparent, and trustworthy.

We Belive every property has a story and every client deserves
the best guidance. Our team works with honesty, dedication, and
deep market knowledge to deliver the best results.`}
          </p>
          <div className="mt-3 *:btn-container grid grid-cols-2 flex-wrap gap-10">
            <div className="home flex flex-row gap-2 ">
              <HousePlus className="bg-orange-100 p-2 rounded-full" size={45} />
              <div className="home-content ">
                <h4 className="text-sm font-bold">100+</h4>
                <p>Properties Sold</p>
              </div>
            </div>
            <div className="home flex flex-row gap-2 ">
              <PersonStanding
                className="bg-red-100 p-2 rounded-full"
                size={45}
              />
              <div className="home-content ">
                <h4 className="text-sm font-bold">20+</h4>
                <p>Expert Agent</p>
              </div>
            </div>
            <div className="home flex flex-row gap-2 ">
              <SmilePlusIcon
                className="bg-emerald-200 p-2 rounded-full"
                size={45}
              />
              <div className="home-content ">
                <h4 className="text-sm font-bold">150+</h4>
                <p>Happy Client </p>
              </div>
            </div>
            <div className="home flex flex-row gap-2 ">
              <MedalIcon className="bg-blue-100 p-2 rounded-full" size={45} />
              <div className="home-content ">
                <h4 className="text-sm font-bold">15+</h4>
                <p>Years of Experience </p>
              </div>
            </div>
          </div>
          <button onClick={handleClick} className="my-5 cursor-pointer bg-white p-2 font-serif rounded-xl transition-all duration-400 border hover:shadow-2xl hover:bg-blue-700 hover:text-white hover:-translate-y-1.5 flex flex-row items-center justify-center gap-1 w-1/2">
            <ArrowUpRight />
            Explore Properties
          </button>
        </div>
      </div>
    </motion.section>
  );
}
