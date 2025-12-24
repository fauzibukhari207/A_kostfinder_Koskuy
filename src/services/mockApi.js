// Mock data untuk kost
const mockRooms = [
  {
    id: 1,
    name: 'Kost Mawar Indah',
    description: 'Kost nyaman dengan fasilitas lengkap di lokasi strategis. Dekat kampus, perkantoran, dan pusat perbelanjaan.',
    location: 'Jakarta Selatan',
    price: 1500000,
    type: 'putra',
    bedrooms: 1,
    bathrooms: 1,
    available: true,
    facilities: ['wifi', 'ac', 'parking', 'tv', 'kitchen'],
    rating: 4.5,
    reviews: 128,
  },
  {
    id: 2,
    name: 'Kost Melati Sejahtera',
    description: 'Kost eksklusif untuk mahasiswa dengan lingkungan yang asri dan aman. Cocok untuk yang fokus studi.',
    location: 'Bandung',
    price: 2000000,
    type: 'putri',
    bedrooms: 2,
    bathrooms: 1,
    available: true,
    facilities: ['wifi', 'ac', 'parking', 'kitchen', 'laundry', 'security'],
    rating: 4.8,
    reviews: 95,
  },
  {
    id: 3,
    name: 'Kost Anggrek Premium',
    description: 'Kost modern dengan desain minimalis dan fasilitas premium. View kota yang menakjubkan.',
    location: 'Surabaya',
    price: 2500000,
    type: 'campur',
    bedrooms: 1,
    bathrooms: 1,
    available: false,
    facilities: ['wifi', 'ac', 'parking', 'tv', 'kitchen', 'laundry', 'gym'],
    rating: 4.7,
    reviews: 76,
  },
  {
    id: 4,
    name: 'Kost Bougenville Hijau',
    description: 'Kost dengan taman yang luas dan udara segar, cocok untuk yang menyukai ketenangan dan alam.',
    location: 'Yogyakarta',
    price: 1200000,
    type: 'putra',
    bedrooms: 1,
    bathrooms: 1,
    available: true,
    facilities: ['wifi', 'parking', 'kitchen', 'garden'],
    rating: 4.3,
    reviews: 142,
  },
  {
    id: 5,
    name: 'Kost Tulip Mewah',
    description: 'Kost mewah dengan fasilitas hotel, swimming pool, dan gym. Pengalaman hidup premium.',
    location: 'Bali',
    price: 3500000,
    type: 'campur',
    bedrooms: 2,
    bathrooms: 2,
    available: true,
    facilities: ['wifi', 'ac', 'parking', 'tv', 'kitchen', 'laundry', 'pool', 'gym', 'security'],
    rating: 4.9,
    reviews: 54,
  },
  {
    id: 6,
    name: 'Kost Sakura Minimalis',
    description: 'Kost dengan desain minimalis Jepang, nyaman dan efisien. Lingkungan yang rapi dan bersih.',
    location: 'Semarang',
    price: 1800000,
    type: 'putri',
    bedrooms: 1,
    bathrooms: 1,
    available: true,
    facilities: ['wifi', 'ac', 'parking', 'kitchen', 'cleaning'],
    rating: 4.6,
    reviews: 88,
  },
];

export const mockApi = {
  // Simulasi API call dengan delay
  getRooms: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockRooms]);
      }, 800); // Simulasi network delay
    });
  },

  getRoomById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const room = mockRooms.find(room => room.id === parseInt(id));
        if (room) {
          resolve(room);
        } else {
          reject(new Error('Room not found'));
        }
      }, 500);
    });
  },

  createRoom: (roomData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newRoom = {
          id: mockRooms.length + 1,
          ...roomData,
          createdAt: new Date().toISOString(),
        };
        mockRooms.push(newRoom);
        resolve(newRoom);
      }, 800);
    });
  },

  updateRoom: (id, roomData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockRooms.findIndex(room => room.id === parseInt(id));
        if (index !== -1) {
          mockRooms[index] = { ...mockRooms[index], ...roomData };
          resolve(mockRooms[index]);
        } else {
          reject(new Error('Room not found'));
        }
      }, 800);
    });
  },

  deleteRoom: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockRooms.findIndex(room => room.id === parseInt(id));
        if (index !== -1) {
          mockRooms.splice(index, 1);
          resolve({ success: true });
        } else {
          reject(new Error('Room not found'));
        }
      }, 800);
    });
  },

  // Tambahan untuk admin dashboard
  getStats: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const totalRooms = mockRooms.length;
        const occupiedRooms = mockRooms.filter(room => !room.available).length;
        const totalRevenue = mockRooms.reduce((sum, room) => sum + room.price, 0);
        const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;
        
        resolve({
          totalRooms,
          occupiedRooms,
          totalRevenue,
          occupancyRate: Math.round(occupancyRate),
          monthlyGrowth: 12,
          revenueGrowth: 15,
        });
      }, 600);
    });
  },
};

export default mockApi;