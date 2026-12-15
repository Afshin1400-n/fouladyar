
"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Building2,
  User,
  Phone,
  MapPin,
  Lock,
  ArrowLeft,
  Sparkles,
  CheckCircle,
} from "lucide-react";

type Customer = {
  id: string;
  name: string;
  nationalId: string;
  phone: string;
  address: string;
  password: string;
  createdAt: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name || !nationalId || !phone || !address || !password) {
      setError("❌ لطفاً تمام فیلدها را پر کنید");
      return;
    }

    if (password.length < 4) {
      setError("❌ رمز عبور باید حداقل ۴ کاراکتر باشد");
      return;
    }

    if (password !== confirmPassword) {
      setError("❌ رمز عبور و تکرار آن مطابقت ندارند");
      return;
    }

    if (nationalId.length !== 4) {
      setError("❌ کد ملی باید ۴ رقم باشد");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.get<Customer[]>(
        "http://localhost:4000/customers"
      );

      const existingUser = res.data.find(
        (u: Customer) => u.nationalId === nationalId
      );

      if (existingUser) {
        setError("❌ این کد ملی قبلاً ثبت شده است");
        setLoading(false);
        return;
      }

      const newUser: Customer = {
        id: Date.now().toString(),
        name,
        nationalId,
        phone,
        address,
        password,
        createdAt: new Date().toISOString(),
      };

      await axios.post(
        "http://localhost:4000/customers",
        newUser
      );

      setSuccess("✅ ثبت‌نام با موفقیت انجام شد");
      setLoading(false);

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error) {
      console.error("Error:", error);
      setError("❌ خطا در ارتباط با سرور");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-blue-400/10 -z-10" />

      {/* Floating Shapes */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl" />

      <div className="relative min-h-screen flex items-center justify-center p-6 py-10">
        {/* Back Button */}
        <Link
          href="/"
          className="absolute top-6 right-6 p-2.5 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-500" />
        </Link>

        <div className="w-full max-w-md">
          {/* Logo & Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg shadow-blue-500/30 mb-4">
              <Building2 className="w-7 h-7 text-white" />
            </div>

            <h1 className="text-xl font-bold text-slate-900">
              فولادیار کوروش
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              ایجاد حساب کاربری
            </p>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200 p-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-6">
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span className="text-[10px] font-medium text-blue-700">
                ثبت‌نام جدید
              </span>
            </div>

            {error && (
              <div className="mb-5 p-3.5 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-2">
                <span className="text-lg">⚠️</span>
                {error}
              </div>
            )}

            {success && (
              <div className="mb-5 p-3.5 bg-green-50 border border-green-100 text-green-600 rounded-xl text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  نام کامل
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <User className="w-4 h-4" />
                  </div>

                  <input
                    ref={inputRef}
                    type="text"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setName(e.target.value)
                    }
                    placeholder="علی محمدی"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* National ID */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  کد ملی
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <User className="w-4 h-4" />
                  </div>

                  <input
                    type="text"
                    value={nationalId}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setNationalId(e.target.value)
                    }
                    placeholder="۱۲۳۴"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  تلفن
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>

                  <input
                    type="text"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPhone(e.target.value)
                    }
                    placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  آدرس
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-3.5 text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>

                  <input
                    type="text"
                    value={address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setAddress(e.target.value)
                    }
                    placeholder="تهران، خیابان آزادی"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  رمز عبور
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>

                  <input
                    type="password"
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  تکرار رمز عبور
                </label>

                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="••••••••"
                    className="w-full pr-10 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 text-white font-semibold rounded-xl transition-all duration-200 text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    در حال ثبت‌نام...
                  </div>
                ) : (
                  "ثبت‌نام"
                )}
              </button>
            </form>

            {/* Footer Links */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500">
                قبلاً ثبت‌نام کردید؟{" "}
                <Link
                  href="/login"
                  className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition"
                >
                  ورود
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-[11px] text-slate-400 mt-6">
            گروه فولادیار کوروش © ۱۴۰۵
          </p>
        </div>
      </div>
    </div>
  );
}
