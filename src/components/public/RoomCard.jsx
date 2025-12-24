import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Bed, Bath, Wifi, Car, Heart } from 'lucide-react';

const RoomCard = ({ room, index }) => {
  const [isLiked, setIsLiked] = React.useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
    >
      <div className="relative">
        {/* Image with gradient overlay */}
        <div className="relative h-48 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            src={`https://source.unsplash.com/random/400x300?room,apartment&sig=${room.id}`}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          
          {/* Favorite button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full"
          >
            <Heart 
              className={`h-5 w-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
            />
          </motion.button>
          
          {/* Price tag */}
          <div className="absolute bottom-3 left-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg"
            >
              <span className="font-bold text-blue-600">{formatPrice(room.price)}</span>
              <span className="text-xs text-gray-500">/bulan</span>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{room.name}</h3>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{room.location}</span>
              </div>
            </div>
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="ml-1 font-semibold">{room.rating || '4.5'}</span>
            </div>
          </div>

          {/* Facilities */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
              <Bed className="h-3 w-3 mr-1" />
              {room.bedrooms || 1} Kamar
            </span>
            <span className="flex items-center px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
              <Bath className="h-3 w-3 mr-1" />
              {room.bathrooms || 1} KM
            </span>
            {room.facilities?.includes('wifi') && (
              <span className="flex items-center px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                <Wifi className="h-3 w-3 mr-1" />
                WiFi
              </span>
            )}
            {room.facilities?.includes('parking') && (
              <span className="flex items-center px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                <Car className="h-3 w-3 mr-1" />
                Parkir
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex space-x-3">
            <Link
              to={`/room/${room.id}`}
              className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              Lihat Detail
            </Link>
            <a
              href={`https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20${encodeURIComponent(room.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg"
            >
              Sewa via WA
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;