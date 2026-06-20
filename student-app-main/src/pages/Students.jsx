import { Link } from "react-router-dom";

const studentData = [
  { id: 1, name: "Roshini", course: "BCA" },
  { id: 2, name: "Priya", course: "BSc" },
  { id: 3, name: "Meghana", course: "MCA" },
];

export default function Students() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Student List</h1>

      {studentData.map((s) => (
        <div
          key={s.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{s.name}</h3>
          <p>{s.course}</p>

          <Link to={`/students/${s.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}