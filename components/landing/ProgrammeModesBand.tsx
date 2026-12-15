import { PROGRAMME_MODES } from "@/lib/data/landing";

export default function ProgrammeModesBand() {
  return (
    <div className="used">
      <div className="dw">
        Programmes you can compare
        <div className="r">
          {PROGRAMME_MODES.map((mode) => (
            <span key={mode}>{mode}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
