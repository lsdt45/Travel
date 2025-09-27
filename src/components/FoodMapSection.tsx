import { MapPin, Star, Clock, Phone, Utensils, Award, Heart } from 'lucide-react';

interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  priceRange: string;
  signature: string[];
  description: string;
  location: string;
  phone?: string;
  openTime: string;
  specialties: string[];
  tips: string[];
  imagePrompt: string;
  recommended: boolean;
}

const restaurantsData: Restaurant[] = [
  {
    id: 'yide-guandian',
    name: '怡得观滇餐厅',
    category: '云南菜',
    rating: 4.6,
    priceRange: '人均80-100元',
    signature: ['汽锅鸡', '摩登粑粑', '洱海鲫鱼'],
    description: '20多年老店，品尝正宗昆明味道，餐厅就在滇池边，用餐后可散步欣赏滇池夜景。',
    location: '滇池路海埂大坝附近',
    openTime: '11:00-21:00',
    specialties: ['汽锅鸡（招牌菜）', '摩登粑粑', '洱海鲫鱼', '云南小炒'],
    tips: ['餐厅就在滇池边，用餐后可散步', '汽锅鸡需提前预订', '晚餐时段人较多'],
    imagePrompt: 'Traditional Yunnan restaurant with steaming hot pot chicken, lakeside dining atmosphere, elegant interior with lake view',
    recommended: true
  },
  {
    id: 'airu-chun',
    name: '蔼若春',
    category: '云南菜',
    rating: 4.7,
    priceRange: '人均80-120元',
    signature: ['汽锅鸡（含松茸）', '松露松茸', '包浆豆腐'],
    description: '百年老店，最云南的汽锅鸡，传承经典云南风味，是品尝正宗云南菜的首选。',
    location: '金马碧鸡坊附近',
    openTime: '10:30-21:30',
    specialties: ['汽锅鸡（含松茸）', '松露松茸', '包浆豆腐', '宜良烧麻鸭'],
    tips: ['餐后可步行至金马碧鸡坊', '松茸汽锅鸡是招牌', '建议提前预约'],
    imagePrompt: 'Historic Yunnan restaurant with traditional steamed chicken in clay pot, mushroom dishes, classic Chinese dining ambiance',
    recommended: true
  },
  {
    id: 'qiaoxiangyuan',
    name: '桥香园过桥米线',
    category: '米线',
    rating: 4.4,
    priceRange: '人均30-50元',
    signature: ['经典过桥米线', '汽锅鸡'],
    description: '昆明老字号，传统过桥米线的代表，汤鲜味美，是体验云南米线文化的最佳选择。',
    location: '翠湖附近多家分店',
    openTime: '07:00-22:00',
    specialties: ['经典过桥米线', '砂锅米线', '汽锅鸡', '凉米线'],
    tips: ['多家分店可选择', '过桥米线制作有讲究', '价格实惠分量足'],
    imagePrompt: 'Traditional Yunnan rice noodle restaurant with steaming hot broth, fresh ingredients, authentic local dining experience',
    recommended: false
  },
  {
    id: 'jiaxinyuan',
    name: '建新园过桥米线',
    category: '米线',
    rating: 4.3,
    priceRange: '人均20-30元',
    signature: ['过桥米线', '凉米线'],
    description: '百年老字号米线店，传承正宗过桥米线制作工艺，是昆明人从小吃到大的味道。',
    location: '市区多家分店',
    openTime: '06:30-23:00',
    specialties: ['过桥米线', '凉米线', '豆花米线', '炸酱米线'],
    tips: ['价格便宜实惠', '24小时营业部分店', '本地人常去'],
    imagePrompt: 'Local rice noodle shop with authentic Yunnan crossing bridge noodles, busy local atmosphere, traditional preparation',
    recommended: false
  },
  {
    id: 'yijia-restaurant',
    name: '彝家特色餐厅',
    category: '彝族菜',
    rating: 4.5,
    priceRange: '人均50-80元',
    signature: ['清汤羊肉', '黄焖土鸡', '彝家腊肉拼盘'],
    description: '正宗彝族风味美食，圭山黑山羊清汤羊肉是招牌，体验少数民族饮食文化。',
    location: '石林县城内',
    openTime: '10:00-21:00',
    specialties: ['清汤羊肉（圭山黑山羊）', '黄焖土鸡', '彝家腊肉拼盘', '路南乳饼'],
    tips: ['石林游览时的用餐选择', '羊肉汤鲜美无膻味', '乳饼是当地特色'],
    imagePrompt: 'Ethnic Yi restaurant with traditional lamb soup, roasted chicken, authentic minority cuisine, rustic mountain atmosphere',
    recommended: false
  },
  {
    id: 'local-snacks',
    name: '昆明特色小食',
    category: '小食',
    rating: 4.2,
    priceRange: '人均15-25元',
    signature: ['烧饵块', '豆花米线', '凉粉'],
    description: '昆明街头巷尾的特色小食，包括烧饵块、豆花米线、凉粉等地道美味。',
    location: '各大街区小食摊',
    openTime: '全天',
    specialties: ['烧饵块', '豆花米线', '凉粉', '炸洋芋'],
    tips: ['街头小食要选择干净卫生的', '早餐时段最丰富', '价格便宜'],
    imagePrompt: 'Street food stalls with grilled rice cakes, tofu pudding noodles, local Kunming snacks, bustling street scene',
    recommended: false
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      ))}
      <span className="text-sm text-gray-600 ml-1">{rating}</span>
    </div>
  );
};

