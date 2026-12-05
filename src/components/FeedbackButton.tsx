// src/components/FeedbackButton.tsx
import { useEffect, useState } from "react";
import { Bug } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Opens the BugDrop feedback form. Hidden while the BugDrop script is not loaded (e.g. blocked). */
export default function FeedbackButton() {
  const [ready, setReady] = useState(() => Boolean(window.BugDrop));

  useEffect(() => {
    if (ready) return;
    const onReady = () => setReady(true);
    window.addEventListener("bugdrop:ready", onReady);
    return () => window.removeEventListener("bugdrop:ready", onReady);
  }, [ready]);

  if (!ready) return null;

  return (
    <Button size="sm" variant="ghost" onClick={() => window.BugDrop?.open()}>
      <Bug className="w-4 h-4" />
      Feedback
    </Button>
  );
}
