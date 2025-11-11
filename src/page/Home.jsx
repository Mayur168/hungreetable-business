


// import React, { useState, useEffect } from 'react';
// import { FaQrcode, FaUtensils, FaClipboardList, FaBox, FaBuilding, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
// import { MdRestaurantMenu } from 'react-icons/md';
// import Logo from '../assets/img/logo.png'; 

// const Header = () => {
//   const [isSticky, setIsSticky] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsSticky(window.pageYOffset > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 bg-white shadow-sm z-[9999] transition-shadow duration-300 ${isSticky ? "shadow-md" : ""}`}
//     >
//       <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo - Left */}
//           <div className="flex-shrink-0 flex items-center">
//             <a href="/" className="flex items-center text-xl font-semibold">
//               <img src={Logo} alt="Hungree Table Logo" className="h-10 mr-2" />
//             </a>
//           </div>

//           {/* Desktop Menu - Center/Right */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#home" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium">Home</a>
//             <a href="#features" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium">Features</a>
//             <a href="#benefits" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium">Benefits</a>
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-white hover:text-amber-600 focus:outline-none focus:text-amber-600"
//             >
//               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Menu Dropdown */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             <a href="#home" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium">Home</a>
//             <a href="#features" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium">Features</a>
//             <a href="#benefits" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium">Benefits</a>
//             <a
//               href="/get-started"
//               className="bg-amber-600 text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-amber-700 mt-2 mx-3"
//             >
//               Get Started
//             </a>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// const Hero = () => (
//   <div className="relative isolate px-6 pt-10 lg:px-8 bg-gray-900" id='home'>
//     <div
//       aria-hidden="true"
//       className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
//     >
//       <div
//         style={{
//           clipPath:
//             'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//         }}
//         className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
//       ></div>
//     </div>
//     <div className="mx-auto max-w-5xl py-20 ">
//       <div className="hidden sm:mb-8 sm:flex sm:justify-center">

//       </div>
//       <div className="text-center">
//         <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
//           Revolutionize Dining with Hungree Table
//         </h1>
//         <p className="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
//           Hungree Table is a comprehensive digital ordering and ERP solution tailored for restaurants and hotels. Streamline operations and enhance guest experiences with QR code-based ordering and robust backend management.
//         </p>
//         <div className="mt-10 flex items-center justify-center gap-x-6">
//           <a
//             href="#features"
//             className="rounded-md bg-brown px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown"
//           >
//             Explore Features
//           </a>
//         </div>
//       </div>
//     </div>
//     <div
//       aria-hidden="true"
//       className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
//     >
//       <div
//         style={{
//           clipPath:
//             'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//         }}
//         className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
//       ></div>
//     </div>
//   </div>
// );

// const FeatureCard = ({ icon: Icon, title, description }) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div
//       className={`bg-white p-6 rounded-lg shadow-md text-center transform transition-all ease-in-out hover:scale-105 duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//         }`}
//     >
//       <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
//       <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// const Features = () => {
//   const features = [
//     {
//       icon: FaQrcode,
//       title: "QR Code-Based Ordering",
//       description: "Contactless, table-specific QR codes allow guests to view digital menus, customize orders, and send them directly to the kitchen without staff involvement."
//     },
//     {
//       icon: MdRestaurantMenu,
//       title: "Menu & Product Management",
//       description: "Dynamic menu updates, item availability toggling, category-based sorting, add-ons, and special promotions."
//     },
//     {
//       icon: FaClipboardList,
//       title: "Order Tracking",
//       description: "Real-time order status updates for customers and internal tracking for kitchen and service staff (KOT - Kitchen Order Tickets)."
//     },
//     {
//       icon: FaBox,
//       title: "Inventory Management",
//       description: "Automated stock updates based on orders, low-stock alerts, multi-location stock control, and supplier management."
//     },
//     {
//       icon: FaBuilding,
//       title: "Branch Management",
//       description: "Centralized control of multiple branches with role-based access, branch-wise analytics, and synchronization of menu and pricing."
//     },
//     {
//       icon: FaMoneyBillWave,
//       title: "Billing & Payment Integration",
//       description: "Digital invoices, split-bill options, GST calculation, and integration with UPI, wallets, and payment gateways."
//     },
//     {
//       icon: FaChartLine,
//       title: "ERP & Reports",
//       description: "Comprehensive dashboard for sales, customer feedback, inventory usage, and employee productivity. Exportable reports for accounting and strategy."
//     }
//   ];

