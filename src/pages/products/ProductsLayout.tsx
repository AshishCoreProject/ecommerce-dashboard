import { Outlet } from "react-router-dom";

const ProductsLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl px-4 py-4">
        <Outlet /> {/* child routes render here */}
      </div>
    </div>
  );
};

export default ProductsLayout;
