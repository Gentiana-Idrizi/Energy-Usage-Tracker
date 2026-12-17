import { useState } from "react";
import DeviceBreakdown from "./components/dashboard/DeviceBreakdown";
import DeviceFilter from "./components/dashboard/DeviceFilter";
import ReadingForm from "./components/dashboard/ReadingForm";
import ReadingsTable from "./components/dashboard/ReadingsTable";
import StatsCards from "./components/dashboard/StatsCards";
import UsageChart from "./components/dashboard/UsageChart";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import PageHeader from "./components/layout/PageHeader";
import { useDashboardData } from "./hooks/useDashboardData";

export default function App() {
  const [selectedDevice, setSelectedDevice] = useState("");
  const { readings, devices, stats, daily, loading, error, addReading, deleteReading } =
    useDashboardData(selectedDevice);

  return (
    <>
      <Header />

      <main className="container-xl py-4 py-lg-5">
        <PageHeader
          title="Dashboard"
          description="Monitor and analyse daily energy consumption per device."
          actions={
            <DeviceFilter devices={devices} value={selectedDevice} onChange={setSelectedDevice} />
          }
        />

        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
            <i className="bi bi-wifi-off" /> {error}
          </div>
        )}

        <StatsCards stats={stats} loading={loading} />

        <div className="row g-3 g-lg-4">
          <div className="col-12 col-lg-8">
            <UsageChart data={daily} />
          </div>
          <div className="col-12 col-lg-4">
            <ReadingForm devices={devices} onAdd={addReading} />
          </div>
          <div className="col-12 col-xl-8">
            <ReadingsTable readings={readings} onDelete={deleteReading} />
          </div>
          <div className="col-12 col-xl-4">
            <DeviceBreakdown readings={readings} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
