import { useState } from "react";
import { useRoute } from "wouter";
import { Layout } from "@/components/Layout";
import { useGetProduct, useCreateOrder } from "@workspace/api-client-react";
import { ArrowLeft, CheckCircle2, FileText, Download, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function ProductDetail() {
  const [, params] = useRoute("/loja/:id");
  const id = parseInt(params?.id || "0");

  const { data: product, isLoading, isError } = useGetProduct(id);
  const { mutate: createOrder, isPending: ordering, isSuccess: orderSuccess, data: orderResult } = useCreateOrder();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !customerName || !customerEmail) return;
    
    createOrder({
      data: {
        productId: product.id,
        customerName,
        customerEmail
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        </div>
      </Layout>
    );
  }

  if (isError || !product) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <Link href="/loja">
            <Button variant="outline" className="rounded-full"><ArrowLeft className="w-4 h-4 mr-2" /> Voltar para a loja</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-background pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link href="/loja" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar para todos os materiais
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Section */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 translate-x-4 translate-y-4 rounded-[2.5rem] -z-10"></div>
              <div className="aspect-[4/3] md:aspect-square bg-card rounded-[2rem] p-4 shadow-xl border border-border/50 relative z-10 overflow-hidden group">
                <img 
                  src={product.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-product.png`} 
                  alt={product.title}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-col justify-center">
              <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold tracking-widest uppercase rounded-full mb-4 w-max">
                {product.category}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-6">
                {product.title}
              </h1>
              
              <div className="text-4xl font-bold text-primary mb-8 flex items-end gap-2">
                R$ {product.price.toFixed(2)}
                <span className="text-lg text-muted-foreground font-normal mb-1">/ acesso vitalício</span>
              </div>
              
              <div className="prose prose-lg text-muted-foreground mb-10">
                <p>{product.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm">
                  <FileText className="w-8 h-8 text-primary" />
                  <div className="text-sm font-medium text-foreground">Formato PDF<br/><span className="text-muted-foreground font-normal">Pronto para imprimir</span></div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                  <div className="text-sm font-medium text-foreground">Pagamento Seguro<br/><span className="text-muted-foreground font-normal">Ambiente criptografado</span></div>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full h-16 rounded-2xl text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                    Comprar Agora
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md rounded-3xl p-6">
                  {orderSuccess ? (
                    <div className="text-center py-8">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-primary" />
                      </div>
                      <DialogTitle className="text-2xl font-serif mb-2">Compra Concluída!</DialogTitle>
                      <p className="text-muted-foreground mb-8">
                        Seu pedido <strong>#{orderResult?.id}</strong> foi processado. O link de download foi enviado para o seu e-mail.
                      </p>
                      {product.downloadUrl && (
                        <a href={product.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Button size="lg" className="w-full rounded-2xl h-14 font-bold flex items-center gap-2">
                            <Download className="w-5 h-5" /> Baixar Material
                          </Button>
                        </a>
                      )}
                    </div>
                  ) : (
                    <>
                      <DialogHeader className="mb-6">
                        <DialogTitle className="text-2xl font-serif">Finalizar Compra</DialogTitle>
                        <p className="text-sm text-muted-foreground mt-2">
                          Preencha seus dados para receber o material. (Simulação)
                        </p>
                      </DialogHeader>
                      <div className="flex gap-4 items-center p-4 bg-muted/50 rounded-2xl mb-6">
                        <img 
                          src={product.imageUrl || `${import.meta.env.BASE_URL}images/placeholder-product.png`} 
                          alt="Thumbnail" 
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="font-bold text-foreground line-clamp-1">{product.title}</h4>
                          <span className="text-primary font-bold">R$ {product.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <form onSubmit={handlePurchase} className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Nome Completo</label>
                          <Input 
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Ex: Maria Silva"
                            className="rounded-xl h-12"
                            disabled={ordering}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">E-mail (para recebimento)</label>
                          <Input 
                            type="email"
                            required
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            placeholder="Ex: maria@email.com"
                            className="rounded-xl h-12"
                            disabled={ordering}
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full h-14 rounded-xl text-lg font-bold mt-4"
                          disabled={ordering}
                        >
                          {ordering ? "Processando..." : "Confirmar Pedido"}
                        </Button>
                      </form>
                    </>
                  )}
                </DialogContent>
              </Dialog>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
