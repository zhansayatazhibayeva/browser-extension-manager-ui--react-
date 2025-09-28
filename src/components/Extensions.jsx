import "./Extensions.css";
import { useState, useEffect } from "react";
import { Extension } from "./Extension";

export function Extensions({ filter }) {
  const [extensions, setExtensions] = useState([]);

  useEffect(() => {
    fetch("../data.json")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setExtensions(data);
      })
      .catch((error) => console.error("Error loading data, oops!", error));
  }, []);

  const toggleExtension = (name) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext
      )
    );
  };

  const filteredExtentions = extensions.filter((ext) => {
    if (filter === "active") return ext.isActive;
    if (filter === "inactive") return !ext.isActive;
    return true;
  });
  return (
    <>
      <div className="containerExtension">
        {filteredExtentions.map((ext) => (
          <Extension
            key={ext.name}
            name={ext.name}
            description={ext.description}
            logo={ext.logo}
            isActive={ext.isActive}
            onToggle={() => toggleExtension(ext.name)}
          ></Extension>
        ))}
      </div>
    </>
  );
}
