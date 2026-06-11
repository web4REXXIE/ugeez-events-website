'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
  })
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const supabase = createClient()

      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setBookings(data || [])

      // Calculate stats
      const total = data?.length || 0
      const pending = data?.filter((b) => b.status === 'Pending').length || 0
      const confirmed = data?.filter((b) => b.status === 'Confirmed').length || 0
      const completed = data?.filter((b) => b.status === 'Completed').length || 0

      setStats({
        totalBookings: total,
        pendingBookings: pending,
        confirmedBookings: confirmed,
        completedBookings: completed,
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id)

      if (error) throw error

      // Refresh data
      fetchData()
    } catch (error) {
      console.error('Error updating booking:', error)
    }
  }

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: Calendar,
      color: 'text-[#d4a017]',
    },
    {
      title: 'Pending',
      value: stats.pendingBookings,
      icon: Clock,
      color: 'text-yellow-500',
    },
    {
      title: 'Confirmed',
      value: stats.confirmedBookings,
      icon: CheckCircle,
      color: 'text-green-500',
    },
    {
      title: 'Completed',
      value: stats.completedBookings,
      icon: XCircle,
      color: 'text-blue-500',
    },
  ]

  if (loading) {
    return <div className="text-white text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div>
        <h1 className="font-playfair text-4xl font-bold text-white mb-8">
          Dashboard
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="card-glow rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">{stat.title}</p>
                    <p className="text-3xl font-bold text-white">
                      {stat.value}
                    </p>
                  </div>
                  <Icon className={`${stat.color} w-8 h-8`} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Bookings */}
      <div>
        <h2 className="font-playfair text-2xl font-bold text-white mb-6">
          Recent Bookings
        </h2>
        <div className="card-glow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(212,160,23,0.25)] bg-[#13101a]">
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Client
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Event Type
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Service
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                      No bookings yet
                    </td>
                  </tr>
                ) : (
                  bookings.slice(0, 10).map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-[rgba(212,160,23,0.25)] hover:bg-[#13101a] transition"
                    >
                      <td className="px-6 py-4 text-white">{booking.client_name}</td>
                      <td className="px-6 py-4 text-gray-300">{booking.event_type}</td>
                      <td className="px-6 py-4 text-gray-300">
                        {booking.service_type}
                      </td>
                      <td className="px-6 py-4 text-gray-300">
                        {new Date(booking.event_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'Pending'
                              ? 'bg-yellow-900/30 text-yellow-400'
                              : booking.status === 'Confirmed'
                                ? 'bg-green-900/30 text-green-400'
                                : 'bg-blue-900/30 text-blue-400'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={booking.status}
                          onChange={(e) =>
                            updateBookingStatus(booking.id, e.target.value)
                          }
                          className="bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded px-2 py-1 text-white text-xs"
                        >
                          <option>Pending</option>
                          <option>Confirmed</option>
                          <option>Completed</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-playfair text-2xl font-bold text-white mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Manage Services', href: '/admin/services' },
            { label: 'Manage Rentals', href: '/admin/rentals' },
            { label: 'Manage Packages', href: '/admin/packages' },
            { label: 'View All Bookings', href: '/admin/bookings' },
          ].map((action, idx) => (
            <a
              key={idx}
              href={action.href}
              className="card-glow rounded-lg p-6 text-center hover:scale-105 transition-transform"
            >
              <p className="text-white font-semibold">{action.label}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
