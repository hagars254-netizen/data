/* ====== الترجمات / 翻译 ====== */
const T = {
  ar: {
    brand: 'عقارات', edit: 'وضع التعديل', endEdit: 'إنهاء التعديل', langBtn: '中文', home: 'الرئيسية',
    pickGov: 'اختر المحافظة', pickGovSub: 'ابدأ باختيار المحافظة ثم المنطقة.',
    areasCount: n => n + ' منطقة', pickArea: 'اختر المنطقة.',
    subCount: n => n + ' منطقة فرعية', pickSub: 'اختر الحي أو المنطقة الفرعية.', all: n => 'كل ' + n,
    addGov: 'إضافة محافظة', addArea: 'إضافة منطقة', addSub: 'إضافة منطقة فرعية', addListing: 'إضافة عقار',
    newGov: 'محافظة جديدة', newArea: g => 'منطقة جديدة في ' + g, newSub: 'منطقة فرعية جديدة', newListing: 'عقار جديد',
    editName: 'تعديل الاسم', nameAr: 'الاسم بالعربية', nameZh: 'الاسم بالصينية',
    lTitleAr: 'العنوان بالعربية', lTitleZh: 'العنوان بالصينية', price: 'السعر',
    detAr: 'التفاصيل بالعربية', detZh: 'التفاصيل بالصينية',
    save: 'حفظ', cancel: 'إلغاء', editBtn: 'تعديل', del: 'حذف', confirmDel: 'متأكد من الحذف؟',
    whatLooking: a => `تدور على إيه في ${a}؟`, pickDeal: 'اختر نوع الصفقة للمتابعة.',
    deals: { rent: 'إيجار', sale: 'بيع' },
    dealNote: { rent: 'عقارات متاحة للإيجار', sale: 'عقارات متاحة للتمليك' }, go: 'ابدأ الاختيار',
    pickType: 'نوع العقار', types: { villa: 'فلل', apartment: 'شقق', office: 'مكاتب', factory: 'مصانع' },
    listTitle: (ty, d) => `${ty} لل${d}`,
    empty: 'لا توجد عقارات هنا بعد. فعّل وضع التعديل وأضف أول عقار.',
    roomsN: n => n === 1 ? 'غرفة نوم' : n === 2 ? 'غرفتا نوم' : n + ' غرف نوم',
    bathsN: n => n === 1 ? 'حمام' : n === 2 ? 'حمامان' : n + ' حمامات',
    sizeN: n => n + ' م²',
    availLbl: { rent: ['متاحة', 'مؤجرة'], sale: ['متاحة', 'تم البيع'] },
    perMonth: 'جنيه مصري / شهرياً', currency: 'جنيه مصري',
    info: 'الدليل الصناعي', infoTitle: 'دليل المناطق الصناعية', infoSub: 'الأسعار والمساحات والقوانين والتعامل الصناعي في كل منطقة.',
    bannerGo: 'استعرض الدليل', addRow: 'إضافة بند', editRow: 'تعديل البند', rowLabel: 'عنوان البند', rowValue: 'المحتوى (كل سطر نقطة مستقلة)',
    addZone: 'إضافة منطقة صناعية', newZone: 'منطقة صناعية جديدة', editZone: 'تعديل المنطقة الصناعية', generalBadge: 'اقرأ أولاً',
    zRows: 'البنود', zRowsHint: 'كل سطر: العنوان: القيمة — استخدم || بين النقاط داخل القيمة، وحافظ على نفس ترتيب السطور في العربي والصيني',
    markAs: x => 'تحويل إلى «' + x + '»', addPhoto: 'إضافة صور', delPhoto: 'حذف هذه الصورة', coverPhoto: 'اجعلها الغلاف',
    addFeat: 'إضافة ميزة', addInfo: 'إضافة معلومة', editFacts: 'تعديل الأرقام', editPrice: 'تعديل السعر', editContact: 'تعديل بيانات الاتصال',
    addContact: 'إضافة بيانات الاتصال', ownerName: 'اسم المالك', phone1: 'رقم الهاتف', phone2: 'رقم ثانٍ (اختياري)', unitL: 'وحدة السعر (اختياري، فاضي = الافتراضي)',
    keyL: 'العنوان', valL: 'القيمة', featL: 'الميزة', delPhone: 'حذف الأرقام', noContact: 'لا توجد بيانات اتصال',
    servicesH: 'الخدمات والمعالم في المنطقة', searchPh: 'ابحث بالاسم أو المجموعة أو رقم البوابة…', allCat: 'الكل', groupL: 'المجموعة', gateL: 'أقرب بوابة',
    addPlace: 'إضافة مكان', editPlace: 'تعديل المكان', catL: 'التصنيف', nameL: 'الاسم', gateWord: n => 'بوابة ' + n, noResults: 'لا توجد نتائج مطابقة', placesCount: n => n + ' مكان',
    addMap: 'إضافة خريطة / مخطط', changeMap: 'تغيير الخريطة', delMap: 'حذف الخريطة',
    tabInfo: 'معلومات عامة', tabPlaces: 'الخدمات والمعالم', viewMap: 'عرض على الخريطة', getDir: 'اتجاهات', mapUrlL: 'رابط خرائط جوجل (اختياري – لو فاضي يبحث بالاسم)',
    reBanner: 'القوانين والمعلومات العقارية', reBannerS: 'الإيجار والتملك للمصريين والأجانب والتمويل العقاري',
    goBack: 'رجوع', back: 'رجوع للقائمة', prevPhoto: 'الصورة السابقة', nextPhoto: 'الصورة التالية', noPhoto: 'لا توجد صور',
    featuresH: 'المميزات', detailsH: 'تفاصيل الوحدة', locationL: 'الموقع', floorL: 'الدور', commissionL: 'العمولة',
    noteL: 'ملاحظات', sizeL: 'المساحة', statusL: 'الحالة', ownerL: 'التواصل مع المالك', callOwner: 'اتصل بالمالك',
    ownerPhone: 'رقم المالك', editListing: 'تعديل العقار', storageFull: 'مساحة التخزين امتلأت. قلل عدد الصور أو حجمها.',
    tagAr: ' (عربي)', tagZh: ' (صيني)',
    fld: { title: 'العنوان', loc: 'الموقع', floor: 'الدور', comm: 'العمولة', note: 'ملاحظات', feat: 'المميزات (كل سطر ميزة)' },
    roomsF: 'عدد غرف النوم', bathsF: 'عدد الحمامات', sizeF: 'المساحة (م²)', availF: 'الحالة', phoneF: 'رقم المالك',
    imagesF: 'الصور (اختر أكثر من صورة)'
  },
  zh: {
    brand: '房产', edit: '编辑模式', endEdit: '结束编辑', langBtn: 'العربية', home: '首页',
    pickGov: '选择省份', pickGovSub: '请先选择省份，再选择区域。',
    areasCount: n => n + ' 个区域', pickArea: '请选择区域。',
    subCount: n => n + ' 个子区域', pickSub: '请选择街区或子区域。', all: n => '全部' + n,
    addGov: '添加省份', addArea: '添加区域', addSub: '添加子区域', addListing: '添加房源',
    newGov: '新建省份', newArea: g => '在' + g + '新建区域', newSub: '新建子区域', newListing: '新建房源',
    editName: '修改名称', nameAr: '阿拉伯语名称', nameZh: '中文名称',
    lTitleAr: '阿拉伯语标题', lTitleZh: '中文标题', price: '价格',
    detAr: '阿拉伯语详情', detZh: '中文详情',
    save: '保存', cancel: '取消', editBtn: '编辑', del: '删除', confirmDel: '确定要删除吗？',
    whatLooking: a => `您想在${a}找什么？`, pickDeal: '请选择交易类型以继续。',
    deals: { rent: '出租', sale: '出售' },
    dealNote: { rent: '可供出租的房产', sale: '可供出售的房产' }, go: '开始选择',
    pickType: '房产类型', types: { villa: '别墅', apartment: '公寓', office: '办公室', factory: '工厂' },
    listTitle: (ty, d) => `${d}${ty}`,
    empty: '这里还没有房源。请开启编辑模式并添加第一个房源。',
    roomsN: n => n + ' 间卧室',
    bathsN: n => n + ' 个卫生间',
    sizeN: n => n + ' 平方米',
    availLbl: { rent: ['可租', '已租出'], sale: ['在售', '已售出'] },
    perMonth: '埃及镑 / 月', currency: '埃及镑',
    info: '工业指南', infoTitle: '工业区指南', infoSub: '各工业区的价格、面积、法规与交易规则。',
    bannerGo: '查看指南', addRow: '添加条目', editRow: '编辑条目', rowLabel: '条目标题', rowValue: '内容（每行一个要点）',
    addZone: '添加工业区', newZone: '新建工业区', editZone: '编辑工业区', generalBadge: '请先阅读',
    zRows: '条目', zRowsHint: '每行：标题：内容 — 内容中的多个要点用 || 分隔，中阿文的行顺序须保持一致',
    markAs: x => '改为「' + x + '」', addPhoto: '添加照片', delPhoto: '删除此照片', coverPhoto: '设为封面',
    addFeat: '添加亮点', addInfo: '添加信息', editFacts: '修改数字', editPrice: '修改价格', editContact: '修改联系方式',
    addContact: '添加联系方式', ownerName: '房东姓名', phone1: '电话', phone2: '备用电话（可选）', unitL: '价格单位（可选，留空为默认）',
    keyL: '标题', valL: '内容', featL: '亮点', delPhone: '删除号码', noContact: '暂无联系方式',
    servicesH: '本区域的服务与地标', searchPh: '按名称、组团或大门编号搜索…', allCat: '全部', groupL: '组团', gateL: '最近的大门',
    addPlace: '添加地点', editPlace: '编辑地点', catL: '分类', nameL: '名称', gateWord: n => n + '号门', noResults: '没有匹配的结果', placesCount: n => n + ' 处',
    addMap: '添加地图 / 平面图', changeMap: '更换地图', delMap: '删除地图',
    tabInfo: '概览', tabPlaces: '服务与地标', viewMap: '查看地图', getDir: '导航', mapUrlL: '谷歌地图链接（可选，留空则按名称搜索）',
    reBanner: '房地产法规与信息', reBannerS: '租赁、购房（埃及人与外国人）与房贷',
    goBack: '返回', back: '返回列表', prevPhoto: '上一张', nextPhoto: '下一张', noPhoto: '暂无照片',
    featuresH: '房源亮点', detailsH: '房源详情', locationL: '位置', floorL: '楼层', commissionL: '佣金',
    noteL: '备注', sizeL: '面积', statusL: '状态', ownerL: '联系房东', callOwner: '致电房东',
    ownerPhone: '房东电话', editListing: '编辑房源', storageFull: '存储空间已满，请减少图片数量或大小。',
    tagAr: ' (阿拉伯语)', tagZh: ' (中文)',
    fld: { title: '标题', loc: '位置', floor: '楼层', comm: '佣金', note: '备注', feat: '亮点（每行一条）' },
    roomsF: '卧室数量', bathsF: '卫生间数量', sizeF: '面积（平方米）', availF: '状态', phoneF: '房东电话',
    imagesF: '照片（可多选）'
  }
};
Object.assign(T.ar, {
  reqBtn: 'الطلبات', reqTitle: 'الطلبات', reqSub: 'سجّل المطلوب ومتى اتطلب وكام لقينا له وهل تم ولا لسه.',
  reqAdd: 'إضافة طلب', reqNew: 'طلب جديد', reqEdit: 'تعديل الطلب', reqSearch: 'ابحث في الطلبات (المطلوب، الاسم، المنطقة، الهاتف…)',
  reqAll: 'الكل', reqSt: { new: 'لسه', search: 'جاري البحث', done: 'تم', cancel: 'ملغي' },
  reqWhat: 'المطلوب', reqWhatPh: 'مثال: شقة 3 غرف مفروشة في الرحاب إيجار', reqWho: 'اسم صاحب الطلب', reqPhone: 'رقم الهاتف',
  reqDeal: 'النوع', reqDealNone: 'غير محدد', reqArea: 'المنطقة', reqBudget: 'الميزانية', reqDate: 'تاريخ الطلب', reqFound: 'لقينا له كام',
  reqStatus: 'الحالة', reqNotes: 'ملاحظات / الوحدات اللي لقيناها', reqFoundLbl: 'لقينا له', reqDone: 'تاريخ التنفيذ',
  reqNone: 'مفيش طلبات هنا. اضغط «إضافة طلب» وسجّل أول طلب.', reqNoMatch: 'مفيش طلبات مطابقة.',
  reqAge: n => n === 0 ? 'النهارده' : n === 1 ? 'من يوم' : n === 2 ? 'من يومين' : n <= 10 ? 'من ' + n + ' أيام' : 'من ' + n + ' يوم',
  reqTotal: n => n + ' طلب', reqOpen: n => n + ' مفتوح', reqPlus: 'زيادة واحد', reqMinus: 'نقص واحد', reqCall: 'اتصال',
  reqColItem: 'الطلب', reqColFound: 'وُجِد', reqColFoundCnt: 'كم عدد', reqColView: 'نزل معاينة', reqColViewCnt: 'كم مرة',
  reqColDone: 'تم الانتهاء', reqColNotes: 'الملاحظات', reqColWith: 'مع مين الطلب',
  reqYes: 'أه', reqNo: 'لا', reqCancelled: 'اتلغى', reqTimesN: n => n === 1 ? 'مرة' : n === 2 ? 'مرتين' : n + ' مرات'
});
Object.assign(T.ar, {
  itemsN: n => n + ' إعلان', kidsN: n => n + ' مناطق', subBarL: 'المنطقة الفرعية', subAll: 'كل المناطق',
  srcL: 'المصدر', srcOwner: 'من المالك', srcBroker: 'بروكر', srcNone: 'غير محدد', srcAll: 'كل المصادر',
  sortL: 'ترتيب القائمة', sorts: { priceAsc: 'السعر: من الأرخص للأغلى', priceDesc: 'السعر: من الأغلى للأرخص', roomsAsc: 'عدد الغرف: من الأقل للأكثر', roomsDesc: 'عدد الغرف: من الأكثر للأقل', sizeAsc: 'المساحة: من الأصغر للأكبر', sizeDesc: 'المساحة: من الأكبر للأصغر' },
  noPrice: 'السعر غير مذكور',
  pwTitle: 'مطلوب الرقم السري', pwLabel: 'اكتب الرقم السري للتعديل أو الحذف', pwOk: 'دخول', pwWrong: 'الرقم السري غير صحيح.',
  homeTitle: 'تدور على إيه؟', factDealNote: { rent: 'مصانع متاحة للإيجار', sale: 'مصانع متاحة للتمليك' }, homeSub: 'اختار القسم اللي محتاجه عشان نكمل.',
  secProp: 'شقق وفلل ومكاتب', secPropS: 'عقارات سكنية وإدارية بالبيع والإيجار حسب المحافظة والمنطقة', secFact: 'المصانع', secFactS: 'مصانع بالبيع والإيجار حسب المنطقة الصناعية',
  pickFZone: 'اختر المنطقة الصناعية', pickFZoneSub: 'المناطق المذكورة في الدليل الصناعي.', factN: n => n + ' مصنع', zoneGuide: 'دليل المنطقة',
  addFactory: 'إضافة مصنع', newFactory: 'مصنع جديد', editFactory: 'تعديل المصنع', open: 'افتح'
});
Object.assign(T.zh, {
  itemsN: n => n + ' 条房源', kidsN: n => n + ' 个区域', subBarL: '子区域', subAll: '全部区域',
  srcL: '来源', srcOwner: '房东直租', srcBroker: '中介', srcNone: '未指定', srcAll: '所有来源',
  sortL: '列表排序', sorts: { priceAsc: '价格：从低到高', priceDesc: '价格：从高到低', roomsAsc: '房间数：从少到多', roomsDesc: '房间数：从多到少', sizeAsc: '面积：从小到大', sizeDesc: '面积：从大到小' },
  noPrice: '未标明价格',
  pwTitle: '需要密码', pwLabel: '请输入密码以编辑或删除', pwOk: '进入', pwWrong: '密码错误。',
  homeTitle: '您想找什么？', factDealNote: { rent: '可供出租的工厂', sale: '可供出售的工厂' }, homeSub: '请选择板块以继续。',
  secProp: '公寓、别墅与办公室', secPropS: '按省份和区域查看住宅及办公房产的买卖与租赁', secFact: '工厂', secFactS: '按工业区查看工厂的买卖与租赁',
  pickFZone: '请选择工业区', pickFZoneSub: '工业指南中提到的工业区。', factN: n => n + ' 家工厂', zoneGuide: '区域指南',
  addFactory: '添加工厂', newFactory: '新工厂', editFactory: '编辑工厂', open: '打开'
});
Object.assign(T.zh, {
  reqBtn: '需求登记', reqTitle: '需求登记', reqSub: '记录客户需求、提出日期、已找到的数量以及是否已完成。',
  reqAdd: '添加需求', reqNew: '新需求', reqEdit: '编辑需求', reqSearch: '搜索需求（需求内容、姓名、区域、电话…）',
  reqAll: '全部', reqSt: { new: '未处理', search: '寻找中', done: '已完成', cancel: '已取消' },
  reqWhat: '需求内容', reqWhatPh: '例如：拉哈卜带家具三居室公寓出租', reqWho: '客户姓名', reqPhone: '电话',
  reqDeal: '类型', reqDealNone: '未指定', reqArea: '区域', reqBudget: '预算', reqDate: '提出日期', reqFound: '已找到数量',
  reqStatus: '状态', reqNotes: '备注 / 已找到的房源', reqFoundLbl: '已找到', reqDone: '完成日期',
  reqNone: '这里还没有需求。点击“添加需求”记录第一条。', reqNoMatch: '没有匹配的需求。',
  reqAge: n => n === 0 ? '今天' : n + '天前', reqTotal: n => n + ' 条需求', reqOpen: n => n + ' 条未完成', reqPlus: '加一', reqMinus: '减一', reqCall: '拨打电话',
  reqColItem: '需求', reqColFound: '是否找到', reqColFoundCnt: '找到数量', reqColView: '是否带看', reqColViewCnt: '带看次数',
  reqColDone: '是否完成', reqColNotes: '备注', reqColWith: '跟进人',
  reqYes: '是', reqNo: '否', reqCancelled: '已取消', reqTimesN: n => n + ' 次'
});
let lang = (() => { try { return localStorage.getItem('lang') || 'ar'; } catch (e) { return 'ar'; } })();
const t = () => T[lang];

