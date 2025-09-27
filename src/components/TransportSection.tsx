import { Car, Plane, MapPin, Clock, AlertTriangle, Navigation, Fuel, ParkingCircle } from 'lucide-react';

interface TransportInfo {
  id: string;
  type: 'flight' | 'car' | 'parking' | 'public';
  title: string;
  description: string;
  details: string[];
  tips: string[];
  cost?: string;
  duration?: string;
  icon: React.ReactNode;
}

const transportData: TransportInfo[] = [
  {
    id: 'flight-arrival',
    type: 'flight',
    title: '航班抵达',
    description: '昆明长水国际机场是云南省的主要航空枢纽',
    details: [
      '抵达时间：00:55（第1天）',
      '返程时间：07:20（第4天）',
      '机场位置：距市区约28公里',
      '交通便利，多种方式可达市区'
    ],
    tips: [
      '提前2小时到达机场办理手续',
      '可选择机场大巴、出租车或网约车',
      '机场有24小时服务设施'
    ],
    duration: '约40分钟到市区',
    icon: <Plane className="h-6 w-6" />
  },
  {
    id: 'car-rental',
    type: 'car',
    title: '租车自驾',
    description: '推荐租车自驾游览，行程更加自由灵活',
    details: [
      '取车地点：昆明长水机场出站口',
      '还车地点：机场还车点',
      '租车时长：4天3晚',
      '车型建议：紧凑型或中型轿车'
    ],
    tips: [
      '提前预订可享受优惠价格',
      '检查车辆状况和保险',
      '熟悉当地交通规则',
      '准备好驾驶证和信用卡'
    ],
    cost: '约200-400元/天',
    icon: <Car className="h-6 w-6" />
  },
  {
    id: 'driving-routes',
    type: 'car',
    title: '主要行车路线',
    description: '昆明市区及周边景点的主要驾驶路线',
    details: [
      '机场→市区：机场高速→二环快速→目的地（约40分钟）',
      '市区→石林：昆石高速→石林出口（约1.5小时）',
      '市区→滇池：滇池路→海埂大坝（约30分钟）',
      '市区→西山：西山公路→龙门景区（约45分钟）'
    ],
    tips: [
      '避开早晚高峰时段（7-9点，17-19点）',
      '石林路线较远，建议早出发',
      '滇池周边节假日车流量大',
      '使用导航软件实时规划路线'
    ],
    icon: <Navigation className="h-6 w-6" />
  },
  {
    id: 'parking-info',
    type: 'parking',
    title: '停车指南',
    description: '各景点和餐厅的停车信息及收费标准',
    details: [
      '海埂大坝：免费停车场，位置充足',
      '云南民族村：收费停车场，10元/次',
      '西山风景区：收费停车场，15元/次',
      '石林风景区：大型停车场，20元/次'
    ],
    tips: [
      '节假日建议早到，避免停车位紧张',
      '部分景区提供免费接驳车服务',
      '市区停车多为计时收费',
      '注意停车场营业时间'
    ],
    icon: <ParkingCircle className="h-6 w-6" />
  },
  {
    id: 'fuel-stations',
    type: 'car',
    title: '加油站分布',
    description: '主要路线沿途加油站信息',
    details: [
      '机场高速：中石油、中石化多个站点',
      '昆石高速：服务区加油站（呈贡、石林）',
      '市区：加油站密集，24小时营业较多',
      '滇池周边：西山路、滇池路沿线'
    ],
    tips: [
      '出发前检查油量，及时加油',
      '高速服务区油价略高',
      '使用加油APP可享受优惠',
      '保留加油小票作为报销凭证'
    ],
    cost: '92号汽油约7.5元/升',
    icon: <Fuel className="h-6 w-6" />
  },
  {
    id: 'public-transport',
    type: 'public',
    title: '公共交通',
    description: '昆明市内公共交通选择',
    details: [
      '地铁：1、2、3、4、6号线覆盖主要区域',
      '公交：线路密集，可达各主要景点',
      '出租车：起步价8元，夜间加收费用',
      '网约车：滴滴、高德等平台服务'
    ],
    tips: [
      '地铁是最便捷的市内交通方式',
      '使用"昆明地铁"APP购票更方便',
      '公交车支持移动支付',
      '打车高峰期可能需要等待'
    ],
    cost: '地铁2-7元，公交1-2元',
    icon: <Navigation className="h-6 w-6" />
  }
];

