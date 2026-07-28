import {
  ArrowRight,
  BedDouble,
  BellRing,
  CalendarDays,
  Compass,
  ConciergeBell,
  Coffee,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wind,
  Dumbbell,
  Car,
  Shirt,
  Tv,
  IceCreamCone,
  ChevronRight,
  CheckCircle2,
  Clock3,
  Sofa,
  BadgeCheck,
  UserPlus,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const featuredRooms = [
  {
    title: "Ocean View Suite",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    price: "$320/night",
    rating: "4.9",
    description: "Panoramic views, private lounge, and a king-size bed.",
    amenities: ["King bed", "Breakfast", "Balcony"],
  },
  {
    title: "Royal Deluxe",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    price: "$245/night",
    rating: "4.8",
    description: "Refined interiors with premium bath amenities and workspace.",
    amenities: ["Workspace", "Spa access", "Fast Wi-Fi"],
  },
  {
    title: "Garden Residence",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    price: "$285/night",
    rating: "4.7",
    description: "Quiet retreat with soft lighting and a private terrace.",
    amenities: ["Terrace", "Mini bar", "Parking"],
  },
];

const roomCategories = [
  { name: "Standard", description: "Comfort-first stay", price: "$180" },
  { name: "Deluxe", description: "More space, more light", price: "$220" },
  { name: "Suite", description: "Premium comfort", price: "$320" },
  { name: "Family", description: "Perfect for groups", price: "$260" },
  { name: "Luxury", description: "Signature indulgence", price: "$420" },
];

const popularRooms = [
  { name: "Skyline Loft", price: "$310", badge: "Best Seller" },
  { name: "Harbor Villa", price: "$295", badge: "Trending" },
  { name: "Moonlight Penthouse", price: "$460", badge: "Premium" },
];

const amenities = [
  { title: "Wi-Fi", description: "High-speed connection in every room", icon: Wifi },
  { title: "Air Conditioning", description: "Automated comfort all day", icon: Wind },
  { title: "Smart TV", description: "4K entertainment with streaming apps", icon: Tv },
  { title: "Breakfast", description: "Gourmet buffet and room service", icon: Coffee },
  { title: "Balcony", description: "Private outdoor retreat", icon: Home },
  { title: "Parking", description: "Secure valet and self-parking", icon: Car },
  { title: "Mini Bar", description: "Curated drinks and treats", icon: IceCreamCone },
  { title: "Room Service", description: "Round-the-clock attentive service", icon: ConciergeBell },
];

const whyChoose = [
  { title: "Best Price Guarantee", description: "Competitive rates with no hidden fees.", icon: BadgeCheck },
  { title: "24/7 Support", description: "Friendly experts available anytime", icon: BellRing },
  { title: "Secure Booking", description: "Protected payments and instant confirmation.", icon: ShieldCheck },
  { title: "Prime Location", description: "Minutes from the waterfront and downtown.", icon: Compass },
  { title: "Luxury Experience", description: "Thoughtfully designed rooms and spa access.", icon: Sparkles },
  { title: "Easy Cancellation", description: "Flexible changes when plans shift.", icon: HeartHandshake },
];

const offers = [
  { title: "Summer Escape", subtitle: "Save up to 30%", description: "Book three nights and enjoy breakfast included." },
  { title: "Weekend Delight", subtitle: "Limited time", description: "Complimentary late checkout on selected suites." },
  { title: "Family Retreat", subtitle: "Free upgrade", description: "Stay 2 nights and receive a room upgrade." },
];

const services = [
  { title: "Restaurant", description: "Seasonal cuisine and chef’s tasting menus", icon: UtensilsCrossed },
  { title: "Spa", description: "Restore with wellness rituals and massages", icon: Trees },
  { title: "Swimming Pool", description: "Infinity views and private cabanas", icon: Waves },
  { title: "Gym", description: "Modern equipment with personal coaching", icon: Dumbbell },
  { title: "Conference Hall", description: "Fully equipped spaces for memorable events", icon: Sofa },
];

const facilities = [
  { title: "Concierge", description: "Tailored visits and local recommendations", icon: Compass },
  { title: "24/7 Front Desk", description: "Always ready for check-in or assistance", icon: Clock3 },
  { title: "Luxury Lounge", description: "A relaxing atmosphere for guests", icon: Sparkles },
  { title: "Airport Pickup", description: "Seamless transfers from arrival to departure", icon: Car },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}

function FeatureCard({ title, description, icon: Icon }) {
  return (
    <Card className="group glass-card rounded-2xl">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </CardContent>
    </Card>
  );
}

function RoomCard({ room }) {
  return (
    <Card className="group overflow-hidden glass-card rounded-2xl">
      <div className="img-zoom-container h-52 relative">
        <img
          src={room.image}
          alt={room.title}
          className="img-zoom-target h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute top-3 right-3 rounded-full bg-slate-900/80 backdrop-blur px-3 py-1 text-xs font-semibold text-amber-400 border border-amber-400/30">
          ★ {room.rating}
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">{room.title}</h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2">{room.description}</p>
        
        <div className="my-4 flex flex-wrap gap-1.5">
          {room.amenities.map((item) => (
            <span key={item} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {item}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Starting at</p>
            <p className="text-lg font-bold text-slate-900">{room.price}</p>
          </div>
          <Button asChild size="sm" className="rounded-xl btn-hover-effect">
            <Link to="/login">
              Book Room
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5 lg:px-8">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/30 group-hover:scale-105 transition-transform">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-primary transition-colors">Aurelia Hotel</p>
              <p className="text-[11px] text-slate-500 font-medium">Luxury stays, effortless booking</p>
            </div>
          </a>

          {/* Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-primary font-semibold nav-link-indicator py-1">
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Prominent Register & Login */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button asChild variant="ghost" size="sm" className="font-semibold text-slate-700 hover:text-slate-900 rounded-xl">
              <Link to="/login" className="flex items-center gap-1.5">
                <LogIn className="h-4 w-4 text-slate-500" />
                Login
              </Link>
            </Button>
            <Button asChild size="sm" className="rounded-xl px-4 font-semibold btn-hover-effect shadow-md shadow-primary/25">
              <Link to="/register" className="flex items-center gap-1.5">
                <UserPlus className="h-4 w-4" />
                Register
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="home" className="space-y-16 lg:space-y-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-transform duration-1000"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />

          <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-4 sm:px-6 py-20 lg:px-8">
            <AnimatedSection variant="slide-up">
              <div className="max-w-3xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur shadow-sm">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  Premium Hospitality & Timeless Elegance
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-tight">
                  Elevate every stay with timeless luxury.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                  Discover a modern hotel experience designed for business travelers, vacationers, and unforgettable escapes.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild size="lg" className="rounded-xl px-7 text-base font-semibold btn-hover-effect shadow-xl shadow-primary/40">
                    <Link to="/register" className="flex items-center gap-2">
                      Get Started <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-xl border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur font-semibold">
                    <a href="#rooms">Explore Rooms</a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>

            {/* Quick Availability Widget */}
            <AnimatedSection variant="slide-up" delay={200} className="mt-12">
              <div id="availability" className="grid gap-6 rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8 shadow-2xl backdrop-blur-xl lg:grid-cols-[1.2fr_0.8fr]">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">Check-in Date</Label>
                    <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/50 px-3.5 py-2 text-sm text-slate-100">
                      <CalendarDays className="h-4 w-4 text-primary" />
                      <Input type="date" defaultValue="2026-08-01" className="border-0 bg-transparent p-0 text-slate-100 focus-visible:ring-0" />
                    </div>
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">Check-out Date</Label>
                    <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/50 px-3.5 py-2 text-sm text-slate-100">
                      <CalendarDays className="h-4 w-4 text-primary" />
                      <Input type="date" defaultValue="2026-08-05" className="border-0 bg-transparent p-0 text-slate-100 focus-visible:ring-0" />
                    </div>
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">Guests</Label>
                    <Select defaultValue="2">
                      <SelectTrigger className="rounded-xl border-white/15 bg-slate-950/50 text-slate-100">
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/15 text-white">
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="6">6 Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">Room Type</Label>
                    <Select defaultValue="suite">
                      <SelectTrigger className="rounded-xl border-white/15 bg-slate-950/50 text-slate-100">
                        <SelectValue placeholder="Room type" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/15 text-white">
                        <SelectItem value="suite">Ocean View Suite</SelectItem>
                        <SelectItem value="deluxe">Royal Deluxe</SelectItem>
                        <SelectItem value="family">Family Residence</SelectItem>
                        <SelectItem value="luxury">Moonlight Penthouse</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-slate-950/70 p-6 border border-white/10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Instant Reservation</p>
                    <h2 className="mt-2 text-2xl font-bold text-white">Reserve your preferred room in seconds.</h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Fast check-in, premium amenities, and ocean views await your arrival.
                    </p>
                  </div>
                  <Button asChild size="lg" className="mt-6 w-full rounded-xl font-semibold btn-hover-effect">
                    <Link to="/login" className="flex items-center justify-center gap-2">
                      Check Availability & Book <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Featured Rooms */}
        <section id="rooms" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-up">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Featured Stays"
                title="Designed for comfort, crafted for luxury."
                description="Every suite blends elevated interior design, attentive room service, and quiet luxury."
              />
              <Button asChild variant="outline" className="rounded-xl font-semibold border-slate-300">
                <Link to="/login" className="flex items-center gap-1.5">
                  Browse All Suites <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room, idx) => (
              <AnimatedSection key={room.title} variant="slide-up" delay={idx * 150}>
                <RoomCard room={room} />
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-up">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Room Categories"
                title="Choose the ideal fit for your trip."
                description="From single retreats to expansive penthouses, every room offers distinct comfort."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {roomCategories.map((category, idx) => (
              <AnimatedSection key={category.name} variant="zoom-in" delay={idx * 100}>
                <Card className="group glass-card rounded-2xl h-full">
                  <CardContent className="p-5 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{category.name}</h3>
                        <BedDouble className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-xs text-slate-600">{category.description}</p>
                    </div>
                    <p className="mt-4 text-lg font-bold text-slate-900">From {category.price}<span className="text-xs font-normal text-slate-500">/night</span></p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Popular Rooms Highlight */}
        <section className="border-y border-slate-200/80 bg-slate-900 text-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="slide-left">
              <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Guest Favorites</p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Our most sought-after signature suites.</h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid gap-6 md:grid-cols-3">
              {popularRooms.map((room, idx) => (
                <AnimatedSection key={room.name} variant="slide-up" delay={idx * 150}>
                  <Card className="group rounded-2xl bg-slate-950 border border-slate-800 text-white shadow-xl hover:border-primary/40 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="rounded-full bg-primary/20 border border-primary/30 px-3 py-1 text-xs font-semibold text-primary">
                          {room.badge}
                        </span>
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="h-4 w-4 fill-amber-400" />
                          <span className="text-xs font-bold">4.9</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{room.name}</h3>
                      <p className="mt-2 text-xs text-slate-400">Quiet luxury, private ocean balcony, and personalized concierge.</p>
                      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
                        <p className="text-xl font-bold">{room.price}<span className="text-xs text-slate-400 font-normal">/night</span></p>
                        <Button asChild size="sm" className="rounded-xl font-semibold btn-hover-effect">
                          <Link to="/register">Reserve Suite</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-up">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Room Amenities"
                title="Every detail designed for effortless comfort."
                description="Experience modern essentials, fast connectivity, and refined hospitality in every stay."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.title} variant="slide-up" delay={idx * 80}>
                  <Card className="group glass-card rounded-2xl h-full">
                    <CardContent className="p-5">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-right">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Why Choose Aurelia"
                title="Hospitality built around confidence and comfort."
                description="From instant booking to 24/7 concierge support, we make your journey seamless."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, idx) => (
              <AnimatedSection key={item.title} variant="slide-up" delay={idx * 100}>
                <FeatureCard title={item.title} description={item.description} icon={item.icon} />
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-up">
            <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white shadow-2xl">
              <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12 items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">About Our Hotel</p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl leading-snug">
                    A sanctuary where polished design meets warm, personal service.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    Aurelia Hotel offers luxury accommodations, fine dining, spa rituals, and attentive 24/7 concierge service for vacationers and corporate guests alike.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 backdrop-blur">
                      <p className="text-2xl font-bold text-white">98%</p>
                      <p className="text-xs text-slate-300">Guest Satisfaction</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 backdrop-blur">
                      <p className="text-2xl font-bold text-white">24</p>
                      <p className="text-xs text-slate-300">Luxury Suites</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 backdrop-blur">
                      <p className="text-2xl font-bold text-amber-400">4.9 / 5</p>
                      <p className="text-xs text-slate-300">Average Rating</p>
                    </div>
                  </div>
                  <Button asChild size="lg" className="mt-8 rounded-xl font-semibold btn-hover-effect">
                    <Link to="/register" className="flex items-center gap-2">
                      Join Lumina Grand Rewards <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary border border-primary/30">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-lg font-bold">Prime Waterfront Location</p>
                      <p className="text-xs text-slate-300">Minutes from the city harbor and financial district.</p>
                    </div>
                  </div>
                  <div className="space-y-3 pt-2">
                    {[
                      "Private airport pickup and luxury transfer",
                      "Boutique lounge with panoramic views",
                      "Personal concierge-led local excursions",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-900/60 px-4 py-3 text-xs font-medium text-slate-200 border border-white/5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </AnimatedSection>
        </section>

        {/* Offers & Services */}
        <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection variant="slide-up">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Exclusive Offers"
                title="Seasonal deals & guest privileges."
                description="Take advantage of limited-time packages tailored for unforgettable escapes."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-5 md:grid-cols-3 mb-16">
            {offers.map((offer, idx) => (
              <AnimatedSection key={offer.title} variant="slide-up" delay={idx * 150}>
                <Card className="group glass-card rounded-2xl h-full flex flex-col justify-between">
                  <CardContent className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{offer.subtitle}</span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">{offer.title}</h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{offer.description}</p>
                    <Button asChild variant="ghost" className="mt-4 p-0 h-auto text-primary font-semibold hover:bg-transparent">
                      <Link to="/register" className="flex items-center gap-1">
                        Claim Offer <ChevronRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection variant="slide-up">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Hotel Facilities"
                title="Everything for a seamless, luxurious stay."
                description="From gourmet dining to wellness therapy, explore our premium services."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <AnimatedSection key={service.title} variant="zoom-in" delay={idx * 80}>
                  <Card className="group glass-card rounded-2xl h-full">
                    <CardContent className="p-5">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white group-hover:bg-primary transition-colors duration-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">{service.title}</h3>
                      <p className="mt-1 text-xs text-slate-600">{service.description}</p>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
          <AnimatedSection variant="slide-up">
            <div className="mb-8">
              <SectionHeading
                eyebrow="Visual Gallery"
                title="A glimpse of atmosphere, design, and scenery."
                description="Curated spaces crafted to feel calm, elegant, and modern."
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <AnimatedSection key={`gallery-img-${index}`} variant="zoom-in" delay={index * 120} className={index === 0 ? "md:col-span-2" : ""}>
                <div className="img-zoom-container h-72 w-full rounded-2xl relative shadow-md">
                  <img
                    src={image}
                    alt={`Aurelia Hotel property gallery ${index + 1}`}
                    className="img-zoom-target h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 py-10 text-xs text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-base font-extrabold text-slate-900">Aurelia Hotel & Resort</p>
            <p className="mt-1 max-w-md text-slate-500">Luxury accommodations and 24/7 guest services. Experience ultimate comfort.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-medium">
            <a href="mailto:hello@aureliahotel.com" className="hover:text-primary transition-colors">
              hello@aureliahotel.com
            </a>
            <a href="tel:+18005550199" className="hover:text-primary transition-colors">
              +1 (800) 555-0199
            </a>
            <Link to="/register" className="text-primary font-bold hover:underline">
              Register Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
