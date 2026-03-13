import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCaptureLead } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [success, setSuccess] = useState(false);
  
  const { mutate: captureLead, isPending } = useCaptureLead({
    mutation: {
      onSuccess: () => {
        setSuccess(true);
        setEmail("");
        setName("");
        setTimeout(() => setSuccess(false), 5000);
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    captureLead({
      data: {
        name,
        email,
        source: "newsletter"
      }
    });
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-bottom-left scale-110 z-0"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold tracking-wide uppercase">Junte-se à comunidade</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Cultive novas ideias na sua caixa de entrada
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Receba materiais gratuitos, dicas de psicopedagogia e novidades exclusivas da nossa loja diretamente no seu e-mail.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto bg-card p-3 rounded-3xl shadow-xl border border-border/50">
            <Input 
              type="text" 
              placeholder="Seu nome" 
              className="rounded-2xl border-none shadow-none bg-muted/50 h-12 px-6 focus-visible:ring-1 focus-visible:ring-primary/50"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isPending || success}
            />
            <Input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="rounded-2xl border-none shadow-none bg-muted/50 h-12 px-6 focus-visible:ring-1 focus-visible:ring-primary/50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isPending || success}
            />
            <Button 
              type="submit" 
              size="lg" 
              className="rounded-2xl h-12 px-8 shrink-0 relative overflow-hidden transition-all group"
              disabled={isPending || success}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              {success ? (
                <span className="flex items-center gap-2 text-white relative z-10"><CheckCircle2 className="w-5 h-5"/> Inscrito!</span>
              ) : isPending ? (
                <span className="relative z-10">Enviando...</span>
              ) : (
                <span className="flex items-center gap-2 relative z-10">Assinar <Send className="w-4 h-4"/></span>
              )}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4 font-medium">Não enviamos spam. Cancele sua inscrição quando quiser.</p>
        </motion.div>
      </div>
    </section>
  );
}
