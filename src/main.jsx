import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { applyDeviceAttributes } from "./utils/deviceProfile";
import { normalizePath, loadPage } from "./pages/pageLoaders";

applyDeviceAttributes();

const root = document.getElementById("root");
const path = normalizePath(location.pathname);
if (root.dataset.page === path) {
  loadPage(path).then(({ default: Page }) => {
    ReactDOM.hydrateRoot(root, <React.StrictMode><App initialPath={path} initialPage={Page} /></React.StrictMode>);
  });
} else {
  ReactDOM.createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);
}
