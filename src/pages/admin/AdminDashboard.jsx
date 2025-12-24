import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building,
  DollarSign,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Calendar,
  Eye,
  Home
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { mockApi } from '../../services/mockApi';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =======================
     AUTH CHECK (PENTING)
  ======================== */
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const data = await mockApi.getRooms();
      setRooms(data);
    } catch (error) {
      toast.error('Gagal memuat data kamar');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus kamar ini?')) return;

    try {
      await mockApi.deleteRoom(id);
      setRooms(prev => prev.filter(room => room.id !== id));
      toast.success('Kamar dihapus');
    } catch {
      toast.error('Gagal menghapus kamar');
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);

  const stats = {
    totalRooms: rooms.length,
    occupiedRooms: rooms.filter(r => !r.available).length,
    totalRevenue: rooms.reduce((sum, r) => sum + r.price, 0),
    occupancyRate:
      rooms.length > 0
        ? Math.round(
            (rooms.filter(r => !r.available).length / rooms.length) * 100
          )
        : 0
  };

  /* =======================
     LOADING SCREEN
  ======================== */
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="animate-spin h-10 w-10 rounded-full border-4 border-blue-600 border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Memuat dashboard...</p>
      </div>
    );
  }

  /* =======================
     DASHBOARD
  ======================== */
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
            <p className="text-gray-600 mt-1">Kelola data kost kamu</p>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem('adminToken');
              navigate('/admin/login');
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Kamar" value={stats.totalRooms} icon={<Building />} />
          <StatCard title="Kamar Terisi" value={stats.occupiedRooms} icon={<Home />} />
          <StatCard title="Pendapatan" value={formatPrice(stats.totalRevenue)} icon={<DollarSign />} />
          <StatCard title="Okupansi" value={`${stats.occupancyRate}%`} icon={<TrendingUp />} />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="px-6 py-3 text-left">Nama</th>
                <th className="px-6 py-3 text-left">Lokasi</th>
                <th className="px-6 py-3 text-left">Harga</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(room => (
                <tr key={room.id} className="border-t">
                  <td className="px-6 py-4 font-medium">{room.name}</td>
                  <td className="px-6 py-4">{room.location}</td>
                  <td className="px-6 py-4">{formatPrice(room.price)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      room.available
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {room.available ? 'Tersedia' : 'Terisi'}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="text-blue-600"><Eye /></button>
                    <button className="text-yellow-600"><Edit /></button>
                    <button
                      onClick={() => handleDelete(room.id)}
                      className="text-red-600"
                    >
                      <Trash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

/* =======================
   SMALL COMPONENT
======================= */
const StatCard = ({ title, value, icon }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white rounded-xl p-6 shadow flex justify-between items-center"
  >
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
      {icon}
    </div>
  </motion.div>
);

export default AdminDashboard;
