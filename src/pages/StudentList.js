import React, { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {

    const { favourites, addFavourite } = useContext(StudentContext);

    const students = [
        { id: 101, name: "Abilakshi" },
        { id: 102, name: "Manikandan" },
        { id: 103, name: "Rikitha" },
        { id: 104, name: "Ammulukutty" },
        { id: 105, name: "Manhyu" },
        { id: 106, name: "Sriram" }
    ];

    return (
        <div className="container">

            <h1>Student List</h1>

            <div className="student-list">

                {students.map((student) => {

                    const isFavourite = favourites.some(
                        (item) => item.id === student.id
                    );

                    return (
                        <div className="student-card" key={student.id}>

                            <h3>{student.name}</h3>

                            <p>Roll Number: {student.id}</p>

                            <button
                                onClick={() => addFavourite(student)}
                                disabled={isFavourite}
                            >
                                {isFavourite
                                    ? "Added to Favourite"
                                    : "Add to Favourite"}
                            </button>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default StudentList;