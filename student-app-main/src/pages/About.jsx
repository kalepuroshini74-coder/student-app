export default function About() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>About Us</h1>

      <p>
        This Student Management System is developed using React and React Router.
      </p>

      <h3>Features:</h3>

      <ul
        style={{
          listStylePosition: "inside",
          display: "inline-block",
          textAlign: "left",
        }}
      >
        <li>View Student List</li>
        <li>View Student Details</li>
        <li>Dynamic Routing</li>
        <li>Navigation Bar</li>
      </ul>
    </div>
  );
}