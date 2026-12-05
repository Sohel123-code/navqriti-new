import { renderToString } from "react-dom/server";
import App from "./App";
import { loadPage } from "./pages/pageLoaders";

export async function renderPage(path) {
  const { default: Page } = await loadPage(path);
  return renderToString(<App initialPath={path} initialPage={Page} />);
}
