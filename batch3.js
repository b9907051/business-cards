(function() {
  INDUSTRIES.push({ id: "09", name: "九、PCB、IC 載板與銅箔基板材料業", folder: "09_PCB與IC載板及銅箔基板材料業" });
  const F04 = "04_半導體與電子檢測及製程設備業", N04 = "四、半導體與電子檢測及製程設備業";
  const F09 = "09_PCB與IC載板及銅箔基板材料業", N09 = "九、PCB、IC 載板與銅箔基板材料業";
  const raw = [
    ["04",N04,F04,"寶虹科技 Bao Hong Tech.","寶虹科技_BaoHong","張鴻明","Wonder Chang",1,"董事長暨創辦人 (CEO & Founder)","+886-3-324-9948~53 ext.215","+886-936-180-509 / +86-136-6146-7113","+886-3-324-9968","wonder@cbtech.com.tw","33852 桃園市蘆竹區長興路三段277巷33號",["20261106_085436694_iOS.heic","20261106_085436694_iOS 1.heic"]],
    ["09",N09,F09,"欣興電子 Unimicron (3037)","欣興電子_3037","鍾明峰","Vincent Chung",2,"財務處 資深副總經理 (Sr. VP)","(03)350-0386 ext.11866","(03)359-5536","Vincent_Chung@unimicron.com","333422 桃園市龜山工業區山鶯路179號",["20261106_083401904_iOS.heic","20261106_083407909_iOS.heic"]],
    ["09",N09,F09,"欣興電子 Unimicron (3037)","欣興電子_3037","沈再生","Michael Shen",2,"總管理處 II (GMO II)","(03)350-0386 ext.11888","(03)359-5536","michaelshen@unimicron.com","33341 桃園市龜山工業區山鶯路177號",["20261106_083251571_iOS.heic","20261106_083256302_iOS.heic"]],
    ["09",N09,F09,"欣興電子 Unimicron (3037)","欣興電子_3037","徐興源","Victor Hsu",3,"財務部 副部長 (Deputy Director)","(03)350-0386 ext.11877","(03)359-5536","victor_hsu@unimicron.com","333422 桃園市龜山工業區山鶯路179號",["20261106_083419142_iOS.heic","20261106_083425143_iOS.heic"]],
    ["09",N09,F09,"欣興電子 Unimicron (3037)","欣興電子_3037","陳克明","Kerming Chen",4,"PCB 事業處業務部 資深副理","(03)350-0386 ext.11226","0988-243-807","(03)349-0848","Kerming_Chen@unimicron.com","333422 桃園市龜山工業區山鶯路179號",["20261106_083229370_iOS.heic","20261106_083234220_iOS.heic"]],
    ["09",N09,F09,"欣興電子 Unimicron (3037)","欣興電子_3037","林莓珊","Mandy Lin",5,"財務部 投資人關係 (IR)","(03)350-0386 ext.11854","","(03)359-5536","Mandy_Lin@unimicron.com","333422 桃園市龜山工業區山鶯路179號",["20261106_083346271_iOS.heic","20261106_083351107_iOS.heic"]],
    ["09",N09,F09,"景碩科技 Kinsus (3189)","景碩科技_3189","穆顯爵","Jack Mu",2,"董事長室 發言人 (Spokesperson)","03-487-1919 ext.26660","0933-784-719","03-487-1920","jackmu@kinsus.com.tw","327 桃園市新屋區中華路1245號",["20261106_083206266_iOS.heic","20261106_083211678_iOS.heic"]],
    ["09",N09,F09,"南亞電路板 Nan Ya PCB (8046)","南亞電路板_南電_8046","楊博森","Kurt Yang",4,"總經理室 投資人關係 (IR)","(03)322-3751 ext.1016","","(03)321-8470","kurtyang@nanyapcb.com.tw","桃園市蘆竹區南崁路一段338號",["20261106_085530730_iOS.heic","20261106_085530730_iOS 1.heic"]],
    ["09",N09,F09,"イビデン IBIDEN (4062.T)","IBIDEN_揖斐電_4062","河島 浩二","Koji Kawashima",1,"代表取締役社長 (President & CEO)","+81-584-81-3113","","+81-584-81-3150","koji_kawashima@ibiden.com","〒503-8604 岐阜県大垣市神田町2-1",["20261106_085633234_iOS.heic","20261106_085638884_iOS.heic","20261106_085633234_iOS 1.heic","20261106_085638884_iOS 1.heic"]],
    ["09",N09,F09,"イビデン IBIDEN (4062.T)","IBIDEN_揖斐電_4062","水谷 健洋","Takehiro Mizutani",3,"経営企画部 IR Group Manager","+81-584-81-2591","","+81-584-81-3228","takehiro_mizutani@ibiden.com","〒503-8604 岐阜県大垣市神田町2-1",["20261106_085621272_iOS.heic","20261106_085626432_iOS.heic","20261106_085621272_iOS 1.heic","20261106_085626432_iOS 1.heic"]],
    ["09",N09,F09,"臻鼎科技控股 ZDT (4958)","臻鼎科技控股_4958","沈慶芳","Charles Shen",1,"董事長 (Chairman)","+886-3-383-5678 ext.3008","+886-939-339-157 / +86-139-0299-1671","+886-3-383-0948","charles.cf.shen@zdtco.com","33754 桃園市大園區三石里三和路28巷6號",["20261106_083454010_iOS.heic","20261106_083459636_iOS.heic"]],
    ["09",N09,F09,"臻鼎科技控股 ZDT (4958)","臻鼎科技控股_4958","簡禎富 博士","Jeff Chen-Fu Chien",1,"總經理 (General Manager)","+886-3-383-5678","+886-912-582-638 / +86-188-2458-5468","","jeff.cf.chien@zdtco.com","337011 桃園市大園區三石里三和路28巷6號",["20261106_083631766_iOS.heic","20261106_083635929_iOS.heic"]],
    ["09",N09,F09,"臻鼎科技控股 ZDT (4958)","臻鼎科技控股_4958","李定轉","DJ Lee",1,"集團營運長 COO 暨 禮鼎半導體 CEO","","+886-911-236-834 / +86-157-3354-5175","","dj.lee@leadingics.com","廣東省深圳市寶安區燕羅街道朗東路8號",["20261106_083640713_iOS.heic","20261106_083645292_iOS.heic"]],
    ["09",N09,F09,"臻鼎科技控股 ZDT (4958)","臻鼎科技控股_4958","凌惇","Duen Ling",3,"發言人暨投資人關係處 資深經理","+886-3-383-5678 ext.3801","+886-916-312-681 / +86-139-2465-5569","+886-3-383-0011","duen.t.ling@zdtco.com","33754 桃園市大園區三石里三和路28巷6號",["20261106_083434892_iOS.heic","20261106_083441826_iOS.heic"]],
    ["09",N09,F09,"健鼎科技 Tripod (3044)","健鼎科技_3044","林修正","Aleck Lin",2,"副總經理兼發言人 (VP & Spokesman)","(03)419-5678 ext.21883","","(03)469-8401","Aleck_Lin@tripod-tech.com","32459 桃園市平鎮區工業五路21號",["20261106_083700409_iOS.heic","20261106_083706301_iOS.heic"]],
    ["09",N09,F09,"健鼎科技 Tripod (3044)","健鼎科技_3044","王證銘","James Wang",4,"財務處 投資人關係 (IR)","(03)419-5678 ext.21231","0913-000-952","(03)469-3572","James_Wang@tripod-tech.com","32459 桃園市平鎮區工業五路21號",["20261106_083727042_iOS.heic","20261106_083731589_iOS.heic"]],
    ["09",N09,F09,"金像電子 GCE (2368)","金像電子_2368","楊承蓉","Tina Yang",2,"發言人 (Spokesman)","03-461-2541 ext.22588","","03-250-6349","tina_yang@gce.com.tw","320017 桃園市中壢區西園路113號",["20261106_084106662_iOS.heic","20261106_084111741_iOS.heic"]],
    ["09",N09,F09,"華通電腦 Compeq (2313)","華通電腦_2313","林而群","Andrew Lin",3,"代理發言人／投資人關係 經理","(03)323-1111 ext.2290","","(03)313-8150","andrewlin@compeq.com.tw","33843 桃園市蘆竹區新莊里大新路814巷91號",["20261106_084513048_iOS.heic","20261106_084517664_iOS.heic"]],
    ["09",N09,F09,"定穎投控 Dynamic (3715)","定穎投控_3715","黃銘宏","Ken Huang",1,"董事長 (Chairman)","+886-3-349-3300","","+886-3-357-3300","Ken_Huang@dynamicpcb.com","桃園市龜山區",["20261106_085557946_iOS.heic","20261106_085557946_iOS 1.heic"]],
    ["09",N09,F09,"定穎投控 Dynamic (3715)","定穎投控_3715","劉國瑾","Jean Liu",1,"總經理 (General Manager)","+886-3-349-3300","0980-091-658","","jean_liu@dynamicpcb.com","桃園市龜山區",["20261106_085547032_iOS.heic","20261106_085547032_iOS 1.heic"]],
    ["09",N09,F09,"定穎投控 Dynamic (3715)","定穎投控_3715","高國軒","Eason Kao",4,"財務部 專案副經理","+886-3-349-3300 ext.7135","0963-391-219","+886-3-357-3300","Eason_Kao@dynamicpcb.com.tw","桃園市龜山區",["20261106_085538202_iOS.heic","20261106_085538202_iOS 1.heic"]],
    ["09",N09,F09,"敬鵬工業 Chin Poon (2355)","敬鵬工業_2355","蕭公彥","Alex Hsiao",2,"發言人 (IR Director)","03-322-2226 ext.1342","","03-321-8064","alex.hsiao@cppcb.com.tw","33852 桃園市蘆竹區南山路二段5巷17號",["20261106_084453587_iOS.heic","20261106_084459141_iOS.heic"]],
    ["09",N09,F09,"燿華電子 Unitech (2367)","耀華電子_2367","李麗君","Ruby",2,"總經理室 副總經理 (VP)","(02)2268-5071 ext.22170","","(02)2268-5074","ruby@pcbut.com.tw","新北市土城區中山路4巷3號",["20261106_085400961_iOS.heic","20261106_085406880_iOS.heic","20261106_085400961_iOS 1.heic","20261106_085406880_iOS 1.heic"]],
    ["09",N09,F09,"燿華電子 Unitech (2367)","耀華電子_2367","吳錦芳","Kanty Wu",2,"總經理室 副總經理 (VP)","(02)2268-5071 ext.22006","","(02)2268-5074","kanty-wu@pcbut.com.tw","新北市土城區中山路4巷3號",["20261106_085413469_iOS.heic","20261106_085419275_iOS.heic","20261106_085413469_iOS 1.heic","20261106_085419275_iOS 1.heic"]],
    ["09",N09,F09,"燿華電子 Unitech (2367)","耀華電子_2367","陳裕仁","Hugh Chen",2,"技術處 處長 (Director)","(02)2268-5071 ext.22600","","(02)2268-5074","hugh-chen@pcbut.com.tw","新北市土城區中山路4巷3號",["20261106_085349117_iOS.heic","20261106_085354210_iOS.heic","20261106_085349117_iOS 1.heic","20261106_085354210_iOS 1.heic"]],
    ["09",N09,F09,"台郡科技 Flexium (6269)","台郡科技_6269","熊雅士","Arthur Shiung",1,"財務長 (CFO)","+886-7-787-1008 ext.110","","+886-7-787-7066","arthur_shiung@flexium.com.tw","83164 高雄市大發工業區莒光一街23號",["20261106_085329586_iOS.heic","20261106_085342815_iOS.heic","20261106_085329586_iOS 1.heic","20261106_085342815_iOS 1.heic"]],
    ["09",N09,F09,"同泰電子 Uniflex (3321)","同泰電子_3321","李遠智","Steve Lee",1,"董事長 (Chairman)","+86-514-8796-0000 ext.3001","0926-793-866","+86-514-8796-0738","steve@uniflex.com.tw","江蘇省揚州市經濟開發區華揚西路77號",["20261106_085712435_iOS.heic","20261106_085719456_iOS.heic","20261106_085712435_iOS 1.heic","20261106_085719456_iOS 1.heic"]],
    ["09",N09,F09,"同泰電子 Uniflex (3321)","同泰電子_3321","曾山一","Richard Tseng",1,"總經理 (General Manager)","+886-3-215-0198 ext.112","0926-791-067","+886-3-215-0197","richard_tseng@uniflex.com.tw","33071 桃園市桃園區中正路1351號6樓",["20261106_085701087_iOS.heic","20261106_085706080_iOS.heic","20261106_085701087_iOS 1.heic","20261106_085706080_iOS 1.heic"]],
    ["09",N09,F09,"同泰電子 Uniflex (3321)","同泰電子_3321","余佳穎","Peggy Yu",5,"總管理處 股務管理師","+886-3-215-0198 ext.600","0972-538-364","+886-3-215-0197","peggyyu@uniflex.com.tw","33071 桃園市桃園區中正路1351號6樓",["20261106_085646688_iOS.heic","20261106_085653767_iOS.heic","20261106_085646688_iOS 1.heic","20261106_085653767_iOS 1.heic"]],
    ["09",N09,F09,"台光電子 EMC (2383)","台光電子_2383","于明仁","Randy Yu",2,"副總經理 (Vice President)","03-483-7937 ext.386","0955-013-464","03-483-7949","randy.yu@mail.emctw.com","32849 桃園市觀音區大同一路18號",["20261106_084221309_iOS.heic"]],
    ["09",N09,F09,"台光電子 EMC (2383)","台光電子_2383","王凱弘","Ken Wang",3,"財務處 專案資深經理","03-483-7937 ext.471","","03-483-7949","ken.wang@mail.emctw.com","328417 桃園市觀音區大同一路18號",["20261106_084241921_iOS.heic"]],
    ["09",N09,F09,"聯茂電子 ITEQ (6213)","聯茂電子_6213","劉懿興","Eric Liu",2,"董事長室 董事長特別助理","03-588-7888","0939-310-088","03-589-2788","eric.liu@iteq.com.tw","305 新竹縣新埔鎮大魯閣路17號",["20261106_084135741_iOS.heic","20261106_084142976_iOS.heic"]],
    ["09",N09,F09,"聯茂電子 ITEQ (6213)","聯茂電子_6213","劉欣杰","Ken Liu",4,"總經理室 投資人關係 副理","03-588-7888 ext.1166","0910-137-268","03-589-2788","ken.liu@iteq.com.tw","305 新竹縣新埔鎮大魯閣路17號",["20261106_084158209_iOS.heic","20261106_084204427_iOS.heic"]],
    ["09",N09,F09,"台燿科技 TUC (6274)","台燿科技_6274","黃文旭 (渤淵)","Ivon Huang",1,"董事長室 投資長 (CIO)","+886-3-555-1103 ext.328","","","Ivon.Huang@tuc.com.tw","302045 新竹縣竹北市博愛街803號",["20261106_084444972_iOS.heic"]],
    ["09",N09,F09,"台燿科技 TUC (6274)","台燿科技_6274","郭竹芬","Fennie Kuo",5,"人資部 人事組","+886-3-555-1103 ext.312","0910-015-999","","Fennie.Kuo@tuc.com.tw","302045 新竹縣竹北市博愛街803號",["20261106_084432961_iOS.heic"]],
    ["09",N09,F09,"騰輝電子-KY Ventec (6672)","騰輝電子_6672","勞開陸","Tony K. L. Lau",1,"董事長 (Chairman)","+86-512-6809-1810","0905-119-519","+86-512-6809-6322","ir@ventec.com.cn","江蘇省蘇州市新區泰山路308號",["20261106_085509702_iOS.heic","20261106_085509702_iOS 1.heic"]],
    ["09",N09,F09,"騰輝電子-KY Ventec (6672)","騰輝電子_6672","李育民","Caleb Lee",2,"行銷處 處長 (Director)","+86-512-6809-1810 ext.1600","+86-135-0620-6983","+86-512-6809-6322","caleb@ventec.com.cn","江蘇省蘇州市新區泰山路308號",["20261106_085445631_iOS.heic","20261106_085445631_iOS 1.heic"]],
    ["09",N09,F09,"騰輝電子-KY Ventec (6672)","騰輝電子_6672","徐鳳如","Sophia Hsu",3,"董事會 董事會秘書","+86-512-6809-1810","0905-119-519","+86-512-6809-6322","sophia@ventec.com.cn","江蘇省蘇州市新區泰山路308號",["20261106_085459487_iOS.heic","20261106_085459487_iOS 1.heic"]],
    ["09",N09,F09,"金居開發 Co-Tech (8358)","金居開發_8358","葉佳欣","Jane Yeh",3,"財務部 經理 (Manager)","(02)6615-8899","","(02)6615-5588","jane@co-tech.com","11492 台北市內湖區瑞光路392號8樓",["20261106_085736942_iOS.heic","20261106_085741707_iOS.heic","20261106_085736942_iOS 1.heic","20261106_085741707_iOS 1.heic"]],
    ["09",N09,F09,"金居開發 Co-Tech (8358)","金居開發_8358","楊正平","Kevin Yang",4,"行銷部 (Marketing Dept.)","(02)6615-8899","0918-211-072 / +86-138-2577-7907","(02)6615-5588","kevinyang@co-tech.com","11492 台北市內湖區瑞光路392號8樓",["20261106_085726330_iOS.heic","20261106_085731089_iOS.heic","20261106_085726330_iOS 1.heic","20261106_085731089_iOS 1.heic"]],
    ["09",N09,F09,"南亞塑膠 Nan Ya Plastics (1303)","南亞塑膠_1303","張朝榜","Stephen Chang",3,"電子材料部經理室 資深經理","(02)2712-2211 ext.5972","0939-500-678","(02)2718-2258","stephenchang@npc.com.tw","台北市內湖區南京東路六段380號A1棟6樓",["20261106_085516483_iOS.heic","20261106_085516483_iOS 1.heic"]],
    ["09",N09,F09,"長春集團 Chang Chun Group","長春集團_ChangChun","周正強","Cheng Chiang Chou",4,"營業部 副課長 (Deputy Manager)","(02)2500-1720","0933-162-792","(02)2501-8018","cheng_chiang_chou@ccpgp.com","104070 台北市松江路301號7樓",["20261106_085605165_iOS.heic","20261106_085613924_iOS.heic","20261106_085605165_iOS 1.heic","20261106_085613924_iOS 1.heic"]],
    ["09",N09,F09,"台灣表面黏著科技 TSMT (6278)","台表科_6278","王嘉眞","Jane Wang",2,"行政部 副總經理 (VP)","(03)218-9988 ext.29996","0937-460-290","03-363-7131","jane-wang@tsmt.com","桃園市桃鶯路437號",["20261106_085523793_iOS.heic","20261106_085523793_iOS 1.heic"]]
  ];
  raw.forEach(r => {
    if (r.length === 14) r.splice(10, 0, "");
    cardsData.push({
      industryId: r[0], industry: r[1], industryFolder: r[2], company: r[3], companyFolder: r[4],
      name: r[5], enName: r[6], tier: r[7], title: r[8], phone: r[9], mobile: r[10],
      fax: r[11], email: r[12], address: r[13], files: r[14]
    });
  });
  document.getElementById("kpiIndustries").textContent = "9";
  document.getElementById("kpiCompanies").textContent = "63";
  document.getElementById("kpiContacts").textContent = "109";
  document.getElementById("kpiPhotos").textContent = "233";
  const kpiLabels = document.querySelectorAll(".kpi-label");
  if (kpiLabels[0]) kpiLabels[0].textContent = "產業主分類資料夾 (01–09)";
  const fn = document.querySelector(".footer-note");
  if (fn) fn.textContent = "資料來源：OneDrive「名片集」資料夾（共 233 張 .heic 照片已全數歸檔至 01～09 產業別／63 家公司子資料夾；00_待整理_新上傳名片 已清空）";
  initFilters();
  if (industrySelect.options[0]) industrySelect.options[0].textContent = "所有產業類別 (9 大類)";
  renderDirectory();
})();