//   return (
//     <section id="features" className="py-12 bg-gray-50">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Key Features</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => (
//             <FeatureCard
//               key={index}
//               icon={feature.icon}
//               title={feature.title}
//               description={feature.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const BenefitCard = ({ icon: Icon, title, description }) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div
//       className={`bg-white p-6 rounded-lg shadow-md text-center transform  transition-all ease-in-out hover:scale-105 duration-500  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//         }`}
//     >

//       <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
//       <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// const Benefits = () => {
//   const benefits = [
//     {
//       icon: FaUtensils,
//       title: "Enhanced Guest Experience",
//       description: "Faster, contactless service improves customer satisfaction."
//     },
//     {
//       icon: FaClipboardList,
//       title: "Streamlined Operations",
//       description: "Reduces human error and optimizes kitchen workflows."
//     },
//     {
//       icon: FaBuilding,
//       title: "Staff Efficiency",
//       description: "Reduces dependency on service staff for order taking."
//     },
//     {
//       icon: FaChartLine,
//       title: "Real-Time Insights",
//       description: "Provides business analytics for better decision-making."
//     },
//     {
//       icon: FaBox,
//       title: "Multi-Branch Control",
//       description: "Centralized management for restaurant or hotel chains."
//     }
//   ];

//   return (
//     <section id="benefits" className="relative isolate p-6 pt-14 lg:px-8 bg-gray-900">
//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
//       >
//         <div
//           style={{
//             clipPath:
//               'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//           }}
//           className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
//         ></div>
//       </div>
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-semibold text-white text-center mb-8">Benefits</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {benefits.map((benefit, index) => (
//             <BenefitCard
//               key={index}
//               icon={benefit.icon}
//               title={benefit.title}
//               description={benefit.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const IdealFor = () => (
//   <section className="py-12 bg-gray-50">
//     <div className="container mx-auto px-4 text-center">
//       <h2 className="text-3xl font-semibold text-gray-800 mb-4">Ideal For</h2>
//       <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//         Restaurants, cafés, hotel dining services, food courts, cloud kitchens, and multi-branch hospitality chains.
//       </p>
//     </div>
//   </section>
// );

// const Footer = () => (
//   <footer className="bg-amber-800 text-white py-6">
//     <div className="container mx-auto px-4">
//       <div className="flex flex-col md:flex-row justify-between items-center">
//         <div className="mb-4 md:mb-0">
//           <p>&copy; 2025 Hungree Table. All rights reserved.</p>
//         </div>

//       </div>
//     </div>
//   </footer>
// );

// const HungreeTable = () => (
//   <div className="pt-16"> {/* Add padding-top to account for fixed navbar */}
//     <Header />
//     <Hero />
//     <Features />
//     <Benefits />
//     <IdealFor />
//     <Footer />
//   </div>
// );

// export default HungreeTable;

// import React, { useState, useEffect } from 'react';
// import { FaQrcode, FaUtensils, FaClipboardList, FaBox, FaBuilding, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
// import { MdRestaurantMenu } from 'react-icons/md';
// import Logo from '../assets/img/logo.png'; 

// const Header = () => {
//   const [isSticky, setIsSticky] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsSticky(window.pageYOffset > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 bg-white shadow-sm z-[9999] transition-shadow duration-300 ${isSticky ? "shadow-md" : ""}`}
//     >
//       <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo - Left */}
//           <div className="flex-shrink-0 flex items-center">
//             <a href="/" className="flex items-center text-xl font-semibold text-gray-900 hover:text-amber-600 transition-colors">
//               <img src={Logo} alt="Hungree Table Logo" className="h-10 mr-2" />
//             </a>
//           </div>

