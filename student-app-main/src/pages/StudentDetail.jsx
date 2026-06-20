import { useParams, useNavigate } from "react-router-dom";

const studentData = [
  {
    id: 1,
    name: "Roshini",
    course: "BCA",
    email: "roshini@mail.com",
    phone: "9876543210",
    address: "Hyderabad"
  },
  {
    id: 2,
    name: "Priya",
    course: "BSc",
    email: "priya@mail.com",
    phone: "9876543211",
    address: "Visakhapatnam"
  },
  {
    id: 3,
    name: "Meghana",
    course: "MCA",
    email: "meghana@mail.com",
    phone: "9876543212",
    address: "Vijayawada"
  }
];

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = studentData.find(
    (s) => s.id === parseInt(id)
  );

  if (!student) return <h2>Student Not Found</h2>;

  return (
  <div>
    <h2>Student Detail</h2>

    <p><strong>Name:</strong> {student.name}</p>
    <p><strong>Course:</strong> {student.course}</p>
    <p><strong>Email:</strong> {student.email}</p>
    <p><strong>Phone:</strong> {student.phone}</p>
    <p><strong>Address:</strong> {student.address}</p>

    <button onClick={() => navigate("/students")}>
      Back to List
    </button>
  </div>
);
}