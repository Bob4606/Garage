import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import SEO from "@/components/SEO";
import { toast } from "sonner";
import { Search, Filter, Package, ShoppingCart } from "lucide-react";

interface SparePart {
  id: string;
  part_number: string;
  part_name: string;
  category: string;
  description: string;
  base_price: number;
  premium_price: number | null;
  stock_status: string;
  stock_quantity: number;
  manufacturer: string;
  warranty_months: number;
  is_premium_variant: boolean;
  image_url: string | null;
}

const SpareParts = () => {
  const [parts, setParts] = useState<SparePart[]>([]);
  const [filteredParts, setFilteredParts] = useState<SparePart[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    fetchParts();
  }, []);

  useEffect(() => {
    filterParts();
  }, [searchQuery, selectedCategory, parts]);

  const fetchParts = async () => {
    try {
      const { data, error } = await supabase
        .from("spare_parts")
        .select("*")
        .order("part_name");

      if (error) throw error;
      setParts(data || []);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterParts = () => {
    let filtered = parts;

    if (searchQuery) {
      filtered = filtered.filter(
        (part) =>
          part.part_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          part.part_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
          part.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((part) => part.category === selectedCategory);
    }

    setFilteredParts(filtered);
  };

  const getStockBadgeVariant = (status: string) => {
    switch (status) {
      case "in_stock":
        return "default";
      case "low_stock":
        return "secondary";
      case "out_of_stock":
        return "destructive";
      default:
        return "outline";
    }
  };

  const categories = ["all", ...new Set(parts.map((p) => p.category))];

  if (loading) {
    return (
      <div className="container mx-auto py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="shimmer h-96" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="Spare Parts"
        description="Premium OEM and aftermarket spare parts for luxury vehicles"
        keywords={["spare parts", "automotive parts", "luxury car parts"]}
      />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto py-12 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Premium Spare Parts
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Genuine OEM and high-performance aftermarket components for your luxury vehicle
            </p>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 shadow-elegant hover-glow">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search by part name, number, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat)}
                    className="whitespace-nowrap"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    {cat === "all" ? "All" : cat}
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          {/* Parts Grid */}
          {filteredParts.length === 0 ? (
            <Card className="p-12 text-center">
              <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl text-muted-foreground">No parts found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting your search or filters
              </p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredParts.map((part) => (
                <Card
                  key={part.id}
                  className="group overflow-hidden hover-lift shadow-deep border-primary/10 hover:border-primary/30"
                >
                  <div className="relative h-48 bg-gradient-to-br from-muted/50 to-muted overflow-hidden">
                    {part.image_url ? (
                      <img
                        src={part.image_url}
                        alt={part.part_name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-20 w-20 text-muted-foreground/30" />
                      </div>
                    )}
                    {part.is_premium_variant && (
                      <Badge className="absolute top-4 right-4 gold-gradient border-0">
                        Premium
                      </Badge>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold group-hover:text-primary transition-smooth">
                          {part.part_name}
                        </h3>
                        <Badge variant={getStockBadgeVariant(part.stock_status)}>
                          {part.stock_status.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Part #: {part.part_number}
                      </p>
                    </div>

                    {part.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {part.description}
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Category:</span>{" "}
                        <span className="font-medium">{part.category}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Warranty:</span>{" "}
                        <span className="font-medium">{part.warranty_months}mo</span>
                      </div>
                      {part.manufacturer && (
                        <div className="col-span-2">
                          <span className="text-muted-foreground">Manufacturer:</span>{" "}
                          <span className="font-medium">{part.manufacturer}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-border flex justify-between items-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          ${part.base_price.toLocaleString()}
                        </div>
                        {part.premium_price && (
                          <div className="text-sm text-muted-foreground">
                            Premium: ${part.premium_price.toLocaleString()}
                          </div>
                        )}
                      </div>
                      <Button
                        size="sm"
                        disabled={part.stock_status === "out_of_stock"}
                        className="hover:shadow-gold-glow"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {part.stock_status === "out_of_stock" ? "Out of Stock" : "Inquire"}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default SpareParts;