/* ====== البيانات الافتراضية (عربي + صيني) ====== */
const ZH = {
  'القاهرة':'开罗','الجيزة':'吉萨','القاهرة الجديدة':'新开罗','الشروق':'舒鲁克','بدر':'巴德尔','الزمالك':'扎马雷克',
  'مصر الجديدة':'赫利奥波利斯','المعادي':'迈阿迪','جاردن سيتي':'花园城','مدينة نصر':'纳赛尔城','المقطم':'穆卡塔姆',
  'الجامع الأزهر':'爱资哈尔区','6 أكتوبر':'十月六日城','الشيخ زايد':'谢赫扎耶德城','المهندسين':'工程师区',
  'الدقي':'杜基','العجوزة':'阿古扎','التجمع الأول':'第一聚居区','التجمع الثالث':'第三聚居区','التجمع الخامس':'第五聚居区',
  'الشويفات':'舒维法特','جنوب الأكاديمية':'学院南区','الياسمين والبنفسج والفرنفل':'茉莉、紫罗兰与丁香区','الرحاب':'拉哈卜',
  'اللوتس':'莲花区','دار مصر القرنفل':'埃及之家康乃馨区','الأندلس':'安达卢斯','بيت الوطن':'国民之家区','المستثمرين الجنوبية':'南部投资者区','مدينتي':'马迪纳蒂','النرجس':'水仙区（纳尔吉斯）'
};
const nm = ar => ({ ar, zh: ZH[ar] || '' });
const DEFAULT_DATA = {
  governorates: [
    { name: nm('القاهرة'), areas: ['القاهرة الجديدة','الشروق','بدر','الزمالك','مصر الجديدة','المعادي','جاردن سيتي','مدينة نصر','المقطم','الجامع الأزهر'] },
    { name: nm('الجيزة'), areas: ['6 أكتوبر','الشيخ زايد','المهندسين','الدقي','العجوزة'] }
  ],
  subAreas: { 'القاهرة الجديدة': ['التجمع الأول','التجمع الثالث','التجمع الخامس','الشويفات','جنوب الأكاديمية',
    'الياسمين والبنفسج والفرنفل','الرحاب','اللوتس','الأندلس','بيت الوطن','المستثمرين الجنوبية','مدينتي','دار مصر القرنفل','النرجس'] }
};

/* ====== تخزين ====== */
const KEY = 'realestate_v2', OLD = 'realestate_v1';
function uid() { return 'x' + Math.random().toString(36).slice(2, 9); }
const fixName = n => typeof n === 'string' ? nm(n) : n;
function migrate(d) { // من النسخة القديمة (اسم نصي) إلى {ar,zh}
  d.governorates.forEach(g => { g.name = fixName(g.name); g.areas.forEach(a => {
    a.name = fixName(a.name); (a.children || []).forEach(c => c.name = fixName(c.name)); }); });
  d.listings = (d.listings || []).map(l => ({ ...l,
    title: typeof l.title === 'string' ? { ar: l.title, zh: '' } : l.title,
    details: typeof l.details === 'string' ? { ar: l.details, zh: '' } : l.details }));
  return d;
}
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return d; } catch (e) {}
  try { const o = JSON.parse(localStorage.getItem(OLD)); if (o) return migrate(o); } catch (e) {}
  return {
    governorates: DEFAULT_DATA.governorates.map(g => ({ id: uid(), name: g.name,
      areas: g.areas.map(a => ({ id: uid(), name: nm(a),
        children: (DEFAULT_DATA.subAreas[a] || []).map(s => ({ id: uid(), name: nm(s) })) })) })),
    listings: []
  };
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { alert(t().storageFull); } };
let data = load();
/* إضافة منطقة جديدة مرة واحدة للبيانات المحفوظة مسبقاً (لو اتحذفت بعد كده ما بترجعش) */
(function patchOnce() {
  try {
    if (localStorage.getItem('patch_dar_misr2')) return;
    localStorage.setItem('patch_dar_misr2', '1');
    data.governorates.forEach(g => g.areas.forEach(a => {
      if (a.name.ar === 'القاهرة الجديدة') {
        a.children = a.children || [];
        if (!a.children.some(c => c.name.ar === 'دار مصر القرنفل'))
          a.children.push({ id: uid(), name: nm('دار مصر القرنفل') });
      }
    }));
    save();
  } catch (e) {}
})();
/* ====== شقق جاهزة (تتضاف مرة واحدة) ====== */
const OWNER = '0100406';
const F = (ar, zh) => ({ ar, zh });
const SEED = [
  { sub: 'التجمع الأول', rev: 2, avail: false, price: '23000', rooms: 2, baths: 1, images: n('tg23', 7),
    title: F('شقة مفروشة فرش فندقي جديد مودرن', '全新现代酒店式全配家具公寓'),
    loc: F('التجمع الأول – عمارات الشباب الجنوبي (ثاني نمرة، تطل على فيلات البنفسج 6)', '第一聚居区 – 南部青年住宅楼（第二排，面向紫罗兰6号别墅区）'),
    floor: F('الثاني (مميز – سلم)', '二楼（优选楼层，楼梯）'),
    commission: F('ربع شهر', '四分之一个月租金'),
    note: F('مؤجرة حتى 11-2027 – الإيجار لعقد مدة سنة', '已出租至2027年11月 – 价格按一年合同'),
    features: { ar: ['أول سكن بعد التجديد', 'واجهة بحري', 'ثاني نمرة من الطريق الرئيسي، على جميع المواصلات العامة', 'غرفتا نوم (منهم غرفة كبيرة)',
      'ريسيبشن قطعتين كبار', 'مطبخ وحمام', 'مكيفة', 'عداد كهرباء فاتورة', 'غاز طبيعي', 'واي فاي'],
      zh: ['装修后首次入住', '朝北', '距主干道第二排，临近所有公共交通', '两间卧室（其中一间为大卧室）', '宽敞客厅（两大件沙发）',
      '厨房和卫生间', '配空调', '独立电表（按账单计费）', '天然气', 'Wi-Fi'] } },
  { sub: 'التجمع الأول', avail: true, price: '22000', rooms: 2, baths: 1, images: n('tg1', 10),
    title: F('شقة مفروشة مودرن في أميز مكان بالتجمع الأول', '现代全配家具公寓，位于第一聚居区黄金地段'),
    loc: F('التجمع الأول – عمارات الشباب الجنوبي، على الطريق الرئيسي مباشرة أمام فيلات البنفسج', '第一聚居区 – 南部青年住宅楼，主干道旁，正对紫罗兰别墅区'),
    floor: F('دور أرضي مرتفع بمدخل خاص', '高层底楼，独立入口'),
    commission: F('ربع شهر عن السنة', '年租合同收四分之一个月租金'),
    note: F('الإيجار لعقد مدة سنة', '价格按一年合同'),
    features: { ar: ['مدخل خاص على الطريق الرئيسي مباشرة', 'على المواصلات مباشرة', 'غرفتا نوم', 'ريسيبشن قطعتين', 'حمام', 'مطبخ مجهز', 'مكيفة بالكامل', 'واي فاي'],
      zh: ['独立入口，直通主干道', '紧邻公共交通', '两间卧室', '客厅（两大件）', '卫生间', '配套齐全的厨房', '全屋空调', 'Wi-Fi'] } },
  { sub: 'التجمع الخامس', avail: true, price: '30000', rooms: 2, baths: 2, size: 115, images: n('tg5', 12),
    title: F('شقة مفروشة 115 م² بإسكان الجامعة الأمريكية', '115平方米带家具公寓，美国大学住宅区'),
    loc: F('التجمع الخامس – إسكان الجامعة الأمريكية، منطقة 51، منزل 121', '第五聚居区 – 美国大学住宅区，51区，121号楼'),
    floor: F('الرابع (يوجد مصعد)', '四楼（有电梯）'),
    commission: F('نصف شهر عن عقد السنة، و5% عن عقد الشهر', '年租合同收半个月租金；月租合同收5%'),
    note: F('الإيجار بخلاف الخدمات – المعاينة بالتنسيق قبل الموعد بساعة', '租金不含服务费 – 看房请提前一小时预约'),
    features: { ar: ['غرفتان وحمامان', 'ريسيبشن', 'تراس', 'غاز طبيعي', 'إنترنت', 'فلتر مياه', 'مصعد'],
      zh: ['两间卧室、两个卫生间', '客厅', '露台', '天然气', '宽带网络', '净水器', '电梯'] } },
  { sub: 'دار مصر القرنفل', avail: true, price: '29000', rooms: 2, baths: 2, images: n('dar', 10),
    title: F('شقة مفروشة راقية في كمبوند دار مصر القرنفل', '康乃馨埃及之家社区高档带家具公寓'),
    loc: F('التجمع الأول – كمبوند دار مصر القرنفل، بجوار الرحاب والسوق الشرقي، بجوار بوابة 6', '第一聚居区 – 埃及之家康乃馨社区，毗邻拉哈卜和东市场，6号门旁'),
    floor: F('دور أرضي مرتفع، مميز جداً على الطريق الرئيسي', '高层底楼，主干道旁，位置绝佳'),
    commission: F('تدفع ربع شهر للسنة', '年租合同收四分之一个月租金'),
    note: F('الإيجار لعقد مدة سنة', '价格按一年合同'),
    features: { ar: ['فيو فيلات، إطلالة فريدة على فيلات القرنفل', 'فرش فندقي راقي', 'غرفتا نوم كبار (منهم غرفة ماستر)', 'حمامان', 'تراس كبير', 'مكيفة بالكامل', 'واي فاي', 'غاز طبيعي'],
      zh: ['别墅景观，独特的康乃馨别墅区视野', '高档酒店式家具', '两间大卧室（含主卧）', '两个卫生间', '大露台', '全屋空调', 'Wi-Fi', '天然气'] } }
];
if (window.SEED2) SEED.push(...window.SEED2);
if (window.SEED3) SEED.push(...window.SEED3);
/* مصدر الإعلانات القديمة (مالك / بروكر) حسب ما هو مكتوب في ملفاتها */
const SOURCEMAP = Object.fromEntries(Array.from({ length: 19 }, (_, i) => ['seed' + i, 'owner'])); // الـ19 إعلان الأولانيين كلهم من فولدر «صور» = من المالك
function n(p, k) { return Array.from({ length: k }, (_, i) => `images/${p}_${String(i + 1).padStart(2, '0')}.jpg`); }
/* كل مرة يفتح الموقع: نتأكد إن الشقق الجاهزة موجودة ومربوطة بالمنطقة الصح (إلا اللي إنت حذفتها) */
const deletedSeeds = () => { try { return JSON.parse(localStorage.getItem('seed_deleted') || '[]'); } catch (e) { return []; } };
function markSeedDeleted(l) {
  if (!l || !l.seedKey) return;
  try { const d = deletedSeeds(); if (!d.includes(l.seedKey)) { d.push(l.seedKey); localStorage.setItem('seed_deleted', JSON.stringify(d)); } } catch (e) {}
}
/* مرة واحدة: محافظات جديدة (الشرقية...) */
(function newGovsPatch() {
  try {
    if (!window.NEWGOVS || localStorage.getItem('patch_newgovs2')) return;
    localStorage.setItem('patch_newgovs2', '1');
    NEWGOVS.forEach(ng => {
      if (data.governorates.some(x => x.name.ar === ng.ar)) return;
      data.governorates.push({ id: uid(), name: { ar: ng.ar, zh: ng.zh }, areas: ng.areas.map(([ar, zh]) => ({ id: uid(), name: { ar, zh }, children: [] })) });
    });
    save();
  } catch (e) {}
})();
/* مرة واحدة: مناطق جديدة (العاصمة الإدارية...) */
(function newAreasPatch() {
  try {
    if (!window.NEWAREAS || localStorage.getItem('patch_newareas1')) return;
    localStorage.setItem('patch_newareas1', '1');
    NEWAREAS.forEach(na => {
      const g = data.governorates.find(x => x.name.ar === na.g);
      if (!g || g.areas.some(x => x.name.ar === na.ar)) return;
      g.areas.push({ id: uid(), name: { ar: na.ar, zh: na.zh }, children: na.children.map(([ar, zh]) => ({ id: uid(), name: { ar, zh } })) });
    });
    save();
  } catch (e) {}
})();
function seedSync() {
  try {
    data.listings = data.listings || [];
    const gone = deletedSeeds();
    SEED.forEach(({ g: gn, a: an, sub, deal, type, z, ...rest }, idx) => {
      const key = 'seed' + idx;
      let where, tp = type || 'apartment';
      if (z) {
        const zn = (data.zones || []).find(x => x.name.ar === z);
        if (!zn) return;
        where = { gov: null, area: null, sub: null, zone: zn.id }; tp = 'factory';
      } else {
        const gov = data.governorates.find(x => x.name.ar === (gn || 'القاهرة'));
        const area = gov && gov.areas.find(x => x.name.ar === (an || 'القاهرة الجديدة'));
        if (!area) return;
        const s = sub ? (area.children || []).find(c => c.name.ar === sub) : null;
        if (sub && !s) return;
        where = { gov: gov.id, area: area.id, sub: s ? s.id : null };
      }
      let l = data.listings.find(x => x.seedKey === key)
        || data.listings.find(x => !x.seedKey && x.title && x.title.ar === rest.title.ar && x.deal === (deal || 'rent'));
      if (l) {
        l.seedKey = key; Object.assign(l, where);
        if ((l.seedRev || 0) < (rest.rev || 0)) { Object.assign(l, rest); l.seedRev = rest.rev; }
      }
      else if (!gone.includes(key)) { l = { id: uid(), seedKey: key, seedRev: rest.rev || 0, ...where, deal: deal || 'rent', type: tp, phone: OWNER, ...rest }; data.listings.push(l); }
      const want = rest.source || SOURCEMAP[key];
      if (l && want && !l.srcSet && l.source !== want) l.source = want; // المصدر حسب الفولدر (إلا لو إنتي عدّلتيه بإيدك)
    });
    save();
  } catch (e) {}
}
seedSync();

