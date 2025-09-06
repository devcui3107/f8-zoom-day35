import { useState } from "react";
import Button from "../../components/Buttons";
import styles from "./Counter.module.scss";

// Function Support:
const handleIncrease = (value) => value + 1;
const handleDecrease = (value) => value - 1;

function Counter() {
  const [value, setValue] = useState(0);

  return (
    <main>
      <div className="container">
        <h1>Counter App</h1>
        <div className={styles.counter}>
          <div className={styles.counterTitle}>
            <h2
              className={styles.counterShow}
              style={{
                color: value > 0 ? "green" : value < 0 ? "red" : "gray",
              }}
            >
              {value}
            </h2>
            <span className={styles.counterAlert}>
              {value > 0 ? "Dương" : value < 0 ? "Âm" : "Bằng không"}
            </span>
          </div>
          <div className={styles.counterRow}>
            <Button
              onClick={() => setValue(handleDecrease(value))}
              primary
              rounded
            >
              Giảm(-1)
            </Button>

            <Button onClick={() => setValue(0)} rounded bordered>
              Reset(0)
            </Button>

            <Button
              onClick={() => setValue(handleIncrease(value))}
              primary
              rounded
            >
              Tăng(+1)
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Counter;
