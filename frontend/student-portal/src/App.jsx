import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:9877/student";

const STUDENTS_PER_PAGE = 5;

/* =====================================================
   STUDENT TABLE
===================================================== */

function StudentTable({
  students,
  onEdit,
  onDelete,
  deletingId,
}) {
  if (students.length === 0) {
    return (
      <div className="empty-message">
        No students found.
      </div>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Total Marks</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.sid}>
              <td>
                <span className="serial-badge">
                  {index + 1}
                </span>
              </td>

              <td>
                <span className="id-badge">
                  #{student.sid}
                </span>
              </td>

              <td>
                <div className="student-info">
                  <div className="student-avatar">
                    {student.firstname
                      ?.charAt(0)
                      .toUpperCase()}
                  </div>

                  <strong>
                    {student.firstname}{" "}
                    {student.lastname}
                  </strong>
                </div>
              </td>

              <td>{student.age}</td>

              <td>
                <span className="marks-badge">
                  {student.totalmarks}
                </span>
              </td>

              <td>{student.city}</td>

              <td>
                <div className="action-buttons">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      onEdit(student)
                    }
                    disabled={
                      deletingId !== null
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      onDelete(student.sid)
                    }
                    disabled={
                      deletingId !== null
                    }
                  >
                    {deletingId ===
                    student.sid
                      ? "Deleting..."
                      : "Delete"}
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =====================================================
   DASHBOARD
===================================================== */

function Dashboard({
  students,
  onAdd,
  onViewAll,
  onEdit,
  onDelete,
  deletingId,
}) {
  const totalStudents = students.length;

  const averageMarks =
    totalStudents > 0
      ? (
          students.reduce(
            (sum, student) =>
              sum +
              Number(
                student.totalmarks || 0
              ),
            0
          ) / totalStudents
        ).toFixed(2)
      : "0.00";

  const cities = new Set(
    students.map(
      (student) => student.city
    )
  ).size;

  return (
    <>
      <section className="welcome-section">
  <div className="welcome-content">

    <div>
      <h1>Welcome to Student Portal 👋</h1>
      <p>
        Manage students, marks and information easily from one place.
      </p>
    </div>

    <button
      className="primary-btn welcome-add-btn"
      onClick={() => setActivePage("add")}
    >
      + Add Student
    </button>

  </div>
</section>

      <section className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">
            👨‍🎓
          </div>

          <div>
            <p>Total Students</p>
            <h2>{totalStudents}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            📊
          </div>

          <div>
            <p>Average Marks</p>
            <h2>{averageMarks}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            🏙️
          </div>

          <div>
            <p>Cities</p>
            <h2>{cities}</h2>
          </div>
        </div>

      </section>

      <section className="card">

        <div className="section-header">

          <div>
            <h2>Recent Students</h2>
            <p>
              Recently added students
            </p>
          </div>

          <button
            className="secondary-btn"
            onClick={onViewAll}
          >
            View All
          </button>

        </div>

        <StudentTable
          students={students.slice(0, 5)}
          onEdit={onEdit}
          onDelete={onDelete}
          deletingId={deletingId}
        />

      </section>
    </>
  );
}

/* =====================================================
   ADD STUDENT
===================================================== */

function AddStudent({
  student,
  onChange,
  onSubmit,
  onCancel,
  loading,
}) {
  return (
    <section className="card form-card">

      <div className="section-header">
        <div>
          <h2>Add New Student</h2>

          <p>
            Enter student information below
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit}>

        <div className="form-grid">

          <div className="form-group">
            <label>First Name</label>

            <input
              type="text"
              name="firstname"
              value={student.firstname}
              onChange={onChange}
              placeholder="Enter first name"
              minLength="2"
              maxLength="30"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>

            <input
              type="text"
              name="lastname"
              value={student.lastname}
              onChange={onChange}
              placeholder="Enter last name"
              minLength="2"
              maxLength="30"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Age</label>

            <input
              type="number"
              name="age"
              value={student.age}
              onChange={onChange}
              placeholder="Enter age"
              min="1"
              max="100"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Total Marks</label>

            <input
              type="number"
              name="totalmarks"
              value={student.totalmarks}
              onChange={onChange}
              placeholder="Enter marks"
              min="0"
              max="100"
              step="0.01"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>City</label>

            <input
              type="text"
              name="city"
              value={student.city}
              onChange={onChange}
              placeholder="Enter city"
              minLength="2"
              maxLength="40"
              required
              disabled={loading}
            />
          </div>

        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading
              ? "⏳ Adding Student..."
              : "Add Student"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

        </div>

      </form>
    </section>
  );
}