const L = obj => (obj && (obj[lang] || obj.ar || obj.zh)) || '';  // نص باللغة الحالية مع بديل

/* ====== الحالة ====== */
const state = { mode: null, fzone: null, req: false, ret: null, info: false, zone: null, listing: null, editing: false, gov: null, area: null, sub: null, skipSub: false, deal: null, type: null };
const $ = id => document.getElementById(id);
const grid = $('grid');

/* ====== نافذة إدخال ====== */
function shrink(file, max = 1000) { // تصغير الصورة قبل التخزين
  return new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k;
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.8));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

/* ====== الرقم السري: التعديل والحذف للمالك بس ====== */
const PW_HASH = '1ugg98xuanv';
const pwHash = (str, seed = 7) => {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
};
let authed = false;
try { authed = sessionStorage.getItem('rs_auth') === '1'; } catch (e) {}
async function requireAuth() {
  if (authed) return true;
  const r = await ask(t().pwTitle, [{ name: 'pw', label: t().pwLabel, type: 'password', dir: 'ltr' }], t().pwOk);
  if (!r) return false;
  if (pwHash('rs|' + r.pw) === PW_HASH) { authed = true; try { sessionStorage.setItem('rs_auth', '1'); } catch (e) {} return true; }
  alert(t().pwWrong); return false;
}

function ask(title, fields, okText) {
  return new Promise(res => {
    $('dlgTitle').textContent = title;
    const box = $('dlgFields'); box.innerHTML = ''; box.className = 'dgrid';
    const get = {};
    fields.forEach(f => {
      const wrap = document.createElement('div'); wrap.className = 'f' + (f.half ? ' half' : '');
      const lab = document.createElement('label'); lab.textContent = f.label; wrap.appendChild(lab);
      if (f.type === 'images') {
        let imgs = [...(f.value || [])];
        const strip = document.createElement('div'); strip.className = 'thumbsedit';
        const redraw = () => {
          strip.innerHTML = '';
          imgs.forEach((src, i) => {
            const w = document.createElement('span'); const im = document.createElement('img'); im.src = window.IMG && window.IMG[src] || src;
            const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕';
            x.onclick = () => { imgs.splice(i, 1); redraw(); };
            w.append(im, x); strip.appendChild(w);
          });
        };
        const file = document.createElement('input'); file.type = 'file'; file.accept = 'image/*'; file.multiple = true;
        file.onchange = async () => { for (const fl of file.files) imgs.push(await shrink(fl)); file.value = ''; redraw(); };
        redraw(); wrap.append(strip, file); get[f.name] = () => imgs;
      } else {
        let inp;
        if (f.type === 'select') {
          inp = document.createElement('select');
          f.options.forEach(([v, txt]) => { const o = document.createElement('option'); o.value = v; o.textContent = txt; inp.appendChild(o); });
        } else {
          inp = document.createElement(f.textarea ? 'textarea' : 'input');
          if (f.type) inp.type = f.type;
          if (f.textarea) inp.rows = f.rows || 3;
        }
        inp.value = f.value == null ? '' : f.value;
        if (f.dir) inp.dir = f.dir;
        inp.id = 'f_' + f.name; lab.htmlFor = inp.id; wrap.appendChild(inp);
        get[f.name] = () => inp.value.trim();
      }
      wrap.dataset.fname = f.name;
      box.appendChild(wrap);
    });
    const syncVis = () => fields.forEach(f => {
      if (!f.showWhen) return;
      const w = box.querySelector('[data-fname="' + f.name + '"]');
      if (w) w.hidden = !f.showWhen(get);
    });
    box.addEventListener('change', syncVis);
    syncVis();
    $('dlgOk').textContent = okText || t().save; $('dlgCancel').textContent = t().cancel;
    const dlg = $('dlg');
    dlg.onclose = () => {
      if (dlg.returnValue !== 'ok') return res(null);
      const out = {}; fields.forEach(f => out[f.name] = get[f.name]()); res(out);
    };
    dlg.showModal();
  });
}
const nameFields = (o = {}) => [
  { name: 'ar', label: t().nameAr, value: o.ar, dir: 'rtl' },
  { name: 'zh', label: t().nameZh, value: o.zh, dir: 'ltr' }];
const hasName = r => r && (r.ar || r.zh);

/* ====== أدوات الرسم ====== */
function card(label, onClick, opts = {}) {
  const b = document.createElement('button');
  b.className = 'card' + (opts.big ? ' big' : '') + (opts.cls ? ' ' + opts.cls : '');
  b.textContent = label;
  if (opts.small) { const s = document.createElement('small'); s.textContent = opts.small; b.appendChild(s); }
  b.onclick = e => { if (!e.target.closest('.tools')) onClick(); };
  if (opts.tools) {
    const tl = document.createElement('div'); tl.className = 'tools';
    opts.tools.forEach(([txt, cls, fn]) => {
      const s = document.createElement('span'); s.textContent = txt; s.className = cls || '';
      s.onclick = e => { e.stopPropagation(); fn(); }; tl.appendChild(s);
    });
    b.appendChild(tl);
  }
  return b;
}
const addCard = (txt, fn) => card('+ ' + txt, fn, { cls: 'add' });
const editTools = (obj, arr) => [[t().editBtn, '', () => editName(obj)], [t().del, 'del', () => remove(arr, obj)]];
function heading(a, b) { $('title').textContent = a; $('sub').textContent = b || ''; }

/* ====== الرسم الرئيسي ====== */
function render(push = true) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'عقارات القاهرة والجيزة' : '开罗与吉萨房产';
  document.body.classList.toggle('editing', state.editing);
  $('brand').innerHTML = '<img class="brand-logo" src="logo-header.png" alt="华夏 Huá Xià"><span class="bname">' + t().brand + '<span>.</span></span>';
  $('langToggle').textContent = t().langBtn; $('langToggle2').textContent = t().langBtn;
  $('editToggle').setAttribute('aria-pressed', state.editing);
  $('editToggle').textContent = state.editing ? t().endEdit : t().edit;
  grid.innerHTML = ''; grid.className = 'grid';
  renderCrumbs();
  const bb = $('backBtn');
  bb.hidden = !(state.mode || state.gov || state.info || state.req);
  bb.innerHTML = (lang === 'ar' ? IC.right : IC.left) + '<span></span>';
  bb.querySelector('span').textContent = t().goBack;
  const vk = snap(); document.body.classList.toggle('still', vk === lastViewKey); lastViewKey = vk;
  syncHistory(push);
  $('infoBtn').textContent = t().info;
  $('infoBtn').classList.toggle('on', state.info);
  $('reqBtn').textContent = t().reqBtn; $('reqBtn').classList.toggle('on', state.req);
  if (state.req) return stepRequests();
  if (state.info) return stepInfo();

  if (!state.mode && state.gov) state.mode = 'prop';
  if (!state.mode) return stepHome();
  if (state.mode === 'fact') return renderFact();

  const gov = data.governorates.find(g => g.id === state.gov);
  const area = gov && gov.areas.find(a => a.id === state.area);
  const sub = area && (area.children || []).find(c => c.id === state.sub);

  if (!gov) return stepGovs();
  if (!area) return stepAreas(gov);
  if (area.children && area.children.length && !state.sub && !state.skipSub) return stepSubAreas(area);
  if (!state.deal) return stepDeal(area);
  if (!state.type) return stepType();
  const cur = state.listing && data.listings.find(l => l.id === state.listing);
  if (cur) return stepDetail(cur, gov, area, sub);
  state.listing = null;
  stepListings(gov, area, sub);
}

/* ====== مناطق فرعية جوه مناطق (التجمع الأول…) + أعداد من برا ====== */
const GROUPS = {
  'التجمع الأول': ['الياسمين والبنفسج والفرنفل', 'دار مصر القرنفل', 'المستثمرين الجنوبية'],
  'التجمع الخامس': ['جنوب الأكاديمية', 'اللوتس', 'النرجس', 'الشويفات', 'بيت الوطن', 'الأندلس']
};
function ensureGroups() {
  let ch = false;
  const resetDone = (() => { try { return localStorage.getItem('patch_groups_v3'); } catch (e) { return '1'; } })();
  data.governorates.forEach(g => g.areas.forEach(a => {
    if (a.name.ar !== 'القاهرة الجديدة') return;
    a.children = a.children || [];
    Object.keys(GROUPS).forEach(pn => {
      let p = a.children.find(c => c.name.ar === pn);
      if (!p) { p = { id: uid(), name: nm(pn) }; a.children.push(p); ch = true; }
      else if (!resetDone && p.parent !== undefined) { delete p.parent; ch = true; }
    });
    Object.entries(GROUPS).forEach(([pn, kids]) => {
      const p = a.children.find(c => c.name.ar === pn); if (!p) return;
      kids.forEach(k => {
        let c = a.children.find(x => x.name.ar === k);
        if (!c) { c = { id: uid(), name: nm(k), parent: p.id }; a.children.push(c); ch = true; }
        else if ((!resetDone || c.parent === undefined) && c.parent !== p.id) { c.parent = p.id; ch = true; }
      });
    });
    const t1 = a.children.find(c => c.name.ar === 'التجمع الأول');
    if (t1) {
      ['الياسمين والبنفسج', 'البنفسج والياسمين'].forEach(alt => {
        const c = a.children.find(x => x.name.ar === alt);
        if (c && (!resetDone || c.parent === undefined) && c.parent !== t1.id) { c.parent = t1.id; ch = true; }
      });
    }
  }));
  if (!resetDone) { try { localStorage.setItem('patch_groups_v3', '1'); } catch (e) {} }
  if (ch) save();
}
const kidsOf = (area, sub) => (area.children || []).filter(c => c.parent === sub.id);
const subIdsOf = (area, sub) => [sub.id, ...kidsOf(area, sub).map(c => c.id)];
const propCount = pred => data.listings.filter(l => l.type !== 'factory' && pred(l)).length;
const itemsTxt = n => n ? t().itemsN(n) : '';
const joinSmall = (...a) => a.filter(Boolean).join(' · ');
const subFilt = { sub: '', owner: null };                                   // اختيار المنطقة الفرعية من الشريط
function curArea() { const g = data.governorates.find(x => x.id === state.gov); return g && g.areas.find(a => a.id === state.area); }
function curGroup() { const a = curArea(); const sb = a && (a.children || []).find(c => c.id === state.sub); return sb && kidsOf(a, sb).length ? { area: a, sub: sb } : null; }
function subBar(grp, filt) {
  const { area, sub } = grp, kids = kidsOf(area, sub);
  if (subFilt.owner !== sub.id) { subFilt.sub = ''; subFilt.owner = sub.id; }
  const f = filt || (() => true);
  const cnt = ids => propCount(l => ids.includes(l.sub) && f(l));
  const bar = document.createElement('div'); bar.className = 'sbar';
  const lab = document.createElement('span'); lab.className = 'sblab'; lab.textContent = t().subBarL; bar.appendChild(lab);
  const chips = document.createElement('div'); chips.className = 'sbchips'; bar.appendChild(chips);
  const mk = (id, txt, n) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pchip' + (subFilt.sub === id ? ' on' : '') + (n ? '' : ' zero');
    b.innerHTML = '<span></span><b>' + n + '</b>'; b.firstChild.textContent = txt;
    b.onclick = () => { subFilt.sub = id; render(); }; chips.appendChild(b);
  };
  mk('', t().subAll + ' (' + L(sub.name) + ')', cnt(subIdsOf(area, sub)));
  const own = cnt([sub.id]); if (own) mk(sub.id, L(sub.name), own);                 // إعلانات التجمع نفسه (من غير منطقة فرعية)
  kids.map(c => [c, cnt([c.id])]).sort((x, y) => y[1] - x[1]).forEach(([c, n]) => mk(c.id, L(c.name), n));
  return bar;
}
const chosenKid = grp => grp && subFilt.sub && [grp.sub, ...kidsOf(grp.area, grp.sub)].find(c => c.id === subFilt.sub);

function stepGovs() {
  heading(t().pickGov, t().pickGovSub);
  data.governorates.forEach(g => grid.appendChild(card(L(g.name), () => { state.gov = g.id; render(); },
    { big: true, small: joinSmall(t().areasCount(g.areas.length), itemsTxt(propCount(l => l.gov === g.id))), tools: editTools(g, data.governorates) })));
  const rz = (data.zones || []).find(z => z.kind === 'realestate');
  if (rz) {
    const b2 = document.createElement('button'); b2.className = 'zbanner re';
    b2.innerHTML = `<span class="bico">${IC.home}</span><span class="btxt"><b></b><small></small></span><span class="bgo"></span>`;
    b2.querySelector('b').textContent = t().reBanner; b2.querySelector('small').textContent = t().reBannerS;
    b2.querySelector('.bgo').textContent = t().bannerGo; b2.onclick = () => reset({ info: true, zone: rz.id });
    grid.appendChild(b2);
  }
  grid.appendChild(addCard(t().addGov, async () => {
    const r = await ask(t().newGov, nameFields());
    if (hasName(r)) { data.governorates.push({ id: uid(), name: { ar: r.ar, zh: r.zh }, areas: [] }); save(); render(); }
  }));
}
function stepAreas(gov) {
  heading(L(gov.name), t().pickArea);
  gov.areas.forEach(a => grid.appendChild(card(L(a.name), () => { state.area = a.id; render(); },
    { small: joinSmall(a.children && a.children.length ? t().subCount(a.children.filter(c => !c.parent).length) : '', itemsTxt(propCount(l => l.area === a.id))), tools: editTools(a, gov.areas) })));
  grid.appendChild(addCard(t().addArea, async () => {
    const r = await ask(t().newArea(L(gov.name)), nameFields());
    if (hasName(r)) { gov.areas.push({ id: uid(), name: { ar: r.ar, zh: r.zh }, children: [] }); save(); render(); }
  }));
}
function stepSubAreas(area) {
  heading(L(area.name), t().pickSub);
  area.children.filter(c => !c.parent).forEach(c => {
    const kn = kidsOf(area, c).length;
    grid.appendChild(card(L(c.name), () => { state.sub = c.id; render(); },
      { small: joinSmall(kn ? t().kidsN(kn) : '', itemsTxt(propCount(l => subIdsOf(area, c).includes(l.sub)))), tools: editTools(c, area.children) }));
  });
  grid.appendChild(card(t().all(L(area.name)), () => { state.skipSub = true; render(); }, { small: itemsTxt(propCount(l => l.area === area.id)) }));
  grid.appendChild(addCard(t().addSub, async () => {
    const r = await ask(t().newSub, nameFields());
    if (hasName(r)) { area.children.push({ id: uid(), name: { ar: r.ar, zh: r.zh } }); save(); render(); }
  }));
}

