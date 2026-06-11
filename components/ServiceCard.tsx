'use client'

import Link from 'next/link'
import { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
}: ServiceCardProps) {
  return (
    <div className="card-glow bg-[#13101a] rounded-lg p-8 hover:shadow-xl transition-all duration-300">
      <div className="mb-4">
        <div className="inline-block p-3 bg-[rgba(212,160,23,0.1)] rounded-lg">
          <Icon size={32} className="text-[#d4a017]" />
        </div>
      </div>
      <h3 className="font-playfair text-xl font-bold text-white mb-3">
        {title}
      </h3>
      <p className="text-gray-300 text-sm mb-6">
        {description}
      </p>
      <Link
        href={href}
        className="inline-flex items-center text-[#d4a017] hover:text-[#ffd700] transition-colors font-semibold text-sm group"
      >
        Learn More
        <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
          →
        </span>
      </Link>
    </div>
  )
}
