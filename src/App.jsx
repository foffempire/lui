// App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";
import NotFoundPage from "./pages/NotFoundPage";
import Hierarchy from "./pages/Hierarchy";
import Gallery2024 from "./pages/Gallery2024";
import Gallery2025 from "./pages/Gallery2025";
import GalleryLiberia from "./pages/GalleryLiberia";
import GalleryVisa from "./pages/GalleryVisa";
import Calendar2024 from "./pages/Calendar2024";
import GalleryEvents from "./pages/GalleryEvents";
import GalleryCelebrations from "./pages/GalleryCelebrations";
import GalleryTexas from "./pages/GalleryTexas";
import GalleryAwards from "./pages/GalleryAwards";
import GalleryOrdination2022 from "./pages/GalleryOrdination2022";
import GalleryMain from "./pages/GalleryMain";
import GalleryNigeria2022 from "./pages/GalleryNigeria2022";
import GalleryLiberia2021 from "./pages/GalleryLiberia2021";
import GalleryMeme from "./pages/GalleryMeme";
import Calendar2023 from "./pages/Calendar2023";
import Calendar2022 from "./pages/Calendar2022";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent route with layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />  
          <Route path="about" element={<About />} />
          <Route path="lui-hierarchy" element={<Hierarchy />} />
          <Route path="services" element={<Services />} />
          <Route path="gallery-2025" element={<Gallery2025 />} />
          <Route path="gallery-2024" element={<Gallery2024 />} />
          <Route path="liberia-conference-2024" element={<GalleryLiberia />} />
          <Route path="lui-visa-travelling-program" element={<GalleryVisa />} />
          <Route path="calendar-2024" element={<Calendar2024 />} />
          <Route path="calendar-2023" element={<Calendar2023 />} />
          <Route path="calendar-2022" element={<Calendar2022 />} />
          <Route path="events" element={<GalleryEvents />} />
          <Route path="celebrations" element={<GalleryCelebrations />} />
          <Route path="texas-2022" element={<GalleryTexas />} />
          <Route path="awards" element={<GalleryAwards />} />
          <Route path="ordination-2022" element={<GalleryOrdination2022 />} />
          <Route path="main-gallery" element={<GalleryMain />} />
          <Route path="nigeria-conference-2022" element={<GalleryNigeria2022 />} />
          <Route path="liberia-conference-2021" element={<GalleryLiberia2021 />} />
          <Route path="memes-gallery" element={<GalleryMeme />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFoundPage /> } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
