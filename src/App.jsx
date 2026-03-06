import "./App.css";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import HomeComp from "./HomeComp";

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  return <HomeComp />;
}

export default App;
