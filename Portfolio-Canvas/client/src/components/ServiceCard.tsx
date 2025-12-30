import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  delay?: number;
}

export function ServiceCard({ title, price, features, isPopular, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className={`relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        isPopular
          ? "bg-emerald-900 text-white border-emerald-800 shadow-xl shadow-emerald-900/20"
          : "bg-white text-gray-900 border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:border-emerald-100"
      }`}
    >
      {isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Most Popular
        </span>
      )}

      <h3 className="text-xl font-bold font-display mb-2">{title}</h3>
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-3xl font-bold">{price}</span>
        {price !== "Custom" && <span className={`text-sm ${isPopular ? "text-emerald-200" : "text-gray-500"}`}>/project</span>}
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <Check className={`w-5 h-5 shrink-0 ${isPopular ? "text-emerald-400" : "text-emerald-600"}`} />
            <span className={isPopular ? "text-gray-200" : "text-gray-600"}>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
          isPopular
            ? "bg-white text-emerald-900 hover:bg-emerald-50"
            : "bg-gray-900 text-white hover:bg-gray-800"
        }`}
      >
        Select Plan <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
