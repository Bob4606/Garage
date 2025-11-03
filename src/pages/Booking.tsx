import { useState, useEffect } from "react";
import SEO from "@/components/SEO";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Calendar, Car, CheckCircle, Download, Clock } from "lucide-react";

const schema = z.object({
  customer_name: z.string().min(2, "Name must be at least 2 characters"),
  customer_email: z.string().email("Valid email required"),
  customer_phone: z.string().min(7, "Phone number required"),
  car_id: z.string().uuid().optional(),
  booking_type: z.enum(["custom_build", "test_drive", "rental", "purchase"]),
  preferred_date: z.string(),
  duration_days: z.number().min(1).optional(),
  special_requests: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface Booking {
  id: string;
  booking_number: string;
  customer_name: string;
  customer_email: string;
  booking_type: string;
  preferred_date: string;
  total_amount: number;
  deposit_amount: number;
  created_at: string;
}

const Booking = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [receipt, setReceipt] = useState<Booking | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      booking_type: "test_drive",
    },
  });

  const bookingType = watch("booking_type");

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    const { data } = await supabase.from("cars").select("id, model_name, year, base_price").order("model_name");
    setCars(data || []);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      // Generate booking number
      const { data: bookingNumber } = await supabase.rpc("generate_booking_number");

      const selectedCar = cars.find((c) => c.id === data.car_id);
      const baseAmount = selectedCar?.base_price || 5000;
      const totalAmount =
        data.booking_type === "rental" && data.duration_days
          ? baseAmount * 0.01 * data.duration_days
          : data.booking_type === "purchase"
          ? baseAmount
          : data.booking_type === "custom_build"
          ? baseAmount * 1.5
          : 500;

      const depositAmount = totalAmount * 0.2;

      const { data: booking, error } = await supabase
        .from("bookings")
        .insert({
          booking_number: bookingNumber,
          car_id: data.car_id || null,
          booking_type: data.booking_type,
          customer_name: data.customer_name,
          customer_email: data.customer_email,
          customer_phone: data.customer_phone,
          preferred_date: data.preferred_date,
          duration_days: data.duration_days,
          special_requests: data.special_requests,
          total_amount: totalAmount,
          deposit_amount: depositAmount,
          receipt_generated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;

      setReceipt(booking);
      toast.success("Booking confirmed!");
      reset();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const downloadReceipt = () => {
    if (!receipt) return;

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Booking Receipt - ${receipt.booking_number}</title>
  <style>
    body { font-family: 'Georgia', serif; max-width: 800px; margin: 40px auto; padding: 20px; background: #1a1a1a; color: #f0f0f0; }
    .header { text-align: center; border-bottom: 3px solid #d4af37; padding-bottom: 20px; margin-bottom: 30px; }
    .logo { font-size: 32px; font-weight: bold; color: #d4af37; letter-spacing: 2px; }
    .receipt-number { font-size: 24px; color: #d4af37; margin: 20px 0; }
    .details { background: #2a2a2a; padding: 30px; border-radius: 8px; margin: 20px 0; }
    .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #3a3a3a; }
    .label { color: #999; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
    .value { font-size: 16px; font-weight: 600; color: #f0f0f0; }
    .total { font-size: 28px; color: #d4af37; text-align: right; margin-top: 20px; padding-top: 20px; border-top: 2px solid #d4af37; }
    .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #3a3a3a; color: #666; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">VELOVISTA</div>
    <p style="color: #999; margin: 10px 0;">Luxury Automotive Excellence</p>
  </div>
  
  <div class="receipt-number">Booking Confirmation</div>
  
  <div class="details">
    <div class="row">
      <span class="label">Booking Number</span>
      <span class="value">${receipt.booking_number}</span>
    </div>
    <div class="row">
      <span class="label">Customer Name</span>
      <span class="value">${receipt.customer_name}</span>
    </div>
    <div class="row">
      <span class="label">Email</span>
      <span class="value">${receipt.customer_email}</span>
    </div>
    <div class="row">
      <span class="label">Service Type</span>
      <span class="value">${receipt.booking_type.replace("_", " ").toUpperCase()}</span>
    </div>
    <div class="row">
      <span class="label">Date</span>
      <span class="value">${new Date(receipt.preferred_date).toLocaleDateString()}</span>
    </div>
    <div class="row">
      <span class="label">Booking Date</span>
      <span class="value">${new Date(receipt.created_at).toLocaleDateString()}</span>
    </div>
    
    <div class="total">
      <div style="font-size: 14px; color: #999; margin-bottom: 8px;">DEPOSIT REQUIRED</div>
      $${receipt.deposit_amount.toLocaleString()}
    </div>
    <div style="text-align: right; color: #999; margin-top: 8px;">
      Total Amount: $${receipt.total_amount.toLocaleString()}
    </div>
  </div>
  
  <div class="footer">
    <p>Thank you for choosing Velovista</p>
    <p style="font-size: 12px; margin-top: 10px;">This is an official booking confirmation</p>
  </div>
</body>
</html>
    `;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Velovista-Receipt-${receipt.booking_number}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (receipt) {
    return (
      <>
        <SEO title="Booking Confirmed" description="Your luxury vehicle booking has been confirmed" />
        <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
          <div className="container mx-auto py-12">
            <Card className="max-w-3xl mx-auto shadow-gold-glow border-primary/30">
              <div className="p-8 md:p-12 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <CheckCircle className="h-12 w-12 text-primary" />
                </div>

                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Booking Confirmed
                </h1>

                <p className="text-muted-foreground text-lg">
                  Your reservation has been successfully processed
                </p>

                <Card className="bg-muted/50 p-6 text-left space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground uppercase tracking-wider">Booking Number</span>
                    <span className="text-2xl font-bold text-primary">{receipt.booking_number}</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Customer Name</div>
                      <div className="font-semibold">{receipt.customer_name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Email</div>
                      <div className="font-semibold">{receipt.customer_email}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Service Type</div>
                      <div className="font-semibold capitalize">
                        {receipt.booking_type.replace("_", " ")}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Preferred Date</div>
                      <div className="font-semibold">
                        {new Date(receipt.preferred_date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Amount</span>
                      <span className="font-semibold">${receipt.total_amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-lg">
                      <span className="text-primary">Deposit Required</span>
                      <span className="font-bold text-primary">${receipt.deposit_amount.toLocaleString()}</span>
                    </div>
                  </div>
                </Card>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                  <Button onClick={downloadReceipt} size="lg" className="shadow-elegant">
                    <Download className="h-5 w-5 mr-2" />
                    Download Receipt
                  </Button>
                  <Button onClick={() => setReceipt(null)} variant="outline" size="lg">
                    <Calendar className="h-5 w-5 mr-2" />
                    New Booking
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground pt-6">
                  A confirmation email has been sent to {receipt.customer_email}
                </p>
              </div>
            </Card>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Booking"
        description="Reserve your luxury automotive experience at Velovista"
        keywords={["booking", "reservation", "luxury cars"]}
      />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto py-12">
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Reserve Your Experience
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Book a custom build, test drive, rental, or purchase consultation
            </p>
          </div>

          <Card className="max-w-3xl mx-auto shadow-deep border-primary/10 hover:border-primary/30 transition-smooth">
            <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="customer_name">Full Name</Label>
                  <Input
                    id="customer_name"
                    {...register("customer_name")}
                    placeholder="John Doe"
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                  {errors.customer_name && (
                    <span className="text-sm text-destructive">{errors.customer_name.message}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer_email">Email</Label>
                  <Input
                    id="customer_email"
                    type="email"
                    {...register("customer_email")}
                    placeholder="john@example.com"
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                  {errors.customer_email && (
                    <span className="text-sm text-destructive">{errors.customer_email.message}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer_phone">Phone</Label>
                  <Input
                    id="customer_phone"
                    {...register("customer_phone")}
                    placeholder="+1 234 567 890"
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                  {errors.customer_phone && (
                    <span className="text-sm text-destructive">{errors.customer_phone.message}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="booking_type">Service Type</Label>
                  <select
                    id="booking_type"
                    {...register("booking_type")}
                    className="flex h-10 w-full rounded-md border border-primary/20 bg-background/50 px-3 py-2 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="test_drive">Test Drive</option>
                    <option value="rental">Rental</option>
                    <option value="custom_build">Custom Build</option>
                    <option value="purchase">Purchase Consultation</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="car_id">Select Vehicle (Optional)</Label>
                  <select
                    id="car_id"
                    {...register("car_id")}
                    className="flex h-10 w-full rounded-md border border-primary/20 bg-background/50 px-3 py-2 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Any Vehicle</option>
                    {cars.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.year} {car.model_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferred_date">Preferred Date</Label>
                  <Input
                    id="preferred_date"
                    type="date"
                    {...register("preferred_date")}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                </div>

                {bookingType === "rental" && (
                  <div className="space-y-2">
                    <Label htmlFor="duration_days">Duration (Days)</Label>
                    <Input
                      id="duration_days"
                      type="number"
                      {...register("duration_days", { valueAsNumber: true })}
                      placeholder="7"
                      min="1"
                      className="bg-background/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="special_requests">Special Requests</Label>
                <Textarea
                  id="special_requests"
                  {...register("special_requests")}
                  placeholder="Any specific requirements or customizations..."
                  rows={4}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full shadow-elegant hover:shadow-gold-glow"
              >
                {isSubmitting ? (
                  <>
                    <Clock className="h-5 w-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Car className="h-5 w-5 mr-2" />
                    Confirm Booking
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
};

export default Booking;
