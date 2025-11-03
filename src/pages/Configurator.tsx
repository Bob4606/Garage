import SEO from "@/components/SEO";
import carSide from "@/assets/car-side-velovista.jpg";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";

const Configurator = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const carId = searchParams.get("car");

  const [cars, setCars] = useState<any[]>([]);
  const [selectedCar, setSelectedCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [color, setColor] = useState("");
  const [wheels, setWheels] = useState("");
  const [trim, setTrim] = useState("");
  const [buildName, setBuildName] = useState("");

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    if (cars.length > 0 && carId) {
      const car = cars.find((c) => c.id === carId);
      if (car) selectCar(car);
    }
  }, [cars, carId]);

  const fetchCars = async () => {
    try {
      const { data, error } = await supabase.from("cars").select("*");
      if (error) throw error;
      setCars(data || []);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const selectCar = (car: any) => {
    setSelectedCar(car);
    setColor(car.available_colors?.[0]?.value || "#000000");
    setWheels(car.available_wheels?.[0]?.name || "");
    setTrim(car.available_trims?.[0]?.name || "");
    setBuildName(`${car.model_name} Custom`);
  };

  const calculatePrice = () => {
    if (!selectedCar) return 0;
    let price = parseFloat(selectedCar.base_price);
    
    const wheelOption = selectedCar.available_wheels?.find((w: any) => w.name === wheels);
    if (wheelOption) price += wheelOption.price || 0;
    
    const trimOption = selectedCar.available_trims?.find((t: any) => t.name === trim);
    if (trimOption) price += trimOption.price || 0;
    
    return price;
  };

  const handleSaveBuild = async () => {
    if (!user) {
      toast.error("Please sign in to save your build");
      navigate("/auth");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.from("saved_builds").insert({
        user_id: user.id,
        car_id: selectedCar.id,
        build_name: buildName,
        configuration: { color, wheels, trim },
        total_price: calculatePrice(),
      });

      if (error) throw error;
      toast.success("Build saved successfully!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container mx-auto py-12">Loading configurator...</div>;
  }

  if (!selectedCar && cars.length > 0) {
    return (
      <>
        <SEO
          title="Select a Model"
          description="Choose a vehicle to configure"
          keywords={["configurator", "select", "models"]}
        />
        <main className="container mx-auto py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Select a Model</h1>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <Card
                key={car.id}
                className="overflow-hidden cursor-pointer hover:shadow-elegant transition-smooth"
                onClick={() => selectCar(car)}
              >
                <div className="h-48 bg-card">
                  <img
                    src={carSide}
                    alt={car.model_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{car.model_name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {car.description}
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    ${car.base_price.toLocaleString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </main>
      </>
    );
  }

  if (!selectedCar) {
    return (
      <div className="container mx-auto py-12 text-center">
        <p className="text-muted-foreground">No vehicles available</p>
        <Button variant="hero" className="mt-4" onClick={() => navigate("/")}>
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`Configure ${selectedCar.model_name}`}
        description={`Build your bespoke ${selectedCar.model_name} with custom colors, wheels, and trims`}
        keywords={["configurator", "build", "custom"]}
      />
      <main className="container mx-auto py-12">
        <Button
          variant="outline"
          size="sm"
          className="mb-6"
          onClick={() => setSelectedCar(null)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Change Model
        </Button>

        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          Configure Your {selectedCar.model_name}
        </h1>
        <p className="text-muted-foreground mb-8">
          Customize every detail to create your perfect vehicle
        </p>

        <section className="grid gap-8 lg:grid-cols-2">
          {/* Preview */}
          <div className="relative rounded-lg border overflow-hidden bg-card shadow-elegant">
            <img
              src={carSide}
              alt={`${selectedCar.model_name} preview`}
              className="w-full h-96 lg:h-full object-cover"
            />
            <div
              className="absolute inset-0 mix-blend-color"
              style={{ backgroundColor: color }}
              aria-hidden
            />
          </div>

          {/* Configuration */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                {/* Build Name */}
                <div>
                  <Label htmlFor="buildName">Build Name</Label>
                  <Input
                    id="buildName"
                    value={buildName}
                    onChange={(e) => setBuildName(e.target.value)}
                    className="mt-2"
                    placeholder="Name your configuration"
                  />
                </div>

                {/* Color Selection */}
                <div>
                  <Label className="text-lg font-semibold">Exterior Color</Label>
                  <div className="mt-3 grid grid-cols-4 gap-3">
                    {selectedCar.available_colors?.map((c: any) => (
                      <button
                        key={c.value}
                        type="button"
                        aria-pressed={color === c.value}
                        onClick={() => setColor(c.value)}
                        className={`h-14 rounded-lg border-2 transition-smooth ${
                          color === c.value
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.value }}
                        aria-label={c.name}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Wheels */}
                <div>
                  <Label className="text-lg font-semibold">Wheels</Label>
                  <div className="mt-3 space-y-2">
                    {selectedCar.available_wheels?.map((w: any) => (
                      <label
                        key={w.name}
                        className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-smooth ${
                          wheels === w.name
                            ? "border-primary bg-primary/5"
                            : "hover:bg-accent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="wheels"
                            value={w.name}
                            checked={wheels === w.name}
                            onChange={() => setWheels(w.name)}
                            className="accent-primary"
                          />
                          <span className="font-medium">{w.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {w.price > 0 ? `+$${w.price.toLocaleString()}` : "Included"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Interior Trim */}
                <div>
                  <Label className="text-lg font-semibold">Interior Trim</Label>
                  <div className="mt-3 space-y-2">
                    {selectedCar.available_trims?.map((t: any) => (
                      <label
                        key={t.name}
                        className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-smooth ${
                          trim === t.name
                            ? "border-primary bg-primary/5"
                            : "hover:bg-accent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="trim"
                            value={t.name}
                            checked={trim === t.name}
                            onChange={() => setTrim(t.name)}
                            className="accent-primary"
                          />
                          <span className="font-medium">{t.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {t.price > 0 ? `+$${t.price.toLocaleString()}` : "Included"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Pricing & Actions */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">Base Price</span>
                <span className="font-medium">
                  ${selectedCar.base_price.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">Options</span>
                <span className="font-medium">
                  ${(calculatePrice() - selectedCar.base_price).toLocaleString()}
                </span>
              </div>
              <div className="border-t pt-4 flex justify-between items-center mb-6">
                <span className="text-lg font-semibold">Total Price</span>
                <span className="text-2xl font-bold text-primary">
                  ${calculatePrice().toLocaleString()}
                </span>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="hero"
                  className="flex-1"
                  onClick={handleSaveBuild}
                  disabled={saving}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? "Saving..." : "Save Build"}
                </Button>
                <Button variant="outline" onClick={() => navigate("/booking")}>
                  Book Test Drive
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
};

export default Configurator;