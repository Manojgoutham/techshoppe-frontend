import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  amazon_link: string;
  stock: number;
  category_id: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [productsData, categoriesData] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("name"),
    ]);

    if (productsData.data) setProducts(productsData.data);
    if (categoriesData.data) setCategories(categoriesData.data);
    setLoading(false);
  };

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => {
        const category = categories.find(c => c.id === p.category_id);
        return category?.slug === selectedCategory;
      });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
            Welcome to ShopEase
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Discover the best electronic gadgets at unbeatable prices. Quality products, seamless shopping.
          </p>
          {!session && (
            <Button size="lg" variant="secondary" onClick={() => navigate("/auth")}>
              Get Started
            </Button>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section className="container mx-auto py-12 px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Browse Products</h2>
          <p className="text-muted-foreground">Find your perfect electronic gadget</p>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="flex flex-wrap h-auto gap-2">
            <TabsTrigger value="all">All Products</TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.slug}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No products available yet.</p>
            {session && (
              <p className="text-sm text-muted-foreground mt-2">
                Use the API to add products via Postman
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const category = categories.find(c => c.id === product.category_id);
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  image_url={product.image_url}
                  amazon_link={product.amazon_link}
                  stock={product.stock}
                  category={category?.name || "Uncategorized"}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* API Info Section */}
      {session && (
        <section className="bg-accent/30 py-12 px-4 mt-12">
          <div className="container mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">API Integration Ready</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              ShopEase provides RESTful API endpoints for product management. 
              Use Postman to create, update, and manage products programmatically.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <code className="px-4 py-2 bg-background rounded-lg text-sm">
                GET /products
              </code>
              <code className="px-4 py-2 bg-background rounded-lg text-sm">
                POST /products
              </code>
              <code className="px-4 py-2 bg-background rounded-lg text-sm">
                PUT /products/:id
              </code>
              <code className="px-4 py-2 bg-background rounded-lg text-sm">
                DELETE /products/:id
              </code>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
