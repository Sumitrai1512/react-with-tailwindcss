import Navbar from "./Navbar";
import ResponsiveText from "./ResponsiveText";
import HoverImage from "./HoverImage";
import ResponsiveGrid from "./ResponsiveGrid";
import StyledTable from "./StyledTable";
import InputForm from "./InputForm";

export default function MiniPage() {
  return (
    <div className="space-y-8">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="text-center p-6">
        <ResponsiveText />
        <div className="flex justify-center mt-4">
          <HoverImage />
        </div>
      </section>

      {/* Features Section */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">Features</h2>
        <ResponsiveGrid />
      </section>

      {/* Table Section */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">User Table</h2>
        <StyledTable />
      </section>

      {/* Contact Form */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <InputForm />
      </section>
    </div>
  );
}
