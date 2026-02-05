import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const images = [
  { id: 1, category: "cortes", alt: "Corte moderno degradê" },
  { id: 2, category: "barbas", alt: "Barba modelada" },
  { id: 3, category: "ambiente", alt: "Interior da barbearia" },
  { id: 4, category: "cortes", alt: "Corte clássico" },
  { id: 5, category: "barbas", alt: "Barba completa" },
  { id: 6, category: "ambiente", alt: "Cadeira de barbeiro" },
  { id: 7, category: "cortes", alt: "Corte com design" },
  { id: 8, category: "barbas", alt: "Aparagem de barba" },
  { id: 9, category: "ambiente", alt: "Produtos premium" },
];

const categories = [
  { id: "todos", label: "Todos" },
  { id: "cortes", label: "Cortes" },
  { id: "barbas", label: "Barbas" },
  { id: "ambiente", label: "Ambiente" },
];

export default function Galeria() {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  const filteredImages = activeCategory === "todos" 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Page Header */}
        <section className="py-16 bg-card/50">
          <div className="container mx-auto text-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-primary font-medium text-sm tracking-widest uppercase"
            >
              Nosso Trabalho
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl mt-4 mb-4"
            >
              GALERIA
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Veja alguns dos nossos trabalhos e conheça o ambiente da barbearia
            </motion.p>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8">
          <div className="container mx-auto">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-8 pb-16">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer glass"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">{image.alt}</span>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-foreground font-medium">{image.alt}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-foreground hover:text-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <div className="max-w-4xl w-full aspect-square rounded-2xl glass flex items-center justify-center">
              <span className="text-foreground">{selectedImage.alt}</span>
            </div>
          </motion.div>
        )}
      </main>
      <Footer />
    </div>
  );
}
