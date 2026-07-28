import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Hotel, ShieldCheck, User, Star, Zap, Lock, Mail, ArrowRight, UserPlus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("quick"); // "quick" or "form"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("customer");

  const handleQuickLogin = (role) => {
    login(role);
    toast.success(`Welcome back! Logged in as ${role === "admin" ? "Administrator" : "Guest"}`);
    navigate(role === "admin" ? "/admin/dashboard" : "/customer/dashboard");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    login(selectedRole);
    toast.success(`Welcome back! Logged in as ${selectedRole === "admin" ? "Administrator" : "Guest"}`);
    navigate(selectedRole === "admin" ? "/admin/dashboard" : "/customer/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[hsl(224,71.4%,4.1%)] py-12 px-4 sm:px-6">
      {/* Animated background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-500/20 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4 shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
            <Hotel className="h-8 w-8 text-white" />
          </Link>
          <h1 className="text-3xl font-extrabold text-white mb-1 tracking-tight sm:text-4xl">
            Lumina Grand
          </h1>
          <p className="text-white/50 text-sm">
            Sign in to access your hotel account
          </p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl border border-white/15">
          {/* View mode toggle */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/5 border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab("quick")}
              className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "quick" ? "bg-primary text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Quick Demo Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("form")}
              className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "form" ? "bg-primary text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Email & Password
            </button>
          </div>

          {activeTab === "quick" ? (
            <div className="space-y-4">
              <div className="text-center mb-4">
                <p className="text-white/70 text-xs">Choose a demo profile for instant access</p>
              </div>

              {/* Admin Login */}
              <button
                onClick={() => handleQuickLogin("admin")}
                className="group w-full flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 hover:border-primary/50 transition-all duration-300 text-left active:scale-[0.99]"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-base">Sign In as Admin</p>
                  <p className="text-white/50 text-xs">Full control over rooms, bookings & staff</p>
                </div>
                <div className="text-white/30 group-hover:text-primary transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </button>

              {/* Customer Login */}
              <button
                onClick={() => handleQuickLogin("customer")}
                className="group w-full flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 hover:border-emerald-400/50 transition-all duration-300 text-left active:scale-[0.99]"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
                  <User className="h-6 w-6 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-base">Sign In as Guest</p>
                  <p className="text-white/50 text-xs">Browse rooms & manage your reservations</p>
                </div>
                <div className="text-white/30 group-hover:text-emerald-400 transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <Label className="text-white/80 text-xs font-medium mb-1.5 block">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                  <Input
                    type="email"
                    required
                    placeholder="guest@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label className="text-white/80 text-xs font-medium mb-1.5 block">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                  <Input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label className="text-white/80 text-xs font-medium mb-1.5 block">Account Portal</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("customer")}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      selectedRole === "customer"
                        ? "bg-primary/20 border-primary text-white"
                        : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    Guest Portal
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("admin")}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      selectedRole === "admin"
                        ? "bg-primary/20 border-primary text-white"
                        : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    Admin Portal
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-11 rounded-xl font-semibold mt-2 btn-hover-effect">
                Sign In to Account
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </form>
          )}

          {/* Registration Promotion Link */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col items-center gap-3 text-center">
            <p className="text-white/60 text-xs">
              Don't have an account yet?
            </p>
            <Button asChild variant="outline" size="sm" className="w-full border-white/20 text-white bg-white/5 hover:bg-white/15 gap-2 rounded-xl">
              <Link to="/register">
                <UserPlus className="h-4 w-4 text-emerald-400" />
                Register New Account
              </Link>
            </Button>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-white/30 text-xs mt-6">
          <Link to="/" className="hover:text-white transition-colors">← Back to Lumina Grand Home</Link>
        </p>
      </div>
    </div>
  );
}
