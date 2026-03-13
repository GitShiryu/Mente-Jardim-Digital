import { useState } from "react";
import { Layout } from "@/components/Layout";
import { 
  useGetAdminStats, 
  useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct,
  useListPosts, useCreatePost, useUpdatePost, useDeletePost,
  useListOrders, useListLeads
} from "@workspace/api-client-react";
import { 
  BarChart3, Box, FileText, Users, ShoppingCart, TrendingUp, Plus, Edit, Trash2, Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const queryClient = useQueryClient();

  // Fetch data
  const { data: stats } = useGetAdminStats();
  const { data: products } = useListProducts();
  const { data: posts } = useListPosts();
  const { data: orders } = useListOrders();
  const { data: leads } = useListLeads();

  // Mutations
  const { mutate: createProduct } = useCreateProduct({ onSuccess: () => queryClient.invalidateQueries() });
  const { mutate: updateProduct } = useUpdateProduct({ onSuccess: () => queryClient.invalidateQueries() });
  const { mutate: deleteProduct } = useDeleteProduct({ onSuccess: () => queryClient.invalidateQueries() });
  
  const { mutate: createPost } = useCreatePost({ onSuccess: () => queryClient.invalidateQueries() });
  const { mutate: updatePost } = useUpdatePost({ onSuccess: () => queryClient.invalidateQueries() });
  const { mutate: deletePost } = useDeletePost({ onSuccess: () => queryClient.invalidateQueries() });

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Produtos", icon: Box },
    { id: "posts", label: "Artigos", icon: FileText },
    { id: "orders", label: "Pedidos", icon: ShoppingCart },
    { id: "leads", label: "Leads", icon: Users },
  ];

  const StatCard = ({ title, value, icon: Icon, colorClass }: any) => (
    <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-6">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${colorClass}`}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-3xl font-bold text-foreground">{value}</h3>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="min-h-screen bg-muted/20 pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
              <div className="bg-card rounded-2xl border border-border p-4 sticky top-28 shadow-sm">
                <h2 className="font-serif font-bold text-xl mb-6 px-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary"/> Administração
                </h2>
                <nav className="flex flex-col gap-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                          activeTab === tab.id 
                            ? "bg-primary text-primary-foreground shadow-md" 
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              
              {/* DASHBOARD TAB */}
              {activeTab === "dashboard" && stats && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-serif font-bold text-foreground">Visão Geral</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatCard title="Receita Total" value={`R$ ${stats.totalRevenue.toFixed(2)}`} icon={TrendingUp} colorClass="bg-green-100 text-green-700" />
                    <StatCard title="Vendas" value={stats.totalOrders} icon={ShoppingCart} colorClass="bg-blue-100 text-blue-700" />
                    <StatCard title="Leads Capturados" value={stats.totalLeads} icon={Users} colorClass="bg-purple-100 text-purple-700" />
                    <StatCard title="Produtos Ativos" value={stats.totalProducts} icon={Box} colorClass="bg-orange-100 text-orange-700" />
                    <StatCard title="Artigos Publicados" value={stats.totalPosts} icon={FileText} colorClass="bg-rose-100 text-rose-700" />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                      <h3 className="font-bold text-lg mb-4">Pedidos Recentes</h3>
                      <div className="space-y-4">
                        {stats.recentOrders.map(order => (
                          <div key={order.id} className="flex justify-between items-center p-3 hover:bg-muted/50 rounded-lg transition-colors border border-transparent hover:border-border">
                            <div>
                              <p className="font-medium text-sm">{order.productTitle}</p>
                              <p className="text-xs text-muted-foreground">{order.customerName}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-sm text-primary">R$ {order.amount.toFixed(2)}</p>
                              <p className="text-xs text-muted-foreground">{format(new Date(order.createdAt), "dd/MM", { locale: ptBR })}</p>
                            </div>
                          </div>
                        ))}
                        {stats.recentOrders.length === 0 && <p className="text-sm text-muted-foreground">Nenhum pedido recente.</p>}
                      </div>
                    </div>
                    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                      <h3 className="font-bold text-lg mb-4">Leads Recentes</h3>
                      <div className="space-y-4">
                        {stats.recentLeads.map(lead => (
                          <div key={lead.id} className="flex justify-between items-center p-3 hover:bg-muted/50 rounded-lg transition-colors border border-transparent hover:border-border">
                            <div>
                              <p className="font-medium text-sm">{lead.name}</p>
                              <p className="text-xs text-muted-foreground">{lead.email}</p>
                            </div>
                            <div className="text-right">
                              <span className="inline-block px-2 py-1 bg-secondary text-secondary-foreground text-[10px] rounded-full uppercase font-bold tracking-wider mb-1">
                                {lead.source}
                              </span>
                              <p className="text-[10px] text-muted-foreground">{format(new Date(lead.createdAt), "dd/MM", { locale: ptBR })}</p>
                            </div>
                          </div>
                        ))}
                        {stats.recentLeads.length === 0 && <p className="text-sm text-muted-foreground">Nenhum lead recente.</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PRODUCTS TAB */}
              {activeTab === "products" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-foreground">Gerenciar Produtos</h2>
                    <ProductModal onSave={(data) => createProduct({ data })} />
                  </div>
                  
                  <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50 text-muted-foreground uppercase tracking-wider text-xs border-b border-border">
                        <tr>
                          <th className="p-4 font-medium">Produto</th>
                          <th className="p-4 font-medium">Preço</th>
                          <th className="p-4 font-medium">Categoria</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 font-medium text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {products?.map(product => (
                          <tr key={product.id} className="hover:bg-muted/20 transition-colors">
                            <td className="p-4 font-medium text-foreground">{product.title}</td>
                            <td className="p-4">R$ {product.price.toFixed(2)}</td>
                            <td className="p-4"><span className="bg-secondary px-2 py-1 rounded-md text-xs">{product.category}</span></td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {product.active ? 'Ativo' : 'Inativo'}
                              </span>
                            </td>
                            <td className="p-4 flex justify-end gap-2">
                              <ProductModal product={product} onSave={(data) => updateProduct({ id: product.id, data })} />
                              <Button variant="outline" size="icon" className="text-destructive hover:bg-destructive/10 border-transparent" onClick={() => {
                                if(confirm('Tem certeza?')) deleteProduct({ id: product.id })
                              }}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* POSTS TAB */}
              {activeTab === "posts" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-foreground">Gerenciar Blog</h2>
                    <PostModal onSave={(data) => createPost({ data })} />
                  </div>
                  
                  <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50 text-muted-foreground uppercase tracking-wider text-xs border-b border-border">
                        <tr>
                          <th className="p-4 font-medium">Título</th>
                          <th className="p-4 font-medium">Categoria</th>
                          <th className="p-4 font-medium">Status</th>
                          <th className="p-4 font-medium text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {posts?.map(post => (
                          <tr key={post.id} className="hover:bg-muted/20 transition-colors">
                            <td className="p-4 font-medium text-foreground">{post.title}</td>
                            <td className="p-4"><span className="bg-secondary px-2 py-1 rounded-md text-xs">{post.category}</span></td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {post.published ? 'Publicado' : 'Rascunho'}
                              </span>
                            </td>
                            <td className="p-4 flex justify-end gap-2">
                              <PostModal post={post} onSave={(data) => updatePost({ slug: post.slug, data })} />
                              <Button variant="outline" size="icon" className="text-destructive hover:bg-destructive/10 border-transparent" onClick={() => {
                                if(confirm('Tem certeza?')) deletePost({ slug: post.slug })
                              }}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* LEADS & ORDERS TABS (READ ONLY) */}
              {activeTab === "leads" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-serif font-bold text-foreground">Leads Capturados</h2>
                  <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50 text-muted-foreground uppercase tracking-wider text-xs border-b border-border">
                        <tr>
                          <th className="p-4 font-medium">Nome</th>
                          <th className="p-4 font-medium">E-mail</th>
                          <th className="p-4 font-medium">Origem</th>
                          <th className="p-4 font-medium">Data</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {leads?.map(lead => (
                          <tr key={lead.id} className="hover:bg-muted/20">
                            <td className="p-4 font-medium">{lead.name}</td>
                            <td className="p-4">{lead.email}</td>
                            <td className="p-4"><span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs">{lead.source}</span></td>
                            <td className="p-4">{format(new Date(lead.createdAt), "dd/MM/yyyy", { locale: ptBR })}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "orders" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-serif font-bold text-foreground">Todos os Pedidos</h2>
                  <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50 text-muted-foreground uppercase tracking-wider text-xs border-b border-border">
                        <tr>
                          <th className="p-4 font-medium">ID</th>
                          <th className="p-4 font-medium">Cliente</th>
                          <th className="p-4 font-medium">Produto</th>
                          <th className="p-4 font-medium">Valor</th>
                          <th className="p-4 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {orders?.map(order => (
                          <tr key={order.id} className="hover:bg-muted/20">
                            <td className="p-4 text-muted-foreground">#{order.id}</td>
                            <td className="p-4 font-medium">
                              {order.customerName}<br/>
                              <span className="text-xs text-muted-foreground font-normal">{order.customerEmail}</span>
                            </td>
                            <td className="p-4">{order.productTitle}</td>
                            <td className="p-4 font-bold text-primary">R$ {order.amount.toFixed(2)}</td>
                            <td className="p-4">
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

// Inline Modals for Admin
function ProductModal({ product, onSave }: { product?: any, onSave: (data: any) => void }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(product || {
    title: "", description: "", price: 0, category: "", imageUrl: "", downloadUrl: "", featured: false, active: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, price: Number(formData.price) });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {product ? (
          <Button variant="outline" size="icon" className="border-transparent hover:bg-muted"><Edit className="w-4 h-4" /></Button>
        ) : (
          <Button className="rounded-xl"><Plus className="w-4 h-4 mr-2" /> Novo Produto</Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? 'Editar Produto' : 'Novo Produto'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Título</label>
              <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Preço (R$)</label>
              <Input type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Categoria</label>
              <Input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">URL da Imagem</label>
              <Input value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">Descrição</label>
              <Textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">URL de Download (Após compra)</label>
              <Input required value={formData.downloadUrl || ''} onChange={e => setFormData({...formData, downloadUrl: e.target.value})} />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="featured" checked={formData.featured} onCheckedChange={(checked) => setFormData({...formData, featured: !!checked})} />
              <label htmlFor="featured" className="text-sm font-medium">Destaque na página inicial</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="active" checked={formData.active} onCheckedChange={(checked) => setFormData({...formData, active: !!checked})} />
              <label htmlFor="active" className="text-sm font-medium">Ativo (Visível na loja)</label>
            </div>
          </div>
          <div className="pt-6 flex justify-end">
            <Button type="submit" className="w-32">Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function PostModal({ post, onSave }: { post?: any, onSave: (data: any) => void }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(post || {
    title: "", slug: "", excerpt: "", content: "", category: "", imageUrl: "", published: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  const autoSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {post ? (
          <Button variant="outline" size="icon" className="border-transparent hover:bg-muted"><Edit className="w-4 h-4" /></Button>
        ) : (
          <Button className="rounded-xl"><Plus className="w-4 h-4 mr-2" /> Novo Artigo</Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{post ? 'Editar Artigo' : 'Novo Artigo'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">Título</label>
              <Input required value={formData.title} onChange={e => {
                setFormData({...formData, title: e.target.value, slug: post ? formData.slug : autoSlug(e.target.value)})
              }} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Slug (URL)</label>
              <Input required value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} disabled={!!post} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Categoria</label>
              <Input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">Resumo</label>
              <Textarea required value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">Conteúdo (HTML suportado)</label>
              <Textarea required className="h-40 font-mono text-sm" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="text-sm font-medium">URL da Imagem</label>
              <Input value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
            </div>
            <div className="flex items-center space-x-2 col-span-2">
              <Checkbox id="published" checked={formData.published} onCheckedChange={(checked) => setFormData({...formData, published: !!checked})} />
              <label htmlFor="published" className="text-sm font-medium">Publicado (Visível no blog)</label>
            </div>
          </div>
          <div className="pt-6 flex justify-end">
            <Button type="submit" className="w-32">Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
