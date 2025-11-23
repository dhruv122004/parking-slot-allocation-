// src/App.tsx
import React, { useEffect, useState } from "react";
import {
  MapPin,
  Car,
  Clock,
  Star,
  Phone,
  Mail,
  Plus,
  Search,
  Filter,
  Menu,
  X,
} from "lucide-react";

/*
  Uploaded demo image path (available in the environment you provided):
  /mnt/data/5296263d-6a16-419d-91bc-51f0b99d1b12.png
*/

/* -------------------- Types -------------------- */
type Role = "owner" | "customer";

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  password: string; // plaintext for demo only
  role: Role;
}

interface ParkingSlot {
  id: number;
  title: string;
  location: string;
  area: string;
  price: number;
  type: "covered" | "open" | "basement";
  available: boolean;
  rating: number;
  distance: string;
  features: string[];
  contact: string;
  image: string;
  ownerName: string;
  ownerId?: number;
}

interface BookedSlot extends ParkingSlot {
  bookingId: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  bookedDate: string; // YYYY-MM-DD
  timeSlot: string;
  ownerId?: number;
}

interface BookingFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  timeSlot: string;
  startDate: string;
}

/* -------------------- Mock Data -------------------- */
const uploadedImagePath = "/mnt/data/5296263d-6a16-419d-91bc-51f0b99d1b12.png";

// Replace your existing mockParkingSlots with this block (12 demo slots)
const mockParkingSlots: ParkingSlot[] = [
  {
    id: 1,
    title: "Secure Covered Parking",
    location: "Camp Road, Belgaum",
    area: "Camp",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.8,
    distance: "0.5 km",
    features: ["CCTV", "Security Guard", "24/7 Access"],
    contact: "+91 9876543210",
    image: "https://images.pexels.com/photos/63294/autos-technology-vw-multi-storey-car-park-63294.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Rajesh Kumar"
  },
  {
    id: 2,
    title: "Open Parking Near Mall",
    location: "Tilakwadi, Belgaum",
    area: "Tilakwadi",
    price: 500,
    type: "open",
    available: true,
    rating: 4.5,
    distance: "1.2 km",
    features: ["Well Lit", "Easy Access", "Near Shopping"],
    contact: "+91 9876543211",
    image: "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Priya Desai"
  },
  {
    id: 3,
    title: "Basement Parking",
    location: "Angol, Belgaum",
    area: "Angol",
    price: 500,
    type: "basement",
    available: false,
    rating: 4.9,
    distance: "2.1 km",
    features: ["Climate Controlled", "Valet Service", "Car Wash"],
    contact: "+91 9876543212",
    image: "https://images.pexels.com/photos/3954635/pexels-photo-3954635.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Amit Patil"
  },
  {
    id: 4,
    title: "House Parking Space",
    location: "Shahapur, Belgaum",
    area: "Shahapur",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.6,
    distance: "1.8 km",
    features: ["Gated Community", "Safe Area", "24/7 Access"],
    contact: "+91 9876543213",
    image: "https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Sunita Joshi"
  },
  {
    id: 5,
    title: "Commercial Complex Parking",
    location: "Nehru Nagar, Belgaum",
    area: "Nehru Nagar",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.7,
    distance: "0.8 km",
    features: ["Business Hours", "Reception", "Secure Entry"],
    contact: "+91 9876543214",
    image: "https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Mohan Reddy"
  },
  {
    id: 6,
    title: "Hanuman Nagar Covered Parking",
    location: "Hanuman Nagar, Belgaum",
    area: "Hanuman Nagar",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.6,
    distance: "1.5 km",
    features: ["CCTV", "24/7 Access", "Reserved Spots"],
    contact: "+91 9876543215",
    image: "https://images.pexels.com/photos/63294/autos-technology-vw-multi-storey-car-park-63294.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Vikram Singh"
  },
  {
    id: 7,
    title: "Shiv Basav Nagar Open Parking",
    location: "Shiv Basav Nagar, Belgaum",
    area: "Shiv Basav Nagar",
    price: 500,
    type: "open",
    available: true,
    rating: 4.4,
    distance: "2.0 km",
    features: ["Well Lit", "Easy Access", "Spacious"],
    contact: "+91 9876543216",
    image: "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Deepika Nair"
  },
  {
    id: 8,
    title: "Club Road Premium Parking",
    location: "Club Road, Belgaum",
    area: "Club Road",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.8,
    distance: "1.0 km",
    features: ["Premium Service", "Valet Available", "24/7 Security"],
    contact: "+91 9876543217",
    image: "https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Arun Kadam"
  },
  {
    id: 9,
    title: "Ramnagar Safe Parking",
    location: "Ramnagar, Belgaum",
    area: "Ramnagar",
    price: 500,
    type: "covered",
    available: true,
    rating: 4.5,
    distance: "1.3 km",
    features: ["Security Guard", "CCTV", "Well Maintained"],
    contact: "+91 9876543218",
    image: "https://images.pexels.com/photos/63294/autos-technology-vw-multi-storey-car-park-63294.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Suresh Rao"
  },
  {
    id: 10,
    title: "Gopal Nagar Basement Parking",
    location: "Gopal Nagar, Belgaum",
    area: "Gopal Nagar",
    price: 500,
    type: "basement",
    available: true,
    rating: 4.7,
    distance: "1.7 km",
    features: ["Climate Controlled", "Safe Entry", "Modern Facility"],
    contact: "+91 9876543219",
    image: "https://images.pexels.com/photos/3954635/pexels-photo-3954635.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Neha Verma"
  },
  {
    id: 11,
    title: "Vidyapeeth Open Lot Parking",
    location: "Vidyapeeth, Belgaum",
    area: "Vidyapeeth",
    price: 500,
    type: "open",
    available: true,
    rating: 4.3,
    distance: "2.5 km",
    features: ["Affordable", "Spacious", "Easy Access"],
    contact: "+91 9876543220",
    image: "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Rajesh Bhat"
  },
  {
    id: 12,
    title: "Main Road Covered Spots",
    location: "Main Road, Belgaum",
    area: "Main Road",
    price: 500,
    type: "covered",
    available: false,
    rating: 4.9,
    distance: "0.3 km",
    features: ["Central Location", "Security", "24/7 Access"],
    contact: "+91 9876543221",
    image: "https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg?auto=compress&cs=tinysrgb&w=800",
    ownerName: "Arjun Kumar"
  }
];


