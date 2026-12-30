import { useEffect, useState } from "react";
import axios from "axios";
import ParticleRays from "./components/ParticleRays";

function App() {
  const [quote, setQuote] = useState(null);

  const getQuote = async () => {
    const API = "https://api.quotable.kurokeita.dev/api/quotes/random";

    const response = await axios(API);

    console.log(response?.data?.quote);

    const quoteData = response?.data?.quote;

    setQuote(quoteData);
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <>
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        <ParticleRays
          color="#ff4d3d"
          particleColor="#ff9270"
          angle={0}
          spread={1}
          particleCount={16500}
          sparkle={1}
          rippleStrength={1}
          intro
          intensity={1}
          length={1}
          originX={0.5}
          rayCount={12}
          particleSize={1}
          speed={1}
          hoverRadius={0.16}
          rippleSpeed={1}
          introDuration={1.6}
          lightMode={false}
        />
        <div className="bg-[color-mix(in_oklab,#525252,transparent)] backdrop-filter-[blur(24px)] text-white shadow-sm w-full max-w-[688px] p-[1.5rem] rounded-md absolute top-[40%] right-[30%]">
          <div>
            <p className="text-2xl text-center font-bold italic">
              {quote?.content}
            </p>
          </div>
          <div>
            <button>Refresh</button>
            <p>{quote?.author?.name}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
