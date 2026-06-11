'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Edit, Trash2, X } from 'lucide-react'

export default function AdminBookings() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const supabase = createClient()

      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setBookings(data || [])
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: string, status: string) => {
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id)

      if (error) throw error

      fetchBookings()
    } catch (error) {
      console.error('Error updating booking:', error)
    }
  }

  const deleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) return

    try {
      const supabase = createClient()

      const { error } = await supabase.from('bookings').delete().eq('id', id)

      if (error) throw error

      fetchBookings()
    } catch (error) {
      console.error('Error deleting booking:', error)
    }
  }

  const filteredBookings =
    filter === 'all'
      ? bookings
      : bookings.filter((b) => b.status === filter)

  if (loading) {
    return <div className="text-white text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-playfair text-3xl font-bold text-white">
          All Bookings
        </h1>
        <span className="text-gray-400 text-sm">
          Total: {filteredBookings.length}
        </span>
      </div>

      {/* Filter */}
      <div className="flex gap-4 flex-wrap">
        {['all', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === status
                  ? 'bg-[#d4a017] text-[#080608]'
                  : 'border border-[#d4a017] text-[#d4a017] hover:bg-[rgba(212,160,23,0.1)]'
              }`}
            >
              {status === 'all' ? 'All' : status}
            </button>
          )
        )}
      </div>

      {/* Table */}
      <div className="card-glow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgba(212,160,23,0.25)] bg-[#13101a]">
                <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                  Client
                </th>
                <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                  Contact
                </th>
                <th className="px-6 py-4 text-left font-semibold text-[#d4a017]">
                  Event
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
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                    No bookings found
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-[rgba(212,160,23,0.25)] hover:bg-[#13101a] transition"
                  >
                    <td className="px-6 py-4 text-white font-semibold">
                      {booking.client_name}
                    </td>
                    <td className="px-6 py-4 text-gray-300 text-xs">
                      <div>{booking.phone}</div>
                      <div>{booking.email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">
                      <div className="text-sm">{booking.event_type}</div>
                      <div className="text-xs text-gray-500">
                        {booking.service_type}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">
                      {new Date(booking.event_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          updateStatus(booking.id, e.target.value)
                        }
                        className={`px-3 py-1 rounded text-xs font-semibold border-0 ${
                          booking.status === 'Pending'
                            ? 'bg-yellow-900/30 text-yellow-400'
                            : booking.status === 'Confirmed'
                              ? 'bg-green-900/30 text-green-400'
                              : booking.status === 'Completed'
                                ? 'bg-blue-900/30 text-blue-400'
                                : 'bg-red-900/30 text-red-400'
                        }`}
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="text-[#d4a017] hover:text-[#ffd700]"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => deleteBooking(booking.id)}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="card-glow rounded-lg p-8 max-w-2xl w-full">
            <div className="flex justify-between items-start mb-6">
              <h2 className="font-playfair text-2xl font-bold text-white">
                Booking Details
              </h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Name</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.client_name}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Phone</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.phone}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.email}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Status</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.status}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Event Type</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.event_type}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Service</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.service_type}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Event Date</p>
                  <p className="text-white font-semibold">
                    {new Date(selectedBooking.event_date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Location</p>
                  <p className="text-white font-semibold">
                    {selectedBooking.location}
                  </p>
                </div>
              </div>

              {selectedBooking.notes && (
                <div>
                  <p className="text-gray-400 text-sm mb-1">Notes</p>
                  <p className="text-white">{selectedBooking.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
