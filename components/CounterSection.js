import Counter from "./Counter";

const CounterSection = ({ color = "color" }) => {
  const counterData = [
    { end: 4500, text: "Hours of Design" },
    { end: 15, text: "Projects Delivered" },
    { end: 30, text: "Task Completion Faster", suffix: "%" },
    { end: 15, text: "Dev Time Reduced", suffix: "%" },
  ];

  return (
    <div className="row g-4">
      {counterData.map((item, index) => (
        <div key={index} className="col-md-3 col-sm-6 mb-sm-30">
          <div
            className={`de_count text-center fs-15 wow fadeInRight`}
            data-wow-delay={`${index * 0.2}s`}
          >
            <h3 className={`fs-48 mb-1 ${color}`}>
              <Counter end={item.end} suffix={item.suffix} />
            </h3>
            <div className="fs-15">{item.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CounterSection;
