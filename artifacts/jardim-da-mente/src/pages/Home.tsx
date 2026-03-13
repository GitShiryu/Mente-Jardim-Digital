import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Newsletter } from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, BrainCircuit, Sparkles, Star } from "lucide-react";
import { useListProducts, useListPosts } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: featuredProducts, isLoading: loadingProducts } = useListProducts({ featured: true });
  const { data: recentPosts, isLoading: loadingPosts } = useListPosts({ published: true });

  const displayProducts = featuredProducts?.slice(0, 3) || [];
  const displayPosts = recentPosts?.slice(0, 3) || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-12 pb-32 lg:pt-24 lg:pb-40 overflow-hidden">
        {/* Background Image Setup */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero abstract background" 
            className="w-full h-full object-cover opacity-60 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-border text-foreground mb-8 shadow-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold tracking-wide">Recursos para a mente em desenvolvimento</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-8">
              Semeando o <span className="text-primary italic">conhecimento</span> com empatia e ludicidade
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-12 font-medium">
              A maior plataforma de recursos digitais para psicopedagogos, educadores e pais. Descubra materiais transformadores e conteúdos embasados.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/loja" className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                Explorar a Loja <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/blog" className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold bg-white text-foreground border border-border shadow-lg shadow-black/5 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                Ler o Blog <BookOpen className="w-5 h-5 text-muted-foreground" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-white relative z-20 rounded-t-[3rem] -mt-10 shadow-[0_-20px_40px_rgba(0,0,0,0.03)] border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 flex items-center gap-3">
                <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" /> Em Destaque
              </h2>
              <p className="text-lg text-muted-foreground">Recursos pedagógicos mais amados pela nossa comunidade.</p>
            </div>
            <Link href="/loja" className="hidden md:flex text-primary font-bold items-center gap-2 hover:underline">
              Ver todos os materiais <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-96 rounded-3xl bg-muted animate-pulse"></div>
              ))}
            </div>
          ) : displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {displayProducts.map((product) => (
                <Link key={product.id} href={`/loja/${product.id}`} className="group block">
                  <div className="bg-background rounded-3xl p-4 shadow-lg shadow-black/5 border border-border/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/20 h-full flex flex-col">
                    <div className="aspect-[4/3] rounded-2xl bg-muted mb-6 overflow-hidden relative">
                      <img 
                        src={product.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-product.png`} 
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary shadow-sm">
                        R$ {product.price.toFixed(2)}
                      </div>
                    </div>
                    <div className="px-2 pb-2 flex-grow flex flex-col">
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">{product.category}</div>
                      <h3 className="text-xl font-serif font-bold text-foreground leading-tight mb-3 group-hover:text-primary transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2 mb-6 flex-grow">
                        {product.description}
                      </p>
                      <div className="pt-4 border-t border-border flex items-center justify-between font-medium text-primary mt-auto">
                        <span>Saber mais</span>
                        <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
              <p className="text-muted-foreground">Nenhum produto em destaque no momento.</p>
            </div>
          )}
          
          <div className="mt-10 text-center md:hidden">
             <Link href="/loja" className="inline-flex text-primary font-bold items-center gap-2 hover:underline">
              Ver todos os materiais <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] -rotate-3 transform z-0"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/about-illustration.png`} 
                alt="Sobre o Jardim da Mente 360"
                className="relative z-10 w-full h-auto rounded-[2rem] shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-foreground mb-6 shadow-sm border border-border">
                <BrainCircuit className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold tracking-wide">Nossa Missão</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                Entendendo cada mente como um jardim único.
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                O Jardim da Mente 360 nasceu da necessidade de centralizar materiais didáticos de alta qualidade voltados à psicopedagogia e neuroeducação.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Acreditamos que o aprendizado deve ser adaptável, lúdico e construído com empatia. Nossos recursos digitais são elaborados por especialistas para facilitar a rotina clínica e escolar.
              </p>
              <ul className="space-y-4 font-medium text-foreground">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  Materiais elaborados por especialistas
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  Foco em neurodesenvolvimento e inclusão
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  Acesso imediato e vitalício
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Blog e Artigos
            </h2>
            <p className="text-lg text-muted-foreground">Conteúdos embasados para agregar valor à sua prática diária.</p>
          </div>

          {loadingPosts ? (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[1, 2, 3].map(i => (
                 <div key={i} className="h-80 rounded-3xl bg-muted animate-pulse"></div>
               ))}
             </div>
          ) : displayPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {displayPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                  <article className="flex flex-col h-full bg-background rounded-3xl overflow-hidden border border-border shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={post.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-blog.png`}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground shadow-sm">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-serif font-bold text-foreground leading-tight mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-3 mb-6 flex-grow text-sm">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center text-sm font-medium text-primary mt-auto">
                        Ler artigo completo <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
              <p className="text-muted-foreground">Nenhum artigo publicado no momento.</p>
            </div>
          )}
          
          <div className="mt-12 text-center">
            <Link href="/blog">
              <Button variant="outline" size="lg" className="rounded-full px-8 border-border">
                Acessar todos os artigos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / Lead Capture */}
      <Newsletter />
    </Layout>
  );
}
