'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface RiskGaugeProps {
  riskScore: number // 0-100
  riskLevel: 'Low' | 'Medium' | 'High'
}

export default function RiskGauge({ riskScore, riskLevel }: RiskGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(riskScore)
    }, 300)
    return () => clearTimeout(timer)
  }, [riskScore])

  const getRiskColor = () => {
    if (riskLevel === 'High') return { 
      primary: '#ef4444', 
      secondary: '#dc2626', 
      glow: 'rgba(239, 68, 68, 0.4)',
      light: '#fee2e2'
    }
    if (riskLevel === 'Medium') return { 
      primary: '#f59e0b', 
      secondary: '#d97706', 
      glow: 'rgba(245, 158, 11, 0.4)',
      light: '#fef3c7'
    }
    return { 
      primary: '#10b981', 
      secondary: '#059669', 
      glow: 'rgba(16, 185, 129, 0.4)',
      light: '#d1fae5'
    }
  }

  const colors = getRiskColor()

  // Calculate indicator position (0-100%)
  const indicatorPosition = animatedScore

  return (
    <div className="relative w-full max-w-4xl mx-auto py-12 px-6">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
        style={{ background: colors.primary }}
        animate={{
          opacity: [0.1, 0.25, 0.1],
          scale: [0.95, 1.05, 0.95]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main Container */}
      <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-deep-navy mb-2">Risk Assessment</h2>
          <p className="text-charcoal opacity-70">Health Risk Evaluation</p>
        </motion.div>

        {/* Horizontal Bar Container */}
        <div className="relative mb-12">
          {/* Three-colored bar background */}
          <div className="h-16 rounded-full overflow-hidden shadow-inner bg-gray-100 relative">
            {/* Low Risk Zone - Green (0-33%) */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '33.33%' }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-400 to-green-500"
              style={{
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
              }}
            />

            {/* Medium Risk Zone - Yellow (33-66%) */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '33.33%' }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute left-[33.33%] top-0 h-full bg-gradient-to-r from-yellow-400 to-orange-400"
              style={{
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
              }}
            />

            {/* High Risk Zone - Red (66-100%) */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '33.34%' }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute left-[66.66%] top-0 h-full bg-gradient-to-r from-red-400 to-red-600"
              style={{
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
              }}
            />

            {/* Animated progress fill (overlay) */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${indicatorPosition}%` }}
              transition={{ 
                duration: 2, 
                delay: 0.6,
                ease: [0.43, 0.13, 0.23, 0.96] 
              }}
              className="absolute left-0 top-0 h-full"
              style={{
                background: `linear-gradient(90deg, ${colors.secondary} 0%, ${colors.primary} 100%)`,
                boxShadow: `0 0 20px ${colors.glow}, inset 0 2px 4px rgba(255,255,255,0.3)`
              }}
            />

            {/* Division lines */}
            <div className="absolute left-[33.33%] top-0 w-0.5 h-full bg-white opacity-50" />
            <div className="absolute left-[66.66%] top-0 w-0.5 h-full bg-white opacity-50" />
          </div>

          {/* Animated Indicator Arrow */}
          <motion.div
            initial={{ left: '0%', opacity: 0 }}
            animate={{ 
              left: `${indicatorPosition}%`, 
              opacity: 1 
            }}
            transition={{ 
              duration: 2, 
              delay: 0.6,
              ease: [0.43, 0.13, 0.23, 0.96] 
            }}
            className="absolute -bottom-8 transform -translate-x-1/2"
            style={{
              filter: `drop-shadow(0 4px 6px ${colors.glow})`
            }}
          >
            {/* Arrow pointing up */}
            <motion.div
              animate={{
                y: [0, -5, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div 
                className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[25px] border-l-transparent border-r-transparent"
                style={{
                  borderBottomColor: colors.primary,
                  filter: `drop-shadow(0 2px 4px rgba(0,0,0,0.2))`
                }}
              />
              {/* Arrow highlight */}
              <div 
                className="absolute top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[10px] border-l-transparent border-r-transparent border-b-white opacity-40"
              />
            </motion.div>
          </motion.div>

          {/* Labels below the bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex justify-between mt-16 px-2"
          >
            <div className="text-center">
              <div className="text-sm font-bold text-green-600">LOW</div>
              <div className="text-xs text-gray-500">0-33</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-yellow-600">MEDIUM</div>
              <div className="text-xs text-gray-500">34-66</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-red-600">HIGH</div>
              <div className="text-xs text-gray-500">67-100</div>
            </div>
          </motion.div>
        </div>

        {/* Score Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="text-center mt-8"
        >
          {/* Score Card */}
          <motion.div
            className="inline-block relative"
            animate={{
              boxShadow: [
                `0 0 20px ${colors.glow}`,
                `0 0 40px ${colors.glow}`,
                `0 0 20px ${colors.glow}`
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div 
              className="rounded-2xl px-12 py-6 shadow-2xl border-4 bg-gradient-to-br from-white to-gray-50" 
              style={{ borderColor: colors.primary }}
            >
              <div className="flex items-center justify-center space-x-6">
                {/* Score Number */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div 
                    className="text-7xl font-black"
                    style={{ color: colors.primary }}
                  >
                    {Math.round(animatedScore)}
                  </div>
                </motion.div>

                {/* Divider */}
                <div className="h-16 w-px bg-gray-300" />

                {/* Risk Level */}
                <div className="text-left">
                  <div className="text-sm text-gray-600 font-semibold uppercase tracking-wider">
                    Risk Level
                  </div>
                  <div 
                    className="text-3xl font-bold mt-1"
                    style={{ color: colors.primary }}
                  >
                    {riskLevel.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="mt-6 text-gray-600"
          >
            <p className="text-sm">
              Risk Score: <span className="font-bold">{Math.round(animatedScore)}/100</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-gradient-to-br from-powder-blue to-light-powder opacity-30" />
        <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-powder-blue to-light-powder opacity-20" />
      </div>

      {/* Bottom decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="h-1 rounded-full mt-6 mx-auto"
        style={{
          width: '80%',
          background: `linear-gradient(90deg, #10b981 0%, #f59e0b 50%, #ef4444 100%)`,
          opacity: 0.3
        }}
      />
    </div>
  )
}
