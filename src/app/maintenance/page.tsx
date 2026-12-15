import type { Metadata } from "next";
import MaintenanceClient from "@/components/MaintenanceClient";

export const metadata: Metadata = {
  title: "Under Maintenance",
  description: "Aurora Fine Arts is currently undergoing scheduled maintenance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return <MaintenanceClient />;
}