/* =====================================================
   STUDENTS PAGE
===================================================== */

function StudentsPage({
  students,
  searchFilter,
  setSearchFilter,
  cityFilter,
  setCityFilter,
  marksFilter,
  setMarksFilter,

  sortBy,
  setSortBy,

  sortOrder,
  setSortOrder,

  currentPage,
  setCurrentPage,

  onClearFilters,

  onEdit,
  onDelete,
  deletingId,
}) {
  /* -----------------------------------------
     CITIES
  ----------------------------------------- */

  const cities = [
    ...new Set(
      students
        .map(
          (student) => student.city
        )
        .filter(Boolean)
    ),
  ].sort();

  /* -----------------------------------------
     FILTER
  ----------------------------------------- */

  const filteredStudents =
    students.filter((student) => {

      const fullName =
        `${student.firstname || ""} ${
          student.lastname || ""
        }`.toLowerCase();

      const searchValue =
        searchFilter
          .trim()
          .toLowerCase();

      const matchesName =
        searchValue === "" ||
        fullName.includes(
          searchValue
        );

      const matchesCity =
        cityFilter === "" ||
        student.city
          ?.toLowerCase() ===
          cityFilter.toLowerCase();

      const matchesMarks =
        marksFilter === "" ||
        Number(
          student.totalmarks
        ) >= Number(marksFilter);

      return (
        matchesName &&
        matchesCity &&
        matchesMarks
      );
    });

  /* -----------------------------------------
     SORT
  ----------------------------------------- */

  const sortedStudents =
    [...filteredStudents].sort(
      (a, b) => {

        let valueA;
        let valueB;

        if (sortBy === "name") {

          valueA =
            `${a.firstname} ${a.lastname}`
              .toLowerCase();

          valueB =
            `${b.firstname} ${b.lastname}`
              .toLowerCase();

        } else if (
          sortBy === "age"
        ) {

          valueA = Number(a.age);
          valueB = Number(b.age);

        } else if (
          sortBy === "marks"
        ) {

          valueA =
            Number(a.totalmarks);

          valueB =
            Number(b.totalmarks);

        } else {

          valueA = Number(a.sid);
          valueB = Number(b.sid);
        }

        if (valueA < valueB) {
          return sortOrder === "asc"
            ? -1
            : 1;
        }

        if (valueA > valueB) {
          return sortOrder === "asc"
            ? 1
            : -1;
        }

        return 0;
      }
    );

  /* -----------------------------------------
     PAGINATION
  ----------------------------------------- */

  const totalPages =
    Math.ceil(
      sortedStudents.length /
        STUDENTS_PER_PAGE
    );

  const safeCurrentPage =
    totalPages === 0
      ? 1
      : Math.min(
          currentPage,
          totalPages
        );

  const startIndex =
    (safeCurrentPage - 1) *
    STUDENTS_PER_PAGE;

  const endIndex =
    startIndex +
    STUDENTS_PER_PAGE;

  const paginatedStudents =
    sortedStudents.slice(
      startIndex,
      endIndex
    );

  const pageNumbers =
    Array.from(
      {
        length: totalPages,
      },
      (_, index) => index + 1
    );

  /* -----------------------------------------
     PAGE CHANGE
  ----------------------------------------- */

  const handlePageChange =
    (page) => {

      if (
        page < 1 ||
        page > totalPages
      ) {
        return;
      }

      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

  return (
    <section className="card">

      {/* HEADER */}

      <div className="section-header">

        <div>
          <h2>All Students</h2>

          <p>
            Showing{" "}
            {sortedStudents.length === 0
              ? 0
              : startIndex + 1}
            {" - "}
            {Math.min(
              endIndex,
              sortedStudents.length
            )}
            {" of "}
            {sortedStudents.length}
            {" matching students"}
          </p>
        </div>

      </div>

      {/* FILTER SECTION */}

      <div className="filter-section">

        <div className="filter-group">

          <label>
            Search Student
          </label>

          <input
            type="text"
            value={searchFilter}
            onChange={(e) => {
              setSearchFilter(
                e.target.value
              );
              setCurrentPage(1);
            }}
            placeholder="Search by name..."
          />

        </div>

        <div className="filter-group">

          <label>City</label>

          <select
            value={cityFilter}
            onChange={(e) => {
              setCityFilter(
                e.target.value
              );
              setCurrentPage(1);
            }}
          >
            <option value="">
              All Cities
            </option>

            {cities.map((city) => (
              <option
                key={city}
                value={city}
              >
                {city}
              </option>
            ))}

          </select>

        </div>

        <div className="filter-group">

          <label>
            Minimum Marks
          </label>

          <input
            type="number"
            value={marksFilter}
            onChange={(e) => {
              setMarksFilter(
                e.target.value
              );
              setCurrentPage(1);
            }}
            placeholder="e.g. 70"
            min="0"
            max="100"
          />

        </div>

        <div className="filter-button-wrapper">

          <button
            className="cancel-btn"
            onClick={() => {
              onClearFilters();
              setCurrentPage(1);
            }}
          >
            🔄 Clear Filters
          </button>

        </div>

      </div>

      {/* SORTING */}

      <div className="sorting-section">

        <div className="sort-group">

          <label>
            Sort By
          </label>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(
                e.target.value
              );
              setCurrentPage(1);
            }}
          >
            <option value="sid">
              Student ID
            </option>

            <option value="name">
              Name
            </option>

            <option value="age">
              Age
            </option>

            <option value="marks">
              Total Marks
            </option>

          </select>

        </div>

        <div className="sort-group">

          <label>
            Sort Order
          </label>

          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(
                e.target.value
              );
              setCurrentPage(1);
            }}
          >
            <option value="asc">
              Ascending ↑
            </option>

            <option value="desc">
              Descending ↓
            </option>

          </select>

        </div>

      </div>

      {/* TABLE */}

      <StudentTable
        students={paginatedStudents}
        onEdit={onEdit}
        onDelete={onDelete}
        deletingId={deletingId}
      />

      {/* PAGINATION */}

      {totalPages > 1 && (

        <div className="pagination">

          <button
            className="page-btn"
            onClick={() =>
              handlePageChange(
                safeCurrentPage - 1
              )
            }
            disabled={
              safeCurrentPage === 1
            }
          >
            ← Previous
          </button>

          <div className="page-numbers">

            {pageNumbers.map(
              (page) => (

                <button
                  key={page}
                  className={
                    page ===
                    safeCurrentPage
                      ? "page-number active"
                      : "page-number"
                  }
                  onClick={() =>
                    handlePageChange(
                      page
                    )
                  }
                >
                  {page}
                </button>

              )
            )}

          </div>

          <button
            className="page-btn"
            onClick={() =>
              handlePageChange(
                safeCurrentPage + 1
              )
            }
            disabled={
              safeCurrentPage ===
              totalPages
            }
          >
            Next →
          </button>

        </div>

      )}

    </section>
  );
}

