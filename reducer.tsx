import React, { useReducer, useState } from "react";

function reducer(state: any, action: any) {
    switch (action.type) {
        case "ADD_STUDENT":
            return {
                students: [
                    ...state.students,
                    {
                        id: Date.now(),
                        name: action.payload,
                        score: 0
                    }
                ]
            };

        case "INCREMENT_SCORE":
            return {
                students: state.students.map((item: any) =>
                    item.id === action.payload
                        ? { ...item, score: item.score + 1 }
                        : item
                )
            };

        case "DECREMENT_SCORE":
            return {
                students: state.students.map((item: any) =>
                    item.id === action.payload
                        ? { ...item, score: item.score - 1 }
                        : item
                )
            };

        case "RESET_SCORE":
            return {
                students: state.students.map((item: any) =>
                    item.id === action.payload
                        ? { ...item, score: 0 }
                        : item
                )
            };

        default:
            return state;
    }
}

function App() {
    const [name, setName] = useState("");

    const [state, dispatch] = useReducer(reducer, {
        students: []
    });

    const topStudent =
        state.students.length > 0
            ? [...state.students].sort((a: any, b: any) => b.score - a.score)[0]
            : null;

    function addStudent() {
        if (name.trim() !== "") {
            dispatch({
                type: "ADD_STUDENT",
                payload: name
            });
            setName("");
        }
    }

    return (
        <div>
            <h1>useReducer Student Score App</h1>

            <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={addStudent}>Add Student</button>

            <hr />

            {state.students.map((item: any) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Score: {item.score}</p>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "INCREMENT_SCORE",
                                payload: item.id
                            })
                        }
                    >
                        ➕ Increase Score
                    </button>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "DECREMENT_SCORE",
                                payload: item.id
                            })
                        }
                    >
                        ➖ Decrease Score
                    </button>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "RESET_SCORE",
                                payload: item.id
                            })
                        }
                    >
                        Reset Score
                    </button>

                    <hr />
                </div>
            ))}

            <h2>
                Top Student:{" "}
                {topStudent ? topStudent.name : "No students available"}
            </h2>
        </div>
    );
}

export default App;
