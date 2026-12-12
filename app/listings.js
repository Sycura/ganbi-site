// محلات حوش عيسى المبدئية.
// verified: false = لسه مندوب جنبي مزارهوش. أول ما المحل يتزار ويتأكد منه، خلّيها true.
// service = الـ slug بتاع الخدمة في data.js

export const listings = [
  // سباك
  { id: 'safwat-asool', service: 'plumber', name: 'صفوت عسول', trade: 'سباكة', phone: '01007370580', addr: 'حوش عيسى', verified: false },
  // كهربائي
  { id: 'mahmoud-elsherbiny', service: 'electrician', name: 'محمود الشربيني', trade: 'كهربائي', phone: '01080580024', addr: 'حوش عيسى', verified: false },
  // ميكانيكي
  { id: 'shell-adel', service: 'mechanic', name: 'مركز شل معتمد - المهندس عادل', trade: 'خدمة وصيانة سيارات', phone: '01027862244', addr: 'طريق دمنهور، بجوار الصاروخ', verified: false },
  // صيانة أجهزة
  { id: 'badr-center', service: 'appliances', name: 'مركز بدر', trade: 'صيانة أجهزة كهربائية', phone: '01007197975', addr: 'شارع المنشية', verified: false },
  { id: 'elmohandes-fridges', service: 'appliances', name: 'مركز المهندس', trade: 'صيانة ثلاجات وغسالات', phone: '01017901789', addr: 'حوش عيسى', verified: false },
  { id: 'plasma-cool', service: 'appliances', name: 'بلازما كوول', trade: 'تكييف', phone: '0452706040', addr: 'شارع الجمهورية، أمام مركز الشرطة', verified: false },
  // مطاعم
  { id: 'abu-ali', service: 'restaurants', name: 'مطعم ومشويات أبو علي', trade: 'مشويات', phone: '01004022118', addr: 'حوش عيسى', verified: false },
  { id: 'beit-elaila', service: 'restaurants', name: 'مطعم بيت العيلة', trade: 'أكل بيتي', phone: '01000933136', addr: 'حوش عيسى', verified: false },
  { id: 'altaj-alsoury', service: 'restaurants', name: 'التاج السوري', trade: 'أكل سوري', phone: '01008355380', addr: 'شارع الجمهورية، محلات الساحة', verified: false },
  { id: 'kebda-am-saeed', service: 'restaurants', name: 'كبدة عم سعيد', trade: 'كبدة وسندوتشات', phone: '01000817525', addr: 'شارع الجمهورية', verified: false },
  { id: 'koshary-elzaeem', service: 'restaurants', name: 'كشري الزعيم', trade: 'كشري', phone: '01029741284', addr: 'حوش عيسى', verified: false },
  { id: 'koshary-hekaya', service: 'restaurants', name: 'كشري حكاية', trade: 'كشري', phone: '01019706091', addr: 'بجوار موقف نجيب محفوظ', verified: false },
  { id: 'pizza-mood', service: 'restaurants', name: 'بيتزا مود', trade: 'بيتزا', phone: '01055199458', addr: 'بجوار المحكمة الجديدة', verified: false },
  { id: 'italiano-broast', service: 'restaurants', name: 'ايطاليانو بروست', trade: 'بروست', phone: '01010702323', addr: 'حوش عيسى', verified: false },
  // جزارة
  { id: 'eldawly', service: 'butcher', name: 'جزارة ومصنعات الدولي', trade: 'لحوم ومصنعات', phone: '01021585853', addr: 'حوش عيسى', verified: false },
  { id: 'elmahrousa', service: 'butcher', name: 'جزارة المحروسة', trade: 'لحوم', phone: '01010820308', addr: 'حوش عيسى', verified: false },
  { id: 'elrahma', service: 'butcher', name: 'جزارة الرحمة', trade: 'لحوم', phone: '01025222419', addr: 'بجوار كشك المرور', verified: false },
  // توصيل
  { id: 'elsouq', service: 'delivery', name: 'السوق', trade: 'طلبات وتوصيل', phone: '01122025282', addr: 'حوش عيسى', verified: false },
  { id: 'saad-rad', service: 'delivery', name: 'صد رد للتوصيل', trade: 'توصيل', phone: '01014209217', addr: 'حوش عيسى', verified: false },
  { id: 'talka', service: 'delivery', name: 'طلقة للتوصيل', trade: 'توصيل', phone: '01020079892', addr: 'حوش عيسى', verified: false },
  { id: 'mr-tayyar', service: 'delivery', name: 'مستر طيار', trade: 'توصيل', phone: '01095294587', addr: 'حوش عيسى', verified: false },
  { id: 'elsaqr', service: 'delivery', name: 'دليفري الصقر', trade: 'توصيل', phone: '01277792260', addr: 'حوش عيسى', verified: false },
];

export function listingsFor(slug) {
  // الموثّق الأول
  return listings.filter((l) => l.service === slug).sort((a, b) => Number(b.verified) - Number(a.verified));
}
