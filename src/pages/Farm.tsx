import { useState, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Fish, 
  MapPin, 
  Droplets, 
  Thermometer, 
  Calendar,
  Star,
  Search,
  Calculator,
  Wrench,
  DollarSign,
  FileText,
  Landmark
} from "lucide-react";
import WaterParametersForm from "@/components/farm/WaterParametersForm";
import AIDiseasePredictor from "@/components/farm/AIDiseasePredictor";
import WeatherForecast from "@/components/farm/WeatherForecast";
import SmartFeedCalculator from "@/components/calculators/SmartFeedCalculator";
import ProfitLossLedger from "@/components/farm/ProfitLossLedger";
import TraceabilityLog from "@/components/farm/TraceabilityLog";
import DoctorDirectory from "@/components/farm/DoctorDirectory";
import BankLoanSection from "@/components/farm/BankLoanSection";
import FarmRecordsPanel from "@/components/farm/FarmRecordsPanel";

interface LatestWaterReading {
  ph: number | null;
  dissolved_oxygen: number | null;
  temperature: number | null;
  recorded_at: string;
}

const Farm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, loading } = useAuth();
  const [searchLocation, setSearchLocation] = useState("");
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") === "loans" ? "loans" : "tools");
  const [latestWaterReading, setLatestWaterReading] = useState<LatestWaterReading | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [user, loading, navigate, location.pathname, location.search]);

  useEffect(() => {
    if (!user) {
      setLatestWaterReading(null);
      return;
    }

    let active = true;
    const fetchLatestWaterReading = async () => {
      const { data, error } = await supabase
        .from("water_quality_logs")
        .select("ph, dissolved_oxygen, temperature, recorded_at")
        .eq("user_id", user.id)
        .order("recorded_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!active) return;
      if (error) {
        console.error("Could not load the latest water reading:", error.message);
        setLatestWaterReading(null);
        return;
      }
      setLatestWaterReading(data);
    };

    void fetchLatestWaterReading();
    return () => { active = false; };
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const aquacultureTypes = [
    {
      type: "Shrimp Farming",
      species: ["Black Tiger Shrimp", "Vannamei Shrimp"],
      suitability: "Coastal areas with saline water",
      seasonality: "Year-round with peak in winter",
      icon: "🦐",
      difficulty: "Medium",
      profitability: "High"
    },
    {
      type: "Fish Farming",
      species: ["Rohu", "Catla", "Mrigal", "Tilapia"],
      suitability: "Freshwater ponds, rivers",
      seasonality: "Monsoon to winter",
      icon: "🐟",
      difficulty: "Easy",
      profitability: "Medium"
    },
    {
      type: "Crab Farming",
      species: ["Mud Crab", "Blue Swimmer Crab"],
      suitability: "Mangrove areas, brackish water",
      seasonality: "Winter months preferred",
      icon: "🦀",
      difficulty: "Hard",
      profitability: "Very High"
    },
    {
      type: "Ornamental Fish",
      species: ["Goldfish", "Koi", "Guppy", "Angel Fish"],
      suitability: "Controlled environment tanks",
      seasonality: "Year-round",
      icon: "🐠",
      difficulty: "Medium",
      profitability: "High"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Farm Tools & Resources</h1>
        <p className="text-white/80">Complete farm management toolkit</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Main Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            setActiveTab(value);
            setSearchParams(value === "loans" ? { tab: "loans" } : {});
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="tools" className="flex items-center gap-1 text-xs">
              <Wrench className="h-4 w-4" />
              Tools
            </TabsTrigger>
            <TabsTrigger value="calculator" className="flex items-center gap-1 text-xs">
              <Calculator className="h-4 w-4" />
              Feed
            </TabsTrigger>
            <TabsTrigger value="finance" className="flex items-center gap-1 text-xs">
              <DollarSign className="h-4 w-4" />
              Finance
            </TabsTrigger>
            <TabsTrigger value="loans" className="flex items-center gap-1 text-xs">
              <Landmark className="h-4 w-4" />
              Loans
            </TabsTrigger>
            <TabsTrigger value="traceability" className="flex items-center gap-1 text-xs">
              <FileText className="h-4 w-4" />
              Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tools" className="mt-4 space-y-6">
            <FarmRecordsPanel />

            {/* Weather Forecast & Pond Advisory */}
            <WeatherForecast />

            {/* Water Parameters & IoT */}
            <WaterParametersForm />

            {/* AI Disease Predictor */}
            <AIDiseasePredictor />

            {/* Doctor Directory */}
            <DoctorDirectory />

            {/* Location Search */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter your location (e.g., Guntur, AP)"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="flex-1"
                  />
                  <Button>
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Aquaculture Types */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Aquaculture Types</h2>
              {aquacultureTypes.map((type, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{type.icon}</div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold">{type.type}</h3>
                          <div className="flex gap-2">
                            <Badge variant="outline">{type.difficulty}</Badge>
                            <Badge variant={type.profitability === "Very High" ? "default" : "secondary"}>
                              {type.profitability}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{type.suitability}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {type.seasonality}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {type.species.map((species, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {species}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Latest measured water values */}
            <Card>
              <CardHeader>
                <CardTitle>Latest water reading</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Values below come from your saved water-quality log.
                </p>
              </CardHeader>
              <CardContent>
                {latestWaterReading ? (
                  <>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-md bg-muted p-3">
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{latestWaterReading.temperature == null ? "Not recorded" : `${latestWaterReading.temperature} °C`}</p>
                      </div>
                      <div className="rounded-md bg-muted p-3">
                        <p className="text-sm text-muted-foreground">pH</p>
                        <p className="font-semibold">{latestWaterReading.ph == null ? "Not recorded" : latestWaterReading.ph}</p>
                      </div>
                      <div className="rounded-md bg-muted p-3">
                        <p className="text-sm text-muted-foreground">Dissolved oxygen</p>
                        <p className="font-semibold">{latestWaterReading.dissolved_oxygen == null ? "Not recorded" : `${latestWaterReading.dissolved_oxygen} mg/L`}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                      Recorded {new Date(latestWaterReading.recorded_at).toLocaleString("en-IN")}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No water-quality reading has been saved yet. Add a measured reading in Water Parameters to see it here.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calculator" className="mt-4">
            <SmartFeedCalculator />
          </TabsContent>

          <TabsContent value="finance" className="mt-4">
            <ProfitLossLedger />
          </TabsContent>

          <TabsContent value="loans" className="mt-4">
            <BankLoanSection />
          </TabsContent>

          <TabsContent value="traceability" className="mt-4">
            <TraceabilityLog />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Farm;