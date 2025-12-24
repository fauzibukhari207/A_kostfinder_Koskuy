import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Building,
  Eye,
  EyeOff,
  Mail,
  Key,
  Shield,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminLogin = ({ setIsAdmin }) => {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});

    // VALIDASI
    if (!credentials.username || !credentials.password) {
      setErrors({ general: 'Username dan password wajib diisi' });
      return;
    }

    if (credentials.password.length < 6) {
      setErrors({ general: 'Password minimal 6 karakter' });
      return;
    }

    setLoading(true);

    // SIMULASI API CEPAT (UX REALISTIS)
    setTimeout(() => {
      if (
        credentials.username === 'admin' &&
        credentials.password === 'admin123'
      ) {
        setIsAdmin(true);

        if (rememberMe) {
          localStorage.setItem('adminToken', 'demo-token');
        }

        toast.custom(() => (
          <div className="flex items-center gap-3 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg">
            <CheckCircle />
            <div>
              <p className="font-semibold">Login Berhasil</p>
              <p className="text-sm">Selamat datang Admin 👋</p>
            </div>
          </div>
        ));

        navigate('/admin');
      } else {
        setErrors({ general: 'Username atau password salah' });

        toast.custom(() => (
          <div className="flex items-center gap-3 bg-red-500 text-white px-5 py-3 rounded-xl shadow-lg">
            <AlertCircle />
            <p className="font-semibold">Login Gagal</p>
          </div>
        ));
      }

      setLoading(false);
    }, 400);
  };

  const handleDemoLogin = () => {
    setCredentials({ username: 'admin', password: 'admin123' });
    setRememberMe(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center relative">
            <Shield className="absolute right-5 top-5 text-white/30 w-12 h-12" />
            <div className="mx-auto bg-white w-16 h-16 rounded-full flex items-center justify-center">
              <Building className="text-blue-600 w-8 h-8" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-white">Admin Portal</h1>
            <p className="text-blue-100 text-sm">
              Masuk ke Dashboard Kost Finder
            </p>
          </div>

          {/* FORM */}
          <div className="p-8">
            <AnimatePresence>
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 flex items-center gap-2"
                >
                  <AlertCircle size={18} />
                  {errors.general}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* USERNAME */}
              <div>
                <label className="text-gray-300 text-sm">Username</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    name="username"
                    value={credentials.username}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 rounded-xl border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="admin"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-gray-300 text-sm">Password</label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full pl-10 pr-12 py-3 bg-gray-800 rounded-xl border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* REMEMBER */}
              <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                Ingat saya
              </label>

              {/* BUTTON */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg"
              >
                {loading ? 'Memproses...' : 'Masuk ke Dashboard'}
              </motion.button>
            </form>

            {/* DEMO */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-400 mb-2">Coba akun demo</p>
              <button
                onClick={handleDemoLogin}
                className="w-full py-2 rounded-xl bg-emerald-600 text-white flex justify-center items-center gap-2"
              >
                <Key size={18} /> Gunakan Akun Demo
              </button>
              <p className="text-xs text-gray-500 mt-2">
                admin / admin123
              </p>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
