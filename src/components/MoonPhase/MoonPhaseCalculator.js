import React, { useState, useMemo } from "react";
import DatePicker from "react-datepicker";
import Card from "../common/Card";
import { getMoonPhase } from "./moonPhase";
import "./moonPhase.css";

export default function MoonPhaseCalculator() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const phase = useMemo(() => getMoonPhase(selectedDate), [selectedDate]);

  return (
    <div className="apod-main-layout">
      <Card>
        <h3>Moon Phase Calculator</h3>
        <p className="sub-text">Pick a date to see the Moon's phase and illumination.</p>

        <div className="input-group">
          <DatePicker
            selected={selectedDate}
            dateFormat="yyyy-MM-dd"
            onChange={(date) => setSelectedDate(date)}
            className="text-input custom-datepicker"
          />
        </div>

        <div className="moon-phase-display">
          <div className="moon-phase-emoji">{phase.emoji}</div>
          <h2 className="moon-phase-name">{phase.name}</h2>
          <p className="moon-phase-illumination">{phase.illuminationPct}% illuminated</p>
          <p className="sub-text">Moon age: {phase.ageDays.toFixed(1)} days into the lunar cycle</p>
        </div>
      </Card>
    </div>
  );
}
