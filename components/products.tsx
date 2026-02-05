import React from "react";
import { ProductSlider } from "./product-slider";

// Native Fig Imports
import chappathiImg from "../images/NativeFig/Chappathipoorimaavu/7D9A4684.jpg";
import halwaImg from "../images/NativeFig/Halwa/native-fig-fruit-halwa.jpg";
import ilagamImg from "../images/NativeFig/Illagam/7D9A4499.jpg";
import jamImg from "../images/NativeFig/Jam/7D9A4564.jpg";
import milkMixImg from "../images/NativeFig/Milk-mix-powder/7D9A4311.jpg";
import mysorePaaImg from "../images/NativeFig/Mysore-paa/native-fig-mysore-paa.jpg";
import orugaiImg from "../images/NativeFig/orugai/7D9A4640.jpg";
import rawPowderImg from "../images/NativeFig/Raw-powder/raw-powder.jpg";
import thenOralImg from "../images/NativeFig/then-oral/7D9A4375.jpg";
import vatralImg from "../images/NativeFig/Vatral/7D9A4358.jpg";

// Traditional Sweet Ball Imports
import dryFruitsImg from "../images/TraditionalSweetBalls/dry-fruits/7D9A4238.jpg";
import kambuImg from "../images/TraditionalSweetBalls/kambu/7D9A4107.jpg";
import karuppuUlunthuImg from "../images/TraditionalSweetBalls/Karuppu-ulunthu/7D9A4270.jpg";
import karuppuKavuniImg from "../images/TraditionalSweetBalls/Karupu-Kavuni/7D9A4313.jpg";
import mundiriRoseImg from "../images/TraditionalSweetBalls/Mundiri-Rose/cashewnut-rose-ball.jpg";
import nariPayaruImg from "../images/TraditionalSweetBalls/Nari-payaru/7D9A4187.jpg";
import nilakadalaiImg from "../images/TraditionalSweetBalls/Nilakadalai/7D9A4132.jpg";
import pachaPayaruImg from "../images/TraditionalSweetBalls/Pacha-payaru/7D9A4085.jpg";
import ragiImg from "../images/TraditionalSweetBalls/ragi/7D9A4229.jpg";
import sesameImg from "../images/TraditionalSweetBalls/Sesame/7D9A4260.jpg";
import tangaSambaImg from "../images/TraditionalSweetBalls/Thanga-samba/7D9A4292.jpg";
import thinaiImg from "../images/TraditionalSweetBalls/thinai/7D9A4202.jpg";

const nativeFigProducts = [
  { name: "Chappathi Poori Maavu", image: chappathiImg.src },
  { name: "Halwa", image: halwaImg.src },
  { name: "Ilagam", image: ilagamImg.src },
  { name: "Jam", image: jamImg.src },
  { name: "Milk Mix Powder", image: milkMixImg.src },
  { name: "Mysore Paa", image: mysorePaaImg.src },
  { name: "Orugai", image: orugaiImg.src },
  { name: "Raw Powder", image: rawPowderImg.src },
  { name: "Then Oral", image: thenOralImg.src },
  { name: "Vatral", image: vatralImg.src },
];

const sweetBallProducts = [
  { name: "Dry Fruits", image: dryFruitsImg.src },
  { name: "Kambu", image: kambuImg.src },
  { name: "Karuppu Ulunthu", image: karuppuUlunthuImg.src },
  { name: "Karuppu Kavuni", image: karuppuKavuniImg.src },
  { name: "Mundiri Rose", image: mundiriRoseImg.src },
  { name: "Nari Payaru", image: nariPayaruImg.src },
  { name: "Nilakadalai", image: nilakadalaiImg.src },
  { name: "Pacha Payaru", image: pachaPayaruImg.src },
  { name: "Ragi", image: ragiImg.src },
  { name: "Sesame", image: sesameImg.src },
  { name: "Tanga Samba", image: tangaSambaImg.src },
  { name: "Tinai", image: thinaiImg.src },
];

export const Products = (): React.ReactNode => {
  return (
    <section id="products" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-4">
            Our Products
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Handcrafted Traditional Delicacies
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Discover our range of authentic Tamil Nadu specialties, prepared
            with time-honored recipes and the finest native ingredients.
          </p>
        </div>

        {/* Native Fig Products */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 text-center">
            Native Fig Products
          </h3>
          <ProductSlider products={nativeFigProducts} />
        </div>

        {/* Traditional Sweet Balls */}
        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 text-center">
            Traditional Sweet Balls
          </h3>
          <ProductSlider products={sweetBallProducts} />
        </div>
      </div>
    </section>
  );
};
