import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Hotel, User, Mail, Lock, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { storage } from "@/services/storage";
import { toast } from "sonner";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Create user profile in storage
      const [firstName = "", ...lastNameParts] = formData.fullName.trim().split(" ");
      const lastName = lastNameParts.join(" ");

      storage.customerProfile.set({
        firstName,
        lastName,
        email: formData.email,
        phone: formData.phone || "+1 (555) 019-2834",
      });

      // Login session
      login(formData.role);
      toast.success(`Account created successfully! Welcome, ${formData.fullName}`);
      
      navigate(formData.role === "admin" ? "/admin/dashboard" : "/customer/dashboard");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[hsl(224,71.4%,4.1%)] py-12 px-4 sm:px-6">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[130px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-emerald-500/20 blur-[120px] animate-pulse" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary mb-4 shadow-xl shadow-primary/40 hover:scale-105 transition-transform">
            <Hotel className="h-7 w-7 text-white" />
          </Link>
          <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Join Lumina Grand
          </h1>
          <p className="text-white/60 text-sm mt-1">
            Create an account to manage your bookings and unlock exclusive guest privileges
          </p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl border border-white/15">
          {/* Role selector tab */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "customer" })}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                formData.role === "customer"
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <User className="h-4 w-4" />
              Guest Account
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "admin" })}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                formData.role === "admin"
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Staff / Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <Label className="text-white/80 text-xs font-medium mb-1.5 block">Full Name *</Label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                <Input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label className="text-white/80 text-xs font-medium mb-1.5 block">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                <Input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <Label className="text-white/80 text-xs font-medium mb-1.5 block">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                <Input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label className="text-white/80 text-xs font-medium mb-1.5 block">Password *</Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                <Input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-primary/60 rounded-xl"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl text-base font-semibold mt-4 btn-hover-effect"
            >
              {loading ? "Creating Account..." : "Complete Registration"}
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </form>

          {/* Footer switch to Login */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <p className="text-white/60 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-semibold hover:underline">
                Log in here
              </Link>
            </p>
          </div>
        </div>

        {/* Home link */}
        <p className="text-center text-white/40 text-xs mt-6">
          <Link to="/" className="hover:text-white transition-colors">← Back to Lumina Grand Home</Link>
        </p>
      </div>
    </div>
  );
}
