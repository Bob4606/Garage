import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import { Car, Calendar, Settings, LogOut } from "lucide-react";

const Dashboard = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [builds, setBuilds] = useState<any[]>([]);
  const [testDrives, setTestDrives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const [buildsData, testDrivesData] = await Promise.all([
        supabase.from("saved_builds").select("*, cars(*)").eq("user_id", user!.id),
        supabase.from("test_drives").select("*, cars(*)").eq("user_id", user!.id),
      ]);

      if (buildsData.error) throw buildsData.error;
      if (testDrivesData.error) throw testDrivesData.error;

      setBuilds(buildsData.data || []);
      setTestDrives(testDrivesData.data || []);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
    toast.success("Signed out successfully");
  };

  if (authLoading || loading) {
    return <div className="container mx-auto py-12">Loading...</div>;
  }

  return (
    <>
      <SEO
        title="Dashboard"
        description="Manage your saved builds and test drive appointments"
        keywords={["dashboard", "account", "builds"]}
      />
      <main className="container mx-auto py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">My Dashboard</h1>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <Tabs defaultValue="builds" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="builds">
              <Car className="w-4 h-4 mr-2" />
              My Builds
            </TabsTrigger>
            <TabsTrigger value="test-drives">
              <Calendar className="w-4 h-4 mr-2" />
              Test Drives
            </TabsTrigger>
          </TabsList>

          <TabsContent value="builds" className="mt-6">
            {builds.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground mb-4">
                  You haven't saved any builds yet
                </p>
                <Button variant="hero" onClick={() => navigate("/configurator")}>
                  Start Building
                </Button>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {builds.map((build) => (
                  <Card key={build.id} className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{build.build_name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      {build.cars?.model_name}
                    </p>
                    <p className="text-xl font-bold text-primary">
                      ${build.total_price.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-4">
                      Saved {new Date(build.created_at).toLocaleDateString()}
                    </p>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="test-drives" className="mt-6">
            {testDrives.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground mb-4">
                  No test drives booked yet
                </p>
                <Button variant="hero" onClick={() => navigate("/inventory")}>
                  View Inventory
                </Button>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {testDrives.map((drive) => (
                  <Card key={drive.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {drive.cars?.model_name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(drive.preferred_date).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          drive.status === "confirmed"
                            ? "bg-green-500/20 text-green-700 dark:text-green-300"
                            : drive.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300"
                            : "bg-gray-500/20 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {drive.status}
                      </span>
                    </div>
                    {drive.notes && (
                      <p className="text-sm text-muted-foreground">{drive.notes}</p>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
};

export default Dashboard;