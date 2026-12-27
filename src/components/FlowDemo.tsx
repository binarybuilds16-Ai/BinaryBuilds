import { useState } from "react";
import { History, X } from "lucide-react";

const operators = ["÷", "×", "−", "+"];
const keys = [
  "AC",
  "±",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "−",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "=",
];
const format = (value: string) => {
  if (value.includes("e") || value === "Error") return value;
  const neg = value.startsWith("-");
  const [whole, fraction] = (neg ? value.slice(1) : value).split(".");
  return (
    (neg ? "-" : "") +
    Number(whole).toLocaleString("en-US") +
    (fraction === undefined ? "" : "." + fraction)
  );
};
const clean = (n: number) =>
  Number.isFinite(n) ? String(Number(n.toPrecision(10))) : "Error";
function evaluate(a: number, op: string, b: number) {
  switch (op) {
    case "+":
      return clean(a + b);
    case "−":
      return clean(a - b);
    case "×":
      return clean(a * b);
    case "÷":
      return b === 0 ? "Error" : clean(a / b);
    default:
      return clean(b);
  }
}
const example = { line: "1,248 × 12", result: "14976" };
export function FlowDemo() {
  const [value, show] = useState(example.result);
  const [previous, setPrevious] = useState("");
  const [op, setOp] = useState("");
  const [fresh, setFresh] = useState(true);
  const [line, caption] = useState(example.line);
  const [history, save] = useState([example]);
  const [opened, toggle] = useState(false);
  function reset(result = "0") {
    show(result);
    setPrevious("");
    setOp("");
    setFresh(true);
    caption("");
  }
  function press(key: string) {
    if (key === "AC") {
      reset();
      return;
    }
    if (/^[0-9.]$/.test(key)) {
      const base = fresh || value === "Error" ? "" : value;
      if (
        (key === "." && base.includes(".")) ||
        base.replace(/\D/g, "").length >= 10
      )
        return;
      show(
        key === "." ? (base || "0") + "." : (base === "0" ? "" : base) + key,
      );
      setFresh(false);
      if (!op) caption("");
      return;
    }
    if (value === "Error") return;
    if (key === "±" || key === "%") {
      show(clean(key === "±" ? -Number(value) : Number(value) / 100));
      setFresh(false);
      if (!op) caption("");
      return;
    }
    const result = op && !fresh ? evaluate(+previous, op, +value) : value;
    if (key === "=") {
      if (!op || fresh) return;
      const equation = format(previous) + " " + op + " " + format(value);
      reset(result);
      caption(equation);
      if (result !== "Error")
        save((rows) => [{ line: equation, result }, ...rows].slice(0, 10));
      return;
    }
    if (result === "Error") {
      reset(result);
      return;
    }
    setPrevious(result);
    show(result);
    setFresh(true);
    setOp(key);
    caption(format(result) + " " + key);
  }
  return (
    <div className="deviceSlot">
      <div className="device">
        <div className="rail" aria-hidden="true">
          <i />
          <i />
        </div>
        <div
          className="screen"
          role="group"
          aria-label="FlowCalc concept calculator"
        >
          <div className="screenTop">
            <strong>FlowCalc</strong>
            <i />
            <button
              type="button"
              aria-label={opened ? "Close history" : "Show history"}
              aria-expanded={opened}
              onClick={() => toggle(!opened)}
            >
              {opened ? <X /> : <History />}
            </button>
          </div>
          {opened ? (
            <div className="memory">
              <h3>History</h3>
              {history.map((row, i) => (
                <button
                  key={i}
                  onClick={() => {
                    reset(row.result);
                    caption(row.line);
                    toggle(false);
                  }}
                >
                  <span>{row.line}</span>
                  {format(row.result)}
                </button>
              ))}
              {history.length === 0 && <p>No calculations yet.</p>}
              {history.length > 0 && (
                <button onClick={() => save([])}>Clear history</button>
              )}
            </div>
          ) : (
            <>
              <div className="readout">
                <small>{line}</small>
                <output
                  style={{
                    fontSize: Math.min(8, 65 / format(value).length) + "cqi",
                  }}
                >
                  {format(value)}
                </output>
              </div>
              <div className="keys">
                {keys.map((key) => (
                  <button
                    key={key}
                    className={
                      operators.includes(key) || key === "=" ? "operator" : ""
                    }
                    onClick={() => press(key)}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="homeBar" />
        </div>
      </div>
    </div>
  );
}
