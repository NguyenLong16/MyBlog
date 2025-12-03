import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import PostDetailPage from "./pages/PostDetailPage";

function App() {

  const About = () => { return (<div><h1>About</h1></div>) }
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<About />} />
          <Route path="post/:id" element={<PostDetailPage />} />
        </Route>
      </Routes>
    </>
  )

}

export default App;