const ICONS = {
  rent: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="32" r="11"/><circle cx="22" cy="32" r="3.5"/><path d="M33 32h26M50 32v9M58 32v7"/></svg>',
  sale: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30 32 10l24 20"/><path d="M14 26v28h36V26"/><path d="M26 54V38h12v16"/><path d="M44 8h8v8"/></svg>'
};
function stepDeal(area) {
  const sb = (area.children || []).find(c => c.id === state.sub);
  const grp = curGroup(); if (grp) subBar(grp);              // يحدد owner/الفلتر
  const kid = chosenKid(grp);
  heading(t().whatLooking(L(kid ? kid.name : sb ? sb.name : area.name)), t().pickDeal);
  grid.className = 'deals';
  if (grp) grid.appendChild(subBar(grp));
  const okSubDeal = l => sb ? (grp ? (kid ? l.sub === kid.id : subIdsOf(area, sb).includes(l.sub)) : l.sub === sb.id) : (state.skipSub || !l.sub);
  Object.keys(t().deals).forEach(k => {
    const n = propCount(l => l.gov === state.gov && l.area === area.id && okSubDeal(l) && l.deal === k);
    const b = document.createElement('button'); b.className = 'deal deal-' + k;
    b.innerHTML = `<span class="ico">${ICONS[k]}</span><span class="word"></span><span class="note"></span><span class="go"></span>`;
    b.querySelector('.word').textContent = t().deals[k];
    b.querySelector('.note').textContent = t().itemsN(n) + ' · ' + t().dealNote[k];
    b.querySelector('.go').textContent = t().go;
    b.onclick = () => { state.deal = k; render(); };
    grid.appendChild(b);
  });
  const nameAr = kid ? kid.name.ar : sb ? sb.name.ar : area.name.ar;
  const names = [nameAr, ...(kid && sb ? [sb.name.ar] : [])];
  const gzs = (data.zones || []).filter(z => names.includes(z.forSub) || (Array.isArray(z.alsoFor) && z.alsoFor.some(n => names.includes(n))))
    .sort((a, b) => (b.forSub === nameAr ? 1 : 0) - (a.forSub === nameAr ? 1 : 0));
  gzs.forEach(gz => {
    const bn = document.createElement('button'); bn.className = 'zbanner';
    bn.innerHTML = `<span class="bico">${IC.pin}</span><span class="btxt"><b></b><small></small></span><span class="bgo"></span>`;
    bn.querySelector('b').textContent = L(gz.name); bn.querySelector('small').textContent = L(gz.blurb) || L(gz.tag);
    bn.querySelector('.bgo').textContent = t().bannerGo;
    bn.onclick = () => { state.ret = { gov: state.gov, area: state.area, sub: state.sub, skipSub: state.skipSub }; state.info = true; state.zone = gz.id; render(); window.scrollTo(0, 0); };
    grid.appendChild(bn);
  });
}
function stepType() {
  heading(t().pickType, t().deals[state.deal]);
  const grp = curGroup(); if (grp) grid.appendChild(subBar(grp, l => l.deal === state.deal));
  const gov = data.governorates.find(g => g.id === state.gov);
  const area = gov && gov.areas.find(a => a.id === state.area);
  const sub = area && (area.children || []).find(c => c.id === state.sub);
  const kid = chosenKid(grp);
  const okSub = l => sub ? (grp ? (kid ? l.sub === kid.id : subIdsOf(area, sub).includes(l.sub)) : l.sub === sub.id) : (state.skipSub || !l.sub);
  Object.entries(t().types).filter(([k]) => k !== 'factory').forEach(([k, v]) => {
    const n = gov && area ? data.listings.filter(l => l.gov === gov.id && l.area === area.id && okSub(l) && l.deal === state.deal && l.type === k).length : 0;
    grid.appendChild(card(v, () => { state.type = k; render(); }, { big: true, small: t().itemsN(n) }));
  });
}
/* ====== العقارات: القائمة + التفاصيل + السلايدر ====== */
const S = p => (window.IMG && window.IMG[p]) || p;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  bed: svg('<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>'),
  bath: svg('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>'),
  size: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  floor: svg('<path d="M4 20h5v-5h5v-5h6"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  check: svg('<path d="M5 12l5 5L20 7"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  cam: svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  left: svg('<path d="M15 5l-7 7 7 7"/>'), right: svg('<path d="M9 5l7 7-7 7"/>'),
  home: svg('<path d="M3 11l9-7 9 7M5 10v10h14V10"/>')
};
const lines = v => (v || '').split('\n').map(x => x.trim()).filter(Boolean);
const feats = l => (l.features && ((l.features[lang] && l.features[lang].length) ? l.features[lang] : l.features.ar)) || [];
const okAvail = l => l.avail !== false;
const availText = l => t().availLbl[l.deal][okAvail(l) ? 0 : 1];
function fmtPrice(l) {
  const n = Number(String(l.price).replace(/[^\d.]/g, ''));
  return n ? n.toLocaleString('en-US') : (l.price || '');
}
const unitText = l => l.unit ? L(l.unit) : (l.deal === 'rent' ? t().perMonth : t().currency);
const pathNames = (gov, area, sub) => gov && area ? [L(gov.name), L(area.name), sub && L(sub.name)].filter(Boolean).join(' › ') : '';
const industrialZones = () => (data.zones || []).filter(z => !z.forSub && !z.pinned && z.kind !== 'realestate');
const zoneName = id => { const z = (data.zones || []).find(x => x.id === id); return z ? L(z.name) : ''; };

/* ====== ترتيب القوائم + فلتر المصدر ====== */
const LF = { sort: 'priceAsc', src: '' };
const numOf = v => { const n = Number(String(v == null ? '' : v).replace(/[^\d.]/g, '')); return n > 0 ? n : null; };
const priceKey = l => { const n = numOf(l.price); if (n == null) return null; return /دولار/.test(l.unit && l.unit.ar || '') ? n * 50 : n; };
const cmpKey = (fa, dir) => (a, b) => { const x = fa(a), y = fa(b); if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; return (x - y) * dir; };
const SORTERS = {
  priceAsc: cmpKey(priceKey, 1), priceDesc: cmpKey(priceKey, -1),
  roomsAsc: cmpKey(l => numOf(l.rooms), 1), roomsDesc: cmpKey(l => numOf(l.rooms), -1),
  sizeAsc: cmpKey(l => numOf(l.size), 1), sizeDesc: cmpKey(l => numOf(l.size), -1)
};
function sortedList(list) {
  const by = SORTERS[LF.sort] || SORTERS.priceAsc, tie = SORTERS.priceAsc;
  return list.filter(l => !LF.src || l.source === LF.src).slice().sort((a, b) => by(a, b) || tie(a, b));
}
function listBar(total) {
  const bar = document.createElement('div'); bar.className = 'lbar';
  const sel = document.createElement('select'); sel.setAttribute('aria-label', t().sortL);
  Object.keys(t().sorts).forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = t().sorts[k]; if (k === LF.sort) o.selected = true; sel.appendChild(o); });
  sel.onchange = () => { LF.sort = sel.value; render(); };
  const lab = document.createElement('label'); lab.className = 'lsort'; const sp = document.createElement('span'); sp.textContent = t().sortL; lab.append(sp, sel);
  const chips = document.createElement('div'); chips.className = 'lchips';
  [['', t().srcAll], ['owner', t().srcOwner], ['broker', t().srcBroker]].forEach(([k, txt]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pchip' + (LF.src === k ? ' on' : ''); b.textContent = txt;
    b.onclick = () => { LF.src = k; render(); }; chips.appendChild(b);
  });
  bar.append(lab, chips); return bar;
}
const isRahma = l => !!(l.owner && (l.owner.ar === 'رحمة' || l.owner.zh === 'Rahma')); // إعلانات رحمة تتميز بشارة صفراء
const srcLabel = l => l.source === 'owner' ? t().srcOwner : l.source === 'broker' ? t().srcBroker : t().srcNone;
function srcSelect(l) {
  const sel = document.createElement('select'); sel.className = 'srcsel'; sel.title = t().srcL; sel.setAttribute('aria-label', t().srcL);
  [['', t().srcNone], ['owner', t().srcOwner], ['broker', t().srcBroker]].forEach(([k, txt]) => { const o = document.createElement('option'); o.value = k; o.textContent = t().srcL + ': ' + txt; if ((l.source || '') === k) o.selected = true; sel.appendChild(o); });
  sel.onclick = e => e.stopPropagation(); sel.onkeydown = e => e.stopPropagation();
  sel.onchange = () => { l.source = sel.value; l.srcSet = true; save(); render(); };
  return sel;
}

function listingCard(l) {
  const a = document.createElement('article');
  a.className = 'lcard' + (okAvail(l) ? '' : ' na'); a.tabIndex = 0; a.setAttribute('role', 'button');
  const imgs = l.images || [];
  a.innerHTML = `
    <div class="cover">${imgs[0] ? `<img src="${esc(S(imgs[0]))}" alt="" loading="lazy">` : `<div class="noimg">${IC.home}</div>`}
      <span class="badge ${okAvail(l) ? 'ok' : 'no'}">${esc(availText(l))}</span>
      <span class="srcb ${esc(l.source || 'none')}">${esc(srcLabel(l))}</span>
      ${isRahma(l) ? `<span class="rbadge">${esc(L(l.owner))}</span>` : ''}
      ${imgs.length > 1 ? `<span class="pcount">${IC.cam}${imgs.length}</span>` : ''}</div>
    <div class="lbody">
      <h3>${esc(L(l.title))}</h3>
      ${L(l.loc) ? `<p class="loc">${IC.pin}<span>${esc(L(l.loc))}</span></p>` : ''}
      <div class="meta">
        ${l.rooms ? `<span class="chip rooms">${IC.bed}${esc(t().roomsN(+l.rooms))}</span>` : ''}
        ${l.baths ? `<span class="chip">${IC.bath}${esc(t().bathsN(+l.baths))}</span>` : ''}
        ${l.size ? `<span class="chip">${IC.size}${esc(t().sizeN(l.size))}</span>` : ''}
      </div>
      <div class="lprice">${numOf(l.price) || l.price ? `<b>${esc(fmtPrice(l))}</b> <small>${esc(unitText(l))}</small>` : `<small class="nop">${esc(t().noPrice)}</small>`}</div>
    </div>`;
  const open = e => { if (e.target.closest('.tools')) return; state.listing = l.id; render(); window.scrollTo(0, 0); };
  a.onclick = open; a.onkeydown = e => { if (e.key === 'Enter') open(e); };
  const tl = document.createElement('div'); tl.className = 'tools';
  [[t().markAs(t().availLbl[l.deal][okAvail(l) ? 1 : 0]), '', () => toggleAvail(l)], [t().editBtn, '', () => editListing(l)], [t().del, 'del', () => remove(data.listings, l)]].forEach(([txt, cls, fn]) => {
    const s = document.createElement('span'); s.textContent = txt; s.className = cls; s.onclick = e => { e.stopPropagation(); fn(); }; tl.appendChild(s);
  });
  tl.appendChild(srcSelect(l));
  a.appendChild(tl);
  return a;
}

function stepListings(gov, area, sub) {
  const grp = sub && kidsOf(area, sub).length ? { area, sub } : null;
  if (grp) subBar(grp);
  const kid = chosenKid(grp);
  heading(t().listTitle(t().types[state.type], t().deals[state.deal]), pathNames(gov, area, kid || sub));
  grid.className = 'lgrid';
  if (grp) grid.appendChild(subBar(grp, l => l.deal === state.deal && l.type === state.type));
  const okSub = l => sub ? (grp ? (kid ? l.sub === kid.id : subIdsOf(area, sub).includes(l.sub)) : l.sub === sub.id) : (state.skipSub || !l.sub);
  const mine = data.listings.filter(l => l.gov === gov.id && l.area === area.id
    && okSub(l) && l.deal === state.deal && l.type === state.type);
  if (!mine.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = t().empty; grid.appendChild(e); }
  grid.appendChild(listBar());
  const shownL = sortedList(mine);
  if (mine.length && !shownL.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = t().empty; grid.appendChild(e); }
  shownL.forEach(l => grid.appendChild(listingCard(l)));
  grid.appendChild(addCard(t().addListing, () => editListing(null, { gov, area, sub: kid || sub })));
}


/* ====== الصفحة الرئيسية: قسمين (عقارات / مصانع) ====== */
const SECART = {
  prop: '<svg viewBox="0 0 120 90" fill="none" aria-hidden="true"><g class="bld"><rect x="8" y="34" width="26" height="50" rx="3"/><rect x="40" y="12" width="32" height="72" rx="3"/><rect x="78" y="28" width="30" height="56" rx="3"/></g><g class="win"><rect x="14" y="42" width="6" height="6" rx="1"/><rect x="22" y="42" width="6" height="6" rx="1"/><rect x="14" y="54" width="6" height="6" rx="1"/><rect x="22" y="54" width="6" height="6" rx="1"/><rect x="47" y="20" width="7" height="7" rx="1"/><rect x="58" y="20" width="7" height="7" rx="1"/><rect x="47" y="34" width="7" height="7" rx="1"/><rect x="58" y="34" width="7" height="7" rx="1"/><rect x="47" y="48" width="7" height="7" rx="1"/><rect x="58" y="48" width="7" height="7" rx="1"/><rect x="85" y="36" width="6" height="6" rx="1"/><rect x="96" y="36" width="6" height="6" rx="1"/><rect x="85" y="48" width="6" height="6" rx="1"/><rect x="96" y="48" width="6" height="6" rx="1"/></g><path class="ground" d="M2 85h116"/></svg>',
  fact: '<svg viewBox="0 0 120 90" fill="none" aria-hidden="true"><circle class="smoke s1" cx="88" cy="24" r="5"/><circle class="smoke s2" cx="94" cy="14" r="7"/><circle class="smoke s3" cx="86" cy="5" r="6"/><g class="bld"><rect x="80" y="26" width="12" height="40" rx="2"/><path d="M8 84V46l22 13V46l22 13V46l22 13v25z"/></g><g class="win"><rect x="14" y="66" width="8" height="8" rx="1"/><rect x="30" y="66" width="8" height="8" rx="1"/><rect x="46" y="66" width="8" height="8" rx="1"/><rect x="62" y="66" width="8" height="8" rx="1"/></g><rect class="bld" x="74" y="64" width="40" height="20" rx="3"/><path class="ground" d="M2 85h116"/></svg>'
};
function stepHome() {
  heading(t().homeTitle, t().homeSub);
  grid.className = 'home';
  [['prop', t().secProp, t().secPropS], ['fact', t().secFact, t().secFactS]].forEach(([k, name, note]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'sec sec-' + k;
    b.innerHTML = `<span class="art">${SECART[k]}</span><span class="cnt"></span><span class="word"></span><span class="note"></span><span class="go"></span>`;
    const total = k === 'prop' ? propCount(() => true) : data.listings.filter(l => l.type === 'factory').length;
    b.querySelector('.cnt').textContent = k === 'fact' ? t().factN(total) : t().itemsN(total);
    b.querySelector('.word').textContent = name; b.querySelector('.note').textContent = note; b.querySelector('.go').textContent = t().go;
    b.onclick = () => { state.mode = k; render(); window.scrollTo(0, 0); };
    grid.appendChild(b);
  });
}

/* ====== قسم المصانع: منطقة صناعية ← بيع/إيجار ← القائمة ====== */
function renderFact() {
  const z = state.fzone && industrialZones().find(x => x.id === state.fzone);
  if (!z) { state.fzone = null; state.deal = null; state.listing = null; return stepFZones(); }
  if (!state.deal) return stepFDeal(z);
  const cur = state.listing && data.listings.find(l => l.id === state.listing);
  if (cur) return stepDetail(cur, null, null, null);
  state.listing = null;
  stepFListings(z);
}
function stepFZones() {
  heading(t().secFact, t().pickFZoneSub);
  grid.className = 'grid fzones';
  industrialZones().forEach(z => {
    const n = data.listings.filter(l => l.type === 'factory' && l.zone === z.id).length;
    grid.appendChild(card(L(z.name), () => { state.fzone = z.id; render(); window.scrollTo(0, 0); },
      { big: true, small: [L(z.tag), n ? t().factN(n) : ''].filter(Boolean).join(' · ') }));
  });
  const bn = document.createElement('button'); bn.className = 'zbanner';
  bn.innerHTML = `<span class="bico">${IC.size}</span><span class="btxt"><b></b><small></small></span><span class="bgo"></span>`;
  bn.querySelector('b').textContent = t().infoTitle; bn.querySelector('small').textContent = t().infoSub;
  bn.querySelector('.bgo').textContent = t().bannerGo; bn.onclick = () => reset({ info: true });
  grid.appendChild(bn);
}
function stepFDeal(z) {
  heading(t().whatLooking(L(z.name)), t().pickDeal);
  grid.className = 'deals';
  Object.keys(t().deals).forEach(k => {
    const n = data.listings.filter(l => l.type === 'factory' && l.zone === z.id && l.deal === k).length;
    const b = document.createElement('button'); b.className = 'deal deal-' + k;
    b.innerHTML = `<span class="ico">${ICONS[k]}</span><span class="word"></span><span class="note"></span><span class="go"></span>`;
    b.querySelector('.word').textContent = t().deals[k]; b.querySelector('.note').textContent = t().factN(n) + ' · ' + t().factDealNote[k]; b.querySelector('.go').textContent = t().go;
    b.onclick = () => { state.deal = k; render(); };
    grid.appendChild(b);
  });
  const bn = document.createElement('button'); bn.className = 'zbanner';
  bn.innerHTML = `<span class="bico">${IC.pin}</span><span class="btxt"><b></b><small></small></span><span class="bgo"></span>`;
  bn.querySelector('b').textContent = t().zoneGuide + ' – ' + L(z.name); bn.querySelector('small').textContent = L(z.blurb) || L(z.tag);
  bn.querySelector('.bgo').textContent = t().bannerGo;
  bn.onclick = () => { state.ret = { mode: 'fact', fzone: z.id }; state.info = true; state.zone = z.id; render(); window.scrollTo(0, 0); };
  grid.appendChild(bn);
}
function stepFListings(z) {
  heading(t().listTitle(t().types.factory, t().deals[state.deal]), L(z.name));
  grid.className = 'lgrid';
  const mine = data.listings.filter(l => l.type === 'factory' && l.zone === z.id && l.deal === state.deal);
  if (!mine.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = t().empty; grid.appendChild(e); }
  grid.appendChild(listBar());
  const shownF = sortedList(mine);
  if (mine.length && !shownF.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = t().empty; grid.appendChild(e); }
  shownF.forEach(l => grid.appendChild(listingCard(l)));
  grid.appendChild(addCard(t().addFactory, () => editListing(null, { zone: z })));
}

