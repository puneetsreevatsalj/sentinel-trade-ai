"use client";
import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface CardData {
  id: string;
  backgroundColor: string;
  title: string;
  image?: string;
  subtitle?: string;
}

interface MomentumHoverCardsProps {
  cards?: CardData[];
  intensity?: number;
  cardWidth?: number;
  cardHeight?: number;
  gap?: number;
  maxRotation?: number;
  dampening?: number;
  stiffness?: number;
}

export function MomentumHoverCards({
  cards = [
    { id: "1", backgroundColor: "#1E40AF", title: "Trading" },
    { id: "2", backgroundColor: "#3B82F6", title: "Analysis" },
    { id: "3", backgroundColor: "#60A5FA", title: "Insights" },
    { id: "4", backgroundColor: "#0EA5E9", title: "Portfolio" },
  ],
  intensity = 0.8,
  cardWidth = 150,
  cardHeight = 200,
  gap = 15,
  maxRotation = 15,
  dampening = 25,
  stiffness = 150,
}: MomentumHoverCardsProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = React.useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mouseVX = useMotionValue(0);
  const mouseVY = useMotionValue(0);

  const prevMouseX = React.useRef(0);
  const prevMouseY = React.useRef(0);
  const lastTime = React.useRef(Date.now());

  const handleMouseMove = React.useCallback(
    (event: React.MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const currentTime = Date.now();
      const deltaTime = currentTime - lastTime.current;

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (deltaTime > 0) {
        const vx = ((x - prevMouseX.current) / deltaTime) * 1000;
        const vy = ((y - prevMouseY.current) / deltaTime) * 1000;
        mouseVX.set(vx);
        mouseVY.set(vy);
      }

      mouseX.set(x);
      mouseY.set(y);
      prevMouseX.current = x;
      prevMouseY.current = y;
      lastTime.current = currentTime;
    },
    [mouseX, mouseY, mouseVX, mouseVY]
  );

  const handleMouseLeave = React.useCallback(() => {
    setIsHovering(false);
    mouseVX.set(0);
    mouseVY.set(0);
  }, [mouseVX, mouseVY]);

  const springConfig = { damping: dampening, stiffness };

  return (
    <motion.div
      ref={containerRef}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: `${gap}px`,
        padding: "24px",
        overflow: "visible",
        width: "100%",
        height: "100%",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
    >
      {cards.map((card, index) => (
        <MomentumCard
          key={card.id}
          card={card}
          index={index}
          totalCards={cards.length}
          mouseX={mouseX}
          mouseY={mouseY}
          mouseVX={mouseVX}
          mouseVY={mouseVY}
          isHovering={isHovering}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          intensity={intensity}
          maxRotation={maxRotation}
          springConfig={springConfig}
        />
      ))}
    </motion.div>
  );
}

function MomentumCard({
  card,
  index,
  totalCards,
  mouseX,
  mouseY,
  mouseVX,
  mouseVY,
  isHovering,
  cardWidth,
  cardHeight,
  intensity,
  maxRotation,
  springConfig,
}: {
  card: CardData;
  index: number;
  totalCards: number;
  mouseX: any;
  mouseY: any;
  mouseVX: any;
  mouseVY: any;
  isHovering: boolean;
  cardWidth: number;
  cardHeight: number;
  intensity: number;
  maxRotation: number;
  springConfig: any;
}) {
  const cardCenterX = (index + 0.5) * (cardWidth + 20);
  const cardCenterY = cardHeight / 2;

  const relativeX = useTransform(mouseX, (x) => x - cardCenterX);
  const relativeY = useTransform(mouseY, (y) => y - cardCenterY);

  const distance = useTransform([relativeX, relativeY], ([x, y]) =>
    Math.sqrt(x * x + y * y)
  );
  const influence = useTransform(distance, [0, 200], [1, 0], { clamp: true });

  const rotateX = useTransform(
    [relativeY, mouseVY, influence],
    ([y, vy, inf]: any) => {
      if (!isHovering) return 0;
      const base = (y / 100) * maxRotation * inf;
      const momentum = (vy / 1000) * maxRotation * intensity * inf;
      return -(base + momentum);
    }
  );

  const rotateY = useTransform(
    [relativeX, mouseVX, influence],
    ([x, vx, inf]: any) => {
      if (!isHovering) return 0;
      const base = (x / 100) * maxRotation * inf;
      const momentum = (vx / 1000) * maxRotation * intensity * inf;
      return base + momentum;
    }
  );

  const translateX = useTransform(
    [relativeX, mouseVX, influence],
    ([x, vx, inf]: any) => {
      if (!isHovering) return 0;
      const base = (x / 50) * intensity * inf;
      const momentum = (vx / 100) * intensity * inf;
      return (base + momentum) * 10;
    }
  );

  const translateY = useTransform(
    [relativeY, mouseVY, influence],
    ([y, vy, inf]: any) => {
      if (!isHovering) return 0;
      const base = (y / 50) * intensity * inf;
      const momentum = (vy / 100) * intensity * inf;
      return (base + momentum) * 10;
    }
  );

  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);
  const springTranslateX = useSpring(translateX, springConfig);
  const springTranslateY = useSpring(translateY, springConfig);

  return (
    <motion.div
      style={{
        width: cardWidth,
        height: cardHeight,
        transformStyle: "preserve-3d",
        rotateX: springRotateX,
        rotateY: springRotateY,
        translateX: springTranslateX,
        translateY: springTranslateY,
        transformOrigin: "center center",
      }}
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "12px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
          backgroundColor: card.backgroundColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: card.image ? `url(${card.image})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        whileHover={{ boxShadow: "0 20px 40px rgba(0, 0, 0, 0.25)" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "rgba(255, 255, 255, 0.95)",
              textAlign: "center",
              marginBottom: "4px",
            }}
          >
            {card.title}
          </div>
          {card.subtitle && (
            <div
              style={{
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.7)",
                textAlign: "center",
              }}
            >
              {card.subtitle}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
