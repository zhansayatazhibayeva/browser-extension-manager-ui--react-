import { Extensions } from "./components/Extensions";
import { Header } from "./components/Header";
import "./App.css";
import { TopSection } from "./components/TopSection";
import { useState } from "react";

function App() {
  const [filter, setFilter] = useState("all");
  return (
    <>
      <div className="container">
        <Header />
        <TopSection filter={filter} setFilter={setFilter} />
        <Extensions filter={filter} />
      </div>
    </>
  );
}

export default App;
