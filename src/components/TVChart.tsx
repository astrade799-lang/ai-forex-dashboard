import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    TradingView: any;
  }
}

interface TVChartProps {
  symbol?: string;
  height?: number;
}

export default function TVChart({ symbol = "OANDA:XAUUSD", height = 500 }: TVChartProps) {
  const container = useRef<HTMLDivElement>(null);
  const chartId = useRef(`tv_chart_${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.type = "text/javascript";
    script.async = true;
    script.onload = () => {
      if (typeof window.TradingView !== 'undefined' && container.current) {
        new window.TradingView.widget({
          container_id: container.current.id,
          width: "100%",
          height: height,
          symbol: symbol,
          interval: "H1",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#f1f3f6",
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          details: true,
          hotlist: true,
          calendar: true,
          show_popup_button: true,
          popup_width: "1000",
          popup_height: "650",
          backgroundColor: "#16191e",
          gridColor: "rgba(42, 46, 57, 0.06)",
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script if needed, though usually fine to keep for session
    };
  }, [symbol, height]);

  return (
    <div className="bg-[#16191e] p-1 rounded-2xl border border-gray-800 overflow-hidden shadow-inner">
      <div id={chartId.current} ref={container} />
    </div>
  );
}
