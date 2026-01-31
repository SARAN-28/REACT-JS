import { useReducer, useState } from "react";

const Reducer = () => {
    const studentDetails = [
        {
            id: 1,
            name: "Rahul",
            age: 20,
            department: "CSE",
            marks: { maths: 90, science: 85, english: 88 },
        },
        {
            id: 2,
            name: "Priya",
            age: 19,
            department: "ECE",
            marks: { maths: 75, science: 92, english: 81 },
        },
        {
            id: 3,
            name: "Arun",
            age: 21,
            department: "EEE",
            marks: { maths: 80, science: 78, english: 85 },
        },
    ];

    const reducerFunc = (currentState, action) => {
        switch (action.type) {
            case "ADD":
                return [
                    ...currentState,
                    {
                        id: currentState.length + 1,
                        name: action.payload.name,
                        age: action.payload.age,
                        department: action.payload.department,
                        marks: {
                            maths: action.payload.marks.math,
                            science: action.payload.marks.sci,
                            english: action.payload.marks.eng,
                        },
                    },
                ];

            case "EDIT":
                return currentState.map((item) =>
                    item.id === action.payload.id
                        ? {
                              ...item,
                              name: action.payload.name,
                              age: action.payload.age,
                              department: action.payload.department,
                              marks: {
                                  maths: action.payload.marks.math,
                                  science: action.payload.marks.sci,
                                  english: action.payload.marks.eng,
                              },
                          }
                        : item
                );

            case "DELETE":
                return currentState.filter(
                    (item) => item.id !== action.payload
                );

            default:
                return currentState;
        }
    };

    const [state, dispatch] = useReducer(reducerFunc, studentDetails);

    const [name, setName] = useState("");
    const [age, setAge] = useState(0);
    const [dept, setDept] = useState("");
    const [marks, setMarks] = useState({ math: 0, sci: 0, eng: 0 });
    const [editId, setEditId] = useState(null);

    const submitFunc = () => {
        if (editId === null) {
            dispatch({
                type: "ADD",
                payload: { name, age, department: dept, marks },
            });
        } else {
            dispatch({
                type: "EDIT",
                payload: { id: editId, name, age, department: dept, marks },
            });
            setEditId(null);
        }

        setName("");
        setAge(0);
        setDept("");
        setMarks({ math: 0, sci: 0, eng: 0 });
    };

    const editFunc = (val) => {
        setEditId(val.id);
        setName(val.name);
        setAge(val.age);
        setDept(val.department);
        setMarks({
            math: val.marks.maths,
            sci: val.marks.science,
            eng: val.marks.english,
        });
    };

    return (
        <div>
            <ol>
                {state.map((val) => (
                    <li key={val.id}>
                        <p>{val.name}</p>
                        <p>{val.age}</p>
                        <p>{val.department}</p>

                        <button onClick={() => editFunc(val)}>Edit</button>
                        <button
                            onClick={() =>
                                dispatch({ type: "DELETE", payload: val.id })
                            }
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ol>

            <div>
                Name:
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div>
                Age:
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>

            <div>
                Dept:
                <input
                    type="text"
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                />
            </div>

            <div>
                Maths:
                <input
                    type="number"
                    value={marks.math}
                    onChange={(e) =>
                        setMarks({ ...marks, math: e.target.value })
                    }
                />
            </div>

            <div>
                Science:
                <input
                    type="number"
                    value={marks.sci}
                    onChange={(e) =>
                        setMarks({ ...marks, sci: e.target.value })
                    }
                />
            </div>

            <div>
                English:
                <input
                    type="number"
                    value={marks.eng}
                    onChange={(e) =>
                        setMarks({ ...marks, eng: e.target.value })
                    }
                />
            </div>

            <button onClick={submitFunc}>
                {editId === null ? "Add" : "Update"}
            </button>
        </div>
    );
};

export default Reducer;
