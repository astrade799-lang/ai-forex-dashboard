import { Zap, Loader2, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";

export default function AIBias() {
  const [bias, setBias] = useState<string>("Analyzing market sentiment...");
  const [confidence, setConfidence] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBias() {
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          // Fallback if no API key
          setTimeout(() => {
            setBias("XAUUSD shows a strong bullish divergence on the H1 timeframe. Expect resistance at $2,420.");
            setConfidence(82);
            setLoading(false);
          }, 1500);
          return;
        }

        const ai = new GoogleGenAI({ apiKey });
        
        const prompt = "Act as a professional Forex analyst. Provide a 1-sentence market bias for XAUUSD (Gold) based on current hypothetical technical indicators (mention things like RSI, MA, or support/resistance). Also provide a confidence percentage (a number between 1 and 100). Return your response in JSON format like this: { \"bias\": \"string\", \"confidence\": number }";
        
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
        });
        
        const text = response.text;
        
        // Basic JSON extraction from text
        const jsonMatch = text.match(/\{.*\}/s);
        if (jsonMatch) {
          const data = JSON.parse(jsonMatch[0]);
          setBias(data.bias);
          setConfidence(data.confidence);
        } else {
          setBias(text.substring(0, 150));
          setConfidence(75);
        }
      } catch (error) {
        console.error("AI Bias Error:", error);
        setBias("Standard technical indicators suggest caution. Bearish momentum slowing down near daily support.");
        setConfidence(65);
      } finally {
        setLoading(false);
      }
    }

    fetchBias();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Sparkles size={100} />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Zap className="fill-yellow-400 text-yellow-400 animate-pulse" />
        <h3 className="font-bold text-xl text-white">AI Market Bias</h3>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-blue-100 py-4">
          <Loader2 className="animate-spin" size={18} />
          <span>Generating AI Insights...</span>
        </div>
      ) : (
        <>
          <p className="text-blue-50 text-sm leading-relaxed mb-6 font-medium">
            {bias}
          </p>
          
          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-wider text-blue-200">
              <span>Confidence Level</span>
              <span>{confidence}%</span>
            </div>
            <div className="w-full bg-black/30 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-400 h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
                style={{ width: `${confidence}%` }} 
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
