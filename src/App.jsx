import Header from "./components/Header";
import Hero from "./components/Hero";
import Sections from "./components/Sections";
import Chat from "./components/Chat";
import Loader from "./components/Loader";
import "./theme.css";
import NightSky from "./components/NightSky";
import AuthPage from "./components/AuthPage";

export default function App() {
  return (
    <>
      <Loader />
      <NightSky />
      <AuthPage />
      <Header />
      <Hero />
      <Sections />
      <Chat />
    </>
  );
}