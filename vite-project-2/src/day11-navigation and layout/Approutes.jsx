import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Login from "./Pages/Login";
import ProjectItem from "./Pages/ProjectItem";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="projects/:projectname" element={<ProjectItem />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
