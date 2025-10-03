import { Outlet } from "react-router-dom";

const MarketingLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl px-4 py-6">
        <Outlet /> {/* child routes render here */}
      </div>
    </div>
  );
};

export default MarketingLayout;
