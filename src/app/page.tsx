import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "RSP Wellness | Professional Care. Personal Wellness.",
  description:
    "Discover professional massage and wellness services in Delhi NCR across home visits, our Connaught Place wellness centre, and corporate wellness programmes.",
};

export default function HomePage() {
  return <HomeClient />;
}
