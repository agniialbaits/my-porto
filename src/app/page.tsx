// import Image from "next/image";

import About from "@/components/organisms/about";
import Dashboard from "@/components/organisms/dashboard/dashboard";
import Hero from "@/components/organisms/hero/hero";
import Navbar from "@/components/organisms/navbar/navbar";
import Group1 from "@/components/Pages/group-1/group-1";
import Services from "@/components/templates/services/services";

const educationData = [
  { label: "Middle School", year: "2019" },
  { label: "High School", year: "2023" },
];

export default function Home() {
  return (
    <div className="h-400">
      <Hero />
      <About />
      <Dashboard
        data={[
          { title: "2+", subtitle: "Years Experience" },
          { title: "10", subtitle: "Projects Completed" },
          { title: "12/7", subtitle: "Support Available" },
          { title: "96%", subtitle: "Clients Satisfaction" },
        ]}
      />
      <Group1 />
    </div>
  );
}
