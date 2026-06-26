import DashboardFooter from "./dashboardFooter";
import DashboardHeader from "./dashboardHeader";

export default function DashboardLayout({ children }) {
  return (
    <div>
      <DashboardHeader />
      {children}
      <DashboardFooter />
    </div>
  );
}
