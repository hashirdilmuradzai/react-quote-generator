import { useEffect, useState } from "react";
import axios from "axios";
import { CrowdCanvas } from "./components/ui/skiper-ui/crowdCanvas";
import { LuRefreshCw } from "react-icons/lu";

function App() {
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState(null);
  const API = "https://api.quotable.kurokeita.dev/api/quotes/random";

  const getQuote = async () => {
    try {
      const response = await axios(API);

      console.log(response);

      const quoteData = response?.data?.quote;

      setQuote(quoteData);
    } catch (error) {
      console.log(error);
      setError(error?.message);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <>
      <div className="billboard-building-bg absolute right-0 bottom-0 left-0 h-full w-full overflow-hidden">
        <CrowdCanvas src="/images/all-peeps.png" rows={15} cols={7} />
        <div className="flex justify-center">
          <div className="pointer-events-auto relative flex min-h-[230px] h-auto md:h-[230px] w-full md:w-fit min-w-0 sm:min-w-[360px] max-w-[92vw] flex-col justify-between rounded-2xl rounded-t-none border-2 border-neutral-300/80 border-t-0 bg-[color-mix(in_oklab,#18181b_88%,transparent)] p-5 sm:p-6 text-white shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300">
            <span className="absolute left-3 top-3 h-2 w-2 rounded-full bg-neutral-400/70" />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-neutral-400/70" />
            <span className="absolute bottom-3 left-3 h-2 w-2 rounded-full bg-neutral-400/70" />
            <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full bg-neutral-400/70" />
            <div className="flex items-center justify-between gap-4 sm:gap-8 text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              <span>Quote Board</span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-neutral-200">
                Live
              </span>
            </div>
            {error ? (
              <>
                <div className="my-3 flex items-center justify-center px-1 sm:px-2">
                  <p className="text-center text-base sm:text-lg md:text-xl font-bold italic leading-snug text-neutral-50">
                    {error}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:gap-8 border-t border-white/15 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      window.location.reload();
                    }}
                    title="Refresh quote"
                    className="shrink-0 cursor-pointer text-xl border-none outline-none font-semibold text-white transition hover:animate-spin"
                  >
                    <LuRefreshCw />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="my-3 flex items-center justify-center px-1 sm:px-2">
                  <p className="text-center text-base sm:text-lg md:text-xl font-bold italic leading-snug text-neutral-50">
                    “{quote?.content}”
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:gap-8 border-t border-white/15 pt-3">
                  <button
                    type="button"
                    onClick={getQuote}
                    title="Refresh quote"
                    className="shrink-0 cursor-pointer text-xl border-none outline-none font-semibold text-white transition hover:animate-spin"
                  >
                    <LuRefreshCw />
                  </button>
                  <p className="truncate text-xs sm:text-sm font-bold text-neutral-300">
                    {quote?.author?.name}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