/* =====================================================
   SEARCH PAGE
===================================================== */

function SearchPage({
  searchId,
  setSearchId,
  searchedStudent,
  onSearch,
  loading,
}) {
  return (
    <section className="card">

      <div className="section-header">

        <div>
          <h2>Search Student</h2>

          <p>
            Find a student using Student ID
          </p>
        </div>

      </div>

      <div className="search-box">

        <input
          type="number"
          value={searchId}
          onChange={(e) =>
            setSearchId(
              e.target.value
            )
          }
          placeholder="Enter Student ID"
          disabled={loading}
        />

        <button
          className="primary-btn"
          onClick={onSearch}
          disabled={loading}
        >
          {loading
            ? "⏳ Searching..."
            : "Search"}
        </button>

      </div>

      {searchedStudent && (

        <div className="profile-card">

          <div className="profile-avatar">
            {searchedStudent.firstname
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div className="profile-details">

            <h2>
              {searchedStudent.firstname}{" "}
              {searchedStudent.lastname}
            </h2>

            <div className="profile-grid">

              <p>
                <strong>
                  Student ID:
                </strong>{" "}
                #{searchedStudent.sid}
              </p>

              <p>
                <strong>Age:</strong>{" "}
                {searchedStudent.age}
              </p>

              <p>
                <strong>Marks:</strong>{" "}
                {searchedStudent.totalmarks}
              </p>

              <p>
                <strong>City:</strong>{" "}
                {searchedStudent.city}
              </p>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

/* =====================================================
   UPDATE PAGE
===================================================== */

function UpdatePage({
  updateId,
  setUpdateId,
  updateStudent,
  onChange,
  onLoadStudent,
  onSubmit,
  loading,
}) {
  return (
    <section className="card form-card">

      <div className="section-header">

        <div>
          <h2>Update Student</h2>

          <p>
            Search a student and update details
          </p>
        </div>

      </div>

      <div className="search-box">

        <input
          type="number"
          value={updateId}
          onChange={(e) =>
            setUpdateId(
              e.target.value
            )
          }
          placeholder="Enter Student ID"
          disabled={loading}
        />

        <button
          className="secondary-btn"
          onClick={onLoadStudent}
          disabled={loading}
        >
          {loading
            ? "⏳ Loading..."
            : "Load Student"}
        </button>

      </div>

      {updateStudent.sid && (

        <form onSubmit={onSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>
                First Name
              </label>

              <input
                type="text"
                name="firstname"
                value={
                  updateStudent.firstname
                }
                onChange={onChange}
                minLength="2"
                maxLength="30"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>
                Last Name
              </label>

              <input
                type="text"
                name="lastname"
                value={
                  updateStudent.lastname
                }
                onChange={onChange}
                minLength="2"
                maxLength="30"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                value={
                  updateStudent.age
                }
                onChange={onChange}
                min="1"
                max="100"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>
                Total Marks
              </label>

              <input
                type="number"
                name="totalmarks"
                value={
                  updateStudent.totalmarks
                }
                onChange={onChange}
                min="0"
                max="100"
                step="0.01"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>City</label>

              <input
                type="text"
                name="city"
                value={
                  updateStudent.city
                }
                onChange={onChange}
                minLength="2"
                maxLength="40"
                required
                disabled={loading}
              />
            </div>

          </div>

          <div className="form-actions">

            <button
              type="submit"
              className="primary-btn"
              disabled={loading}
            >
              {loading
                ? "⏳ Updating Student..."
                : "Update Student"}
            </button>

          </div>

        </form>

      )}

    </section>
  );
}

/* =====================================================
   MAIN APP
===================================================== */

function App() {

  /* -----------------------------------------
     STUDENTS
  ----------------------------------------- */

  const [students, setStudents] =
    useState([]);

  /* -----------------------------------------
     PAGE
  ----------------------------------------- */

  const [activePage, setActivePage] =
    useState("dashboard");

  /* -----------------------------------------
     ADD STUDENT
  ----------------------------------------- */

  const [student, setStudent] =
    useState({
      firstname: "",
      lastname: "",
      age: "",
      totalmarks: "",
      city: "",
    });

  /* -----------------------------------------
     SEARCH
  ----------------------------------------- */

  const [searchId, setSearchId] =
    useState("");

  const [searchedStudent, setSearchedStudent] =
    useState(null);

  /* -----------------------------------------
     UPDATE
  ----------------------------------------- */

  const [updateId, setUpdateId] =
    useState("");

  const [updateStudent, setUpdateStudent] =
    useState({
      sid: "",
      firstname: "",
      lastname: "",
      age: "",
      totalmarks: "",
      city: "",
    });

  /* -----------------------------------------
     LOADING
  ----------------------------------------- */

  const [loading, setLoading] =
    useState(false);

  const [deletingId, setDeletingId] =
    useState(null);

  /* -----------------------------------------
     MESSAGE
  ----------------------------------------- */

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState("success");

  /* -----------------------------------------
     FILTERS
  ----------------------------------------- */

  const [searchFilter, setSearchFilter] =
    useState("");

  const [cityFilter, setCityFilter] =
    useState("");

  const [marksFilter, setMarksFilter] =
    useState("");

  /* -----------------------------------------
     STEP 8 SORTING
  ----------------------------------------- */

  const [sortBy, setSortBy] =
    useState("sid");

  const [sortOrder, setSortOrder] =
    useState("asc");

  /* -----------------------------------------
     STEP 8 PAGINATION
  ----------------------------------------- */

  const [currentPage, setCurrentPage] =
    useState(1);

  /* =====================================================
     MESSAGE
  ===================================================== */

  const showMessage = (
    text,
    type = "success"
  ) => {

    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  /* =====================================================
     ERROR HANDLING
  ===================================================== */

  const getErrorMessage = (error) => {

    if (
      error.message ===
      "Failed to fetch"
    ) {
      return "Cannot connect to Spring Boot. Please make sure the backend is running.";
    }

    if (
      error instanceof TypeError
    ) {
      return "Network error. Please check your backend server.";
    }

    return (
      error.message ||
      "Something went wrong."
    );
  };

  /* =====================================================
     GET ALL STUDENTS
  ===================================================== */

  const getAllStudents =
    async () => {

      try {

        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/getAllStudents`
          );

        if (!response.ok) {
          throw new Error(
            `Server error: ${response.status}`
          );
        }

        const data =
          await response.json();

        setStudents(data);

      } catch (error) {

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setLoading(false);

      }
    };

  /* =====================================================
     INITIAL LOAD
  ===================================================== */

  useEffect(() => {
    getAllStudents();
  }, []);

  /* =====================================================
     ADD STUDENT INPUT
  ===================================================== */

  const handleStudentChange =
    (e) => {

      const {
        name,
        value,
      } = e.target;

      setStudent((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

  /* =====================================================
     ADD STUDENT
  ===================================================== */

  const handleAddStudent =
    async (e) => {

      e.preventDefault();

      if (
        student.firstname
          .trim().length < 2
      ) {
        showMessage(
          "First name must contain at least 2 characters.",
          "error"
        );
        return;
      }

      if (
        student.lastname
          .trim().length < 2
      ) {
        showMessage(
          "Last name must contain at least 2 characters.",
          "error"
        );
        return;
      }

      if (
        student.age === "" ||
        Number(student.age) < 1 ||
        Number(student.age) > 100
      ) {
        showMessage(
          "Age must be between 1 and 100.",
          "error"
        );
        return;
      }

      if (
        student.totalmarks === "" ||
        Number(student.totalmarks) < 0 ||
        Number(student.totalmarks) > 100
      ) {
        showMessage(
          "Marks must be between 0 and 100.",
          "error"
        );
        return;
      }

      if (
        student.city
          .trim().length < 2
      ) {
        showMessage(
          "City must contain at least 2 characters.",
          "error"
        );
        return;
      }

      try {

        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/CreateStudent`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify({
                  firstname:
                    student.firstname
                      .trim(),

                  lastname:
                    student.lastname
                      .trim(),

                  age:
                    Number(
                      student.age
                    ),

                  totalmarks:
                    Number(
                      student.totalmarks
                    ),

                  city:
                    student.city
                      .trim(),
                }),
            }
          );

        const text =
          await response.text();

        if (!response.ok) {
          throw new Error(
            `Failed to add student: ${response.status} ${text}`
          );
        }

        showMessage(
          "Student added successfully!"
        );

        setStudent({
          firstname: "",
          lastname: "",
          age: "",
          totalmarks: "",
          city: "",
        });

        await getAllStudents();

        setCurrentPage(1);

        setActivePage(
          "students"
        );

      } catch (error) {

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setLoading(false);

      }
    };

  /* =====================================================
     SEARCH BY ID
  ===================================================== */

  const handleSearch =
    async () => {

      if (!searchId) {

        showMessage(
          "Please enter Student ID.",
          "error"
        );

        return;
      }

      try {

        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/getStudent/${searchId}`
          );

        if (
          response.status === 404
        ) {
          throw new Error(
            "Student not found."
          );
        }

        if (!response.ok) {
          throw new Error(
            `Server error: ${response.status}`
          );
        }

        const data =
          await response.json();

        setSearchedStudent(data);

        showMessage(
          "Student found successfully!"
        );

      } catch (error) {

        setSearchedStudent(null);

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setLoading(false);

      }
    };

  /* =====================================================
     LOAD STUDENT FOR UPDATE
  ===================================================== */

  const handleLoadStudent =
    async () => {

      if (!updateId) {

        showMessage(
          "Please enter Student ID.",
          "error"
        );

        return;
      }

      try {

        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/getStudent/${updateId}`
          );

        if (
          response.status === 404
        ) {
          throw new Error(
            "Student not found."
          );
        }

        if (!response.ok) {
          throw new Error(
            `Server error: ${response.status}`
          );
        }

        const data =
          await response.json();

        setUpdateStudent(data);

        showMessage(
          "Student loaded successfully!"
        );

      } catch (error) {

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setLoading(false);

      }
    };

  /* =====================================================
     UPDATE INPUT
  ===================================================== */

  const handleUpdateChange =
    (e) => {

      const {
        name,
        value,
      } = e.target;

      setUpdateStudent(
        (prev) => ({
          ...prev,
          [name]: value,
        })
      );
    };

  /* =====================================================
     UPDATE STUDENT
  ===================================================== */

  const handleUpdate =
    async (e) => {

      e.preventDefault();

      if (
        updateStudent.firstname
          .trim().length < 2 ||
        updateStudent.lastname
          .trim().length < 2
      ) {
        showMessage(
          "First and last name must contain at least 2 characters.",
          "error"
        );
        return;
      }

      if (
        Number(updateStudent.age) < 1 ||
        Number(updateStudent.age) > 100
      ) {
        showMessage(
          "Age must be between 1 and 100.",
          "error"
        );
        return;
      }

      if (
        Number(
          updateStudent.totalmarks
        ) < 0 ||
        Number(
          updateStudent.totalmarks
        ) > 100
      ) {
        showMessage(
          "Marks must be between 0 and 100.",
          "error"
        );
        return;
      }

      if (
        updateStudent.city
          .trim().length < 2
      ) {
        showMessage(
          "City must contain at least 2 characters.",
          "error"
        );
        return;
      }

      try {

        setLoading(true);

        const payload = {
          sid:
            Number(
              updateStudent.sid
            ),

          firstname:
            updateStudent.firstname
              .trim(),

          lastname:
            updateStudent.lastname
              .trim(),

          age:
            Number(
              updateStudent.age
            ),

          totalmarks:
            Number(
              updateStudent.totalmarks
            ),

          city:
            updateStudent.city
              .trim(),
        };

        const response =
          await fetch(
            `${API_URL}/updateStudent/${updateStudent.sid}`,
            {
              method: "PUT",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify(
                  payload
                ),
            }
          );

        const text =
          await response.text();

        if (!response.ok) {
          throw new Error(
            `Update failed: ${response.status} ${text}`
          );
        }

        showMessage(
          "Student updated successfully!"
        );

        await getAllStudents();

        setUpdateStudent({
          sid: "",
          firstname: "",
          lastname: "",
          age: "",
          totalmarks: "",
          city: "",
        });

        setUpdateId("");

        setCurrentPage(1);

        setActivePage(
          "students"
        );

      } catch (error) {

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setLoading(false);

      }
    };

  /* =====================================================
     DELETE STUDENT
  ===================================================== */

  const handleDelete =
    async (sid) => {

      const confirmed =
        window.confirm(
          "Are you sure you want to delete this student?"
        );

      if (!confirmed) {
        return;
      }

      try {

        setDeletingId(sid);

        const response =
          await fetch(
            `${API_URL}/deleteStudent/${sid}`,
            {
              method: "DELETE",
            }
          );

        const text =
          await response.text();

        if (!response.ok) {
          throw new Error(
            `Delete failed: ${response.status} ${text}`
          );
        }

        showMessage(
          "Student deleted successfully!"
        );

        await getAllStudents();

      } catch (error) {

        showMessage(
          getErrorMessage(error),
          "error"
        );

      } finally {

        setDeletingId(null);

      }
    };

  /* =====================================================
     EDIT
  ===================================================== */

  const handleEdit =
    (student) => {

      setUpdateStudent({
        sid: student.sid,

        firstname:
          student.firstname,

        lastname:
          student.lastname,

        age: student.age,

        totalmarks:
          student.totalmarks,

        city: student.city,
      });

      setUpdateId(
        student.sid
      );

      setActivePage(
        "update"
      );
    };

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const goToPage = (page) => {
  console.log("Navigating to:", page);
  setActivePage(page);
};

<button
  type="button"
  className={
    activePage === "add"
      ? "nav-link active"
      : "nav-link"
  }
  onClick={() => setActivePage("add")}
>
  Add Student
</button>

{activePage === "add" && (
  <AddStudent
    student={student}
    onChange={handleStudentChange}
    onSubmit={handleAddStudent}
    onCancel={() => setActivePage("dashboard")}
    loading={loading}
  />
)}
  /* =====================================================
     CLEAR FILTERS
  ===================================================== */

  const handleClearFilters =
    () => {

      setSearchFilter("");
      setCityFilter("");
      setMarksFilter("");

      setCurrentPage(1);
    };

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          🎓 Student Portal
        </div>

        <div className="nav-links">

          <button
            className={
              activePage ===
              "dashboard"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              goToPage(
                "dashboard"
              )
            }
          >
            Dashboard
          </button>

          <button
            className={
              activePage ===
              "students"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              goToPage(
                "students"
              )
            }
          >
            Students
          </button>

          <button
            className={
              activePage === "add"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              goToPage("add")
            }
          >
            Add Student
          </button>

          <button
            className={
              activePage ===
              "search"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              goToPage(
                "search"
              )
            }
          >
            Search
          </button>

          <button
            className={
              activePage ===
              "update"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() =>
              goToPage(
                "update"
              )
            }
          >
            Update
          </button>

        </div>

      </nav>

      {/* MAIN */}

      <main className="main-container">

        {/* NOTIFICATION */}

        {message && (

          <div
            className={`notification ${
              messageType ===
              "error"
                ? "error"
                : "success"
            }`}
          >
            {message}
          </div>

        )}

        {/* DASHBOARD */}

        {activePage ===
          "dashboard" && (

          loading &&
          students.length === 0 ? (

            <div className="loading-screen">

              <div className="loading-spinner"></div>

              <p>
                Loading students...
              </p>

            </div>

          ) : (

            <Dashboard
              students={students}
              onAdd={() =>
                setActivePage(
                  "add"
                )
              }
              onViewAll={() =>
                setActivePage(
                  "students"
                )
              }
              onEdit={handleEdit}
              onDelete={
                handleDelete
              }
              deletingId={
                deletingId
              }
            />

          )
        )}

        {/* STUDENTS */}

        {activePage ===
          "students" && (

          <StudentsPage
            students={students}

            searchFilter={
              searchFilter
            }

            setSearchFilter={
              setSearchFilter
            }

            cityFilter={
              cityFilter
            }

            setCityFilter={
              setCityFilter
            }

            marksFilter={
              marksFilter
            }

            setMarksFilter={
              setMarksFilter
            }

            sortBy={sortBy}

            setSortBy={
              setSortBy
            }

            sortOrder={
              sortOrder
            }

            setSortOrder={
              setSortOrder
            }

            currentPage={
              currentPage
            }

            setCurrentPage={
              setCurrentPage
            }

            onClearFilters={
              handleClearFilters
            }

            onEdit={handleEdit}

            onDelete={
              handleDelete
            }

            deletingId={
              deletingId
            }
          />

        )}

        {/* ADD */}

        {activePage === "add" && (

          <AddStudent
            student={student}
            onChange={
              handleStudentChange
            }
            onSubmit={
              handleAddStudent
            }
            onCancel={() =>
              setActivePage(
                "dashboard"
              )
            }
            loading={loading}
          />

        )}

        {/* SEARCH */}

        {activePage ===
          "search" && (

          <SearchPage
            searchId={
              searchId
            }

            setSearchId={
              setSearchId
            }

            searchedStudent={
              searchedStudent
            }

            onSearch={
              handleSearch
            }

            loading={loading}
          />

        )}

        {/* UPDATE */}

        {activePage ===
          "update" && (

          <UpdatePage
            updateId={
              updateId
            }

            setUpdateId={
              setUpdateId
            }

            updateStudent={
              updateStudent
            }

            onChange={
              handleUpdateChange
            }

            onLoadStudent={
              handleLoadStudent
            }

            onSubmit={
              handleUpdate
            }

            loading={loading}
          />

        )}

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <p>
          © 2026 Student Portal.
        </p>

      </footer>

    </div>
  );
}

export default App;