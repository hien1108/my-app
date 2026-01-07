"use client";

import Image from "next/image";
import { CameraIcon } from "@heroicons/react/24/solid";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon, BookOpenIcon, ExclamationTriangleIcon, CloudIcon } from "@heroicons/react/24/outline";
import { ClockIcon } from "@heroicons/react/24/solid";
import ChatBox from "@/app/components/ChatBox";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "./components/HeroSection";
import PlantLibrary from "./components/PlantLibrary";
import FeaturesSection from "./components/Features";

export default function Home() {
  // const router = useRouter();

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     router.push("/login");
  //   }
  // }, []);

  return (
    <>
      <div>
        {/* Hiển thị chat box */}
        <ChatBox />
      </div>


      <div>
        {/* Hero Section */}
        <HeroSection />
      </div>


      <div>
        {/* Plant Library */}
        <PlantLibrary />
      </div>


      <div>
        {/* Features */}
        <FeaturesSection />
      </div>
    </>
  );
}
