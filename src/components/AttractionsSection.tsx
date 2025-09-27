import { MapPin, Clock, Star, Camera, Info } from 'lucide-react';

interface Attraction {
  id: string;
  name: string;
  category: string;
  rating: number;
  duration: string;
  ticketPrice: string;
  description: string;
  highlights: string[];
  tips: string[];
  location: string;
  openTime: string;
  imagePrompt: string;
  bestTime: string;
}

const attractionsData: Attraction[] = [
  {
    id: 'haigeng-dam',
    name: '海埂大坝',
    category: '自然风光',
    rating: 4.6,
    duration: '1-2小时',
    ticketPrice: '免费',
    description: '滇池最佳观景平台，可近距离观赏滇池风光，远眺西山"睡美人"，是昆明必游景点之一。',
    highlights: ['滇池全景观赏', '西山睡美人景观', '红嘴鸥观鸟', '湖滨漫步'],
    tips: ['需提前通过"游云南"APP预约', '早晨光线柔和适合拍照', '冬季可观赏红嘴鸥'],
    location: '昆明市西山区滇池路1318号',
    openTime: '全天开放',
    imagePrompt: 'Beautiful Dianchi Lake dam with panoramic lake view, mountains in background, seagulls flying, sunset golden hour, peaceful lakeside scenery',
    bestTime: '早晨或傍晚'
  },
  {
    id: 'ethnic-village',
    name: '云南民族村',
    category: '文化体验',
    rating: 4.4,
    duration: '3-4小时',
    ticketPrice: '成人票90元',
    description: '展示云南25个少数民族文化的大型主题公园，可体验各民族风情，观看精彩的民族歌舞表演。',
    highlights: ['25个民族村寨', '民族歌舞表演', '传统手工艺', '特色民族美食'],
    tips: ['演出时间：10:00、15:00各一场', '建议穿舒适的步行鞋', '可品尝各民族特色小食'],
    location: '昆明市西山区滇池路1310号',
    openTime: '08:30-17:00',
    imagePrompt: 'Colorful ethnic village with traditional architecture, people in ethnic costumes performing dances, vibrant cultural displays, festive atmosphere',
    bestTime: '上午或下午'
  },
  {
    id: 'western-hills',
    name: '西山风景区',
    category: '自然风光',
    rating: 4.5,
    duration: '2-3小时',
    ticketPrice: '龙门景区30元',
    description: '登龙门俯瞰滇池全景，体验"苍崖万丈，绿水千寻"的壮美景色，是昆明著名的风景名胜区。',
    highlights: ['龙门石窟', '凌虚阁', '小石林', '滇池全景'],
    tips: ['通过"游云南"APP提前预约', '每小时限流1000人', '建议乘坐索道上山'],
    location: '昆明市西山区西山公园',
    openTime: '08:00-18:30',
    imagePrompt: 'Majestic Western Hills with ancient stone carvings, panoramic view of Dianchi Lake, dramatic cliffs and pavilions, misty mountain scenery',
    bestTime: '下午或傍晚'
  },
  {
    id: 'stone-forest',
    name: '石林风景区',
    category: '地质奇观',
    rating: 4.7,
    duration: '5-6小时',
    ticketPrice: '门票130元/人',
    description: '世界自然遗产，以喀斯特地貌著称的石林奇观，包含大石林、小石林等多个景区。',
    highlights: ['石林胜景', '千钧一发', '阿诗玛化身石', '情人谷'],
    tips: ['建议购买观光车票25元', '景区较大需合理安排时间', '穿舒适的登山鞋'],
    location: '昆明市石林彝族自治县石林中路延长线',
    openTime: '07:00-18:00',
    imagePrompt: 'Spectacular stone forest with towering limestone pillars, winding paths through rock formations, dramatic geological landscape, blue sky',
    bestTime: '全天'
  },
  {
    id: 'cuihu-park',
    name: '翠湖公园',
    category: '城市公园',
    rating: 4.3,
    duration: '1-2小时',
    ticketPrice: '免费',
    description: '昆明"城市名片"，湖光树影，环境优美，是市民休闲和游客观光的热门场所。',
    highlights: ['聂耳纪念馆', '红嘴鸥观赏', '环湖漫步', '荷花池'],
    tips: ['免费开放，6:00-24:00', '冬季可观赏红嘴鸥', '适合晨练和散步'],
    location: '昆明市五华区翠湖南路67号',
    openTime: '06:00-24:00',
    imagePrompt: 'Peaceful Cuihu Park with lake reflections, willow trees, traditional Chinese pavilions, people feeding seagulls, serene urban oasis',
    bestTime: '早晨或傍晚'
  },
  {
    id: 'yunnan-university',
    name: '云南大学',
    category: '文化教育',
    rating: 4.4,
    duration: '1-2小时',
    ticketPrice: '免费',
    description: '百年名校，建筑风格独特，银杏大道秋季最美，是感受学术氛围的好去处。',
    highlights: ['会泽院', '至公堂', '银杏大道', '校园建筑'],
    tips: ['需提前通过官网预约', '秋季银杏叶最美', '保持安静尊重校园环境'],
    location: '昆明市五华区翠湖北路2号',
    openTime: '需预约参观',
    imagePrompt: 'Historic university campus with traditional Chinese architecture, golden ginkgo trees lining pathways, students walking, academic atmosphere',
    bestTime: '秋季（10-11月）'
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

const AttractionCard = ({ attraction }: { attraction: Attraction }) => {
  const imageUrl = `https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(attraction.imagePrompt)}&image_size=landscape_4_3`;
  
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* 景点图片 */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={attraction.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {attraction.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
            {attraction.ticketPrice}
          </span>
        </div>
      </div>
      
      {/* 景点信息 */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900">{attraction.name}</h3>
          <StarRating rating={attraction.rating} />
        </div>
        
        <p className="text-gray-600 mb-4 leading-relaxed">{attraction.description}</p>
        
        {/* 基本信息 */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-blue-600" />
            <span>游览时长：{attraction.duration}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-red-600" />
            <span>最佳时间：{attraction.bestTime}</span>
          </div>
        </div>
        
        {/* 精彩亮点 */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
            <Camera className="h-4 w-4 mr-1 text-green-600" />
            精彩亮点
          </h4>
          <div className="flex flex-wrap gap-2">
            {attraction.highlights.map((highlight, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
        
        {/* 游览提示 */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
            <Info className="h-4 w-4 mr-1 text-orange-600" />
            游览提示
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {attraction.tips.slice(0, 2).map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-500 mr-2 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* 位置和开放时间 */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex items-start text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-red-600 mt-0.5 flex-shrink-0" />
            <span>{attraction.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-blue-600" />
            <span>开放时间：{attraction.openTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AttractionsSection() {
  return (
    <div className="space-y-8">
      {/* 景点概览统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{attractionsData.length}</div>
          <div className="text-blue-100">精选景点</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{attractionsData.filter(a => a.ticketPrice === '免费').length}</div>
          <div className="text-green-100">免费景点</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{new Set(attractionsData.map(a => a.category)).size}</div>
          <div className="text-purple-100">景点类型</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">{(attractionsData.reduce((sum, a) => sum + a.rating, 0) / attractionsData.length).toFixed(1)}</div>
          <div className="text-orange-100">平均评分</div>
        </div>
      </div>
      
      {/* 景点卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {attractionsData.map((attraction) => (
          <AttractionCard key={attraction.id} attraction={attraction} />
        ))}
      </div>
    </div>
  );
}