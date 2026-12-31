import type { Metadata } from "next";
import { MessagesWorkspace } from "@/components/dashboard/messages/MessagesWorkspace";

export const metadata: Metadata = {
  title: "Messages — SiteOps",
  description: "Operational communications workspace for marketplace coordination.",
};

export default function MessagesPage() {
  return <MessagesWorkspace />;
}
