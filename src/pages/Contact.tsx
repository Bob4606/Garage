import SEO from "@/components/SEO";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = (data: any) => { alert(`Thanks ${data.name}, we received your message.`); reset(); };

  return (
    <>
      <SEO title="Contact" description="Contact Velovista for inquiries, appointments, or collaborations." keywords={["contact","inquiry","appointment"]} />
      <main className="container mx-auto py-12" aria-labelledby="contact-h1">
        <h1 id="contact-h1" className="text-3xl md:text-4xl font-bold">Contact</h1>
        <form className="mt-8 grid gap-4 max-w-xl" onSubmit={handleSubmit(onSubmit)} aria-label="Contact form">
          <label className="grid gap-2"><span className="text-sm">Name</span><input className="rounded-md border bg-background px-3 py-2" {...register('name')} required /></label>
          <label className="grid gap-2"><span className="text-sm">Email</span><input className="rounded-md border bg-background px-3 py-2" type="email" {...register('email')} required /></label>
          <label className="grid gap-2"><span className="text-sm">Message</span><textarea className="rounded-md border bg-background px-3 py-2" rows={5} {...register('message')} required /></label>
          <Button type="submit" variant="hero">Send Message</Button>
        </form>
      </main>
    </>
  );
};

export default Contact;
