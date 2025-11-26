export const getWeatherTheme = (weatherMain: string, isNight: boolean) => {
  const themes: Record<string, { gradient: string; colors: string[] }> = {
    Clear: {
      gradient: isNight
        ? "from-indigo-900 via-purple-900 to-slate-900"
        : "from-sky-400 via-blue-400 to-cyan-300",
      colors: isNight ? ["#312e81", "#581c87", "#0f172a"] : ["#38bdf8", "#60a5fa", "#67e8f9"],
    },
    Clouds: {
      gradient: isNight
        ? "from-slate-800 via-slate-700 to-gray-800"
        : "from-gray-400 via-slate-300 to-gray-400",
      colors: isNight ? ["#1e293b", "#334155", "#1f2937"] : ["#9ca3af", "#cbd5e1", "#9ca3af"],
    },
    Rain: {
      gradient: "from-slate-700 via-blue-800 to-slate-900",
      colors: ["#334155", "#1e40af", "#0f172a"],
    },
    Drizzle: {
      gradient: "from-slate-600 via-blue-700 to-slate-800",
      colors: ["#475569", "#1d4ed8", "#1e293b"],
    },
    Thunderstorm: {
      gradient: "from-gray-900 via-slate-800 to-purple-900",
      colors: ["#111827", "#1e293b", "#581c87"],
    },
    Snow: {
      gradient: "from-slate-200 via-blue-100 to-cyan-100",
      colors: ["#e2e8f0", "#dbeafe", "#cffafe"],
    },
    Mist: {
      gradient: "from-gray-400 via-slate-400 to-gray-500",
      colors: ["#9ca3af", "#94a3b8", "#6b7280"],
    },
    Fog: {
      gradient: "from-gray-500 via-slate-500 to-gray-600",
      colors: ["#6b7280", "#64748b", "#4b5563"],
    },
  };

  return themes[weatherMain] || themes.Clear;
};
