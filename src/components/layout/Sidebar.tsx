import React, { useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, Home, Box, Tag, User, Target, Settings, BarChart, Globe, Store, BookImage, Plus, TicketPercent } from "lucide-react";
import { appRoutes, type AppRoute } from "../../routes";

const Sidebar = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(true);

  // Toggle expand/collapse for submenus
  const toggleMenu = (path: string) => {
    setOpenMenus((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  // Toggle sidebar expand/collapse
  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  // Define the AppRoute type with icons
  type AppRoute = {
    path: string;
    name: string;
    icon?: React.ReactNode;
    children?: AppRoute[];
  };

  // Map route names to their corresponding icons
  const getIconForRoute = (routeName: string) => {
    switch (routeName) {
      case 'Home':
        return <Home size={18} />;
      case 'Orders':
        return <Box size={18} />;
      case 'Products':
        return <Tag size={18} />;
      case 'Customers':
        return <User size={18} />;
      case 'Marketing':
        return <Target size={18} />;
      case 'Discounts':
        return <TicketPercent size={18} />;
      case 'Content':
        return <BookImage size={18}/>;
      case 'Markets':
        return <Globe size={18} />;
      case 'Analytics':
        return <BarChart size={18} />;
      case 'Online Store':
        return <Store size={18} />;
      case 'Add':
        return <Plus size={18} />;
      case 'Settings':
        return <Settings size={18} />;
      default:
        return null;
    }
  };

  // Sidebar item component
  const SidebarItem = ({ route }: { route: AppRoute }) => {
    const isActive = location.pathname.startsWith(route.path);
    const hasChildren = route.children && route.children.length > 0 &&  Array.isArray(route.children) &&
    route.children.some((child) => child.name);
    const isOpen = openMenus.includes(route.path);

    return (
      <li>
        <div
          onClick={() => hasChildren && toggleMenu(route.path)}
          className={`flex items-center justify-between cursor-pointer px-3 py-2 rounded-md transition-colors ${
            isActive 
              ? "bg-gray-100 text-gray-900" 
              : "hover:bg-gray-50 hover:text-gray-700"
          }`}
        >
          <Link to={route.path} className="flex items-center">
            <span className="text-lg mr-3">
              {getIconForRoute(route.name)}
            </span>
            {isExpanded && <span className="font-medium">{route.name}</span>}
          </Link>
          
          {hasChildren && isExpanded && (
            isOpen ? (
              <ChevronDown size={16} className="ml-2 text-gray-500" />
            ) : (
              <ChevronRight size={16} className="ml-2 text-gray-500" />
            )
          )}
        </div>

        {/* Submenu */}
        {hasChildren && isOpen && isExpanded && (
          <ul className="ml-8 mt-1 space-y-1">
            {route.children
              ?.filter((child) => child.name) // ✅ only show children with a name
              .map((child) => {
                const isChildActive = location.pathname.startsWith(
                  `${route.path}/${child.path}`
                );
                return (
                  <li key={child.path}>
                    <Link
                      to={`${route.path}/${child.path}`} // ✅ ensures nested URL works
                      className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                        isChildActive
                          ? "bg-gray-100 text-gray-900"
                          : "hover:bg-gray-50 hover:text-gray-700"
                      }`}
                    >
                      <span className="mr-3">{getIconForRoute(child.name!)}</span>
                      {child.name}
                    </Link>
                  </li>
                );
              })}
          </ul>
        )}

      </li>
    );
  };

  return (
    <aside className={`${isExpanded ? 'w-64' : 'w-20'} h-screen bg-gray-150 text-gray-900 flex flex-col transition-all duration-300`}>
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {isExpanded ? (
          <h1 className="text-xl font-bold">MyShop</h1>
        ) : (
          <h1 className="text-xl font-bold">M</h1>
        )}
        <button 
          onClick={toggleSidebar}
          className="p-1 rounded-md hover:bg-gray-200 transition-colors"
        >
          {isExpanded ? (
            <ChevronLeftIcon />
          ) : (
            <ChevronRightIcon />
          )}
        </button>
      </div>
      
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {appRoutes.map((route:any) => (
            <SidebarItem key={route.path} route={route} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

// Chevron Left Icon Component
const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

// Chevron Right Icon Component
const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default Sidebar;