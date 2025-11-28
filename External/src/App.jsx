import React from "react";

function App() {
  // JSON ARRAY of multiple students
  const students = [
    {
      id: 1,
      name: "Keerthi Reddy",
      rollNumber: "22A91A05B8",
      department: "CSE",
      image: "1.png"
    },
    {
      id: 2,
      name: "Ananya Sharma",
      rollNumber: "22A91A05C1",
      department: "ECE",
      image: "image.png"
    },
    {
      id: 3,
      name: "Rohit Kumar",
      rollNumber: "22A91A05D9",
      department: "IT",
      image: "1.png"
    },
    {
      id: 4,
      name: "Swathi",
      rollNumber: "22A91A05E2",
      department: "AIML",
      image: "image.png"
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Student List</h1>

      <div style={styles.grid}>
        {students.map((student) => (
          <div key={student.id} style={styles.card}>
            <img src={student.image} alt="profile" style={styles.image} />

            <h2 style={styles.name}>{student.name}</h2>

            <p><b>Roll:</b> {student.rollNumber}</p>
            <p><b>Dept:</b> {student.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== STYLES =====
const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#222",
    minHeight: "100vh",
    color: "white"
  },

  title: {
    textAlign: "left",
    marginLeft: "20px",
    marginBottom: "30px",
    fontSize: "40px",
    fontWeight: "bold"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto"       // IMPORTANT: centers whole grid
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    color: "black",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.3)"
  },

  image: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px"
  },

  name: {
    marginBottom: "10px",
    fontWeight: "bold"
  }
};

export default App;
