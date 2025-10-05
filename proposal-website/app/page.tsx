"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import confetti from "canvas-confetti"

export default function ProposalPage() {
  const [step, setStep] = useState(0)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [noButtonAttempts, setNoButtonAttempts] = useState(0)

  const messages = [
    "Hi there baby... ✨",
    "I've been thinking about something...",
    "Maybe this is the best time to ask you 💫",
    "You're my life, my world and my rock!",
    "And I just can't imagine my life without you...",
    "So I have a question for you.. are you ready?",
  ]

  useEffect(() => {
    if (step > 0 && step <= messages.length) {
      const timer = setTimeout(() => {
        setStep(step + 1)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [step, messages.length])

  const handleStart = () => {
    setStep(1)
  }

  const handleReplay = () => {
    setStep(0)
    setNoButtonAttempts(0)
    setNoButtonPosition({ x: 0, y: 0 })
  }

  const handleYes = () => {
    const duration = 5000
    const end = Date.now() + duration

    const colors = ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd", "#e0e7ff"]
    ;(function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    })()

    setStep(messages.length + 2)
  }

  const handleNoHover = () => {
    setNoButtonAttempts((prev) => prev + 1)
    const randomX = Math.random() * 200 - 100
    const randomY = Math.random() * 200 - 100
    setNoButtonPosition({ x: randomX, y: randomY })
  }

  const noButtonMessages = ["No", "Are you sure?", "Really?", "Think again...", "Please? 🥺", "Just click Yes!"]

  const AnimatedBackground = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

      {/* Animated gradient overlay with subtle colors */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 via-transparent to-blue-900/20 animate-pulse"
        style={{ animationDuration: "4s" }}
      />

      {/* Floating orbs with darker, more subtle colors */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      />

      {/* More sparkle stars for a starry night effect */}
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/80 rounded-full animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  )

  if (step === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 relative">
        <AnimatedBackground />
        <Card className="max-w-md w-full p-8 text-center space-y-6 animate-fadeInUp shadow-2xl bg-gray-900/80 backdrop-blur-md border-gray-800">
          <div className="text-6xl animate-heartbeat">💝</div>
          <h1 className="text-3xl font-serif font-bold text-balance text-white">I have something for you...</h1>
          <p className="text-gray-300 text-lg leading-relaxed">Click below when you're ready</p>
          <Button
            onClick={handleStart}
            size="lg"
            className="w-full text-lg bg-purple-600 hover:bg-purple-700 text-white"
          >
            I'm Ready ✨
          </Button>
        </Card>
      </main>
    )
  }

  if (step > 0 && step <= messages.length) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 relative">
        <AnimatedBackground />
        <Card className="max-w-lg w-full p-12 text-center space-y-8 animate-fadeInUp shadow-2xl bg-gray-900/80 backdrop-blur-md border-gray-800">
          <div className="text-7xl animate-float">
            {step === 1 && "✨"}
            {step === 2 && "💭"}
            {step === 3 && "💫"}
            {step === 4 && "☀️"}
            {step === 5 && "🌟"}
            {step === 6 && "💝"}
          </div>
          <p className="text-2xl font-serif leading-relaxed text-balance text-white">{messages[step - 1]}</p>
          <div className="flex gap-2 justify-center">
            {messages.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all ${index < step ? "bg-purple-500 w-8" : "bg-gray-700"}`}
              />
            ))}
          </div>
        </Card>
      </main>
    )
  }

  if (step === messages.length + 2) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 relative">
        <AnimatedBackground />
        <Card className="max-w-2xl w-full p-12 text-center space-y-8 animate-fadeInUp shadow-2xl bg-gray-900/80 backdrop-blur-md border-gray-800">
          <div className="text-8xl animate-heartbeat">💕</div>
          <h1 className="text-5xl font-serif font-bold text-balance text-purple-400">She said YES! </h1>
          <p className="text-2xl leading-relaxed text-balance text-white">Forever with you!</p>
          <p className="text-xl text-gray-300 leading-relaxed">I love you Dyah Novita 💖</p>
          <div className="flex flex-wrap gap-4 justify-center text-4xl pt-4">
            <span className="animate-float">🌹</span>
            <span className="animate-float" style={{ animationDelay: "0.2s" }}>
              💝
            </span>
            <span className="animate-float" style={{ animationDelay: "0.4s" }}>
              ✨
            </span>
            <span className="animate-float" style={{ animationDelay: "0.6s" }}>
              💕
            </span>
            <span className="animate-float" style={{ animationDelay: "0.8s" }}>
              🌟
            </span>
          </div>
          <Button
            onClick={handleReplay}
            variant="outline"
            size="lg"
            className="mt-8 text-lg bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
          >
            Replay Experience ✨
          </Button>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative">
      <AnimatedBackground />
      <Card className="max-w-2xl w-full p-12 text-center space-y-8 animate-fadeInUp shadow-2xl bg-gray-900/80 backdrop-blur-md border-gray-800">
        <div className="text-8xl animate-heartbeat">💖</div>
        <h1 className="text-5xl font-serif font-bold text-balance leading-tight text-white">
          Will you be my girlfriend?
        </h1>
        <p className="text-xl text-gray-300 leading-relaxed text-balance">
          Will you be my partner, my best friend, and the love of my life?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 relative min-h-[80px]">
          <Button
            onClick={handleYes}
            size="lg"
            className="text-xl px-12 py-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Yes! 💕
          </Button>
          <Button
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            size="lg"
            variant="outline"
            className="text-xl px-12 py-6 transition-all bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
            style={{
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              position: noButtonAttempts > 0 ? "absolute" : "relative",
            }}
          >
            {noButtonMessages[Math.min(noButtonAttempts, noButtonMessages.length - 1)]}
          </Button>
        </div>
        {noButtonAttempts > 2 && (
          <p className="text-sm text-gray-400 animate-fadeInUp italic">
            The "No" button seems to be running away... maybe it's a sign? 😊
          </p>
        )}
      </Card>
    </main>
  )
}
