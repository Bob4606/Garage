import SEO from "@/components/SEO";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  vehicle: z.string(),
  vin: z.string().min(8),
  service: z.string(),
  cardNumber: z.string().min(12),
  cardName: z.string().min(2),
  exp: z.string(),
  cvc: z.string().min(3),
  address: z.string().min(5),
  city: z.string().min(2),
  country: z.string().min(2),
});

type FormValues = z.infer<typeof schema>;

const Billing = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const [confirmation, setConfirmation] = useState<null | { id: string; total: number }>(null);

  const onSubmit = async (data: FormValues) => {
    await new Promise(r => setTimeout(r, 800));
    // Simple itemized mock
    const items = [
      { name: data.service, price: 1999 },
      { name: 'Workshop time', price: 499 },
      { name: 'Taxes', price: 249 },
    ];
    const total = items.reduce((s, i) => s + i.price, 0);
    setConfirmation({ id: Math.random().toString(36).slice(2, 8).toUpperCase(), total });
  };

  const downloadHtml = () => {
    if (!confirmation) return;
    const html = `<!doctype html><html><head><meta charset=\"utf-8\"/><title>Velovista Invoice ${confirmation.id}</title></head><body><h1>Order Confirmation</h1><p>Order: ${confirmation.id}</p><p>Total: $${confirmation.total}</p><p>Thank you for choosing Velovista.</p></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `velovista-invoice-${confirmation.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SEO title="Billing & Checkout" description="Secure billing: customer details, vehicle info, itemized pricing, and payment." keywords={["billing","checkout","payment"]} />
      <main className="container mx-auto py-12" aria-labelledby="billing-h1">
        <h1 id="billing-h1" className="text-3xl md:text-4xl font-bold">Billing & Checkout</h1>
        <p className="mt-3 text-muted-foreground">Secure and intuitive checkout. {/* {{billing_total}} */}</p>

        {!confirmation ? (
          <form className="mt-8 grid gap-8 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)} aria-label="Billing form">
            {/* Customer */}
            <section aria-labelledby="customer-info" className="grid gap-4">
              <h2 id="customer-info" className="text-xl font-semibold">Customer</h2>
              <label className="grid gap-2"><span className="text-sm">Full Name</span><input className="rounded-md border bg-background px-3 py-2" {...register('name')} aria-invalid={!!errors.name} /></label>
              <div className="grid grid-cols-2 gap-4">
                <label className="grid gap-2"><span className="text-sm">Email</span><input className="rounded-md border bg-background px-3 py-2" {...register('email')} aria-invalid={!!errors.email} /></label>
                <label className="grid gap-2"><span className="text-sm">Phone</span><input className="rounded-md border bg-background px-3 py-2" {...register('phone')} aria-invalid={!!errors.phone} /></label>
              </div>
              <label className="grid gap-2"><span className="text-sm">Address</span><input className="rounded-md border bg-background px-3 py-2" {...register('address')} /></label>
              <div className="grid grid-cols-2 gap-4">
                <label className="grid gap-2"><span className="text-sm">City</span><input className="rounded-md border bg-background px-3 py-2" {...register('city')} /></label>
                <label className="grid gap-2"><span className="text-sm">Country</span><input className="rounded-md border bg-background px-3 py-2" {...register('country')} /></label>
              </div>
            </section>

            {/* Vehicle & Payment */}
            <section aria-labelledby="vehicle-payment" className="grid gap-4">
              <h2 id="vehicle-payment" className="text-xl font-semibold">Vehicle & Payment</h2>
              <label className="grid gap-2"><span className="text-sm">Vehicle (Make / Model / Year)</span><input className="rounded-md border bg-background px-3 py-2" {...register('vehicle')} /></label>
              <label className="grid gap-2"><span className="text-sm">VIN</span><input className="rounded-md border bg-background px-3 py-2" {...register('vin')} /></label>
              <label className="grid gap-2"><span className="text-sm">Service</span>
                <select className="rounded-md border bg-background px-3 py-2" {...register('service')}>
                  <option>Performance Remap</option>
                  <option>Suspension Package</option>
                  <option>Interior Bespoke</option>
                  <option>Forged Wheels</option>
                </select>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="grid gap-2"><span className="text-sm">Card Number</span><input inputMode="numeric" className="rounded-md border bg-background px-3 py-2" placeholder="1234 5678 9012 3456" {...register('cardNumber')} aria-describedby="card-help" /></label>
                <label className="grid gap-2"><span className="text-sm">Name on Card</span><input className="rounded-md border bg-background px-3 py-2" {...register('cardName')} /></label>
                <label className="grid gap-2"><span className="text-sm">Expiry</span><input className="rounded-md border bg-background px-3 py-2" placeholder="MM/YY" {...register('exp')} /></label>
                <label className="grid gap-2"><span className="text-sm">CVC</span><input className="rounded-md border bg-background px-3 py-2" placeholder="123" {...register('cvc')} /></label>
              </div>
              <p id="card-help" className="text-xs text-muted-foreground">Payments are simulated for this demo.</p>
            </section>

            <div className="md:col-span-2 flex items-center justify-between border-t pt-6">
              <div className="text-sm text-muted-foreground">By submitting, you agree to our terms.</div>
              <Button type="submit" variant="hero" disabled={isSubmitting} aria-label="Submit payment">{isSubmitting ? 'Processing…' : 'Submit Payment'}</Button>
            </div>
          </form>
        ) : (
          <section className="mt-8 rounded-lg border bg-card p-6 shadow-elegant" aria-label="Confirmation">
            <h2 className="text-2xl font-semibold">Order Confirmed</h2>
            <p className="mt-2 text-muted-foreground">Order <strong>{confirmation.id}</strong> — Total <strong>${confirmation.total}</strong></p>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" onClick={downloadHtml}>Download Receipt (HTML)</Button>
              <Button variant="hero">Book Next Appointment</Button>
            </div>
          </section>
        )}
      </main>
    </>
  );
};

export default Billing;
