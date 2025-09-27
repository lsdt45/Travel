import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Utensils, Car, AlertTriangle, Menu, X, Cloud } from 'lucide-react';
import ItinerarySection from '../components/ItinerarySection';
import AttractionsSection from '../components/AttractionsSection';
import FoodMapSection from '../components/FoodMapSection';
import TransportSection from '../components/TransportSection';
import WeatherTipsSection from '../components/WeatherTipsSection';

export default function Home() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'overview', label: '行程概览', icon: Calendar },
    { id: 'itinerary', label: '详细行程', icon: MapPin },
    { id: 'attractions', label: '精选景点', icon: MapPin },
    { id: 'food', label: '美食地图', icon: Utensils },
    { id: 'transport', label: '交通指南', icon: Car },
    { id: 'weather', label: '天气提醒', icon: Cloud },
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">昆明旅游计划</h1>
            </div>
            
            {/* 桌面导航 */}
            <div className="hidden md:flex space-x-8">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 移动端菜单按钮 */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* 移动端导航菜单 */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* 英雄区域 */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="relative">
            <img
              src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Beautiful%20panoramic%20view%20of%20Kunming%20Dianchi%20Lake%20with%20Western%20Hills%20in%20background%2C%20golden%20sunset%2C%20serene%20water%20reflection%2C%20traditional%20Chinese%20architecture%2C%20peaceful%20atmosphere&image_size=landscape_16_9"
              alt="昆明滇池风光"
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-black/30 rounded-2xl flex items-center justify-center">
              <div className="text-white text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  昆明四日游
                </h2>
                <p className="text-lg sm:text-xl mb-6">
                  2025年10月3日-6日 · 滇池风光 · 石林奇观
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm sm:text-base">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Cloud className="inline h-4 w-4 mr-1" />
                    11-22℃
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    4天3晚
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Car className="inline h-4 w-4 mr-1" />
                    自驾游
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* 行程概览 */}
        <section id="overview" className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Calendar className="h-8 w-8 text-blue-600 mr-3" />
              行程概览
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                <h4 className="font-semibold text-blue-900 mb-2">第一天</h4>
                <p className="text-blue-700 text-sm">滇池核心景区初体验</p>
                <p className="text-blue-600 text-xs mt-1">海埂大坝 · 民族村 · 西山</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                <h4 className="font-semibold text-green-900 mb-2">第二天</h4>
                <p className="text-green-700 text-sm">石林奇观探秘</p>
                <p className="text-green-600 text-xs mt-1">石林风景区 · 彝族文化</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                <h4 className="font-semibold text-purple-900 mb-2">第三天</h4>
                <p className="text-purple-700 text-sm">文化休闲之旅</p>
                <p className="text-purple-600 text-xs mt-1">翠湖公园 · 云南大学 · 古滇名城</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                <h4 className="font-semibold text-orange-900 mb-2">第四天</h4>
                <p className="text-orange-700 text-sm">轻松返程</p>
                <p className="text-orange-600 text-xs mt-1">07:20 航班返程</p>
              </div>
            </div>
          </div>
        </section>

        {/* 占位符区域 - 后续会被具体组件替换 */}
        <section id="itinerary" className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <MapPin className="h-8 w-8 text-green-600 mr-3" />
              详细行程
            </h3>
            <ItinerarySection />
          </div>
        </section>

        <section id="attractions" className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <MapPin className="h-8 w-8 text-green-600 mr-3" />
              精选景点
            </h3>
            <AttractionsSection />
          </div>
        </section>

        <section id="food" className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Utensils className="h-8 w-8 text-red-600 mr-3" />
              美食地图
            </h3>
            <FoodMapSection />
          </div>
        </section>

        <section id="transport" className="mb-16">
           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
             <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
               <Car className="h-8 w-8 text-blue-600 mr-3" />
               交通指南
             </h3>
             <TransportSection />
           </div>
         </section>

         <section id="weather" className="mb-16">
           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
             <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center">
               <AlertTriangle className="h-8 w-8 text-yellow-600 mr-3" />
               天气 &amp; 注意事项
             </h3>
             <WeatherTipsSection />
           </div>
         </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            昆明四日游计划 · 2025年10月3日-6日 · 愿你旅途愉快
          </p>
        </div>
      </footer>
    </div>
  );
}