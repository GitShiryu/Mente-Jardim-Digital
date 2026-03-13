import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { useListPosts } from "@workspace/api-client-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { BookOpen, ArrowRight } from "lucide-react";

export default function Blog() {
  const { data: posts, isLoading } = useListPosts({ published: true });

  return (
    <Layout>
      <div className="bg-primary/5 pt-20 pb-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white text-primary mb-6 shadow-md -rotate-3">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Blog e Artigos</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Insights, dicas e reflexões sobre psicopedagogia, neuroeducação e desenvolvimento infantil.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-96 rounded-3xl bg-muted animate-pulse"></div>
            ))}
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group block h-full">
                <article className="flex flex-col h-full bg-card rounded-[2rem] overflow-hidden border border-border shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="h-60 overflow-hidden relative bg-muted">
                    <img 
                      src={post.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-blog.png`}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-foreground shadow-sm">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="text-sm font-medium text-muted-foreground mb-4">
                      {format(new Date(post.createdAt), "d 'de' MMMM, yyyy", { locale: ptBR })}
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-foreground leading-tight mb-4 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground line-clamp-3 mb-8 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-sm font-bold text-primary mt-auto uppercase tracking-wider">
                      Ler Artigo <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-muted/20 rounded-3xl border border-dashed border-border/60">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-foreground mb-2">Nenhum artigo encontrado</h3>
            <p className="text-muted-foreground">Em breve publicaremos novos conteúdos.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
