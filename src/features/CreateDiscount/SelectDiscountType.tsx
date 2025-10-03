import React from 'react';
import { Tag, Gift, Truck, Package2, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SelectDiscountTypeProps{
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

const SelectDiscountType = ({isModalOpen, setIsModalOpen}: SelectDiscountTypeProps) => {
  const navigate = useNavigate();
  const discountTypes = [
    {
      icon: <Tag size={18} />,
      title: 'Amount off products',
      description: 'Discount specific products or collections of products',
      selected: false,
    },
    {
      icon: <Gift size={18} />,
      title: 'Buy X get Y',
      description: 'Discount specific products or collections of products',
      selected: false,
    },
    {
      
      icon: <Package2 size={18} />,
      title: 'Amount off order',
      description: 'Discount the total order amount',
      selected: true,
    },
    {
      icon: <Truck size={18} />,
      title: 'Free shipping',
      description: 'Offer free shipping on an order',
      selected: false,
    },
  ];
  const handleRoute = (title:String) => {
    if(title == "Amount off products") navigate("new")
    return null;
  }

  return (
    <div className="fixed bg-black/30 inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Select discount type</h3>
          <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* List of options */}
        <div className="divide-y divide-gray-200">
          {discountTypes.map((item, index) => (
            <button onClick={() => handleRoute(item.title)}
              key={index}
              className={`w-full flex items-start p-4 hover:bg-gray-50 transition ${
                item.selected ? 'bg-gray-100' : ''
              }`}
            >
              <div className="flex-shrink-0 mr-3 mt-0.5">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
              <div className="flex-shrink-0 ml-2">
               <ChevronRight size={18}/>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button onClick={()=> setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectDiscountType;