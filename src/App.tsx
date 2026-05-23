import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Page Imports
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManageProducts from './pages/ManageProducts';
import ManageOrders from './pages/ManageOrders';

// Mini router switcher based on screen state context
function MainScaffoldSwitcher() {
  const { screen, navigateTo } = useApp();

  let activeView = <Home />;

  switch (screen) {
    case 'Home':
      activeView = <Home />;
      break;
    case 'Products':
      activeView = <ProductListing />;
      break;
    case 'ProductDetail':
      activeView = <ProductDetail />;
      break;
    case 'Cart':
      activeView = <Cart />;
      break;
    case 'Checkout':
      activeView = <Checkout />;
      break;
    case 'Success':
      activeView = <OrderSuccess />;
      break;
    case 'Login':
      activeView = <Login />;
      break;
    case 'Register':
      activeView = <Register />;
      break;
    case 'Profile':
      activeView = <UserDashboard />;
      break;
    case 'AdminDashboard':
      activeView = <AdminDashboard />;
      break;
    case 'ManageProducts':
      activeView = <ManageProducts />;
      break;
    case 'ManageOrders':
      activeView = <ManageOrders />;
      break;
    default:
      activeView = (
        <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="text-4xl font-black text-indigo-600">404</h1>
          <h2 className="text-xl font-bold">Requested Screen Not Found</h2>
          <p className="text-xs text-gray-400">The state tracker routed to an unresolved scene view.</p>
          <button 
            onClick={() => navigateTo('Home')} 
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs"
          >
            Back to Home Base
          </button>
        </div>
      );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-250">
      
      {/* Navigation header */}
      <Navbar />

      {/* Main content page area */}
      <main className="flex-grow">
        {activeView}
      </main>

      {/* Structured Footer */}
      <Footer />

      {/* Active dynamically managed toast alerts */}
      <Toast />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainScaffoldSwitcher />
    </AppProvider>
  );
}
