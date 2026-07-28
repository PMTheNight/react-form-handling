import { useEffect, useRef, useState } from "react";

// ==========================
// Hobbies
// ==========================
const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

// ==========================
// Genders
// ==========================
const genders = [
  {
    value: "male",
    name: "Male",
  },
  {
    value: "female",
    name: "Female",
  },
  {
    value: "others",
    name: "Others",
  },
];

// ==========================
// Departments
// ==========================
const departments = [
  {
    value: "accounting",
    name: "Accounting",
  },
  {
    value: "information-technology",
    name: "Information Technology",
  },
  {
    value: "human-resources",
    name: "Human Resources",
  },
];

// ==========================
// Jobs based on department
// ==========================
const jobsByDepartment = {
  accounting: [
    {
      value: "accountant",
      name: "Accountant",
    },
    {
      value: "senior-accountant",
      name: "Senior Accountant",
    },
    {
      value: "payroll-officer",
      name: "Payroll Officer",
    },
  ],

  "information-technology": [
    {
      value: "developer",
      name: "Developer",
    },
    {
      value: "system-analyst",
      name: "System Analyst",
    },
    {
      value: "network-engineer",
      name: "Network Engineer",
    },
  ],

  "human-resources": [
    {
      value: "hr-officer",
      name: "HR Officer",
    },
    {
      value: "recruiter",
      name: "Recruiter",
    },
    {
      value: "hr-manager",
      name: "HR Manager",
    },
  ],
};

