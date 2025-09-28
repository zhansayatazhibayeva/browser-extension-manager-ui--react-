import "./TopSection.css";

export function TopSection({ filter, setFilter }) {
  return (
    <>
      <div className="topSection">
        <h1>Extensions List</h1>
        <div className="btns">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={filter === "inactive" ? "active" : ""}
            onClick={() => setFilter("inactive")}
          >
            Inactive
          </button>
        </div>
      </div>
    </>
  );
}
