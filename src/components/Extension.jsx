import "./Extension.css";
export function Extension({ name, description, logo, isActive, onToggle }) {
  return (
    <>
      <div className="box">
        <div className="info">
          <div className="main-info">
            <img src={logo} />
            <div>
              <span className="extensionName">{name}</span>
              <p className="extensionInfo">{description}</p>
              <div className="removeInfo">
                <span>Remove</span>
                <button onClick={onToggle} className="toggle-btn">
                  {isActive ? "On 🔴" : "Off ⚪"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