/* نموذج إضافة / تعديل عقار */
async function editListing(l, ctx) {
  const T_ = t(), tag = { ar: T_.tagAr, zh: T_.tagZh };
  const val = (key, lg) => { const v = l && l[key] && l[key][lg]; return Array.isArray(v) ? v.join('\n') : (v || ''); };
  const pair = (k, label, key, extra = {}) => [['ar', 'rtl'], ['zh', 'ltr']].map(([lg, dir]) =>
    ({ name: k + lg, label: label + tag[lg], value: val(key, lg), dir, half: true, ...extra }));
  const isFact = l ? l.type === 'factory' : !!(ctx && ctx.zone);
  const r = await ask(isFact ? (l ? T_.editFactory : T_.newFactory) : (l ? T_.editListing : T_.newListing), [
    ...pair('t', T_.fld.title, 'title'), ...pair('l', T_.fld.loc, 'loc'), ...pair('f', T_.fld.floor, 'floor'),
    ...pair('c', T_.fld.comm, 'commission'), ...pair('n', T_.fld.note, 'note'),
    ...pair('d', T_.fld.feat, 'features', { textarea: true, rows: 5 }),
    { name: 'price', label: T_.price, value: l ? l.price : '', half: true },
    ...(isFact ? [] : [{ name: 'rooms', label: T_.roomsF, type: 'number', value: l ? l.rooms : '', half: true },
      { name: 'baths', label: T_.bathsF, type: 'number', value: l ? l.baths : '', half: true }]),
    { name: 'size', label: T_.sizeF, type: 'number', value: l ? l.size : '', half: true },
    { name: 'avail', label: T_.availF, type: 'select', half: true, value: l && !okAvail(l) ? '0' : '1',
      options: [['1', T_.availLbl[l ? l.deal : state.deal][0]], ['0', T_.availLbl[l ? l.deal : state.deal][1]]] },
    { name: 'phone', label: T_.phoneF, value: l ? l.phone : '', half: true, dir: 'ltr' },
    { name: 'source', label: T_.srcL, type: 'select', half: true, value: l && l.source || '', options: [['', T_.srcNone], ['owner', T_.srcOwner], ['broker', T_.srcBroker]] },
    { name: 'images', label: T_.imagesF, type: 'images', value: l ? l.images : [] }
  ]);
  if (!r || !(r.tar || r.tzh)) return;
  const obj = {
    title: { ar: r.tar, zh: r.tzh }, loc: { ar: r.lar, zh: r.lzh }, floor: { ar: r.far, zh: r.fzh },
    commission: { ar: r.car, zh: r.czh }, note: { ar: r.nar, zh: r.nzh },
    features: { ar: lines(r.dar), zh: lines(r.dzh) },
    price: r.price, rooms: isFact ? '' : r.rooms, baths: isFact ? '' : r.baths, size: r.size, avail: r.avail === '1', phone: r.phone, source: r.source, images: r.images
  };
  if (l) { if ((l.source || '') !== (obj.source || '')) l.srcSet = true; Object.assign(l, obj); }
  else if (ctx.zone) data.listings.push({ id: uid(), gov: null, area: null, sub: null, zone: ctx.zone.id, deal: state.deal, type: 'factory', ...obj });
  else data.listings.push({ id: uid(), gov: ctx.gov.id, area: ctx.area.id, sub: ctx.sub ? ctx.sub.id : null,
    deal: state.deal, type: state.type, ...obj });
  save(); render();
}

/* صفحة تفاصيل العقار */
function stepDetail(l, gov, area, sub) {
  heading(L(l.title), l.type === 'factory' ? zoneName(l.zone) : pathNames(gov, area, sub));
  grid.className = 'detail';
  const imgs = l.images || [], rtl = lang === 'ar';
  const prevI = rtl ? IC.right : IC.left, nextI = rtl ? IC.left : IC.right;
  const wrap = document.createElement('div');

  const bar = document.createElement('div'); bar.className = 'dbar';
  const back = document.createElement('button'); back.className = 'btn ghost dark'; back.textContent = t().back;
  back.onclick = () => { state.listing = null; render(); };
  const ed = document.createElement('div'); ed.className = 'dedit';
  [[t().markAs(t().availLbl[l.deal][okAvail(l) ? 1 : 0]), () => toggleAvail(l)], [t().editBtn, () => editListing(l)], [t().del, () => { if (confirm(t().confirmDel)) { markSeedDeleted(l); data.listings.splice(data.listings.indexOf(l), 1); state.listing = null; save(); render(); } }]]
    .forEach(([txt, fn], i) => { const b = document.createElement('button'); b.className = 'btn' + (i === 2 ? ' danger' : ''); b.textContent = txt; b.onclick = fn; ed.appendChild(b); });
  ed.appendChild(srcSelect(l));
  bar.append(ed); wrap.appendChild(bar);

  /* السلايدر: كل الصور بنفس المقاس */
  const gal = document.createElement('div'); gal.className = 'gallery'; gal.tabIndex = 0;
  if (!imgs.length) gal.innerHTML = `<div class="noimg big">${IC.home}<span>${esc(t().noPhoto)}</span></div>`;
  else {
    gal.innerHTML = imgs.map((s, i) => `<div class="slide${i ? '' : ' on'}"><div class="bg"></div><img src="${esc(S(s))}" alt="" ${i ? 'loading="lazy"' : ''}></div>`).join('')
      + `<span class="badge ${okAvail(l) ? 'ok' : 'no'} gbadge">${esc(availText(l))}</span><span class="srcb gsrc ${esc(l.source || 'none')}">${esc(srcLabel(l))}</span>${isRahma(l) ? `<span class="rbadge gr">${esc(L(l.owner))}</span>` : ''}<span class="count"></span>`
      + (imgs.length > 1 ? `<button class="nav prev" aria-label="${esc(t().prevPhoto)}">${prevI}</button><button class="nav next" aria-label="${esc(t().nextPhoto)}">${nextI}</button>` : '');
    gal.querySelectorAll('.slide .bg').forEach((b, i) => b.style.backgroundImage = `url("${S(imgs[i])}")`);
  }
  wrap.appendChild(gal);
  let thumbs = null;
  if (imgs.length > 1) {
    thumbs = document.createElement('div'); thumbs.className = 'thumbs';
    thumbs.innerHTML = imgs.map((s, i) => `<button class="${i ? '' : 'on'}" aria-label="${i + 1}"><img src="${esc(S(s))}" alt=""></button>`).join('');
    wrap.appendChild(thumbs);
  }
  const gt = document.createElement('div'); gt.className = 'gtools rowtools';
  const fileIn = document.createElement('input'); fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.multiple = true; fileIn.hidden = true;
  fileIn.onchange = async () => { l.images = l.images || []; for (const fl of fileIn.files) l.images.push(await shrink(fl)); save(); render(); };
  [[t().addPhoto, '', () => fileIn.click()],
   [t().coverPhoto, '', () => { if (cur > 0) { l.images.unshift(l.images.splice(cur, 1)[0]); save(); render(); } }],
   [t().delPhoto, 'del', () => { if (imgs.length && confirm(t().confirmDel)) { l.images.splice(cur, 1); save(); render(); } }]].forEach(([txt, cls, fn]) => {
    const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = txt; bt.className = cls; bt.onclick = fn; gt.appendChild(bt);
  });
  gt.appendChild(fileIn); wrap.appendChild(gt);
  let cur = 0;
  const go = n => {
    cur = (n + imgs.length) % imgs.length;
    gal.querySelectorAll('.slide').forEach((e, i) => e.classList.toggle('on', i === cur));
    if (thumbs) { thumbs.querySelectorAll('button').forEach((e, i) => e.classList.toggle('on', i === cur)); thumbs.children[cur].scrollIntoView({ block: 'nearest', inline: 'center' }); }
    gal.querySelector('.count').textContent = (cur + 1) + ' / ' + imgs.length;
  };
  if (imgs.length) {
    go(0);
    if (imgs.length > 1) {
      gal.querySelector('.prev').onclick = () => go(cur - 1); gal.querySelector('.next').onclick = () => go(cur + 1);
      thumbs.querySelectorAll('button').forEach((b, i) => b.onclick = () => go(i));
      gal.onkeydown = e => { if (e.key === 'ArrowLeft') go(cur + (rtl ? 1 : -1)); if (e.key === 'ArrowRight') go(cur + (rtl ? -1 : 1)); };
      let x0 = null;
      gal.ontouchstart = e => x0 = e.touches[0].clientX;
      gal.ontouchend = e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) go(cur + ((dx > 0) === rtl ? 1 : -1)); };
    }
  }

  /* البيانات */
  const mb = (act, txt, extra = '', cls = '') => `<button type="button" class="${cls}" data-act="${act}" ${extra}>${esc(txt)}</button>`;
  const facts = [
    l.rooms && [IC.bed, t().roomsN(+l.rooms)], l.baths && [IC.bath, t().bathsN(+l.baths)],
    l.size && [IC.size, t().sizeN(l.size)], L(l.floor) && [IC.floor, L(l.floor)]
  ].filter(Boolean);
  const base = [['loc', t().locationL, L(l.loc)], ['floor', t().floorL, L(l.floor)], ['size', t().sizeL, l.size ? t().sizeN(l.size) : ''],
    ['commission', t().commissionL, L(l.commission)], ['note', t().noteL, L(l.note)]].filter(r => r[2]);
  const rowsHtml = base.map(r => `<dt>${esc(r[1])}</dt><dd><span>${esc(r[2])}</span><span class="rowtools">${mb('row-edit', t().editBtn, `data-key="${r[0]}"`)}${mb('row-del', t().del, `data-key="${r[0]}"`, 'del')}</span></dd>`).join('')
    + (l.extra || []).map((r, i) => `<dt>${esc(L(r.k))}</dt><dd><span>${esc(L(r.v))}</span><span class="rowtools">${mb('x-edit', t().editBtn, `data-i="${i}"`)}${mb('x-del', t().del, `data-i="${i}"`, 'del')}</span></dd>`).join('')
    + `<dt>${esc(t().statusL)}</dt><dd><span>${esc(availText(l))}</span><span class="rowtools">${mb('avail', t().markAs(t().availLbl[l.deal][okAvail(l) ? 1 : 0]))}</span></dd>`;
  const fl = feats(l);
  const phones = [l.phone, l.phone2].filter(Boolean);
  const body = document.createElement('div'); body.className = 'dbody';
  body.innerHTML = `
    <div class="dmain">
      ${facts.length ? `<div class="facts">${facts.map(f => `<div class="fact">${f[0]}<span>${esc(f[1])}</span></div>`).join('')}</div>` : ''}
      <div class="rowtools facttools">${mb('facts', t().editFacts)}</div>
      <section><h2>${esc(t().featuresH)}</h2>
        <ul class="chips">${fl.map((x, i) => `<li>${IC.check}<span>${esc(x)}</span><span class="rowtools">${mb('f-edit', t().editBtn, `data-i="${i}"`)}${mb('f-del', t().del, `data-i="${i}"`, 'del')}</span></li>`).join('')}</ul>
        <div class="rowtools">${mb('f-add', '+ ' + t().addFeat)}</div></section>
      <section><h2>${esc(t().detailsH)}</h2><dl class="rows">${rowsHtml}</dl>
        <div class="rowtools">${mb('x-add', '+ ' + t().addInfo)}</div></section>
    </div>
    <aside class="dside">
      <div class="pbox"><div class="pnum">${esc(fmtPrice(l))}</div><div class="punit">${esc(unitText(l))}</div>
        <span class="badge ${okAvail(l) ? 'ok' : 'no'}">${esc(availText(l))}</span>
        <div class="rowtools">${mb('price', t().editPrice)}</div></div>
      ${phones.length ? `<div class="owner"><h3>${esc(t().ownerL)}</h3>${L(l.owner) ? `<div class="oname">${esc(L(l.owner))}</div>` : ''}
        ${phones.map(p => `<div class="ph" dir="ltr">${esc(p)}</div><a class="call" href="tel:${esc(String(p).replace(/[^\d+]/g, ''))}">${IC.phone}${esc(t().callOwner)}</a>`).join('')}
        <div class="rowtools">${mb('contact', t().editContact)}${mb('contact-del', t().delPhone, '', 'del')}</div></div>`
      : `<div class="owner rowtools-only"><div class="rowtools">${mb('contact', '+ ' + t().addContact)}</div></div>`}
    </aside>`;
  const refresh = () => { save(); render(); };
  const two = (name, label, o) => (o = o || {}, [
    { name: name + 'a', label: label + t().tagAr, value: o.ar || '', half: true, dir: 'rtl' },
    { name: name + 'z', label: label + t().tagZh, value: o.zh || '', half: true, dir: 'ltr' }]);
  body.onclick = async e => {
    const bt = e.target.closest('[data-act]'); if (!bt) return;
    const act = bt.dataset.act, i = +bt.dataset.i, key = bt.dataset.key;
    if (act === 'avail') { l.avail = !okAvail(l); return refresh(); }
    if (act === 'row-del') { l[key] = key === 'size' ? '' : { ar: '', zh: '' }; return refresh(); }
    if (act === 'row-edit') {
      if (key === 'size') { const r = await ask(t().editBtn, [{ name: 'v', label: t().sizeF, type: 'number', value: l.size }]); if (r) { l.size = r.v; refresh(); } return; }
      const r = await ask(t().editBtn, two('v', ({ loc: t().locationL, floor: t().floorL, commission: t().commissionL, note: t().noteL })[key], l[key] || {}));
      if (r) { l[key] = { ar: r.va, zh: r.vz }; refresh(); } return;
    }
    if (act === 'x-add' || act === 'x-edit') {
      const row = act === 'x-edit' ? l.extra[i] : null;
      const r = await ask(row ? t().editRow : t().addInfo, [...two('k', t().keyL, row && row.k), ...two('v', t().valL, row && row.v)]);
      if (r && (r.ka || r.kz)) { const o = { k: { ar: r.ka, zh: r.kz }, v: { ar: r.va, zh: r.vz } }; if (row) l.extra[i] = o; else (l.extra = l.extra || []).push(o); refresh(); } return;
    }
    if (act === 'x-del') { l.extra.splice(i, 1); return refresh(); }
    if (act === 'f-add' || act === 'f-edit') {
      l.features = l.features || { ar: [], zh: [] };
      const cur0 = act === 'f-edit' ? { ar: (l.features.ar || [])[i], zh: (l.features.zh || [])[i] } : {};
      const r = await ask(act === 'f-edit' ? t().editBtn : t().addFeat, two('f', t().featL, cur0));
      if (r && (r.fa || r.fz)) {
        if (act === 'f-edit') { l.features.ar[i] = r.fa; l.features.zh[i] = r.fz; } else { l.features.ar.push(r.fa); l.features.zh.push(r.fz); }
        refresh();
      } return;
    }
    if (act === 'f-del') { ['ar', 'zh'].forEach(lg => { if (l.features && l.features[lg]) l.features[lg].splice(i, 1); }); return refresh(); }
    if (act === 'facts') {
      const r = await ask(t().editFacts, [{ name: 'rooms', label: t().roomsF, type: 'number', value: l.rooms, half: true },
        { name: 'baths', label: t().bathsF, type: 'number', value: l.baths, half: true }, { name: 'size', label: t().sizeF, type: 'number', value: l.size, half: true }]);
      if (r) { Object.assign(l, { rooms: r.rooms, baths: r.baths, size: r.size }); refresh(); } return;
    }
    if (act === 'price') {
      const r = await ask(t().editPrice, [{ name: 'price', label: t().price, value: l.price, half: true }, ...two('u', t().unitL, l.unit || {})]);
      if (r) { l.price = r.price; l.unit = (r.ua || r.uz) ? { ar: r.ua, zh: r.uz } : null; refresh(); } return;
    }
    if (act === 'contact') {
      const r = await ask(t().editContact, [...two('o', t().ownerName, l.owner || {}), { name: 'p1', label: t().phone1, value: l.phone || '', half: true, dir: 'ltr' },
        { name: 'p2', label: t().phone2, value: l.phone2 || '', half: true, dir: 'ltr' }]);
      if (r) { Object.assign(l, { owner: (r.oa || r.oz) ? { ar: r.oa, zh: r.oz } : null, phone: r.p1, phone2: r.p2 }); refresh(); } return;
    }
    if (act === 'contact-del') { if (confirm(t().confirmDel)) { Object.assign(l, { phone: '', phone2: '', owner: null }); refresh(); } }
  };
  wrap.appendChild(body);
  grid.appendChild(wrap);
}

