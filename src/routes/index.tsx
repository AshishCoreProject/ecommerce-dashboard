import type { RouteObject } from "react-router-dom";
import Home from "../pages/home/Home";
import Orders from "../pages/orders/Orders";
import Products from "../pages/products/Products";
import Collections from "../pages/products/Collections";
import Inventory from "../pages/products/Inventory";
import Customers from "../pages/customers/Customers";
import Marketing from "../pages/marketing/Marketing.tsx";
import Discounts from "../pages/discounts/Discounts";
import Content from "../pages/content/Content";
import Markets from "../pages/markets/Markets.tsx";
import Analytics from "../pages/analytics/Analytics";
import OnlineStore from "../pages/store/OnlineStore";
import Settings from "../pages/settings/Settings";
import type { JSX } from "react";
import ProductsLayout from "../pages/products/ProductsLayout";
import OrdersLayout from "../pages/orders/OrdersLayout";
import DraftOrder from "../pages/orders/DraftOrder";
import AbandonedCheckouts from "../pages/orders/AbandonedCheckouts";
import AddProducts from "../features/AddProducts";
import AddCollection from "../features/AddCollections";
import CreateOrders from "../features/CreateOrders/index.tsx";
import CustomersLayout from "../pages/customers/CustomersLayout.tsx";
import Segments from "../pages/customers/Segments.tsx";
import NewCustomer from "../features/NewCustomer/index.tsx";
import Campaigns from "../pages/marketing/Campaigns.tsx";
import Attribution from "../pages/marketing/Attribution.tsx";
import Automations from "../pages/marketing/Automations.tsx";
import CreateCampaigns from "../features/CreateCampaigns/index.tsx";
import MarketingLayout from "../pages/marketing/MarketingLayout.tsx";
import DiscountsLayout from "../pages/discounts/DiscountsLayout.tsx";
import CreateDiscount from "../features/CreateDiscount/index.tsx";
import ContentLayout from "../pages/content/ContentLayout.tsx";
import MarketsLayout from "../pages/markets/MarketsLayout.tsx";
import AnalyticsLayout from "../pages/analytics/AnalyticsLayout.tsx";
import OnlineStoreLayout from "../pages/store/OnlineStoreLayout.tsx";
import NewMarket from "../features/NewMarket/index.tsx";
import Catalogs from "../pages/markets/Catalogs.tsx";
import NewCatalog from "../features/NewCatalogs/index.tsx";
import Reports from "../pages/analytics/Reports.tsx";

export type AppRoute = {
  index?: boolean;       // for index routes
  path?: string;         // optional, since index routes don’t have it
  name?: string;         // optional, since index routes don’t have it
  element: JSX.Element;
  children?: AppRoute[];
};

export const appRoutes: AppRoute[] = [

  { path: "/", name: "Home", element: <Home /> },

  { path: "/orders",
    name: "Orders", element: <OrdersLayout />,
    children: [
      { index: true, element: <Orders/> }, 
      { path: "draft_order", name: "Drafts", element: <DraftOrder /> },
        { path: "draft_order/new", element: <CreateOrders /> }, // 👈 sibling, not nested

      { path: "checkouts", name: "Abandoned checkouts", element: < AbandonedCheckouts/> },
    ]
  },

  { path: "/products",
    name: "Products",
    element: <ProductsLayout />,
    children: [
      { index: true, element: <Products /> }, 
      { path: "collections", name: "Collections", element: <Collections /> }, 
        { path: "collections/new", element: <AddCollection  /> }, // 👈 sibling, not nested
      { path: "inventory", name: "Inventory", element: <Inventory /> },
      { path: "addnew", element: <AddProducts /> },   
    ],
  },

  { path: "/customers",
    name: "Customers",
    element: <CustomersLayout />,
    children: [
      {index : true, element: <Customers/>},
      {path: "segments", name: "Segments", element: <Segments/>},
      {path:"new", element: <NewCustomer/>},
    ]
  },
  { path: "/marketing", 
    name: "Marketing",
    element: <MarketingLayout />,
    children: [
      {index : true, element: <Marketing/>},
      {path: "campaigns", name: "Campaigns", element:<Campaigns/>},
      {path: "attribution", name: "Attribution", element: <Attribution/>},
      {path: "automation", name: "Automations", element: <Automations/>},
      {path: "campaigns/new", element: <CreateCampaigns/>},
    ]
  },
  { path: "/discounts",
    name: "Discounts",
    element: <DiscountsLayout/>,
    children: [
      {index: true, element: <Discounts/>},
      {path: "new", element: <CreateDiscount/>}
  ]},

  { path: "/content",
    name: "Content",
    element: <ContentLayout />,
    children: [
      {index: true, element: <Content/>}
    ]
   },

  { path: "/markets",
    name: "Markets",
    element: <MarketsLayout />,
    children: [
      {index: true, element:<Markets/>},
      {path: "catalogs", name: "Catalogs", element: <Catalogs/>},
      {path:"new", element: <NewMarket/>},
      {path:"catalogs/new", element: <NewCatalog/>}
  ]},

  { path: "/analytics",
    name: "Analytics",
    element: <AnalyticsLayout />,
    children: [
      {index: true, element: <Analytics/>},
      {path: "reports", name: "Reports", element: <Reports/>},
      // {path:"live",name: "Live View", element:<LiveView/>}
  ]},

  { path: "/store",
    name: "Online Store",
    element: < OnlineStoreLayout/>,
    children: 
      [{index: true, element: <OnlineStore/>}

  ]},

  { path: "/settings", name: "Settings", element: <Settings /> },
];