// === Batch 4 Update (20261109_* : 59 .heic files, 16 IC Design companies, 29 net new contacts + 1 existing updated) ===
(function applyBatch4() {
  if (typeof cardsData === "undefined") return;
  const extraLiaoFiles = ["20261109_071908144_iOS.heic", "20261109_071914442_iOS.heic"];
  const liao = cardsData.find(c => c.companyFolder === "達發科技_6526" && c.name === "廖益源");
  if (liao) {
    extraLiaoFiles.forEach(f => {
      if (!liao.files.includes(f)) liao.files.push(f);
    });
    liao.address = "300 新竹科學園區篤行路6-5號5F／302 新竹縣竹北市台元二街12號14樓";
  }

  const batch4Contacts = [
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "立積電子 RichWave (4968)",
    "companyFolder": "立積電子_4968",
    "name": "阮泓諭",
    "enName": "Wendy Juan",
    "tier": 3,
    "title": "總經理室 IR經理 (IR Manager, President Office)",
    "phone": "02-8751-1358 ext.120",
    "mobile": "0979-771-150",
    "fax": "02-6600-6887",
    "email": "wendyjuan@richwave.com.tw",
    "address": "114 台北市內湖區堤頂大道二段407巷20弄1號3樓",
    "files": [
      "20261109_070930638_iOS.heic",
      "20261109_070936740_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "意騰科技 Intelligo (7749)",
    "companyFolder": "意騰科技_7749",
    "name": "林孟學",
    "enName": "MH Lin",
    "tier": 1,
    "title": "集團策略長 (Group Chief Strategy Officer)",
    "phone": "+886-3-602-9928",
    "mobile": "",
    "fax": "",
    "email": "mh.lin@intelli-go.com",
    "address": "302052 新竹縣竹北市復興三路二段168號11樓之3",
    "files": [
      "20261109_071457049_iOS.heic",
      "20261109_071506597_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "意騰科技 Intelligo (7749)",
    "companyFolder": "意騰科技_7749",
    "name": "許維新",
    "enName": "Winson Hsu",
    "tier": 2,
    "title": "副總經理暨發言人 (Vice President and Spokesperson)",
    "phone": "+886-3-602-9928 ext.210",
    "mobile": "",
    "fax": "",
    "email": "winson.hsu@intelli-go.com",
    "address": "302052 新竹縣竹北市復興三路二段168號11樓之3",
    "files": [
      "20261109_071224826_iOS.heic",
      "20261109_071242854_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "信驊科技 ASPEED (5274)",
    "companyFolder": "信驊科技_5274",
    "name": "吳俐俐",
    "enName": "Lili Wu",
    "tier": 3,
    "title": "經理／發言人 (Manager / Spokesperson)",
    "phone": "02-2570-0085 ext.6668",
    "mobile": "0975-083-785",
    "fax": "02-2570-1085",
    "email": "lili_wu@aspeedtech.com",
    "address": "10553 台北市松山區南京東路四段16號5樓-A5",
    "files": [
      "20261109_071548436_iOS.heic",
      "20261109_071600052_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "譜瑞科技 Parade (4966)",
    "companyFolder": "譜瑞_4966",
    "name": "張祐銘",
    "enName": "Yo-ming Chang",
    "tier": 2,
    "title": "財務處長 (Director, Finance, Taiwan Branch Office)",
    "phone": "台北 (02)2627-9109 ext.5322 / 新竹 (03)560-1608",
    "mobile": "0956-868-888",
    "fax": "(02)2627-9339 / (03)560-7659",
    "email": "yoming.chang@paradetech.com",
    "address": "台北市內湖區瑞光路335號14樓／新竹縣竹北市台元一街6號2樓之3",
    "files": [
      "20261109_071614828_iOS.heic",
      "20261109_071621262_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "盛群半導體 Holtek (6202)",
    "companyFolder": "盛群半導體_6202",
    "name": "蔡榮宗",
    "enName": "Armstrong Tsai",
    "tier": 2,
    "title": "業務行銷中心 副總經理 (VP, Sales & Marketing Center)",
    "phone": "03-567-3527 (新竹) / 02-2655-7070 ext.2200 (台北)",
    "mobile": "+886-936-520528 / +86-185-6616-9790",
    "fax": "03-563-1175",
    "email": "armstro@holtek.com.tw",
    "address": "300 新竹市科學園區研新二路3號／115 台北市南港區園區街3之2號4樓之2",
    "files": [
      "20261109_071646321_iOS.heic",
      "20261109_071655156_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "台灣矽力杰 Silergy (6415)",
    "companyFolder": "矽力杰_6415",
    "name": "梁翠嫚",
    "enName": "Maggie Liang",
    "tier": 3,
    "title": "資深投資人關係經理 (Senior IR Manager)",
    "phone": "02-2221-5266 #219",
    "mobile": "0920-399-843",
    "fax": "02-2221-5778",
    "email": "ir@silergycorp.com",
    "address": "235 新北市中和區板南路653號10樓",
    "files": [
      "20261109_071717302_iOS.heic",
      "20261109_071722613_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞鼎科技 Raydium (3592)",
    "companyFolder": "瑞鼎科技_3592",
    "name": "黃耀裕",
    "enName": "Rich Huang",
    "tier": 2,
    "title": "總經理室 產品事業壹部 副總經理 (VP, Business Unit I)",
    "phone": "(03)666-1818 ext.3268",
    "mobile": "0953-052-466",
    "fax": "(03)666-1919",
    "email": "rich.huang@rad-ic.com",
    "address": "300 新竹市科學工業園區力行路23號二樓",
    "files": [
      "20261109_071811023_iOS.heic",
      "20261109_071817460_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞鼎科技 Raydium (3592)",
    "companyFolder": "瑞鼎科技_3592",
    "name": "林佩怡",
    "enName": "Patty Lin",
    "tier": 2,
    "title": "協理兼發言人 (Associate VP & Spokesperson)",
    "phone": "(03)666-1818",
    "mobile": "0905-983-592",
    "fax": "(03)666-1919",
    "email": "Raydium@rad-ic.com",
    "address": "300 新竹市科學工業園區力行路23號二樓",
    "files": [
      "20261109_071747715_iOS.heic",
      "20261109_071757958_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞鼎科技 Raydium (3592)",
    "companyFolder": "瑞鼎科技_3592",
    "name": "吳志宏",
    "enName": "Terence Wu",
    "tier": 2,
    "title": "財務中心 專案處長 (Project Director, Finance Center)",
    "phone": "(03)666-1818 ext.(HC)2820, (TP)5672",
    "mobile": "0905-983-592",
    "fax": "(03)666-1919",
    "email": "terence.wu@rad-ic.com",
    "address": "300 新竹市科學工業園區力行路23號二樓",
    "files": [
      "20261109_071731344_iOS.heic",
      "20261109_071738340_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "達發科技 Airoha (6526)",
    "companyFolder": "達發科技_6526",
    "name": "謝孟翰",
    "enName": "MH Shieh",
    "tier": 2,
    "title": "企業規劃室暨發言人 資深副總經理 (SVP & Spokesperson)",
    "phone": "+886-3-612-8800",
    "mobile": "+886-988-336-291",
    "fax": "",
    "email": "MHShieh@airoha.com",
    "address": "300 新竹科學園區篤行路6-5號5F",
    "files": [
      "20261109_071925487_iOS.heic",
      "20261109_071929916_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "達發科技 Airoha (6526)",
    "companyFolder": "達發科技_6526",
    "name": "黃銘啟",
    "enName": "Larry Huang",
    "tier": 3,
    "title": "財務 資深經理 (Senior Dept. Manager, Finance)",
    "phone": "+886-3-612-8800 ext.18848",
    "mobile": "",
    "fax": "",
    "email": "larry.huang@airoha.com",
    "address": "300 新竹科學園區篤行路6-5號5F",
    "files": [
      "20261109_071842793_iOS.heic",
      "20261109_071848603_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "聯發科技 MediaTek (2454)",
    "companyFolder": "聯發科技_2454",
    "name": "王巧潔",
    "enName": "Jessie Wang",
    "tier": 3,
    "title": "財務本部 法人暨媒體關係處 投資人關係副處長 (IR Deputy Director)",
    "phone": "+886-3-567-0766 #23447",
    "mobile": "",
    "fax": "",
    "email": "jessie.wang@mediatek.com",
    "address": "30078 新竹科學園區篤行一路1號",
    "files": [
      "20261109_071954138_iOS.heic",
      "20261109_071959925_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "聯發科技 MediaTek (2454)",
    "companyFolder": "聯發科技_2454",
    "name": "李瑜芳",
    "enName": "Amber Lee",
    "tier": 4,
    "title": "財務本部 法人暨媒體關係處 投資人關係資深管理師 (IR Senior Specialist)",
    "phone": "+886-3-567-0766 #39647",
    "mobile": "",
    "fax": "",
    "email": "amber.lee@mediatek.com",
    "address": "30078 新竹科學園區篤行一路1號",
    "files": [
      "20261109_071940584_iOS.heic",
      "20261109_071945881_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞昱半導體 Realtek (2379)",
    "companyFolder": "瑞昱半導體_2379",
    "name": "許鴻鈞",
    "enName": "Jason Hsue",
    "tier": 2,
    "title": "通訊網路事業群 BU II 總監 (Chief Officer, CNBG BU II)",
    "phone": "(03)578-0211 ext.15725",
    "mobile": "",
    "fax": "(03)577-6598",
    "email": "jason.hsue@realtek.com",
    "address": "30076 新竹科學園區創新二路2號",
    "files": [
      "20261109_072133340_iOS.heic",
      "20261109_072140097_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞昱半導體 Realtek (2379)",
    "companyFolder": "瑞昱半導體_2379",
    "name": "陳慧珊",
    "enName": "Ivy Chen",
    "tier": 2,
    "title": "執行長室／總經理室 法人關係部協理／代理發言人 (Deputy Spokesperson / IR Director)",
    "phone": "(03)578-0211 ext.11316",
    "mobile": "+886-972-694460",
    "fax": "(03)578-9458",
    "email": "ivychen81@realtek.com",
    "address": "300092 新竹科學園區創新二路2號",
    "files": [
      "20261109_072120299_iOS.heic",
      "20261109_072145326_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞昱半導體 Realtek (2379)",
    "companyFolder": "瑞昱半導體_2379",
    "name": "傅雅馨",
    "enName": "Amy Fu",
    "tier": 5,
    "title": "總經理室 法人關係部專員 (IR Specialist, President's Office)",
    "phone": "(03)578-0211 ext.3519279",
    "mobile": "",
    "fax": "(03)578-9458",
    "email": "amy_fu@realtek.com",
    "address": "300092 新竹科學園區創新二路2號",
    "files": [
      "20261109_072041863_iOS.heic",
      "20261109_072048757_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "奕力科技 ITH / ILI Technology (6962)",
    "companyFolder": "奕力科技_ITH_6962",
    "name": "梁公偉",
    "enName": "Wayne Liang",
    "tier": 1,
    "title": "董事長 (Chairman, ILI Technology Corp.)",
    "phone": "+886-3-5600099",
    "mobile": "",
    "fax": "+886-3-5600055",
    "email": "wliang@ilitek.com",
    "address": "302 新竹縣竹北市台元二街1號8~10F",
    "files": [
      "20261109_072257329_iOS.heic",
      "20261109_072305850_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "奕力科技 ITH / ILI Technology (6962)",
    "companyFolder": "奕力科技_ITH_6962",
    "name": "陳聖心",
    "enName": "Sandra Chen",
    "tier": 1,
    "title": "財務長 (Chief Finance Officer, ITH Corporation)",
    "phone": "0965-516-962",
    "mobile": "0965-516-962",
    "fax": "",
    "email": "IR@ITH.LTD",
    "address": "302 新竹縣竹北市台元二街1號10樓之1",
    "files": [
      "20261109_072239362_iOS.heic",
      "20261109_072243731_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "奕力科技 ITH / ILI Technology (6962)",
    "companyFolder": "奕力科技_ITH_6962",
    "name": "朱桐和",
    "enName": "Andy Chu",
    "tier": 2,
    "title": "發言人 (Spokesperson, ITH Corporation)",
    "phone": "0965-516-962",
    "mobile": "0965-516-962",
    "fax": "",
    "email": "IR@ITH.LTD",
    "address": "302 新竹縣竹北市台元二街1號10樓之1",
    "files": [
      "20261109_072222304_iOS.heic",
      "20261109_072229150_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "奕力科技 ITH / ILI Technology (6962)",
    "companyFolder": "奕力科技_ITH_6962",
    "name": "鄭恩仁",
    "enName": "Tom Cheng",
    "tier": 2,
    "title": "資深處長 (Sr. Director, ITH Corporation)",
    "phone": "0965-516-962",
    "mobile": "0965-516-962",
    "fax": "",
    "email": "IR@ITH.LTD",
    "address": "302 新竹縣竹北市台元二街1號10樓之1",
    "files": [
      "20261109_072207844_iOS.heic",
      "20261109_072213905_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "神盾股份有限公司 Egis Technology (6462)",
    "companyFolder": "神盾_6462",
    "name": "倪珮馨",
    "enName": "Vanessa Ni",
    "tier": 5,
    "title": "投資人關係管理部 法人關係專員 (IR Specialist)",
    "phone": "+886-2-2658-9768 ext.122",
    "mobile": "",
    "fax": "",
    "email": "vanessa.ni@egistec.com",
    "address": "",
    "files": [
      "20261109_072358421_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "義隆電子 ELAN Microelectronics (2458)",
    "companyFolder": "義隆電子_2458",
    "name": "葉儀晧",
    "enName": "I. H. Yeh",
    "tier": 1,
    "title": "董事長兼總經理 (Chairman & President)",
    "phone": "(03)5639977 ext.3000",
    "mobile": "",
    "fax": "(03)5670623",
    "email": "ihyeh@emc.com.tw",
    "address": "30076 新竹科學工業園區創新一路12號",
    "files": [
      "20261109_072438856_iOS.heic",
      "20261109_072443758_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "義隆電子 ELAN Microelectronics (2458)",
    "companyFolder": "義隆電子_2458",
    "name": "劉代銘",
    "enName": "Dennis Liu",
    "tier": 2,
    "title": "投資關係處 處長兼公司發言人 (Director, Investor Relation Div.)",
    "phone": "(03)5639977 ext.6101",
    "mobile": "",
    "fax": "(03)5781623",
    "email": "dennis_liu@emc.com.tw",
    "address": "30076 新竹科學園區創新一路12號",
    "files": [
      "20261109_072409364_iOS.heic",
      "20261109_072415129_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "義隆電子 ELAN Microelectronics (2458)",
    "companyFolder": "義隆電子_2458",
    "name": "蔡淑馨",
    "enName": "Tsai Shu-Hsin",
    "tier": 3,
    "title": "投資關係處 副處長 (Deputy Director, Investor Relation Div.)",
    "phone": "(03)5639977",
    "mobile": "",
    "fax": "(03)5781623",
    "email": "elsa@emc.com.tw",
    "address": "300092 新竹科學園區創新一路12號",
    "files": [
      "20261109_072424271_iOS.heic",
      "20261109_072430139_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "聯詠科技 Novatek (3034)",
    "companyFolder": "聯詠科技_3034",
    "name": "曾省吾",
    "enName": "Tony Tseng, CFA",
    "tier": 2,
    "title": "董事長暨總經理室 投資關係主管 (Director of IR, VIP Office)",
    "phone": "(03)567-0889 ext.26588",
    "mobile": "",
    "fax": "(03)579-0394",
    "email": "Tony_SW_Tseng@novatek.com.tw",
    "address": "300 新竹科學工業園區創新一路1-2號",
    "files": [
      "20261109_072457560_iOS.heic",
      "20261109_072503184_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "天鈺科技 Fitipower (4961)",
    "companyFolder": "天鈺科技_4961",
    "name": "陳志豪",
    "enName": "James Chen",
    "tier": 2,
    "title": "財會處 投資關係部 處長暨發言人 (Director & Spokesman, IR Dept.)",
    "phone": "+886(3)5788-618 ext.2609",
    "mobile": "+886-919-07-4961",
    "fax": "+886(3)5788-586",
    "email": "jc.chen@fitipower.com",
    "address": "300096 新竹科學園區篤行路6-8號3F",
    "files": [
      "20261109_072512526_iOS.heic",
      "20261109_072517140_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "矽創電子 Sitronix (8016)",
    "companyFolder": "矽創電子_8016",
    "name": "周德雲",
    "enName": "Jacky Chou",
    "tier": 2,
    "title": "策略投資 資深處長／董事長特助 (Senior Director, Strategic Investment)",
    "phone": "02-2659-1276 ext.2206",
    "mobile": "+886-922-443-880",
    "fax": "02-2658-2977",
    "email": "jacky_chou@sitronix.com.tw",
    "address": "114 台北市內湖區瑞光路608號6樓",
    "files": [
      "20261109_072534870_iOS.heic",
      "20261109_072539098_iOS.heic"
    ]
  },
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "矽創電子 Sitronix (8016)",
    "companyFolder": "矽創電子_8016",
    "name": "李洸慶",
    "enName": "Steven Lee",
    "tier": 4,
    "title": "投資人關係暨永續辦公室 專案副理 (Deputy Project Manager, IR & ESG Office)",
    "phone": "02-2659-1276 ext.2291",
    "mobile": "0916-082-939",
    "fax": "02-2658-2977",
    "email": "steven_lee@sitronix.com.tw",
    "address": "114 台北市內湖區瑞光路608號6樓",
    "files": [
      "20261109_072524120_iOS.heic",
      "20261109_072529745_iOS.heic"
    ]
  }
];
  batch4Contacts.forEach(item => {
    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name);
    if (!exists) {
      cardsData.push(item);
    }
  });

  // Recalculate KPIs dynamically

  // === Batch 8 (20261215_*): 112 photos -> 52 new contacts + 4 updated existing contacts ===
  const batch8Contacts = [
  {
    "industryId": "01",
    "industry": "一、IC 設計業",
    "industryFolder": "01_IC設計業",
    "company": "瑞昱半導體 Realtek (2379)",
    "companyFolder": "瑞昱半導體_2379",
    "name": "黃依瑋 博士",
    "enName": "Yee-Wei Huang, Ph.D.",
    "tier": 2,
    "title": "總經理室 發言人暨策略與事業拓展副總 (Spokesperson & VP, Strategy & Business Development)",
    "phone": "+886-3-578-0211",
    "mobile": "",
    "fax": "+886-3-577-7655",
    "email": "ywhuang@realtek.com",
    "address": "300092 新竹科學園區創新二路2號",
    "files": [
      "20261215_060456188_iOS.heic",
      "20261215_060501510_iOS.heic"
    ]
  },
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "京元電子 KYEC (2449)",
    "companyFolder": "京元電子_2449",
    "name": "曹珮琦",
    "enName": "Viola Tsao",
    "tier": 3,
    "title": "企劃處 公共事務部 經理 (Section Manager, Public Affairs Dep.)",
    "phone": "+886-37-595666 ext.128232",
    "mobile": "",
    "fax": "",
    "email": "violatsao@kyec.com.tw",
    "address": "300 新竹市公道五路二段81號",
    "files": [
      "20261215_061908289_iOS.heic",
      "20261215_061913583_iOS.heic"
    ]
  },
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "京元電子 KYEC (2449)",
    "companyFolder": "京元電子_2449",
    "name": "鍾允禎",
    "enName": "Peter Chung",
    "tier": 4,
    "title": "企劃處 公共事務部 資深管理師 (Senior Administrator, Public Affairs Dep.)",
    "phone": "+886-3-575-1888 ext.128231",
    "mobile": "+886-937-862-218",
    "fax": "",
    "email": "ycchung@kyec.com.tw",
    "address": "300 新竹市公道五路二段81號",
    "files": [
      "20261215_060334302_iOS.heic",
      "20261215_060339857_iOS.heic"
    ]
  },
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "矽品精密 SPIL",
    "companyFolder": "矽品精密_SPIL",
    "name": "王愉博 博士",
    "enName": "Yu Po Wang, Ph.D.",
    "tier": 2,
    "title": "製造群 研發中心 前瞻產品應用處 資深處長 (Senior Director, Package Application Engineering Div.)",
    "phone": "+886-4-2534-1525 ext.6999",
    "mobile": "+886-972-760-596",
    "fax": "+886-4-2535-5033",
    "email": "ypwang@spil.com.tw",
    "address": "42756 台中市潭子區中山路三段153號",
    "files": [
      "20261215_060949993_iOS.heic",
      "20261215_060956852_iOS.heic"
    ]
  },
  {
    "industryId": "03",
    "industry": "三、半導體測試介面與探針卡業",
    "industryFolder": "03_半導體測試介面與探針卡業",
    "company": "旺矽科技 MPI (6223)",
    "companyFolder": "旺矽科技_6223",
    "name": "邱靖斐",
    "enName": "Amanda Chiu",
    "tier": 2,
    "title": "發言人 (Spokesperson)",
    "phone": "+886-3-555-1771 ext.8868",
    "mobile": "",
    "fax": "+886-3-551-6843",
    "email": "amanda.chiu@mpi.com.tw",
    "address": "302 新竹縣竹北市中和街155號",
    "files": [
      "20261215_060233760_iOS.heic",
      "20261215_060240109_iOS.heic",
      "20261215_061850455_iOS.heic",
      "20261215_061855345_iOS.heic"
    ]
  },
  {
    "industryId": "03",
    "industry": "三、半導體測試介面與探針卡業",
    "industryFolder": "03_半導體測試介面與探針卡業",
    "company": "穎崴科技 WinWay (6515)",
    "companyFolder": "穎崴科技_6515",
    "name": "陳紹焜",
    "enName": "Jason Chen",
    "tier": 2,
    "title": "全球業務營運中心 資深副總經理 (SVP, Global Sales & Operating Center)",
    "phone": "+886-3-553-7632 ext.5203",
    "mobile": "+886-988-218-678",
    "fax": "+886-3-553-7498",
    "email": "jason.chen@winwayglobal.com",
    "address": "811646 高雄市楠梓區創意南路68號 / 302082 新竹縣竹北市台元街38號之3",
    "files": [
      "20261215_060249752_iOS.heic",
      "20261215_060253545_iOS.heic"
    ]
  },
  {
    "industryId": "03",
    "industry": "三、半導體測試介面與探針卡業",
    "industryFolder": "03_半導體測試介面與探針卡業",
    "company": "中華精測 CHPT (6510)",
    "companyFolder": "中華精測_6510",
    "name": "黃水可",
    "enName": "Scott",
    "tier": 1,
    "title": "總經理 (President)",
    "phone": "+886-3-469-1234",
    "mobile": "",
    "fax": "+886-3-469-2511",
    "email": "scott@chpt.com",
    "address": "324 桃園市平鎮區工業三路12號",
    "files": [
      "20261215_060408651_iOS.heic",
      "20261215_060418416_iOS.heic"
    ]
  },
  {
    "industryId": "03",
    "industry": "三、半導體測試介面與探針卡業",
    "industryFolder": "03_半導體測試介面與探針卡業",
    "company": "中華精測 CHPT (6510)",
    "companyFolder": "中華精測_6510",
    "name": "曾婷芝",
    "enName": "Chili Tsang",
    "tier": 4,
    "title": "總經理室 (President's Office)",
    "phone": "+886-3-469-1234 ext.1655",
    "mobile": "+886-910-651-088",
    "fax": "+886-3-469-2511",
    "email": "chili@chpt.com",
    "address": "324 桃園市平鎮區工業三路12號",
    "files": [
      "20261215_060431411_iOS.heic",
      "20261215_060440725_iOS.heic"
    ]
  },
  {
    "industryId": "03",
    "industry": "三、半導體測試介面與探針卡業",
    "industryFolder": "03_半導體測試介面與探針卡業",
    "company": "日本マイクロニクス MJC (Micronics Japan, 6871)",
    "companyFolder": "日本マイクロニクス_MJC",
    "name": "柿澤 克也",
    "enName": "Katsuya Kakizawa",
    "tier": 4,
    "title": "経営企画戦略本部 経営企画戦略部 シニアエキスパート (Senior Expert)",
    "phone": "+81-422-21-2698",
    "mobile": "+81-90-3041-4132",
    "fax": "",
    "email": "kakizawa@mjc.co.jp",
    "address": "〒180-8508 東京都武蔵野市吉祥寺本町2-6-8",
    "files": [
      "20261215_061656888_iOS.heic",
      "20261215_061702735_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "均華精密工業 GMM (6640)",
    "companyFolder": "均華精密_6640",
    "name": "林坤輝",
    "enName": "Cougar Lin",
    "tier": 1,
    "title": "商務長 (Chief Business Officer)",
    "phone": "+886-3-560-1222",
    "mobile": "+886-963-089-896",
    "fax": "+886-3-560-1292",
    "email": "cougar@gmmcorp.com.tw",
    "address": "302082 新竹縣竹北市台元一街8號7樓之9",
    "files": [
      "20261215_062019234_iOS.heic",
      "20261215_062024286_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "翔名科技 Feedback Technology (8091)",
    "companyFolder": "翔名科技_8091",
    "name": "吳予彤",
    "enName": "Jasmine Wu",
    "tier": 2,
    "title": "總經理室 特別助理／發言人 (Special Assistant & Spokesperson)",
    "phone": "+886-3-538-4900",
    "mobile": "",
    "fax": "+886-3-539-0180",
    "email": "jasmine@feedback.com.tw",
    "address": "300060 新竹市香山區牛埔南路221號",
    "files": [
      "20261215_060526828_iOS.heic",
      "20261215_060532694_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "惠特科技 FitTech (6706)",
    "companyFolder": "惠特科技_6706",
    "name": "許景翔",
    "enName": "Shawn Hsu",
    "tier": 2,
    "title": "財務管理處 財務主管暨發言人 (Manager & Spokesman, Financial Management Div.)",
    "phone": "+886-4-2350-2319 ext.183",
    "mobile": "+886-933-816-706",
    "fax": "+886-4-2350-4502",
    "email": "shawn_hsu@fittech.com.tw",
    "address": "407 台中市西屯區工業區工業35路3號",
    "files": [
      "20261215_060915984_iOS.heic",
      "20261215_060920472_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "群翊工業 Group Up (6664)",
    "companyFolder": "群翊工業_6664",
    "name": "余添和",
    "enName": "Bill Yu",
    "tier": 2,
    "title": "執行副總 (VP)",
    "phone": "+886-3-485-3536",
    "mobile": "+886-931-170-017 / +86-136-1621-9329",
    "fax": "+886-3-485-6336",
    "email": "bill.yu@gpline.com.tw",
    "address": "台灣桃園市楊梅區和平路188號",
    "files": [
      "20261215_060931915_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "群翊工業 Group Up (6664)",
    "companyFolder": "群翊工業_6664",
    "name": "洪健庭",
    "enName": "Ray Hung",
    "tier": 3,
    "title": "代理發言人(兼ESG小組) (Deputy Spokesperson)",
    "phone": "+886-3-485-3536 ext.137",
    "mobile": "+886-916-356-837",
    "fax": "+886-3-485-6336",
    "email": "ray.hung@gpline.com.tw",
    "address": "台灣桃園市楊梅區和平路188號",
    "files": [
      "20261215_060941490_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "家登精密 Gudeng Precision (3680)",
    "companyFolder": "家登精密_3680",
    "name": "朱佳琳",
    "enName": "Lynn Chu",
    "tier": 2,
    "title": "執行長室 發言人 (Spokesperson, CEO Office)",
    "phone": "+886-2-2268-9141 ext.61007",
    "mobile": "",
    "fax": "+886-2-2269-1943",
    "email": "lynn.chu@gudeng.com",
    "address": "236043 新北市土城區中興路7號",
    "files": [
      "20261215_061946598_iOS.heic",
      "20261215_061952813_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "ASMPT Japan",
    "companyFolder": "ASMPT_Japan",
    "name": "庄田 尚弘",
    "enName": "Naohiro Shoda",
    "tier": 2,
    "title": "Corporate Consultant, Advanced Packaging Business Group",
    "phone": "",
    "mobile": "+81-80-1174-5203",
    "fax": "",
    "email": "naohiro.shoda.ext@asmpt.com",
    "address": "〒190-0022 東京都立川市錦町1-7-18 立川エフビル5階",
    "files": [
      "20261215_061631912_iOS.heic",
      "20261215_061640556_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "愛思強 AIXTRON",
    "companyFolder": "愛思強_AIXTRON",
    "name": "楊富祥 博士",
    "enName": "Dr. Joe Yang",
    "tier": 3,
    "title": "資深製程經理 (Senior Process Manager)",
    "phone": "+886-3-571-2678 ext.270",
    "mobile": "+886-918-579-081",
    "fax": "+886-3-571-2738",
    "email": "j.yang@aixtron.com",
    "address": "30070 新竹市東美路91巷3號6樓之1",
    "files": [
      "20261215_060905360_iOS.heic",
      "20261215_060909063_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "東京精密 ACCRETECH (Tokyo Seimitsu, 7729)",
    "companyFolder": "東京精密_ACCRETECH",
    "name": "高嶋 直樹",
    "enName": "Nash Takashima",
    "tier": 3,
    "title": "経営支援室 IRチームリーダー (IR Team Leader, Management Support Dept.)",
    "phone": "+81-42-642-1742",
    "mobile": "",
    "fax": "+81-42-642-1798",
    "email": "takashiman@accretech.com",
    "address": "〒192-8515 東京都八王子市石川町2968-2",
    "files": [
      "20261215_061617184_iOS.heic",
      "20261215_061621674_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "Advantest America, Inc.",
    "companyFolder": "Advantest_America",
    "name": "Ryusuke Semba",
    "enName": "Ryusuke Semba",
    "tier": 3,
    "title": "Office Manager, IR Office",
    "phone": "+1-408-239-6337",
    "mobile": "",
    "fax": "",
    "email": "ryusuke.senba@advantest.com",
    "address": "3061 Zanker Road, San Jose, CA 95134 USA",
    "files": [
      "20261215_061718108_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "嘉基科技 Lintes (6715)",
    "companyFolder": "嘉基科技_6715",
    "name": "羅偉仁",
    "enName": "Max Lo",
    "tier": 1,
    "title": "總經理 (General Manager)",
    "phone": "+886-2-8226-5880",
    "mobile": "",
    "fax": "+886-2-8226-5882",
    "email": "max@lintestech.com",
    "address": "23511 新北市中和區建一路166號12樓",
    "files": [
      "20261215_060714412_iOS.heic",
      "20261215_060718872_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "嘉基科技 Lintes (6715)",
    "companyFolder": "嘉基科技_6715",
    "name": "王臻怡",
    "enName": "Jenny Wang",
    "tier": 1,
    "title": "財務長暨代理發言人 (Chief Financial Officer & Deputy Spokesperson)",
    "phone": "+886-2-8226-5880 ext.208",
    "mobile": "",
    "fax": "+886-2-8226-5882",
    "email": "jenny.wang@lintestech.com",
    "address": "23511 新北市中和區建一路166號12樓",
    "files": [
      "20261215_060724996_iOS.heic",
      "20261215_060730774_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "可成科技 Catcher (2474)",
    "companyFolder": "可成科技_2474",
    "name": "巫俊毅",
    "enName": "James Wu",
    "tier": 2,
    "title": "投資部／投資人關係部 副總經理 (VP, Investment & IR)",
    "phone": "+886-2-2701-5900 ext.2800",
    "mobile": "",
    "fax": "+886-2-2701-9869",
    "email": "james.wu2@catcher-group.com",
    "address": "10682 台北市大安區敦化南路二段97號13樓",
    "files": [
      "20261215_060648746_iOS.heic",
      "20261215_060653591_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "可成科技 Catcher (2474)",
    "companyFolder": "可成科技_2474",
    "name": "王彩",
    "enName": "Teresa Wang",
    "tier": 4,
    "title": "投資人關係 (Investor Relations)",
    "phone": "+886-2-2701-5900 ext.2812",
    "mobile": "",
    "fax": "+886-2-2701-9869",
    "email": "teresa.wang@catcher-group.com",
    "address": "106 台北市大安區敦化南路二段97號13樓",
    "files": [
      "20261215_060633378_iOS.heic",
      "20261215_060638996_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "嘉澤端子工業 LOTES (3533)",
    "companyFolder": "嘉澤端子_3533",
    "name": "蔡明叡",
    "enName": "Ray Tsai",
    "tier": 2,
    "title": "資深副總經理 (Senior Sales VP)",
    "phone": "+886-2-2433-1110 ext.300",
    "mobile": "+886-958-479-096",
    "fax": "+886-2-2431-1187",
    "email": "ray@lotestech.com",
    "address": "204 基隆市安樂區武訓街15號",
    "files": [
      "20261215_060744310_iOS.heic",
      "20261215_060750292_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "文曄科技 WT Microelectronics (3036)",
    "companyFolder": "文曄科技_3036",
    "name": "劉浩民",
    "enName": "Ricky Liu",
    "tier": 2,
    "title": "投資人關係 代理發言人 (Investor Relations, Asst Spokesperson)",
    "phone": "+886-2-8226-9088 ext.8500",
    "mobile": "+886-975-060-820",
    "fax": "+886-2-8226-9322",
    "email": "ricky.liu@wtmec.com",
    "address": "235 新北市中和區中正路738號14樓",
    "files": [
      "20261215_060801397_iOS.heic",
      "20261215_060805858_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "貿聯控股 BizLink (3665)",
    "companyFolder": "貿聯控股_3665",
    "name": "王譯鋒",
    "enName": "Mike Wang",
    "tier": 3,
    "title": "投資人關係資深經理 (Senior Manager, Investor Relations)",
    "phone": "+886-2-8226-1000 ext.52663",
    "mobile": "+886-988-881-620",
    "fax": "",
    "email": "mike_wang@bizlinktech.com",
    "address": "235603 新北市中和區建一路186號3樓",
    "files": [
      "20261215_060543036_iOS.heic",
      "20261215_060547991_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "同欣電子 Tong Hsing (6271)",
    "companyFolder": "同欣電子_6271",
    "name": "沈柏慶",
    "enName": "Paking Shen",
    "tier": 4,
    "title": "總經理室 技術副經理 (Technical Deputy Manager, President Office)",
    "phone": "+886-2-2679-0122 ext.1044",
    "mobile": "+886-988-146-271",
    "fax": "+886-2-2670-0122",
    "email": "paking.shen@theil.com",
    "address": "239018 新北市鶯歌區鶯桃路365巷55號",
    "files": [
      "20261215_060812727_iOS.heic",
      "20261215_060818159_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "星旺國際投資 OSCAR Capital Investment",
    "companyFolder": "星旺國際投資_OSCAR",
    "name": "周東鴻",
    "enName": "Justin Chou",
    "tier": 2,
    "title": "研究部 副總經理",
    "phone": "",
    "mobile": "+886-910-632-125",
    "fax": "",
    "email": "Justin1689@hotmail.com",
    "address": "10492 台北市中山區八德路二段312巷17號2樓",
    "files": [
      "20261215_061104836_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "富邦人壽 Fubon Life Insurance",
    "companyFolder": "富邦人壽_FubonLife",
    "name": "廖彬傑",
    "enName": "Rj Liao",
    "tier": 4,
    "title": "國外股權收益部 資深專案副理 (Senior Deputy Manager, Overseas Equity Dept.)",
    "phone": "+886-2-8771-6699 ext.32549",
    "mobile": "",
    "fax": "+886-2-6606-7170",
    "email": "rj.liao@fubon.com",
    "address": "110064 台北市信義區松高路77號9樓",
    "files": [
      "20261215_061753794_iOS.heic",
      "20261215_061759502_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "佐佑投資 International Chia Hsin Corp. (嘉新水泥企業團)",
    "companyFolder": "佐佑投資_嘉新企業團",
    "name": "蔡宏霖",
    "enName": "Allen Tsai, CFA",
    "tier": 4,
    "title": "副理 (Assistant Manager)",
    "phone": "+886-2-2541-2008 ext.13",
    "mobile": "+886-987-463-668",
    "fax": "+886-2-2523-6069",
    "email": "allenhitsai@chcgroup.com.tw",
    "address": "10449 台北市中山北路二段96號",
    "files": [
      "20261215_061832498_iOS.heic",
      "20261215_061837040_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台新綜合證券 Taishin Securities",
    "companyFolder": "台新證券_Taishin",
    "name": "劉修銘",
    "enName": "Nat Liu, CFA",
    "tier": 4,
    "title": "投資銀行 資本市場事業處 業務副理 (Assistant Manager, Capital Market Div.)",
    "phone": "+886-7-537-0755 ext.117",
    "mobile": "+886-987-628-786",
    "fax": "+886-7-536-9721",
    "email": "nliu@tssco.com.tw",
    "address": "806 高雄市前鎮區中山二路2號9樓之1",
    "files": [
      "20261215_061732220_iOS.heic",
      "20261215_061743176_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台北富邦商業銀行 Taipei Fubon Bank",
    "companyFolder": "台北富邦銀行_FubonBank",
    "name": "陳德萱",
    "enName": "Daisy Chen",
    "tier": 4,
    "title": "金融交易處 股權投資科 襄理 (Assistant Manager, Financial Trading Dept.)",
    "phone": "+886-2-2771-6699 ext.66055",
    "mobile": "+886-920-556-356",
    "fax": "",
    "email": "daisy.th.chen@fubon.com",
    "address": "10686 台北市大安區仁愛路四段169號15樓",
    "files": [
      "20261215_061812975_iOS.heic",
      "20261215_061820061_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "國立陽明交通大學 NYCU",
    "companyFolder": "國立陽明交通大學_NYCU",
    "name": "陳冠能 博士",
    "enName": "Kuan-Neng Chen, Ph.D.",
    "tier": 1,
    "title": "電子工程學系 講座教授／國際長／國際半導體產業學院 副院長 (IEEE Fellow)",
    "phone": "+886-3-513-1558",
    "mobile": "",
    "fax": "",
    "email": "knchen@mail.nctu.edu.tw",
    "address": "300093 新竹市大學路1001號工程四館506室",
    "files": [
      "20261215_061111733_iOS.heic",
      "20261215_061116358_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "國立陽明交通大學 NYCU",
    "companyFolder": "國立陽明交通大學_NYCU",
    "name": "陳智弘 博士",
    "enName": "Jyehong Chen, Ph.D.",
    "tier": 2,
    "title": "光電工程學系 教授 (Professor, Dept. of Photonics)",
    "phone": "+886-3-571-2121 ext.56312",
    "mobile": "",
    "fax": "",
    "email": "jchen@nycu.edu.tw",
    "address": "300093 新竹市大學路1001號田家炳大樓215A",
    "files": [
      "20261215_061136527_iOS.heic",
      "20261215_061145550_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "國立臺灣大學 NTU",
    "companyFolder": "國立臺灣大學_NTU",
    "name": "石百達 博士",
    "enName": "",
    "tier": 2,
    "title": "財務金融學系暨研究所 教授",
    "phone": "+886-2-3366-1093",
    "mobile": "+886-912-225-235",
    "fax": "+886-2-3366-1093",
    "email": "ptshih@ntu.edu.tw",
    "address": "10617 台北市羅斯福路四段1號 管理學院",
    "files": [
      "20261215_061128064_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "PRISMARK PARTNERS LLC",
    "companyFolder": "PRISMARK",
    "name": "姜旭高 博士",
    "enName": "Dr. Shiuh-Kao Chiang",
    "tier": 1,
    "title": "Managing Partner",
    "phone": "+886-2-2577-9697 / (631)367-9187 (US)",
    "mobile": "",
    "fax": "+886-2-2570-1230",
    "email": "skchiang@prismark.com",
    "address": "105 台北市松山區光復北路96號8樓 / 130 Main St., Cold Spring Harbor, NY 11724 USA",
    "files": [
      "20261215_061208111_iOS.heic",
      "20261215_061213626_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "王欽宏",
    "enName": "WANG CHIN-HUNG",
    "tier": 2,
    "title": "電子與光電系統研究所 異質整合智能系統組 組長 (Division Director)",
    "phone": "+886-3-591-2225",
    "mobile": "",
    "fax": "",
    "email": "Jerry_Wang@itri.org.tw",
    "address": "310401 新竹縣竹東鎮中興路四段195號14館168室",
    "files": [
      "20261215_061233618_iOS.heic",
      "20261215_061240089_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "黃仲宏",
    "enName": "Johnny Huang",
    "tier": 3,
    "title": "產科國際所 (ISTI) 機械與系統研究組 經理 (Manager)",
    "phone": "+886-3-591-2486",
    "mobile": "",
    "fax": "",
    "email": "JHuang@itri.org.tw",
    "address": "31057 新竹縣竹東鎮中興路四段195號10館3樓302室",
    "files": [
      "20261215_061250488_iOS.heic",
      "20261215_061258264_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "資策會 MIC (III)",
    "companyFolder": "資策會MIC_III",
    "name": "陳亭安",
    "enName": "Christine Chen",
    "tier": 3,
    "title": "產業情報研究所 產業服務中心 資深業務經理 (Senior Sales Manager)",
    "phone": "+886-2-6631-1302",
    "mobile": "",
    "fax": "+886-2-2732-1353",
    "email": "cchris@iii.org.tw",
    "address": "106 台北市敦化南路二段216號19樓",
    "files": [
      "20261215_061152696_iOS.heic",
      "20261215_061159011_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "網資科技 AKOUSIST",
    "companyFolder": "網資科技_AKOUSIST",
    "name": "韓駿逸",
    "enName": "Michael Han",
    "tier": 1,
    "title": "執行董事 (Executive Director)",
    "phone": "",
    "mobile": "+886-913-009-158",
    "fax": "",
    "email": "michael_han@akousist.com",
    "address": "10545 台北市松山區復興北路231巷19-2號5樓",
    "files": [
      "20261215_061507584_iOS.heic",
      "20261215_061514835_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "網資科技 AKOUSIST",
    "companyFolder": "網資科技_AKOUSIST",
    "name": "劉君怡",
    "enName": "Jenny Liu",
    "tier": 2,
    "title": "事業發展部 總監 (Business Development Director)",
    "phone": "",
    "mobile": "+886-926-069-599",
    "fax": "",
    "email": "jenny_liu@akousist.com",
    "address": "10545 台北市松山區復興北路231巷19-2號5樓",
    "files": [
      "20261215_061436424_iOS.heic",
      "20261215_061441850_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "網資科技 AKOUSIST",
    "companyFolder": "網資科技_AKOUSIST",
    "name": "陳建良",
    "enName": "Paul Chen",
    "tier": 2,
    "title": "新產品開發處 總監 (New Product Development Director)",
    "phone": "",
    "mobile": "",
    "fax": "",
    "email": "paul_chen@akousist.com",
    "address": "10545 台北市松山區復興北路231巷19-2號5樓",
    "files": [
      "20261215_061451649_iOS.heic",
      "20261215_061459666_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "廣達電腦 Quanta (2382)",
    "companyFolder": "廣達電腦_2382",
    "name": "許昭瑾",
    "enName": "Carol Hsu",
    "tier": 2,
    "title": "總管理處 財務中心 法人投資關係處 副處長 (Director, IR Div.)",
    "phone": "+886-3-327-2345 ext.18536",
    "mobile": "",
    "fax": "",
    "email": "carol.hsu@quantatw.com",
    "address": "33377 桃園市龜山區文化二路211號",
    "files": [
      "20261215_060845061_iOS.heic",
      "20261215_060854530_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "廣達電腦 Quanta (2382)",
    "companyFolder": "廣達電腦_2382",
    "name": "邱珮倫",
    "enName": "Alai Chiu",
    "tier": 3,
    "title": "總管理處 財務中心 法人投資關係處 專案經理 (Program Manager, IR Div.)",
    "phone": "+886-3-327-2345 ext.15028",
    "mobile": "",
    "fax": "",
    "email": "alai.chiu@quantatw.com",
    "address": "33377 桃園市龜山區文化二路211號",
    "files": [
      "20261215_060831284_iOS.heic",
      "20261215_060836360_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "台灣微軟 Microsoft Taiwan",
    "companyFolder": "台灣微軟_Microsoft",
    "name": "江孟鴻",
    "enName": "John Chiang",
    "tier": 2,
    "title": "專家技術部 雲端技術顧問 協理 (Azure Data & AI Specialist)",
    "phone": "+886-2-3725-3559",
    "mobile": "",
    "fax": "+886-2-3725-3999",
    "email": "jochiang@microsoft.com",
    "address": "110419 台北市信義區忠孝東路五段68號18樓",
    "files": [
      "20261215_061310835_iOS.heic",
      "20261215_061316630_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "台灣微軟 Microsoft Taiwan",
    "companyFolder": "台灣微軟_Microsoft",
    "name": "宋明遠",
    "enName": "Isaac Song",
    "tier": 2,
    "title": "專家技術部 資深企業應用業務協理 (Sr. Solution Specialist)",
    "phone": "+886-2-3725-3560",
    "mobile": "+886-935-278-636",
    "fax": "+886-2-3725-3999",
    "email": "isaacso@microsoft.com",
    "address": "11065 台北市信義區忠孝東路五段68號18樓",
    "files": [
      "20261215_061407391_iOS.heic",
      "20261215_061412692_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "台灣微軟 Microsoft Taiwan",
    "companyFolder": "台灣微軟_Microsoft",
    "name": "李傑偉",
    "enName": "Chieh Wei Jerry Li",
    "tier": 3,
    "title": "客戶成功事業群 資深雲端架構顧問 (Senior Cloud Solution Architect)",
    "phone": "+886-2-3725-3807",
    "mobile": "",
    "fax": "+886-2-3725-3999",
    "email": "jerrylee@microsoft.com",
    "address": "11065 台北市信義區忠孝東路五段68號18樓",
    "files": [
      "20261215_061324364_iOS.heic",
      "20261215_061329732_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "台灣微軟 Microsoft Taiwan",
    "companyFolder": "台灣微軟_Microsoft",
    "name": "劉家良",
    "enName": "Raymond Liu",
    "tier": 3,
    "title": "大型企業商務事業群 金融事業部 技術推廣 資深經理 (Account Technology Strategist)",
    "phone": "+886-2-3725-3744",
    "mobile": "+886-963-352-221",
    "fax": "+886-2-3725-3999",
    "email": "raymoli@microsoft.com",
    "address": "11065 台北市信義區忠孝東路五段68號18樓",
    "files": [
      "20261215_061354552_iOS.heic",
      "20261215_061358755_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "台灣微軟 Microsoft Taiwan",
    "companyFolder": "台灣微軟_Microsoft",
    "name": "尹語婕",
    "enName": "Vanessa Yin",
    "tier": 4,
    "title": "大型企業商務事業群 Account Executive (Manpower 駐台灣微軟)",
    "phone": "+886-2-3725-3325",
    "mobile": "+886-909-721-142",
    "fax": "",
    "email": "v-vayin@microsoft.com",
    "address": "11065 台北市信義區忠孝東路五段68號18樓",
    "files": [
      "20261215_061337341_iOS.heic",
      "20261215_061343378_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "Datasection Inc. (データセクション株式会社, 3905)",
    "companyFolder": "Datasection_3905",
    "name": "椿 雄一郎",
    "enName": "Yuichiro Tsubaki",
    "tier": 2,
    "title": "経営企画部 シニアアドバイザー (Senior Advisor, Corporate Planning Dept.)",
    "phone": "+81-3-6427-2565",
    "mobile": "+81-50-3649-0846",
    "fax": "+81-3-6427-2566",
    "email": "yuichiro.tsubaki@datasection.co.jp",
    "address": "〒141-0031 東京都品川区西五反田 1-3-8 五反田 PLACE 8F",
    "files": [
      "20261215_061542308_iOS.heic",
      "20261215_061608133_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "勤誠興業 Chenbro (8210)",
    "companyFolder": "勤誠興業_8210",
    "name": "蔡沛穎",
    "enName": "Peggy Tsai",
    "tier": 3,
    "title": "執行長專案辦公室 投資人關係經理 (IR Manager, CEO Office)",
    "phone": "+886-2-8226-5500 ext.226",
    "mobile": "",
    "fax": "+886-2-8226-5392",
    "email": "peggytsai@chenbro.com",
    "address": "242030 新北市新莊區中原路558號19樓",
    "files": [
      "20261215_060700169_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "技嘉科技 GIGABYTE (2376)",
    "companyFolder": "技嘉科技_2376",
    "name": "蘇菁美",
    "enName": "Ella Su",
    "tier": 4,
    "title": "總經理室 集團發言室 專案副理 (Assistant Project Manager, Corporate Communications Room)",
    "phone": "+886-2-8912-4000 ext.4255",
    "mobile": "",
    "fax": "",
    "email": "ella.su@gigabyte.com",
    "address": "23144 新北市新店區寶強路6號",
    "files": [
      "20261215_060519685_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "澤米科技 Vactronics (6742)",
    "companyFolder": "澤米科技_6742",
    "name": "何昆年",
    "enName": "K. N. Ho",
    "tier": 1,
    "title": "董事長室 董事長暨總經理 (Chairman & President)",
    "phone": "+886-37-586396",
    "mobile": "",
    "fax": "+886-37-586400",
    "email": "invest@vactronics.com.tw",
    "address": "350 苗栗縣竹南鎮和興路330號",
    "files": [
      "20261215_060616444_iOS.heic",
      "20261215_060622270_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "台積電 TSMC (2330)",
    "companyFolder": "台積電_2330",
    "name": "潘齊賢",
    "enName": "Kevin Pan, CFA",
    "tier": 3,
    "title": "法人關係處 資深經理 (Senior IR Manager, Investor Relations Div.)",
    "phone": "+886-3-563-6688 ext.7122086",
    "mobile": "",
    "fax": "",
    "email": "kevin_pan@tsmc.com",
    "address": "300096 新竹科學園區力行六路8號",
    "files": [
      "20261215_061026050_iOS.heic",
      "20261215_061030971_iOS.heic"
    ]
  },
  {
    "industryId": "14",
    "industry": "十四、生技光學與航運其他產業 (Optics, Aviation & Others)",
    "industryFolder": "14_生技光學與航運其他業",
    "company": "智伸科技 GLOBAL PMX (4551)",
    "companyFolder": "智伸科技_4551",
    "name": "林慈青",
    "enName": "Maggie Lin",
    "tier": 1,
    "title": "總經理 (CEO)",
    "phone": "",
    "mobile": "",
    "fax": "",
    "email": "Maggie_lin@global.com.tw",
    "address": "221 新北市汐止區新台五路一段102號16樓",
    "files": [
      "20261215_060601662_iOS.heic"
    ]
  }
];
  batch8Contacts.forEach(item => {
    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name);
    if (!exists) {
      cardsData.push(item);
    }
  });


  // === Batch 9 (20261217_*): 148 photos -> 78 new contacts + 3 updated existing contacts ===
  const batch9Contacts = [
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "艾德恩資產管理 EDN Capital",
    "companyFolder": "艾德恩資產管理_EDNCapital",
    "name": "尹俊翰",
    "enName": "Alvin Yin",
    "tier": 5,
    "title": "產業研究員 (Analyst)",
    "phone": "+886-2-2737-5288",
    "mobile": "+886-900-643-883",
    "fax": "",
    "email": "Jyunhanyin@gmail.com",
    "address": "106 台北市大安區敦化南路二段267號17樓",
    "files": [
      "20261217_065830763_iOS.heic",
      "20261217_065835038_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫 (Tech Research)",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "DIGITIMES 大椽股份有限公司",
    "companyFolder": "DIGITIMES_大椽",
    "name": "林依美",
    "enName": "Amy Lin",
    "tier": 3,
    "title": "專案經理 (Project Manager)",
    "phone": "(02)8712-8866 ext.828",
    "mobile": "0939-290-317",
    "fax": "(02)8712-3366",
    "email": "amy.lin@digitimes.com",
    "address": "105 台北市松山區民生東路四段133號12樓",
    "files": [
      "20261217_065934943_iOS.heic",
      "20261217_065940514_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "劉勁甫",
    "enName": "Dylan Liu",
    "tier": 4,
    "title": "研究／法人團隊",
    "phone": "(8862)2730-1723 / 2730-2888",
    "mobile": "",
    "fax": "",
    "email": "dylan.liu@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_065948187_iOS.heic",
      "20261217_065951572_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "安識綸",
    "enName": "Othman Alaoui",
    "tier": 4,
    "title": "研究／法人團隊",
    "phone": "(8862)2730-2980 / 2730-2888",
    "mobile": "",
    "fax": "(8862)2730-1743",
    "email": "othman.alaoui@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_065957865_iOS.heic",
      "20261217_070002090_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "顏若涵",
    "enName": "Irene Yen",
    "tier": 4,
    "title": "研究／法人團隊",
    "phone": "(8862)2730-2869 / 2730-2888",
    "mobile": "",
    "fax": "",
    "email": "irene.yen@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_070008962_iOS.heic",
      "20261217_070013292_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "陳奕辰",
    "enName": "Samantha Chen",
    "tier": 4,
    "title": "研究／法人團隊",
    "phone": "(8862)2730-2876 / 2730-2888",
    "mobile": "",
    "fax": "",
    "email": "samantha.chen@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_070021130_iOS.heic",
      "20261217_070025852_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "吳昱叡, CFA",
    "enName": "Ray Wu, CFA",
    "tier": 2,
    "title": "副總裁 (Vice President)",
    "phone": "(8862)2730-2871 / 2730-2888",
    "mobile": "",
    "fax": "",
    "email": "ray.wu@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_070032576_iOS.heic",
      "20261217_070037037_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台灣摩根士丹利證券 Morgan Stanley",
    "companyFolder": "摩根士丹利_MorganStanley",
    "name": "顏志天, CFA",
    "enName": "Daniel Yen, CFA",
    "tier": 2,
    "title": "執行董事 (Executive Director)",
    "phone": "(8862)2730-2863 / 2730-2888",
    "mobile": "",
    "fax": "",
    "email": "daniel.yen@morganstanley.com",
    "address": "110 台北市信義路五段7號 台北101大樓83樓",
    "files": [
      "20261217_070049498_iOS.heic",
      "20261217_070055203_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "施羅德投信 Schroders",
    "companyFolder": "施羅德投信_Schroders",
    "name": "皮海婷",
    "enName": "Helena Pi",
    "tier": 2,
    "title": "基金管理部 副總裁 / 基金經理 (VP, Fund Manager)",
    "phone": "+886-2-8723-6716 / 2722-1868",
    "mobile": "",
    "fax": "+886-2-2722-3899",
    "email": "helena.pi@schroders.com",
    "address": "11047 台北市信義區信義路5段108號9樓",
    "files": [
      "20261217_070120744_iOS.heic",
      "20261217_070125465_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰綜合證券 Cathay Securities",
    "companyFolder": "國泰證券_CathaySec",
    "name": "陳文祥",
    "enName": "Eric Chen",
    "tier": 2,
    "title": "資本市場處 承銷事業部 資深業務協理 (Senior Sales VP)",
    "phone": "02-2326-9761",
    "mobile": "0920-508-480",
    "fax": "02-7711-9802",
    "email": "wen.chen@cathaysec.com.tw",
    "address": "10669 台北市敦化南路二段333號20樓",
    "files": [
      "20261217_070216906_iOS.heic",
      "20261217_070222246_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰綜合證券 Cathay Securities",
    "companyFolder": "國泰證券_CathaySec",
    "name": "李思翰",
    "enName": "Daniel Lee",
    "tier": 4,
    "title": "資本市場處 承銷事業部 業務副理 (Sales Deputy Manager)",
    "phone": "02-7711-1140",
    "mobile": "0938-298-388",
    "fax": "02-7711-9802",
    "email": "daniel.lee@cathaysec.com.tw",
    "address": "10669 台北市敦化南路二段333號20樓",
    "files": [
      "20261217_070228927_iOS.heic",
      "20261217_070233785_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "UG Investment Advisers",
    "companyFolder": "UG_Investment",
    "name": "Dennis Chan",
    "enName": "Dennis Chan",
    "tier": 4,
    "title": "Senior Analyst, Research Group",
    "phone": "",
    "mobile": "+886-9-5510-3684",
    "fax": "+886-2-6602-1276 / +65-6491-5989",
    "email": "DENNIS.CHAN@UGFUNDS.COM",
    "address": "81A Clemenceau Avenue #05-18, UE Square, Singapore 239918",
    "files": [
      "20261217_070246344_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "路博邁投信 Neuberger Berman",
    "companyFolder": "路博邁投信_NeubergerBerman",
    "name": "許為傑, CFA, CAIA",
    "enName": "Tommy Hsu, CFA, CAIA",
    "tier": 2,
    "title": "台灣機構法人業務 副總裁 (Institutional Client Advisor, VP)",
    "phone": "02-8726-8269",
    "mobile": "0958-379-957",
    "fax": "02-6601-9330",
    "email": "tommy.hsu@nb.com",
    "address": "11065 台北市信義區忠孝東路五段68號 國泰置地廣場20樓",
    "files": [
      "20261217_070411458_iOS.heic",
      "20261217_070420450_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "路博邁投信 Neuberger Berman",
    "companyFolder": "路博邁投信_NeubergerBerman",
    "name": "黃煜",
    "enName": "Yusuf Huang",
    "tier": 3,
    "title": "基金經理 (Portfolio Manager)",
    "phone": "02-8726-8231",
    "mobile": "",
    "fax": "02-6602-6454",
    "email": "yusuf.huang@nb.com",
    "address": "11065 台北市信義區忠孝東路五段68號 國泰置地廣場20樓",
    "files": [
      "20261217_070427325_iOS.heic",
      "20261217_070431704_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "中國信託投信 CTBC Investments",
    "companyFolder": "中國信託投信_CTBC",
    "name": "謝齊晏",
    "enName": "Chris Hsieh",
    "tier": 3,
    "title": "股權投資二科 經理 (Manager, Equity Investment Section II)",
    "phone": "(02)2652-6688 ext.3719",
    "mobile": "",
    "fax": "(02)2789-1676",
    "email": "chris.hsieh@ctbcinvestments.com",
    "address": "11568 臺北市南港區經貿二路188號12樓",
    "files": [
      "20261217_070439475_iOS.heic",
      "20261217_070444421_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "台灣人壽 Taiwan Life",
    "companyFolder": "台灣人壽_TaiwanLife",
    "name": "黃智宏",
    "enName": "Jason Huang",
    "tier": 5,
    "title": "股權投資部 (Equity Investment Department)",
    "phone": "(02)8170-9888 ext.6189",
    "mobile": "0989-899-405",
    "fax": "(02)2788-8735",
    "email": "ChihHung.Huang@taiwanlife.com",
    "address": "11568 臺北市南港區經貿二路188-1號9樓",
    "files": [
      "20261217_070452901_iOS.heic",
      "20261217_070457641_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "中國信託綜合證券 CTBC Securities",
    "companyFolder": "中國信託證券_CTBCSec",
    "name": "楊蕙瑛",
    "enName": "Tina Yang",
    "tier": 3,
    "title": "法人業務部 業務經理 (Sales Manager, Institutional Sales)",
    "phone": "(02)6639-2876 / 6639-2000 ext.2876",
    "mobile": "0933-457-845",
    "fax": "(02)5581-3889 / 6639-2230",
    "email": "tina.yang@ctbcsec.com",
    "address": "11568 臺北市南港區經貿二路168號3樓",
    "files": [
      "20261217_070503521_iOS.heic",
      "20261217_070507604_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "中國信託商業銀行 CTBC Bank",
    "companyFolder": "中國信託銀行_CTBCBank",
    "name": "李建佑",
    "enName": "Henry Li",
    "tier": 2,
    "title": "股權投資部 協理 (VP, Equities Investment Desk)",
    "phone": "(02)3327-7777 ext.6509",
    "mobile": "",
    "fax": "(02)2653-9825",
    "email": "henry.li@ctbcbank.com",
    "address": "11568 臺北市南港區經貿二路168號5樓",
    "files": [
      "20261217_070515801_iOS.heic",
      "20261217_070520534_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "鄧維慎",
    "enName": "William Deng",
    "tier": 2,
    "title": "瑞銀投資研究 執行董事／高級亞洲及中國經濟分析師 (ED, Senior Asia & China Economist)",
    "phone": "+852-2971-6765",
    "mobile": "+852-9709-2374",
    "fax": "",
    "email": "william-w.deng@ubs.com",
    "address": "香港中環金融街八號 國際金融中心第二期52樓",
    "files": [
      "20261217_070527543_iOS.heic",
      "20261217_070532037_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "劉宇喬",
    "enName": "Haas Liu",
    "tier": 2,
    "title": "瑞銀投資研究 副總裁 (Director, UBS Investment Research)",
    "phone": "+886-2-8722-7348 / 8722-7200",
    "mobile": "",
    "fax": "",
    "email": "haas.liu@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070538714_iOS.heic",
      "20261217_070542430_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "艾藍迪, CFA",
    "enName": "Randy Abrams, CFA",
    "tier": 1,
    "title": "瑞銀投資研究 董事總經理 (Managing Director)",
    "phone": "+886-2-8722-7338 / 8722-7200",
    "mobile": "",
    "fax": "+886-2-8722-7333",
    "email": "randy.abrams@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070550660_iOS.heic",
      "20261217_070554975_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "陳廷豪, CFA",
    "enName": "Eric Chen, CFA",
    "tier": 3,
    "title": "瑞銀投資研究 助理副總裁 (Associate Director)",
    "phone": "+886-2-8722-7357 / 8722-7200",
    "mobile": "+886-937-744-918",
    "fax": "+886-2-8722-7260",
    "email": "eric-za.chen@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070601246_iOS.heic",
      "20261217_070605194_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "張愷容",
    "enName": "Diana Chang",
    "tier": 2,
    "title": "研究部 副總裁 (Director, Equity Research)",
    "phone": "+886-2-8722-7335 / 8722-7200",
    "mobile": "",
    "fax": "",
    "email": "Diana.Chang@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070616685_iOS.heic",
      "20261217_070621160_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "胡蓉",
    "enName": "Carol Hu",
    "tier": 3,
    "title": "瑞銀投資研究 助理副總裁 (Associate Director)",
    "phone": "+886-2-8722-7362 / 8722-7200",
    "mobile": "",
    "fax": "",
    "email": "carol.hu@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070629442_iOS.heic",
      "20261217_070633475_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "徐伊人",
    "enName": "Zoe Xu",
    "tier": 3,
    "title": "瑞銀投資研究 副董事 (Associate Director, HK/China Tech Equity Research)",
    "phone": "+852-2971-7724",
    "mobile": "",
    "fax": "+852-2971-8153",
    "email": "zoe-za.xu@ubs.com",
    "address": "香港中環金融街八號 國際金融中心第二期52樓",
    "files": [
      "20261217_070639789_iOS.heic",
      "20261217_070645651_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "王佳柏",
    "enName": "Shawn Wang",
    "tier": 2,
    "title": "全球金融市場營業部 副總裁 (Director, Taiwan Advisory Sales, Global Markets)",
    "phone": "+886-2-8722-7375 / 8722-7200",
    "mobile": "+886-912-293-266",
    "fax": "+886-2-8722-7270",
    "email": "shawn.wang@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070702700_iOS.heic",
      "20261217_070707349_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "陳星嘉",
    "enName": "Grace Chen",
    "tier": 2,
    "title": "瑞銀投資研究 執行副總裁 (Executive Director)",
    "phone": "+886-2-8722-7340 / 8722-7200",
    "mobile": "",
    "fax": "+886-2-8722-7260",
    "email": "grace-h.chen@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070717266_iOS.heic",
      "20261217_070721522_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "宋容",
    "enName": "Jason Sung",
    "tier": 3,
    "title": "瑞銀投資研究 助理副總裁 (Associate Director)",
    "phone": "+886-2-8722-7345 / 8722-7200",
    "mobile": "",
    "fax": "+886-2-8722-7260",
    "email": "jason.sung@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070731181_iOS.heic",
      "20261217_070734651_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "陳雅麗",
    "enName": "Alice Chen",
    "tier": 2,
    "title": "瑞銀投資研究 副總裁 (Director)",
    "phone": "+886-2-8722-7343 / 8722-7200",
    "mobile": "",
    "fax": "+886-2-8722-7260",
    "email": "alice.chen@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070741351_iOS.heic",
      "20261217_070745997_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞銀證券 UBS",
    "companyFolder": "瑞銀證券_UBS",
    "name": "林莉鈞",
    "enName": "Sunny Lin",
    "tier": 2,
    "title": "瑞銀投資研究 執行副總裁 (Executive Director, Equity Research)",
    "phone": "+886-2-8722-7346 / 8722-7200",
    "mobile": "",
    "fax": "+886-2-8722-7260",
    "email": "sunny.lin@ubs.com",
    "address": "110 台北市松仁路7號5樓 (國泰金融中心)",
    "files": [
      "20261217_070754621_iOS.heic",
      "20261217_070759661_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "Silver Oaktree Investment",
    "companyFolder": "SilverOaktree",
    "name": "傅旭正",
    "enName": "Fu, Hsu Cheng",
    "tier": 1,
    "title": "CIO",
    "phone": "",
    "mobile": "+886-953-618-105",
    "fax": "",
    "email": "hc_fu@svotcapital.com",
    "address": "台北市松山區健康路290號5-1F",
    "files": [
      "20261217_070810804_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "Silver Oaktree Investment",
    "companyFolder": "SilverOaktree",
    "name": "方嬿棠",
    "enName": "Fang, Yan Tang",
    "tier": 5,
    "title": "Analyst",
    "phone": "",
    "mobile": "+886-910-755-621",
    "fax": "",
    "email": "mandy_fang@svotcapital.com",
    "address": "台北市松山區健康路290號5-1F",
    "files": [
      "20261217_070820385_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "鼎碩資本投資 Triple H Capital",
    "companyFolder": "鼎碩資本_TripleH",
    "name": "鄭傅士",
    "enName": "Carter Cheng",
    "tier": 3,
    "title": "研究部經理",
    "phone": "02-2799-1775 #31",
    "mobile": "+886-972-508-311",
    "fax": "02-2799-1792",
    "email": "sam_ch2003@hotmail.com.tw",
    "address": "114 台北市內湖區基湖路35巷16號3樓之3",
    "files": [
      "20261217_070826684_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "匠人資本 Artisan Partners",
    "companyFolder": "匠人資本_ArtisanPartners",
    "name": "戴法",
    "enName": "Daniel Dai",
    "tier": 5,
    "title": "分析師 (Analyst, Artisan China Post-Venture)",
    "phone": "+852-3002-4947",
    "mobile": "+852-9209-2086",
    "fax": "",
    "email": "DANIEL.DAI@ARTISANPARTNERS.COM",
    "address": "香港中環金融街8號 國際金融中心二期33層 3311-3313室",
    "files": [
      "20261217_070838561_iOS.heic",
      "20261217_070844967_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "山河資本 MY.ALPHA",
    "companyFolder": "山河資本_MYAlpha",
    "name": "李易達",
    "enName": "Yida Li",
    "tier": 2,
    "title": "副總裁 / 研究 (VP, Research)",
    "phone": "+852-3718-5875",
    "mobile": "+852-6687-1568",
    "fax": "",
    "email": "yli@myam.com",
    "address": "18/F, Unit 1801 & 1802, Two Chinachem Central, 26 Des Voeux Road Central, Hong Kong",
    "files": [
      "20261217_070852955_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "鉅凱投資 GK Investments",
    "companyFolder": "鉅凱投資_GKInvestments",
    "name": "林芝琦",
    "enName": "Chrissy Lin",
    "tier": 3,
    "title": "經理 (Manager)",
    "phone": "02-8789-5703",
    "mobile": "0988-563-786",
    "fax": "02-8780-8049",
    "email": "chrissy.lin@gki.com.tw",
    "address": "11072 台北市信義區忠孝東路四段516號2樓之1",
    "files": [
      "20261217_070900500_iOS.heic",
      "20261217_070906611_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "三商美邦人壽 Mercuries Life",
    "companyFolder": "三商美邦人壽_MercuriesLife",
    "name": "蒲大衛",
    "enName": "David Pu",
    "tier": 5,
    "title": "權益投資部 研究員 (Equity Analyst)",
    "phone": "(02)2345-5511 ext.81625",
    "mobile": "",
    "fax": "(02)2725-3883",
    "email": "david.tw.pu@mail.mli.com.tw",
    "address": "114057 台北市內湖區石潭路58號",
    "files": [
      "20261217_070915045_iOS.heic",
      "20261217_070919892_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "新光銀行 Shin Kong Bank",
    "companyFolder": "新光銀行_ShinKongBank",
    "name": "江承儒",
    "enName": "Bernard Chiang",
    "tier": 4,
    "title": "金融交易部 襄理 (Assistant Manager, Financial Trading Dept.)",
    "phone": "(02)8758-7268 / 8758-7288 ext.7368",
    "mobile": "",
    "fax": "(02)8789-5552",
    "email": "cheng-ju@skbank.com.tw",
    "address": "11073 台北市松仁路32號3樓之1",
    "files": [
      "20261217_070939735_iOS.heic",
      "20261217_070945317_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "凱基人壽 KGI Life",
    "companyFolder": "凱基人壽_KGILife",
    "name": "周郁容",
    "enName": "Rita Chou",
    "tier": 5,
    "title": "證券投資部 專員 (Equity Investment Dept.)",
    "phone": "02-6606-3380 / 2719-6678 ext.1806",
    "mobile": "",
    "fax": "",
    "email": "rita.chou@kgilife.com.tw",
    "address": "105021 臺北市松山區敦化北路135號",
    "files": [
      "20261217_070952267_iOS.heic",
      "20261217_070956568_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "凱基人壽 KGI Life",
    "companyFolder": "凱基人壽_KGILife",
    "name": "余宗穎",
    "enName": "Josh Yu",
    "tier": 4,
    "title": "證券投資部 投資副理 (Investment Assistant Manager)",
    "phone": "02-6600-8329 / 2719-6678 ext.1876",
    "mobile": "",
    "fax": "02-2712-0610",
    "email": "josh.yu@kgilife.com.tw",
    "address": "105021 臺北市松山區敦化北路135號",
    "files": [
      "20261217_071005840_iOS.heic",
      "20261217_071010067_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "國泰投信 Cathay Securities Investment Trust",
    "companyFolder": "國泰投信_CathaySITE",
    "name": "張瀞云",
    "enName": "Shirley Chang",
    "tier": 4,
    "title": "全權委託一處 投資副理 (Manager, Discretionary I Division)",
    "phone": "02-2700-8399 ext.3627",
    "mobile": "",
    "fax": "02-2707-5330",
    "email": "shirley@cathaysite.com.tw",
    "address": "10681 台北市大安區敦化南路二段39號6樓",
    "files": [
      "20261217_071056053_iOS.heic",
      "20261217_071101144_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "南山人壽 Nan Shan Life",
    "companyFolder": "南山人壽_NanShanLife",
    "name": "曾品菁",
    "enName": "Lillian Zeng",
    "tier": 5,
    "title": "證券投資部 專員 (Specialist, Equity Investment Dept.)",
    "phone": "02-8758-8888 #85716",
    "mobile": "",
    "fax": "02-8786-7180",
    "email": "Lillian-PJ.Zeng@NANSHAN.com.tw",
    "address": "110401 臺北市信義區莊敬路168號12樓",
    "files": [
      "20261217_071107698_iOS.heic",
      "20261217_071112873_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "富邦人壽 Fubon Life Insurance",
    "companyFolder": "富邦人壽_FubonLife",
    "name": "黃楷瀚",
    "enName": "Kevin Huang",
    "tier": 4,
    "title": "證券投資部 專案副理 (Deputy Manager, Securities Investment Dept.)",
    "phone": "(02)8771-6699 ext.31239",
    "mobile": "0912-370-956",
    "fax": "(02)6601-2327",
    "email": "kaihan.huang@fubon.com",
    "address": "105408 台北市松山區敦化南路一段108號9樓",
    "files": [
      "20261217_071120575_iOS.heic",
      "20261217_071124478_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "富邦人壽 Fubon Life Insurance",
    "companyFolder": "富邦人壽_FubonLife",
    "name": "張鈺驊",
    "enName": "Howard Chang",
    "tier": 5,
    "title": "證券投資部 專員 (Specialist, Securities Investment Dept.)",
    "phone": "(02)8771-6699 ext.31238",
    "mobile": "",
    "fax": "(02)6601-2327",
    "email": "howard.yh.chang@fubon.com",
    "address": "105408 台北市松山區敦化南路一段108號9樓",
    "files": [
      "20261217_071131005_iOS.heic",
      "20261217_071134664_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "遠雄人壽 Farglory Life",
    "companyFolder": "遠雄人壽_FargloryLife",
    "name": "許瑞祐",
    "enName": "Juei-Yu Hsu",
    "tier": 5,
    "title": "股權投資部 股權研究科",
    "phone": "02-2758-3099 ext.5922",
    "mobile": "0921-337-764",
    "fax": "02-8789-0020",
    "email": "jueiyu_hsu@fglife.com.tw",
    "address": "11073 台北市信義區松高路1號28樓",
    "files": [
      "20261217_071140598_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "Van Berkom Global Asset Management",
    "companyFolder": "VanBerkom",
    "name": "賴震銘, CFA",
    "enName": "Lawrence LAI, CFA",
    "tier": 1,
    "title": "Managing Partner, Chief Investment Officer, Asia Equities",
    "phone": "+852-3665-7350",
    "mobile": "",
    "fax": "",
    "email": "llai@vanberkomglobal.com",
    "address": "31-32/F Hysan Place, Causeway Bay, Hong Kong",
    "files": [
      "20261217_071151778_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "南山人壽 Nan Shan Life",
    "companyFolder": "南山人壽_NanShanLife",
    "name": "高佳儀",
    "enName": "Chiayi Kao",
    "tier": 5,
    "title": "證券投資部 專員 (Specialist, Equity Investment Dept.)",
    "phone": "02-8758-8888 #85437",
    "mobile": "",
    "fax": "02-8786-7180",
    "email": "Chiayi-CY.Kao@NANSHAN.com.tw",
    "address": "110401 臺北市信義區莊敬路168號12樓",
    "files": [
      "20261217_071158575_iOS.heic",
      "20261217_071203530_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "田口 洋",
    "enName": "Hiroshi Taguchi",
    "tier": 5,
    "title": "株式本部 調査部 (Research Analyst, Equities)",
    "phone": "+81-3-3512-7867 / 3512-7900",
    "mobile": "+81-70-3998-3409",
    "fax": "",
    "email": "hiroshi.taguchi@macquarie.com",
    "address": "102-0094 東京都千代田区紀尾井町1-3 紀尾井タワー16階",
    "files": [
      "20261217_071225995_iOS.heic",
      "20261217_071231307_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "柳志達",
    "enName": "Richard Liu",
    "tier": 1,
    "title": "總經理 / 台灣股票主管 (Associate Director, Head of Taiwan Equities)",
    "phone": "(886-2)2734-7590 / 2734-7500",
    "mobile": "(886)983-887-584",
    "fax": "(886-2)8772-1499",
    "email": "richard.liu@macquarie.com",
    "address": "10492 台北市中山區復興南路一段2號5樓",
    "files": [
      "20261217_071239070_iOS.heic",
      "20261217_071242726_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "賴昱璋",
    "enName": "Arthur Lai",
    "tier": 2,
    "title": "亞洲區科技研究主管 (Head of Technology Research, Asia)",
    "phone": "+852-3922-4216",
    "mobile": "+852-9288-6387",
    "fax": "",
    "email": "art.lai@macquarie.com",
    "address": "香港中環港景街一號 國際金融中心一期22樓",
    "files": [
      "20261217_071252744_iOS.heic",
      "20261217_071257420_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "葉亞寧",
    "enName": "Ashley Yeh",
    "tier": 4,
    "title": "商品及全球市場 (Commodities and Global Markets)",
    "phone": "(886-2)2734-7595 / 2734-7500",
    "mobile": "(886)915-319-595",
    "fax": "(886-2)8772-1499",
    "email": "ashley.yeh@macquarie.com",
    "address": "10492 台北市中山區復興南路一段2號5樓",
    "files": [
      "20261217_071305757_iOS.heic",
      "20261217_071310396_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "林雍策",
    "enName": "Michael Lin",
    "tier": 3,
    "title": "證券業務部 資深經理 (Senior Manager, Equity Sales)",
    "phone": "(886-2)2734-7580 / 2734-7500",
    "mobile": "(886)987-057-293",
    "fax": "(886-2)8772-1499",
    "email": "michael.lin@macquarie.com",
    "address": "10492 台北市中山區復興南路一段2號5樓",
    "files": [
      "20261217_071319321_iOS.heic",
      "20261217_071323392_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "麥格理資本證券 Macquarie Capital",
    "companyFolder": "麥格理證券_Macquarie",
    "name": "蔡秉儒",
    "enName": "Kaylin Tsai",
    "tier": 3,
    "title": "研究部 資深協理 (Analyst, Equities Research)",
    "phone": "(886-2)2734-7523 / 2734-7500",
    "mobile": "(886)987-656-251",
    "fax": "(886-2)8772-1500",
    "email": "kaylin.tsai@macquarie.com",
    "address": "10492 台北市中山區復興南路一段2號5樓",
    "files": [
      "20261217_071333333_iOS.heic",
      "20261217_071337834_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "瑞士百達資產管理 Pictet Asset Management",
    "companyFolder": "瑞士百達資產管理_Pictet",
    "name": "杜一, CFA",
    "enName": "YI DU, CFA",
    "tier": 2,
    "title": "亞洲主題投資主管 / 資深基金經理 (Head of Asia Thematic Research, Senior Investment Manager)",
    "phone": "+41 58 323 3281",
    "mobile": "+41 79 921 2188",
    "fax": "",
    "email": "ydu@pictet.com",
    "address": "Route des Acacias 60, 1211 Geneva 73, Switzerland",
    "files": [
      "20261217_071346565_iOS.heic",
      "20261217_071353196_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "街口投信 JKO Asset Management",
    "companyFolder": "街口投信_JKO",
    "name": "丁圓圓",
    "enName": "Joyce Ting",
    "tier": 3,
    "title": "基金管理部 基金經理 (Fund Manager)",
    "phone": "+886-2-2750-5555 ext.628",
    "mobile": "",
    "fax": "+886-2-2772-1254",
    "email": "Joyce.Ting@jkoam.com",
    "address": "10666 臺北市大安區市民大道三段206號9樓",
    "files": [
      "20261217_071407126_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "群益投信 Capital Investment Trust",
    "companyFolder": "群益投信_CapitalFund",
    "name": "張智彥",
    "enName": "Jorge Chang",
    "tier": 5,
    "title": "資產管理部 研究員 (Analyst, Discretionary Asset Management)",
    "phone": "02-2706-7688 #303",
    "mobile": "",
    "fax": "02-2708-6341",
    "email": "JorgeChang@mail.citfund.com.tw",
    "address": "106 台北市大安區敦化南路二段69號15樓",
    "files": [
      "20261217_071415239_iOS.heic",
      "20261217_071420002_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "合作金庫證券 TCFHC Securities",
    "companyFolder": "合庫證券_TCFHCSec",
    "name": "林勁瑋",
    "enName": "",
    "tier": 5,
    "title": "經紀總公司法人組",
    "phone": "02-2731-9987 分機212",
    "mobile": "0989-636-638",
    "fax": "02-8771-3308 / 8771-0312",
    "email": "JINWEILIN@tcfhc-sec.com.tw",
    "address": "106663 台北市忠孝東路四段285號1樓",
    "files": [
      "20261217_071427031_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國票綜合證券 IBF Securities",
    "companyFolder": "國票證券_IBFS",
    "name": "李慧瑛",
    "enName": "",
    "tier": 5,
    "title": "法人部 專員",
    "phone": "(02)8771-9404 / 2528-6999 轉602",
    "mobile": "",
    "fax": "(02)2528-1339",
    "email": "a25089@ibfs.com.tw",
    "address": "10571 台北市南京東路五段188號15樓",
    "files": [
      "20261217_071438233_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國票綜合證券 IBF Securities",
    "companyFolder": "國票證券_IBFS",
    "name": "馬意媃",
    "enName": "",
    "tier": 5,
    "title": "法人部 專員",
    "phone": "(02)2528-6999 轉606",
    "mobile": "",
    "fax": "(02)2528-1339",
    "email": "A25101@ibfs.com.tw",
    "address": "10571 台北市南京東路五段188號15樓",
    "files": [
      "20261217_071445714_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國票綜合證券 IBF Securities",
    "companyFolder": "國票證券_IBFS",
    "name": "蘇儀慧",
    "enName": "",
    "tier": 4,
    "title": "法人部 業務副理",
    "phone": "(02)2778-6205 / 2528-6999 轉603",
    "mobile": "0987-629-287",
    "fax": "(02)2528-1339",
    "email": "A02860@ibfs.com.tw",
    "address": "10571 台北市南京東路五段188號15樓",
    "files": [
      "20261217_071451952_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國票綜合證券 IBF Securities",
    "companyFolder": "國票證券_IBFS",
    "name": "蔡宗學",
    "enName": "",
    "tier": 2,
    "title": "安和分公司 協理",
    "phone": "(02)2325-7548 / 2755-7999 轉888·889",
    "mobile": "0956-138-868",
    "fax": "(02)2325-7780",
    "email": "mgr779z@wls.com.tw",
    "address": "10679 台北市信義路四段382號3樓",
    "files": [
      "20261217_071458128_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "福邦證券／福邦投顧 Grand Fortune Securities",
    "companyFolder": "福邦證券_GrandFortune",
    "name": "郭育呈",
    "enName": "",
    "tier": 3,
    "title": "福邦證券投資顧問 專業資深經理",
    "phone": "(02)2383-6964 / 2383-6977 分機964",
    "mobile": "0987-398-002",
    "fax": "(02)2371-2167",
    "email": "yuchengkuo@mail.gfortune.com.tw",
    "address": "10041 台北市中正區忠孝西路一段6號14樓",
    "files": [
      "20261217_071505422_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "福邦證券／福邦投顧 Grand Fortune Securities",
    "companyFolder": "福邦證券_GrandFortune",
    "name": "陳家鄞",
    "enName": "Ann Chen",
    "tier": 3,
    "title": "經紀部法人組 業務經理 (Sales Manager, Broker Department)",
    "phone": "(02)2371-2018 / 2383-6888 分機521",
    "mobile": "0932-146-178",
    "fax": "(02)2361-0600",
    "email": "jiayinchen@mail.gfortune.com.tw",
    "address": "10041 台北市中正區忠孝西路一段6號5樓",
    "files": [
      "20261217_071514668_iOS.heic",
      "20261217_071519818_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "元大證券 Yuanta Securities",
    "companyFolder": "元大證券_YuantaSec",
    "name": "簡名萱",
    "enName": "Michelle",
    "tier": 5,
    "title": "法人部 業務高等專員 (Senior Associate, Dept. of Institutional Investors)",
    "phone": "02-2717-7777 分機3353",
    "mobile": "0978-092-077",
    "fax": "02-2718-9675",
    "email": "michelle.chien@yuanta.com",
    "address": "台北市中山區南京東路三段219號11樓",
    "files": [
      "20261217_071537741_iOS.heic",
      "20261217_071542318_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "元大證券 Yuanta Securities",
    "companyFolder": "元大證券_YuantaSec",
    "name": "何國瑋",
    "enName": "Albert Hoe",
    "tier": 4,
    "title": "投資銀行業務部 專業資深副理 (Senior Deputy Manager, Investment Banking Dept.)",
    "phone": "02-2718-1234 分機6660",
    "mobile": "0978-628-670",
    "fax": "02-2772-6138",
    "email": "kuokwee.hoe@yuanta.com",
    "address": "台北市大安區仁愛路三段157號5樓",
    "files": [
      "20261217_071550775_iOS.heic",
      "20261217_071554880_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "元大證券 Yuanta Securities",
    "companyFolder": "元大證券_YuantaSec",
    "name": "連湘涵",
    "enName": "Debra Lien",
    "tier": 2,
    "title": "投資銀行業務部 資深協理 (Senior Assistant Vice President, Investment Banking Dept.)",
    "phone": "02-2718-1234 分機6762",
    "mobile": "0920-801-092",
    "fax": "02-2772-7909",
    "email": "DebraLien@yuanta.com",
    "address": "台北市大安區仁愛路三段157號5樓",
    "files": [
      "20261217_071602007_iOS.heic",
      "20261217_071607930_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "元大證券 Yuanta Securities",
    "companyFolder": "元大證券_YuantaSec",
    "name": "林雨田",
    "enName": "Victor Lin",
    "tier": 2,
    "title": "投資銀行業務部 資深協理 (Senior Assistant Vice President, Investment Banking Dept.)",
    "phone": "02-2718-1234 分機6679",
    "mobile": "0915-929-405",
    "fax": "02-2772-7718",
    "email": "VictorLin@yuanta.com",
    "address": "台北市敦化南路一段66號11樓",
    "files": [
      "20261217_071613610_iOS.heic",
      "20261217_071618298_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "復華投信 Fuh Hwa SITE",
    "companyFolder": "復華投信_FuhHwa",
    "name": "黃渝惠",
    "enName": "Yuhui Huang",
    "tier": 5,
    "title": "行政管理處 助理研究員 (Assistant Analyst, Administration Division)",
    "phone": "(02)8161-6614 / 8161-6800 分機614",
    "mobile": "0910-951-705",
    "fax": "(02)8772-8000",
    "email": "yuhui_huang@fhtrust.com.tw",
    "address": "台北市10492八德路二段308號8樓",
    "files": [
      "20261217_071629369_iOS.heic",
      "20261217_071633898_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "復華投信 Fuh Hwa SITE",
    "companyFolder": "復華投信_FuhHwa",
    "name": "白若善, CFA",
    "enName": "Joseph Pai, CFA",
    "tier": 2,
    "title": "董事長室 特別助理 (Executive Special Assistant, Chairman Office)",
    "phone": "(02)8161-6696 / 8161-6800 分機696",
    "mobile": "",
    "fax": "(02)8772-0606",
    "email": "joseph_pai@fhtrust.com.tw",
    "address": "台北市10492八德路二段308號8樓",
    "files": [
      "20261217_071642804_iOS.heic",
      "20261217_071648025_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "承軒資本家族辦公室 Better Future Capital",
    "companyFolder": "承軒資本_BetterFutureCapital",
    "name": "秦鈺翔",
    "enName": "Sean Chin",
    "tier": 5,
    "title": "研究員 (Research Analyst)",
    "phone": "+886-2-2557-9087",
    "mobile": "+886-912-969-936",
    "fax": "+886-2-2557-0182",
    "email": "seanchinmarbo@gmail.com",
    "address": "台北市大同區迪化街一段289號",
    "files": [
      "20261217_071657653_iOS.heic",
      "20261217_071703025_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "群益投信 Capital Investment Trust",
    "companyFolder": "群益投信_CapitalFund",
    "name": "蔡彥正",
    "enName": "Daniel Tsai",
    "tier": 2,
    "title": "資產管理部 專業副總 (Vice President, Discretionary Asset Management)",
    "phone": "02-2706-7688 #353",
    "mobile": "",
    "fax": "02-2708-6341",
    "email": "DanielTsai@mail.citfund.com.tw",
    "address": "106 台北市大安區敦化南路二段69號15樓",
    "files": [
      "20261217_071709816_iOS.heic",
      "20261217_071713888_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "美商高盛亞洲證券 Goldman Sachs",
    "companyFolder": "高盛證券_GoldmanSachs",
    "name": "黃泓人",
    "enName": "Ryan Huang, CFA",
    "tier": 5,
    "title": "環球投資研究 亞太區 (Global Investment Research, Asia Pacific)",
    "phone": "(886)2-2730-4084",
    "mobile": "(886)966-123-081",
    "fax": "",
    "email": "ryan.huang@gs.com",
    "address": "106428 臺北市敦化南路二段207號遠企大樓11樓",
    "files": [
      "20261217_071725056_iOS.heic",
      "20261217_071734232_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "美商高盛亞洲證券 Goldman Sachs",
    "companyFolder": "高盛證券_GoldmanSachs",
    "name": "王冠詔",
    "enName": "Chao Wang",
    "tier": 2,
    "title": "執行董事 / 環球投資研究 亞太區 (Executive Director, Global Investment Research, Asia Pacific)",
    "phone": "(886)2-2730-4195",
    "mobile": "(886)955-131-071",
    "fax": "",
    "email": "kuan-chao.wang@gs.com",
    "address": "106428 臺北市敦化南路二段207號遠企大樓11樓",
    "files": [
      "20261217_071759127_iOS.heic",
      "20261217_071803338_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "全球人壽 TransGlobe Life",
    "companyFolder": "全球人壽_TransGlobeLife",
    "name": "楊其燁",
    "enName": "Ethan Yang",
    "tier": 4,
    "title": "權益證券投資處 襄理 (Senior Supervisor, Equity Investment Dept.)",
    "phone": "(02)6613-6660 / 6639-9999 分機6660",
    "mobile": "",
    "fax": "",
    "email": "Ethanyang@transglobe.com.tw",
    "address": "110 臺北市信義區市民大道六段288號14樓",
    "files": [
      "20261217_071811523_iOS.heic",
      "20261217_071816028_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "阮辰靖",
    "enName": "Carol Juan",
    "tier": 3,
    "title": "副總裁 / 證券分析師 環球研究 (Associate Director, Research Analyst, Global Research)",
    "phone": "(02)6631-2862",
    "mobile": "0958-028-677",
    "fax": "",
    "email": "carol.cc.juan@hsbc.com.tw",
    "address": "110615 台北市信義區信義路五段7號54樓",
    "files": [
      "20261217_071834640_iOS.heic",
      "20261217_071838308_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "夏昱斌",
    "enName": "Edison Hsia",
    "tier": 3,
    "title": "副總裁 / 證券分析師 環球研究 (Associate Director, Global Research)",
    "phone": "(02)6631-2868",
    "mobile": "(886)930-425-383",
    "fax": "",
    "email": "edison.yp.hsia@hsbc.com.tw",
    "address": "110615 台北市信義區信義路五段7號54樓",
    "files": [
      "20261217_071900520_iOS.heic",
      "20261217_071904580_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "林首男",
    "enName": "Chris Lin",
    "tier": 2,
    "title": "資深副總裁 / 經紀業務部主管 (Head of Taiwan Equity Sales)",
    "phone": "(02)6610-1858",
    "mobile": "0979-182-166",
    "fax": "(02)6603-3777",
    "email": "chris.s.n.lin@hsbc.com.tw",
    "address": "110615 台北市信義區信義路五段7號54樓",
    "files": [
      "20261217_071910457_iOS.heic",
      "20261217_071913572_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "山太士股份有限公司 Suntex (3595)",
    "companyFolder": "山太士_3595",
    "name": "方慧思",
    "enName": "Daphany Fang",
    "tier": 1,
    "title": "財務行政部 財務長 (CFO, Finance & Administration Dept.)",
    "phone": "03-5550999 ext:306",
    "mobile": "0972-692-208",
    "fax": "03-5537640",
    "email": "daphany@amctape.com",
    "address": "新竹縣竹北市沿河街28巷158號",
    "files": [
      "20261217_072001721_iOS.heic",
      "20261217_072006520_iOS.heic"
    ]
  }
];
  batch9Contacts.forEach(item => {
    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name);
    if (!exists) {
      cardsData.push(item);
    }
  });

  const totalIndustries = typeof INDUSTRIES !== "undefined" ? INDUSTRIES.length : 9;
  const totalCompanies = new Set(cardsData.map(c => c.industryFolder + "/" + c.companyFolder)).size;
  const totalContacts = cardsData.length;
  const totalPhotos = cardsData.reduce((acc, c) => acc + (c.files ? c.files.length : 0), 0);

  const elInd = document.getElementById("kpiIndustries");
  const elComp = document.getElementById("kpiCompanies");
  const elCont = document.getElementById("kpiContacts");
  const elPhot = document.getElementById("kpiPhotos");
  if (elInd) elInd.textContent = String(totalIndustries);
  if (elComp) elComp.textContent = String(totalCompanies);
  if (elCont) elCont.textContent = String(totalContacts);
  if (elPhot) elPhot.textContent = String(totalPhotos);

  const sub = document.querySelector(".hero-subtitle");
  if (sub) {
    sub.innerHTML = `依「產業別 ▸ 公司別 ▸ 職階高低（Tier 1 決策層至 Tier 5 工程師／研究員）」結構化歸檔 · 涵蓋 ${totalIndustries} 大產業類別 · ${totalCompanies} 家企業與金融機構 · ${totalContacts} 位真實聯絡人（共 ${totalPhotos} 張名片照片）`;
  }
  const foot = document.querySelector(".footer-note");
  if (foot) {
    foot.textContent = `資料來源：OneDrive「名片集」資料夾（共 ${totalPhotos} 張 .heic 照片已全數歸檔至 01～09 產業別／${totalCompanies} 家公司子資料夾；00_待整理_新上傳名片 已清空）`;
  }

  if (typeof initFilters === "function") initFilters();
  if (typeof renderDirectory === "function") renderDirectory();
})();



// === Batch 5 Update (20261110_* : 69 .heic files, 18 companies [17 new], 35 net new contacts + 1 existing updated) ===
(function applyBatch5() {
  if (typeof cardsData === "undefined") return;
  const extraTinaFiles = ["20261110_062209483_iOS.heic", "20261110_062216451_iOS.heic"];
  const tina = cardsData.find(c => c.companyFolder === "華南永昌證券_HuaNan" && c.name === "袁美雯");
  if (tina) {
    extraTinaFiles.forEach(f => {
      if (!tina.files.includes(f)) tina.files.push(f);
    });
  }

  const batch5Contacts = [
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "瑞峰半導體 Raytek Semiconductor",
    "companyFolder": "瑞峰半導體_Raytek",
    "name": "陳文恭",
    "enName": "Wen Gon Chen",
    "tier": 2,
    "title": "公司發言人／業務副總 (Spokesman / Sales V.P)",
    "phone": "03-5971111 #10006",
    "mobile": "",
    "fax": "03-5971135",
    "email": "wgchen@rayteksemi.com",
    "address": "",
    "files": [
      "20261110_062313991_iOS.heic"
    ]
  },
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "瑞峰半導體 Raytek Semiconductor",
    "companyFolder": "瑞峰半導體_Raytek",
    "name": "王建閔",
    "enName": "Duke Wang",
    "tier": 3,
    "title": "財務會計部 副處長 (Deputy Director, Finance & Accounting Dept.)",
    "phone": "03-5971111 #10525",
    "mobile": "",
    "fax": "03-5971135",
    "email": "dukewang@rayteksemi.com",
    "address": "",
    "files": [
      "20261110_062258380_iOS.heic"
    ]
  },
  {
    "industryId": "02",
    "industry": "二、半導體封裝測試業 (OSAT)",
    "industryFolder": "02_半導體封裝測試業_OSAT",
    "company": "瑞峰半導體 Raytek Semiconductor",
    "companyFolder": "瑞峰半導體_Raytek",
    "name": "劉恆銘",
    "enName": "Tony Liu",
    "tier": 3,
    "title": "稽核室 專案經理 (Project Manager, Internal Audit Dept.)",
    "phone": "03-5971111 #10703",
    "mobile": "0936-226375",
    "fax": "03-5971135",
    "email": "tonyliu@rayteksemi.com",
    "address": "",
    "files": [
      "20261110_062306851_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "野村投信 Nomura Asset Management",
    "companyFolder": "野村投信_NomuraAM",
    "name": "謝文雄",
    "enName": "George Hsieh",
    "tier": 2,
    "title": "國內股票投資部 資深協理 (SAVP, Domestic Equity Dept.)",
    "phone": "02-8101-5501 #768 / 專線 02-8758-1768",
    "mobile": "",
    "fax": "02-8101-5530",
    "email": "george.hsieh@nomurafunds.com.tw",
    "address": "110615 台北市信義路五段7號30樓 (台北101大樓)",
    "files": [
      "20261110_061528925_iOS.heic",
      "20261110_061535962_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "野村投信 Nomura Asset Management",
    "companyFolder": "野村投信_NomuraAM",
    "name": "黃璿芳",
    "enName": "Megan Huang",
    "tier": 2,
    "title": "機構法人部 業務資深協理 (Sales SAVP, Institution Client Business Dept.)",
    "phone": "02-8101-5501 / 專線 02-8758-1524",
    "mobile": "0960-136-373",
    "fax": "02-8101-5538",
    "email": "megan.huang@nomurafunds.com.tw",
    "address": "110615 台北市信義路五段7號30樓 (台北101大樓)",
    "files": [
      "20261110_061544375_iOS.heic",
      "20261110_061548682_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "野村投信 Nomura Asset Management",
    "companyFolder": "野村投信_NomuraAM",
    "name": "林哲毅",
    "enName": "Chris Lin",
    "tier": 4,
    "title": "機構法人部 業務副理 (Sales Deputy Manager, Institution Client Business Dept.)",
    "phone": "02-8101-5501 / 專線 02-8758-1527",
    "mobile": "0912-809-595",
    "fax": "02-8101-5538",
    "email": "chris.lin@nomurafunds.com.tw",
    "address": "110615 台北市信義路五段7號30樓 (台北101大樓)",
    "files": [
      "20261110_061511021_iOS.heic",
      "20261110_061517193_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "安聯投信 Allianz Global Investors",
    "companyFolder": "安聯投信_AllianzGI",
    "name": "潘育憲",
    "enName": "Benson Pan",
    "tier": 2,
    "title": "投資研究管理處 副總裁 (Vice President, Investment Management)",
    "phone": "02-8770-9513",
    "mobile": "",
    "fax": "02-7720-7720",
    "email": "benson.pan@allianzgi.com",
    "address": "10476 台北市復興北路378號5樓",
    "files": [
      "20261110_061611784_iOS.heic",
      "20261110_061616083_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "瀚亞投信 Eastspring Investments",
    "companyFolder": "瀚亞投信_Eastspring",
    "name": "林元平",
    "enName": "Eric Lin, CFA",
    "tier": 2,
    "title": "海外股票暨固定收益部 資深副總經理 (Head of Overseas Equity / Fixed Income)",
    "phone": "02-8758-6688 #1700 / 專線 02-7736-1700",
    "mobile": "",
    "fax": "02-8780-8138",
    "email": "eric.yp.lin@eastspring.com",
    "address": "110411 台北市松智路1號4樓",
    "files": [
      "20261110_061624376_iOS.heic",
      "20261110_061629608_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "國泰投信 Cathay Securities Investment Trust",
    "companyFolder": "國泰投信_CathaySITE",
    "name": "陳柏因",
    "enName": "Paul Chen",
    "tier": 4,
    "title": "國內股票投資部 研究分析副理 (Manager, Taiwan Equity Fund Dept.)",
    "phone": "02-2700-8399 #3621",
    "mobile": "",
    "fax": "02-2707-5330",
    "email": "Paul.Chen@cathaysite.com.tw",
    "address": "10681 台北市大安區敦化南路二段39號6樓",
    "files": [
      "20261110_061729855_iOS.heic",
      "20261110_061733848_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "滙豐中華投信 HSBC Global Asset Management",
    "companyFolder": "滙豐中華投信_HSBCAM",
    "name": "余逸玫",
    "enName": "Carol Yu",
    "tier": 2,
    "title": "投資管理部 副總經理 (Vice President, Investment Management)",
    "phone": "02-6633-5808 #35265 / 專線 02-6633-5265",
    "mobile": "",
    "fax": "02-6607-3358",
    "email": "carol.yu@hsbc.com.tw",
    "address": "10682 台北市大安區敦化南路2段99號24樓",
    "files": [
      "20261110_062003850_iOS.heic",
      "20261110_062008513_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "台新投顧 Taishin Investment Advisory",
    "companyFolder": "台新投顧_TaishinIA",
    "name": "李明杰",
    "enName": "Bright Lee",
    "tier": 3,
    "title": "產經策略研究部電子研究組 研究經理 (Manager, Research Dept.)",
    "phone": "02-5589-9558 #1851 / 專線 02-5576-1851",
    "mobile": "",
    "fax": "02-3707-6769",
    "email": "s1030013@tss-c.com.tw",
    "address": "10687 台北市仁愛路四段118號18F",
    "files": [
      "20261110_062046951_iOS.heic",
      "20261110_062052770_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "台新投顧 Taishin Investment Advisory",
    "companyFolder": "台新投顧_TaishinIA",
    "name": "趙御雲",
    "enName": "Wayne Chao",
    "tier": 4,
    "title": "產經策略研究部電子研究組 研究襄理 (Project Associate Manager, Research Dept.)",
    "phone": "02-5589-9558 #1851 / 專線 02-5576-1851",
    "mobile": "",
    "fax": "02-3707-6769",
    "email": "s1090005@tss-c.com.tw",
    "address": "10687 台北市仁愛路四段118號18F",
    "files": [
      "20261110_062015353_iOS.heic",
      "20261110_062019214_iOS.heic"
    ]
  },
  {
    "industryId": "06",
    "industry": "六、金融機構 (Buy-Side 投信/壽險/投顧)",
    "industryFolder": "06_金融機構_BuySide_投信壽險投顧",
    "company": "中國信託投顧 CTBC Securities Investment Service",
    "companyFolder": "中國信託投顧_CTBCSIS",
    "name": "洪士勛",
    "enName": "Chris Hong",
    "tier": 5,
    "title": "投資研究部 研究員 (Analyst, Investment Research Dept.)",
    "phone": "02-5569-1988 #1968 / 專線 02-5569-1968",
    "mobile": "0966-165651",
    "fax": "02-5569-1966",
    "email": "chris.hong@ctbcsis.com",
    "address": "11568 臺北市南港區經貿二路188號5樓",
    "files": [
      "20261110_062246588_iOS.heic",
      "20261110_062251196_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "野村國際證券 Nomura International",
    "companyFolder": "野村證券_Nomura",
    "name": "李佳伶",
    "enName": "Anne Lee, CFA",
    "tier": 2,
    "title": "證券研究部 執行董事 (Executive Director, Equity Research, Taiwan)",
    "phone": "02-2176-9999 #69966 / 專線 02-2176-9966",
    "mobile": "",
    "fax": "02-2176-9960",
    "email": "anne.lee@nomura.com",
    "address": "11047 台北市松智路1號17樓",
    "files": [
      "20261110_061459196_iOS.heic",
      "20261110_061503799_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "野村國際證券 Nomura International",
    "companyFolder": "野村證券_Nomura",
    "name": "顏維君",
    "enName": "Gillian Yen",
    "tier": 5,
    "title": "證券研究部 (Equity Research, Taiwan, Global Markets)",
    "phone": "02-2176-9999 #69963 / 專線 02-2176-9963",
    "mobile": "",
    "fax": "02-2176-9960",
    "email": "gillian.yen@nomura.com",
    "address": "11047 台北市松智路1號17樓",
    "files": [
      "20261110_061445919_iOS.heic",
      "20261110_061451702_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "康和綜合證券 Concord Securities (6016)",
    "companyFolder": "康和證券_6016",
    "name": "石嘉琳",
    "enName": "Brinda Shih",
    "tier": 3,
    "title": "法人部 業務經理 (Sales Manager, Institutional Dept.)",
    "phone": "02-8787-1888 #251 / 專線 02-2768-3883",
    "mobile": "0922-247-601",
    "fax": "02-2768-1511",
    "email": "brinda.shih@concords.com.tw",
    "address": "110 台北市信義區基隆路一段176號B1",
    "files": [
      "20261110_061559194_iOS.heic",
      "20261110_061603688_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰綜合證券 Cathay Securities",
    "companyFolder": "國泰證券_CathaySec",
    "name": "林聖斌",
    "enName": "Bain Lin",
    "tier": 2,
    "title": "資本市場處 資深副總經理 (Senior EVP, Capital Market)",
    "phone": "02-2326-9850",
    "mobile": "",
    "fax": "02-7711-9802",
    "email": "bain.lin@cathaysec.com.tw",
    "address": "10669 台北市敦化南路二段333號20樓",
    "files": [
      "20261110_061639021_iOS.heic",
      "20261110_061643876_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰綜合證券 Cathay Securities",
    "companyFolder": "國泰證券_CathaySec",
    "name": "王姵今",
    "enName": "Peggy Wang",
    "tier": 2,
    "title": "法人業務二處 國外法人業務部 業務協理 (Sales VP, Foreign Institutional Sales)",
    "phone": "02-2326-9882",
    "mobile": "0922-338-588",
    "fax": "",
    "email": "peggywang@cathaysec.com.tw",
    "address": "10669 台北市敦化南路二段335號19樓",
    "files": [
      "20261110_061740749_iOS.heic",
      "20261110_061744521_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰綜合證券 Cathay Securities",
    "companyFolder": "國泰證券_CathaySec",
    "name": "陳彥彣",
    "enName": "Vanessa Chen",
    "tier": 5,
    "title": "法人業務一處 國內法人業務部 中級專員 (Specialist, Domestic Institutional Sales)",
    "phone": "02-7710-1787",
    "mobile": "0988-167-367",
    "fax": "02-2737-2188",
    "email": "vani.chen@cathaysec.com.tw",
    "address": "10669 台北市敦化南路二段335號19樓",
    "files": [
      "20261110_061752367_iOS.heic",
      "20261110_061756543_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰期貨 Cathay Futures",
    "companyFolder": "國泰期貨_CathayFutures",
    "name": "張晏榮",
    "enName": "Yen-Jung Chang",
    "tier": 5,
    "title": "研究部 研究員 (Analyst, Research Department)",
    "phone": "02-7712-3866",
    "mobile": "",
    "fax": "02-2733-2198",
    "email": "yenjung@cathayfut.com.tw",
    "address": "10669 台北市敦化南路二段335號10樓",
    "files": [
      "20261110_061659216_iOS.heic",
      "20261110_061704680_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "國泰期貨 Cathay Futures",
    "companyFolder": "國泰期貨_CathayFutures",
    "name": "劉醇翊",
    "enName": "Eric Liu",
    "tier": 5,
    "title": "研究部 研究員 (Analyst, Research Department)",
    "phone": "02-7710-1725",
    "mobile": "",
    "fax": "02-2733-2198",
    "email": "ericliu@cathayfut.com.tw",
    "address": "10669 台北市敦化南路二段335號10樓",
    "files": [
      "20261110_061716254_iOS.heic",
      "20261110_061722027_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "群益金鼎證券 Capital Securities (6005)",
    "companyFolder": "群益金鼎證券_6005",
    "name": "林靜華",
    "enName": "Amy Lin",
    "tier": 1,
    "title": "上海代表處 首席代表 (Chief Representative, Shanghai Rep. Office)",
    "phone": "021-5888-7188 #1811 / 專線 021-5840-0528",
    "mobile": "",
    "fax": "021-5888-2929",
    "email": "amy_lin@capital.com.tw",
    "address": "上海市浦東南路360號新上海國際大廈18樓 (200120)",
    "files": [
      "20261110_061805713_iOS.heic",
      "20261110_061810873_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "群益金鼎證券 Capital Securities (6005)",
    "companyFolder": "群益金鼎證券_6005",
    "name": "侯素英",
    "enName": "Stella Hou",
    "tier": 2,
    "title": "經紀部國內法人處 業務協理 (Senior Manager, Brokerage Dept.)",
    "phone": "02-8780-8888 #389",
    "mobile": "",
    "fax": "02-8788-3730",
    "email": "stella.hou@capital.com.tw",
    "address": "11073 台北市松仁路101號4樓群益金融大樓",
    "files": [
      "20261110_061819680_iOS.heic",
      "20261110_061824706_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "日盛證券 JihSun Securities",
    "companyFolder": "日盛證券_JihSun",
    "name": "張璟璘",
    "enName": "Teresa",
    "tier": 2,
    "title": "經紀事業處 國內法人部 業務協理 (Sales AVP, Domestic Institutional Dept.)",
    "phone": "02-2504-8888 #2113 / 專線 02-2507-9548",
    "mobile": "0918-531-061",
    "fax": "02-2504-2034",
    "email": "920153@jsun.com",
    "address": "104 台北市中山區南京東路二段111號8樓",
    "files": [
      "20261110_061832829_iOS.heic",
      "20261110_061837579_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "瑞士信貸證券 Credit Suisse",
    "companyFolder": "瑞士信貸證券_CreditSuisse",
    "name": "蔡麗卿",
    "enName": "Annie Tsai",
    "tier": 2,
    "title": "證券營業 董事 (Director, Equity, Asian Equities Sales)",
    "phone": "02-2715-6388 / 專線 02-2715-6332",
    "mobile": "",
    "fax": "02-2545-8637",
    "email": "annie.tsai@credit-suisse.com",
    "address": "105 台北市民生東路三段109號聯邦企業大樓六樓",
    "files": [
      "20261110_061849941_iOS.heic",
      "20261110_061854895_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "王姵今",
    "enName": "Peggy Wang",
    "tier": 2,
    "title": "證券業務部 副總經理 (Vice President, Taiwan Equity Sales)",
    "phone": "02-6631-2899 / 專線 02-6610-1838",
    "mobile": "",
    "fax": "02-6603-3777",
    "email": "peggywang@hsbc.com.tw",
    "address": "110 台北市基隆路一段333號國際貿易大樓13樓",
    "files": [
      "20261110_061914605_iOS.heic",
      "20261110_061918660_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "林俞安",
    "enName": "Lya Lin",
    "tier": 2,
    "title": "證券業務部 副總經理 (Vice President, Taiwan Equity Sales)",
    "phone": "02-6631-2899 / 專線 02-6610-1889",
    "mobile": "",
    "fax": "02-6603-3777",
    "email": "lya.y.a.lin@hsbc.com.tw",
    "address": "110 台北市基隆路一段333號國際貿易大樓13樓",
    "files": [
      "20261110_061939802_iOS.heic",
      "20261110_061944754_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "鄭德榮",
    "enName": "Darryl Cheng",
    "tier": 2,
    "title": "環球研究 亞太區科技研究部門 資深副總裁 (Analyst, Asian Tech Research)",
    "phone": "02-6631-2864",
    "mobile": "0987-568-170",
    "fax": "02-6603-3780",
    "email": "darryl.tj.cheng@hsbc.com.tw",
    "address": "110 台北市基隆路一段333號國際貿易大樓13樓",
    "files": [
      "20261110_061951848_iOS.heic",
      "20261110_061956342_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "方晨",
    "enName": "Helen Fang",
    "tier": 2,
    "title": "環球研究 聯席總監／工業業務亞太區研究分析師 (Associate Director, Industrial Research)",
    "phone": "+852-2996-6942",
    "mobile": "+852-6757-3759 / +86-130-5215-0210",
    "fax": "+852-2596-0200",
    "email": "helen.c.fang@hsbc.com.hk",
    "address": "香港皇后大道中1號滙豐總行大廈19樓",
    "files": [
      "20261110_061926440_iOS.heic",
      "20261110_061931554_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "滙豐證券／滙豐環球研究 HSBC Securities",
    "companyFolder": "滙豐證券_HSBC",
    "name": "林修德",
    "enName": "Ted Lin",
    "tier": 5,
    "title": "環球研究 證券分析師 (Research Analyst, Global Research)",
    "phone": "02-6631-2870",
    "mobile": "0917-256-737",
    "fax": "",
    "email": "ted.ht.lin@hsbc.com.tw",
    "address": "110615 台北市信義區信義路五段7號54樓",
    "files": [
      "20261110_061902705_iOS.heic",
      "20261110_061906529_iOS.heic",
      "20261217_071846758_iOS.heic",
      "20261217_071851219_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台新綜合證券 Taishin Securities",
    "companyFolder": "台新證券_TaishinSec",
    "name": "林延昆",
    "enName": "Yenkeum Lin",
    "tier": 2,
    "title": "法人組 業務協理 (AVP, Institutional Sales Dept.)",
    "phone": "02-2181-5888 #8912 / 專線 02-5576-8912",
    "mobile": "0955-507-505",
    "fax": "02-2541-2000",
    "email": "yenkeum.lin@tssco.com.tw",
    "address": "10448 台北市中山北路二段44號2樓",
    "files": [
      "20261110_062102301_iOS.heic",
      "20261110_062109702_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台新綜合證券 Taishin Securities",
    "companyFolder": "台新證券_TaishinSec",
    "name": "周芸秀",
    "enName": "Cheryl Zhou",
    "tier": 3,
    "title": "國際暨機構事業處/國內法人組 業務經理 (Sales Manager, Institutional Sales)",
    "phone": "02-2181-5888 #8006 / 專線 02-5576-8006",
    "mobile": "",
    "fax": "02-2541-2000",
    "email": "cheryl@tssco.com.tw",
    "address": "104016 台北市中山北路二段44號2樓",
    "files": [
      "20261110_062118263_iOS.heic",
      "20261110_062123663_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "台新綜合證券 Taishin Securities",
    "companyFolder": "台新證券_TaishinSec",
    "name": "余靜妮",
    "enName": "Gennie Yu",
    "tier": 3,
    "title": "法人組 業務經理 (Junior Manager, Institutional Sales Dept.)",
    "phone": "02-2181-5888 #8962 / 專線 02-2511-9936",
    "mobile": "0921-535-978",
    "fax": "02-2541-2000",
    "email": "gennie.yu@tssco.com.tw",
    "address": "10448 台北市中山北路二段44號2樓",
    "files": [
      "20261110_062029805_iOS.heic",
      "20261110_062035736_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "華南永昌證券 Hua Nan Securities",
    "companyFolder": "華南永昌證券_HuaNan",
    "name": "陳麗蓮",
    "enName": "Lilian Chen",
    "tier": 2,
    "title": "國內法人部 業務協理 (Sales AVP, Institutional Sales Dept.)",
    "phone": "02-2545-6888 #8258 / 專線 02-2712-1601",
    "mobile": "0920-418-938",
    "fax": "02-2545-3271",
    "email": "10019@entrust.com.tw",
    "address": "105 台北市民生東路四段54號4樓",
    "files": [
      "20261110_062225811_iOS.heic",
      "20261110_062234445_iOS.heic"
    ]
  },
  {
    "industryId": "07",
    "industry": "七、金融機構 (Sell-Side 證券/投行/銀行/資融)",
    "industryFolder": "07_金融機構_SellSide_證券投行銀行資融",
    "company": "華南永昌證券 Hua Nan Securities",
    "companyFolder": "華南永昌證券_HuaNan",
    "name": "黃若瑋",
    "enName": "Ona Huang",
    "tier": 4,
    "title": "國內法人部 業務襄理 (Institutional Sales Dept.)",
    "phone": "02-2545-6888 #8968 / 專線 02-2545-0153",
    "mobile": "0963-339-905",
    "fax": "02-2545-3271",
    "email": "10015@entrust.com.tw",
    "address": "105 台北市民生東路四段54號4樓",
    "files": [
      "20261110_062149921_iOS.heic",
      "20261110_062203089_iOS.heic"
    ]
  }
];
  batch5Contacts.forEach(item => {
    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name && c.email === item.email);
    if (!exists) {
      cardsData.push(item);
    }
  });
INDUSTRIES.push({ id: "10", name: "十、記憶體與儲存模組業 (Memory & Storage)", folder: "10_記憶體與儲存模組業" });
  INDUSTRIES.push({ id: "11", name: "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)", folder: "11_網通與光通訊CPO業" });
  const batch6Contacts = [{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"群聯電子 Phison (8299)","companyFolder":"群聯電子_8299","name":"于紹庭","enName":"Antonio Yu","tier":2,"title":"董事長室 資深特別助理 (Senior Special Asst., Chairman Office)","phone":"037-586-896 #1006","mobile":"","fax":"037-587-699","email":"antonioyu@phison.com","address":"350 苗栗縣竹南鎮群義路1號","files":["20261113_071304645_iOS.heic","20261113_071310702_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"群聯電子 Phison (8299)","companyFolder":"群聯電子_8299","name":"呂國鼎","enName":"Kuo-Ting Lu","tier":2,"title":"代理發言人 (Deputy Spokesperson)","phone":"037-586-896 #26022","mobile":"","fax":"","email":"kuoting_lu@phison.com","address":"350 苗栗縣竹南鎮群義路1號","files":["20261113_071254804_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"祥碩科技 ASMedia (5269)","companyFolder":"祥碩科技_5269","name":"張珮萱","enName":"Teresa Chang","tier":3,"title":"投資人關係 資深經理 (Senior Manager, Investor Relations)","phone":"02-2219-6088 #5183","mobile":"","fax":"02-2219-6080","email":"Teresa_Chang@asmedia.com.tw","address":"231 新北市新店區民權路115號6樓","files":["20261113_071601698_iOS.heic","20261113_071607497_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"晶心科技 Andes Technology (6533)","companyFolder":"晶心科技_6533","name":"陳志賢","enName":"Vincent Chen","tier":2,"title":"總經理室 特別助理、代理發言人 (Special Assistant, Deputy Spokesperson)","phone":"03-572-6533 #627","mobile":"","fax":"03-572-6535","email":"vincchen@andestech.com","address":"300042 新竹市東區公道五路三段1號10樓","files":["20261113_071626031_iOS.heic","20261113_071643440_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"世芯-KY Alchip (3661)","companyFolder":"世芯_3661","name":"王德善","enName":"Daniel Wang","tier":1,"title":"財務長 (CFO)","phone":"02-2799-2318 #2501","mobile":"","fax":"02-2799-7389","email":"daniel_wang@alchip.com","address":"114061 台北市內湖區文湖街12號9樓","files":["20261113_071650137_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"智原科技 Faraday (3035)","companyFolder":"智原科技_3035","name":"王國雍","enName":"Steve Wang","tier":1,"title":"總經理 (President)","phone":"03-578-7888 #88101","mobile":"","fax":"03-578-7889","email":"steve@faraday-tech.com","address":"30078 新竹科學園區力行三路5號","files":["20261113_071712989_iOS.heic","20261113_071717962_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"智原科技 Faraday (3035)","companyFolder":"智原科技_3035","name":"盧昭儀","enName":"Samantha Lu","tier":3,"title":"財務部／投資人關係 經理 (Manager, Finance Div. / IR)","phone":"03-578-7888 #84588","mobile":"","fax":"03-577-8805","email":"samantha_lu@faraday-tech.com","address":"30078 新竹科學園區力行三路5號","files":["20261113_071727545_iOS.heic","20261113_071732485_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"智原科技 Faraday (3035)","companyFolder":"智原科技_3035","name":"陳維琪","enName":"Rachel Chen","tier":4,"title":"財務部／投資人關係 高級管理師 (Senior IR Associate)","phone":"03-578-7888 #84813","mobile":"0933-161-251","fax":"03-577-8605","email":"rachel_chen@faraday-tech.com","address":"30078 新竹科學園區力行三路5號","files":["20261113_071700921_iOS.heic","20261113_071705808_iOS.heic"]},
                          {"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"創意電子 GUC (3443)","companyFolder":"創意電子_3443","name":"林新洲","enName":"Asia Lin","tier":3,"title":"財務規劃暨投資人關係部 副處長 (Deputy Director, Financial Planning & IR)","phone":"03-564-6600 #6868","mobile":"","fax":"","email":"asialin@guc-asic.com","address":"300096 新竹科學園區力行六路10號","files":["20261113_071752431_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"創意電子 GUC (3443)","companyFolder":"創意電子_3443","name":"詹宜潔","enName":"Nicole Chan","tier":3,"title":"財務規劃暨投資人關係部 資深專案經理 (Senior Project Manager, Financial Planning & IR)","phone":"03-564-6600 #216906","mobile":"","fax":"","email":"nicole.chan@guc-asic.com","address":"300096 新竹科學園區力行六路10號","files":["20261113_071741791_iOS.heic"]},{"industryId":"01","industry":"一、IC 設計業","industryFolder":"01_IC設計業","company":"台灣新思科技 Synopsys (SNPS)","companyFolder":"新思科技_Synopsys","name":"林東瑩","enName":"Tony Lin","tier":2,"title":"業務副總經理 (Executive Director, GTM Worldwide Sales)","phone":"03-579-4567 #30788 / 直撥 03-623-0788","mobile":"0937-587-265","fax":"03-579-4899","email":"tonylin@synopsys.com","address":"300 新竹科學園區工業東四路25號／110 台北市基隆路一段333號31樓3108室","files":["20261113_072133256_iOS.heic","20261113_072139992_iOS.heic"]},{"industryId":"02","industry":"二、半導體封裝測試業 (OSAT)","industryFolder":"02_半導體封裝測試業_OSAT","company":"長華電材／長華集團 CWE Group (8070)","companyFolder":"長華電材_8070","name":"黃嘉能","enName":"Canon Huang","tier":1,"title":"總裁 (President)","phone":"07-362-2663","mobile":"","fax":"07-362-1490","email":"Canon@cwei.com.tw","address":"811 高雄市楠梓加工區東七街16號6樓","files":["20261113_071802364_iOS.heic","20261113_071809666_iOS.heic"]},{"industryId":"02","industry":"二、半導體封裝測試業 (OSAT)","industryFolder":"02_半導體封裝測試業_OSAT","company":"南茂科技 ChipMOS (8150)","companyFolder":"南茂科技_8150","name":"黃國樑","enName":"Jesse Huang","tier":2,"title":"策略與投資人關係 資深副總經理 (Senior Vice General Manager, Strategy & IR)","phone":"06-505-2388 #7715","mobile":"0917-667-267","fax":"06-505-2345","email":"jesse_huang@chipmos.com","address":"台南市南部科學園區南科七路五號","files":["20261113_072042110_iOS.heic","20261113_072048190_iOS.heic"]},{"industryId":"02","industry":"二、半導體封裝測試業 (OSAT)","industryFolder":"02_半導體封裝測試業_OSAT","company":"南茂科技 ChipMOS (8150)","companyFolder":"南茂科技_8150","name":"沈更新 博士","enName":"G. S. Shen, Ph.D.","tier":3,"title":"策略與投資關係／投資關係室 技術副處長 (Technical Deputy Director, IR Office)","phone":"06-505-2388 #7109","mobile":"0955-975-300","fax":"06-505-0482","email":"g.s._shen@chipmos.com","address":"台南市南部科學工業園區南科七路五號","files":["20261113_072055805_iOS.heic","20261113_072105875_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"台灣特品化學 TSC (4772)","companyFolder":"台特化_4772","name":"張雄飛","enName":"Andrew Chang","tier":1,"title":"總經理 (General Manager)","phone":"04-791-1072","mobile":"","fax":"04-791-1029","email":"andrew.chang@tscs.com.tw","address":"507 彰化縣線西鄉彰濱西三路1號","files":["20261113_072159521_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"台灣特品化學 TSC (4772)","companyFolder":"台特化_4772","name":"廖介徽","enName":"Lennon Liau","tier":2,"title":"財會處 處長 (Director, Finance Division)","phone":"04-791-1072 #7301","mobile":"","fax":"04-791-1029","email":"lennon.liau@tscs.com.tw","address":"507 彰化縣線西鄉彰濱西三路1號","files":["20261113_072150661_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"聖暉工程科技 Acter Group (5536)","companyFolder":"聖暉_5536","name":"梁鈞幃","enName":"Jeff Liang","tier":2,"title":"董事長室 特助 (Executive Assistant, Chairman Office)","phone":"04-2261-5288","mobile":"","fax":"04-2261-5277","email":"Jeff.Liang@acter.com.tw","address":"407544 台中市西屯區文心路二段201號19F","files":["20261113_072207952_iOS.heic","20261113_072213352_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"萬潤科技 All Ring Tech (6187)","companyFolder":"萬潤科技_6187","name":"盧慧萱","enName":"Elaine Lu","tier":2,"title":"董事長特別助理 (Chairman Special Assistant)","phone":"07-607-1828","mobile":"","fax":"07-696-1308","email":"huihsuan.lu@allring-tech.com.tw","address":"821 高雄市路竹區路科十路1號","files":["20261113_072223482_iOS.heic","20261113_072229087_iOS.heic"]},
                          {"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"昇陽國際半導體 PSI (8028)","companyFolder":"昇陽半導體_8028","name":"梁明成","enName":"Mike Liang","tier":1,"title":"董事長 (Chairman)","phone":"03-564-1888","mobile":"","fax":"","email":"mike_liang@psi.com.tw","address":"300094 新竹市科學園區力行路6號","files":["20261113_072251346_iOS.heic","20261113_072256737_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"昇陽國際半導體 PSI (8028)","companyFolder":"昇陽半導體_8028","name":"蔡幸川 博士","enName":"Tony Tsai, Ph.D.","tier":1,"title":"執行長 (CEO)","phone":"03-564-1888","mobile":"","fax":"","email":"tonytsai@psi.com.tw","address":"300094 新竹市科學園區力行路6號","files":["20261113_072235633_iOS.heic","20261113_072242323_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"鴻勁精密 Hon. Precision (7769)","companyFolder":"鴻勁精密_7769","name":"翁德奎","enName":"Colin Weng","tier":2,"title":"總經理室 發言人／資深副總經理 (Spokesperson / Senior VP)","phone":"04-2560-8752","mobile":"0912-906-269","fax":"04-2560-8755","email":"colinweng@honprec.com","address":"428012 台中市大雅區中清路三段758巷11號","files":["20261113_072305251_iOS.heic","20261113_072312146_iOS.heic"]},{"industryId":"04","industry":"四、半導體與電子檢測及製程設備業","industryFolder":"04_半導體與電子檢測及製程設備業","company":"鴻勁精密 Hon. Precision (7769)","companyFolder":"鴻勁精密_7769","name":"陳可欣","enName":"Judy Chen","tier":3,"title":"會計部 經理（投資人關係） (Investor Relations Manager)","phone":"04-2560-8752 #2888","mobile":"0912-907-269","fax":"04-2560-8755","email":"judychen@honprec.com","address":"428012 台中市大雅區中清路三段758巷11號","files":["20261113_072319278_iOS.heic","20261113_072324654_iOS.heic"]},{"industryId":"05","industry":"五、電子零組件與被動元件業","industryFolder":"05_電子零組件與被動元件業","company":"富世達 Fositek (6805)","companyFolder":"富世達_6805","name":"邱稚育","enName":"Jerry Chiu","tier":1,"title":"財務/資訊部 財務長 (CFO, Finance & IT Dept.)","phone":"02-2299-6388","mobile":"","fax":"02-2299-5581","email":"jerry_chiu@fositek.com","address":"248022 新北市新莊區五權二路24號8樓之4","files":["20261113_072015312_iOS.heic","20261113_072020781_iOS.heic"]},{"industryId":"05","industry":"五、電子零組件與被動元件業","industryFolder":"05_電子零組件與被動元件業","company":"朋程科技 Actron (8255)","companyFolder":"朋程科技_8255","name":"盧明光","enName":"M. K. Lu","tier":1,"title":"榮譽董事長／中華企業研究院學術教育基金會 董事長 (Honorary Chairman)","phone":"03-311-5555 #202 / 02-2547-5060","mobile":"","fax":"03-311-9977","email":"mk_lu@actron.com.tw","address":"33855 桃園市蘆竹區南崁路2段22號1樓／10488 台北市南京東路三段201號6樓","files":["20261113_072115142_iOS.heic","20261113_072121517_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"宜鼎國際 Innodisk (5289)","companyFolder":"宜鼎國際_5289","name":"簡川勝","enName":"Randy Chien","tier":1,"title":"董事長 (Chairman)","phone":"02-7703-3000","mobile":"","fax":"02-7703-3555","email":"randy_chien@innodisk.com","address":"221 新北市汐止區大同路一段237號5樓","files":["20261113_071137718_iOS.heic","20261113_071146460_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"宜鼎國際 Innodisk (5289)","companyFolder":"宜鼎國際_5289","name":"王立誠","enName":"Licheng Wang","tier":2,"title":"財會處 副總經理 (Vice President, Financial & Accounting Div.)","phone":"02-7703-3000 #1800","mobile":"","fax":"","email":"licheng_wang@innodisk.com","address":"221 新北市汐止區大同路一段237號5樓","files":["20261113_071121067_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"十銓科技 Team Group (4967)","companyFolder":"十銓科技_4967","name":"吳健瑋","enName":"Alvin Wu","tier":2,"title":"發言人 (Spokesman)","phone":"02-8226-5000 #273","mobile":"0909-494-967","fax":"02-8226-5808","email":"alvin.wu@teamgroup.com.tw","address":"23511 新北市中和區建一路166號3樓","files":["20261113_071155448_iOS.heic","20261113_071202993_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"十銓科技 Team Group (4967)","companyFolder":"十銓科技_4967","name":"彭大維","enName":"David Peng","tier":2,"title":"財會處 處長 (Director, Finance & IT Div.)","phone":"02-8226-5000 #302","mobile":"0920-306-426","fax":"02-8226-5808","email":"david@teamgroup.com.tw","address":"23511 新北市中和區建一路166號3樓","files":["20261113_071223154_iOS.heic","20261113_071229310_iOS.heic"]},
                          {"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"創見資訊 Transcend (2451)","companyFolder":"創見資訊_2451","name":"陳柏壽","enName":"Paul Chen","tier":2,"title":"業務副總經理 (Sales Vice President)","phone":"02-2792-8000 #7628","mobile":"0919-061-024","fax":"02-2796-8013","email":"paul_chen@transcend-info.com","address":"114 台北市內湖區行忠路70號","files":["20261113_071238810_iOS.heic","20261113_071246340_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"南亞科技 Nanya Technology (2408)","companyFolder":"南亞科技_2408","name":"吳志祥","enName":"Joseph C.H. Wu","tier":2,"title":"總經理室 副總經理 (Vice President, President Office)","phone":"02-2904-5858 #1009","mobile":"","fax":"02-2908-8155","email":"josephwu@ntc.com.tw","address":"243 新北市泰山區南林路98號","files":["20261113_071340288_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"南亞科技 Nanya Technology (2408)","companyFolder":"南亞科技_2408","name":"饒昌明","enName":"Philip Jao","tier":3,"title":"總經理室 特別助理 (Executive Administrator, President Office)","phone":"02-2904-5858 #1020","mobile":"","fax":"02-2908-0327","email":"philipjao@ntc.com.tw","address":"243 新北市泰山區南林路98號","files":["20261113_071331689_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"南亞科技 Nanya Technology (2408)","companyFolder":"南亞科技_2408","name":"竇啟華","enName":"Dora","tier":3,"title":"投資人關係 經理 (Manager, Investor Relations & Media Relations)","phone":"02-2904-5858 #1066","mobile":"","fax":"","email":"dorat@ntc.com.tw","address":"243 新北市泰山區南林路98號","files":["20261113_071318918_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"旺宏電子 Macronix (2337)","companyFolder":"旺宏電子_2337","name":"趙元祥","enName":"Vincent Jhao","tier":2,"title":"投資法人關係室／財務中心 處長 (Director, IR Office / Finance Center)","phone":"03-578-6688 #76632","mobile":"0967-167-818","fax":"03-563-2999","email":"vincentjhao@mxic.com.tw","address":"300094 新竹科學園區力行路16號","files":["20261113_071419884_iOS.heic","20261113_071425756_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"旺宏電子 Macronix (2337)","companyFolder":"旺宏電子_2337","name":"廖家妤","enName":"Chiayu Liao","tier":4,"title":"投資法人關係室 主任管理師 (Principal Administrator, IR Office)","phone":"03-578-6688 #76647","mobile":"","fax":"","email":"chiayuliao@mxic.com.tw","address":"300094 新竹科學園區力行路16號","files":["20261113_071403890_iOS.heic","20261113_071412169_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"旺宏電子 Macronix (2337)","companyFolder":"旺宏電子_2337","name":"李佳駿","enName":"James Li","tier":4,"title":"投資法人關係室 執行管理師 (Executive Administrator, IR Office)","phone":"03-578-6688 #76658","mobile":"","fax":"03-563-2999","email":"jamesli02@mxic.com.tw","address":"30078 新竹科學園區力行路16號","files":["20261113_071346975_iOS.heic","20261113_071354252_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"宇瞻科技 Apacer (8271)","companyFolder":"宇瞻科技_8271","name":"張家騉","enName":"C.K. Chang","tier":1,"title":"總經理 (President)","phone":"02-2267-8000 #5858","mobile":"","fax":"02-2267-2261","email":"ckchang@apacer.com","address":"236 新北市土城區忠承路32號1樓","files":["20261113_071504912_iOS.heic","20261113_071510700_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"宇瞻科技 Apacer (8271)","companyFolder":"宇瞻科技_8271","name":"賴孜玟","enName":"Connie Lai","tier":1,"title":"財務管理中心 財務長 (CFO, Finance Management Center)","phone":"02-2267-8000 #5910","mobile":"0936-277-463","fax":"02-2267-2261","email":"connie_lai@apacer.com","address":"236 新北市土城區忠承路32號1樓","files":["20261113_071448606_iOS.heic","20261113_071456798_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"宇瞻科技 Apacer (8271)","companyFolder":"宇瞻科技_8271","name":"林筱玫","enName":"Mei Lin","tier":3,"title":"全球行銷處 專案經理 (Project Manager, Global Marketing Division)","phone":"02-2267-8000 #5519","mobile":"","fax":"02-2267-2261","email":"mei_lin@apacer.com","address":"236 新北市土城區忠承路32號1樓","files":["20261113_071433596_iOS.heic","20261113_071439847_iOS.heic"]},
                          {"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"華邦電子 Winbond (2344)","companyFolder":"華邦電子_2344","name":"鄧紹康","enName":"S.K. Teng","tier":3,"title":"法人關係部 經理 (Manager, Investor Relations Dept.)","phone":"03-567-8168 #76132","mobile":"","fax":"","email":"skteng@winbond.com","address":"30274 新竹縣竹北市文興路二段539號","files":["20261113_071531947_iOS.heic","20261113_071537571_iOS.heic"]},{"industryId":"10","industry":"十、記憶體與儲存模組業 (Memory & Storage)","industryFolder":"10_記憶體與儲存模組業","company":"華邦電子 Winbond (2344)","companyFolder":"華邦電子_2344","name":"陳瑩潔","enName":"Amanda Y.C. Chen","tier":4,"title":"法人關係部 高級管理師 (Senior Administrator, Investor Relations Dept.)","phone":"03-567-8168 #71068","mobile":"0937-838-005","fax":"","email":"ycchen76@winbond.com","address":"30274 新竹縣竹北市文興路二段539號","files":["20261113_071519087_iOS.heic","20261113_071525513_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"智易科技 Arcadyan (3596)","companyFolder":"智易科技_3596","name":"曾釗鵬","enName":"Edward Tseng","tier":1,"title":"總經理 (CEO)","phone":"03-572-7000","mobile":"0911-866-068","fax":"03-572-7186","email":"edward@arcadyan.com","address":"30071 新竹市東區光復路2段8號","files":["20261113_071849039_iOS.heic","20261113_071853931_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"智易科技 Arcadyan (3596)","companyFolder":"智易科技_3596","name":"黃仕緯","enName":"Darren Huang","tier":1,"title":"財務中心 財務長 (CFO, Finance Center)","phone":"03-572-7000 #14300","mobile":"","fax":"03-572-7006","email":"darren_huang@arcadyan.com","address":"30071 新竹市東區光復路2段8號","files":["20261113_071835941_iOS.heic","20261113_071841933_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"智易科技 Arcadyan (3596)","companyFolder":"智易科技_3596","name":"王小亭","enName":"Doris Wang","tier":5,"title":"財務中心 資深專員 (Senior Specialist, Finance Center)","phone":"03-572-7000 #14322","mobile":"","fax":"03-572-7186","email":"doris_wang@arcadyan.com","address":"30071 新竹市東區光復路2段8號","files":["20261113_071820768_iOS.heic","20261113_071826262_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"華星光通 LuxNet (4979)","companyFolder":"華星光通_4979","name":"簡孝倫","enName":"Allen Chien","tier":2,"title":"董事長室 特別助理 (Special Assistant, Chairman's Office)","phone":"03-452-5188 #1020","mobile":"0935-405-348","fax":"03-462-9588","email":"allen.chien@luxnetcorp.com.tw","address":"320 桃園市中壢區合江路6號","files":["20261113_071929238_iOS.heic","20261113_071934987_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"華星光通 LuxNet (4979)","companyFolder":"華星光通_4979","name":"池千駒","enName":"Frank Chih","tier":2,"title":"財會處 協理 (Assistant Vice President, Fin. & Acct. Dept.)","phone":"03-452-5188 #1015","mobile":"","fax":"03-462-9588","email":"frank.chih@luxnetcorp.com.tw","address":"320 桃園市中壢區合江路6號","files":["20261113_071907810_iOS.heic","20261113_071913649_iOS.heic"]},{"industryId":"11","industry":"十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)","industryFolder":"11_網通與光通訊CPO業","company":"上詮光纖通信 FOCI (3363)","companyFolder":"上詮_3363","name":"游雅芳","enName":"Grace Yu","tier":2,"title":"財務處 處長 (Director, Finance Division)","phone":"03-577-0099 #126","mobile":"","fax":"03-579-9153","email":"grace.yu@foci-cpo.com","address":"300091 新竹市科學園區展業二路18號","files":["20261113_072003969_iOS.heic","20261113_072009283_iOS.heic"]}]; batch6Contacts.forEach(item => { const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name && c.email === item.email); if (!exists) { cardsData.push(item); } });
  
  // Recalculate KPIs dynamically
  const totalIndustries = typeof INDUSTRIES !== "undefined" ? INDUSTRIES.length : 9;
  const totalCompanies = new Set(cardsData.map(c => c.industryFolder + "/" + c.companyFolder)).size;
  const totalContacts = cardsData.length;
  const totalPhotos = cardsData.reduce((acc, c) => acc + (c.files ? c.files.length : 0), 0);

  const elInd = document.getElementById("kpiIndustries");
  const elComp = document.getElementById("kpiCompanies");
  const elCont = document.getElementById("kpiContacts");
  const elPhot = document.getElementById("kpiPhotos");
  if (elInd) elInd.textContent = String(totalIndustries);
  if (elComp) elComp.textContent = String(totalCompanies);
  if (elCont) elCont.textContent = String(totalContacts);
  if (elPhot) elPhot.textContent = String(totalPhotos);

  const sub = document.querySelector(".hero-subtitle");
  if (sub) {
    sub.innerHTML = `依「產業別 ▸ 公司別 ▸ 職階高低（Tier 1 決策層至 Tier 5 工程師／研究員）」結構化歸檔 · 涵蓋 ${totalIndustries} 大產業類別 · ${totalCompanies} 家企業與金融機構 · ${totalContacts} 位真實聯絡人（共 ${totalPhotos} 張名片照片）`;
  }
  const foot = document.querySelector(".footer-note");
  if (foot) {
    foot.textContent = `資料來源：OneDrive「名片集」資料夾（共 ${totalPhotos} 張 .heic 照片已全數歸檔至 01～09 產業別／${totalCompanies} 家公司子資料夾；00_待整理_新上傳名片 已清空）`;
  }

  if (typeof initFilters === "function") initFilters();
  if (typeof renderDirectory === "function") renderDirectory();
})();



// === Batch 7 Update (20261116_* : 112 .heic files, 33 companies, 66 new contacts + 1 updated) ===
(function applyBatch7() {
  if (typeof INDUSTRIES !== "undefined") {
    const newInds = [
      { id: "12", name: "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)", folder: "12_AI伺服器與系統代工及工業電腦業" },
      { id: "13", name: "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)", folder: "13_晶圓代工與光電面板業" },
      { id: "14", name: "十四、生技光學與航運其他產業 (Optics, Aviation & Others)", folder: "14_生技光學與航運其他業" }
    ];
    newInds.forEach(ni => {
      if (!INDUSTRIES.some(i => i.id === ni.id)) INDUSTRIES.push(ni);
    });
  }

  if (typeof cardsData === "undefined") return;

  const extraGraceFiles = ["20261116_083219995_iOS.heic", "20261116_083228327_iOS.heic"];
  const grace = cardsData.find(c => c.companyFolder === "上詮_3363" && c.name === "游雅芳");
  if (grace) {
    extraGraceFiles.forEach(f => {
      if (!grace.files.includes(f)) grace.files.push(f);
    });
    grace.title = "發言人／財務長 (Acting Chief IR / CFO)";
    grace.phone = "+886-3-5770099 #116";
    grace.email = "ir@foci-cpo.com";
  }

  const batch7Contacts = [
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "翔緯光電 Shyawei",
    "companyFolder": "翔緯光電_Shyawei",
    "name": "鄭昆賢",
    "enName": "Jackson",
    "tier": 1,
    "title": "總經理 (General Manager)",
    "phone": "+886-3-4608963",
    "mobile": "",
    "fax": "+886-3-4608993",
    "email": "jackson@wisforce.com.tw",
    "address": "桃園市平鎮區金陵路四段477號1樓",
    "files": [
      "20261116_082103572_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "光焱科技 Enlitech (7728)",
    "companyFolder": "光焱科技_7728",
    "name": "廖清霖",
    "enName": "Evan Liao",
    "tier": 2,
    "title": "發言人／總經理特助 (Spokesperson / Special Assistant)",
    "phone": "+886-7-6955669 #504",
    "mobile": "+886-911-552-889",
    "fax": "",
    "email": "gmo006@enli.com.tw",
    "address": "82151 高雄市路竹區路科五路96號1F",
    "files": [
      "20261116_082117764_iOS.heic",
      "20261116_082122076_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "皮托科技 Pitotech",
    "companyFolder": "皮托科技_Pitotech",
    "name": "黃怡禎",
    "enName": "Annie Huang",
    "tier": 2,
    "title": "營運整合處 處長",
    "phone": "04-7364000 #222",
    "mobile": "",
    "fax": "04-7364015",
    "email": "pitotech@mail.pitotech.com.tw",
    "address": "500013 彰化市金馬路二段519號12樓",
    "files": [
      "20261116_082146064_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "家碩科技 Gudeng Equipment (6953)",
    "companyFolder": "家碩科技_6953",
    "name": "石惠文",
    "enName": "Karen Shih",
    "tier": 3,
    "title": "財務行政處 經理 (Manager, Finance & Admin Dept.)",
    "phone": "03-550-6279",
    "mobile": "0975-316-953",
    "fax": "03-550-6277",
    "email": "Karen.Shih@gdauto.com.tw",
    "address": "302052 新竹縣竹北市嘉豐11路一段117號",
    "files": [
      "20261116_082209918_iOS.heic",
      "20261116_082217582_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "家登精密 Gudeng Precision (3680)",
    "companyFolder": "家登精密_3680",
    "name": "賴柏安",
    "enName": "Carson Lai",
    "tier": 1,
    "title": "財會投控管理處 財務長 (CFO)",
    "phone": "+886-2-2268-9141 #1537",
    "mobile": "+886-910-689-063",
    "fax": "+886-2-2269-1943",
    "email": "Carson.Lai@gudeng.com",
    "address": "23678 新北市土城區中央路四段2號9樓",
    "files": [
      "20261116_082225529_iOS.heic",
      "20261116_082229996_iOS.heic",
      "20261215_061929159_iOS.heic",
      "20261215_061934603_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "一元素科技 E-Elements",
    "companyFolder": "一元素科技_EElements",
    "name": "詹順任",
    "enName": "Adam Chan",
    "tier": 1,
    "title": "營運長 (Chief Operating Officer)",
    "phone": "886-2-2791-8139",
    "mobile": "886-932-851-666",
    "fax": "886-2-2792-6942",
    "email": "adam.chan@e-elements.com.tw",
    "address": "114 台北市內湖區瑞光路76巷61號5樓",
    "files": [
      "20261116_082503783_iOS.heic",
      "20261116_082511517_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "博磊科技 Vactronics (6742)",
    "companyFolder": "博磊科技_6742",
    "name": "Sam Hsiao",
    "enName": "Sam Hsiao",
    "tier": 2,
    "title": "代理發言人 (Substitute Spokesman)",
    "phone": "886-37-586396 #369",
    "mobile": "886-966-656742",
    "fax": "886-37-586400",
    "email": "samhsiao@vactronics.com.tw",
    "address": "350 苗栗縣竹南鎮和興路330號",
    "files": [
      "20261116_083045837_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "志聖工業 C SUN (2467)",
    "companyFolder": "志聖工業_2467",
    "name": "吳晏城",
    "enName": "Jamie Wu",
    "tier": 2,
    "title": "協理／發言人 (Director / Spokesperson)",
    "phone": "+886-2-26010700 #14729",
    "mobile": "0921-317031",
    "fax": "",
    "email": "jamie@csun.com.tw",
    "address": "244 新北市林口區文化二路一段266號7樓之1",
    "files": [
      "20261116_083205059_iOS.heic",
      "20261116_083210603_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "新應材 AEMC (4749)",
    "companyFolder": "新應材_4749",
    "name": "詹文雄",
    "enName": "Vincent Chan",
    "tier": 1,
    "title": "董事長 (Chairman)",
    "phone": "+886-3-4072100",
    "mobile": "",
    "fax": "03-4072198",
    "email": "vincent.chan@aemc.com.tw",
    "address": "325 桃園市龍潭區渴望園區新和路455號",
    "files": [
      "20261116_083852520_iOS.heic",
      "20261116_083858092_iOS.heic"
    ]
  },
  {
    "industryId": "04",
    "industry": "四、半導體與電子檢測及製程設備業",
    "industryFolder": "04_半導體與電子檢測及製程設備業",
    "company": "新應材 AEMC (4749)",
    "companyFolder": "新應材_4749",
    "name": "呂韶文",
    "enName": "Sharen Lu",
    "tier": 2,
    "title": "行政管理處暨資訊處 發言人／處長 (Spokesman / Director)",
    "phone": "+886-3-4072100 #3500",
    "mobile": "0972-128654",
    "fax": "03-4072198",
    "email": "sharen.lu@aemc.com.tw",
    "address": "325 桃園市龍潭區渴望園區新和路455號",
    "files": [
      "20261116_083840670_iOS.heic",
      "20261116_083845760_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "佳必琪 Jess-Link (6197)",
    "companyFolder": "佳必琪_6197",
    "name": "江衍坤",
    "enName": "YK Chiang",
    "tier": 3,
    "title": "DNT Datacenter Networking Telecom 經理 (Manager)",
    "phone": "886-2-8227-1658 #8315",
    "mobile": "886-965-010-857",
    "fax": "886-2-8227-1635",
    "email": "yenkun_chiang@jpcco.com",
    "address": "235 新北市中和區建一路176號9樓",
    "files": [
      "20261116_082136435_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "時碩工業 Global Tek (4566)",
    "companyFolder": "時碩工業_4566",
    "name": "蔡琇如",
    "enName": "Sharon Tsai",
    "tier": 2,
    "title": "董事長室 特別助理 (Special Assistant, Chairman Office)",
    "phone": "02-2696-3988 #3010",
    "mobile": "",
    "fax": "02-2696-3989",
    "email": "sharon_tsai@globaltek.com.tw",
    "address": "221 新北市汐止區新台五路一段94號15樓C棟",
    "files": [
      "20261116_082237197_iOS.heic",
      "20261116_082241996_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "健策精密 Jentech (3653)",
    "companyFolder": "健策精密_3653",
    "name": "郭逢春",
    "enName": "Alex Kuo",
    "tier": 2,
    "title": "行政管理中心 副總經理 (VP, Administration Center)",
    "phone": "03-2115678 #6208",
    "mobile": "",
    "fax": "03-2115689",
    "email": "alexkuo@jentech.com.tw",
    "address": "桃園市龜山區華亞科技園區科技一路40號",
    "files": [
      "20261116_082256380_iOS.heic",
      "20261116_082301332_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "力致科技 Forcecon (3483)",
    "companyFolder": "力致科技_3483",
    "name": "連春源",
    "enName": "Oliver C.Y. Lien",
    "tier": 1,
    "title": "總經理 (General Manager)",
    "phone": "02-8221-3136 #100",
    "mobile": "0970-067-133",
    "fax": "02-8221-1623",
    "email": "Oliver_lien@forcecon.com",
    "address": "302006 新竹縣竹北市新泰路31號2F",
    "files": [
      "20261116_082338902_iOS.heic",
      "20261116_082344562_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "力致科技 Forcecon (3483)",
    "companyFolder": "力致科技_3483",
    "name": "鄒金華",
    "enName": "Ivan Tsou",
    "tier": 3,
    "title": "海外業務處 專案管理師 (Project Manager, Overseas Sales)",
    "phone": "02-8221-3136 #120",
    "mobile": "0926-831-639",
    "fax": "02-8221-1623",
    "email": "ivan_tsou@forcecon.com",
    "address": "302006 新竹縣竹北市新泰路31號2F",
    "files": [
      "20261116_082321004_iOS.heic",
      "20261116_082328273_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "奇鋐科技 AVC (3017)",
    "companyFolder": "奇鋐科技_3017",
    "name": "陳易成",
    "enName": "Allen Chen",
    "tier": 1,
    "title": "董事兼發言人 (Director & Spokesman)",
    "phone": "07-815-7612 / 02-2299-6930",
    "mobile": "",
    "fax": "02-2298-2606",
    "email": "allen_chen@avc.co",
    "address": "24892 新北市新莊區五權二路24號7樓-3",
    "files": [
      "20261116_082410888_iOS.heic",
      "20261116_082416753_iOS.heic"
    ]
  },
  {
    "industryId": "05",
    "industry": "五、電子零組件與被動元件業",
    "industryFolder": "05_電子零組件與被動元件業",
    "company": "奇鋐科技 AVC (3017)",
    "companyFolder": "奇鋐科技_3017",
    "name": "郭惠英",
    "enName": "Patty Kuo",
    "tier": 2,
    "title": "營運稽核處 處長 (Head of Group Auditing Div.)",
    "phone": "02-2299-6930 #7210",
    "mobile": "",
    "fax": "02-2298-2606",
    "email": "patty_kuo@avc.co",
    "address": "248022 新北市新莊區五權二路24號7樓-3",
    "files": [
      "20261116_082357708_iOS.heic",
      "20261116_082403142_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "吳雅婷",
    "enName": "Avril Wu",
    "tier": 2,
    "title": "記憶體儲存事業處 資深研究協理 (Senior Research Director)",
    "phone": "+886-2-89786488 #951",
    "mobile": "+886-911-211-222",
    "fax": "",
    "email": "avrilwu@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083426182_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "邱宇彬",
    "enName": "Eric Chiou",
    "tier": 2,
    "title": "光電事業處 研究副總 (Research VP, Display Div.)",
    "phone": "+886-2-89786488 #920",
    "mobile": "+886-922-920-056",
    "fax": "",
    "email": "ericchiou@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083448868_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "儲于超",
    "enName": "Roger Chu",
    "tier": 2,
    "title": "綠能事業處 研究副總 (Research VP, Green Energy Div.)",
    "phone": "+886-2-89786488 #910",
    "mobile": "+886-922-961-522",
    "fax": "",
    "email": "rogerchu@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083456297_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "龔明德",
    "enName": "Frank Kung",
    "tier": 4,
    "title": "半導體研究處 資深分析師 (Senior Analyst)",
    "phone": "+886-2-89786488 #962",
    "mobile": "+886-922-390-721",
    "fax": "+886-2-77026898",
    "email": "frankkung@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083406430_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "路淑萱",
    "enName": "Ruby Lu",
    "tier": 4,
    "title": "光電暨顯示器研究處 研究副理 (Assistant Research Manager)",
    "phone": "+886-2-89786488 #928",
    "mobile": "+886-909-559-004",
    "fax": "+886-2-77026898",
    "email": "rubylu@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_082948613_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "汝合媛",
    "enName": "Caron Ju",
    "tier": 5,
    "title": "半導體研究處 分析師 (Analyst)",
    "phone": "+886-2-89786488 #954",
    "mobile": "+886-988-755-054",
    "fax": "+886-2-77026898",
    "email": "caronju@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083007264_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "王豫琪",
    "enName": "Ellie Wang",
    "tier": 5,
    "title": "半導體研究處 分析師 (Analyst)",
    "phone": "+886-2-89786488 #938",
    "mobile": "",
    "fax": "+886-2-77026898",
    "email": "elliewang@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083014138_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "邱珮雯",
    "enName": "Fion Chiu",
    "tier": 5,
    "title": "半導體研究處 分析師 (Analyst)",
    "phone": "+886-2-89786488 #957",
    "mobile": "+886-911-088-750",
    "fax": "+886-2-77026898",
    "email": "fionchiu@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083354852_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "許家源",
    "enName": "Tom Hsu",
    "tier": 5,
    "title": "半導體研究處 分析師 (Analyst)",
    "phone": "+886-2-89786488 #954",
    "mobile": "+886-928-395-456",
    "fax": "+886-2-77026898",
    "email": "tomhsu@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083416056_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "蔡旻臻",
    "enName": "Maggie Tsai",
    "tier": 5,
    "title": "業務處 業務專員 (Sales)",
    "phone": "+886-2-89786488 #820",
    "mobile": "+886-955-635-882",
    "fax": "+886-2-25168180",
    "email": "maggietsai@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_082959558_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "林逸豪",
    "enName": "Deric Lin",
    "tier": 5,
    "title": "業務開發中心 業務 (Sales)",
    "phone": "+886-2-89786488 #825",
    "mobile": "+886-926-239-116",
    "fax": "+886-2-77026898",
    "email": "yhlin@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083343085_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "集邦科技 TrendForce",
    "companyFolder": "集邦科技_TrendForce",
    "name": "張貿庭",
    "enName": "Eric Chang",
    "tier": 5,
    "title": "業務處 業務 (Sales)",
    "phone": "+886-2-89786488 #822",
    "mobile": "+886-968-688-991",
    "fax": "+886-2-25168180",
    "email": "eric.chang@trendforce.com",
    "address": "104 台北市中山區南京東路三段68號11樓",
    "files": [
      "20261116_083440304_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "台灣經濟研究院 TIER",
    "companyFolder": "台灣經濟研究院_TIER",
    "name": "孫明德 博士",
    "enName": "Gordon Sun, Ph.D.",
    "tier": 2,
    "title": "景氣預測中心 主任 (Director, Macroeconomic Forecasting)",
    "phone": "02-2586-5000 #222",
    "mobile": "",
    "fax": "02-2586-0997",
    "email": "d15594@tier.org.tw",
    "address": "10461 台北市中山區德惠街16-8號7樓",
    "files": [
      "20261116_083022884_iOS.heic",
      "20261116_083028380_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "台灣經濟研究院 TIER",
    "companyFolder": "台灣經濟研究院_TIER",
    "name": "邱昱芳",
    "enName": "Shih-Fang Chiu",
    "tier": 4,
    "title": "產經資料庫 副研究員／資深分析師",
    "phone": "02-2586-5000 #471",
    "mobile": "",
    "fax": "02-2593-5543",
    "email": "d18595@tier.org.tw",
    "address": "104230 台北市中山區德惠街16-8號7樓",
    "files": [
      "20261116_083053817_iOS.heic",
      "20261116_083059721_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "資策會 MIC (III)",
    "companyFolder": "資策會MIC_III",
    "name": "郭思偉",
    "enName": "Danny Kuo",
    "tier": 5,
    "title": "產業情報研究所 軟體產業研究中心 產業分析師",
    "phone": "+886-2-6631-1309",
    "mobile": "+886-922-121-331",
    "fax": "+886-2-2732-1353",
    "email": "dannykuo@iii.org.tw",
    "address": "",
    "files": [
      "20261116_083039166_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "許世玄 博士",
    "enName": "Shyh-Shyuan Sheu, Ph.D.",
    "tier": 2,
    "title": "電光系統所 半導體晶片與設計組 副組長",
    "phone": "03-591-2097",
    "mobile": "",
    "fax": "03-591-7690",
    "email": "sssheu@itri.org.tw",
    "address": "310401 新竹縣竹東鎮中興路四段195號11館332-1室",
    "files": [
      "20261116_083504071_iOS.heic",
      "20261116_083509905_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "陳光榮",
    "enName": "Glory Chen",
    "tier": 2,
    "title": "電光系統所 顯示與系統整合技術組 副組長",
    "phone": "03-591-3282",
    "mobile": "",
    "fax": "",
    "email": "CKJ@itri.org.tw",
    "address": "31057 新竹縣竹東鎮中興路四段195號15館2樓227室",
    "files": [
      "20261116_083559631_iOS.heic",
      "20261116_083604631_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "陳昌昇 博士",
    "enName": "Chang-Sheng Chen, Ph.D.",
    "tier": 3,
    "title": "電光系統所 毫米波晶片與系統設計部 經理",
    "phone": "03-591-3312 / 03-591-3927",
    "mobile": "",
    "fax": "03-591-7690",
    "email": "aliceflute@itri.org.tw",
    "address": "310401 新竹縣竹東鎮中興路四段195號11館3樓317室",
    "files": [
      "20261116_083532006_iOS.heic",
      "20261116_083540796_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "李力恆 博士",
    "enName": "Li-Heng Lee, Ph.D.",
    "tier": 4,
    "title": "電光系統所 半導體晶片與設計組 正工程師",
    "phone": "03-591-7045",
    "mobile": "",
    "fax": "",
    "email": "lihenglee@itri.org.tw",
    "address": "310401 新竹縣竹東鎮中興路四段195號11館3樓34室",
    "files": [
      "20261116_083517400_iOS.heic",
      "20261116_083525681_iOS.heic"
    ]
  },
  {
    "industryId": "08",
    "industry": "八、科技產業研究與市場智庫",
    "industryFolder": "08_科技產業研究與市場智庫",
    "company": "工業技術研究院 ITRI",
    "companyFolder": "工研院_ITRI",
    "name": "陳梅鈴",
    "enName": "Chen MeiLing",
    "tier": 5,
    "title": "產科國際所 電子與系統研究組 研究員",
    "phone": "03-591-4441",
    "mobile": "",
    "fax": "",
    "email": "chenmeiling@itri.org.tw",
    "address": "31057 新竹縣竹東鎮中興路四段195號10館303室",
    "files": [
      "20261116_083610957_iOS.heic",
      "20261116_083615610_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "全新光電 VPEC (2455)",
    "companyFolder": "全新光電_2455",
    "name": "蔣志青",
    "enName": "Chris Chiang",
    "tier": 2,
    "title": "財務處 處長／發言人 (Director / Spokesperson)",
    "phone": "03-4192969 #706",
    "mobile": "",
    "fax": "03-4192979",
    "email": "chris@vpec.com.tw",
    "address": "324 桃園市平鎮區工業一路16號",
    "files": [
      "20261116_082813103_iOS.heic",
      "20261116_082821337_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "上詮光纖通信 FOCI (3363)",
    "companyFolder": "上詮_3363",
    "name": "胡頂達",
    "enName": "D.D. Hu",
    "tier": 1,
    "title": "總經理 (President)",
    "phone": "+886-3-5770099",
    "mobile": "",
    "fax": "+886-3-5799153",
    "email": "ddhu@mailsrv.foci.com.tw",
    "address": "300091 新竹市科學園區展業二路18號",
    "files": [
      "20261116_083238086_iOS.heic",
      "20261116_083244049_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "台灣奈微光科技 N&M",
    "companyFolder": "台灣奈微光_NM",
    "name": "林清富 博士",
    "enName": "CF Lin, Ph.D.",
    "tier": 1,
    "title": "董事／共同創辦人、技術長、台大特聘教授",
    "phone": "02-8792-8886",
    "mobile": "0963-590800 / +886-988-872692",
    "fax": "02-8792-8832",
    "email": "cflin@nmirp.com",
    "address": "114057 台北市內湖區行善路355號9樓",
    "files": [
      "20261116_083311887_iOS.heic",
      "20261116_083332416_iOS.heic",
      "20261215_061044312_iOS.heic",
      "20261215_061050429_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "合聖科技 AuthenX",
    "companyFolder": "合聖科技_AuthenX",
    "name": "伍茂仁 博士",
    "enName": "Paul Wu, Ph.D.",
    "tier": 1,
    "title": "總經理 (General Manager)",
    "phone": "+886-3-6027416",
    "mobile": "+886-930-819-198",
    "fax": "",
    "email": "PaulWu@AuthenXinc.com",
    "address": "302052 新竹縣竹北市復興三路二段168號19樓之2",
    "files": [
      "20261116_083151999_iOS.heic",
      "20261116_083157257_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "合聖科技 AuthenX",
    "companyFolder": "合聖科技_AuthenX",
    "name": "張正陽 博士",
    "enName": "David Chang, Ph.D.",
    "tier": 1,
    "title": "技術長 (CTO)",
    "phone": "+886-3-6027416",
    "mobile": "+886-953-147-710",
    "fax": "",
    "email": "DChang@AuthenXinc.com",
    "address": "302052 新竹縣竹北市復興三路二段168號19樓之2",
    "files": [
      "20261116_083124106_iOS.heic",
      "20261116_083129894_iOS.heic"
    ]
  },
  {
    "industryId": "11",
    "industry": "十一、網通與光通訊 CPO 產業 (Networking & Optical/CPO)",
    "industryFolder": "11_網通與光通訊CPO業",
    "company": "合聖科技 AuthenX",
    "companyFolder": "合聖科技_AuthenX",
    "name": "詹玉霞",
    "enName": "Anne Chan",
    "tier": 2,
    "title": "財務處長 (Director)",
    "phone": "+886-3-6027416 #3002",
    "mobile": "+886-952-120-333",
    "fax": "",
    "email": "AnneChan@AuthenXinc.com",
    "address": "302052 新竹縣竹北市復興三路二段168號19樓之2",
    "files": [
      "20261116_083109496_iOS.heic",
      "20261116_083114883_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "鴻海精密 FOXCONN (2317)",
    "companyFolder": "鴻海精密_2317",
    "name": "巫俊毅",
    "enName": "James Wu",
    "tier": 2,
    "title": "董事長辦公室 企業溝通 特別助理",
    "phone": "+886-2-2268-3466 #510-10001",
    "mobile": "",
    "fax": "",
    "email": "james.jy.wu@foxconn.com",
    "address": "23678 新北市土城區自由街2號",
    "files": [
      "20261116_083741207_iOS.heic",
      "20261116_083746491_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "鴻海精密 FOXCONN (2317)",
    "companyFolder": "鴻海精密_2317",
    "name": "方文妍",
    "enName": "Kristen Fang",
    "tier": 3,
    "title": "董事長辦公室 投資人關係 經理",
    "phone": "+886-2-2268-3466 #510-10000",
    "mobile": "",
    "fax": "",
    "email": "kristen.wy.fang@foxconn.com",
    "address": "23678 新北市土城區自由街2號",
    "files": [
      "20261116_083806648_iOS.heic",
      "20261116_083811404_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "鴻海精密 FOXCONN (2317)",
    "companyFolder": "鴻海精密_2317",
    "name": "陳慧芸",
    "enName": "Harriet Chen",
    "tier": 4,
    "title": "董事長辦公室 投資人關係 資深專員",
    "phone": "+886-2-2268-3466 #510-10009",
    "mobile": "",
    "fax": "",
    "email": "harriet.hy.chen@foxconn.com",
    "address": "23678 新北市土城區自由街2號",
    "files": [
      "20261116_083754532_iOS.heic",
      "20261116_083759196_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "研華科技 Advantech (2395)",
    "companyFolder": "研華_2395",
    "name": "廖胤翔",
    "enName": "Grace Liao",
    "tier": 3,
    "title": "董事長室 投資關係資深經理 (Senior Manager IR)",
    "phone": "02-7732-3399 #7473",
    "mobile": "",
    "fax": "02-2794-7303",
    "email": "Graceyh.Liao@advantech.com.tw",
    "address": "114519 台北市內湖區瑞光路26巷20弄1號",
    "files": [
      "20261116_082448479_iOS.heic",
      "20261116_082455003_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "研華科技 Advantech (2395)",
    "companyFolder": "研華_2395",
    "name": "葉佳儀",
    "enName": "Ariel Yeh",
    "tier": 4,
    "title": "董事長室 投資人關係高級管理師 (IR Senior Specialist)",
    "phone": "02-7732-3399 #7030",
    "mobile": "",
    "fax": "02-2794-7303",
    "email": "Ariel.Yeh@advantech.com.tw",
    "address": "114519 台北市內湖區瑞光路26巷20弄1號",
    "files": [
      "20261116_082428679_iOS.heic",
      "20261116_082436388_iOS.heic"
    ]
  },
  {
    "industryId": "12",
    "industry": "十二、AI 伺服器、系統代工與工業電腦業 (AI Server & IPC)",
    "industryFolder": "12_AI伺服器與系統代工及工業電腦業",
    "company": "安提國際 Aetina",
    "companyFolder": "安提國際_Aetina",
    "name": "Julia Tzou",
    "enName": "Julia Tzou",
    "tier": 3,
    "title": "Regional Sales Manager",
    "phone": "+886-935-643558",
    "mobile": "+886-935-643558",
    "fax": "+886-2-7746-1102",
    "email": "julia_tzou@aetina.com",
    "address": "221 新北市汐止區大同路一段237號2F-1",
    "files": [
      "20261116_082627699_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "台積電 TSMC (2330)",
    "companyFolder": "台積電_2330",
    "name": "蘇志凱",
    "enName": "Jeffrey Su",
    "tier": 2,
    "title": "法人關係處 處長 (Director, IR Division)",
    "phone": "03-5636688 #7122089",
    "mobile": "",
    "fax": "",
    "email": "jeff_su@tsmc.com",
    "address": "300096 新竹科學園區力行六路8號",
    "files": [
      "20261116_083820119_iOS.heic",
      "20261116_083825015_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "世界先進 VIS (5347)",
    "companyFolder": "世界先進_5347",
    "name": "黃惠蘭",
    "enName": "Amanda Huang",
    "tier": 1,
    "title": "財務副總經理暨財務長 (VP of Finance & CFO)",
    "phone": "03-5770355 #1002",
    "mobile": "",
    "fax": "03-5777102",
    "email": "hlhuangn@vis.com.tw",
    "address": "30077 新竹科學園區園區三路123號",
    "files": [
      "20261116_082859418_iOS.heic",
      "20261116_082905203_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "世界先進 VIS (5347)",
    "companyFolder": "世界先進_5347",
    "name": "劉貞芸",
    "enName": "Janey Liu",
    "tier": 3,
    "title": "法人投資關係部 部經理 (Department Manager, IR)",
    "phone": "03-5770355 #1421",
    "mobile": "",
    "fax": "03-5788572",
    "email": "cyliuc@vis.com.tw",
    "address": "300096 新竹科學園區園區三路123號",
    "files": [
      "20261116_082846296_iOS.heic",
      "20261116_082853140_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "世界先進 VIS (5347)",
    "companyFolder": "世界先進_5347",
    "name": "傅國祺",
    "enName": "Colin Fu",
    "tier": 4,
    "title": "法人投資關係部 主任管理師 (Principal Administrator, IR)",
    "phone": "03-5770355 #1425",
    "mobile": "",
    "fax": "03-5788572",
    "email": "kcfua@vis.com.tw",
    "address": "300096 新竹科學園區園區三路123號",
    "files": [
      "20261116_082831164_iOS.heic",
      "20261116_082837543_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "友達光電 AUO (2409)",
    "companyFolder": "友達光電_2409",
    "name": "蘇厚合",
    "enName": "Jerry Su",
    "tier": 2,
    "title": "投資人關係室 資深處長 (Senior Director, IR Office)",
    "phone": "+886-3-500-8800 #502100",
    "mobile": "",
    "fax": "",
    "email": "Jerry.Su@auo.com",
    "address": "300091 新竹市東區工業東三路1號",
    "files": [
      "20261116_083700654_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "友達光電 AUO (2409)",
    "companyFolder": "友達光電_2409",
    "name": "趙銘慧",
    "enName": "Julia MH Chao",
    "tier": 3,
    "title": "財務規劃處 法人關係部 經理 (Senior Manager, IR)",
    "phone": "03-500-8800 #3771",
    "mobile": "",
    "fax": "",
    "email": "Julia.MH.Chao@auo.com",
    "address": "30078 新竹市東區科學園區力行二路1號",
    "files": [
      "20261116_083649158_iOS.heic",
      "20261116_083654274_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "友達光電 AUO (2409)",
    "companyFolder": "友達光電_2409",
    "name": "楊雯葳",
    "enName": "Carina Yang",
    "tier": 4,
    "title": "財務規劃處 法人關係部 高級管理師 (Senior Specialist, IR)",
    "phone": "03-500-8800 #501442",
    "mobile": "",
    "fax": "",
    "email": "Carina.Yang@auo.com",
    "address": "30078 新竹市東區科學園區力行二路1號",
    "files": [
      "20261116_083635070_iOS.heic",
      "20261116_083642410_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "元太科技 E Ink (8069)",
    "companyFolder": "元太科技_8069",
    "name": "陳樂群",
    "enName": "Lloyd Chen",
    "tier": 1,
    "title": "董事長室-財控中心 財務長 (CFO)",
    "phone": "03-564-3200",
    "mobile": "",
    "fax": "",
    "email": "lloyd.chen@eink.com",
    "address": "300 新竹市科學園區力行一路3號",
    "files": [
      "20261116_082734391_iOS.heic",
      "20261116_082740332_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "元太科技 E Ink (8069)",
    "companyFolder": "元太科技_8069",
    "name": "鄭又哲",
    "enName": "Yu Che Cheng",
    "tier": 4,
    "title": "財務處-專案部 (Finance Div. - Project Dept.)",
    "phone": "03-396-0800 #13210",
    "mobile": "",
    "fax": "",
    "email": "yuche.cheng@eink.com",
    "address": "333 桃園市龜山區華亞二路199號",
    "files": [
      "20261116_082753564_iOS.heic",
      "20261116_082759982_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "富采投控 Ennostar (3714)",
    "companyFolder": "富采投控_3714",
    "name": "張博儀",
    "enName": "BY Chang",
    "tier": 2,
    "title": "財會暨風險管理室 副總經理 (Vice President)",
    "phone": "+886-3-567-9000 #339100",
    "mobile": "",
    "fax": "+886-3-577-9900",
    "email": "BY_Chang@Ennostar.com",
    "address": "300 新竹市公道五路三段1號7樓之5",
    "files": [
      "20261116_082654946_iOS.heic",
      "20261116_082701826_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "富采投控 Ennostar (3714)",
    "companyFolder": "富采投控_3714",
    "name": "曾家煒",
    "enName": "Damon Tzeng",
    "tier": 3,
    "title": "財會暨風險管理室 經理 (Manager)",
    "phone": "+886-3-567-9000 #339104",
    "mobile": "",
    "fax": "+886-3-577-9900",
    "email": "Damon_Tzeng@Ennostar.com",
    "address": "300 新竹市公道五路三段1號7樓之5",
    "files": [
      "20261116_082714802_iOS.heic",
      "20261116_082720986_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "明基材料 BenQ Materials (8215)",
    "companyFolder": "明基材料_8215",
    "name": "張慧君",
    "enName": "Jean Chang",
    "tier": 3,
    "title": "財務處 財務長特別助理 (Executive Assistant to CFO)",
    "phone": "03-374-8800 #2806",
    "mobile": "0988-125700",
    "fax": "03-361-9900",
    "email": "Jean.Chang@BenQMaterials.com",
    "address": "333403 桃園市龜山區建國東路29號",
    "files": [
      "20261116_083730656_iOS.heic",
      "20261116_083734433_iOS.heic"
    ]
  },
  {
    "industryId": "13",
    "industry": "十三、晶圓代工、面板與光電顯示業 (Foundry & Optoelectronics)",
    "industryFolder": "13_晶圓代工與光電面板業",
    "company": "聚積科技 Macroblock (3527)",
    "companyFolder": "聚積科技_3527",
    "name": "黃炳凱",
    "enName": "Kerry Huang",
    "tier": 2,
    "title": "技術市場處 副處長 (Deputy Director, Technical Marketing)",
    "phone": "+886-3-5790068 #3200",
    "mobile": "",
    "fax": "+886-3-5798588",
    "email": "kerry.huang@mblock.com.tw",
    "address": "30072 新竹市埔頂路18號6樓之4",
    "files": [
      "20261116_083709651_iOS.heic",
      "20261116_083715842_iOS.heic"
    ]
  },
  {
    "industryId": "14",
    "industry": "十四、生技光學與航運其他產業 (Optics, Aviation & Others)",
    "industryFolder": "14_生技光學與航運其他業",
    "company": "星宇航空 STARLUX Airlines (2646)",
    "companyFolder": "星宇航空_2646",
    "name": "張芝林",
    "enName": "Eleanor Chang",
    "tier": 2,
    "title": "財務處 協理 (VP, Finance Div.)",
    "phone": "+886-2-2791-1000 #8800",
    "mobile": "",
    "fax": "+886-2-8791-3999",
    "email": "eleanorchang@starlux-airlines.com",
    "address": "114030 台北市內湖區南京東路六段382號",
    "files": [
      "20261116_082607917_iOS.heic",
      "20261116_082613111_iOS.heic"
    ]
  },
  {
    "industryId": "14",
    "industry": "十四、生技光學與航運其他產業 (Optics, Aviation & Others)",
    "industryFolder": "14_生技光學與航運其他業",
    "company": "星宇航空 STARLUX Airlines (2646)",
    "companyFolder": "星宇航空_2646",
    "name": "林欣慧",
    "enName": "Daphne Lin",
    "tier": 3,
    "title": "財務處財務部 經理 (Director, Finance Dept.)",
    "phone": "+886-2-2791-1000 #8806",
    "mobile": "",
    "fax": "+886-2-8791-3999",
    "email": "daphnelin@starlux-airlines.com",
    "address": "114030 台北市內湖區南京東路六段382號",
    "files": [
      "20261116_082538833_iOS.heic",
      "20261116_082543949_iOS.heic"
    ]
  },
  {
    "industryId": "14",
    "industry": "十四、生技光學與航運其他產業 (Optics, Aviation & Others)",
    "industryFolder": "14_生技光學與航運其他業",
    "company": "晶碩光學 Pegavision (6491)",
    "companyFolder": "晶碩光學_6491",
    "name": "郭姵縈",
    "enName": "Kristin Kuo",
    "tier": 4,
    "title": "投資關係 (Investor Relations)",
    "phone": "+886-3-329-8808 #61668",
    "mobile": "",
    "fax": "+886-3-390-0295",
    "email": "KristinKuo@pegavision.com",
    "address": "",
    "files": [
      "20261116_082520418_iOS.heic"
    ]
  }
];
  batch7Contacts.forEach(item => {
    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name);
    if (!exists) {
      cardsData.push(item);
    }
  });

  const totalIndustries = typeof INDUSTRIES !== "undefined" ? INDUSTRIES.length : 14;
  const totalCompanies = new Set(cardsData.map(c => c.industryFolder + "/" + c.companyFolder)).size;
  const totalContacts = cardsData.length;
  const totalPhotos = cardsData.reduce((acc, c) => acc + (c.files ? c.files.length : 0), 0);

  const elInd = document.getElementById("kpiIndustries");
  const elComp = document.getElementById("kpiCompanies");
  const elCont = document.getElementById("kpiContacts");
  const elPhot = document.getElementById("kpiPhotos");
  if (elInd) elInd.textContent = String(totalIndustries);
  if (elComp) elComp.textContent = String(totalCompanies);
  if (elCont) elCont.textContent = String(totalContacts);
  if (elPhot) elPhot.textContent = String(totalPhotos);

  const sub = document.querySelector(".hero-subtitle");
  if (sub) {
    sub.innerHTML = `依「產業別 ▸ 公司別 ▸ 職階高低（Tier 1 決策層至 Tier 5 工程師／研究員）」結構化歸檔 · 涵蓋 ${totalIndustries} 大產業類別 · ${totalCompanies} 家企業與金融機構 · ${totalContacts} 位真實聯絡人（共 ${totalPhotos} 張名片照片）`;
  }
  const foot = document.querySelector(".footer-note");
  if (foot) {
    foot.textContent = `資料來源：OneDrive「名片集」資料夾（共 ${totalPhotos} 張 .heic 照片已全數歸檔至 01～14 產業別／${totalCompanies} 家公司子資料夾；00_待整理_新上傳名片 已清空）`;
  }

  if (typeof initFilters === "function") initFilters();
  if (typeof renderDirectory === "function") renderDirectory();
})();
