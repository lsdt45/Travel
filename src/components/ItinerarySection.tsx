import { Clock, MapPin, Camera, Utensils, Car, Ticket } from 'lucide-react';

interface Activity {
  time: string;
  title: string;
  duration?: string;
  description: string;
  highlights?: string[];
  tips?: string[];
  cost?: string;
  type: 'transport' | 'attraction' | 'meal' | 'accommodation' | 'activity';
}

interface DayItinerary {
  day: number;
  date: string;
  theme: string;
  activities: Activity[];
  totalCost?: string;
}

const itineraryData: DayItinerary[] = [
  {
    day: 1,
    date: '10月3日',
    theme: '滇池核心景区初体验',
    activities: [
      {
        time: '00:55',
        title: '抵达昆明长水机场',
        description: '在出站口取车，前往酒店办理入住',
        type: 'transport'
      },
      {
        time: '08:00',
        title: '早餐时光',
        description: '酒店内或附近餐厅享用早餐',
        type: 'meal'
      },
      {
        time: '09:30',
        title: '海埂大坝',
        duration: '1.5小时',
        description: '滇池最佳观景平台，近距离观赏滇池风光',
        highlights: ['滇池全景', '西山"睡美人"', '红嘴鸥观赏'],
        tips: ['需提前通过"游云南"APP预约', '早晨光线柔和适合拍照'],
        cost: '免费',
        type: 'attraction'
      },
      {
        time: '11:30',
        title: '云南民族村',
        duration: '3.5小时',
        description: '展示25个云南少数民族文化，体验各民族风情',
        highlights: ['民族团结广场歌舞表演', '傣族香茅草烤鱼', '彝族锅贴乳饼'],
        tips: ['演出时间：10:00、15:00各一场'],
        cost: '成人票90元',
        type: 'attraction'
      },
      {
        time: '15:30',
        title: '西山风景区',
        duration: '2.5小时',
        description: '登龙门俯瞰滇池全景，体验"苍崖万丈，绿水千寻"的壮美',
        highlights: ['龙门石窟', '凌虚阁', '小石林', '滇池全景'],
        tips: ['通过"游云南"APP提前预约', '每小时限流1000人'],
        cost: '龙门景区30元',
        type: 'attraction'
      },
      {
        time: '18:30',
        title: '怡得观滇餐厅',
        duration: '1.5小时',
        description: '20多年老店，品尝正宗昆明味道',
        highlights: ['汽锅鸡（招牌菜）', '摩登粑粑', '洱海鲫鱼'],
        tips: ['餐厅就在滇池边，用餐后可散步欣赏滇池夜景'],
        cost: '人均80-100元',
        type: 'meal'
      }
    ]
  },
  {
    day: 2,
    date: '10月4日',
    theme: '石林奇观探秘',
    activities: [
      {
        time: '07:00',
        title: '早餐',
        description: '酒店内享用早餐',
        type: 'meal'
      },
      {
        time: '07:30',
        title: '前往石林',
        description: '自驾前往石林风景区，车程约1.5小时',
        type: 'transport'
      },
      {
        time: '09:00',
        title: '石林风景区',
        duration: '6小时',
        description: '游览大石林、小石林、步哨山等五个片区',
        highlights: ['"石林胜景"', '"千钧一发"', '"阿诗玛"化身石', '情人谷', '红军长征石刻'],
        tips: ['建议购买观光车票25元', '景区较大需合理安排时间'],
        cost: '门票130元/人',
        type: 'attraction'
      },
      {
        time: '12:30',
        title: '彝家特色午餐',
        duration: '1小时',
        description: '品尝正宗彝族风味美食',
        highlights: ['清汤羊肉（圭山黑山羊）', '黄焖土鸡', '彝家腊肉拼盘', '路南乳饼'],
        cost: '人均50-80元',
        type: 'meal'
      },
      {
        time: '15:30',
        title: '返回昆明',
        description: '结束石林游览，返回昆明市区',
        type: 'transport'
      },
      {
        time: '18:30',
        title: '蔼若春晚餐',
        duration: '1.5小时',
        description: '百年老店，最云南的汽锅鸡',
        highlights: ['汽锅鸡（含松茸）', '松露松茸', '包浆豆腐', '宜良烧麻鸭'],
        tips: ['餐后可步行至金马碧鸡坊欣赏夜景'],
        cost: '人均80-120元',
        type: 'meal'
      }
    ]
  },
  {
    day: 3,
    date: '10月5日',
    theme: '文化休闲之旅',
    activities: [
      {
        time: '08:00',
        title: '早餐',
        description: '酒店内享用早餐',
        type: 'meal'
      },
      {
        time: '09:30',
        title: '翠湖公园',
        duration: '1.5小时',
        description: '昆明"城市名片"，湖光树影，环境优美',
        highlights: ['聂耳纪念馆', '红嘴鸥观赏（冬季）', '环湖漫步'],
        tips: ['免费开放，6:00-24:00'],
        cost: '免费',
        type: 'attraction'
      },
      {
        time: '11:15',
        title: '云南大学',
        duration: '1.25小时',
        description: '百年名校，建筑风格独特，银杏大道秋季最美',
        highlights: ['会泽院', '至公堂', '银杏道'],
        tips: ['需提前通过官网预约'],
        cost: '免费',
        type: 'attraction'
      },
      {
        time: '12:30',
        title: '桥香园过桥米线',
        duration: '1小时',
        description: '昆明老字号，传统过桥米线',
        highlights: ['经典过桥米线', '汽锅鸡'],
        cost: '人均30-50元',
        type: 'meal'
      },
      {
        time: '14:30',
        title: '金马碧鸡坊',
        duration: '1.5小时',
        description: '昆明地标建筑，"金碧交辉"奇观',
        highlights: ['南屏步行街', '昆明老街', '特产购物'],
        tips: ['夜景19:00-22:00最美'],
        cost: '免费',
        type: 'attraction'
      },
      {
        time: '17:00',
        title: '古滇名城',
        duration: '1.5小时',
        description: '大型综合旅游度假区，湖景壮阔',
        highlights: ['古滇湿地公园', '艺海大码头', '古滇博物馆'],
        tips: ['可根据兴趣选择1-2个项目体验'],
        type: 'attraction'
      },
      {
        time: '18:30',
        title: '建新园过桥米线',
        duration: '1小时',
        description: '百年老字号米线店',
        cost: '人均20-30元',
        type: 'meal'
      }
    ]
  },
  {
    day: 4,
    date: '10月6日',
    theme: '轻松返程',
    activities: [
      {
        time: '04:30',
        title: '起床洗漱',
        description: '准备退房返程',
        type: 'activity'
      },
      {
        time: '05:00',
        title: '早餐',
        description: '酒店内或打包早餐',
        type: 'meal'
      },
      {
        time: '05:30',
        title: '前往机场',
        description: '退房，前往机场，车程约40分钟',
        type: 'transport'
      },
      {
        time: '06:10',
        title: '机场手续',
        description: '办理还车和值机手续',
        type: 'activity'
      },
      {
        time: '07:20',
        title: '登机返程',
        description: '结束愉快的昆明之旅',
        type: 'transport'
      }
    ]
  }
];

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'transport':
      return <Car className="h-5 w-5" />;
    case 'attraction':
      return <Camera className="h-5 w-5" />;
    case 'meal':
      return <Utensils className="h-5 w-5" />;
    case 'accommodation':
      return <MapPin className="h-5 w-5" />;
    default:
      return <Clock className="h-5 w-5" />;
  }
};