const belgaumAreas = [
  "Camp",
  "Tilakwadi",
  "Angol",
  "Shahapur",
  "Nehru Nagar",
  "Club Road",
  "Hanuman Nagar",
  "Shiv Basav Nagar",
  "Ramnagar",
  "Gopal Nagar",
  "Vidyapeeth",
  "Main Road",
];

const timeSlots = [
  "Full Day (24 Hours)",
  "Day Time (6 AM - 6 PM)",
  "Night Time (6 PM - 6 AM)",
  "Morning (6 AM - 12 PM)",
  "Afternoon (12 PM - 6 PM)",
  "Evening (6 PM - 12 AM)",
  "Late Night (12 AM - 6 AM)",
];

/* -------------------- Component -------------------- */
export default function App(): JSX.Element {
  /* ---------- app state ---------- */
  const [parkingSlots, setParkingSlots] = useState<ParkingSlot[]>(() => {
    const raw = localStorage.getItem("parkingSlots");
    if (raw) {
      try {
        return JSON.parse(raw) as ParkingSlot[];
      } catch {
        return mockParkingSlots;
      }
    }
    return mockParkingSlots;
  });

  const [bookedSlots, setBookedSlots] = useState<BookedSlot[]>(() => {
    const raw = localStorage.getItem("bookedSlots");
    if (raw) {
      try {
        return JSON.parse(raw) as BookedSlot[];
      } catch {
        return [];
      }
    }
    return [];
  });

  const [users, setUsers] = useState<User[]>(() => {
    const raw = localStorage.getItem("users");
    if (raw) {
      try {
        return JSON.parse(raw) as User[];
      } catch {
        return [];
      }
    }
    // seed a couple owners + a customer for convenience
    return [
      {
        id: 1001,
        name: "Rajesh Kumar",
        email: "rajesh@example.com",
        password: "pass123",
        phone: "+919876543210",
        role: "owner",
      },
      {
        id: 1002,
        name: "Priya Desai",
        email: "priya@example.com",
        password: "pass123",
        phone: "+919876543211",
        role: "owner",
      },
      {
        id: 2001,
        name: "Customer Demo",
        email: "customer@example.com",
        password: "cust123",
        role: "customer",
      },
    ];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("currentUser");
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  });

  const [theme, setTheme] = useState<string>(() => {
    return (localStorage.getItem("theme") as string) || "light";
  });

  /* ui state */
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlotForBooking, setSelectedSlotForBooking] =
    useState<ParkingSlot | null>(null);

  const [bookingFormData, setBookingFormData] = useState<BookingFormData>({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    timeSlot: "",
    startDate: "",
  });

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer" as Role,
  });

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    area: "",
    price: "",
    type: "covered",
    features: "",
    contact: "",
    image: "",
  });

  /* theme effect */
  useEffect(() => {
    if (theme === "dark") document.body.classList.add("dark");
    else document.body.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* persisters */
  useEffect(() => {
    localStorage.setItem("parkingSlots", JSON.stringify(parkingSlots));
  }, [parkingSlots]);

  useEffect(() => {
    localStorage.setItem("bookedSlots", JSON.stringify(bookedSlots));
  }, [bookedSlots]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [currentUser]);

  /* helper derived data */
  const isOwner = currentUser?.role === "owner";
  const filteredSlotsForCustomer = parkingSlots.filter((slot) => {
    // basic search + filter; owners won't use this view anyway
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !slot.title.toLowerCase().includes(q) &&
        !slot.location.toLowerCase().includes(q) &&
        !slot.area.toLowerCase().includes(q)
      )
        return false;
    }
    if (selectedArea && slot.area !== selectedArea) return false;
    if (selectedType && slot.type !== selectedType) return false;
    return true;
  });

  const ownerSlots = parkingSlots.filter(
    (slot) => slot.ownerId === currentUser?.id
  );

  const ownerBookings = bookedSlots.filter(
    (b) => b.ownerId === currentUser?.id
  );

  const myBookingsAsCustomer = bookedSlots.filter(
    (b) => b.customerEmail === currentUser?.email
  );

  /* -------------------- Auth handlers -------------------- */
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const found = users.find(
      (u) => u.email === authForm.email && u.password === authForm.password
    );
    if (!found) {
      alert("Invalid credentials");
      return;
    }
    setCurrentUser(found);
    setShowAuthModal(false);
    setAuthForm({ name: "", email: "", phone: "", password: "", role: "customer" });

    // If owner, jump to owner dashboard, otherwise home
    if (found.role === "owner") {
      setActiveSection("owner-dashboard");
      document.getElementById("owner-dashboard")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setActiveSection("home");
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRegister = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!authForm.name || !authForm.email || !authForm.password) {
      alert("Please fill required fields");
      return;
    }
    if (users.some((u) => u.email === authForm.email)) {
      alert("Email already registered");
      return;
    }
    const newUser: User = {
      id: Date.now(),
      name: authForm.name,
      email: authForm.email,
      phone: authForm.phone,
      password: authForm.password,
      role: authForm.role as Role,
    };
    setUsers((p) => [newUser, ...p]);
    setCurrentUser(newUser);
    setShowAuthModal(false);
    setAuthForm({ name: "", email: "", phone: "", password: "", role: "customer" });

    if (newUser.role === "owner") {
      setActiveSection("owner-dashboard");
      document.getElementById("owner-dashboard")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveSection("home");
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    alert("Logged out");
  };

  /* -------------------- NAV helper -------------------- */
  const scrollToSection = (section: string) => {
    // protect list-space navigation if user is not owner
    if (section === "list-space" && !isOwner) {
      // show owners-only prompt
      setAuthMode("login");
      setShowAuthModal(true);
      alert("Only owners can list parking spaces. Please register/login as an Owner.");
      return;
    }
    setActiveSection(section);
    setShowMobileMenu(false);
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  /* -------------------- Listing (Owner only) -------------------- */
  const handleListSpace = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentUser || currentUser.role !== "owner") {
      alert("Only owners can list spaces.");
      return;
    }

    if (
      !formData.title ||
      !formData.location ||
      !formData.area ||
      !formData.price ||
      !formData.contact
    ) {
      alert("Please fill required fields.");
      return;
    }

    const newSlot: ParkingSlot = {
      id: Date.now(),
      title: formData.title,
      location: formData.location,
      area: formData.area,
      price: Number(formData.price),
      type: formData.type as ParkingSlot["type"],
      available: true,
      rating: 4.5,
      distance: "0.5 km",
      features: formData.features
        ? formData.features.split(",").map((f) => f.trim())
        : [],
      contact: formData.contact,
      image: formData.image || uploadedImagePath,
      ownerName: currentUser.name,
      ownerId: currentUser.id,
    };

    setParkingSlots((p) => [newSlot, ...p]);
    setFormData({
      title: "",
      location: "",
      area: "",
      price: "",
      type: "covered",
      features: "",
      contact: "",
      image: "",
    });
    alert("Listing added");
    setTimeout(() => scrollToSection("owner-dashboard"), 400);
  };

  /* -------------------- Booking logic -------------------- */
  const openBooking = (slot: ParkingSlot) => {
    if (!currentUser || currentUser.role !== "customer") {
      // prompt to login as customer
      setAuthMode("login");
      setShowAuthModal(true);
      alert("Please login as a Customer to book.");
      return;
    }
    setSelectedSlotForBooking(slot);
    setShowBookingModal(true);
  };

  const submitBooking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedSlotForBooking) return;

    const { startDate, timeSlot, customerName, customerPhone, customerEmail } =
      bookingFormData;

    if (!startDate || !timeSlot || !customerName || !customerPhone || !customerEmail) {
      alert("Please fill all booking details.");
      return;
    }

    // Prevent same slot/day/timeSlot overlap
    const already = bookedSlots.some(
      (b) =>
        b.id === selectedSlotForBooking.id &&
        b.bookedDate === startDate &&
        b.timeSlot === timeSlot
    );

    if (already) {
      alert("Selected slot is already booked for that date and time.");
      return;
    }

    const booked: BookedSlot = {
      ...selectedSlotForBooking,
      bookingId: Date.now(),
      customerName,
      customerPhone,
      customerEmail,
      bookedDate: startDate,
      timeSlot,
      ownerId: selectedSlotForBooking.ownerId,
    };

    setBookedSlots((p) => [booked, ...p]);

    // Reset booking form and modal
    setBookingFormData({
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      timeSlot: "",
      startDate: "",
    });
    setSelectedSlotForBooking(null);
    setShowBookingModal(false);

    alert("Booking confirmed!");
    setTimeout(() => scrollToSection("my-bookings"), 400);
  };

  const cancelBooking = (bookingId: number) => {
    setBookedSlots((prev) => prev.filter((b) => b.bookingId !== bookingId));
    alert("Booking cancelled.");
  };

  /* -------------------- Small helpers -------------------- */
  const isSlotBookedFor = (slotId: number, date: string, tslot: string) => {
    return bookedSlots.some(
      (b) => b.id === slotId && b.bookedDate === date && b.timeSlot === tslot
    );
  };

  /* Intersection animations (optional) */
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* -------------------- Render -------------------- */
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      {/* Floating Theme Toggle */}
      <button
        onClick={() => setTheme((p) => (p === "light" ? "dark" : "light"))}
        className="fixed top-5 right-5 bg-gray-200 dark:bg-gray-800 text-black dark:text-white p-3 rounded-full shadow-lg z-50"
        title="Toggle theme"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      {/* Header */}
      <header className="fixed top-16 w-full bg-white/95 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-gray-100">
                ParkSpace
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              {[
                { id: "home", label: "Home", showFor: "all" },
                { id: "find-parking", label: "Find Parking", showFor: "all" },
                { id: "my-bookings", label: "My Bookings", showFor: "customer" },
                { id: "list-space", label: "List Your Space", showFor: "owner" },
                { id: "about", label: "About", showFor: "all" },
              ].map((item) => {
                // visibility logic
                if (isOwner && item.showFor === "customer") return null;
                if (!isOwner && item.showFor === "owner") return null;

                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${
                      activeSection === item.id
                        ? "text-blue-600"
                        : "text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* LOGIN / REGISTER INSIDE NAV */}
              {!currentUser && (
                <div className="flex items-center space-x-2 ml-6">
                  <button
                    onClick={() => {
                      setAuthMode("login");
                      setShowAuthModal(true);
                    }}
                    className="text-sm px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => {
                      setAuthMode("register");
                      setShowAuthModal(true);
                    }}
                    className="text-sm px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Register
                  </button>
                </div>
              )}

              {currentUser && (
                <div className="flex items-center space-x-3 ml-6">
                  <span className="text-sm font-medium">Hi, {currentUser.name}</span>

                  {isOwner ? (
                    <>
                      <button
                        onClick={() => scrollToSection("owner-dashboard")}
                        className="text-sm px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                      >
                        Dashboard
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => scrollToSection("my-bookings")}
                        className="text-sm px-3 py-1 rounded-md bg-green-600 text-white hover:bg-green-700"
                      >
                        My Bookings
                      </button>
                    </>
                  )}

                  <button
                    onClick={logout}
                    className="text-sm px-3 py-1 rounded-md bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2">
              <button
                className="md:hidden p-2"
                onClick={() => setShowMobileMenu((p) => !p)}
              >
                {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { id: "home", label: "Home", showFor: "all" },
                { id: "find-parking", label: "Find Parking", showFor: "all" },
                { id: "my-bookings", label: "My Bookings", showFor: "customer" },
                { id: "list-space", label: "List Your Space", showFor: "owner" },
                { id: "about", label: "About", showFor: "all" },
              ].map((item) => {
                if (isOwner && item.showFor === "customer") return null;
                if (!isOwner && item.showFor === "owner") return null;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-700 w-full text-left"
                  >
                    {item.label}
                  </button>
                );
              })}

              {currentUser && isOwner && (
                <button
                  onClick={() => scrollToSection("owner-dashboard")}
                  className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-700 w-full text-left"
                >
                  Owner Dashboard
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      {!isOwner && (
        <section id="home" className="pt-32 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                Find Perfect Parking in
                <span className="text-yellow-400 block">Belgaum, Karnataka</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-in-up animation-delay-200">
                Discover available parking slots or rent out your empty space
              </p>

              <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 shadow-2xl animate-fade-in-up animation-delay-400">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search by location or area..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => scrollToSection("find-parking")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Search className="h-5 w-5" />
                    <span>Search Parking</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FIND PARKING (hidden entirely for owners) */}
      {!isOwner && (
        <section id="find-parking" className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Available Parking Slots in Belgaum
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Choose from our wide selection of secure parking spaces across different areas in Belgaum
              </p>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Area</label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  >
                    <option value="">All Areas</option>
                    {belgaumAreas.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Parking Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  >
                    <option value="">All Types</option>
                    <option value="covered">Covered</option>
                    <option value="open">Open</option>
                    <option value="basement">Basement</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2">
                    <Filter className="h-5 w-5" />
                    <span>Apply Filters</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Parking Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSlotsForCustomer.map((slot, index) => (
                <div
                  key={slot.id}
                  data-index={index}
                  className="animate-on-scroll bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative">
                    <img src={slot.image} alt={slot.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">₹{slot.price}/hour</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{slot.title}</h3>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{slot.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-600 dark:text-gray-300 mb-3">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span className="text-sm">{slot.location}</span>
                    </div>

                    <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">{slot.distance} away</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {slot.features.map((feature, idx) => (
                        <span key={idx} className="bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-medium">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="border-t pt-4 border-gray-100 dark:border-gray-700">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">Owner: <span className="font-medium">{slot.ownerName}</span></p>
                      <div className="flex space-x-2">
                        <a href={`tel:${slot.contact}`} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-center text-sm font-semibold transition-colors duration-200 flex items-center justify-center space-x-1">
                          <Phone className="h-4 w-4" />
                          <span>Call</span>
                        </a>
                        <button
                          className="flex-1 py-2 px-4 rounded-lg text-center text-sm font-semibold transition-colors duration-200 bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => openBooking(slot)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredSlotsForCustomer.length === 0 && (
              <div className="text-center py-12">
                <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-600 dark:text-gray-300">No parking slots found matching your criteria</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* MY BOOKINGS (customers only) */}
      {!isOwner && (
        <section id="my-bookings" className="py-20 bg-green-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                My Bookings
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                View and manage your booked parking slots
              </p>
            </div>

            {myBookingsAsCustomer.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {myBookingsAsCustomer.map((slot) => (
                  <div key={slot.bookingId} className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border-2 border-green-200 dark:border-green-800">
                    <div className="relative">
                      <img src={slot.image} alt={slot.title} className="w-full h-48 object-cover" />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full">
                        <span className="text-sm font-semibold">Booked</span>
                      </div>
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">₹{slot.price}/hour</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{slot.title}</h3>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{slot.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-600 dark:text-gray-300 mb-3">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="text-sm">{slot.location}</span>
                      </div>

                      <div className="bg-green-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">Booking Details</h4>
                        <div className="space-y-1 text-sm text-green-700 dark:text-green-200">
                          <p><span className="font-medium">Customer:</span> {slot.customerName}</p>
                          <p><span className="font-medium">Phone:</span> {slot.customerPhone}</p>
                          <p><span className="font-medium">Email:</span> {slot.customerEmail}</p>
                          <p><span className="font-medium">Date:</span> {slot.bookedDate}</p>
                          <p><span className="font-medium">Time Slot:</span> {slot.timeSlot}</p>
                          {slot.ownerName && <p><span className="font-medium">Owner:</span> {slot.ownerName}</p>}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <a href={`tel:${slot.contact}`} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-center text-sm font-semibold transition-colors duration-200 flex items-center justify-center space-x-1">
                          <Phone className="h-4 w-4" />
                          <span>Call Owner</span>
                        </a>
                        <button onClick={() => cancelBooking(slot.bookingId)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-center text-sm font-semibold transition-colors duration-200">
                          Cancel Booking
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-600 dark:text-gray-300">No bookings yet</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Book a parking slot to see it here</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* LIST YOUR SPACE (owner only) */}
      {isOwner && (
        <section id="list-space" className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                List Your Parking Space
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Have an empty parking slot at your house? Rent it out and earn extra income
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
              <form onSubmit={handleListSpace} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Parking Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Secure House Parking"
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Full address in Belgaum"
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Area *
                    </label>
                    <select
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">Select Area</option>
                      {belgaumAreas.map((area) => <option key={area} value={area}>{area}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Per Hour Rent (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="e.g., 200"
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Parking Type *
                    </label>
                    <select
                      required
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as "covered" | "open" | "basement" })}
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                      <option value="covered">Covered Parking</option>
                      <option value="open">Open Parking</option>
                      <option value="basement">Basement Parking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Features & Amenities
                  </label>
                  <textarea
                    value={formData.features}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    placeholder="e.g., CCTV, Security Guard, Well Lit, Easy Access"
                    rows={3}
                    className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload Photo
                  </label>
                  <div className="flex items-center justify-center w-full">
                    <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex flex-col items-center justify-center">
                        <svg className="h-8 w-8 text-gray-400 mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                          <path d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-6-2l-6-6m0 0L16 14m6 0h12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{formData.image ? "Photo selected" : "Click to upload or paste image URL"}</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              setFormData({ ...formData, image: event.target?.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="mt-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Or paste image URL:</p>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                      className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  {formData.image && (
                    <div className="mt-3 relative w-full h-40 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>List My Parking Space</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* OWNER DASHBOARD --- visible only to owners */}
      {isOwner && (
        <section id="owner-dashboard" className="py-20 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Owner Dashboard</h2>
              <p className="text-gray-600 dark:text-gray-300">Manage your listings and view bookings received</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow">
                  <h3 className="text-xl font-semibold mb-4">My Listings ({ownerSlots.length})</h3>
                  {ownerSlots.length === 0 ? (
                    <p className="text-gray-600 dark:text-gray-300">You have not listed any parking spaces yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {ownerSlots.map((l) => (
                        <div key={l.id} className="flex items-center gap-4 border p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                          <img src={l.image} alt={l.title} className="w-28 h-20 object-cover rounded" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-semibold">{l.title}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300">{l.location}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">₹{l.price}/hour • {l.type}</p>
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">ID: {l.id}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow">
                  <h3 className="text-xl font-semibold mb-4">Bookings Received ({ownerBookings.length})</h3>
                  {ownerBookings.length === 0 ? (
                    <p className="text-gray-600 dark:text-gray-300">No bookings on your listings yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {ownerBookings.map((b) => (
                        <div key={b.bookingId} className="border rounded-lg p-3 bg-gray-50 dark:bg-gray-800">
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <h4 className="font-semibold">{b.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300">{b.location}</p>
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">Booking ID: {b.bookingId}</div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <div><strong>Customer:</strong> {b.customerName}</div>
                            <div><strong>Phone:</strong> {b.customerPhone}</div>
                            <div><strong>Email:</strong> {b.customerEmail}</div>
                          </div>
                          <div className="flex items-center justify-between mt-3 text-sm">
                            <div>📅 {b.bookedDate} • ⏰ {b.timeSlot}</div>
                            <div className="flex gap-2">
                              <button onClick={() => cancelBooking(b.bookingId)} className="px-3 py-1 bg-red-600 text-white rounded">Cancel</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">
                  <h4 className="font-semibold mb-2">Owner Info</h4>
                  <p><strong>Name:</strong> {currentUser?.name}</p>
                  <p><strong>Email:</strong> {currentUser?.email}</p>
                  {currentUser?.phone && <p><strong>Phone:</strong> {currentUser.phone}</p>}
                </div>

                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">
                  <h4 className="font-semibold mb-2">Stats</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                      <div className="text-sm text-gray-500 dark:text-gray-300">Listings</div>
                      <div className="text-xl font-bold">{ownerSlots.length}</div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                      <div className="text-sm text-gray-500 dark:text-gray-300">Bookings</div>
                      <div className="text-xl font-bold">{ownerBookings.length}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section id="about" className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About ParkSpace Belgaum</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">We're solving Belgaum's parking problems by connecting car owners with available parking spaces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Easy to Use", description: "Simple interface to find parking or list your space within minutes", icon: <Search className="h-8 w-8" /> },
              { title: "Secure & Safe", description: "All parking spaces are verified and owners are authenticated", icon: <Car className="h-8 w-8" /> },
              { title: "Local Focus", description: "Dedicated to serving the Belgaum community with local expertise", icon: <MapPin className="h-8 w-8" /> }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <div className="bg-blue-100 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 dark:text-blue-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} ParkSpace Belgaum. All rights reserved.</p>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {showBookingModal && selectedSlotForBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Book Parking Slot</h3>
                <button onClick={() => setShowBookingModal(false)} className="text-gray-400 hover:text-gray-600"><X className="h-6 w-6" /></button>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{selectedSlotForBooking.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{selectedSlotForBooking.location}</p>
                <p className="text-lg font-bold text-blue-600 dark:text-blue-400">₹{selectedSlotForBooking.price}/hour</p>
              </div>

              <form onSubmit={submitBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
                  <input type="text" required value={bookingFormData.customerName} onChange={(e) => setBookingFormData({ ...bookingFormData, customerName: e.target.value })} placeholder="Enter your full name" className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number *</label>
                  <input type="tel" required value={bookingFormData.customerPhone} onChange={(e) => setBookingFormData({ ...bookingFormData, customerPhone: e.target.value })} placeholder="+91 9876543210" className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
                  <input type="email" required value={bookingFormData.customerEmail} onChange={(e) => setBookingFormData({ ...bookingFormData, customerEmail: e.target.value })} placeholder="your.email@example.com" className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time Slot *</label>
                  <select required value={bookingFormData.timeSlot} onChange={(e) => setBookingFormData({ ...bookingFormData, timeSlot: e.target.value })} className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
                    <option value="">Select Time Slot</option>
                    {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date *</label>
                  <input type="date" required value={bookingFormData.startDate} onChange={(e) => setBookingFormData({ ...bookingFormData, startDate: e.target.value })} min={new Date().toISOString().split("T")[0]} className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button type="button" onClick={() => setShowBookingModal(false)} className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 dark:text-gray-900 py-3 px-4 rounded-lg font-semibold transition-colors duration-200">Cancel</button>
                  <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200">Confirm Booking</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{authMode === "login" ? "Login" : "Register"}</h3>
              <button onClick={() => setShowAuthModal(false)} className="text-gray-400 hover:text-gray-600"><X className="h-6 w-6" /></button>
            </div>

            {authMode === "login" ? (
              <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <input type="email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} required className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                  <input type="password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} required className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div className="flex justify-between items-center">
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Login</button>
                  <button type="button" onClick={() => setAuthMode("register")} className="text-sm text-gray-600 dark:text-gray-300">Create account</button>
                </div>
              </form>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); handleRegister(); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                  <input type="text" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} required className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <input type="email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} required className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone </label>
                  <input type="tel" value={authForm.phone} onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })} className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                  <input type="password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} required className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>

                <div className="flex items-center space-x-2">
                  <input type="radio" id="role-customer" name="role" checked={authForm.role === "customer"} onChange={() => setAuthForm({ ...authForm, role: "customer" })} />
                  <label htmlFor="role-customer" className="text-sm">Register as Customer</label>

                  <input type="radio" id="role-owner" name="role" checked={authForm.role === "owner"} onChange={() => setAuthForm({ ...authForm, role: "owner" })} className="ml-4" />
                  <label htmlFor="role-owner" className="text-sm">Register as Owner</label>
                </div>

                <div className="flex justify-between items-center">
                  <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg">Register</button>
                  <button type="button" onClick={() => setAuthMode("login")} className="text-sm text-gray-600 dark:text-gray-300">Already have an account?</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