const getTypeColor = (type: TransportInfo['type']) => {
  switch (type) {
    case 'flight':
      return 'bg-blue-50 border-blue-200 text-blue-700';
    case 'car':
      return 'bg-green-50 border-green-200 text-green-700';
    case 'parking':
      return 'bg-purple-50 border-purple-200 text-purple-700';
    case 'public':
      return 'bg-orange-50 border-orange-200 text-orange-700';
    default:
      return 'bg-gray-50 border-gray-200 text-gray-700';
  }
};

const getTypeLabel = (type: TransportInfo['type']) => {
  switch (type) {
    case 'flight':
      return '航空交通';
    case 'car':
      return '自驾出行';
    case 'parking':
      return '停车信息';
    case 'public':
      return '公共交通';
    default:
      return '其他';
  }
};

const TransportCard = ({ transport }: { transport: TransportInfo }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      {/* 标题区域 */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-full ${getTypeColor(transport.type)}`}>
            {transport.icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{transport.title}</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(transport.type)}`}>
              {getTypeLabel(transport.type)}
            </span>
          </div>
        </div>
        {transport.duration && (
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              {transport.duration}
            </div>
          </div>
        )}
      </div>
      
      <p className="text-gray-600 mb-4 leading-relaxed">{transport.description}</p>
      
      {/* 详细信息 */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <MapPin className="h-4 w-4 mr-1 text-blue-600" />
          详细信息
        </h4>
        <ul className="space-y-2">
          {transport.details.map((detail, index) => (
            <li key={index} className="flex items-start text-sm text-gray-700">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* 实用提示 */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <AlertTriangle className="h-4 w-4 mr-1 text-orange-600" />
          实用提示
        </h4>
        <ul className="space-y-2">
          {transport.tips.map((tip, index) => (
            <li key={index} className="flex items-start text-sm text-gray-600">
              <span className="text-orange-500 mr-2 mt-1">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* 费用信息 */}
      {transport.cost && (
        <div className="border-t pt-4">
          <div className="flex items-center text-sm">
            <span className="text-gray-600 mr-2">参考费用：</span>
            <span className="text-green-600 font-medium">{transport.cost}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function TransportSection() {
  const flightInfo = transportData.filter(t => t.type === 'flight');
  const carInfo = transportData.filter(t => t.type === 'car');
  const parkingInfo = transportData.filter(t => t.type === 'parking');
  const publicInfo = transportData.filter(t => t.type === 'public');
  
  return (
    <div className="space-y-8">
      {/* 交通概览 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl text-center">
          <Plane className="h-8 w-8 mx-auto mb-2" />
          <div className="text-lg font-bold">航空交通</div>
          <div className="text-blue-100 text-sm">长水机场</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl text-center">
          <Car className="h-8 w-8 mx-auto mb-2" />
          <div className="text-lg font-bold">自驾出行</div>
          <div className="text-green-100 text-sm">租车推荐</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl text-center">
          <ParkingCircle className="h-8 w-8 mx-auto mb-2" />
          <div className="text-lg font-bold">停车服务</div>
          <div className="text-purple-100 text-sm">各景点停车</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-xl text-center">
          <Navigation className="h-8 w-8 mx-auto mb-2" />
          <div className="text-lg font-bold">公共交通</div>
          <div className="text-orange-100 text-sm">地铁公交</div>
        </div>
      </div>
      
      {/* 航空交通 */}
      {flightInfo.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Plane className="h-6 w-6 text-blue-600 mr-2" />
            航空交通
          </h3>
          <div className="grid grid-cols-1 gap-6">
            {flightInfo.map((transport) => (
              <TransportCard key={transport.id} transport={transport} />
            ))}
          </div>
        </div>
      )}
      
      {/* 自驾出行 */}
      {carInfo.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Car className="h-6 w-6 text-green-600 mr-2" />
            自驾出行
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {carInfo.map((transport) => (
              <TransportCard key={transport.id} transport={transport} />
            ))}
          </div>
        </div>
      )}
      
      {/* 停车信息 */}
      {parkingInfo.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <ParkingCircle className="h-6 w-6 text-purple-600 mr-2" />
            停车指南
          </h3>
          <div className="grid grid-cols-1 gap-6">
            {parkingInfo.map((transport) => (
              <TransportCard key={transport.id} transport={transport} />
            ))}
          </div>
        </div>
      )}
      
      {/* 公共交通 */}
      {publicInfo.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Navigation className="h-6 w-6 text-orange-600 mr-2" />
            公共交通
          </h3>
          <div className="grid grid-cols-1 gap-6">
            {publicInfo.map((transport) => (
              <TransportCard key={transport.id} transport={transport} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}