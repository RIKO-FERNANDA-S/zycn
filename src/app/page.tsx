import { Metadata } from "next";
import Hero from "./components/layouts/hero";

export const metadata: Metadata = {
  title: "GLAMOUR",
  description: "Beauty And Fasion",
};

export default function Home() {
  return (
    <div >
      <main >
        <Hero></Hero>
      </main>
    </div>
  );
}
