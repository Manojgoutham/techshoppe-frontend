import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  amazon_link: string;
  stock: number;
  category: string;
}

const ProductCard = ({ id, name, description, price, image_url, amazon_link, stock, category }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-hover">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image_url}
          alt={name}
          className="object-cover w-full h-full transition-transform group-hover:scale-105"
        />
        <Badge className="absolute top-2 right-2 bg-primary">{category}</Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-bold text-primary">₹{price.toLocaleString('en-IN')}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {stock > 0 ? `${stock} in stock` : "Out of stock"}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button 
          className="flex-1" 
          onClick={() => addToCart(id)}
          disabled={stock === 0}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <Button 
          variant="secondary"
          size="icon"
          onClick={() => window.open(amazon_link, '_blank')}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
