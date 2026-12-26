"use client";

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`petal animate-petal-${(i % 5) + 1}`}
          style={{
            left: `${15 + i * 15}%`,
            animationDelay: `${i * 2.5}s`,
            width: "12px",
            height: "12px",
            background: `radial-gradient(circle, rgba(200,149,108,${0.3 + (i % 3) * 0.1}) 0%, transparent 70%)`,
            borderRadius: "50% 0 50% 0",
            transform: "rotate(45deg)",
          }}
        />
      ))}
    </div>
  );
}