function toggleAvail(l) { l.avail = !okAvail(l); save(); render(); }

/* ====== تعديل / حذف ====== */
async function editName(obj) {
  const r = await ask(t().editName, nameFields(obj.name));
  if (hasName(r)) { obj.name = { ar: r.ar, zh: r.zh }; save(); render(); }
}
function remove(arr, obj) {
  if (!confirm(t().confirmDel)) return;
  if (arr === data.listings) markSeedDeleted(obj);
  arr.splice(arr.indexOf(obj), 1); save(); render();
}

/* ====== مسار التنقل ====== */
function drawCrumbs(parts) {
  const nav = $('crumbs'); nav.innerHTML = '';
  parts.forEach(([txt, fn], i) => {
    if (i) { const sp = document.createElement('span'); sp.className = 'sep'; sp.textContent = '›'; nav.appendChild(sp); }
    const b = document.createElement('button'); b.textContent = txt; b.onclick = fn; nav.appendChild(b);
  });
}
function renderCrumbs() {
  if (state.req) return drawCrumbs([[t().home, () => reset()], [t().reqTitle, () => {}]]);
  if (state.info) {
    const z = state.zone && (data.zones || []).find(x => x.id === state.zone);
    let parts = [[t().home, () => reset()]];
    if (state.ret && state.ret.mode === 'fact') {
      const fz = (data.zones || []).find(x => x.id === state.ret.fzone);
      parts.push([t().secFact, () => reset({ mode: 'fact' })]);
      if (fz) parts.push([L(fz.name), () => reset({ mode: 'fact', fzone: fz.id })]);
    } else if (state.ret) {
      const g = data.governorates.find(x => x.id === state.ret.gov), a = g && g.areas.find(x => x.id === state.ret.area);
      const sb = a && (a.children || []).find(x => x.id === state.ret.sub);
      if (g) parts.push([L(g.name), () => reset({ gov: g.id })]);
      if (a) parts.push([L(a.name), () => reset({ gov: g.id, area: a.id })]);
      if (sb) parts.push([L(sb.name), () => reset({ gov: g.id, area: a.id, sub: sb.id })]);
    } else parts.push([t().info, () => reset({ info: true })]);
    if (z) parts.push([L(z.name), () => {}]);
    return drawCrumbs(parts);
  }
  const gov = data.governorates.find(g => g.id === state.gov);
  const area = gov && gov.areas.find(a => a.id === state.area);
  const sub = area && (area.children || []).find(c => c.id === state.sub);
  const parts = [[t().home, () => reset()]];
  if (state.mode === 'fact') {
    const fz = (data.zones || []).find(x => x.id === state.fzone);
    parts.push([t().secFact, () => reset({ mode: 'fact' })]);
    if (fz) parts.push([L(fz.name), () => reset({ mode: 'fact', fzone: fz.id })]);
    if (fz && state.deal) parts.push([t().deals[state.deal], () => { state.listing = null; render(); }]);
    const fcur = state.listing && data.listings.find(l => l.id === state.listing);
    if (fcur) parts.push([L(fcur.title), () => {}]);
    return drawCrumbs(parts);
  }
  if (state.mode === 'prop') parts.push([t().secProp, () => reset({ mode: 'prop' })]);
  if (gov) parts.push([L(gov.name), () => reset({ gov: gov.id })]);
  if (area) parts.push([L(area.name), () => reset({ gov: gov.id, area: area.id })]);
  if (sub) parts.push([L(sub.name), () => reset({ gov: gov.id, area: area.id, sub: sub.id })]);
  if (state.deal) parts.push([t().deals[state.deal], () => reset({ gov: gov.id, area: area.id, sub: state.sub, skipSub: state.skipSub, deal: state.deal })]);
  const cur = state.listing && data.listings.find(l => l.id === state.listing);
  if (state.type) parts.push([t().types[state.type], () => { state.listing = null; render(); }]);
  if (cur) parts.push([L(cur.title), () => {}]);
  const nav = $('crumbs'); nav.innerHTML = '';
  parts.forEach(([txt, fn], i) => {
    if (i) { const s = document.createElement('span'); s.className = 'sep'; s.textContent = '›'; nav.appendChild(s); }
    const b = document.createElement('button'); b.textContent = txt; b.onclick = fn; nav.appendChild(b);
  });
}
function reset(p = {}) { Object.assign(state, { mode: null, fzone: null, req: false, ret: null, info: false, zone: null, listing: null, gov: null, area: null, sub: null, skipSub: false, deal: null, type: null }, p); if (p.gov && !p.mode) state.mode = 'prop'; render(); }

/* ====== الرجوع خطوة لورا + زر الرجوع في المتصفح/الموبايل ====== */
function goBack() {
  if (state.req) { state.req = false; render(); window.scrollTo(0, 0); return; }
  if (state.info) {
    if (state.zone && state.ret) Object.assign(state, state.ret, { info: false, zone: null, ret: null, deal: null, type: null, listing: null });
    else if (state.zone) state.zone = null; else state.info = false;
    render(); window.scrollTo(0, 0); return;
  }
  if (state.mode === 'fact') {
    if (state.listing) state.listing = null;
    else if (state.deal) state.deal = null;
    else if (state.fzone) state.fzone = null;
    else state.mode = null;
    render(); window.scrollTo(0, 0); return;
  }
  const gov = data.governorates.find(g => g.id === state.gov);
  const area = gov && gov.areas.find(a => a.id === state.area);
  const hasSub = area && area.children && area.children.length;
  if (state.listing) state.listing = null;
  else if (state.type) state.type = null;
  else if (state.deal) state.deal = null;
  else if (state.area && hasSub && (state.sub || state.skipSub)) { state.sub = null; state.skipSub = false; }
  else if (state.area) { state.area = null; state.sub = null; state.skipSub = false; }
  else if (state.gov) state.gov = null;
  else state.mode = null;
  render();
  window.scrollTo(0, 0);
}
const snap = () => JSON.stringify([state.gov, state.area, state.sub, state.skipSub, state.deal, state.type, state.listing, state.info, state.zone, state.ret, state.req, state.mode, state.fzone]);
let lastSnap = null, lastViewKey = null;
function syncHistory(push) {
  const sn = snap();
  if (sn === lastSnap) return;
  try { if (lastSnap === null) history.replaceState(sn, ''); else if (push) history.pushState(sn, ''); } catch (e) {}
  lastSnap = sn;
}
window.addEventListener('popstate', e => {
  if (typeof e.state !== 'string') return;
  const [gov, area, sub, skipSub, deal, type, listing, info, zone, ret, req, mode, fzone] = JSON.parse(e.state);
  Object.assign(state, { mode: mode || null, fzone: fzone || null, req: !!req, gov, area, sub, skipSub, deal, type, listing, info: !!info, zone: zone || null, ret: ret || null });
  lastSnap = e.state; render(false);
});
$('backBtn').onclick = goBack;
$('infoBtn').onclick = () => reset({ info: true });
$('reqBtn').onclick = () => reset({ req: true });
$('editToggle').onclick = async () => { if (!state.editing && !(await requireAuth())) return; state.editing = !state.editing; render(); };
$('langToggle2').onclick = () => $('langToggle').click();
$('langToggle').onclick = () => {
  lang = lang === 'ar' ? 'zh' : 'ar';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  render();
};