const RestaurantCard = ({ restaurant }: { restaurant: Restaurant }) => {
  const imageUrl = `https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(restaurant.imagePrompt)}&image_size=landscape_4_3`;
  
  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ${
      restaurant.recommended ? 'ring-2 ring-red-200' : ''
    }`}>
      {/* 推荐标签 */}
      {restaurant.recommended && (
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
            <Heart className="h-3 w-3 mr-1 fill-current" />
            强烈推荐
          </div>
        </div>
      )}
      
      {/* 餐厅图片 */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={restaurant.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
            {restaurant.category}
          </span>
        </div>
      </div>
      
      {/* 餐厅信息 */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900">{restaurant.name}</h3>
          <StarRating rating={restaurant.rating} />
        </div>
        
        <p className="text-gray-600 mb-4 leading-relaxed">{restaurant.description}</p>
        
        {/* 价格和营业时间 */}
        <div className="grid grid-cols-1 gap-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Utensils className="h-4 w-4 mr-2 text-orange-600" />
            <span>价格：{restaurant.priceRange}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-blue-600" />
            <span>营业时间：{restaurant.openTime}</span>
          </div>
        </div>
        
        {/* 招牌菜 */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
            <Award className="h-4 w-4 mr-1 text-yellow-600" />
            招牌菜品
          </h4>
          <div className="flex flex-wrap gap-2">
            {restaurant.signature.map((dish, index) => (
              <span
                key={index}
                className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full"
              >
                {dish}
              </span>
            ))}
          </div>
        </div>
        
        {/* 用餐提示 */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">💡 用餐提示</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {restaurant.tips.slice(0, 2).map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-500 mr-2 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* 位置信息 */}
        <div className="border-t pt-4">
          <div className="flex items-start text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-red-600 mt-0.5 flex-shrink-0" />
            <span>{restaurant.location}</span>
          </div>
          {restaurant.phone && (
            <div className="flex items-center text-sm text-gray-600 mt-2">
              <Phone className="h-4 w-4 mr-2 text-green-600" />
              <span>{restaurant.phone}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function FoodMapSection() {
  const recommendedRestaurants = restaurantsData.filter(r => r.recommended);
  const otherRestaurants = restaurantsData.filter(r => !r.recommended);
  
  return (
    <div className="space-y-8">
      {/* 美食统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{restaurantsData.length}</div>
          <div className="text-red-100">精选餐厅</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{recommendedRestaurants.length}</div>
          <div className="text-orange-100">强烈推荐</div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{new Set(restaurantsData.map(r => r.category)).size}</div>
          <div className="text-yellow-100">美食类型</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{(restaurantsData.reduce((sum, r) => sum + r.rating, 0) / restaurantsData.length).toFixed(1)}</div>
          <div className="text-green-100">平均评分</div>
        </div>
      </div>
      
      {/* 强烈推荐餐厅 */}
      {recommendedRestaurants.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Heart className="h-6 w-6 text-red-500 mr-2 fill-current" />
            <h3 className="text-2xl font-bold text-gray-900">强烈推荐</h3>
            <span className="ml-3 bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">
              必尝美食
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendedRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      )}
      
      {/* 其他推荐餐厅 */}
      {otherRestaurants.length > 0 && (
        <div>
          <div className="flex items-center mb-6">
            <Utensils className="h-6 w-6 text-gray-600 mr-2" />
            <h3 className="text-2xl font-bold text-gray-900">更多选择</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}