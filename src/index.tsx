
import React from "react";
import { createRoot } from "react-dom/client";
import Weather from "./Weather";
import "./styles.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement!);

root.render(
  <>
    <Weather />
    <footer style={{ textAlign: "center" }}>
      Coded by Alexandra Kudinova and{" "}
      <a
        href="https://github.com/alxskdnv-cyber/react-weather-app"
        target="_blank"
        rel="noreferrer"
      >
        open-sourced on GitHub
      </a>
    </footer>
  </>
);