/* ====== الطلبات (المطلوب / متى / لقينا كام / تم ولا لسه) ====== */
const REQ_ST = ['new', 'search', 'done', 'cancel'];
const reqF = { st: '', q: '' };
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = ds => { if (!ds) return ''; const d = new Date(ds + 'T00:00:00'); return isNaN(d) ? ds : d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'zh-CN', { year: 'numeric', month: 'short', day: 'numeric' }); };
const daysSince = ds => { const d = new Date(ds + 'T00:00:00'); if (isNaN(d)) return null; const n = new Date(); n.setHours(0, 0, 0, 0); return Math.max(0, Math.round((n - d) / 864e5)); };
const reqFoundYes = r => r && (r.foundYes != null ? !!r.foundYes : (r.found || 0) > 0);
const reqViewYes = r => r && (r.viewYes != null ? !!r.viewYes : (r.viewings || 0) > 0);
const reqDoneVal = r => !r ? 'no' : r.status === 'done' ? 'yes' : r.status === 'cancel' ? 'cancel' : 'no';
function askReqTable(r) {
  return new Promise(res => {
    const T_ = t();
    $('dlgTitle').textContent = r ? T_.reqEdit : T_.reqNew;
    const box = $('dlgFields'); box.innerHTML = ''; box.className = 'rtable-dlg';
    let fYes = reqFoundYes(r), vYes = reqViewYes(r), dVal = reqDoneVal(r);
    box.innerHTML = `
      <div class="rtable">
        <div class="rrow">
          <div class="rk">${esc(T_.reqColItem)}</div>
          <div class="rv"><textarea id="rq_what" rows="3" dir="auto" placeholder="${esc(T_.reqWhatPh)}"></textarea></div>
        </div>
        <div class="rrow">
          <div class="rk">${esc(T_.reqColFound)}</div>
          <div class="rv rctrl">
            <div class="rpills">
              <button type="button" class="rpill ${fYes ? 'on yes' : ''}" data-fy="yes">${esc(T_.reqYes)}</button>
              <button type="button" class="rpill ${!fYes ? 'on no' : ''}" data-fy="no">${esc(T_.reqNo)}</button>
            </div>
            <div class="rcnt-inp" id="rq_fcnt_wrap" ${fYes ? '' : 'hidden'}>
              <span>${esc(T_.reqColFoundCnt)}:</span>
              <input id="rq_found" type="number" min="1" dir="ltr">
            </div>
          </div>
        </div>
        <div class="rrow">
          <div class="rk">${esc(T_.reqColView)}</div>
          <div class="rv rctrl">
            <div class="rpills">
              <button type="button" class="rpill ${vYes ? 'on yes' : ''}" data-vy="yes">${esc(T_.reqYes)}</button>
              <button type="button" class="rpill ${!vYes ? 'on no' : ''}" data-vy="no">${esc(T_.reqNo)}</button>
            </div>
            <div class="rcnt-inp" id="rq_vcnt_wrap" ${vYes ? '' : 'hidden'}>
              <span>${esc(T_.reqColViewCnt)}:</span>
              <input id="rq_viewings" type="number" min="1" dir="ltr">
            </div>
          </div>
        </div>
        <div class="rrow">
          <div class="rk">${esc(T_.reqColDone)}</div>
          <div class="rv rctrl">
            <div class="rpills">
              <button type="button" class="rpill ${dVal === 'yes' ? 'on yes' : ''}" data-ds="yes">${esc(T_.reqYes)}</button>
              <button type="button" class="rpill ${dVal === 'no' ? 'on no' : ''}" data-ds="no">${esc(T_.reqNo)}</button>
              <button type="button" class="rpill ${dVal === 'cancel' ? 'on cancel' : ''}" data-ds="cancel">${esc(T_.reqCancelled)}</button>
            </div>
          </div>
        </div>
        <div class="rrow">
          <div class="rk">${esc(T_.reqColNotes)}</div>
          <div class="rv"><textarea id="rq_notes" rows="2" dir="auto"></textarea></div>
        </div>
        <div class="rrow">
          <div class="rk">${esc(T_.reqColWith)}</div>
          <div class="rv rwith-inp">
            <input id="rq_who" type="text" dir="auto" placeholder="${esc(T_.reqColWith)}">
            <input id="rq_phone" type="text" dir="ltr" placeholder="${esc(T_.reqPhone)}">
          </div>
        </div>
      </div>`;
    $('rq_what').value = r ? (r.what || '') : '';
    $('rq_found').value = r && r.found ? r.found : 1;
    $('rq_viewings').value = r && r.viewings ? r.viewings : 1;
    $('rq_notes').value = r ? (r.notes || '') : '';
    $('rq_who').value = r ? (r.who || '') : '';
    $('rq_phone').value = r ? (r.phone || '') : '';

    box.querySelectorAll('[data-fy]').forEach(b => b.onclick = () => {
      fYes = b.dataset.fy === 'yes';
      box.querySelectorAll('[data-fy]').forEach(x => x.className = 'rpill' + (x.dataset.fy === (fYes ? 'yes' : 'no') ? (' on ' + (fYes ? 'yes' : 'no')) : ''));
      $('rq_fcnt_wrap').hidden = !fYes;
    });
    box.querySelectorAll('[data-vy]').forEach(b => b.onclick = () => {
      vYes = b.dataset.vy === 'yes';
      box.querySelectorAll('[data-vy]').forEach(x => x.className = 'rpill' + (x.dataset.vy === (vYes ? 'yes' : 'no') ? (' on ' + (vYes ? 'yes' : 'no')) : ''));
      $('rq_vcnt_wrap').hidden = !vYes;
    });
    box.querySelectorAll('[data-ds]').forEach(b => b.onclick = () => {
      dVal = b.dataset.ds;
      box.querySelectorAll('[data-ds]').forEach(x => x.className = 'rpill' + (x.dataset.ds === dVal ? (' on ' + dVal) : ''));
    });

    $('dlgOk').textContent = T_.save; $('dlgCancel').textContent = T_.cancel;
    const dlg = $('dlg');
    dlg.onclose = () => {
      if (dlg.returnValue !== 'ok') return res(null);
      res({
        what: $('rq_what').value.trim(),
        foundYes: fYes,
        found: fYes ? Math.max(1, parseInt($('rq_found').value, 10) || 1) : 0,
        viewYes: vYes,
        viewings: vYes ? Math.max(1, parseInt($('rq_viewings').value, 10) || 1) : 0,
        doneState: dVal,
        notes: $('rq_notes').value.trim(),
        who: $('rq_who').value.trim(),
        phone: $('rq_phone').value.trim()
      });
    };
    dlg.showModal();
  });
}
async function editReq(r) {
  if (!(await requireAuth())) return;
  const o = await askReqTable(r);
  if (!o || !o.what) return;
  const status = o.doneState === 'yes' ? 'done' : o.doneState === 'cancel' ? 'cancel' : (o.foundYes ? 'search' : 'new');
  const rec = {
    what: o.what, who: o.who, phone: o.phone,
    deal: r ? (r.deal || '') : '', area: r ? (r.area || '') : '', budget: r ? (r.budget || '') : '',
    date: (r && r.date) || todayStr(),
    foundYes: o.foundYes, found: o.found,
    viewYes: o.viewYes, viewings: o.viewings,
    status, notes: o.notes
  };
  data.requests = data.requests || [];
  if (r) { if (rec.status === 'done' && r.status !== 'done') rec.doneDate = todayStr(); else if (rec.status !== 'done') rec.doneDate = ''; else rec.doneDate = r.doneDate; Object.assign(r, rec); }
  else { if (rec.status === 'done') rec.doneDate = todayStr(); data.requests.unshift({ id: uid(), ...rec }); }
  save(); render();
}
function stepRequests() {
  data.requests = data.requests || [];
  const list = data.requests;
  heading(t().reqTitle, t().reqSub);
  grid.className = 'reqs';
  const open = list.filter(r => r.status === 'new' || r.status === 'search').length;
  const head = document.createElement('div'); head.className = 'reqhead';
  head.innerHTML = `<span class="reqsum"><b>${esc(t().reqTotal(list.length))}</b> · ${esc(t().reqOpen(open))}</span>`;
  const addB = document.createElement('button'); addB.type = 'button'; addB.className = 'btn'; addB.textContent = '+ ' + t().reqAdd; addB.onclick = () => editReq(null);
  head.appendChild(addB); grid.appendChild(head);
  const inp = document.createElement('input'); inp.type = 'search'; inp.className = 'psearch'; inp.placeholder = t().reqSearch; inp.value = reqF.q;
  const chips = document.createElement('div'); chips.className = 'pcats';
  const box = document.createElement('div'); box.className = 'rlist';
  const draw = () => {
    const T_ = t();
    chips.innerHTML = '';
    const fTabs = [
      ['', T_.reqAll, list.length],
      ['open', T_.reqNo + ' (' + open + ')', open],
      ['done', T_.reqYes, list.filter(r => r.status === 'done').length],
      ['cancel', T_.reqCancelled, list.filter(r => r.status === 'cancel').length]
    ];
    fTabs.forEach(([k, txt, n]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pchip' + (reqF.st === k ? ' on' : ''); b.innerHTML = '<span></span><b>' + n + '</b>'; b.firstChild.textContent = txt;
      b.onclick = () => { reqF.st = k; draw(); }; chips.appendChild(b);
    });
    const q = reqF.q.trim().toLowerCase();
    const rank = r => (r.status === 'new' ? 0 : r.status === 'search' ? 1 : r.status === 'done' ? 2 : 3);
    const shown = list.filter(r => {
      const stOk = !reqF.st ? true : reqF.st === 'open' ? (r.status === 'new' || r.status === 'search') : r.status === reqF.st;
      return stOk && (!q || JSON.stringify(r).toLowerCase().includes(q));
    }).sort((a, b) => rank(a) - rank(b) || String(b.date || '').localeCompare(String(a.date || '')));
    box.innerHTML = '';
    if (!shown.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = list.length ? T_.reqNoMatch : T_.reqNone; box.appendChild(e); }
    shown.forEach(r => {
      const fYes = reqFoundYes(r), vYes = reqViewYes(r), dVal = reqDoneVal(r);
      const a = document.createElement('article'); a.className = 'rcard rsheet st-' + r.status;
      const age = (r.status === 'new' || r.status === 'search') && r.date ? daysSince(r.date) : null;
      const tags = [r.deal ? T_.deals[r.deal] : '', r.area || '', r.budget || ''].filter(Boolean).map(v => `<span class="rchip">${esc(v)}</span>`).join('');
      a.innerHTML = `
        <div class="rtable">
          <div class="rrow rrow-main">
            <div class="rk">${esc(T_.reqColItem)}</div>
            <div class="rv">
              <div class="rwhat">${esc(r.what)}</div>
              ${tags ? `<div class="rmeta">${tags}</div>` : ''}
              <div class="rdates"><span>${esc(fmtDate(r.date))}</span>${age != null ? `<span class="rage">${esc(T_.reqAge(age))}</span>` : ''}${r.status === 'done' && r.doneDate ? `<span>${esc(T_.reqDone)}: <b>${esc(fmtDate(r.doneDate))}</b></span>` : ''}</div>
            </div>
          </div>
          <div class="rrow">
            <div class="rk">${esc(T_.reqColFound)}</div>
            <div class="rv rctrl">
              <div class="rpills">
                <button type="button" class="rpill ${fYes ? 'on yes' : ''}" data-fy="yes">${esc(T_.reqYes)}</button>
                <button type="button" class="rpill ${!fYes ? 'on no' : ''}" data-fy="no">${esc(T_.reqNo)}</button>
              </div>
              ${fYes ? `<div class="rcnt"><span class="rcnt-lbl">${esc(T_.reqColFoundCnt)}:</span><button type="button" data-a="fm" aria-label="${esc(T_.reqMinus)}">−</button><b>${r.found || 1}</b><button type="button" data-a="fp" aria-label="${esc(T_.reqPlus)}">+</button></div>` : ''}
            </div>
          </div>
          <div class="rrow">
            <div class="rk">${esc(T_.reqColView)}</div>
            <div class="rv rctrl">
              <div class="rpills">
                <button type="button" class="rpill ${vYes ? 'on yes' : ''}" data-vy="yes">${esc(T_.reqYes)}</button>
                <button type="button" class="rpill ${!vYes ? 'on no' : ''}" data-vy="no">${esc(T_.reqNo)}</button>
              </div>
              ${vYes ? `<div class="rcnt"><span class="rcnt-lbl">${esc(T_.reqColViewCnt)}:</span><button type="button" data-a="vm" aria-label="${esc(T_.reqMinus)}">−</button><b>${r.viewings || 1}</b><button type="button" data-a="vp" aria-label="${esc(T_.reqPlus)}">+</button></div>` : ''}
            </div>
          </div>
          <div class="rrow">
            <div class="rk">${esc(T_.reqColDone)}</div>
            <div class="rv rctrl">
              <div class="rpills">
                <button type="button" class="rpill ${dVal === 'yes' ? 'on yes' : ''}" data-ds="yes">${esc(T_.reqYes)}</button>
                <button type="button" class="rpill ${dVal === 'no' ? 'on no' : ''}" data-ds="no">${esc(T_.reqNo)}</button>
                <button type="button" class="rpill ${dVal === 'cancel' ? 'on cancel' : ''}" data-ds="cancel">${esc(T_.reqCancelled)}</button>
              </div>
            </div>
          </div>
          <div class="rrow">
            <div class="rk">${esc(T_.reqColNotes)}</div>
            <div class="rv">${r.notes ? `<div class="rnotes-txt">${esc(r.notes)}</div>` : `<span class="rmuted">—</span>`}</div>
          </div>
          <div class="rrow">
            <div class="rk">${esc(T_.reqColWith)}</div>
            <div class="rv rwith">
              ${r.who ? `<b>${esc(r.who)}</b>` : `<span class="rmuted">—</span>`}
              ${r.phone ? `<a class="rchip tel" href="tel:${esc(r.phone)}" dir="ltr">${esc(r.phone)}</a>` : ''}
            </div>
          </div>
        </div>
        <div class="ract"><button type="button" class="btn ghost dark" data-a="e">${esc(T_.editBtn)}</button><button type="button" class="btn danger" data-a="d">${esc(T_.del)}</button></div>`;
      a.querySelectorAll('[data-fy]').forEach(btn => btn.onclick = async () => {
        if (!(await requireAuth())) return;
        r.foundYes = btn.dataset.fy === 'yes';
        r.found = r.foundYes ? Math.max(1, r.found || 1) : 0;
        if (r.status === 'new' && r.foundYes) r.status = 'search';
        if (r.status === 'search' && !r.foundYes) r.status = 'new';
        save(); render();
      });
      a.querySelectorAll('[data-vy]').forEach(btn => btn.onclick = async () => {
        if (!(await requireAuth())) return;
        r.viewYes = btn.dataset.vy === 'yes';
        r.viewings = r.viewYes ? Math.max(1, r.viewings || 1) : 0;
        save(); render();
      });
      a.querySelectorAll('[data-ds]').forEach(btn => btn.onclick = async () => {
        if (!(await requireAuth())) return;
        const v = btn.dataset.ds;
        r.status = v === 'yes' ? 'done' : v === 'cancel' ? 'cancel' : (reqFoundYes(r) ? 'search' : 'new');
        r.doneDate = r.status === 'done' ? todayStr() : '';
        save(); render();
      });
      const fp = a.querySelector('[data-a="fp"]'), fm = a.querySelector('[data-a="fm"]');
      if (fp) fp.onclick = async () => { if (!(await requireAuth())) return; r.found = (r.found || 0) + 1; r.foundYes = true; save(); render(); };
      if (fm) fm.onclick = async () => { if (!(await requireAuth())) return; r.found = Math.max(1, (r.found || 1) - 1); save(); render(); };
      const vp = a.querySelector('[data-a="vp"]'), vm = a.querySelector('[data-a="vm"]');
      if (vp) vp.onclick = async () => { if (!(await requireAuth())) return; r.viewings = (r.viewings || 0) + 1; r.viewYes = true; save(); render(); };
      if (vm) vm.onclick = async () => { if (!(await requireAuth())) return; r.viewings = Math.max(1, (r.viewings || 1) - 1); save(); render(); };
      a.querySelector('[data-a="e"]').onclick = () => editReq(r);
      a.querySelector('[data-a="d"]').onclick = async () => { if (!(await requireAuth())) return; if (confirm(T_.confirmDel)) { list.splice(list.indexOf(r), 1); save(); render(); } };
      box.appendChild(a);
    });
  };
  inp.oninput = e => { reqF.q = e.target.value; draw(); };
  grid.append(inp, chips, box); draw();
}

/* ====== قسم المعلومات ====== */
const mkPlaces = arr => arr.map(p => ({ id: uid(), cat: { ar: p[0], zh: p[1] }, name: { ar: p[2], zh: p[3] }, group: { ar: p[4], zh: p[5] }, gate: { ar: p[6], zh: p[7] }, note: { ar: p[8], zh: p[9] } }));
const buildZone = z => ({
  id: uid(), pinned: !!z.pinned, kind: z.kind || null, forSub: z.forSub || null, alsoFor: z.alsoFor || null, image: z.image || null,
  blurb: z.blurb ? { ar: z.blurb[0], zh: z.blurb[1] } : null, places: z.places ? mkPlaces(z.places) : undefined,
  placeLabels: z.placeLabels ? { group: { ar: z.placeLabels.group[0], zh: z.placeLabels.group[1] }, gate: { ar: z.placeLabels.gate[0], zh: z.placeLabels.gate[1] }, chips: !!z.placeLabels.chips } : null, name: { ar: z.n[0], zh: z.n[1] }, tag: { ar: z.tag[0], zh: z.tag[1] },
  rows: z.rows.map(([k, a, b]) => { const kk = typeof k === 'string' ? LB[k] : k; return { k: { ar: kk[0], zh: kk[1] }, v: { ar: a, zh: b } }; })
});
(function zonesInit() {
  if (Array.isArray(data.zones) || !window.ZONES_DEFAULT) return;
  data.zones = ZONES_DEFAULT.map(buildZone); save();
})();
/* مرة واحدة: رجّع منطقة بدر لو اتحذفت، وشيل بند "تردد الكهرباء" منها */
(function zonesPatch() {
  try {
    if (!Array.isArray(data.zones) || localStorage.getItem('patch_bader1')) return;
    localStorage.setItem('patch_bader1', '1');
    let bd = data.zones.find(z => z.name.ar === 'مدينة بدر الصناعية');
    if (!bd) { const d = ZONES_DEFAULT.find(z => z.n[0] === 'مدينة بدر الصناعية'); if (d) { bd = buildZone(d); data.zones.splice(Math.min(1, data.zones.length), 0, bd); } }
    if (bd) bd.rows = bd.rows.filter(r => !String(r.v.ar || '').includes('تردد الكهرباء'));
    save();
  } catch (e) {}
})();

/* مرة واحدة: إضافة المناطق الجديدة للبيانات الموجودة */
(function zonesPatch2() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_EXTRA || localStorage.getItem('patch_zones2')) return;
    localStorage.setItem('patch_zones2', '1');
    ZONES_EXTRA.forEach((z, i) => {
      if (data.zones.some(x => x.name.ar === z.n[0])) return;
      const nz = buildZone(z);
      if (i === 0) data.zones.splice(Math.min(1, data.zones.length), 0, nz); else data.zones.push(nz);
    });
    save();
  } catch (e) {}
})();

/* مرة واحدة: دليل الرحاب */
(function zonesPatch3() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_REHAB || localStorage.getItem('patch_rehab1')) return;
    localStorage.setItem('patch_rehab1', '1');
    ZONES_REHAB.forEach(z => { if (!data.zones.some(x => x.name.ar === z.n[0])) data.zones.push(buildZone(z)); });
    save();
  } catch (e) {}
})();

/* مرة واحدة: القوانين والتعامل العقاري */
(function zonesPatch6() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_RE || localStorage.getItem('patch_re1')) return;
    localStorage.setItem('patch_re1', '1');
    ZONES_RE.forEach(z => { if (!data.zones.some(x => x.kind === 'realestate')) data.zones.push(buildZone(z)); });
    save();
  } catch (e) {}
})();

/* مرة واحدة: دليل التجمع الأول */
(function zonesPatch5() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_TG1 || localStorage.getItem('patch_tg1guide1')) return;
    localStorage.setItem('patch_tg1guide1', '1');
    ZONES_TG1.forEach(z => { if (!data.zones.some(x => x.name.ar === z.n[0])) data.zones.push(buildZone(z)); });
    save();
  } catch (e) {}
})();

/* مرة واحدة: دليل دار مصر القرنفل */
(function zonesPatch7() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_DARMISR || localStorage.getItem('patch_darmisr1')) return;
    localStorage.setItem('patch_darmisr1', '1');
    ZONES_DARMISR.forEach(z => { if (!data.zones.some(x => x.name.ar === z.n[0] || x.forSub === z.forSub)) data.zones.push(buildZone(z)); });
    save();
  } catch (e) {}
})();

/* مرة واحدة: إبقاء دليل دار مصر القرنفل في مكانه فقط وإزالة تكراره */
(function zonesPatch8() {
  try {
    if (!Array.isArray(data.zones) || localStorage.getItem('patch_darmisr_only1')) return;
    localStorage.setItem('patch_darmisr_only1', '1');
    let seen = false, ch = false;
    data.zones = data.zones.filter(z => {
      const isDar = z && (z.forSub === 'دار مصر القرنفل' || (z.name && z.name.ar === 'دليل دار مصر القرنفل'));
      if (!isDar) return true;
      if (seen) { ch = true; return false; }
      seen = true;
      if (z.alsoFor) { delete z.alsoFor; ch = true; }
      if (z.forSub !== 'دار مصر القرنفل') { z.forSub = 'دار مصر القرنفل'; ch = true; }
      return true;
    });
    if (ch) save();
  } catch (e) {}
})();

/* مرة واحدة: منطقة النرجس + أدلة أحياء القاهرة الجديدة */
(function zonesPatch9() {
  try {
    if (!Array.isArray(data.zones) || !window.ZONES_GUIDES || localStorage.getItem('patch_guides2')) return;
    localStorage.setItem('patch_guides2', '1');
    data.governorates.forEach(g => g.areas.forEach(a => {
      if (a.name.ar === 'القاهرة الجديدة') {
        a.children = a.children || [];
        if (!a.children.some(c => c.name.ar === 'النرجس')) a.children.push({ id: uid(), name: nm('النرجس') });
      }
    }));
    ZONES_GUIDES.forEach(z => { if (!data.zones.some(x => x.forSub === z.forSub && x.name.ar === z.n[0])) data.zones.push(buildZone(z)); });
    save();
  } catch (e) {}
})();

/* خدمات الرحاب: تتضاف للدليل لو مش موجودة (ولو مسحتها كلها ما بترجعش) */
(function zonesPatch4() {
  try {
    if (!Array.isArray(data.zones) || !window.REHAB_PLACES) return;
    const z = data.zones.find(x => x.forSub === 'الرحاب' || x.name.ar === 'دليل الرحاب');
    if (!z || Array.isArray(z.places)) return;
    z.places = mkPlaces(REHAB_PLACES);
    z.blurb = { ar: 'الخريطة والمراحل والخدمات والمدارس والأسواق والمواصلات', zh: '地图、各期、服务设施、学校、市场与交通' };
    save();
  } catch (e) {}
})();

