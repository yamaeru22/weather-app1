type ResultProps = {
  result: {
    country: string;
    cityName: string;
    temperature: string;
    conditionText: string;
    icon: string;
  };
};

const Result = (props: ResultProps) => {
  return (
    <div>
      {props.result.country && (
        <div>
          <div className="results-country">{props.result.country}</div>
          <div className="results-city">{props.result.cityName}</div>
          <div className="results-temp">
            {props.result.temperature}
            <span>°ｃ</span>
          </div>
          <div className="results-condition">
            <img src={props.result.icon} alt="icon" />
            <span>{props.result.conditionText}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
