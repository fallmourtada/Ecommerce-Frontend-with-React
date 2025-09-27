import React from 'react';
import { BarChart2, CreditCard, Users, Star } from 'react-feather';

const Dashboard = () => {
  return (
    <div className="p-6 flex-grow overflow-y-auto">
      <div className="flex flex-wrap gap-5">
        {/* Statistic Cards */}
        <div className="w-full lg:w-[calc(25%-1rem)] bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-blue-100">Ventes aujourd'hui</h3>
            <div className="p-2 bg-white/20 rounded-lg">
              <BarChart2 size={20} className="text-white" />
            </div>
          </div>
          <div className="flex items-baseline">
            <span className="text-3xl font-bold">2,854</span>
            <span className="ml-2 text-sm font-medium bg-green-500/20 text-green-200 px-1.5 py-0.5 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              +12.5%
            </span>
          </div>
          <div className="mt-1 text-blue-200 text-sm">Comparé à hier</div>
        </div>
        
        <div className="w-full lg:w-[calc(25%-1rem)] bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-purple-100">Revenu total</h3>
            <div className="p-2 bg-white/20 rounded-lg">
              <CreditCard size={20} className="text-white" />
            </div>
          </div>
          <div className="flex items-baseline">
            <span className="text-3xl font-bold">8,942€</span>
            <span className="ml-2 text-sm font-medium bg-green-500/20 text-green-200 px-1.5 py-0.5 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              +8.2%
            </span>
          </div>
          <div className="mt-1 text-purple-200 text-sm">Comparé au mois dernier</div>
        </div>
        
        <div className="w-full lg:w-[calc(25%-1rem)] bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-amber-100">Clients actifs</h3>
            <div className="p-2 bg-white/20 rounded-lg">
              <Users size={20} className="text-white" />
            </div>
          </div>
          <div className="flex items-baseline">
            <span className="text-3xl font-bold">573</span>
            <span className="ml-2 text-sm font-medium bg-green-500/20 text-green-200 px-1.5 py-0.5 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              +4.3%
            </span>
          </div>
          <div className="mt-1 text-amber-200 text-sm">Comparé à la semaine dernière</div>
        </div>
        
        <div className="w-full lg:w-[calc(25%-1rem)] bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-emerald-100">Taux de conversion</h3>
            <div className="p-2 bg-white/20 rounded-lg">
              <Star size={20} className="text-white" />
            </div>
          </div>
          <div className="flex items-baseline">
            <span className="text-3xl font-bold">3.2%</span>
            <span className="ml-2 text-sm font-medium bg-red-500/20 text-red-200 px-1.5 py-0.5 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              -1.8%
            </span>
          </div>
          <div className="mt-1 text-emerald-200 text-sm">Comparé à la semaine dernière</div>
        </div>
        
        {/* Main Dashboard Content */}
        <div className="w-full mt-2">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Bienvenue sur votre tableau de bord</h2>
            <p className="text-gray-600">
              Explorez les fonctionnalités et données de votre boutique e-commerce. Utilisez la barre latérale pour accéder à tous vos outils de gestion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
