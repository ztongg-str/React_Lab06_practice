import pnLogo from "./assets/pn-logo.png";
import Scores from "./components/Score";
import Header from "./components/Header";
import { HTML_RESULTS,PYTHON_RESULTS,JAVA_RESULTS,ENGLISH_RESULTS } from "./data";
function App() {
  return (
    <div>
      <Header batchName={"2026 JS"}/>

      <div>
        <Scores courseName="HTML" courseResults={HTML_RESULTS} />
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS} />
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS} />
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS} />
      </div>
    </div>
      
  );
}

export default App;