/* ===== خدمات ومعالم المنطقة (مدارس، أسواق، عيادات...) ===== */
const PI = {
  school: svg('<path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4.5"/>'),
  cart: svg('<path d="M3 4h2l2.5 11h10l2-8H6.5"/><circle cx="9" cy="19.5" r="1"/><circle cx="17" cy="19.5" r="1"/>'),
  med: svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7.5v9M7.5 12h9"/>'),
  bank: svg('<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
  pill: svg('<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M9.2 14.8l5.6-5.6"/>'),
  gym: svg('<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>')
};
function placeIcon(cat) {
  const c = (cat && cat.ar) || '';
  return /مدار|مدرس/.test(c) ? PI.school : /سوبر|أسواق/.test(c) ? PI.cart : /طبي|عيادات/.test(c) ? PI.med : /بنك|بنوك/.test(c) ? PI.bank : /صيدل/.test(c) ? PI.pill : /نوادي|جيم|رياض/.test(c) ? PI.gym : IC.pin;
}
const pf = { cat: '', q: '' };
const placeLab = (z, k) => (z.placeLabels && z.placeLabels[k] && L(z.placeLabels[k])) || (k === 'group' ? t().groupL : t().gateL);
function renderPlaces(z, wrap) {
  const sec = document.createElement('section'); sec.className = 'places';
  const cats = []; (z.places || []).forEach(p => { if (!cats.some(c => c.ar === p.cat.ar)) cats.push(p.cat); });
  if (pf.cat && !cats.some(c => c.ar === pf.cat)) pf.cat = '';
  sec.innerHTML = `<div class="phead"><h2>${esc(t().servicesH)}</h2><span class="pn"></span></div>
    <input class="psearch" type="search" placeholder="${esc(t().searchPh)}" value="${esc(pf.q)}">
    <div class="pcats"></div><div class="pgrid"></div>`;
  const chips = sec.querySelector('.pcats'), gridEl = sec.querySelector('.pgrid');
  const draw = () => {
    chips.innerHTML = '';
    [{ ar: '', zh: '', all: true }, ...cats].forEach(c => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pchip' + ((c.all ? '' : c.ar) === pf.cat ? ' on' : '');
      const n = c.all ? z.places.length : z.places.filter(p => p.cat.ar === c.ar).length;
      b.innerHTML = `${c.all ? '' : placeIcon(c)}<span></span><b>${n}</b>`; b.querySelector('span').textContent = c.all ? t().allCat : L(c);
      b.onclick = () => { pf.cat = c.all ? '' : c.ar; draw(); }; chips.appendChild(b);
    });
    const q = pf.q.trim().toLowerCase();
    const list = z.places.filter(p => (!pf.cat || p.cat.ar === pf.cat) && (!q || JSON.stringify(p).toLowerCase().includes(q)));
    sec.querySelector('.pn').textContent = t().placesCount(list.length);
    gridEl.innerHTML = '';
    if (!list.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = t().noResults; gridEl.appendChild(e); }
    list.forEach(p => {
      const q = encodeURIComponent((p.name.ar || p.name.zh) + ' ' + (z.forSub ? z.forSub + '، القاهرة الجديدة، مصر' : ''));
      const custom = p.map && /^https?:\/\//.test(p.map);
      const viewUrl = custom ? p.map : `https://www.google.com/maps/search/?api=1&query=${q}`;
      const dirUrl = custom ? p.map : `https://www.google.com/maps/dir/?api=1&destination=${q}`;
      const useChips = !z.placeLabels || z.placeLabels.chips !== false;
      const gates = [...new Set(((L(p.gate) || '').match(/\d+/g) || []))].slice(0, 4);
      const a = document.createElement('article'); a.className = 'pcard';
      a.innerHTML = `<div class="pico">${placeIcon(p.cat)}</div><div class="pbody"><h3>${esc(L(p.name))}</h3><span class="pcat">${esc(L(p.cat))}</span>
        ${L(p.note) ? `<p class="pnote">${esc(L(p.note))}</p>` : ''}
        <div class="pline"><em>${esc(placeLab(z, 'group'))}</em><span>${esc(L(p.group))}</span></div>
        <div class="pline"><em>${esc(placeLab(z, 'gate'))}</em><span>${useChips ? gates.map(g => `<b class="gate">${esc(t().gateWord(g))}</b>`).join('') + `<small>${esc(L(p.gate))}</small>` : esc(L(p.gate))}</span></div>
        <div class="pmaps"><a href="${esc(viewUrl)}" target="_blank" rel="noopener">${IC.pin}${esc(t().viewMap)}</a><a class="dir" href="${esc(dirUrl)}" target="_blank" rel="noopener">${svg('<path d="M3 11l18-8-8 18-2-8-8-2z"/>')}${esc(t().getDir)}</a></div>
        <div class="rowtools"><button type="button" data-a="e">${esc(t().editBtn)}</button><button type="button" class="del" data-a="d">${esc(t().del)}</button></div></div>`;
      a.querySelector('[data-a="e"]').onclick = () => editPlace(z, p);
      a.querySelector('[data-a="d"]').onclick = () => { if (confirm(t().confirmDel)) { z.places.splice(z.places.indexOf(p), 1); save(); render(); } };
      gridEl.appendChild(a);
    });
    const add = addCard(t().addPlace, () => editPlace(z, null)); gridEl.appendChild(add);
  };
  sec.querySelector('.psearch').oninput = e => { pf.q = e.target.value; draw(); };
  draw(); wrap.appendChild(sec);
}
async function editPlace(z, p) {
  const T_ = t(), two = (n, label, o) => (o = o || {}, [
    { name: n + 'a', label: label + T_.tagAr, value: o.ar || '', half: true, dir: 'rtl' }, { name: n + 'z', label: label + T_.tagZh, value: o.zh || '', half: true, dir: 'ltr' }]);
  const r = await ask(p ? T_.editPlace : T_.addPlace, [...two('c', T_.catL, p ? p.cat : (pf.cat ? z.places.find(x => x.cat.ar === pf.cat).cat : {})), ...two('n', T_.nameL, p && p.name),
    ...two('g', placeLab(z, 'group'), p && p.group), ...two('t', placeLab(z, 'gate'), p && p.gate), ...two('o', T_.noteL, p && p.note), { name: 'map', label: T_.mapUrlL, value: (p && p.map) || '', dir: 'ltr' }]);
  if (!r || !(r.na || r.nz)) return;
  const o = { cat: { ar: r.ca, zh: r.cz }, name: { ar: r.na, zh: r.nz }, group: { ar: r.ga, zh: r.gz }, gate: { ar: r.ta, zh: r.tz }, note: { ar: r.oa, zh: r.oz }, map: r.map };
  if (p) Object.assign(p, o); else z.places.push({ id: uid(), ...o });
  save(); render();
}

function openMap(src) {
  const o = document.createElement('div'); o.className = 'lightbox';
  o.innerHTML = '<button class="lbclose" aria-label="close">✕</button><div class="lbscroll"><img alt=""></div>';
  o.querySelector('img').src = src;
  const close = () => { o.remove(); document.removeEventListener('keydown', esck); };
  const esck = e => { if (e.key === 'Escape') close(); };
  o.querySelector('.lbclose').onclick = close;
  o.querySelector('img').onclick = e => { e.stopPropagation(); o.classList.toggle('zoom'); };
  o.querySelector('.lbscroll').onclick = close;
  document.addEventListener('keydown', esck); document.body.appendChild(o);
}

function stepInfo() {
  const zones = data.zones || [];
  const z = state.zone && zones.find(x => x.id === state.zone);
  if (z) return stepZone(z);
  state.zone = null;
  heading(t().infoTitle, t().infoSub);
  grid.className = 'zgrid';
  zones.filter(zz => !zz.forSub).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)).forEach(zz => {
    const b = document.createElement('button'); b.className = 'zcard' + (zz.pinned ? ' pinned' : '') + (zz.kind === 'realestate' ? ' re' : '');
    b.innerHTML = `<span class="zico">${zz.pinned ? IC.check : IC.pin}</span><span class="zname"></span><span class="ztag"></span>${zz.pinned ? '<span class="zflag"></span>' : ''}`;
    b.querySelector('.zname').textContent = L(zz.name); b.querySelector('.ztag').textContent = L(zz.tag);
    if (zz.pinned) b.querySelector('.zflag').textContent = t().generalBadge;
    b.onclick = e => { if (e.target.closest('.tools')) return; state.zone = zz.id; render(); window.scrollTo(0, 0); };
    const tl = document.createElement('div'); tl.className = 'tools';
    [[t().editBtn, '', () => editZone(zz)], [t().del, 'del', () => remove(zones, zz)]].forEach(([txt, cls, fn]) => {
      const sp = document.createElement('span'); sp.textContent = txt; sp.className = cls; sp.onclick = e => { e.stopPropagation(); fn(); }; tl.appendChild(sp);
    });
    b.appendChild(tl); grid.appendChild(b);
  });
  grid.appendChild(addCard(t().addZone, () => editZone(null)));
}

function stepZone(z) {
  heading(L(z.name), L(z.tag));
  grid.className = 'detail';
  const wrap = document.createElement('div');
  const bar = document.createElement('div'); bar.className = 'dbar';
  const ed = document.createElement('div'); ed.className = 'dedit';
  [[t().editBtn, () => editZone(z)], [t().del, () => { if (confirm(t().confirmDel)) { data.zones.splice(data.zones.indexOf(z), 1); state.zone = null; save(); render(); } }]]
    .forEach(([txt, fn], i) => { const b = document.createElement('button'); b.className = 'btn' + (i ? ' danger' : ''); b.textContent = txt; b.onclick = fn; ed.appendChild(b); });
  bar.appendChild(ed); wrap.appendChild(bar);
  const infoPane = document.createElement('div'); infoPane.className = 'zpane';
  const placesPane = document.createElement('div'); placesPane.className = 'zpane';
  const mt = document.createElement('div'); mt.className = 'rowtools maptools';
  const mf = document.createElement('input'); mf.type = 'file'; mf.accept = 'image/*'; mf.hidden = true;
  mf.onchange = async () => { if (mf.files[0]) { z.image = await shrink(mf.files[0], 1800); save(); render(); } };
  [[z.image ? t().changeMap : t().addMap, '', () => mf.click()], ...(z.image ? [[t().delMap, 'del', () => { if (confirm(t().confirmDel)) { z.image = null; save(); render(); } }]] : [])].forEach(([txt, cls, fn]) => {
    const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = txt; bt.className = cls; bt.onclick = fn; mt.appendChild(bt);
  });
  mt.appendChild(mf); infoPane.appendChild(mt);
  if (z.image) {
    const fig = document.createElement('figure'); fig.className = 'zmap';
    fig.innerHTML = `<img alt="" src="${esc(S(z.image))}"><figcaption>${esc(lang === 'ar' ? 'اضغط على الخريطة للتكبير' : '点击地图放大')}</figcaption>`;
    fig.querySelector('img').onclick = () => openMap(S(z.image)); infoPane.appendChild(fig);
  }
  if (Array.isArray(z.places)) renderPlaces(z, placesPane);
  const dl = document.createElement('div'); dl.className = 'zrows';
  z.rows.forEach((r, i) => {
    const parts = (L(r.v) || '').split('||').map(x => x.trim()).filter(Boolean);
    const row = document.createElement('div'); row.className = 'zrow';
    row.innerHTML = `<div class="zhead"><h3>${esc(L(r.k))}</h3><div class="rowtools"></div></div>` + (parts.length > 1
      ? `<ul>${parts.map(p => `<li>${IC.check}<span>${esc(p)}</span></li>`).join('')}</ul>` : `<p>${esc(parts[0] || '')}</p>`);
    const rt = row.querySelector('.rowtools');
    const mv = d => () => { const k = i + d; if (k < 0 || k >= z.rows.length) return; z.rows.splice(k, 0, z.rows.splice(i, 1)[0]); save(); render(); };
    [['↑', '', mv(-1)], ['↓', '', mv(1)], [t().editBtn, '', () => editRow(z, r)],
     [t().del, 'del', () => { if (confirm(t().confirmDel)) { z.rows.splice(i, 1); save(); render(); } }]].forEach(([txt, cls, fn]) => {
      const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = txt; bt.className = cls; bt.onclick = fn; rt.appendChild(bt);
    });
    dl.appendChild(row);
  });
  dl.appendChild(addCard(t().addRow, () => editRow(z, null)));
  infoPane.appendChild(dl);
  if (Array.isArray(z.places)) {
    const tabs = document.createElement('div'); tabs.className = 'ztabs';
    const cur = zTab[z.id] || 'info';
    [['info', t().tabInfo, IC.home, ''], ['places', t().tabPlaces, IC.pin, z.places.length]].forEach(([k, txt, ic, n]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ztab' + (k === cur ? ' on' : '');
      b.innerHTML = `${ic}<span></span>${n !== '' ? `<b>${n}</b>` : ''}`; b.querySelector('span').textContent = txt;
      b.onclick = () => { zTab[z.id] = k; render(); window.scrollTo({ top: 0 }); }; tabs.appendChild(b);
    });
    wrap.appendChild(tabs);
    (cur === 'info' ? placesPane : infoPane).hidden = true;
  }
  wrap.append(infoPane, placesPane); grid.appendChild(wrap);
}
const zTab = {};

async function editZone(z) {
  const T_ = t();
  const r = await ask(z ? T_.editZone : T_.newZone, [
    { name: 'nar', label: T_.fld.title + T_.tagAr, value: z ? z.name.ar : '', half: true, dir: 'rtl' },
    { name: 'nzh', label: T_.fld.title + T_.tagZh, value: z ? z.name.zh : '', half: true, dir: 'ltr' },
    { name: 'tar', label: T_.fld.loc + T_.tagAr, value: z ? z.tag.ar : '', half: true, dir: 'rtl' },
    { name: 'tzh', label: T_.fld.loc + T_.tagZh, value: z ? z.tag.zh : '', half: true, dir: 'ltr' }
  ]);
  if (!r || !(r.nar || r.nzh)) return;
  const obj = { name: { ar: r.nar, zh: r.nzh }, tag: { ar: r.tar, zh: r.tzh } };
  if (z) Object.assign(z, obj); else { const nz = { id: uid(), pinned: false, rows: [], ...obj }; data.zones.push(nz); state.zone = nz.id; }
  save(); render();
}
async function editRow(z, row) {
  const T_ = t(), val = (o, lg) => ((o && o[lg]) || '').split('||').map(x => x.trim()).join('\n');
  const r = await ask(row ? T_.editRow : T_.addRow, [
    { name: 'kar', label: T_.rowLabel + T_.tagAr, value: row ? row.k.ar : '', half: true, dir: 'rtl' },
    { name: 'kzh', label: T_.rowLabel + T_.tagZh, value: row ? row.k.zh : '', half: true, dir: 'ltr' },
    { name: 'var', label: T_.rowValue + T_.tagAr, value: row ? val(row.v, 'ar') : '', textarea: true, rows: 8, half: true, dir: 'rtl' },
    { name: 'vzh', label: T_.rowValue + T_.tagZh, value: row ? val(row.v, 'zh') : '', textarea: true, rows: 8, half: true, dir: 'ltr' }
  ]);
  if (!r || !(r.kar || r.kzh)) return;
  const obj = { k: { ar: r.kar, zh: r.kzh }, v: { ar: lines(r.var).join('||'), zh: lines(r.vzh).join('||') } };
  if (row) Object.assign(row, obj); else z.rows.push(obj);
  save(); render();
}

ensureGroups();
seedSync(); // تاني بعد ما الأدلة والمناطق الصناعية اتحملت (عشان المصانع)
render();

/* ====== فتح وإغلاق المينيو في الموبايل ====== */
(function initMobileMenu() {
  const btn = $('menuToggle'), nav = $('navActions');
  if (!btn || !nav) return;
  const setOpen = on => {
    nav.classList.toggle('open', on);
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    btn.innerHTML = on
      ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6l-12 12"/></svg>'
      : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  };
  btn.onclick = e => { e.stopPropagation(); setOpen(!nav.classList.contains('open')); };
  nav.addEventListener('click', e => { if (e.target.closest('button')) setOpen(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setOpen(false); });
})();
