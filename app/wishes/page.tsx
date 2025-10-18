"use client"

import { useEffect, useState } from "react"

export default function WishesPage() {
  const [showWish, setShowWish] = useState(false)
  const [particles, setParticles] = useState<
    Array<{ id: number; left: number; top: number; delay: number; duration: number; emoji: string; size: number }>
  >([])

  useEffect(() => {
    const emojis = ["✨", "⭐", "✦", "🌟", "💫", "🎆", "🎇", "🎉", "💥"]
    const particleCount = window.innerWidth > 768 ? 40 : 20
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 8,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size: Math.random() * 2 + 0.8,
    }))
    setParticles(newParticles)
  }, [])

  const createFirecrackers = () => {
    const colors = [
      "#D4AF37",
      "#FF6B35",
      "#E63946",
      "#FFD700",
      "#FF8C42",
      "#FFA500",
      "#FF1744",
      "#00E676",
      "#FF4081",
      "#FF5722",
      "#FFEB3B",
      "#FF9800",
    ]
    const firecrackerCount = window.innerWidth > 768 ? 200 : 120

    for (let i = 0; i < firecrackerCount; i++) {
      const firecracker = document.createElement("div")
      firecracker.style.position = "fixed"
      firecracker.style.pointerEvents = "none"
      firecracker.style.zIndex = "999"
      firecracker.style.left = Math.random() * 100 + "%"
      firecracker.style.top = Math.random() * 60 + "%"

      const size = Math.random() * 15 + 4
      firecracker.style.width = size + "px"
      firecracker.style.height = size + "px"
      firecracker.style.background = colors[Math.floor(Math.random() * colors.length)]
      firecracker.style.borderRadius = "50%"
      firecracker.style.opacity = String(Math.random() * 0.9 + 0.5)
      firecracker.style.boxShadow = `0 0 ${size * 2}px ${firecracker.style.background}`

      const duration = Math.random() * 2.5 + 1.5
      const xMove = (Math.random() - 0.5) * 500
      const yMove = (Math.random() - 0.5) * 500
      const rotation = Math.random() * 1080

      firecracker.animate(
        [
          {
            transform: "translate(0, 0) rotate(0deg) scale(1)",
            opacity: "1",
          },
          {
            transform: `translate(${xMove}px, ${yMove}px) rotate(${rotation}deg) scale(0)`,
            opacity: "0",
          },
        ],
        {
          duration: duration * 1000,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        },
      )

      document.body.appendChild(firecracker)
      setTimeout(() => firecracker.remove(), duration * 1000)
    }
  }

  const handleWishClick = () => {
    console.log("[v0] Light the Wish button clicked")
    setShowWish(true)
    createFirecrackers()
  }

  const handleCloseModal = () => {
    console.log("[v0] Modal close triggered")
    setShowWish(false)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lora:wght@400;600;700&family=Cormorant+Garamond:wght@400;600;700&family=Cinzel:wght@400;600;700&display=swap');

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-50px) translateX(30px) rotate(180deg);
            opacity: 0.8;
          }
        }

        @keyframes titleGlow {
          0%, 100% {
            filter: drop-shadow(0 0 15px rgba(212, 175, 55, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 35px rgba(212, 175, 55, 0.8));
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes buttonPulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
          }
          50% {
            box-shadow: 0 0 40px rgba(212, 175, 55, 0.8);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shimmer {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(40px, 40px) scale(1.2);
          }
        }

        @keyframes emojiFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }

        @keyframes diyaBounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes flameFlicker {
          0%, 100% {
            opacity: 1;
            transform: scaleY(1);
          }
          25% {
            opacity: 0.8;
            transform: scaleY(0.95);
          }
          50% {
            opacity: 1;
            transform: scaleY(1.05);
          }
          75% {
            opacity: 0.9;
            transform: scaleY(0.98);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 8s infinite ease-in-out;
        }

        .animate-titleGlow {
          animation: titleGlow 3s ease-in-out infinite;
        }

        .animate-fadeInUp {
          animation: fadeInUp 1.2s ease-out 0.3s both;
        }

        .animate-buttonPulse {
          animation: buttonPulse 2s ease-in-out infinite;
        }

        .animate-scaleIn {
          animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .animate-shimmer {
          animation: shimmer 4s ease-in-out infinite;
        }

        .animate-emojiFloat {
          animation: emojiFloat 3s ease-in-out infinite;
        }

        .animate-diyaBounce {
          animation: diyaBounce 3s ease-in-out infinite;
        }

        .animate-flameFlicker {
          animation: flameFlicker 0.4s ease-in-out infinite;
        }

        .animate-slideInUp {
          animation: slideInUp 1s ease-out;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }

        .font-playfair {
          font-family: 'Playfair Display', serif;
        }

        .font-lora {
          font-family: 'Lora', serif;
        }

        .font-cormorant {
          font-family: 'Cormorant Garamond', serif;
        }

        .font-cinzel {
          font-family: 'Cinzel', serif;
        }

        .modal-overlay {
          animation: fadeIn 0.3s ease-out;
        }

        .modal-content {
          animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-[#0f0a1a] via-[#2D1B4E] to-[#4a2c5e] overflow-x-hidden relative">
        {/* Background particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="fixed pointer-events-none animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              fontSize: `${particle.size}rem`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              opacity: 0.5,
            }}
          >
            {particle.emoji}
          </div>
        ))}

        <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-gradient-radial from-[rgba(212,175,55,0.2)] to-transparent rounded-full animate-pulse" />
        <div
          className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] bg-gradient-radial from-[rgba(255,107,53,0.18)] to-transparent rounded-full animate-pulse"
          style={{ animationDirection: "reverse" }}
        />
        <div className="absolute top-[30%] left-[10%] w-[300px] h-[300px] bg-gradient-radial from-[rgba(255,215,0,0.15)] to-transparent rounded-full animate-pulse" />

        {/* Main content */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10">
          {/* Animated Diya SVG */}
          <div className="mb-8 animate-diyaBounce">
            <svg width="120" height="140" viewBox="0 0 120 140" className="drop-shadow-2xl">
              {/* Diya body */}
              <ellipse cx="60" cy="90" rx="45" ry="35" fill="#D4AF37" />
              <path d="M 20 90 Q 15 70 30 60 L 90 60 Q 105 70 100 90" fill="#FFD700" />

              {/* Diya rim */}
              <ellipse cx="60" cy="60" rx="40" ry="12" fill="#B8860B" />

              {/* Flame - animated */}
              <g className="animate-flameFlicker">
                <path d="M 60 40 Q 50 20 55 5 Q 60 15 60 5 Q 65 15 65 5 Q 70 20 60 40" fill="#FF6B35" opacity="0.9" />
                <path d="M 60 45 Q 52 25 58 8 Q 60 18 60 8 Q 62 18 62 8 Q 68 25 60 45" fill="#FFD700" opacity="0.8" />
                <path d="M 60 50 Q 55 30 60 10 Q 60 20 60 10 Q 65 30 60 50" fill="#FFA500" opacity="0.7" />
              </g>

              {/* Decorative dots */}
              <circle cx="40" cy="85" r="4" fill="#FF6B35" opacity="0.6" />
              <circle cx="80" cy="85" r="4" fill="#FF6B35" opacity="0.6" />
              <circle cx="60" cy="100" r="3" fill="#FF6B35" opacity="0.5" />
            </svg>
          </div>

          {/* Main Title */}
          <h1 className="font-playfair text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-[#FFD700] via-[#FF6B35] to-[#FF1744] bg-clip-text text-transparent animate-titleGlow text-center">
            Happy Diwali
          </h1>

          {/* Subtitle */}
          <p className="font-cormorant text-xl md:text-2xl text-[#FFD700] mb-12 text-center max-w-2xl animate-fadeInUp font-semibold">
            Celebrate the festival of lights with joy, prosperity, and endless happiness
          </p>

          {/* Main Button */}
          <button
            onClick={handleWishClick}
            className="px-10 py-4 bg-gradient-to-r from-[#FFD700] via-[#FF6B35] to-[#FF1744] text-[#0f0a1a] rounded-full font-playfair text-2xl font-bold transition-all duration-300 hover:scale-110 hover:shadow-[0_0_50px_rgba(255,215,0,0.8)] active:scale-95 focus:outline-2 focus:outline-[#FFD700] focus:outline-offset-2 animate-buttonPulse"
          >
            ✨ Light the Wish ✨
          </button>

          {/* Wish Display Modal */}
          {showWish && (
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 modal-overlay overflow-y-auto"
              onClick={handleCloseModal}
            >
              <div
                className="bg-[#1a0f2e] border-3 border-[#FFD700] rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl relative overflow-hidden modal-content my-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Shimmer effect */}
                <div className="absolute top-[-50%] right-[-50%] w-[300px] h-[300px] bg-gradient-radial from-[rgba(212,175,55,0.3)] to-transparent rounded-full animate-shimmer" />

                <div className="relative z-10">
                  <div className="text-6xl mb-6 text-center animate-emojiFloat">🪔✨🎆</div>

                  <h2 className="font-playfair text-4xl md:text-5xl font-black bg-gradient-to-r from-[#FFD700] to-[#FF6B35] bg-clip-text text-transparent mb-6 text-center">
                    Happy Diwali!
                  </h2>

                  <p className="font-lora text-lg md:text-xl leading-relaxed text-[#FFD700] mb-8 text-center">
                    May the glow of diyas fill your life with joy, prosperity, and endless light. Wishing you and your
                    family a very Happy Diwali filled with happiness, success, and good health. Let this festival bring
                    love, togetherness, and new beginnings to your doorstep. Celebrate the light within and spread
                    happiness all around!
                  </p>

                  {/* Celebration Images */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="rounded-lg overflow-hidden border-2 border-[#FFD700] shadow-lg hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] transition-all duration-300">
                      <img
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jcneq5HZSlJT52Ki4gHu773d4sJsqT.png"
                        alt="Diwali celebration with faculty and students"
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden border-2 border-[#FFD700] shadow-lg hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] transition-all duration-300">
                      <img
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JTGdf6iJJF3FxeKMsK7IDOL1BdoHIB.png"
                        alt="Diwali decoration with Ganesha idol"
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* AIDS Department Message */}
                  <div className="bg-gradient-to-r from-[rgba(212,175,55,0.2)] to-[rgba(255,107,53,0.2)] border-2 border-[#FFD700] rounded-2xl p-6 md:p-8 mb-8">
                    <p className="font-cinzel text-xl md:text-2xl font-bold text-[#FFD700] mb-4 text-center">
                      AIDS Department Message
                    </p>
                    <p className="font-lora text-base md:text-lg leading-relaxed text-[#FF6B35] text-center">
                      "This Diwali, let's celebrate not just the victory of light over darkness, but also the triumph of
                      awareness and compassion. Together, we can create a healthier, safer community. Get tested, stay
                      informed, and support those in need. Happy Diwali!"
                    </p>
                  </div>

                  {/* Attribution */}
                  <div className="text-center mb-6">
                    <p className="font-cormorant text-xl md:text-2xl font-bold text-[#FFD700] mb-1">
                      ✨ Generated by Poonam Jundre ✨
                    </p>
                    <p className="font-lora text-sm md:text-base text-[#FF6B35]">
                      Celebrating Diwali with awareness and compassion
                    </p>
                  </div>

                  <button
                    onClick={handleCloseModal}
                    className="w-full px-6 py-3 bg-gradient-to-r from-[#FFD700] to-[#FF6B35] text-[#0f0a1a] rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-2 focus:outline-[#FFD700] focus:outline-offset-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
