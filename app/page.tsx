import VerbeterplanningApp from "@/components/organisms/VerbeterplanningApp";
import { hasDatabase } from "@/lib/db";

export default function HomePage() {
  if (!hasDatabase()) {
    return <div style={{ padding: 40 }}>Database niet ingesteld.</div>;
  }

  return <VerbeterplanningApp />;
}
