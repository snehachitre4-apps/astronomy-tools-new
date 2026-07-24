import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./styling.css";
import Image from "./Image";
import Card from "./common/Card";
import Button from "./common/Button";
import LoadingSpinner from "./common/LoadingSpinner";
import ErrorBadge from "./common/ErrorBadge";
import { fetchApod } from "../api/nasaClient";
import { fetchLatestMissionArticle } from "../api/nasaNewsClient";

const SOURCES = [
    { value: "apod", label: "NASA Pick" },
    { value: "hubble", label: "Hubble" },
    { value: "webb", label: "Webb" },
];

export default function ApodForm() {
    const [source, setSource] = useState("apod");
    const [startDate, setStartDate] = useState(new Date());
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [err, setErr] = useState('');

    let date = startDate.toJSON().slice(0, 10);

    const handleApodFetch = async () => {
        if (startDate > new Date()) {
            alert("Input Date cannot be from the future!");
            return;
        }

        setIsLoading(true);
        setErr('');

        try {
            const result = await fetchApod(date);
            setData(result);
        } catch (err) {
            setErr(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const loadMissionArticle = async (mission) => {
        setIsLoading(true);
        setErr('');

        try {
            const result = await fetchLatestMissionArticle(mission);
            setData(result);
        } catch (error) {
            setErr(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSourceChange = (nextSource) => {
        setSource(nextSource);
        setData(null);
        setErr('');

        if (nextSource !== "apod") {
            loadMissionArticle(nextSource);
        }
    };

    return (
    <div className="apod-main-layout">
        <Card>
            <h3>Mission Archive: Picture of the Day</h3>
            <p className="sub-text">
                {source === "apod"
                    ? "Select a stardate to retrieve NASA's Astronomy Picture of the Day."
                    : `Latest imagery and article from NASA's ${SOURCES.find(s => s.value === source).label} mission.`}
            </p>

            <div className="source-picker">
                {SOURCES.map(({ value, label }) => (
                    <Button
                        key={value}
                        variant={source === value ? "primary" : "ghost"}
                        onClick={() => handleSourceChange(value)}
                        disabled={isLoading}
                    >
                        {label}
                    </Button>
                ))}
            </div>

            {source === "apod" && (
                <div className="input-group">
                    <DatePicker
                        selected={startDate}
                        dateFormat="yyyy-MM-dd"
                        onChange={(date) => setStartDate(date)}
                        className="text-input custom-datepicker"
                    />
                    <Button onClick={handleApodFetch} disabled={isLoading}>
                        {isLoading ? "TRANSCEIVING..." : "DATA RETRIEVAL"}
                    </Button>
                </div>
            )}

            <ErrorBadge message={err} />
        </Card>

        <div className="result-display-area">
            {isLoading ? (
                <LoadingSpinner label="LINKING TO JPL SERVERS..." />
            ) : (
                data && <Image data={data} />
            )}
        </div>
    </div>
);
}
