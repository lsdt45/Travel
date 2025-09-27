import { Cloud, Sun, CloudRain, Wind, Thermometer, Umbrella, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

interface WeatherInfo {
  day: number;
  date: string;
  weather: string;
  temperature: string;
  humidity: string;
  wind: string;
  suggestion: string;
  icon: React.ReactNode;
  color: string;
}

interface TipItem {
  id: string;
  category: 'safety' | 'health' | 'culture' | 'shopping' | 'general';
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
  icon: React.ReactNode;
}

const weatherData: WeatherInfo[] = [
  {
    day: 1,
    date: '第1天',
    weather: '多云转晴',
    temperature: '8°C - 22°C',
    humidity: '65%',
    wind: '微风 2级',
    suggestion: '天气舒适，适合户外活动，建议穿薄外套',
    icon: <Sun className="h-6 w-6" />,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    day: 2,
    date: '第2天',
    weather: '晴转多云',
    temperature: '10°C - 24°C',
    humidity: '60%',
    wind: '微风 1-2级',
    suggestion: '天气良好，适合游览石林，注意防晒',
    icon: <Cloud className="h-6 w-6" />,
    color: 'from-blue-400 to-blue-600'
  },
  {
    day: 3,
    date: '第3天',
    weather: '多云',
    temperature: '12°C - 25°C',
    humidity: '70%',
    wind: '微风 2级',
    suggestion: '云量较多，温度适宜，适合滇池游览',
    icon: <Cloud className="h-6 w-6" />,
    color: 'from-gray-400 to-gray-600'
  },
  {
    day: 4,
    date: '第4天',
    weather: '小雨转多云',
    temperature: '9°C - 20°C',
    humidity: '80%',
    wind: '微风 2-3级',
    suggestion: '可能有小雨，建议携带雨具，注意保暖',
    icon: <CloudRain className="h-6 w-6" />,
    color: 'from-blue-500 to-indigo-600'
  }
];

const tipsData: TipItem[] = [
  {
    id: 'altitude-sickness',
    category: 'health',
    title: '高原反应预防',
    content: '昆明海拔约1892米，部分游客可能出现轻微高原反应。建议多喝水，避免剧烈运动，充分休息。如有不适及时就医。',
    priority: 'high',
    icon: <Thermometer className="h-5 w-5" />
  },
  {
    id: 'uv-protection',
    category: 'health',
    title: '紫外线防护',
    content: '昆明紫外线较强，即使阴天也要注意防晒。建议使用SPF30+防晒霜，佩戴太阳镜和遮阳帽。',
    priority: 'high',
    icon: <Sun className="h-5 w-5" />
  },
  {
    id: 'weather-changes',
    category: 'general',
    title: '天气变化',
    content: '昆明天气变化较快，"一天四季"现象明显。建议携带薄外套和雨具，根据天气及时增减衣物。',
    priority: 'medium',
    icon: <Wind className="h-5 w-5" />
  },
  {
    id: 'food-safety',
    category: 'health',
    title: '饮食安全',
    content: '尝试当地美食时注意卫生，选择人气旺的餐厅。避免生冷食物，多喝温开水。如有肠胃不适准备常用药物。',
    priority: 'medium',
    icon: <AlertTriangle className="h-5 w-5" />
  },
  {
    id: 'cultural-respect',
    category: 'culture',
    title: '文化尊重',
    content: '云南是多民族聚居地，参观民族村寨时要尊重当地风俗习惯，不随意拍照，特别是对当地居民。',
    priority: 'medium',
    icon: <Info className="h-5 w-5" />
  },
  {
    id: 'shopping-tips',
    category: 'shopping',
    title: '购物建议',
    content: '购买特产时要货比三家，注意辨别真伪。翡翠、银饰等贵重物品建议到正规商店购买，保留购物凭证。',
    priority: 'medium',
    icon: <CheckCircle className="h-5 w-5" />
  },
  {
    id: 'transportation-safety',
    category: 'safety',
    title: '交通安全',
    content: '自驾时注意山路行车安全，保持车距。石林路段较远，注意休息避免疲劳驾驶。遵守交通规则，系好安全带。',
    priority: 'high',
    icon: <AlertTriangle className="h-5 w-5" />
  },
  {
    id: 'emergency-contacts',
    category: 'safety',
    title: '紧急联系方式',
    content: '保存重要电话：报警110、急救120、旅游投诉0871-64608315。建议购买旅游保险，保障出行安全。',
    priority: 'high',
    icon: <AlertTriangle className="h-5 w-5" />
  },
  {
    id: 'money-matters',
    category: 'general',
    title: '现金准备',
    content: '虽然移动支付普及，但建议准备适量现金。部分景区、小摊可能只接受现金，停车费用也多为现金支付。',
    priority: 'low',
    icon: <Info className="h-5 w-5" />
  }
];

const getCategoryInfo = (category: TipItem['category']) => {
  switch (category) {
    case 'safety':
      return { label: '安全提醒', color: 'bg-red-50 border-red-200 text-red-700', bgColor: 'bg-red-500' };
    case 'health':
      return { label: '健康建议', color: 'bg-green-50 border-green-200 text-green-700', bgColor: 'bg-green-500' };
    case 'culture':
      return { label: '文化礼仪', color: 'bg-purple-50 border-purple-200 text-purple-700', bgColor: 'bg-purple-500' };
    case 'shopping':
      return { label: '购物指南', color: 'bg-blue-50 border-blue-200 text-blue-700', bgColor: 'bg-blue-500' };
    case 'general':
      return { label: '一般提醒', color: 'bg-gray-50 border-gray-200 text-gray-700', bgColor: 'bg-gray-500' };
    default:
      return { label: '其他', color: 'bg-gray-50 border-gray-200 text-gray-700', bgColor: 'bg-gray-500' };
  }
};

const getPriorityIcon = (priority: TipItem['priority']) => {
  switch (priority) {
    case 'high':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'medium':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    case 'low':
      return <Info className="h-4 w-4 text-blue-500" />;
    default:
      return <Info className="h-4 w-4 text-gray-500" />;
  }
};

const WeatherCard = ({ weather }: { weather: WeatherInfo }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className={`bg-gradient-to-r ${weather.color} text-white p-4 rounded-xl mb-4`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">{weather.date}</h3>
            <p className="text-sm opacity-90">{weather.weather}</p>
          </div>
          <div className="text-right">
            {weather.icon}
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center">
            <Thermometer className="h-4 w-4 mr-1" />
            温度
          </span>
          <span className="font-medium text-gray-900">{weather.temperature}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center">
            <Cloud className="h-4 w-4 mr-1" />
            湿度
          </span>
          <span className="font-medium text-gray-900">{weather.humidity}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center">
            <Wind className="h-4 w-4 mr-1" />
            风力
          </span>
          <span className="font-medium text-gray-900">{weather.wind}</span>
        </div>
        
        <div className="border-t pt-3 mt-3">
          <p className="text-sm text-gray-700 leading-relaxed">
            <span className="font-medium text-blue-600">建议：</span>
            {weather.suggestion}
          </p>
        </div>
      </div>
    </div>
  );
};

const TipCard = ({ tip }: { tip: TipItem }) => {
  const categoryInfo = getCategoryInfo(tip.category);
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-full ${categoryInfo.bgColor} text-white`}>
            {tip.icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{tip.title}</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${categoryInfo.color}`}>
              {categoryInfo.label}
            </span>
          </div>
        </div>
        <div className="flex items-center">
          {getPriorityIcon(tip.priority)}
        </div>
      </div>
      
      <p className="text-gray-700 leading-relaxed">{tip.content}</p>
    </div>
  );
};

