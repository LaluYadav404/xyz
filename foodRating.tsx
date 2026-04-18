import React, { useState } from "react";

interface FoodItem {
    id: number;
    name: string;
    rating: number;
}

function FoodRatingApp() {
    const [foods, setFoods] = useState<FoodItem[]>([
        { id: 1, name: "🍕 Pizza", rating: 0 },
        { id: 2, name: "🍔 Burger", rating: 0 },
        { id: 3, name: "🌮 Taco", rating: 0 },
        { id: 4, name: "🥗 Salad", rating: 0 }
    ]);

    const [filter, setFilter] = useState("all");

    function updateRating(id: number, value: number) {
        const newFoods = foods.map((item) =>
            item.id === id ? { ...item, rating: value } : item
        );
        setFoods(newFoods);
    }

    function resetRatings() {
        const newFoods = foods.map((item) => ({
            ...item,
            rating: 0
        }));
        setFoods(newFoods);
    }

    const filteredFoods = foods.filter((item) => {
        if (filter === "high") {
            return item.rating >= 4;
        }
        if (filter === "low") {
            return item.rating < 3;
        }
        if (filter === "unrated") {
            return item.rating === 0;
        }
        return true;
    });

    const totalRating = foods.reduce((sum, item) => sum + item.rating, 0);
    const averageRating = (totalRating / foods.length).toFixed(2);

    const sortedFoods = [...foods].sort((a, b) => a.rating - b.rating);
    const lowestRated = sortedFoods[0];
    const highestRated = sortedFoods[sortedFoods.length - 1];

    const highRatedCount = foods.filter((item) => item.rating >= 4).length;

    const allZero = foods.every((item) => item.rating === 0);

    return (
        <div>
            <h2>Food Rating App</h2>

            <button onClick={() => setFilter("all")}>Show All</button>
            <button onClick={() => setFilter("high")}>High Rated (4+ ⭐)</button>
            <button onClick={() => setFilter("low")}>Low Rated (Below 3 ⭐)</button>
            <button onClick={() => setFilter("unrated")}>Unrated (0 ⭐)</button>

            <hr />

            {filteredFoods.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Rating: {item.rating} ⭐</p>

                    <button onClick={() => updateRating(item.id, 1)}>1⭐</button>
                    <button onClick={() => updateRating(item.id, 2)}>2⭐</button>
                    <button onClick={() => updateRating(item.id, 3)}>3⭐</button>
                    <button onClick={() => updateRating(item.id, 4)}>4⭐</button>
                    <button onClick={() => updateRating(item.id, 5)}>5⭐</button>

                    <br />
                    <br />
                </div>
            ))}

            <hr />

            <h2>Statistics</h2>

            {allZero ? (
                <p>No ratings available</p>
            ) : (
                <div>
                    <p>Average Rating: {averageRating}</p>
                    <p>Highest Rated Food: {highestRated.name}</p>
                    <p>Lowest Rated Food: {lowestRated.name}</p>
                    <p>Foods Rated 4+ Stars: {highRatedCount}</p>
                </div>
            )}

            <br />

            <button onClick={resetRatings}>Reset All Ratings</button>
        </div>
    );
}

export default FoodRatingApp;