import { createRoot } from "react-dom/client";
import "./site.css";
import "./identidade.css";
import Selecionada from "./selecionada/Selecionada.jsx";

// A publicação contém somente a composição aprovada, sem galerias de estudos.
createRoot(document.getElementById("root")).render(<Selecionada revisao={false} />);