const getActivityColor = (type: Activity['type']) => {
  switch (type) {
    case 'transport':
      return 'bg-blue-50 border-blue-200 text-blue-700';
    case 'attraction':
      return 'bg-green-50 border-green-200 text-green-700';
    case 'meal':
      return 'bg-orange-50 border-orange-200 text-orange-700';
    case 'accommodation':
      return 'bg-purple-50 border-purple-200 text-purple-700';
    default:
      return 'bg-gray-50 border-gray-200 text-gray-700';
  }
};

export default function ItinerarySection() {
  return (
    <div className="space-y-8">
      {itineraryData.map((day) => (
        <div key={day.day} className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* 日期标题 */}
          <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-1">第{day.day}天</h3>
                <p className="text-blue-100 text-lg">{day.date} · {day.theme}</p>
              </div>
              <div className="text-right">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-sm font-medium">{day.activities.length} 个活动</span>
                </div>
              </div>
            </div>
          </div>

          {/* 活动时间线 */}
          <div className="p-6">
            <div className="relative">
              {/* 时间线 */}
              <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              
              <div className="space-y-6">
                {day.activities.map((activity, index) => (
                  <div key={index} className="relative flex items-start space-x-4">
                    {/* 时间 */}
                    <div className="flex-shrink-0 w-12 text-right">
                      <span className="text-sm font-medium text-gray-600">{activity.time}</span>
                    </div>
                    
                    {/* 时间线节点 */}
                    <div className="flex-shrink-0 relative">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${getActivityColor(activity.type)}`}>
                        {getActivityIcon(activity.type)}
                      </div>
                    </div>
                    
                    {/* 活动内容 */}
                    <div className="flex-1 min-w-0">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">{activity.title}</h4>
                          {activity.duration && (
                            <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded">
                              <Clock className="inline h-3 w-3 mr-1" />
                              {activity.duration}
                            </span>
                          )}
                        </div>
                        
                        <p className="text-gray-700 mb-3">{activity.description}</p>
                        
                        {activity.highlights && activity.highlights.length > 0 && (
                          <div className="mb-3">
                            <h5 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
                              <Camera className="h-4 w-4 mr-1" />
                              精彩亮点
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {activity.highlights.map((highlight, idx) => (
                                <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {activity.tips && activity.tips.length > 0 && (
                          <div className="mb-3">
                            <h5 className="text-sm font-medium text-gray-900 mb-2">💡 温馨提示</h5>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {activity.tips.map((tip, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="text-yellow-500 mr-1">•</span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        
                        {activity.cost && (
                          <div className="flex items-center text-sm">
                            <Ticket className="h-4 w-4 text-green-600 mr-1" />
                            <span className="text-green-600 font-medium">{activity.cost}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}