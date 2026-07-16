'use client'
import Banner from "@/component/Banner";
import Card from "@/component/Card";
import { useState } from "react";

export default function Homepgae() {
  const [selectedType, setSelectedType] = useState("all")
  return (
    <main>
      <Banner setSelectedType={setSelectedType}/>
      <Card selectedType={selectedType}/>
    </main>
  );
}
