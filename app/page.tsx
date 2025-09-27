
import AboutUs from "@/components/AboutUs";
import Customers from "@/components/Customers";
import FreshProducts from "@/components/FreshProducts";
import FruitBundlePromo from "@/components/FruitBundlePromo";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";


export default function Home() {
  return (
    <main>
      <div>
        <Navbar />
        <Hero />
        <FreshProducts />
        <AboutUs />
        <FruitBundlePromo />
        <Customers/>
      </div>
    </main>
  );
}
