import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { logo } from './assets';
import { Home, CreatePost } from './pages';

const App = () => (
  <BrowserRouter>
    {/* Header */}
    <header className="w-full flex justify-between items-center bg-white sm:px-8 px-4 py-4 border-b border-b-[#e6ebf4] shadow-sm">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="logo" className="w-28 object-contain" />
      </Link>

      <Link
        to="/create-post"
        className="font-inter font-medium bg-gradient-to-r from-[#6469ff] to-[#8b5cf6] text-white px-5 py-2 rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition duration-200"
      >
        + Create
      </Link>
    </header>

    {/* Main Content */}
    <main className="sm:p-8 px-4 py-8 w-full min-h-[calc(100vh-73px)] bg-gradient-to-br from-[#f9fafe] to-[#eef1f9] animate-fadeIn">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-post" element={<CreatePost />} />
      </Routes>
    </main>
  </BrowserRouter>
);

export default App;
