import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { WeatherAlert } from "@/types/weather";

interface WeatherAlertsProps {
  alerts?: WeatherAlert[];
}

const getSeverityColor = (event: string) => {
  const lower = event.toLowerCase();
  if (lower.includes("warning") || lower.includes("extreme")) {
    return "destructive";
  }
  if (lower.includes("watch") || lower.includes("advisory")) {
    return "default";
  }
  return "default";
};

export const WeatherAlerts = ({ alerts }: WeatherAlertsProps) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="space-y-3 mb-6">
      {alerts.map((alert, index) => (
        <Alert key={index} variant={getSeverityColor(alert.event)}>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>{alert.event}</AlertTitle>
          <AlertDescription>
            <p className="mb-2">{alert.description}</p>
            <p className="text-xs opacity-80">
              {new Date(alert.start * 1000).toLocaleString()} - {new Date(alert.end * 1000).toLocaleString()}
            </p>
          </AlertDescription>
        </Alert>
      ))}
    </div>
  );
};