function UserRegistration() {
  // ==========================
  // Text input states
  // ==========================
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  // ==========================
  // Gender state
  // ==========================
  const [gender, setGender] = useState("");

  // ==========================
  // Department and job states
  // ==========================
  const [department, setDepartment] = useState("");
  const [jobPosition, setJobPosition] = useState("");
  const [availableJobs, setAvailableJobs] = useState([]);

  // ==========================
  // Submitted result
  // ==========================
  const [submittedData, setSubmittedData] = useState(null);

  // Store hobby checkbox elements
  const hobbiesRef = useRef([]);

  // ==========================
  // Update jobs when department changes
  // ==========================
  useEffect(() => {
    if (department === "") {
      setAvailableJobs([]);
    } else {
      setAvailableJobs(jobsByDepartment[department]);
    }

    // Clear previous job when department changes
    setJobPosition("");
  }, [department]);

  // ==========================
  // Submit
  // ==========================
  function handleSubmit(event) {
    event.preventDefault();

    const selectedHobbies = hobbiesRef.current
      .filter((hobbyElement) => {
        return hobbyElement && hobbyElement.checked;
      })
      .map((hobbyElement) => {
        return hobbyElement.value;
      });

    const data = {
      username: username,
      firstname: firstname,
      lastname: lastname,
      gender: gender,
      hobbies: selectedHobbies,
      department: department,
      jobPosition: jobPosition,
    };

    setSubmittedData(data);
  }

  // ==========================
  // Reset
  // ==========================
  function handleReset() {
    setUsername("");
    setFirstname("");
    setLastname("");
    setGender("");
    setDepartment("");
    setJobPosition("");
    setAvailableJobs([]);
    setSubmittedData(null);

    hobbiesRef.current.forEach((hobbyElement) => {
      if (hobbyElement) {
        hobbyElement.checked = false;
      }
    });
  }

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.title}>User Registration</div>

        <hr />

        {/* Username */}
        <div style={styles.formRow}>
          <label htmlFor="username" style={styles.label}>
            Username
          </label>

          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
            }}
          />
        </div>

        {/* Firstname */}
        <div style={styles.formRow}>
          <label htmlFor="firstname" style={styles.label}>
            Firstname
          </label>

          <input
            type="text"
            id="firstname"
            name="firstname"
            value={firstname}
            onChange={(event) => {
              setFirstname(event.target.value);
            }}
          />
        </div>

        {/* Lastname */}
        <div style={styles.formRow}>
          <label htmlFor="lastname" style={styles.label}>
            Lastname
          </label>

          <input
            type="text"
            id="lastname"
            name="lastname"
            value={lastname}
            onChange={(event) => {
              setLastname(event.target.value);
            }}
          />
        </div>

        {/* Gender */}
        <div style={styles.formRow}>
          <span style={styles.label}>Gender</span>

          <div>
            {genders.map((genderItem, index) => {
              return (
                <label
                  key={genderItem.value}
                  htmlFor={`gender-${index}`}
                  style={styles.choice}
                >
                  <input
                    type="radio"
                    id={`gender-${index}`}
                    name="gender"
                    value={genderItem.value}
                    checked={gender === genderItem.value}
                    onChange={(event) => {
                      setGender(event.target.value);
                    }}
                  />

                  {genderItem.name}
                </label>
              );
            })}
          </div>
        </div>

        {/* Hobbies */}
        <div style={styles.formRow}>
          <span style={styles.label}>Hobbies</span>

          <div>
            {hobbies.map((hobby, index) => {
              return (
                <label
                  key={hobby.value}
                  htmlFor={`hobby-${index}`}
                  style={styles.choice}
                >
                  <input
                    type="checkbox"
                    id={`hobby-${index}`}
                    name="hobby"
                    value={hobby.value}
                    ref={(element) => {
                      hobbiesRef.current[index] = element;
                    }}
                  />

                  {hobby.name}
                </label>
              );
            })}
          </div>
        </div>

        {/* Department */}
        <div style={styles.formRow}>
          <label htmlFor="department" style={styles.label}>
            Department
          </label>

          <select
            id="department"
            name="department"
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value);
            }}
          >
            <option value="">-</option>

            {departments.map((departmentItem) => {
              return (
                <option
                  key={departmentItem.value}
                  value={departmentItem.value}
                >
                  {departmentItem.name}
                </option>
              );
            })}
          </select>
        </div>

        {/* Job Position */}
        <div style={styles.formRow}>
          <label htmlFor="jobPosition" style={styles.label}>
            Job Position
          </label>

          <select
            id="jobPosition"
            name="jobPosition"
            value={jobPosition}
            disabled={department === ""}
            onChange={(event) => {
              setJobPosition(event.target.value);
            }}
          >
            <option value="">-</option>

            {availableJobs.map((job) => {
              return (
                <option key={job.value} value={job.value}>
                  {job.name}
                </option>
              );
            })}
          </select>
        </div>

        <hr />

        {/* Buttons */}
        <div style={styles.buttons}>
          <button type="button" onClick={handleReset}>
            Reset
          </button>

          <button type="submit" style={styles.submitButton}>
            Submit
          </button>
        </div>

        {/* Display submitted data */}
        {submittedData !== null && (
          <div style={styles.result}>
            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Username</span>
              <span>{submittedData.username}</span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Firstname</span>
              <span>{submittedData.firstname}</span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Lastname</span>
              <span>{submittedData.lastname}</span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Hobbies</span>

              <span>
                {submittedData.hobbies.length > 0
                  ? submittedData.hobbies.join(", ")
                  : "None"}
              </span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Gender</span>
              <span>{submittedData.gender || "None"}</span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Department</span>
              <span>{submittedData.department || "None"}</span>
            </div>

            <div style={styles.resultRow}>
              <span style={styles.resultLabel}>Job</span>
              <span>{submittedData.jobPosition || "None"}</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

// ==========================
// Simple page styling
// ==========================
const styles = {
  page: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },

  form: {
    maxWidth: "700px",
    border: "1px solid #dddddd",
    padding: "15px",
  },

  title: {
    fontSize: "18px",
  },

  formRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
  },

  label: {
    width: "120px",
  },

  choice: {
    marginRight: "10px",
  },

  buttons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "8px",
  },

  submitButton: {
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "4px",
    padding: "5px 10px",
  },

  result: {
    marginTop: "15px",
    paddingTop: "15px",
    borderTop: "1px solid #cccccc",
  },

  resultRow: {
    display: "flex",
    marginBottom: "5px",
  },

  resultLabel: {
    width: "120px",
  },
};

export default UserRegistration;