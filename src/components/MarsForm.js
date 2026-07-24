import React, { useState } from "react";
import Select from "react-select";
import Gallery from "./Gallery";
import Button from "./common/Button";
import LoadingSpinner from "./common/LoadingSpinner";
import ErrorBadge from "./common/ErrorBadge";
import { fetchRandomRoverPhotos } from "../api/marsRoverClient";

// Spirit and Opportunity are decommissioned and have no live public photo
// feed anymore (NASA's official Mars Photos API backend is dead, and JPL's
// raw-image feeds only cover the two active/recent rovers below).
const Rovers = [
    { label: "Curiosity", value: "curiosity" },
    { label: "Perseverance", value: "perseverance" }
];

export default function MarsForm() {
    const [choice, setUserChoice] = useState("");
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [err, setErr] = useState('');

    const loadPhotos = async (rover) => {
        setIsLoading(true);
        setErr('');

        try {
            const result = await fetchRandomRoverPhotos(rover);
            setData(result);
        } catch (error) {
            setErr(error.message);
            setData(null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (selectedOption) => {
        const rover = selectedOption.value;
        setUserChoice(rover);
        setData(null);
        loadPhotos(rover);
    };

    const handleShuffle = () => {
        if (!choice) return;
        loadPhotos(choice);
    };

    return (
        <div className="mars-form-container">
            <h3>Select a Mars Rover to explore.</h3>
            <p className="sub-text">
                We'll pull a random batch of real photos straight from JPL's raw image archive.
            </p>

            <div className="select-row">
                <Select
                    options={Rovers}
                    className="rover-select"
                    placeholder="Select a Rover"
                    onChange={handleChange}
                />

                <Button variant="accent" onClick={handleShuffle} disabled={isLoading || !choice}>
                    🎲 Show Different Photos
                </Button>
            </div>

            <ErrorBadge message={err} />

            {isLoading ? (
                <LoadingSpinner label="Scanning Martian Surface..." />
            ) : (
                data && <Gallery data={data} />
            )}
        </div>
    );
}
