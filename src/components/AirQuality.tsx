import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind } from "lucide-react";
import { AirQualityData } from "@/types/weather";

interface AirQualityProps {
  data: AirQualityData | null;
}

const getAQILabel = (aqi: number): { label: string; color: string; description: string } => {
  if (aqi <= 1) return { label: "Good", color: "text-green-500", description: "Air quality is satisfactory" };
  if (aqi <= 2) return { label: "Fair", color: "text-yellow-500", description: "Acceptable for most people" };
  if (aqi <= 3) return { label: "Moderate", color: "text-orange-500", description: "Sensitive groups may experience issues" };
  if (aqi <= 4) return { label: "Poor", color: "text-red-500", description: "Everyone may begin to experience health effects" };
  return { label: "Very Poor", color: "text-red-700", description: "Health alert: everyone may experience serious effects" };
};

export const AirQuality = ({ data }: AirQualityProps) => {
  if (!data || !data.list || data.list.length === 0) return null;

  const aqiData = data.list[0];
  const aqi = aqiData.main.aqi;
  const components = aqiData.components;
  const aqiInfo = getAQILabel(aqi);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5" />
          Air Quality Index
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <div className={`text-4xl font-bold ${aqiInfo.color}`}>{aqiInfo.label}</div>
            <div className="text-sm text-muted-foreground mt-1">AQI: {aqi}/5</div>
            <div className="text-sm text-muted-foreground mt-2">{aqiInfo.description}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t">
            <div>
              <div className="text-xs text-muted-foreground">PM2.5</div>
              <div className="text-lg font-semibold">{components.pm2_5.toFixed(1)} μg/m³</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">PM10</div>
              <div className="text-lg font-semibold">{components.pm10.toFixed(1)} μg/m³</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">O₃</div>
              <div className="text-lg font-semibold">{components.o3.toFixed(1)} μg/m³</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">NO₂</div>
              <div className="text-lg font-semibold">{components.no2.toFixed(1)} μg/m³</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


