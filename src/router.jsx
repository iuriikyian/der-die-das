import { createBrowserRouter } from "react-router-dom";
import PracticePage from "./pages/PracticePage";
import MainLayout from "./layouts/MainLayout";
import SettingsPage from "./pages/SettingsPage";
import EditorPage from "./pages/EditorPage";
import WordSetsListPage from "./pages/WordSetsListPage";
import WordSetsImportPage, {
  loader as importLoader,
} from "./pages/WordSetsImportPage";
import ErrorPage from "./pages/ErrorPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <WordSetsListPage /> },
        { path: "settings", element: <SettingsPage /> },
        { path: "new", element: <EditorPage /> },
        {
          path: "import",
          element: <WordSetsImportPage />,
          loader: importLoader,
        },
        {
          path: ":setId",
          children: [
            { index: true, element: <PracticePage /> },
            { path: "edit", element: <EditorPage /> },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
