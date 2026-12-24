import { motion } from 'motion/react'
import machine from '../assets/machine/vending_machine.webp'

export default function DispenserDoor({ active }) {
  return (
    <div className="dispenser-compartment">
      <motion.div
        className="dispenser-flap"
        style={{
          backgroundImage: `url(${machine})`
        }}
        animate={{
          rotateX: active
            ? [0, 0, -85, -85, 0]
            : 0
        }}
        transition={{
          duration: active ? 2.2 : 0.2,
          times: active
            ? [0, 0.35, 0.5, 0.8, 1]
            : undefined
        }}
      />
    </div>
  )
}