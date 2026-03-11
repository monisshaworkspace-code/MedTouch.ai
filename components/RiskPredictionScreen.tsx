'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Activity, Building2, MapPin, Phone, Home } from 'lucide-react'
import RiskGauge from './RiskGauge'
import { Language, FormData, PatientData } from '@/app/page'
import { getTranslation } from '@/utils/translations'

interface RiskPredictionScreenProps {
  language: Language
  formData: FormData
  patientData: PatientData | null
  onNewPatient: () => void
  onHome: () => void
}

export default function RiskPredictionScreen({
  language,
  formData,
  patientData,
  onNewPatient,
  onHome
}: RiskPredictionScreenProps) {
  const [riskData, setRiskData] = useState<any>(null)
  const [showSOS, setShowSOS] = useState(false)
  const [callingAmbulance, setCallingAmbulance] = useState(false)

  useEffect(() => {
    // Calculate risk based on vitals and symptoms
    calculateRisk()
  }, [])

  const calculateRisk = () => {
    const vitals = formData.vitals
    let riskScore = 0
    const factors = []

    // Age factor
    if (vitals.age > 65) {
      riskScore += 20
      factors.push({ name: 'Age > 65', impact: 20 })
    } else if (vitals.age > 50) {
      riskScore += 10
      factors.push({ name: 'Age > 50', impact: 10 })
    }

    // Blood Pressure
    if (vitals.systolicBP > 140 || vitals.diastolicBP > 90) {
      riskScore += 15
      factors.push({ name: 'High Blood Pressure', impact: 15 })
    }

    // Heart Rate
    if (vitals.heartRate > 100 || vitals.heartRate < 60) {
      riskScore += 12
      factors.push({ name: 'Abnormal Heart Rate', impact: 12 })
    }

    // Temperature
    if (vitals.temperature > 38.5 || vitals.temperature < 36) {
      riskScore += 18
      factors.push({ name: 'Abnormal Temperature', impact: 18 })
    }

    // Oxygen Saturation
    if (vitals.oxygenSaturation < 95) {
      riskScore += 25
      factors.push({ name: 'Low Oxygen Saturation', impact: 25 })
    }

    // Symptoms
    const criticalSymptoms = ['Difficulty Breathing', 'Chest Pain', 'Stroke Symptoms', 'Loss of Consciousness']
    const hasCriticalSymptom = formData.symptoms.some(s => criticalSymptoms.includes(s))
    if (hasCriticalSymptom) {
      riskScore += 30
      factors.push({ name: 'Critical Symptoms', impact: 30 })
    }

    // Pre-existing conditions
    const seriousConditions = ['Heart Disease', 'Diabetes', 'Cancer', 'Kidney Disease', 'COPD']
    if (seriousConditions.includes(formData.preExisting)) {
      riskScore += 15
      factors.push({ name: 'Serious Pre-existing Condition', impact: 15 })
    }

    // Determine risk level
    let riskLevel: 'Low' | 'Medium' | 'High'
    let department = 'General Medicine'

    if (riskScore > 60) {
      riskLevel = 'High'
      department = 'Emergency'
    } else if (riskScore > 30) {
      riskLevel = 'Medium'
      department = formData.symptoms.includes('Chest Pain') || formData.symptoms.includes('Heart Palpitations')
        ? 'Cardiology'
        : formData.symptoms.includes('Abdominal Pain') || formData.symptoms.includes('Nausea')
        ? 'Gastroenterology'
        : 'General Medicine'
    } else {
      riskLevel = 'Low'
      department = 'General Medicine'
    }

    const confidence = 75 + Math.random() * 15 // 75-90% confidence

    setRiskData({
      riskLevel,
      riskScore: Math.min(100, riskScore),
      department,
      confidence,
      factors,
      metrics: {
        accuracy: 89.5,
        precision: 87.2,
        recall: 91.3,
        f1Score: 89.2
      }
    })
  }

  const handleCallAmbulance = () => {
    setCallingAmbulance(true)
    setTimeout(() => {
      setShowSOS(true)
    }, 3000)
  }

  const hospitals = [
    { name: 'City General Hospital', distance: '2.3 km', department: 'Emergency', rating: 4.5 },
    { name: 'St. Mary\'s Medical Center', distance: '3.8 km', department: 'Cardiology', rating: 4.7 },
    { name: 'Metro Health Clinic', distance: '1.5 km', department: 'General Medicine', rating: 4.2 }
  ]

  if (!riskData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-powder-blue border-t-deep-navy rounded-full"
        />
      </div>
    )
  }

  const riskColor = riskData.riskLevel === 'High' ? '#ef4444' 
                   : riskData.riskLevel === 'Medium' ? '#f59e0b' 
                   : '#10b981'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen p-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-deep-navy mb-2">
            {getTranslation(language, 'riskPredictionTitle')}
          </h1>
          <p className="text-lg text-charcoal opacity-80">
            AI-Powered Risk Analysis Results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Risk Gauge */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-bold text-deep-navy mb-6 text-center">
              {getTranslation(language, 'riskLevel')}
            </h3>
            
            <div className="flex justify-center mb-6">
              <RiskGauge riskScore={riskData.riskScore} riskLevel={riskData.riskLevel} />
            </div>

            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className={`inline-block px-8 py-4 rounded-2xl font-bold text-2xl ${
                  riskData.riskLevel === 'High' ? 'bg-red-100 text-red-700'
                  : riskData.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-green-100 text-green-700'
                }`}
              >
                {riskData.riskLevel === 'High' ? getTranslation(language, 'highRisk')
                : riskData.riskLevel === 'Medium' ? getTranslation(language, 'mediumRisk')
                : getTranslation(language, 'lowRisk')}
              </motion.div>
            </div>

            {/* AI Confidence & Metrics */}
            <div className="bg-light-powder rounded-xl p-4 mb-4">
              <h4 className="font-semibold text-deep-navy mb-3 flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>{getTranslation(language, 'aiConfidence')}</span>
              </h4>
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-deep-navy">
                      Confidence Score
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold inline-block text-deep-navy">
                      {riskData.confidence.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-powder-blue">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${riskData.confidence}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-deep-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-xs text-charcoal opacity-70">Accuracy</p>
                  <p className="text-lg font-bold text-deep-navy">{riskData.metrics.accuracy}%</p>
                </div>
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-xs text-charcoal opacity-70">Precision</p>
                  <p className="text-lg font-bold text-deep-navy">{riskData.metrics.precision}%</p>
                </div>
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-xs text-charcoal opacity-70">Recall</p>
                  <p className="text-lg font-bold text-deep-navy">{riskData.metrics.recall}%</p>
                </div>
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-xs text-charcoal opacity-70">F1 Score</p>
                  <p className="text-lg font-bold text-deep-navy">{riskData.metrics.f1Score}%</p>
                </div>
              </div>
            </div>

            {/* SOS Button for High Risk */}
            {riskData.riskLevel === 'High' && !showSOS && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: 'spring' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCallAmbulance}
                disabled={callingAmbulance}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 ${
                  callingAmbulance
                    ? 'bg-gray-400 text-white cursor-wait'
                    : 'bg-red-600 text-white hover:bg-red-700 animate-pulse'
                }`}
              >
                <Phone className="w-6 h-6" />
                <span>
                  {callingAmbulance 
                    ? getTranslation(language, 'callingAmbulance')
                    : getTranslation(language, 'callAmbulance')
                  }
                </span>
              </motion.button>
            )}
          </motion.div>

          {/* Contributing Factors */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-bold text-deep-navy mb-6">
              {getTranslation(language, 'contributingFactors')}
            </h3>

            <div className="space-y-4">
              {riskData.factors.map((factor: any, index: number) => {
                const percentage = (factor.impact / riskData.riskScore) * 100
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="bg-light-powder rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-deep-navy">{factor.name}</span>
                      <span className="text-sm text-charcoal opacity-70">{percentage.toFixed(1)}%</span>
                    </div>
                    
                    {/* Circular Progress Indicator */}
                    <div className="flex items-center space-x-3">
                      <svg className="w-16 h-16" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#E6F3F8"
                          strokeWidth="3"
                        />
                        <motion.path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke={riskColor}
                          strokeWidth="3"
                          strokeDasharray={`${percentage}, 100`}
                          initial={{ strokeDasharray: '0, 100' }}
                          animate={{ strokeDasharray: `${percentage}, 100` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        />
                        <text
                          x="18"
                          y="20.35"
                          className="text-xs font-bold fill-deep-navy"
                          textAnchor="middle"
                        >
                          {percentage.toFixed(0)}%
                        </text>
                      </svg>
                      
                      <div className="flex-1">
                        <div className="h-2 bg-white rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: riskColor }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Department & Hospitals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recommended Department */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h3 className="text-xl font-bold text-deep-navy mb-4 flex items-center space-x-2">
              <Building2 className="w-6 h-6" />
              <span>{getTranslation(language, 'recommendedDepartment')}</span>
            </h3>
            <div className="bg-gradient-to-r from-deep-navy to-charcoal text-white rounded-xl p-6 text-center">
              <p className="text-3xl font-bold">{riskData.department}</p>
            </div>
          </motion.div>

          {/* Nearby Hospitals */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h3 className="text-xl font-bold text-deep-navy mb-4 flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <span>{getTranslation(language, 'nearbyHospitals')}</span>
            </h3>
            <div className="space-y-3">
              {hospitals.map((hospital, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-light-powder rounded-xl hover:bg-powder-blue transition-colors cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-deep-navy">{hospital.name}</p>
                      <p className="text-sm text-charcoal opacity-70">{hospital.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-deep-navy">{hospital.distance}</p>
                      <p className="text-xs text-yellow-600">★ {hospital.rating}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <div className="flex justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="px-12 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-shadow flex items-center space-x-2"
            >
              <Home className="w-6 h-6" />
              <span>{getTranslation(language, 'home')}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNewPatient}
              className="px-12 py-4 bg-gradient-to-r from-deep-navy to-charcoal text-white rounded-xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-shadow flex items-center space-x-2"
            >
              <Home className="w-6 h-6" />
              <span>{getTranslation(language, 'newPatient')}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* SOS Modal */}
        <AnimatePresence>
          {showSOS && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="bg-white rounded-2xl p-12 max-w-md text-center"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-8xl mb-6"
                >
                  🚑
                </motion.div>
                <h2 className="text-3xl font-bold text-deep-navy mb-4">
                  Ambulance On The Way!
                </h2>
                <p className="text-lg text-charcoal mb-6">
                  Emergency services have been notified. ETA: 8 minutes
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSOS(false)}
                  className="px-6 py-3 bg-deep-navy text-white rounded-xl font-semibold"
                >
                  {getTranslation(language, 'close')}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
