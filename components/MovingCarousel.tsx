"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CarouselCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  color: string;
}

interface MovingCarouselProps {
  cards?: CarouselCard[];
  autoScroll?: boolean;
  scrollInterval?: number;
}

export default function MovingCarousel({
  cards = [],
  autoScroll = true,
  scrollInterval = 3000,
}: MovingCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!autoScroll || isPaused || cards.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        let next = prev + direction;
        if (next >= cards.length) {
          next = 0;
        } else if (next < 0) {
          next = cards.length - 1;
        }
        return next;
      });
    }, scrollInterval);

    return () => clearInterval(timer);
  }, [autoScroll, scrollInterval, cards.length, direction, isPaused]);

  const getCardPosition = (index: number) => {
    const distance = ((index - currentIndex + cards.length) % cards.length) - 1;
    return distance;
  };

  return (
    <div
      className="w-full flex items-center justify-center py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-full h-[400px] max-w-6xl flex items-center justify-center overflow-hidden">
        {/* Cards Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          {cards.map((card, index) => {
            const position = getCardPosition(index);
            const isVisible = Math.abs(position) <= 2;

            return (
              <motion.div
                key={card.id}
                custom={position}
                initial={{ opacity: 0, x: position * 400 }}
                animate={{
                  opacity: isVisible ? 1 : 0,
                  x: position * 400,
                  scale: position === 0 ? 1 : 0.85,
                  zIndex: position === 0 ? 10 : Math.max(0, 5 - Math.abs(position) * 2),
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="absolute"
              >
                <div
                  className="relative w-72 h-80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                  style={{
                    backgroundColor: card.color,
                    backgroundImage: `url(${card.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 group-hover:from-black/20 group-hover:to-black/70 transition-all duration-300" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
                    <h3 className="text-2xl font-bold text-white mb-2 text-center">
                      {card.title}
                    </h3>
                    <p className="text-sm text-blue-200 text-center">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 group-hover:translate-x-full transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsPaused(true);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-blue-400 w-8"
                  : "bg-slate-500 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