//           {/* Desktop Menu - Center/Right */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#home" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium transition-colors">Home</a>
//             <a href="#features" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium transition-colors">Features</a>
//             <a href="#benefits" className="text-gray-700 hover:text-amber-600 px-3 py-2 text-sm font-medium transition-colors">Benefits</a>
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-gray-700 hover:text-amber-600 focus:outline-none focus:text-amber-600 transition-colors bg-transparent"
//             >
//               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Menu Dropdown */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             <a href="#home" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium transition-colors">Home</a>
//             <a href="#features" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium transition-colors">Features</a>
//             <a href="#benefits" className="text-gray-700 hover:text-amber-600 block px-3 py-2 text-base font-medium transition-colors">Benefits</a>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// const Hero = () => (
//   <div className="relative isolate px-6 pt-10 lg:px-8 bg-gray-900" id='home'>
//     <div
//       aria-hidden="true"
//       className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
//     >
//       <div
//         style={{
//           clipPath:
//             'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//         }}
//         className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
//       ></div>
//     </div>
//     <div className="mx-auto max-w-5xl py-20 ">
//       <div className="hidden sm:mb-8 sm:flex sm:justify-center">

//       </div>
//       <div className="text-center">
//         <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
//           Revolutionize Dining with Hungree Table
//         </h1>
//         <p className="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
//           Hungree Table is a comprehensive digital ordering and ERP solution tailored for restaurants and hotels. Streamline operations and enhance guest experiences with QR code-based ordering and robust backend management.
//         </p>
//         <div className="mt-10 flex items-center justify-center gap-x-6">
//           <a
//             href="#features"
//             className="rounded-full bg-brown px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown  hover:text-white"
//           >
//             Explore Features
//           </a>
//         </div>
//       </div>
//     </div>
//     <div
//       aria-hidden="true"
//       className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
//     >
//       <div
//         style={{
//           clipPath:
//             'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//         }}
//         className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
//       ></div>
//     </div>
//   </div>
// );

// const FeatureCard = ({ icon: Icon, title, description }) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div
//       className={`bg-white p-6 rounded-lg shadow-md text-center transform transition-all ease-in-out hover:scale-105 duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//         }`}
//     >
//       <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
//       <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// const Features = () => {
//   const features = [
//     {
//       icon: FaQrcode,
//       title: "QR Code-Based Ordering",
//       description: "Contactless, table-specific QR codes allow guests to view digital menus, customize orders, and send them directly to the kitchen without staff involvement."
//     },
//     {
//       icon: MdRestaurantMenu,
//       title: "Menu & Product Management",
//       description: "Dynamic menu updates, item availability toggling, category-based sorting, add-ons, and special promotions."
//     },
//     {
//       icon: FaClipboardList,
//       title: "Order Tracking",
//       description: "Real-time order status updates for customers and internal tracking for kitchen and service staff (KOT - Kitchen Order Tickets)."
//     },
//     {
//       icon: FaBox,
//       title: "Inventory Management",
//       description: "Automated stock updates based on orders, low-stock alerts, multi-location stock control, and supplier management."
//     },
//     {
//       icon: FaBuilding,
//       title: "Branch Management",
//       description: "Centralized control of multiple branches with role-based access, branch-wise analytics, and synchronization of menu and pricing."
//     },
//     {
//       icon: FaMoneyBillWave,
//       title: "Billing & Payment Integration",
//       description: "Digital invoices, split-bill options, GST calculation, and integration with UPI, wallets, and payment gateways."
//     },
//     {
//       icon: FaChartLine,
//       title: "ERP & Reports",
//       description: "Comprehensive dashboard for sales, customer feedback, inventory usage, and employee productivity. Exportable reports for accounting and strategy."
//     }
//   ];

//   return (
//     <section id="features" className="py-12 bg-gray-50">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Key Features</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => (
//             <FeatureCard
//               key={index}
//               icon={feature.icon}
//               title={feature.title}
//               description={feature.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const BenefitCard = ({ icon: Icon, title, description }) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div
//       className={`bg-white p-6 rounded-lg shadow-md text-center transform  transition-all ease-in-out hover:scale-105 duration-500  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//         }`}
//     >

