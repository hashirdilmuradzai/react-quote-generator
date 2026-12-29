import { useEffect, useState } from "react";
import axios from "axios";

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
    <div>
      <p>{quote?.content}</p>
    </div>
  );
}

export default App;
