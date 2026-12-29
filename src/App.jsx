import Header from "./components/heeder";
import MainSection from "./components/main";
function App() {
    return (
        <div className="w-full min-h-screen flex flex-col items-center justify-start">
            <Header />
            <MainSection />
        </div>
    );
}

export default App;