//       <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
//       <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// const Benefits = () => {
//   const benefits = [
//     {
//       icon: FaUtensils,
//       title: "Enhanced Guest Experience",
//       description: "Faster, contactless service improves customer satisfaction."
//     },
//     {
//       icon: FaClipboardList,
//       title: "Streamlined Operations",
//       description: "Reduces human error and optimizes kitchen workflows."
//     },
//     {
//       icon: FaBuilding,
//       title: "Staff Efficiency",
//       description: "Reduces dependency on service staff for order taking."
//     },
//     {
//       icon: FaChartLine,
//       title: "Real-Time Insights",
//       description: "Provides business analytics for better decision-making."
//     },
//     {
//       icon: FaBox,
//       title: "Multi-Branch Control",
//       description: "Centralized management for restaurant or hotel chains."
//     }
//   ];

//   return (
//     <section id="benefits" className="relative isolate p-6 pt-14 lg:px-8 bg-gray-900">
//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
//       >
//         <div
//           style={{
//             clipPath:
//               'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
//           }}
//           className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
//         ></div>
//       </div>
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-semibold text-white text-center mb-8">Benefits</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {benefits.map((benefit, index) => (
//             <BenefitCard
//               key={index}
//               icon={benefit.icon}
//               title={benefit.title}
//               description={benefit.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const IdealFor = () => (
//   <section className="py-12 bg-gray-50">
//     <div className="container mx-auto px-4 text-center">
//       <h2 className="text-3xl font-semibold text-gray-800 mb-4">Ideal For</h2>
//       <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//         Restaurants, cafés, hotel dining services, food courts, cloud kitchens, and multi-branch hospitality chains.
//       </p>
//     </div>
//   </section>
// );

// const Footer = () => (
//   <footer className="bg-amber-800 text-white py-2">
//     <div className="container mx-auto px-4">
//       <div className="flex flex-col md:flex-row justify-between items-center">
//         <div className="mb-4 md:mb-0">
//           <p>&copy; 2025 Hungree Table. All rights reserved.</p>
//         </div>

//       </div>
//     </div>
//   </footer>
// );

// const HungreeTable = () => (
//   <div className="pt-16"> {/* Add padding-top to account for fixed navbar */}
//     <Header />
//     <Hero />
//     <Features />
//     <Benefits />
//     <IdealFor />
//     <Footer />
//   </div>
// );

// export default HungreeTable;


