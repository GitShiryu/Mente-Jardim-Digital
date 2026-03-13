import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { useListProducts } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Search, ShoppingBag, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Store() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  
  const { data: products, isLoading } = useListProducts();

  // Extract unique categories
  const categories = ["Todos", ...Array.from(new Set(products?.map(p => p.category) || []))];

  // Filter products
  const filteredProducts = products?.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
    return matchesSearch && matchesCategory && product.active;
  }) || [];

  return (
    <Layout>
      <div className="bg-secondary/30 pt-16 pb-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white text-primary mb-6 shadow-md rotate-3">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Loja de Materiais</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Encontre recursos pedagógicos digitais focados no desenvolvimento cognitivo, emocional e criativo.
          </p>

          <div className="max-w-2xl mx-auto relative flex items-center">
            <Search className="w-5 h-5 text-muted-foreground absolute left-4" />
            <Input 
              type="text" 
              placeholder="Buscar materiais por título ou palavra-chave..." 
              className="pl-12 h-14 rounded-2xl border-white shadow-lg bg-white/80 backdrop-blur text-lg focus-visible:ring-primary/30"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 shrink-0">
            <div className="sticky top-32">
              <h3 className="font-serif font-bold text-lg mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" /> Categorias
              </h3>
              <div className="flex flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left px-4 py-3 rounded-xl font-medium transition-all ${
                      activeCategory === cat 
                        ? "bg-primary text-primary-foreground shadow-md" 
                        : "bg-transparent text-foreground hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-96 rounded-3xl bg-muted animate-pulse"></div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/loja/${product.id}`} className="group block h-full">
                    <div className="bg-card rounded-3xl p-4 shadow-md shadow-black/5 border border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 h-full flex flex-col">
                      <div className="aspect-[4/3] rounded-2xl bg-muted mb-5 overflow-hidden relative">
                        <img 
                          src={product.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-product.png`} 
                          alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {product.featured && (
                          <div className="absolute top-3 left-3 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                            Destaque
                          </div>
                        )}
                      </div>
                      <div className="px-2 pb-2 flex flex-col flex-grow">
                        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">{product.category}</div>
                        <h3 className="text-lg font-serif font-bold text-foreground leading-tight mb-2 group-hover:text-primary transition-colors">
                          {product.title}
                        </h3>
                        <div className="flex items-center justify-between mt-auto pt-4">
                          <span className="text-xl font-bold text-foreground">
                            R$ {product.price.toFixed(2)}
                          </span>
                          <Button size="sm" className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white">
                            Comprar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-muted/20 rounded-3xl border border-dashed border-border/60">
                <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-foreground mb-2">Nenhum produto encontrado</h3>
                <p className="text-muted-foreground">Tente alterar a categoria ou o termo de busca.</p>
                <Button 
                  variant="outline" 
                  className="mt-6 rounded-full"
                  onClick={() => { setSearchTerm(""); setActiveCategory("Todos"); }}
                >
                  Limpar Filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
