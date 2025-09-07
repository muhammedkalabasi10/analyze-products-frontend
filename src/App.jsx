import Navbar from "./components/Navbar/Navbar";
import PageNotFound from "./components/PageNotFound/PageNotFound"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from './components/Dashboard/Dashboard';
import UrunBilgileri from './components/UrunBilgileri/UrunBilgileri';
import UrunListesi from './components/UrunListesi/UrunListesi';
import UrunHesaplama from './components/UrunHesaplama/UrunHesaplama';
import YeniListeYukleme from './components/YeniListeYukleme/YeniListeYukleme';

function App() {

  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/urunbilgileri" element={<UrunBilgileri/>} />
        <Route path="/urunlistesi" element={<UrunListesi/>} />
        <Route path="/urunhesaplama" element={<UrunHesaplama/>} />
        <Route path="/yenilisteyukleme" element={<YeniListeYukleme/>} />
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
