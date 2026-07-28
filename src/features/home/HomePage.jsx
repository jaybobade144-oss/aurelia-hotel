import {
  ArrowRight,
  Bath,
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
  UserRound,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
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
  { title: "Airport Pickup", description: "Seamless transfers from arrival to departure", icon: Car },
  { title: "Free Wi-Fi", description: "Stay connected throughout the property", icon: Wifi },
  { title: "Parking", description: "Secure parking with valet assistance", icon: Car },
  { title: "Laundry", description: "Fast turnaround and premium care", icon: Shirt },
  { title: "Room Service", description: "Curated meals delivered with care", icon: ConciergeBell },
];

const facilities = [
  { title: "Concierge", description: "Tailored visits and local recommendations", icon: Compass },
  { title: "24/7 Front Desk", description: "Always ready for check-in or assistance", icon: Clock3 },
  { title: "Luxury Lounge", description: "A relaxing atmosphere for guests", icon: Sparkles },
  { title: "Wellness Center", description: "Massage, sauna, and wellness therapy", icon: Bath },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg text-slate-600">{description}</p>
    </div>
  );
}

function FeatureCard({ title, description, icon: Icon }) {
  return (
    <Card className="border-slate-200/80 bg-white/80 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </CardContent>
    </Card>
  );
}

