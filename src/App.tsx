import { ShoppingBag, Star, Truck, ShieldCheck } from "lucide-react";

const products = [
  {
    name: "Minimalist Backpack",
    price: "$49",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&w=600&q=80",
    description: "Sleek, durable, and perfect for everyday carry.",
    featured: true,
  },
  {
    name: "Classic Sneakers",
    price: "$69",
    image:
      "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&w=600&q=80",
    description: "Timeless style meets modern comfort.",
    featured: false,
  },
  {
    name: "Wireless Headphones",
    price: "$99",
    image:
      "https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&w=600&q=80",
    description: "Immersive sound, all-day battery.",
    featured: false,
  },
  {
    name: "Eco Water Bottle",
    price: "$19",
    image:
      "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&w=600&q=80",
    description: "Stay hydrated, sustainably.",
    featured: false,
  },
];

const features = [
  {
    icon: <Truck className="w-6 h-6 text-primary" />,
    title: "Free Shipping",
    desc: "On all orders over $50",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Secure Payment",
    desc: "100% protected checkout",
  },
  {
    icon: <Star className="w-6 h-6 text-primary" />,
    title: "Top Rated",
    desc: "Loved by 10,000+ customers",
  },
];

export default function App() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen font-sans">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-2xl animate-pulse" />
        </div>
        <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              ShopEase
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-gray-700 font-medium">
            <a href="#products" className="hover:text-primary transition">Products</a>
            <a href="#features" className="hover:text-primary transition">Why Us</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </div>
          <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold shadow-lg hover:bg-primary/90 transition">
            Sign Up
          </button>
        </nav>
        <div className="relative z-10 flex flex-col items-center text-center py-24 px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 drop-shadow-lg">
            Elevate Your Everyday Shopping
          </h1>
          <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Discover curated essentials for modern living. Shop the best products, handpicked for quality and style.
          </p>
          <a
            href="#products"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:scale-105 hover:bg-primary/90 transition"
          >
            Shop Now
          </a>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto py-16 px-4">
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-center bg-white rounded-2xl shadow-md p-8 flex-1 hover:shadow-xl transition"
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition border-2 ${
                product.featured ? "border-primary" : "border-transparent"
              }`}
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-2 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary font-bold text-xl">
                    {product.price}
                  </span>
                  <button className="bg-secondary text-white px-4 py-1.5 rounded-full font-semibold shadow hover:bg-secondary/90 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary/90 py-16 px-4 text-center rounded-3xl max-w-5xl mx-auto my-16 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Ready to upgrade your lifestyle?
        </h2>
        <p className="text-lg text-white/90 mb-8">
          Join ShopEase and get exclusive deals, early access, and more.
        </p>
        <a
          href="#"
          className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:scale-105 hover:bg-gray-100 transition"
        >
          Get Started
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">ShopEase</span>
          </div>
          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-primary transition">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition">Terms of Service</a>
            <a href="#" className="hover:text-primary transition">Contact</a>
          </div>
          <span className="text-sm text-gray-500">&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
