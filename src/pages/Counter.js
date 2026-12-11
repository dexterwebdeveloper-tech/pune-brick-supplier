import React, { useEffect, useState } from "react";
import "./Counter.css";
const counters = [
  {
    count: 7,
    suffix: "",
    title: "Building Material Products",
  },
  {
    count: 3,
    suffix: "",
    title: "Construction Project Categories",
  },
  {
    count: 4,
    suffix: "",
    title: "Material Supply Process Steps",
  },
  {
    count: 100,
    suffix: "%",
    title: "Commitment to Quality",
  },
];

const Counter = () => {
  const [values, setValues] = useState(
    counters.map(() => 0)
  );

  useEffect(() => {
    const duration = 2000;
    let startTime = null;
    let animationFrame;

    const animateCounter = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      setValues(
        counters.map((item) =>
          Math.floor(progress * item.count)
        )
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(
          animateCounter
        );
      }
    };

    animationFrame = requestAnimationFrame(
      animateCounter
    );

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="tmp-counter-area inner">
      <div className="container">
        <div className="counter-inner">

          {counters.map((item, index) => (
            <div className="content" key={index}>

              <h2 className="title">

                <span className="counter">

                  <span className="odometer">
                    {values[index]
                      .toString()
                      .padStart(2, "0")}
                  </span>

                </span>

                {item.suffix}

              </h2>

              <p>{item.title}</p>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Counter;