function RoomCard({ room }) {
  return (
    <Card className="overflow-hidden border-slate-200/80 bg-white shadow-sm">
      <img src={room.image} alt={room.title} className="h-52 w-full object-cover" loading="lazy" decoding="async" />
      <CardContent className="p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{room.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{room.description}</p>
          </div>
          <div className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
            ★ {room.rating}
          </div>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {room.amenities.map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {item}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Starting at</p>
            <p className="text-lg font-semibold text-slate-900">{room.price}</p>
          </div>
          <Button size="sm" className="rounded-full">
            View details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight text-slate-900">Aurelia Hotel</p>
              <p className="text-sm text-slate-500">Luxury stays, effortless booking</p>
            </div>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-slate-900">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link to="/login">Login</Link>
            </Button>
            <Button className="rounded-full px-5">Sign up</Button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-950/40" />
          <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-slate-200 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Premium hospitality, refined comfort
              </div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
                Elevate every stay with timeless luxury.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Discover a modern hotel experience designed for business travelers, vacationers, and unforgettable escapes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full px-7">
                <a href="#availability">Book now <ArrowRight className="h-4 w-4" /></a>
              </Button>
                <Button variant="outline" size="lg" className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Explore rooms
                </Button>
              </div>
            </div>

            <div id="availability" className="mt-12 grid gap-5 rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl lg:grid-cols-[1.2fr_0.8fr]">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="mb-2 block text-sm text-slate-200">Check-in</Label>
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-slate-100">
                    <CalendarDays className="h-4 w-4" />
                    <Input type="date" className="border-0 bg-transparent p-0 text-slate-100" />
                  </div>
                </div>
                <div>
                  <Label className="mb-2 block text-sm text-slate-200">Check-out</Label>
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-slate-100">
                    <CalendarDays className="h-4 w-4" />
                    <Input type="date" className="border-0 bg-transparent p-0 text-slate-100" />
                  </div>
                </div>
                <div>
                  <Label className="mb-2 block text-sm text-slate-200">Guests</Label>
                  <Select defaultValue="2">
                    <SelectTrigger className="rounded-2xl border-white/10 bg-slate-950/40 text-slate-100">
                      <SelectValue placeholder="Guests" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Guest</SelectItem>
                      <SelectItem value="2">2 Guests</SelectItem>
                      <SelectItem value="4">4 Guests</SelectItem>
                      <SelectItem value="6">6 Guests</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block text-sm text-slate-200">Room type</Label>
                  <Select defaultValue="suite">
                    <SelectTrigger className="rounded-2xl border-white/10 bg-slate-950/40 text-slate-100">
                      <SelectValue placeholder="Room type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="suite">Suite</SelectItem>
                      <SelectItem value="deluxe">Deluxe</SelectItem>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-[1.5rem] bg-slate-950/60 p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Availability</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Reserve your preferred room in minutes.</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Fast check-in, premium amenities, and unforgettable views await you.
                  </p>
                </div>
                <Button size="lg" className="mt-6 w-full rounded-full">
                  Search rooms <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="rooms" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Featured rooms"
              title="Designed for comfort, crafted for unforgettable stays."
              description="Every suite blends elevated design, attentive service, and understated luxury for every traveler."
            />
            <Button variant="outline" className="rounded-full">
              Explore all rooms <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.title} room={room} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Room categories"
              title="Choose the ideal fit for your stay."
              description="From calm retreats to expansive suites, every category offers distinct comfort and style."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {roomCategories.map((category) => (
              <Card key={category.name} className="border-slate-200/80 bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
                    <BedDouble className="h-5 w-5 text-slate-400" />
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{category.description}</p>
                  <p className="mt-4 text-xl font-semibold text-slate-900">From {category.price}/night</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200/80 bg-white/70 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Popular rooms"
                title="Our most loved stays and premium picks."
                description="Guests return for the atmosphere, service, and thoughtful amenities that set us apart."
              />
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {popularRooms.map((room) => (
                <Card key={room.name} className="border-slate-200/80 bg-slate-950 text-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                        {room.badge}
                      </p>
                      <div className="flex items-center gap-1 text-amber-300">
                        <Star className="h-4 w-4" />
                        <span className="text-sm font-medium">4.9</span>
                      </div>
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold">{room.name}</h3>
                    <p className="mt-2 text-sm text-slate-300">Quiet luxury, seamless comfort, and elevated details.</p>
                    <div className="mt-6 flex items-center justify-between">
                      <p className="text-xl font-semibold">${room.price}/night</p>
                      <Button className="rounded-full bg-white text-slate-900 hover:bg-slate-100">
                        Reserve
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Room amenities"
              title="Every detail designed for effortless comfort."
              description="Experience thoughtful touches, elevated essentials, and refined hospitality in every room."
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {amenities.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-slate-200/80 bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Why choose us"
              title="A hotel experience built around confidence and comfort."
              description="From seamless booking to exceptional support, every touchpoint is optimized for convenience."
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return <FeatureCard key={item.title} title={item.title} description={item.description} icon={Icon} />;
            })}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <Card className="overflow-hidden border-slate-200/80 bg-gradient-to-br from-slate-950 to-slate-800 text-white shadow-xl">
            <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">About our hotel</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  A sanctuary where polished design meets warm, personal service.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                  Since opening our doors, Aurelia Hotel has been known for thoughtful architecture, intimate service, and memorable stays for both leisure and business guests.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                    <p className="text-2xl font-semibold">98%</p>
                    <p className="text-sm text-slate-300">Guest satisfaction</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                    <p className="text-2xl font-semibold">24</p>
                    <p className="text-sm text-slate-300">Luxury suites</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                    <p className="text-2xl font-semibold">4.9/5</p>
                    <p className="text-sm text-slate-300">Average rating</p>
                  </div>
                </div>
                <Button size="lg" className="mt-8 rounded-full bg-white text-slate-900 hover:bg-slate-100">
                  Learn more <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">Prime location</p>
                    <p className="text-sm text-slate-300">A short stroll from the marina and city center.</p>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    "Private airport transfers",
                    "Boutique lounge and rooftop terrace",
                    "Concierge-led local recommendations",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-900/30 px-4 py-3 text-sm text-slate-200">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Special offers"
              title="Seasonal deals and exclusive perks."
              description="Take advantage of limited-time offers crafted for your ideal escape."
            />
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {offers.map((offer) => (
              <Card key={offer.title} className="border-slate-200/80 bg-white shadow-sm">
                <CardContent className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{offer.subtitle}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{offer.description}</p>
                  <Button variant="ghost" className="mt-6 px-0 text-slate-900">
                    Claim offer <ChevronRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Services"
              title="Everything you need, from arrival to departure."
              description="Premium services and thoughtful facilities keep your stay smooth, indulgent, and memorable."
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="border-slate-200/80 bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Facilities"
              title="Designed for modern travelers and elevated retreats."
              description="From wellness to concierge care, our facilities support every moment of your stay."
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <Card key={facility.title} className="border-slate-200/80 bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{facility.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{facility.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Photo gallery"
              title="A glimpse of the atmosphere, design, and view."
              description="Every corner of our property has been curated to feel calm, luxurious, and effortlessly welcoming."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {galleryImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Hotel gallery ${index + 1}`}
                className={`h-72 w-full rounded-[1.5rem] object-cover ${index === 0 ? "md:col-span-2 md:h-80" : ""}`}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-slate-200/80 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-lg font-semibold text-slate-900">Aurelia Hotel</p>
            <p className="mt-2 max-w-xl">Reserve your stay with a refined, modern experience crafted for comfort and convenience.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:hello@aureliahotel.com" className="transition hover:text-slate-900">
              hello@aureliahotel.com
            </a>
            <a href="tel:+18005550199" className="transition hover:text-slate-900">
              +1 (800) 555-0199
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
