import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User } from "lucide-react";
import { WeatherData } from "@/types/weather";
import { toast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIWeatherChatbotProps {
  weather: WeatherData | null;
  forecast: any;
}

export const AIWeatherChatbot = ({ weather, forecast }: AIWeatherChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your AI weather assistant. Ask me anything about the weather, recommendations, or travel advice!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI response based on weather data
    // In production, replace this with actual LLM API call (OpenAI, Gemini, etc.)
    
    const lowerMessage = userMessage.toLowerCase();
    
    if (!weather) {
      return "I don't have weather data yet. Please search for a city first!";
    }

    // Weather questions
    if (lowerMessage.includes("rain") || lowerMessage.includes("precipitation")) {
      const isRainy = weather.weather[0].main.toLowerCase().includes("rain");
      return isRainy
        ? `Yes, it's currently ${weather.weather[0].description} in ${weather.name}. Don't forget your umbrella!`
        : `No rain expected right now. The weather is ${weather.weather[0].description}.`;
    }

    if (lowerMessage.includes("temperature") || lowerMessage.includes("temp") || lowerMessage.includes("hot") || lowerMessage.includes("cold")) {
      const temp = Math.round(weather.main.temp);
      let advice = "";
      if (temp > 30) advice = " It's quite hot, so stay hydrated!";
      else if (temp < 10) advice = " It's cold, so dress warmly!";
      return `The current temperature in ${weather.name} is ${temp}°C.${advice}`;
    }

    if (lowerMessage.includes("wear") || lowerMessage.includes("clothing") || lowerMessage.includes("clothes")) {
      const temp = weather.main.temp;
      const main = weather.weather[0].main.toLowerCase();
      let suggestion = "";
      
      if (temp > 25) {
        suggestion = "Light clothing like t-shirts and shorts would be comfortable.";
      } else if (temp > 15) {
        suggestion = "A light jacket or sweater would be appropriate.";
      } else {
        suggestion = "Wear warm clothes, including a coat or jacket.";
      }

      if (main.includes("rain")) {
        suggestion += " Don't forget a waterproof jacket or umbrella!";
      }
      if (main.includes("snow")) {
        suggestion += " Bundle up with warm layers and waterproof boots.";
      }

      return suggestion;
    }

    if (lowerMessage.includes("safe") || lowerMessage.includes("go outside") || lowerMessage.includes("outdoor")) {
      const main = weather.weather[0].main.toLowerCase();
      if (main.includes("thunderstorm")) {
        return "It's not safe to go outside right now due to thunderstorms. Please stay indoors until the storm passes.";
      }
      if (main.includes("extreme")) {
        return "There are extreme weather conditions. Please check weather alerts and stay safe.";
      }
      return "Yes, it's generally safe to go outside. The weather conditions are normal.";
    }

    if (lowerMessage.includes("summary") || lowerMessage.includes("today") || lowerMessage.includes("weather today")) {
      return `Today's weather in ${weather.name}: ${weather.weather[0].description}, ${Math.round(weather.main.temp)}°C. Feels like ${Math.round(weather.main.feels_like)}°C. Humidity: ${weather.main.humidity}%. Wind: ${weather.wind.speed} m/s.`;
    }

    if (lowerMessage.includes("wind")) {
      return `The wind speed is ${weather.wind.speed} m/s. ${weather.wind.speed > 10 ? "It's quite windy, so be careful with loose objects." : "Wind conditions are normal."}`;
    }

    if (lowerMessage.includes("humidity")) {
      return `The humidity is ${weather.main.humidity}%. ${weather.main.humidity > 80 ? "It's quite humid, so it may feel warmer than the actual temperature." : "Humidity levels are comfortable."}`;
    }

    // Default response
    return `Based on the current weather in ${weather.name}: ${weather.weather[0].description}, ${Math.round(weather.main.temp)}°C. How can I help you with more specific questions?`;
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await generateResponse(userMessage);
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          AI Weather Assistant
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 mb-4">
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="bg-muted rounded-lg p-3">Thinking...</div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about weather, recommendations, or travel advice..."
            disabled={loading}
          />
          <Button onClick={handleSend} disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};


