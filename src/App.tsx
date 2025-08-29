import Title from "./components/Title";
import Form from "./components/Form";
import Result from "./components/Result";

import { useState } from "react";
import Loading from "./components/Loading";

type ResultState = {
  country: string;
  cityName: string;
  temperature: string;
  conditionText: string;
  icon: string;
};

const App = () => {
  const [city, setCity] = useState<string>("");

  const [result, setResult] = useState<ResultState>({
    country: "",
    cityName: "",
    temperature: "",
    conditionText: "",
    icon: "",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const getWeather = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    fetch(
      `https://api.weatherapi.com/v1/current.json?key=ffe7cacb344a42d4b2b230127252608&q=${city}&aqi=no`
    )
      .then((res) => res.json())
      .then((data) => {
        setResult({
          country: data.location.country,
          cityName: data.location.name,
          temperature: data.current.temp_c,
          conditionText: data.current.condition.text,
          icon: data.current.condition.icon,
        });

        setLoading(false);
      });
  };

  return (
    <div className="wrapper">
      <div className="container">
        <Title />
        <Form setCity={setCity} getWeather={getWeather} />
        {loading ? <Loading /> : <Result result={result} />}
      </div>
    </div>
  );
};
export default App;
