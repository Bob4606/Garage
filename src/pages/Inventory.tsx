import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import carSide from "@/assets/car-side-velovista.jpg";
import { Filter, Star, Zap } from "lucide-react";

const Inventory = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [filteredCars, setFilteredCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const navigate = useNavigate();

  const categories = [
    { value: "all", label: "All Vehicles" },
    { value: "latest", label: "Latest" },
    { value: "modern_luxury", label: "Modern Luxury" },
    { value: "vintage", label: "Vintage" },
    { value: "classic", label: "Classic" },
    { value: "concept", label: "Concept" },
  ];

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredCars(cars);
    } else {
      setFilteredCars(cars.filter((car) => car.category === selectedCategory));
    }
  }, [selectedCategory, cars]);

  const fetchCars = async () => {
    try {
      const { data, error } = await supabase
        .from("cars")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) throw error;
      setCars(data || []);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
        title="Inventory"
        description="Explore our exclusive collection of vintage, classic, modern luxury, concept, and latest luxury vehicles"
        keywords={["luxury cars", "vintage cars", "classic cars", "concept cars", "latest vehicles"]}
      />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto py-12 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              The Collection
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From timeless classics to cutting-edge concepts, discover automotive excellence
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={selectedCategory === cat.value ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.value)}
                className="hover-lift"
              >
                <Filter className="h-4 w-4 mr-2" />
                {cat.label}
              </Button>
            ))}
          </div>

          {filteredCars.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-xl text-muted-foreground mb-4">
              Our showroom is being prepared with extraordinary vehicles
            </p>
            <p className="text-sm text-muted-foreground">
              Contact us to learn about incoming inventory
            </p>
          </Card>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
                <Card
                  key={car.id}
                  className="overflow-hidden hover-lift shadow-deep border-primary/10 hover:border-primary/30 cursor-pointer group"
                  onClick={() => navigate(`/configurator?car=${car.id}`)}
                >
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-muted/50 to-muted">
                    <img
                      src={car.image_urls?.[0] || car.gallery_images?.[0] || carSide}
                      alt={car.model_name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Badges */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {car.featured && (
                        <Badge className="gold-gradient border-0 shadow-gold-glow">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      {car.limited_edition && (
                        <Badge variant="secondary" className="border-primary/30">
                          Limited Edition
                        </Badge>
                      )}
                      {car.category && (
                        <Badge variant="outline" className="border-primary/50 bg-background/50 backdrop-blur-sm">
                          {car.category.replace("_", " ")}
                        </Badge>
                      )}
                    </div>

                    {/* Rarity Badge */}
                    {car.rarity_level && car.rarity_level !== "common" && (
                      <Badge className="absolute top-4 left-4 bg-primary/90 border-0">
                        {car.rarity_level.replace("_", " ").toUpperCase()}
                      </Badge>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-smooth">
                          {car.model_name}
                        </h3>
                        <span className="text-sm font-semibold text-muted-foreground">
                          {car.year}
                        </span>
                      </div>

                      {car.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {car.description}
                        </p>
                      )}
                    </div>

                    {/* Specifications */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {car.horsepower && (
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-primary" />
                          <div>
                            <div className="text-muted-foreground text-xs">Power</div>
                            <div className="font-semibold">{car.horsepower} HP</div>
                          </div>
                        </div>
                      )}
                      {car.acceleration && (
                        <div>
                          <div className="text-muted-foreground text-xs">0-60 mph</div>
                          <div className="font-semibold">{car.acceleration}</div>
                        </div>
                      )}
                      {car.top_speed && (
                        <div>
                          <div className="text-muted-foreground text-xs">Top Speed</div>
                          <div className="font-semibold">{car.top_speed} mph</div>
                        </div>
                      )}
                      {car.engine_type && (
                        <div>
                          <div className="text-muted-foreground text-xs">Engine</div>
                          <div className="font-semibold text-xs">{car.engine_type}</div>
                        </div>
                      )}
                    </div>

                    {/* Production Info */}
                    {car.units_produced && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Production:</span>{" "}
                        <span className="font-semibold text-primary">
                          {car.units_produced} units
                        </span>
                      </div>
                    )}

                    {/* Price and Action */}
                    <div className="flex justify-between items-center pt-4 border-t border-border">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">From</div>
                        <div className="text-2xl font-bold text-primary">
                          ${car.base_price.toLocaleString()}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="hover:shadow-elegant border-primary/30"
                      >
                        Configure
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

export default Inventory;