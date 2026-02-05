"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";

interface Product {
  name: string;
  image: string;
}

interface ProductSliderProps {
  products: Product[];
}

export const ProductSlider = ({
  products,
}: ProductSliderProps): React.ReactNode => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    slidesToScroll: 1,
  });

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative group max-w-5xl mx-auto px-4">
      {/* Left Arrow */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1/2 hidden md:flex"
        onClick={scrollPrev}
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>

      {/* Right Arrow */}
      <Button
        variant="outline"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity translate-x-1/2 hidden md:flex"
        onClick={scrollNext}
        aria-label="Scroll right"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Products Container */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {products.map((product, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={`${product.name}-${index}`}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] px-3 transition-transform duration-500 ease-out"
                style={{
                  transform: isActive ? "scale(1.05)" : "scale(0.95)",
                  opacity: isActive ? 1 : 0.7,
                }}
              >
                <div className="bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all h-full">
                  <div className="aspect-[4/5] relative bg-secondary/30">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 300px"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif font-semibold text-foreground text-center text-sm md:text-base lg:text-lg">
                      {product.name}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
