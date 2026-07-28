import { useNavigate } from "react-router-dom";
import { Hotel, ShieldCheck, User, Star, Zap, Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    toast.success(`Welcome! Logged in as ${role === "admin" ? "Administrator" : "Guest"}`);
    navigate(role === "admin" ? "/admin/dashboard" : "/customer/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[hsl(224,71.4%,4.1%)]">
      {/* Animated background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-500/20 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-[80px]" />

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo & Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-6 shadow-2xl shadow-primary/40">
            <Hotel className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
            Lumina Grand
          </h1>
          <p className="text-white/50 text-base">
            Hotel Management System
          </p>
        </div>

        {/* Login Card */}
        <div className="glass rounded-2xl p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <h2 className="text-lg font-semibold text-white mb-1">Welcome back</h2>
            <p className="text-white/50 text-sm">Choose your portal to continue</p>
          </div>

          <div className="space-y-4">
            {/* Admin Login */}
            <button
              onClick={() => handleLogin("admin")}
              className="group w-full flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 hover:border-primary/40 transition-all duration-200 text-left"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-base">Login as Admin</p>
                <p className="text-white/50 text-sm">Full access to hotel management</p>
              </div>
              <div className="text-white/30 group-hover:text-primary/70 transition-colors">
                →
              </div>
            </button>

            {/* Customer Login */}
            <button
              onClick={() => handleLogin("customer")}
              className="group w-full flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 hover:border-emerald-400/40 transition-all duration-200 text-left"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
                <User className="h-6 w-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-base">Login as Guest</p>
                <p className="text-white/50 text-sm">Browse rooms & manage bookings</p>
              </div>
              <div className="text-white/30 group-hover:text-emerald-400/70 transition-colors">
                →
              </div>
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center justify-center gap-4 text-white/30 text-xs">
              <span className="flex items-center gap-1"><Lock className="h-3 w-3" /> Secure</span>
              <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> Instant access</span>
              <span className="flex items-center gap-1"><Star className="h-3 w-3" /> No password required</span>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-white/25 text-xs mt-6">
          Demo application — all data stored locally in your browser
        </p>
      </div>
    </div>
  );
}