export default function WeatherTipsSection() {
  const highPriorityTips = tipsData.filter(tip => tip.priority === 'high');
  const mediumPriorityTips = tipsData.filter(tip => tip.priority === 'medium');
  const lowPriorityTips = tipsData.filter(tip => tip.priority === 'low');
  
  return (
    <div className="space-y-12">
      {/* 天气预报 */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Cloud className="h-6 w-6 text-blue-600 mr-2" />
          4天天气预报
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {weatherData.map((weather) => (
            <WeatherCard key={weather.day} weather={weather} />
          ))}
        </div>
      </div>
      
      {/* 重要提醒 */}
      {highPriorityTips.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
            重要提醒
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highPriorityTips.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        </div>
      )}
      
      {/* 实用建议 */}
      {mediumPriorityTips.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Info className="h-6 w-6 text-blue-600 mr-2" />
            实用建议
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediumPriorityTips.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        </div>
      )}
      
      {/* 其他提醒 */}
      {lowPriorityTips.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
            其他提醒
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lowPriorityTips.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        </div>
      )}
      
      {/* 紧急联系方式 */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center">
          <AlertTriangle className="h-6 w-6 mr-2" />
          紧急联系方式
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">110</div>
            <div className="text-sm text-gray-700">报警电话</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">120</div>
            <div className="text-sm text-gray-700">急救电话</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-red-600">0871-64608315</div>
            <div className="text-sm text-gray-700">旅游投诉</div>
          </div>
        </div>
      </div>
    </div>
  );
}