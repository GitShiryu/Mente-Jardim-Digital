import { useRoute, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { useGetPost } from "@workspace/api-client-react";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Newsletter } from "@/components/Newsletter";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";

  const { data: post, isLoading, isError } = useGetPost(slug);

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20 flex justify-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        </div>
      </Layout>
    );
  }

  if (isError || !post) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">Artigo não encontrado</h2>
          <Link href="/blog" className="text-primary hover:underline">Voltar para o blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="pb-20">
        {/* Header Hero */}
        <header className="relative pt-20 pb-32 overflow-hidden bg-foreground text-background">
          <div className="absolute inset-0 z-0">
             <img 
              src={post.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-blog.png`}
              alt="Post cover" 
              className="w-full h-full object-cover opacity-20 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground to-transparent"></div>
          </div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <Link href="/blog" className="inline-flex items-center text-sm font-medium text-background/60 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Todos os artigos
            </Link>
            
            <div className="flex items-center justify-center gap-4 text-sm font-medium text-background/80 mb-6">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <Tag className="w-4 h-4" /> {post.category}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <Calendar className="w-4 h-4" /> {format(new Date(post.createdAt), "dd MMM, yyyy", { locale: ptBR })}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-background/70 font-medium max-w-2xl mx-auto leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <div className="bg-card rounded-[2rem] p-8 md:p-12 shadow-2xl border border-border/50">
            <div 
              className="prose prose-lg md:prose-xl prose-stone max-w-none 
                prose-headings:font-serif prose-headings:font-bold prose-headings:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground prose-strong:font-bold
                prose-img:rounded-2xl prose-img:shadow-lg"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
            />
          </div>
        </div>
      </article>

      {/* Embedded Lead Capture */}
      <div className="bg-muted/30 pb-16">
        <Newsletter />
      </div>
    </Layout>
  );
}
