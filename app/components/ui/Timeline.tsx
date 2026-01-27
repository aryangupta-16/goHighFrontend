import { motion } from 'framer-motion'
import { CheckCircle, RadioButtonUnchecked, Cancel } from '@mui/icons-material'

interface TimelineStep {
  label: string
  date?: string
  status: 'completed' | 'current' | 'upcoming' | 'cancelled'
}

interface TimelineProps {
  steps: TimelineStep[]
}

export function Timeline({ steps }: TimelineProps) {
  return (
    <div className="relative space-y-6">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        const IconComponent =
          step.status === 'completed'
            ? CheckCircle
            : step.status === 'cancelled'
              ? Cancel
              : RadioButtonUnchecked

        const iconColor =
          step.status === 'completed'
            ? 'text-[#2F6F4E]'
            : step.status === 'current'
              ? 'text-blue-500'
              : step.status === 'cancelled'
                ? 'text-red-500'
                : 'text-gray-300'

        const lineColor =
          step.status === 'completed'
            ? 'bg-[#2F6F4E]'
            : step.status === 'cancelled'
              ? 'bg-red-300'
              : 'bg-gray-200'

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex items-start gap-4"
          >
            {/* Icon */}
            <div className="relative flex-shrink-0">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                className={`${iconColor}`}
              >
                <IconComponent className="w-8 h-8" />
              </motion.div>

              {/* Connecting Line */}
              {!isLast && (
                <div
                  className={`absolute left-1/2 top-8 -translate-x-1/2 w-0.5 h-10 ${lineColor}`}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pt-1">
              <h4
                className={`font-semibold text-lg ${
                  step.status === 'completed' || step.status === 'current'
                    ? 'text-[#1C1E1A]'
                    : 'text-gray-400'
                }`}
              >
                {step.label}
              </h4>
              {step.date && (
                <p className="text-sm text-gray-500 mt-1">{step.date}</p>
              )}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
