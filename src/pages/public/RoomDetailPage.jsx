import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Wifi, 
  Car, 
  Bath, 
  Bed, 
  Star, 
  Check, 
  Utensils, 
  Tv, 
  Wind,
  Shield,
  Calendar,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  BookOpen,
  Clock,
  User,
  Home,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { mockApi } from '../../services/mockApi';
import LoadingSpinner from '../../components/shared/LoadingSpinner';

const RoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [similarRooms, setSimilarRooms] = useState([]);

  useEffect(() => {
    fetchRoomDetails();
    fetchSimilarRooms();
  }, [id]);

  const fetchRoomDetails = async () => {
    try {
      setLoading(true);
      const data = await mockApi.getRoomById(id);
      setRoom(data);
    } catch (error) {
      console.error('Error fetching room details:', error);
      toast.error('Gagal memuat detail kost');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchSimilarRooms = async () => {
    try {
      const data = await mockApi.getRooms();
      // Filter rooms with similar type or price range
      const filtered = data
        .filter(r => r.id !== parseInt(id))
        .slice(0, 3);
      setSimilarRooms(filtered);
    } catch (error) {
      console.error('Error fetching similar rooms:', error);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppBooking = () => {
    const message = `Halo, saya tertarik untuk menyewa kost:\n\n*${room.name}*\nHarga: ${formatPrice(room.price)}/bulan\nLokasi: ${room.location}\n\nSaya ingin melakukan booking dan bertanya lebih lanjut.`;
    const phoneNumber = '6281234567890';
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleShare = async () => {
    const shareData = {
      title: room.name,
      text: `Lihat ${room.name} - ${formatPrice(room.price)}/bulan di Kost Finder`,
      url: window.location.href,
    };

    try {
      await navigator.share(shareData);
      toast.success('Berhasil dibagikan!');
    } catch (err) {
      // Fallback to copy link
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link disalin ke clipboard!');
    }
  };

  const images = [
    room?.image || `https://source.unsplash.com/random/1200x800?luxury-apartment&sig=${id}`,
    `https://source.unsplash.com/random/1200x800?bedroom&sig=${id}1`,
    `https://source.unsplash.com/random/1200x800?bathroom&sig=${id}2`,
    `https://source.unsplash.com/random/1200x800?kitchen&sig=${id}3`,
    `https://source.unsplash.com/random/1200x800?living-room&sig=${id}4`,
  ];

  const facilities = [
    { icon: <Wifi className="h-5 w-5" />, label: 'WiFi Cepat', value: '100 Mbps' },
    { icon: <Wind className="h-5 w-5" />, label: 'AC', value: 'Split Unit' },
    { icon: <Car className="h-5 w-5" />, label: 'Parkir Mobil', value: 'Tersedia' },
    { icon: <Tv className="h-5 w-5" />, label: 'TV', value: 'LED 32"' },
    { icon: <Utensils className="h-5 w-5" />, label: 'Dapur', value: 'Bersama' },
    { icon: <Bath className="h-5 w-5" />, label: 'Kamar Mandi', value: 'Dalam' },
    { icon: <Shield className="h-5 w-5" />, label: 'Security', value: '24 Jam' },
    { icon: <Users className="h-5 w-5" />, label: 'Laundry', value: 'Bersama' },
    { icon: <Calendar className="h-5 w-5" />, label: 'Cleaning', value: 'Mingguan' },
    { icon: <BookOpen className="h-5 w-5" />, label: 'Ruang Belajar', value: 'Tersedia' },
  ];

  const rules = [
    'Tidak boleh merokok di dalam kamar',
    'Tidak boleh membawa tamu menginap',
    'Jam malam pukul 22:00',
    'Hewan peliharaan tidak diperbolehkan',
    'Wajib menjaga kebersihan bersama',
    'Pembayaran tepat waktu setiap bulan',
  ];

  const reviews = [
    { id: 1, name: 'Ahmad Rizki', rating: 5, date: '2 minggu lalu', comment: 'Kost yang sangat nyaman dan bersih. Lokasi strategis dekat kampus.', avatar: 'AR' },
    { id: 2, name: 'Sari Dewi', rating: 4, date: '1 bulan lalu', comment: 'Fasilitas lengkap dan pemiliknya ramah. Sangat recommended!', avatar: 'SD' },
    { id: 3, name: 'Budi Santoso', rating: 5, date: '3 bulan lalu', comment: 'Sudah 6 bulan tinggal disini, sangat puas dengan pelayanannya.', avatar: 'BS' },
  ];

  if (loading) {
    return <LoadingSpinner text="Memuat detail kost..." />;
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Kost tidak ditemukan</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Kembali ke halaman utama
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              <span>Kembali</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <Share2 className="h-5 w-5 text-gray-600" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Room Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {room.name}
              </h1>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{room.location}</span>
                <span className="mx-3">•</span>
                <span className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-semibold">{room.rating || '4.5'}</span>
                  <span className="text-gray-500 ml-1">({room.reviews || 128} reviews)</span>
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  {formatPrice(room.price)}
                </div>
                <div className="text-gray-500">per bulan</div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppBooking}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Sewa via WA
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Main Image */}
            <div className="lg:col-span-3 relative group">
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={images[selectedImage]}
                  alt={`Room ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Image Navigation */}
                <button
                  onClick={() => setSelectedImage(prev => (prev > 0 ? prev - 1 : images.length - 1))}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => setSelectedImage(prev => (prev < images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                
                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black/70 text-white rounded-full text-sm">
                  {selectedImage + 1} / {images.length}
                </div>
              </div>
              
              {/* Fullscreen Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg hover:bg-white"
                onClick={() => window.open(images[selectedImage], '_blank')}
              >
                <Maximize2 className="h-5 w-5 text-gray-700" />
              </motion.button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {images.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-32 rounded-xl overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {selectedImage === index && (
                    <div className="absolute inset-0 bg-blue-500/20"></div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Deskripsi</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {room.description || `Kost yang nyaman dengan fasilitas lengkap di lokasi strategis. 
                Dekat dengan kampus, perkantoran, pusat perbelanjaan, dan transportasi umum. 
                Lingkungan yang aman dan nyaman untuk mahasiswa maupun profesional muda.`}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Bed className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{room.bedrooms || 1}</div>
                  <div className="text-sm text-gray-600">Kamar Tidur</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <Bath className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{room.bathrooms || 1}</div>
                  <div className="text-sm text-gray-600">Kamar Mandi</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 capitalize">{room.type}</div>
                  <div className="text-sm text-gray-600">Tipe Kost</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <Home className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{room.available ? 'Ya' : 'Tidak'}</div>
                  <div className="text-sm text-gray-600">Tersedia</div>
                </div>
              </div>
            </motion.div>

            {/* Facilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Fasilitas</h2>
                <button
                  onClick={() => setShowAllFacilities(!showAllFacilities)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  {showAllFacilities ? 'Tampilkan Sedikit' : 'Lihat Semua'}
                </button>
              </div>
              
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${showAllFacilities ? '' : 'max-h-96 overflow-hidden'}`}>
                {facilities.slice(0, showAllFacilities ? facilities.length : 6).map((facility, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <div className="p-2 bg-white rounded-lg shadow-sm mr-4">
                      {facility.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{facility.label}</div>
                      <div className="text-sm text-gray-500">{facility.value}</div>
                    </div>
                    <Check className="h-5 w-5 text-green-500" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Rules */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Peraturan Kost</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rules.map((rule, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start p-3 bg-red-50 rounded-lg"
                  >
                    <div className="p-1 bg-red-100 rounded mr-3">
                      <Shield className="h-4 w-4 text-red-600" />
                    </div>
                    <span className="text-gray-700">{rule}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ulasan Penghuni</h2>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                  <span className="text-lg font-bold">{room.rating || '4.5'}</span>
                  <span className="text-gray-500 ml-1">({room.reviews || 128} ulasan)</span>
                </div>
              </div>
              
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                          {review.avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{review.name}</div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <Clock className="h-3 w-3 mr-1" />
                            {review.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Booking & Contact */}
          <div className="space-y-6">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Booking Sekarang</h3>
                <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Tersedia
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <div className="text-gray-600">Harga per bulan</div>
                  <div className="font-semibold">{formatPrice(room.price)}</div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-gray-600">Deposit</div>
                  <div className="font-semibold">{formatPrice(room.price * 2)}</div>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <div>Total Awal</div>
                    <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      {formatPrice(room.price * 3)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">Termasuk deposit 2 bulan</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsAppBooking}
                  className="w-full py-3.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Booking via WhatsApp
                </motion.button>
                
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
                >
                  Ajukan Kunjungan
                </button>
              </div>
              
              <div className="mt-6 space-y-2">
                {[
                  'Konfirmasi langsung dengan pemilik',
                  'Tanpa biaya admin',
                  'Garansi keamanan transaksi',
                  'Support 24/7'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-600">
                    <Check className="h-4 w-4 text-green-500 mr-2" />
                    {benefit}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Kontak Pemilik</h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Budi Santoso</div>
                    <div className="text-sm text-gray-500">Pemilik Kost</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <a
                    href="tel:+6281234567890"
                    className="flex items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <Phone className="h-5 w-5 text-blue-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-800">+62 812-3456-7890</div>
                      <div className="text-sm text-gray-500">Telepon / WhatsApp</div>
                    </div>
                  </a>
                  
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center mb-2">
                      <MapPin className="h-5 w-5 text-red-600 mr-3" />
                      <div className="font-medium text-gray-800">Jam Operasional</div>
                    </div>
                    <div className="text-sm text-gray-600 ml-8">
                      Senin - Minggu: 08:00 - 21:00 WIB
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Similar Rooms */}
            {similarRooms.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">Kost Serupa</h3>
                
                <div className="space-y-4">
                  {similarRooms.map((similarRoom) => (
                    <Link
                      key={similarRoom.id}
                      to={`/room/${similarRoom.id}`}
                      className="flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors group"
                    >
                      <img
                        src={`https://source.unsplash.com/random/100x100?apartment&sig=${similarRoom.id}`}
                        alt={similarRoom.name}
                        className="w-16 h-16 rounded-lg object-cover mr-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 group-hover:text-blue-600">
                          {similarRoom.name}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-3 w-3 mr-1" />
                          {similarRoom.location}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-600">
                          {formatPrice(similarRoom.price)}
                        </div>
                        <div className="text-xs text-gray-500">per bulan</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowBookingModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ajukan Kunjungan</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal Kunjungan
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jam Kunjungan
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>08:00 - 10:00</option>
                    <option>10:00 - 12:00</option>
                    <option>13:00 - 15:00</option>
                    <option>15:00 - 17:00</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    toast.success('Kunjungan berhasil diajukan!');
                    setShowBookingModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Ajukan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RoomDetailPage;