import React, { useState, useEffect } from 'react';
import { FaQrcode, FaUtensils, FaClipboardList, FaBox, FaBuilding, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
import { MdRestaurantMenu } from 'react-icons/md';
import Logo from '../assets/img/logo.png'; 

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Enable smooth scrolling globally
    document.documentElement.style.scrollBehavior = 'smooth';

    const handleScroll = () => {
      setIsSticky(window.pageYOffset > 20);

      // Update active section based on scroll position
      const sections = ['home', 'features', 'benefits'];
      let current = 'home';
      const scrollPosition = window.pageYOffset + 100; // Offset for header height

      sections.forEach(section => {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPosition) {
          current = section;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  const NavLink = ({ href, children, className = '' }) => (
    <a
      href={href}
      onClick={closeMobileMenu}
      className={`px-3 py-2 text-sm font-medium transition-colors ${activeSection === href.slice(1) ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600' } ${className}`}
    >
      {children}
    </a>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-white shadow-sm z-[9999] transition-shadow duration-300 ${isSticky ? "shadow-md" : ""}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Left */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="flex items-center text-xl font-semibold text-gray-900 hover:text-amber-600 transition-colors">
              <img src={Logo} alt="Hungree Table Logo" className="h-10 mr-2" />
            </a>
          </div>

          {/* Desktop Menu - Center/Right */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#benefits">Benefits</NavLink>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600 focus:outline-none focus:text-amber-600 transition-colors bg-transparent"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink href="#home" className="block text-base">Home</NavLink>
            <NavLink href="#features" className="block text-base">Features</NavLink>
            <NavLink href="#benefits" className="block text-base">Benefits</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <div className="relative isolate px-6 pt-10 lg:px-8 bg-gray-900" id='home'>
    <div
      aria-hidden="true"
      className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
    >
      <div
        style={{
          clipPath:
            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
        }}
        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
      ></div>
    </div>
    <div className="mx-auto max-w-5xl py-20 ">
      <div className="hidden sm:mb-8 sm:flex sm:justify-center">

      </div>
      <div className="text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
          Revolutionize Dining with Hungree Table
        </h1>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
          Hungree Table is a comprehensive digital ordering and ERP solution tailored for restaurants and hotels. Streamline operations and enhance guest experiences with QR code-based ordering and robust backend management.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="#features"
            className="rounded-full bg-brown px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown  hover:text-white"
          >
            Explore Features
          </a>
        </div>
      </div>
    </div>
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
    >
      <div
        style={{
          clipPath:
            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
        }}
        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
      ></div>
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`bg-white p-6 rounded-lg shadow-md text-center transform transition-all ease-in-out hover:scale-105 duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
    >
      <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: FaQrcode,
      title: "QR Code-Based Ordering",
      description: "Contactless, table-specific QR codes allow guests to view digital menus, customize orders, and send them directly to the kitchen without staff involvement."
    },
    {
      icon: MdRestaurantMenu,
      title: "Menu & Product Management",
      description: "Dynamic menu updates, item availability toggling, category-based sorting, add-ons, and special promotions."
    },
    {
      icon: FaClipboardList,
      title: "Order Tracking",
      description: "Real-time order status updates for customers and internal tracking for kitchen and service staff (KOT - Kitchen Order Tickets)."
    },
    {
      icon: FaBox,
      title: "Inventory Management",
      description: "Automated stock updates based on orders, low-stock alerts, multi-location stock control, and supplier management."
    },
    {
      icon: FaBuilding,
      title: "Branch Management",
      description: "Centralized control of multiple branches with role-based access, branch-wise analytics, and synchronization of menu and pricing."
    },
    {
      icon: FaMoneyBillWave,
      title: "Billing & Payment Integration",
      description: "Digital invoices, split-bill options, GST calculation, and integration with UPI, wallets, and payment gateways."
    },
    {
      icon: FaChartLine,
      title: "ERP & Reports",
      description: "Comprehensive dashboard for sales, customer feedback, inventory usage, and employee productivity. Exportable reports for accounting and strategy."
    }
  ];

  return (
    <section id="features" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const BenefitCard = ({ icon: Icon, title, description }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`bg-white p-6 rounded-lg shadow-md text-center transform  transition-all ease-in-out hover:scale-105 duration-500  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
    >

      <Icon className="w-12 h-12 mx-auto mb-4 text-amber-800" />
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Benefits = () => {
  const benefits = [
    {
      icon: FaUtensils,
      title: "Enhanced Guest Experience",
      description: "Faster, contactless service improves customer satisfaction."
    },
    {
      icon: FaClipboardList,
      title: "Streamlined Operations",
      description: "Reduces human error and optimizes kitchen workflows."
    },
    {
      icon: FaBuilding,
      title: "Staff Efficiency",
      description: "Reduces dependency on service staff for order taking."
    },
    {
      icon: FaChartLine,
      title: "Real-Time Insights",
      description: "Provides business analytics for better decision-making."
    },
    {
      icon: FaBox,
      title: "Multi-Branch Control",
      description: "Centralized management for restaurant or hotel chains."
    }
  ];

  return (
    <section id="benefits" className="relative isolate p-6 pt-14 lg:px-8 bg-gray-900">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6E3E00] to-[#BF771B] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        ></div>
      </div>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold text-white text-center mb-8">Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const IdealFor = () => (
  <section className="py-12 bg-gray-50">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl font-semibold text-gray-800 mb-4">Ideal For</h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Restaurants, cafés, hotel dining services, food courts, cloud kitchens, and multi-branch hospitality chains.
      </p>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-amber-800 text-white py-2">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p>&copy; 2025 Hungree Table. All rights reserved.</p>
        </div>

      </div>
    </div>
  </footer>
);

const HungreeTable = () => (
  <div className="pt-16"> {/* Add padding-top to account for fixed navbar */}
    <Header />
    <Hero />
    <Features />
    <Benefits />
    <IdealFor />
    <Footer />
  </div>
);

export default HungreeTable;