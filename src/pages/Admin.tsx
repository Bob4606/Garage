import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import { Car, Calendar, MessageSquare, Users } from "lucide-react";

const Admin = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    cars: 0,
    testDrives: 0,
    inquiries: 0,
    users: 0,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
      return;
    }

    if (user) {
      checkAdminStatus();
    }
  }, [user, authLoading]);

  const checkAdminStatus = async () => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user!.id)
        .eq("role", "admin")
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        toast.error("Access denied");
        navigate("/");
        return;
      }

      setIsAdmin(true);
      fetchStats();
    } catch (error: any) {
      toast.error(error.message);
      navigate("/");
    }
  };

  const fetchStats = async () => {
    try {
      const [carsRes, drivesRes, inquiriesRes, usersRes] = await Promise.all([
        supabase.from("cars").select("id", { count: "exact", head: true }),
        supabase.from("test_drives").select("id", { count: "exact", head: true }),
        supabase.from("inquiries").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);

      setStats({
        cars: carsRes.count || 0,
        testDrives: drivesRes.count || 0,
        inquiries: inquiriesRes.count || 0,
        users: usersRes.count || 0,
      });
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading || !isAdmin) {
    return <div className="container mx-auto py-12">Loading...</div>;
  }

  return (
    <>
      <SEO title="Admin Dashboard" description="Manage showroom operations" />
      <main className="container mx-auto py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Admin Dashboard</h1>

        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Cars</p>
                <p className="text-2xl font-bold">{stats.cars}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Test Drives</p>
                <p className="text-2xl font-bold">{stats.testDrives}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Inquiries</p>
                <p className="text-2xl font-bold">{stats.inquiries}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Users</p>
                <p className="text-2xl font-bold">{stats.users}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Admin management features coming soon
          </p>
          <p className="text-sm text-muted-foreground">
            Use the backend interface to manage inventory, test drives, and inquiries
          </p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/inventory")}>
            View Inventory
          </Button>
        </Card>
      </main>
    </>
  );
};

export default Admin;