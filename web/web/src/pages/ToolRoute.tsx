import { useParams } from "react-router-dom";
import ToolPage from "../components/ToolPage";
import AnalyzerPage from "./AnalyzerPage";
import NotFound from "./NotFound";
import { isLive } from "../lib/live";
import { Studio, findTool } from "../lib/tools";

export default function ToolRoute({ studio }: { studio: Studio }) {
  const { toolId } = useParams();
  const tool = findTool(studio, toolId);
  if (!tool) return <NotFound />;
  return isLive(tool) ? <AnalyzerPage tool={tool} /> : <ToolPage tool={tool} />;
}
