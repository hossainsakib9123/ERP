(() => {
  // b/react-shim.js
  var R = window.React;
  var react_shim_default = R;
  var useState = R.useState;
  var useEffect = R.useEffect;
  var useMemo = R.useMemo;
  var useRef = R.useRef;
  var useCallback = R.useCallback;

  // ERP_Portal_live.jsx
  var SvgIcon = ({ className = "w-4 h-4", style, children }) => /* @__PURE__ */ react_shim_default.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      style,
      "aria-hidden": "true"
    },
    children
  );
  var GraduationCap = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M6 12v5c3 3 9 3 12 0v-5" }));
  var CreditCard = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "2", x2: "22", y1: "10", y2: "10" }));
  var FileText = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "14 2 14 8 20 8" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "16", x2: "8", y1: "13", y2: "13" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "16", x2: "8", y1: "17", y2: "17" }));
  var Bus = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "7", cy: "18", r: "2" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M9 18h5" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "16", cy: "18", r: "2" }));
  var ShieldCheck = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "m9 12 2 2 4-4" }));
  var Calendar = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", ry: "2" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "16", x2: "16", y1: "2", y2: "6" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "8", x2: "8", y1: "2", y2: "6" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "3", x2: "21", y1: "10", y2: "10" }));
  var Clock = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "12 6 12 12 16 14" }));
  var MapPin = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "10", r: "3" }));
  var CheckCircle2 = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "m9 12 2 2 4-4" }));
  var AlertCircle = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }));
  var Search = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "11", cy: "11", r: "8" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "m21 21-4.3-4.3" }));
  var Printer = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "6 9 6 2 18 2 18 9" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }), /* @__PURE__ */ react_shim_default.createElement("rect", { width: "12", height: "8", x: "6", y: "14" }));
  var ChevronRight = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "m9 18 6-6-6-6" }));
  var Plus = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M5 12h14M12 5v14" }));
  var Sparkles = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" }));
  var QrCode = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "5", height: "5", x: "3", y: "3", rx: "1" }), /* @__PURE__ */ react_shim_default.createElement("rect", { width: "5", height: "5", x: "16", y: "3", rx: "1" }), /* @__PURE__ */ react_shim_default.createElement("rect", { width: "5", height: "5", x: "3", y: "16", rx: "1" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" }));
  var Award = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "8", r: "6" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" }));
  var Navigation = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("polygon", { points: "3 11 22 2 13 21 11 13 3 11" }));
  var Check = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "20 6 9 17 4 12" }));
  var X = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M18 6 6 18M6 6l12 12" }));
  var Menu = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("line", { x1: "4", x2: "20", y1: "12", y2: "12" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "4", x2: "20", y1: "6", y2: "6" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "4", x2: "20", y1: "18", y2: "18" }));
  var ArrowRight = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M5 12h14M12 5l7 7-7 7" }));
  var Briefcase = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "20", height: "14", x: "2", y: "7", rx: "2", ry: "2" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }));
  var FileCheck2 = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "14 2 14 8 20 8" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "m3 15 2 2 4-4" }));
  var Play = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("polygon", { points: "5 3 19 12 5 21 5 3" }));
  var Pause = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "4", height: "16", x: "6", y: "4" }), /* @__PURE__ */ react_shim_default.createElement("rect", { width: "4", height: "16", x: "14", y: "4" }));
  var Copy = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }));
  var LogIn = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "10 17 15 12 10 7" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "15", x2: "3", y1: "12", y2: "12" }));
  var UserPlus = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "9", cy: "7", r: "4" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "19", x2: "19", y1: "8", y2: "14" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "22", x2: "16", y1: "11", y2: "11" }));
  var LogOut = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "16 17 21 12 16 7" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "21", x2: "9", y1: "12", y2: "12" }));
  var Trophy = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" }));
  var Medal = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M11 12 5.12 2.2M13 12l5.88-9.8M8 7h8" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "17", r: "5" }));
  var Wallet = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M21 12V7H5a2 2 0 0 1 0-4h14v4" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M3 5v14a2 2 0 0 0 2 2h16v-5" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M18 12a2 2 0 0 0 0 4h4v-4Z" }));
  var Landmark = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("line", { x1: "3", x2: "21", y1: "22", y2: "22" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "6", x2: "6", y1: "18", y2: "11" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "10", x2: "10", y1: "18", y2: "11" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "14", x2: "14", y1: "18", y2: "11" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "18", x2: "18", y1: "18", y2: "11" }), /* @__PURE__ */ react_shim_default.createElement("polygon", { points: "12 2 20 7 4 7" }));
  var Receipt = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11" }));
  var CalendarDays = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", ry: "2" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "16", x2: "16", y1: "2", y2: "6" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "8", x2: "8", y1: "2", y2: "6" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "3", x2: "21", y1: "10", y2: "10" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" }));
  var Sliders = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("line", { x1: "4", x2: "4", y1: "21", y2: "14" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "4", x2: "4", y1: "10", y2: "3" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "12", x2: "12", y1: "21", y2: "12" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "12", x2: "12", y1: "8", y2: "3" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "20", x2: "20", y1: "21", y2: "16" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "20", x2: "20", y1: "12", y2: "3" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "2", x2: "6", y1: "14", y2: "14" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "10", x2: "14", y1: "8", y2: "8" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "18", x2: "22", y1: "16", y2: "16" }));
  var Layers = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "2 17 12 22 22 17" }), /* @__PURE__ */ react_shim_default.createElement("polyline", { points: "2 12 12 17 22 12" }));
  var Globe = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ react_shim_default.createElement("line", { x1: "2", x2: "22", y1: "12", y2: "12" }), /* @__PURE__ */ react_shim_default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }));
  var Eye = (p) => /* @__PURE__ */ react_shim_default.createElement(SvgIcon, { ...p }, /* @__PURE__ */ react_shim_default.createElement("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }), /* @__PURE__ */ react_shim_default.createElement("circle", { cx: "12", cy: "12", r: "3" }));
  var SAAS_BASE_DOMAIN = "yourplatform.in";
  var SCHOOL_UNITS = [
    "Grade 6",
    "Grade 7",
    "Grade 8",
    "Grade 9",
    "Grade 10",
    "Grade 11",
    "Grade 12"
  ];
  var COLLEGE_UNITS = [
    "B.Tech CSE - Sem 2",
    "B.Tech CSE - Sem 4",
    "B.Tech ECE - Sem 6",
    "BBA - Sem 2",
    "MBA - Sem 4"
  ];
  function getAcademicTerms(tenantType) {
    const isCollege = tenantType === "college";
    return {
      isCollege,
      defaultUnit: isCollege ? "B.Tech CSE - Sem 4" : "Grade 8",
      unitsList: isCollege ? COLLEGE_UNITS : SCHOOL_UNITS,
      periodLabel: isCollege ? "Lecture Schedule" : "School Periods",
      examLabel: isCollege ? "Mid-Sem & Internal Exams" : "Unit Test Schedules",
      transportLabel: isCollege ? "Campus Shuttle GPS" : "Live Bus Tracker",
      admissionLabel: isCollege ? "University & Degree Admissions" : "School Admissions",
      feeTermPrefix: isCollege ? "Semester Tuition & Lab Fee" : "Term-II Tuition & Smart Lab Fee",
      unitLabel: isCollege ? "Program & Semester" : "Class & Section",
      unitShort: isCollege ? "Semester" : "Class",
      headLabel: isCollege ? "Dean / Director" : "Headmaster / Principal",
      teacherLabel: isCollege ? "Professor" : "Faculty"
    };
  }
  var INITIAL_TENANTS = [
    {
      id: "oakridge_school",
      subdomain: "oakridge",
      name: "Oakridge International Academy",
      shortName: "Oakridge International",
      type: "school",
      // 'school' | 'college'
      tagline: "CBSE Senior Secondary & Smart ERP",
      affiliation: "CBSE Affiliation No. 1730948 \u2022 Kota, Rajasthan",
      city: "Kota, Rajasthan",
      phone: "+91 744-2409800",
      primaryHex: "#1e3a8a",
      accentHex: "#fbbf24",
      upiMerchantVpa: "oakridge.fees@okaxis",
      admissionsVpa: "oakridge.admissions@okaxis",
      razorpayAccountId: "acc_OakridgeCBSE948",
      studentCount: 1450,
      ratePerStudentMonth: 12,
      platformSplitPercent: 1,
      planTier: "Enterprise K-12 White-Label",
      subscriptionStatus: "ACTIVE",
      renewalDate: "31 Mar 2027",
      enabledModules: {
        periods: true,
        fees: true,
        exams: true,
        results: true,
        transport: true,
        careers: true,
        admissions: true
      }
    },
    {
      id: "apex_college",
      subdomain: "apex",
      name: "Apex Institute of Engineering & Management",
      shortName: "Apex Institute",
      type: "college",
      // 'school' | 'college'
      tagline: "AICTE Approved \u2022 B.Tech, BBA & MBA Autonomous Campus",
      affiliation: "Affiliated to Rajasthan Technical University (RTU) \u2022 Code: 412",
      city: "Jaipur / Kota Campus",
      phone: "+91 141-2789400",
      primaryHex: "#0f172a",
      accentHex: "#38bdf8",
      upiMerchantVpa: "apex.universityfees@okicici",
      admissionsVpa: "apex.admissions@okicici",
      razorpayAccountId: "acc_ApexTechRTU412",
      studentCount: 2800,
      ratePerStudentMonth: 12,
      platformSplitPercent: 1.25,
      planTier: "University & Degree College Pro",
      subscriptionStatus: "ACTIVE",
      renewalDate: "30 Jun 2027",
      enabledModules: {
        periods: true,
        fees: true,
        exams: true,
        results: true,
        transport: true,
        careers: true,
        admissions: true
      }
    },
    {
      id: "st_xaviers_school",
      subdomain: "stxaviers",
      name: "St. Xavier's Global Convent School",
      shortName: "St. Xavier's Convent",
      type: "school",
      tagline: "CISCE / ICSE & ISC Senior Secondary Academy",
      affiliation: "CISCE Affiliation No. RJ-084 \u2022 Udaipur, Rajasthan",
      city: "Udaipur, Rajasthan",
      phone: "+91 294-2521900",
      primaryHex: "#065f46",
      accentHex: "#fcd34d",
      upiMerchantVpa: "stxaviers.udaipur@oksbi",
      admissionsVpa: "stxaviers.adm@oksbi",
      razorpayAccountId: "acc_StXaviersICSE084",
      studentCount: 980,
      ratePerStudentMonth: 12,
      platformSplitPercent: 1,
      planTier: "Standard K-12 Cloud SaaS",
      subscriptionStatus: "ACTIVE",
      renewalDate: "15 Apr 2027",
      enabledModules: {
        periods: true,
        fees: true,
        exams: true,
        results: true,
        transport: true,
        careers: true,
        admissions: true
      }
    }
  ];
  function slugifySubdomain(raw) {
    return (raw || "campus").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "campus";
  }
  function detectInitialRoutingContext(tenantsList) {
    if (typeof window === "undefined") {
      return { tenantId: tenantsList[0].id, isClientPitchMode: false, matchedBy: "default" };
    }
    const params = new URLSearchParams(window.location.search);
    const queryTenant = (params.get("tenant") || "").trim().toLowerCase();
    const queryView = (params.get("view") || "").trim().toLowerCase();
    const hostname = (window.location.hostname || "").toLowerCase();
    const subParts = hostname.split(".");
    const hostSub = subParts.length >= 3 && subParts[0] !== "www" && subParts[0] !== "admin" ? subParts[0] : "";
    const matched = tenantsList.find(
      (t) => queryTenant && (t.id.toLowerCase() === queryTenant || t.subdomain.toLowerCase() === queryTenant) || hostSub && (t.subdomain.toLowerCase() === hostSub || t.id.toLowerCase() === hostSub)
    );
    const isClientPitchMode = queryView === "client" || Boolean(hostSub && matched);
    return {
      tenantId: matched ? matched.id : tenantsList[0].id,
      isClientPitchMode,
      matchedBy: queryTenant ? "query" : hostSub ? "subdomain" : "default"
    };
  }
  var getRoleConfig = (terms) => ({
    student_parent: {
      id: "student_parent",
      label: terms.isCollege ? "College Student" : "Student / Parent",
      shortLabel: terms.isCollege ? "Student" : "Student / Parent",
      badgeBg: "bg-sky-100 text-sky-900 border-sky-200",
      accentBg: "bg-sky-700",
      description: terms.isCollege ? "Pay semester & campus shuttle fees online, view your lecture timetable, mid-sem exam schedule, grade card, and live bus GPS." : "Pay school & bus fees online, view your class school periods, unit test schedule, report card, and live bus GPS.",
      allowedTabs: ["home", "notices", "periods", "fees", "exams", "results", "transport"],
      defaultTab: "periods",
      demoIdentifier: terms.isCollege ? "APX-2026-4021" : "OAK-2026-0819",
      demoPasscode: "STD2026",
      placeholderIdentifier: terms.isCollege ? "University Enrollment ID (e.g., APX-2026-4021)" : "Student ID (e.g., OAK-2026-0819) or Registered Mobile"
    },
    teacher: {
      id: "teacher",
      label: terms.isCollege ? "Professor / Faculty" : "Teacher / Faculty",
      shortLabel: terms.isCollege ? "Professor" : "Teacher",
      badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-200",
      accentBg: "bg-emerald-700",
      description: terms.isCollege ? "View your assigned department lectures, mid-sem schedules, publish semester internal marks, and manage timetables." : "View your assigned teaching periods, unit test schedules, publish student results, and manage academic timetables.",
      allowedTabs: ["home", "notices", "periods", "exams", "results", "admin"],
      defaultTab: "periods",
      demoIdentifier: "sunita.verma@oakridge.edu.in",
      demoPasscode: "TCH2026",
      placeholderIdentifier: "Faculty Email (e.g., sunita.verma@oakridge.edu.in)"
    },
    headmaster: {
      id: "headmaster",
      label: terms.isCollege ? "Dean / Director" : "Headmaster / Principal",
      shortLabel: terms.isCollege ? "Dean" : "Headmaster",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-200",
      accentBg: "bg-blue-900",
      description: terms.isCollege ? "Full oversight: All Semesters Lecture Timetables, Mid-Sem Exams, Results, Student & Faculty Shuttles, Fee Ledger, and Control Desk." : "Full oversight: All Classes School Periods, Unit Tests, Results, Student & Staff Buses, Fee Ledger, and Control Desk.",
      allowedTabs: ["home", "notices", "periods", "exams", "results", "transport", "fee-ledger", "platform-billing", "admin"],
      defaultTab: "periods",
      demoIdentifier: "principal@oakridge.edu.in",
      demoPasscode: "HM2026",
      placeholderIdentifier: "Headmaster / Dean Email (principal@oakridge.edu.in)"
    },
    outsider: {
      id: "outsider",
      label: "Outsider / Job Applicant",
      shortLabel: "Outsider",
      badgeBg: "bg-purple-100 text-purple-900 border-purple-200",
      accentBg: "bg-purple-800",
      description: "Explore teaching, professor & staff vacancies, submit job applications, and track your own application status.",
      allowedTabs: ["home", "careers"],
      defaultTab: "careers",
      demoIdentifier: "vikram.joshi@email.com",
      demoPasscode: "OUT2026",
      placeholderIdentifier: "Email Address or Mobile Number"
    },
    admission: {
      id: "admission",
      label: "Admission Applicant",
      shortLabel: "Admission",
      badgeBg: "bg-indigo-100 text-indigo-900 border-indigo-200",
      accentBg: "bg-indigo-800",
      description: "Complete 2027\u201328 admission registration, pay registration fees via UPI, Card, Net Banking, or Wallet, and download your Admit Card.",
      allowedTabs: ["home", "admission_portal"],
      defaultTab: "admission_portal",
      demoIdentifier: "rohan.admission@email.com",
            demoPasscode: "ADM2027",
      placeholderIdentifier: "Registered Email or Mobile Number"
    },
    bus_staff: {
      id: "bus_staff",
      label: terms.isCollege ? "Shuttle / Bus Staff" : "Bus Staff (Driver / Attendant)",
      shortLabel: "Bus Staff",
      badgeBg: "bg-orange-100 text-orange-900 border-orange-200",
      accentBg: "bg-orange-700",
      description: "Start or pause live GPS bus trips, manage assigned route stops, and send delay or breakdown alerts to campus control.",
      allowedTabs: ["home", "notices", "bus_staff_desk", "transport"],
      defaultTab: "bus_staff_desk",
      demoIdentifier: "RJ-20-PA-4512",
      demoPasscode: "BUS2026",
      placeholderIdentifier: "Bus Number (e.g., RJ-20-PA-4512) or Driver Mobile"
    }
  });

  var INITIAL_USERS = [
    {
      id: "USR-STU-01",
      role: "student_parent",
      name: "Diya Nair (Grade 8)",
      studentName: "Diya Nair",
      studentId: "OAK-2026-0819",
      grade: "Grade 8",
      section: "A",
      parentName: "Suresh Nair",
      phone: "+91 98111 45019",
      identifier: "OAK-2026-0819",
      passcode: "STD2026",
      extraInfo: "Grade 8-A \u2022 Roll #19"
    },
    {
      id: "USR-STU-02",
      role: "student_parent",
      name: "Aarav Sharma (Grade 9)",
      studentName: "Aarav Sharma",
      studentId: "OAK-2026-0912",
      grade: "Grade 9",
      section: "A",
      parentName: "Rajesh Sharma",
      phone: "+91 98111 22334",
      identifier: "OAK-2026-0912",
      passcode: "STD2026",
      extraInfo: "Grade 9-A \u2022 Roll #12"
    },
    {
      id: "USR-STU-03",
      role: "student_parent",
      name: "Siddharth Rathore (Grade 11)",
      studentName: "Siddharth Rathore",
      studentId: "OAK-2026-1105",
      grade: "Grade 11",
      section: "A",
      parentName: "Mahendra Rathore",
      phone: "+91 98111 77665",
      identifier: "OAK-2026-1105",
      passcode: "STD2026",
      extraInfo: "Grade 11-A (PCM Science) \u2022 Roll #05"
    },
    {
      id: "USR-STU-04",
      role: "student_parent",
      name: "Ishita Sengupta (Grade 12)",
      studentName: "Ishita Sengupta",
      studentId: "OAK-2026-1208",
      grade: "Grade 12",
      section: "A",
      parentName: "Subhash Sengupta",
      phone: "+91 98111 88990",
      identifier: "OAK-2026-1208",
      passcode: "STD2026",
      extraInfo: "Grade 12-A (Board Senior Secondary) \u2022 Roll #08"
    },
    {
      id: "USR-STU-COL-01",
      role: "student_parent",
      name: "Rohan Deshmukh (B.Tech CSE - Sem 4)",
      studentName: "Rohan Deshmukh",
      studentId: "APX-2026-4021",
      grade: "B.Tech CSE - Sem 4",
      section: "A",
      parentName: "Prakash Deshmukh",
      phone: "+91 98290 55412",
      identifier: "APX-2026-4021",
      passcode: "STD2026",
      extraInfo: "B.Tech CSE Sem 4 \u2022 Enrollment #APX-2026-4021"
    },
    {
      id: "USR-TCH-01",
      role: "teacher",
      name: "Mrs. Sunita Verma",
      email: "sunita.verma@oakridge.edu.in",
      phone: "+91 98112 33445",
      identifier: "sunita.verma@oakridge.edu.in",
      passcode: "TCH2026",
      subjectSpecialty: "Science (Physics)",
      extraInfo: "Senior Science & Physics Faculty \u2022 Emp #TCH-104"
    },
    {
      id: "USR-HM-01",
      role: "headmaster",
      name: "Dr. Raghavendra Kulkarni (Principal / Dean)",
      email: "principal@oakridge.edu.in",
      phone: "+91 98110 00001",
      identifier: "principal@oakridge.edu.in",
      passcode: "HM2026",
      extraInfo: "Headmaster / Campus Director"
    },
       {
      id: "USR-ADM-01",
      role: "admission",
      name: "Rohan Kulkarni (Applicant)",
      email: "rohan.admission@email.com",
      phone: "+91 98290 44120",
      identifier: "rohan.admission@email.com",
      passcode: "ADM2027",
      extraInfo: "2027\u201328 Admission Applicant"
    },
    {
      id: "USR-BUS-01",
      role: "bus_staff",
      name: "Rameshwar Singh (Driver)",
      phone: "+91 98290 11223",
      identifier: "RJ-20-PA-4512",
      passcode: "BUS2026",
      staffType: "Driver",
      busNumber: "RJ-20-PA-4512",
      assignedRouteId: "BUS-01",
      extraInfo: "Driver \u2022 Bus RJ-20-PA-4512 \u2022 Route 01"
    }
  ];
   var SCHOOL_ACHIEVEMENTS = [
    {
      id: "ACH-01",
      badge: "National Academic Rankers 2026",
      metric: "99.4% Aggregate",
      title: "All-India Top 3 Ranking in Senior Secondary & University Honors",
      detail: "42 scholars scored 95%+ in Board & University Examinations with 100/100 in Applied Mathematics & Computer Science.",
      year: "2025\u201326"
    },
    {
      id: "ACH-02",
      badge: "National STEM & Robotics",
      metric: "1st Place Gold",
      title: "National Youth Robotics & AI Olympiad Champions",
      detail: "Autonomous Rover Team won 1st place among 340+ institutions at IIT Delhi Techfest.",
      year: "2026"
    },
    {
      id: "ACH-03",
      badge: "State Athletics & Sports",
      metric: "18 Gold Medals",
      title: "Inter-Campus State Championship Overall Trophy",
      detail: "Undefeated champions in Basketball, Swimming Relay, and Track & Field Athletics.",
      year: "2025\u201326"
    },
    {
      id: "ACH-04",
      badge: "Smart Campus & ISO Certified",
      metric: "5-Star Rated",
      title: "National Best Smart & Sustainable Campus Award",
      detail: "100% solar-powered smart classrooms, AIS-140 GPS-monitored fleet, and ISO 21001 certified pedagogy.",
      year: "2026"
    }
  ];
  var INITIAL_APPLICATIONS = [
    {
      applicationId: "ADM-2026-1042",
      studentName: "Aarav Sharma",
      dob: "2014-05-14",
      gender: "Male",
      applyingGrade: "Grade 6",
      previousSchool: "Little Flower Public School",
      parentName: "Rajesh Sharma",
      parentPhone: "+91 98111 22334",
      parentEmail: "rajesh.sharma@example.com",
      feeAmount: 1500,
      paymentStatus: "PAID",
      upiTransactionId: "UPI609283746512",
      upiApp: "Google Pay",
      examDate: "2026-12-20",
      examTime: "10:00 AM - 12:00 PM",
      examCenter: "Main Academic Block, Room 104",
      rollNumber: "ENT-6042",
      submittedAt: "12 Dec 2026, 04:15 PM"
    },
    {
      applicationId: "ADM-2026-1043",
      studentName: "Ananya Verma",
      dob: "2011-09-22",
      gender: "Female",
      applyingGrade: "Grade 9",
      previousSchool: "St. Xavier High School",
      parentName: "Meera Verma",
      parentPhone: "+91 98220 77889",
      parentEmail: "meera.verma@example.com",
      feeAmount: 1500,
      paymentStatus: "PENDING",
      upiTransactionId: "",
      upiApp: "",
      examDate: "2026-12-20",
      examTime: "10:00 AM - 12:30 PM",
      examCenter: "Senior Wing Hall B",
      rollNumber: "ENT-9043",
      submittedAt: "14 Dec 2026, 11:30 AM"
    }
  ];

  var INITIAL_APPLICATIONS = [
    {
      applicationId: "ADM-2026-1042",
      studentName: "Aarav Sharma",
      dob: "2014-05-14",
      gender: "Male",
      applyingGrade: "Grade 6",
      previousSchool: "Little Flower Public School",
      parentName: "Rajesh Sharma",
      parentPhone: "+91 98111 22334",
      parentEmail: "rajesh.sharma@example.com",
      feeAmount: 1500,
      paymentStatus: "PAID",
      upiTransactionId: "UPI609283746512",
      upiApp: "Google Pay",
      examDate: "2026-12-20",
      examTime: "10:00 AM - 12:00 PM",
      examCenter: "Main Academic Block, Room 104",
      rollNumber: "ENT-6042",
      submittedAt: "12 Dec 2026, 04:15 PM"
    },
    {
      applicationId: "ADM-2026-1043",
      studentName: "Ananya Verma",
      dob: "2011-09-22",
      gender: "Female",
      applyingGrade: "Grade 9",
      previousSchool: "St. Xavier High School",
      parentName: "Meera Verma",
      parentPhone: "+91 98220 77889",
      parentEmail: "meera.verma@example.com",
      feeAmount: 1500,
      paymentStatus: "PENDING",
      upiTransactionId: "",
      upiApp: "",
      examDate: "2026-12-20",
      examTime: "10:00 AM - 12:30 PM",
      examCenter: "Senior Wing Hall B",
      rollNumber: "ENT-9043",
      submittedAt: "14 Dec 2026, 11:30 AM"
    }
  ];

  var SCHOOL_ACHIEVEMENTS = [
    {
      id: "ACH-01",
      badge: "National Academic Rankers 2026",
      metric: "99.4% Aggregate",
      title: "All-India Top 3 Ranking in Senior Secondary & University Honors",
      detail: "42 scholars scored 95%+ in Board & University Examinations with 100/100 in Applied Mathematics & Computer Science.",
      year: "2025\u201326"
    },
    {
      id: "ACH-02",
      badge: "National STEM & Robotics",
      metric: "1st Place Gold",
      title: "National Youth Robotics & AI Olympiad Champions",
      detail: "Autonomous Rover Team won 1st place among 340+ institutions at IIT Delhi Techfest.",
      year: "2026"
    },
       {
      id: "ACH-04",
      badge: "Smart Campus & ISO Certified",
      metric: "5-Star Rated",
      title: "National Best Smart & Sustainable Campus Award",
      detail: "100% solar-powered smart classrooms, AIS-140 GPS-monitored fleet, and ISO 21001 certified pedagogy.",
      year: "2026"
    }
  ];
   var SCHOOL_ACHIEVEMENTS = [
    {
      id: "ACH-01",
      badge: "National Academic Rankers 2026",
      metric: "99.4% Aggregate",
      title: "All-India Top 3 Ranking in Senior Secondary & University Honors",
      detail: "42 scholars scored 95%+ in Board & University Examinations with 100/100 in Applied Mathematics & Computer Science.",
      year: "2025\u201326"
    },
    {
      id: "ACH-02",
      badge: "National STEM & Robotics",
      metric: "1st Place Gold",
      title: "National Youth Robotics & AI Olympiad Champions",
      detail: "Autonomous Rover Team won 1st place among 340+ institutions at IIT Delhi Techfest.",
      year: "2026"
    },
    {
      id: "ACH-03",
      badge: "State Athletics & Sports",
      metric: "18 Gold Medals",
      title: "Inter-Campus State Championship Overall Trophy",
      detail: "Undefeated champions in Basketball, Swimming Relay, and Track & Field Athletics.",
      year: "2025\u201326"
    },
    {
      id: "ACH-04",
      badge: "Smart Campus & ISO Certified",
      metric: "5-Star Rated",
      title: "National Best Smart & Sustainable Campus Award",
      detail: "100% solar-powered smart classrooms, AIS-140 GPS-monitored fleet, and ISO 21001 certified pedagogy.",
      year: "2026"
    }
  ];

  var INITIAL_EXAM_SCHEDULES = [
    {
      id: "EX-101",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 8",
      subject: "Mathematics",
      date: "2026-12-16",
      time: "09:00 AM - 10:30 AM",
      maxMarks: 50,
      room: "Block A - Room 204",
      syllabus: "Ch. 7 Algebraic Identities, Ch. 8 Linear Equations, Ch. 11 Mensuration"
    },
    {
      id: "EX-102",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 8",
      subject: "Science (Physics & Chemistry)",
      date: "2026-12-18",
      time: "09:00 AM - 10:30 AM",
      maxMarks: 50,
      room: "Block A - Room 204",
      syllabus: "Ch. 9 Force & Pressure, Ch. 10 Friction, Ch. 12 Chemical Effects of Current"
    },
    {
      id: "EX-104",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 9",
      subject: "Mathematics",
      date: "2026-12-16",
      time: "11:00 AM - 12:30 PM",
      maxMarks: 50,
      room: "Senior Block - Hall 1",
      syllabus: "Ch. 6 Triangles, Ch. 7 Coordinate Geometry, Ch. 10 Circles"
    },
    {
      id: "EX-106",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 10",
      subject: "Physics & Chemistry",
      date: "2026-12-17",
      time: "09:00 AM - 10:30 AM",
      maxMarks: 50,
      room: "Board Prep Hall - 02",
      syllabus: "Light Reflection & Refraction, Carbon and Its Compounds"
    },
    {
      id: "EX-107",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 11",
      subject: "Physics & Applied Calculus",
      date: "2026-12-18",
      time: "09:00 AM - 10:30 AM",
      maxMarks: 50,
      room: "Senior Secondary Lab Wing - 301",
      syllabus: "Rotational Motion, Gravitation, Limits & Derivatives, Conic Sections"
    },
    {
      id: "EX-109",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "Grade 12",
      subject: "Mathematics (Calculus & Vectors)",
      date: "2026-12-17",
      time: "11:00 AM - 12:30 PM",
      maxMarks: 50,
      room: "Senior Board Auditorium - 305",
      syllabus: "Definite Integrals, Differential Equations, Vector Algebra & 3D Geometry"
    },
    {
      id: "EX-COL-201",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "B.Tech CSE - Sem 4",
      subject: "Design & Analysis of Algorithms (CS-401)",
      date: "2026-12-18",
      time: "10:00 AM - 12:00 PM",
      maxMarks: 50,
      room: "Engineering Block C - Lecture Theatre 2",
      syllabus: "Divide & Conquer, Dynamic Programming, Greedy Graphs, NP-Completeness"
    },
    {
      id: "EX-COL-202",
      examCycle: "Unit Test - III / Mid-Sem (December 2026)",
      grade: "B.Tech CSE - Sem 4",
      subject: "Operating Systems & Kernel Architecture (CS-402)",
      date: "2026-12-20",
      time: "10:00 AM - 12:00 PM",
      maxMarks: 50,
      room: "Engineering Block C - Lecture Theatre 2",
      syllabus: "CPU Scheduling, Deadlocks, Virtual Memory Paging, File Systems"
    }
  ];
  var INITIAL_STUDENT_RESULTS = [
    {
      studentId: "OAK-2026-0819",
      studentName: "Diya Nair",
      grade: "Grade 8",
      section: "A",
      rollNo: "19",
      parentName: "Suresh Nair",
      examCycle: "Unit Test - II (November 2026)",
      attendance: "96%",
      teacherRemarks: "Exceptional analytical skills in Mathematics and Science. Keep up the consistency!",
      subjects: [
        { name: "Mathematics", obtained: 48, max: 50 },
        { name: "Science", obtained: 46, max: 50 },
        { name: "English", obtained: 44, max: 50 },
        { name: "Social Studies", obtained: 45, max: 50 },
        { name: "Computer Science", obtained: 49, max: 50 }
      ]
    },
    {
      studentId: "OAK-2026-0912",
      studentName: "Aarav Sharma",
      grade: "Grade 9",
      section: "A",
      rollNo: "12",
      parentName: "Rajesh Sharma",
      examCycle: "Unit Test - II (November 2026)",
      attendance: "94%",
      teacherRemarks: "Strong grasp of core scientific concepts. Shows leadership in classroom group labs.",
      subjects: [
        { name: "Mathematics", obtained: 45, max: 50 },
        { name: "Science", obtained: 47, max: 50 },
        { name: "English", obtained: 41, max: 50 },
        { name: "Social Studies", obtained: 43, max: 50 },
        { name: "Artificial Intelligence", obtained: 48, max: 50 }
      ]
    },
    {
      studentId: "OAK-2026-1105",
      studentName: "Siddharth Rathore",
      grade: "Grade 11",
      section: "A",
      rollNo: "05",
      parentName: "Mahendra Rathore",
      examCycle: "Unit Test - II (November 2026)",
      attendance: "95%",
      teacherRemarks: "Strong command over Calculus and Mechanics. Active contributor in Physics practical sessions.",
      subjects: [
        { name: "Physics", obtained: 46, max: 50 },
        { name: "Chemistry", obtained: 44, max: 50 },
        { name: "Mathematics", obtained: 48, max: 50 },
        { name: "Computer Science (Python)", obtained: 49, max: 50 },
        { name: "English Core", obtained: 43, max: 50 }
      ]
    },
    {
      studentId: "OAK-2026-1208",
      studentName: "Ishita Sengupta",
      grade: "Grade 12",
      section: "A",
      rollNo: "08",
      parentName: "Subhash Sengupta",
      examCycle: "Unit Test - II (November 2026)",
      attendance: "98%",
      teacherRemarks: "Board topper caliber performance across PCM and Computer Science. Keep maintaining accuracy in mock tests.",
      subjects: [
        { name: "Physics", obtained: 49, max: 50 },
        { name: "Chemistry", obtained: 47, max: 50 },
        { name: "Mathematics", obtained: 50, max: 50 },
        { name: "Computer Science (Python & SQL)", obtained: 49, max: 50 },
        { name: "English Core", obtained: 46, max: 50 }
      ]
    },
    {
      studentId: "APX-2026-4021",
      studentName: "Rohan Deshmukh",
      grade: "B.Tech CSE - Sem 4",
      section: "A",
      rollNo: "4021",
      parentName: "Prakash Deshmukh",
      examCycle: "Mid-Semester Assessment (November 2026)",
      attendance: "93%",
      teacherRemarks: "Outstanding algorithmic problem solving and OS kernel lab implementation.",
      subjects: [
        { name: "Design & Analysis of Algorithms", obtained: 47, max: 50 },
        { name: "Operating Systems", obtained: 45, max: 50 },
        { name: "Database Management Systems", obtained: 48, max: 50 },
        { name: "Discrete Mathematics", obtained: 44, max: 50 },
        { name: "Computer Networks", obtained: 46, max: 50 }
      ]
    }
  ];
  var STUDENT_BUS_ROUTES = [
    {
      id: "BUS-01",
      fleetType: "student",
      busNumber: "RJ-20-PA-4512",
      routeName: "Route 01: Talwandi \u2013 Vigyan Nagar Express",
      driverName: "Rameshwar Singh",
      driverPhone: "+91 98290 11223",
      attendantName: "Sunita Devi (Lady Attendant)",
      capacity: "42 / 45 Students",
      status: "On Time",
      speedKmh: 34,
      nextStop: "Vigyan Nagar Sector-3 Circle",
      etaMinutes: 6,
      color: "#2563eb",
      stops: [
        { name: "Talwandi Main Circle", time: "07:15 AM", x: 14, y: 78, passed: true },
        { name: "Keshavpura Square", time: "07:24 AM", x: 30, y: 65, passed: true },
        { name: "Vigyan Nagar Sector-3", time: "07:33 AM", x: 50, y: 52, passed: false },
        { name: "Chhawani Flyover North", time: "07:42 AM", x: 68, y: 36, passed: false },
        { name: "Main Campus Gate", time: "07:55 AM", x: 86, y: 20, passed: false }
      ]
    },
    {
      id: "BUS-02",
      fleetType: "student",
      busNumber: "RJ-20-PA-4518",
      routeName: "Route 02: Kunhari \u2013 Landmark City Shuttle",
      driverName: "Mahendra Yadav",
      driverPhone: "+91 98290 44556",
      attendantName: "Kavita Meena (Lady Attendant)",
      capacity: "38 / 40 Students",
      status: "On Time",
      speedKmh: 38,
      nextStop: "Chambal Riverfront Crossing",
      etaMinutes: 9,
      color: "#059669",
      stops: [
        { name: "Landmark City Gate 1", time: "07:10 AM", x: 16, y: 22, passed: true },
        { name: "Kunhari Petrol Pump", time: "07:20 AM", x: 34, y: 28, passed: true },
        { name: "Chambal Riverfront Crossing", time: "07:32 AM", x: 54, y: 30, passed: false },
        { name: "Nayapura Civil Lines", time: "07:44 AM", x: 72, y: 24, passed: false },
        { name: "Main Campus Gate", time: "07:55 AM", x: 86, y: 20, passed: false }
      ]
    }
  ];
  var STAFF_BUS_ROUTES = [
    {
      id: "STF-BUS-01",
      fleetType: "staff",
      busNumber: "RJ-20-SF-1104",
      routeName: "Staff Express A: Civil Lines \u2013 Station Road Faculty Coach",
      driverName: "Bhanwar Lal Meena",
      driverPhone: "+91 98291 55001",
      attendantName: "Transport Coordinator: S. K. Jain",
      capacity: "26 / 30 Faculty & Staff",
      status: "On Time",
      speedKmh: 41,
      nextStop: "Bhimganj Mandi Junction",
      etaMinutes: 5,
      color: "#7c3aed",
      stops: [
        { name: "Junction West Gate", time: "07:05 AM", x: 18, y: 18, passed: true },
        { name: "Bhimganj Mandi Junction", time: "07:15 AM", x: 38, y: 22, passed: false },
        { name: "Collectorate Civil Lines", time: "07:26 AM", x: 62, y: 24, passed: false },
        { name: "Faculty Gate 2", time: "07:38 AM", x: 86, y: 20, passed: false }
      ]
    }
  ];
  var INITIAL_JOB_OPENINGS = [
    {
      id: "JOB-2026-01",
      title: "PGT Mathematics & Applied Calculus / Assistant Professor",
      category: "Teaching Faculty",
      department: "Senior Secondary & Undergraduate Wing",
      employmentType: "Full-Time",
      experience: "4+ Years Teaching Experience",
      qualification: "M.Sc. Mathematics with B.Ed. / NET / Ph.D.",
      salaryRange: "\u20B955,000 \u2013 \u20B978,000 / month",
      vacancies: 2,
      deadline: "28 Dec 2026",
      responsibilities: [
        "Deliver engaging lectures and JEE/CUET/GATE foundation workshops.",
        "Design periodic question papers, evaluate answer scripts, and publish digital marksheets."
      ]
    },
    {
      id: "JOB-2026-02",
      title: "TGT Science / Robotics & AI Lab Instructor",
      category: "Teaching Faculty",
      department: "Middle, Secondary & Engineering Labs",
      employmentType: "Full-Time",
      experience: "2\u20135 Years",
      qualification: "B.Sc. / M.Sc. / B.Tech with B.Ed.",
      salaryRange: "\u20B942,000 \u2013 \u20B956,000 / month",
      vacancies: 2,
      deadline: "30 Dec 2026",
      responsibilities: [
        "Conduct classroom theory sessions and hands-on Atal Tinkering / Robotics lab practicals."
      ]
    },
    {
      id: "JOB-2026-04",
      title: "Admissions Counselor & ERP Front-Office Executive",
      category: "Non-Teaching & Admin",
      department: "Administration & Student Relations",
      employmentType: "Full-Time",
      experience: "2+ Years in Educational Institutions",
      qualification: "BBA / MBA / Graduate with strong Excel & ERP skills",
      salaryRange: "\u20B928,000 \u2013 \u20B936,000 / month",
      vacancies: 1,
      deadline: "26 Dec 2026",
      responsibilities: [
        "Guide prospective students & parents through online admission registration and entrance scheduling."
      ]
    }
  ];
  var INITIAL_JOB_APPLICATIONS = [
    {
      applicationId: "HR-2026-409",
      jobId: "JOB-2026-01",
      roleTitle: "PGT Mathematics & Applied Calculus / Assistant Professor",
      category: "Teaching Faculty",
      applicantName: "Vikramaditya Joshi",
      email: "vikram.joshi@email.com",
      phone: "+91 98201 11223",
      qualification: "M.Sc. Mathematics, B.Ed., CTET Qualified",
      experienceYears: "5 Years",
      currentInstitution: "St. Xavier Senior Secondary School",
      expectedCtc: "\u20B962,000 / month",
      resumeFileName: "Vikramaditya_Joshi_Math_Faculty_CV.pdf (405 KB)",
      coverNote: "Senior secondary Mathematics educator specializing in Calculus and Olympiad coaching.",
      appliedDate: "13 Dec 2026",
      status: "Shortlisted for Demo Class"
    }
  ];
  var INITIAL_STUDENT_FEES = [
    {
      rollNo: "OAK-2026-0819",
      studentName: "Diya Nair",
      grade: "Grade 8",
      section: "A",
      parentName: "Suresh Nair",
      parentPhone: "+91 98111 45019",
      busRoute: "Route 01: Talwandi \u2013 Vigyan Nagar Express",
      schoolFeeTerm: "Term-II Tuition & Smart Lab Fee (2026\u201327)",
      schoolFeeDueDate: "25 Dec 2026",
      schoolFeeAmount: 18500,
      schoolFeeStatus: "PENDING",
      schoolFeePaidDate: "",
      schoolFeeTxnId: "",
      schoolFeeMethod: "",
      busFeeTerm: "Term-II GPS Transport Fee (2026\u201327)",
      busFeeDueDate: "25 Dec 2026",
      busFeeAmount: 4800,
      busFeeStatus: "PENDING",
      busFeePaidDate: "",
      busFeeTxnId: "",
      busFeeMethod: ""
    },
    {
      rollNo: "OAK-2026-1105",
      studentName: "Siddharth Rathore",
      grade: "Grade 11",
      section: "A",
      parentName: "Mahendra Rathore",
      parentPhone: "+91 98111 77665",
      busRoute: "Route 02: Kunhari \u2013 Landmark City Shuttle",
      schoolFeeTerm: "Term-II Senior Secondary & Lab Fee (2026\u201327)",
      schoolFeeDueDate: "25 Dec 2026",
      schoolFeeAmount: 22500,
      schoolFeeStatus: "PAID",
      schoolFeePaidDate: "11 Dec 2026, 02:10 PM",
      schoolFeeTxnId: "TXN-2026-73890",
      schoolFeeMethod: "UPI (PhonePe)",
      busFeeTerm: "Term-II GPS Transport Fee (2026\u201327)",
      busFeeDueDate: "25 Dec 2026",
      busFeeAmount: 5200,
      busFeeStatus: "PENDING",
      busFeePaidDate: "",
      busFeeTxnId: "",
      busFeeMethod: ""
    },
    {
      rollNo: "OAK-2026-1208",
      studentName: "Ishita Sengupta",
      grade: "Grade 12",
      section: "A",
      parentName: "Subhash Sengupta",
      parentPhone: "+91 98111 88990",
      busRoute: "Route 01: Talwandi \u2013 Vigyan Nagar Express",
      schoolFeeTerm: "Term-II Senior Secondary Board & Lab Fee (2026\u201327)",
      schoolFeeDueDate: "25 Dec 2026",
      schoolFeeAmount: 24e3,
      schoolFeeStatus: "PENDING",
      schoolFeePaidDate: "",
      schoolFeeTxnId: "",
      schoolFeeMethod: "",
      busFeeTerm: "Term-II GPS Transport Fee (2026\u201327)",
      busFeeDueDate: "25 Dec 2026",
      busFeeAmount: 5200,
      busFeeStatus: "PAID",
      busFeePaidDate: "09 Dec 2026, 05:05 PM",
      busFeeTxnId: "TXN-2026-71104",
      busFeeMethod: "Net Banking (ICICI Bank)"
    },
    {
      rollNo: "APX-2026-4021",
      studentName: "Rohan Deshmukh",
      grade: "B.Tech CSE - Sem 4",
      section: "A",
      parentName: "Prakash Deshmukh",
      parentPhone: "+91 98290 55412",
      busRoute: "Route 01: Talwandi \u2013 Vigyan Nagar Express",
      schoolFeeTerm: "Semester-IV B.Tech CSE Tuition & Compute Lab Fee (2026\u201327)",
      schoolFeeDueDate: "30 Dec 2026",
      schoolFeeAmount: 48500,
      schoolFeeStatus: "PENDING",
      schoolFeePaidDate: "",
      schoolFeeTxnId: "",
      schoolFeeMethod: "",
      busFeeTerm: "Semester-IV Campus Shuttle Fee (2026\u201327)",
      busFeeDueDate: "30 Dec 2026",
      busFeeAmount: 6500,
      busFeeStatus: "PENDING",
      busFeePaidDate: "",
      busFeeTxnId: "",
      busFeeMethod: ""
    }
  ];
  var SCHOOL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var ALL_UNITS_LIST = [
    "Grade 6",
    "Grade 7",
    "Grade 8",
    "Grade 9",
    "Grade 10",
    "Grade 11",
    "Grade 12",
    "B.Tech CSE - Sem 2",
    "B.Tech CSE - Sem 4",
    "B.Tech ECE - Sem 6",
    "BBA - Sem 2",
    "MBA - Sem 4"
  ];
  var PERIOD_TIME_SLOTS = [
    { period: 1, label: "Period 1", time: "08:00 AM - 08:45 AM" },
    { period: 2, label: "Period 2", time: "08:45 AM - 09:30 AM" },
    { period: 3, label: "Period 3", time: "09:30 AM - 10:15 AM" },
    { period: 4, label: "Period 4", time: "10:15 AM - 11:00 AM" },
    { period: "RECESS", label: "Recess Break", time: "11:00 AM - 11:25 AM", isBreak: true },
    { period: 5, label: "Period 5", time: "11:25 AM - 12:00 PM" },
    { period: 6, label: "Period 6", time: "12:00 PM - 12:35 PM" },
    { period: 7, label: "Period 7", time: "12:35 PM - 01:15 PM" }
  ];
  var INITIAL_SCHOOL_PERIODS = (() => {
    const defaultSchoolSlots = [
      { subject: "Science (Physics)", teacher: "Mrs. Sunita Verma", room: "Block A - 204" },
      { subject: "English Literature", teacher: "Ms. Kavita Menon", room: "Block A - 204" },
      { subject: "Mathematics", teacher: "Mr. Arvind Nair", room: "Block A - 204" },
      { subject: "Computer Science", teacher: "Mr. Rohan Kulkarni", room: "IT Lab 2" },
      { subject: "Social Studies", teacher: "Mr. Rajesh Rathore", room: "Block A - 204" },
      { subject: "Hindi / Third Lang", teacher: "Mrs. Pooja Sharma", room: "Block A - 204" },
      { subject: "Practical Lab & Mentoring", teacher: "Mrs. Sunita Verma", room: "Physics Lab 1" }
    ];
    const defaultCollegeSlots = [
      { subject: "Design & Analysis of Algorithms", teacher: "Mrs. Sunita Verma", room: "CS-LT-02" },
      { subject: "Operating Systems & Kernel", teacher: "Mr. Arvind Nair", room: "CS-LT-02" },
      { subject: "Database Management Systems", teacher: "Mr. Rohan Kulkarni", room: "DBMS Lab 1" },
      { subject: "Discrete Mathematics", teacher: "Dr. Meenakshi Iyer", room: "CS-LT-02" },
      { subject: "Computer Networks", teacher: "Ms. Kavita Menon", room: "Net Lab 3" },
      { subject: "Full-Stack Cloud Workshop", teacher: "Mr. Rohan Kulkarni", room: "Innovation Hub" },
      { subject: "Research Seminar & Aptitude", teacher: "Mrs. Sunita Verma", room: "Auditorium B" }
    ];
    const entries = [];
    SCHOOL_DAYS.forEach((day, dayIdx) => {
      ALL_UNITS_LIST.forEach((unit) => {
        const isColUnit = unit.startsWith("B.Tech") || unit.startsWith("BBA") || unit.startsWith("MBA");
        const baseSlots = isColUnit ? defaultCollegeSlots : defaultSchoolSlots;
        const rotated = baseSlots.map((_, idx) => baseSlots[(idx + dayIdx) % baseSlots.length]);
        rotated.forEach((slotData, pIdx) => {
          const periodNum = pIdx + 1;
          const timeObj = PERIOD_TIME_SLOTS.find((t) => t.period === periodNum);
          entries.push({
            id: `PRD-${unit.replace(/\s+/g, "")}-${day.slice(0, 3).toUpperCase()}-P${periodNum}`,
            day,
            grade: unit,
            period: periodNum,
            time: timeObj ? timeObj.time : "08:00 AM - 08:45 AM",
            subject: slotData.subject,
            teacher: slotData.teacher,
            room: slotData.room
          });
        });
      });
    });
    return entries;
  })();
  function calculateGrade(percentage) {
    if (percentage >= 90) {
      return { grade: "A+", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
    }
    if (percentage >= 80) {
      return { grade: "A", color: "bg-blue-50 text-blue-800 border-blue-200" };
    }
    if (percentage >= 70) {
      return { grade: "B+", color: "bg-sky-50 text-sky-800 border-sky-200" };
    }
    if (percentage >= 60) {
      return { grade: "B", color: "bg-amber-50 text-amber-800 border-amber-200" };
    }
    return { grade: "C", color: "bg-rose-50 text-rose-800 border-rose-200" };
  }
  function projectLiveProgress(serverStops, lat, lng) {
    const n = serverStops.length;
    let best = Infinity, bestProg = 0;
    for (let i = 0; i < n - 1; i++) {
      const a = serverStops[i], b = serverStops[i + 1];
      const dx = b.lng - a.lng, dy = b.lat - a.lat;
      const len2 = dx * dx + dy * dy || 1e-12;
      const t = Math.max(0, Math.min(1, ((lng - a.lng) * dx + (lat - a.lat) * dy) / len2));
      const d = Math.hypot(lng - (a.lng + dx * t), lat - (a.lat + dy * t));
      if (d < best) {
        best = d;
        bestProg = (i + t) / (n - 1);
      }
    }
    return bestProg;
  }
  function interpolatePosition(stops, progress) {
    if (!stops || stops.length === 0) return { x: 50, y: 50 };
    if (stops.length === 1) return { x: stops[0].x, y: stops[0].y };
    const clamped = Math.max(0, Math.min(1, progress));
    const totalSegments = stops.length - 1;
    const scaled = clamped * totalSegments;
    const idx = Math.min(Math.floor(scaled), totalSegments - 1);
    const segT = scaled - idx;
    const p1 = stops[idx];
    const p2 = stops[idx + 1];
    return {
      x: p1.x + (p2.x - p1.x) * segT,
      y: p1.y + (p2.y - p1.y) * segT
    };
  }
  function printDocumentHtml(title, bodyHtml, primaryHex = "#1e3a8a") {
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 20px;
      line-height: 1.45;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      border: 2px solid ${primaryHex};
      border-radius: 14px;
      padding: 28px 32px;
      position: relative;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 16px;
      margin-bottom: 20px;
    }
    .school-title {
      font-size: 22px;
      font-weight: 900;
      color: ${primaryHex};
      margin: 0;
      letter-spacing: -0.02em;
    }
    .school-sub {
      font-size: 11px;
      color: #475569;
      margin: 3px 0 0 0;
    }
    .badge {
      display: inline-block;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      text-transform: uppercase;
    }
    .doc-title {
      font-size: 16px;
      font-weight: 800;
      text-align: center;
      background: #f1f5f9;
      padding: 8px 12px;
      border-radius: 8px;
      margin-bottom: 18px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px 24px;
      font-size: 12px;
      margin-bottom: 20px;
      background: #f8fafc;
      padding: 14px 16px;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
    }
    .meta-row span.lbl {
      color: #64748b;
      display: inline-block;
      min-width: 125px;
    }
    .meta-row span.val {
      font-weight: 700;
      color: #0f172a;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      font-size: 12px;
    }
    th {
      background: ${primaryHex};
      color: #ffffff;
      text-align: left;
      padding: 10px 12px;
      font-weight: 700;
    }
    td {
      padding: 10px 12px;
      border-bottom: 1px solid #e2e8f0;
    }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .total-row td {
      background: #f1f5f9;
      font-weight: 900;
      font-size: 14px;
      border-top: 2px solid ${primaryHex};
      border-bottom: 2px solid ${primaryHex};
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: 28px;
      padding-top: 16px;
      border-top: 1px dashed #cbd5e1;
      font-size: 11px;
      color: #475569;
    }
    .seal {
      border: 2px solid ${primaryHex};
      color: ${primaryHex};
      font-weight: 900;
      font-size: 10px;
      padding: 8px 12px;
      border-radius: 8px;
      text-align: center;
      text-transform: uppercase;
    }
    @media print {
      body { padding: 0; }
      .sheet { border: 1.5px solid ${primaryHex}; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    ${bodyHtml}
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() {
        window.focus();
        window.print();
      }, 200);
    };
  <\/script>
</body>
</html>`;
    const printWin = window.open("", "_blank", "width=860,height=920");
    if (printWin) {
      printWin.document.open();
      printWin.document.write(fullHtml);
      printWin.document.close();
      return true;
    }
    const existingFrame = document.getElementById("oakridge-print-frame");
    if (existingFrame) existingFrame.remove();
    const iframe = document.createElement("iframe");
    iframe.id = "oakridge-print-frame";
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(fullHtml);
      doc.close();
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      }, 250);
      return true;
    }
    window.print();
    return false;
  }
  function App() {
    const [tenants, setTenants] = useState(INITIAL_TENANTS);
    const initialRoute = useMemo(() => detectInitialRoutingContext(INITIAL_TENANTS), []);
    const [activeTenantId, setActiveTenantId] = useState(initialRoute.tenantId);
    const [isClientPitchMode, setIsClientPitchMode] = useState(initialRoute.isClientPitchMode);
    const [pitchLinkCopied, setPitchLinkCopied] = useState(false);
    const [superAdminModalOpen, setSuperAdminModalOpen] = useState(false);
    const [superAdminTab, setSuperAdminTab] = useState("customize");
    const activeTenant = useMemo(
      () => tenants.find((t) => t.id === activeTenantId) || tenants[0],
      [tenants, activeTenantId]
    );
    const activeSubdomainHost = `${activeTenant.subdomain}.${SAAS_BASE_DOMAIN}`;
    const buildClientPitchUrl = (tenantObj = activeTenant) => {
      if (typeof window === "undefined" || window.location.protocol === "blob:") {
        return `https://${tenantObj.subdomain}.${SAAS_BASE_DOMAIN}/?tenant=${tenantObj.id}&view=client`;
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("tenant", tenantObj.id);
        url.searchParams.set("view", "client");
        return url.toString();
      } catch {
        return `https://${tenantObj.subdomain}.${SAAS_BASE_DOMAIN}/?tenant=${tenantObj.id}&view=client`;
      }
    };
    const syncUrlParams = (nextTenantId, nextClientMode) => {
      if (typeof window === "undefined" || !window.history?.replaceState || window.location.protocol === "blob:") {
        return;
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("tenant", nextTenantId);
        if (nextClientMode) {
          url.searchParams.set("view", "client");
        } else {
          url.searchParams.delete("view");
        }
        window.history.replaceState({}, "", url.toString());
      } catch {
      }
    };
    const terms = useMemo(() => getAcademicTerms(activeTenant.type), [activeTenant.type]);
    const ROLE_CONFIG = useMemo(() => getRoleConfig(terms), [terms]);
    const [newClientForm, setNewClientForm] = useState({
      name: "",
      shortName: "",
      subdomain: "",
      type: "school",
      tagline: "Smart Campus & Digital ERP Portal",
      affiliation: "CBSE / University Affiliated Campus",
      city: "Kota, Rajasthan",
      phone: "+91 98290 00111",
      primaryHex: "#1e3a8a",
      accentHex: "#fbbf24",
      upiMerchantVpa: "campus.fees@okaxis",
      razorpayAccountId: "acc_NewClient901",
      studentCount: 1200,
      ratePerStudentMonth: 12,
      platformSplitPercent: 1
    });
    const [users, setUsers] = useState(INITIAL_USERS);
    const [currentUser, setCurrentUser] = useState(null);
    const [authModalMode, setAuthModalMode] = useState(null);
    const [authSelectedRole, setAuthSelectedRole] = useState("student_parent");
    const [authError, setAuthError] = useState("");
    const [loginForm, setLoginForm] = useState({
      identifier: ROLE_CONFIG.student_parent.demoIdentifier,
      passcode: ROLE_CONFIG.student_parent.demoPasscode
    });
    const [registerForm, setRegisterForm] = useState({
      name: "",
      identifier: "",
      passcode: "",
      grade: "Grade 8",
      section: "A",
      parentName: "",
      parentPhone: "",
           department: "Teaching Faculty",
      subjectOrRole: "",
      staffType: "Driver",
      busNumber: "RJ-20-PA-4512",
      assignedRouteId: "BUS-01"
    });
    const [activeTab, setActiveTab] = useState("home");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [toast, setToast] = useState(null);
        const [liveGpsActive, setLiveGpsActive] = useState(false);
    const [liveBusData, setLiveBusData] = useState({});
    // Listen to live bus coordinates from Firebase
    useEffect(() => {
      if (!window.firebase || !window.firebase.database) return;
      const busesRef = window.firebase.database().ref("buses");
      const handleValue = (snapshot) => {
        setLiveBusData(snapshot.val() || {});
      };
      busesRef.on("value", handleValue);
      return () => busesRef.off("value", handleValue);
    }, []);

       // Render & update live Leaflet OpenStreetMap inside Transport tab
    useEffect(() => {
      if (activeTab !== "transport" || !window.L) return;
      const mapEl = document.getElementById("live-bus-map");
      if (!mapEl) return;

      const bus = liveBusData["BUS-01"];
      const lat = bus?.lat || 25.1825;
      const lng = bus?.lng || 75.8391;

      if (!window._leafletBusMap) {
        const map = window.L.map(mapEl).setView([lat, lng], 15);
        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);
        window._leafletBusMarker = window.L.marker([lat, lng]).addTo(map);
        window._leafletBusMap = map;
      } else {
        window._leafletBusMap.setView([lat, lng], window._leafletBusMap.getZoom());
        if (window._leafletBusMarker) {
          window._leafletBusMarker.setLatLng([lat, lng]);
        }
      }

      if (window._leafletBusMarker) {
        const label = bus?.status === "LIVE"
          ? `<b>BUS-01 (LIVE)</b><br/>Speed: ${bus.speed || 0} km/h`
          : "<b>BUS-01 (Offline)</b><br/>Waiting for driver GPS...";
        window._leafletBusMarker.bindPopup(label);
      }
    }, [activeTab, liveBusData]);

    // Clean up map when leaving Transport tab so it reloads cleanly next time
    useEffect(() => {
      if (activeTab !== "transport" && window._leafletBusMap) {
        window._leafletBusMap.remove();
        window._leafletBusMap = null;
        window._leafletBusMarker = null;
      }
    }, [activeTab]);


    // Start Driver Phone GPS + Keep Screen Awake
    const startLiveDriverGps = async (routeId) => {
      if (!navigator.geolocation) {
        showToast("GPS Not Supported", "This browser does not support live GPS.", "error");
        return;
      }
      if (!window.firebase || !window.firebase.database) {
        showToast("Firebase Missing", "Add the Firebase script to index.html first.", "error");
        return;
      }

      try {
        if ("wakeLock" in navigator) {
          window._gpsWakeLock = await navigator.wakeLock.request("screen");
        }
      } catch (err) {
        console.log("WakeLock skipped:", err);
      }

      window._gpsWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, speed } = pos.coords;
          const speedKmh = speed ? Math.round(speed * 3.6) : 0;
          window.firebase.database().ref(`buses/${routeId}`).set({
            lat: Number(latitude.toFixed(6)),
            lng: Number(longitude.toFixed(6)),
            speed: speedKmh,
            status: "LIVE",
            driverName: currentUser?.name || "Bus Driver",
            busNumber: currentUser?.busNumber || "RJ-20-PA-4512",
            updatedAt: Date.now()
          });
        },
        (err) => {
          showToast("GPS Permission Needed", "Please allow Location access on your phone.", "error");
          setLiveGpsActive(false);
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
      );

      setLiveGpsActive(true);
      showToast("Live GPS Started", `Broadcasting ${routeId} live. Keep this screen open.`);
    };

    // Stop Driver Phone GPS + Release Screen Lock
    const stopLiveDriverGps = (routeId) => {
      if (window._gpsWatchId !== undefined) {
        navigator.geolocation.clearWatch(window._gpsWatchId);
        window._gpsWatchId = undefined;
      }
      if (window._gpsWakeLock) {
        window._gpsWakeLock.release().catch(() => {});
        window._gpsWakeLock = null;
      }
      if (window.firebase && window.firebase.database) {
        window.firebase.database().ref(`buses/${routeId}`).update({
          status: "STOPPED",
          updatedAt: Date.now()
        });
      }
      setLiveGpsActive(false);
      showToast("Live GPS Stopped", `Stopped live tracking for ${routeId}.`, "info");
    };

        const [examStartTime, setExamStartTime] = useState("09:00");
    const [examEndTime, setExamEndTime] = useState("10:30");
    const formatExamTime = (time24) => {
      if (!time24) return "";
      const [hStr, m] = time24.split(":");
      const h = parseInt(hStr, 10);
      const ampm = h >= 12 ? "PM" : "AM";
      const h12 = h % 12 || 12;
      return `${String(h12).padStart(2, "0")}:${m} ${ampm}`;
    };

        const [notices, setNotices] = useState([
      {
        id: "NTC-01",
        title: "Winter Timing Update for All Classes & Buses",
        category: "Schedule",
        audience: "All",
        date: "23 Dec 2026",
        postedBy: "Principal / Headmaster",
        body: "From Monday onwards, morning assembly starts at 08:30 AM. All school buses will run 20 minutes later than usual."
      },
      {
        id: "NTC-02",
        title: "Unit Test-III Syllabus & Admit Slip Reminder",
        category: "Academic",
        audience: "Students & Teachers",
        date: "22 Dec 2026",
        postedBy: "Principal / Headmaster",
        body: "Teachers must finalize syllabus revision by Friday. Students should check their exam dates under the Exams tab."
      }
    ]);
    const [newNoticeForm, setNewNoticeForm] = useState({
      title: "",
      category: "General",
      audience: "All",
      body: ""
    });
    const handlePublishNotice = (e) => {
      e.preventDefault();
      if (!newNoticeForm.title.trim() || !newNoticeForm.body.trim()) {
        showToast("Missing Details", "Please enter both a notice title and message.", "error");
        return;
      }
      const created = {
        id: `NTC-${Date.now().toString().slice(-4)}`,
        title: newNoticeForm.title.trim(),
        category: newNoticeForm.category,
        audience: newNoticeForm.audience,
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        postedBy: currentUser?.name || "Headmaster",
        body: newNoticeForm.body.trim()
      };
      setNotices((prev) => [created, ...prev]);
      setNewNoticeForm({ title: "", category: "General", audience: "All", body: "" });
      showToast("Notice Published", `"${created.title}" is now visible to students, teachers, and bus staff.`);
    };

    const [admissionStep, setAdmissionStep] = useState(1);
    const [admissionAppForm, setAdmissionAppForm] = useState({
      studentName: "",
      dob: "2014-06-15",
      gender: "Male",
      applyingGrade: "Grade 8",
      previousSchool: "",
      previousPercentage: "88%",
      parentName: "",
      parentPhone: "",
      parentEmail: "",
      address: "",
      examSlot: "Sunday, 10 Jan 2027 \u2022 10:00 AM - 12:00 PM"
    });
    const [includeProspectusKit, setIncludeProspectusKit] = useState(false);
    const [admissionPayMethod, setAdmissionPayMethod] = useState("UPI");
    const [admissionUpiApp, setAdmissionUpiApp] = useState("Google Pay");
    const [admissionUpiId, setAdmissionUpiId] = useState("applicant.campus@okicici");
    const [admissionCardDetails, setAdmissionCardDetails] = useState({
      number: "4532 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 7719",
      expiry: "09/29",
      cvv: "***",
      holder: ""
    });
    const [admissionBank, setAdmissionBank] = useState("HDFC Bank");
    const [admissionWallet, setAdmissionWallet] = useState("Paytm Wallet");
    const [confirmedAdmissionRecord, setConfirmedAdmissionRecord] = useState(null);
    const [admissionReceiptModal, setAdmissionReceiptModal] = useState(null);
    const [upiQrModal, setUpiQrModal] = useState(null);
    const [upiQrUtrInput, setUpiQrUtrInput] = useState("");
    const [upiQrCountdown, setUpiQrCountdown] = useState(599);
    const [upiVpaCopied, setUpiVpaCopied] = useState(false);
    const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
    const [examSchedules, setExamSchedules] = useState(INITIAL_EXAM_SCHEDULES);
    const [studentResults, setStudentResults] = useState(INITIAL_STUDENT_RESULTS);
    const [studentFees, setStudentFees] = useState(INITIAL_STUDENT_FEES);
    const PLATFORM_RATE = activeTenant.ratePerStudentMonth || 12;
    const PLATFORM_GST = 0.18;
    const [platformInvoices, setPlatformInvoices] = useState([
      { id: "INV-2026-10", period: "October 2026", students: 1432, due: "10 Nov 2026", status: "PAID" },
      { id: "INV-2026-11", period: "November 2026", students: 1445, due: "10 Dec 2026", status: "OVERDUE", daysOverdue: 5 },
      { id: "INV-2026-12", period: "December 2026", students: 1450, due: "10 Jan 2027", status: "PENDING" }
    ]);
    const PLATFORM_VPA = "educloud.billing@okaxis";
    const PLATFORM_BANK = {
      accountName: "EduCloud Technologies (placeholder)",
      accountNumber: "000000000000",
      ifsc: "HDFC0000000",
      bank: "HDFC Bank, Kota"
    };
    const [billingPayModal, setBillingPayModal] = useState(null);
    const [billingMethod, setBillingMethod] = useState("UPI");
    const [billingBankUtr, setBillingBankUtr] = useState("");
    const [schoolPeriods, setSchoolPeriods] = useState(INITIAL_SCHOOL_PERIODS);
    const [jobOpenings, setJobOpenings] = useState(INITIAL_JOB_OPENINGS);
    const [jobApplications, setJobApplications] = useState(INITIAL_JOB_APPLICATIONS);
    const [selectedPeriodDay, setSelectedPeriodDay] = useState("Monday");
    const [selectedPeriodGrade, setSelectedPeriodGrade] = useState("All Classes");
    const [periodForm, setPeriodForm] = useState({
      day: "Monday",
      grade: "Grade 8",
      period: 1,
      subject: "",
      teacher: "Mrs. Sunita Verma",
      room: "Block A - 204"
    });
    const [feeCheckoutModal, setFeeCheckoutModal] = useState(null);
    const [selectedFeePayMethod, setSelectedFeePayMethod] = useState("UPI");
    const [feeUpiApp, setFeeUpiApp] = useState("Google Pay");
    const [feeUpiIdInput, setFeeUpiIdInput] = useState("parent.campus@okicici");
    const [feeCardForm, setFeeCardForm] = useState({
      number: "4532 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 8842",
      name: "",
      expiry: "08/29",
      cvv: "***"
    });
    const [feeBankName, setFeeBankName] = useState("HDFC Bank");
    const [feeWalletName, setFeeWalletName] = useState("Amazon Pay");
    const [feeReceiptModal, setFeeReceiptModal] = useState(null);
    const [ledgerSearchQuery, setLedgerSearchQuery] = useState("");
    const [ledgerGradeFilter, setLedgerGradeFilter] = useState("ALL");
    const [ledgerStatusFilter, setLedgerStatusFilter] = useState("ALL");
    const [upiModalApp, setUpiModalApp] = useState(null);
    const [upiTxnInput, setUpiTxnInput] = useState("");
    const [selectedUpiApp, setSelectedUpiApp] = useState("Google Pay");
    const [admitCardApp, setAdmitCardApp] = useState(null);
    const [selectedGradeFilter, setSelectedGradeFilter] = useState("All");
    const [selectedCycleFilter, setSelectedCycleFilter] = useState("All");
    const [selectedStudentId, setSelectedStudentId] = useState("OAK-2026-0819");
    const [resultSearch, setResultSearch] = useState("");
    const [printReportStudent, setPrintReportStudent] = useState(null);
    const [printScheduleOpen, setPrintScheduleOpen] = useState(false);
    const [busFleetCategory, setBusFleetCategory] = useState("student");
    const [selectedBusId, setSelectedBusId] = useState("BUS-01");
    const [busProgress, setBusProgress] = useState({
      "BUS-01": 0.44,
      "BUS-02": 0.36,
      "STF-BUS-01": 0.42
    });
    const [simulationActive, setSimulationActive] = useState(true);
    const [etaAlertSubscribed, setEtaAlertSubscribed] = useState({ "BUS-01": true });
    const [sosModalBus, setSosModalBus] = useState(null);
    const [careersSubTab, setCareersSubTab] = useState("openings");
    const [jobCategoryFilter, setJobCategoryFilter] = useState("All");
    const [expandedJobId, setExpandedJobId] = useState("JOB-2026-01");
    const [applyModalJob, setApplyModalJob] = useState(null);
    const [jobApplicationForm, setJobApplicationForm] = useState({
      applicantName: "",
      email: "",
      phone: "",
      roleTitle: "",
      category: "Teaching Faculty",
      qualification: "M.Sc. / B.Ed. (CTET Qualified)",
      experienceYears: "3 Years",
      currentInstitution: "",
      expectedCtc: "",
      resumeFileName: "",
      coverNote: ""
    });
    const [latestJobReceipt, setLatestJobReceipt] = useState(null);
    const [jobTrackQuery, setJobTrackQuery] = useState("");
    const [adminSubTab, setAdminSubTab] = useState("marks");
    const [editingStudentId, setEditingStudentId] = useState("OAK-2026-0819");
    const [draftMarks, setDraftMarks] = useState([]);
    const [newExamForm, setNewExamForm] = useState({
      grade: "Grade 8",
      subject: "",
      date: "2026-12-23",
      time: "09:00 AM - 10:30 AM",
      maxMarks: 50,
      room: "Block A - Room 206",
      syllabus: ""
    });
    const [newJobForm, setNewJobForm] = useState({
      title: "",
      category: "Teaching Faculty",
      department: "Senior Academic Wing",
      experience: "2+ Years",
      qualification: "Post-Graduate with B.Ed. / NET",
      salaryRange: "\u20B945,000 \u2013 \u20B960,000 / month",
      vacancies: 1,
      deadline: "10 Jan 2027"
    });
    const showToast = (title, message, type = "success") => {
      setToast({ title, message, type });
    };
    useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(null), 4200);
      return () => clearTimeout(t);
    }, [toast]);
    useEffect(() => {
      setSelectedPeriodGrade("All Classes");
      setSelectedGradeFilter("All");
      setRegisterForm((prev) => ({ ...prev, grade: terms.defaultUnit }));
      setAdmissionAppForm((prev) => ({ ...prev, applyingGrade: terms.defaultUnit }));
      setPeriodForm((prev) => ({ ...prev, grade: terms.defaultUnit }));
      setNewExamForm((prev) => ({ ...prev, grade: terms.defaultUnit }));
      if (terms.isCollege) {
        setSelectedStudentId("APX-2026-4021");
      } else {
        setSelectedStudentId("OAK-2026-0819");
      }
    }, [activeTenantId, terms.isCollege, terms.defaultUnit]);
    useEffect(() => {
      if (!upiQrModal) return;
      const timer = setInterval(() => {
        setUpiQrCountdown((prev) => prev > 0 ? prev - 1 : 0);
      }, 1e3);
      return () => clearInterval(timer);
    }, [upiQrModal]);
    useEffect(() => {
      if (!simulationActive) return;
      const interval = setInterval(() => {
        setBusProgress((prev) => {
          const next = { ...prev };
          Object.keys(next).forEach((key) => {
            const step = key === "BUS-01" ? 8e-3 : key === "BUS-02" ? 9e-3 : 0.01;
            const updated = next[key] + step;
            next[key] = updated >= 0.96 ? 0.08 : updated;
          });
          return next;
        });
      }, 1e3);
      return () => clearInterval(interval);
    }, [simulationActive]);
    const [live, setLive] = useState(null);
    useEffect(() => {
      let stopped = false;
      const poll = async () => {
        try {
          const r = await fetch("/api/bus/1/status", { cache: "no-store" });
          if (!r.ok || !(r.headers.get("content-type") || "").includes("json")) throw new Error("no feed");
          const d = await r.json();
          if (!stopped) setLive(d && d.status && d.status !== "no_data" ? d : null);
        } catch (e) {
          if (!stopped) setLive(null);
        }
      };
      poll();
      const id = setInterval(poll, 3e3);
      return () => {
        stopped = true;
        clearInterval(id);
      };
    }, []);
    useEffect(() => {
      const stu = studentResults.find((s) => s.studentId === editingStudentId);
      if (stu) {
        setDraftMarks(stu.subjects.map((sub) => ({ ...sub })));
      }
    }, [editingStudentId, studentResults]);
    const handleUpdateActiveTenant = (patch) => {
      setTenants(
        (prev) => prev.map((t) => t.id === activeTenant.id ? { ...t, ...patch } : t)
      );
    };
    const handleToggleTenantModule = (modKey) => {
      setTenants(
        (prev) => prev.map((t) => {
          if (t.id !== activeTenant.id) return t;
          return {
            ...t,
            enabledModules: {
              ...t.enabledModules,
              [modKey]: !t.enabledModules[modKey]
            }
          };
        })
      );
      showToast(
        "SaaS Module Toggled",
        `Updated module visibility for ${activeTenant.shortName}.`,
        "info"
      );
    };
    const handleDeployNewClientTenant = (e) => {
      e.preventDefault();
      if (!newClientForm.name.trim()) {
        showToast("Institution Name Required", "Please enter the School or College name.", "error");
        return;
      }
      const cleanSubdomain = slugifySubdomain(
        newClientForm.subdomain.trim() || newClientForm.shortName.trim() || newClientForm.name.trim().split(" ")[0]
      );
      const newId = `${cleanSubdomain}_${newClientForm.type}_${Date.now().toString().slice(-3)}`;
      const createdTenant = {
        id: newId,
        subdomain: cleanSubdomain,
        name: newClientForm.name.trim(),
        shortName: newClientForm.shortName.trim() || newClientForm.name.trim().slice(0, 22),
        type: newClientForm.type,
        tagline: newClientForm.tagline.trim() || "Smart Campus & Digital ERP Portal",
        affiliation: newClientForm.affiliation.trim(),
        city: newClientForm.city.trim(),
        phone: newClientForm.phone.trim(),
        primaryHex: newClientForm.primaryHex,
        accentHex: newClientForm.accentHex,
        upiMerchantVpa: newClientForm.upiMerchantVpa.trim(),
        admissionsVpa: newClientForm.upiMerchantVpa.trim(),
        razorpayAccountId: newClientForm.razorpayAccountId.trim(),
        studentCount: Number(newClientForm.studentCount) || 1e3,
        ratePerStudentMonth: Number(newClientForm.ratePerStudentMonth) || 12,
        platformSplitPercent: Number(newClientForm.platformSplitPercent) || 1,
        planTier: newClientForm.type === "college" ? "University & Degree College Pro" : "Enterprise K-12 White-Label",
        subscriptionStatus: "ACTIVE",
        renewalDate: "31 Mar 2028",
        enabledModules: {
          periods: true,
          fees: true,
          exams: true,
          results: true,
          transport: true,
          careers: true,
          admissions: true
        }
      };
      setTenants((prev) => [...prev, createdTenant]);
      setActiveTenantId(newId);
      syncUrlParams(newId, isClientPitchMode);
      setCurrentUser(null);
      setActiveTab("home");
      setSuperAdminModalOpen(false);
      showToast(
        "New Client Subdomain Live!",
        `Deployed ${cleanSubdomain}.${SAAS_BASE_DOMAIN} for ${createdTenant.name}.`
      );
    };
    const allNavItems = useMemo(
      () => [
        { id: "home", label: "Home Overview", icon: GraduationCap, moduleKey: null },
                { id: "notices", label: "Notices", icon: AlertCircle, moduleKey: null },

        {
          id: "admission_portal",
          label: "Admission & Fees",
          icon: FileCheck2,
          moduleKey: "admissions"
        },
        { id: "periods", label: terms.periodLabel, icon: CalendarDays, moduleKey: "periods" },
        { id: "fees", label: "Fees & Receipts", icon: CreditCard, moduleKey: "fees" },
        { id: "exams", label: terms.examLabel, icon: Calendar, moduleKey: "exams" },
        { id: "results", label: "Results & Scorecards", icon: FileText, moduleKey: "results" },
       { id: "bus_staff_desk", label: "Bus Staff Duty Desk", icon: Navigation, moduleKey: "transport" },
        { id: "transport", label: terms.transportLabel, icon: Bus, moduleKey: "transport" },

        { id: "transport", label: terms.transportLabel, icon: Bus, moduleKey: "transport" },
        { id: "fee-ledger", label: "Fee Ledger", icon: Receipt, moduleKey: "fees" },
        { id: "platform-billing", label: "Platform Billing", icon: Wallet, moduleKey: null },
        { id: "careers", label: "Careers & Jobs", icon: Briefcase, moduleKey: "careers" },
        { id: "admin", label: "Staff / Admin Desk", icon: ShieldCheck, moduleKey: null }
      ],
      [terms]
    );
    const visibleNavItems = useMemo(() => {
      if (!currentUser) {
        return [{ id: "home", label: "Home Overview", icon: GraduationCap }];
      }
      const allowed = ROLE_CONFIG[currentUser.role]?.allowedTabs || ["home"];
      return allNavItems.filter((item) => {
        if (!allowed.includes(item.id)) return false;
        if (item.moduleKey && !activeTenant.enabledModules[item.moduleKey]) return false;
        return true;
      }).map((item) => {
        if (item.id === "admin" && currentUser.role === "teacher") {
          return {
            ...item,
            label: terms.isCollege ? "Professor Marks & Exams" : "Faculty Marks & Schedule"
          };
        }
        if (item.id === "admin" && currentUser.role === "headmaster") {
          return {
            ...item,
            label: terms.isCollege ? "Dean Control Desk" : "Headmaster Control Desk"
          };
        }
        return item;
      });
    }, [currentUser, ROLE_CONFIG, allNavItems, activeTenant.enabledModules, terms.isCollege]);
    const handleOpenAuthModal = (mode, role = "student_parent") => {
      setAuthSelectedRole(role);
      setAuthError("");
      setLoginForm({
        identifier: ROLE_CONFIG[role].demoIdentifier,
        passcode: ROLE_CONFIG[role].demoPasscode
      });
      setRegisterForm({
        name: "",
        identifier: "",
        passcode: "",
        grade: terms.defaultUnit,
        section: "A",
        parentName: "",
        parentPhone: "",
        department: "Teaching Faculty",
        subjectOrRole: ""
      });
      setAuthModalMode(mode);
    };
    const handleSelectAuthRole = (role) => {
      setAuthSelectedRole(role);
      setAuthError("");
      setLoginForm({
        identifier: ROLE_CONFIG[role].demoIdentifier,
        passcode: ROLE_CONFIG[role].demoPasscode
      });
    };
    const handleLoginSubmit = (e) => {
      e.preventDefault();
      if (!loginForm.identifier.trim() || !loginForm.passcode.trim()) {
        setAuthError("Please enter your registered ID / Email and Passcode.");
        return;
      }
      const matchedUser = users.find(
        (u) => u.role === authSelectedRole && (u.identifier.toLowerCase() === loginForm.identifier.trim().toLowerCase() || u.email && u.email.toLowerCase() === loginForm.identifier.trim().toLowerCase() || u.phone && u.phone.replace(/\s+/g, "") === loginForm.identifier.trim().replace(/\s+/g, ""))
      );
      let authenticatedUser = matchedUser;
      if (!authenticatedUser) {
        if (authSelectedRole === "student_parent") {
          const cleanId = loginForm.identifier.trim().toUpperCase();
          authenticatedUser = {
            id: `USR-${Date.now().toString().slice(-4)}`,
            role: "student_parent",
            name: `Student (${cleanId})`,
            studentName: `Student (${cleanId})`,
            studentId: cleanId,
            grade: terms.defaultUnit,
            section: "A",
            identifier: cleanId,
            passcode: loginForm.passcode,
            extraInfo: `${terms.defaultUnit} \u2022 Verified Student Session`
          };
        } else {
          authenticatedUser = {
            id: `USR-${Date.now().toString().slice(-4)}`,
            role: authSelectedRole,
            name: `${ROLE_CONFIG[authSelectedRole].shortLabel} User (${loginForm.identifier.trim()})`,
            email: loginForm.identifier.includes("@") ? loginForm.identifier.trim() : "",
            phone: !loginForm.identifier.includes("@") ? loginForm.identifier.trim() : "",
            identifier: loginForm.identifier.trim(),
            passcode: loginForm.passcode,
            extraInfo: "Verified Session"
          };
        }
      }
      setCurrentUser(authenticatedUser);
      setAuthModalMode(null);
      setAuthError("");
      setBusFleetCategory("student");
      setSelectedBusId("BUS-01");
      setJobTrackQuery("");
      if (authenticatedUser.role === "student_parent") {
        const stuGrade = authenticatedUser.grade || terms.defaultUnit;
        setSelectedGradeFilter(stuGrade);
        if (authenticatedUser.studentId) {
          setSelectedStudentId(authenticatedUser.studentId);
        }
      } else if (authenticatedUser.role === "admission") {
        setAdmissionAppForm((prev) => ({
          ...prev,
          studentName: prev.studentName || "Rohan Kulkarni",
          applyingGrade: terms.defaultUnit,
          parentName: prev.parentName || "Deepak Kulkarni",
          parentPhone: prev.parentPhone || "+91 98290 44120",
          parentEmail: authenticatedUser.email || "rohan.admission@email.com"
        }));
        setSelectedGradeFilter("All");
      } else {
        setSelectedGradeFilter("All");
      }
      const defaultTab = ROLE_CONFIG[authenticatedUser.role].defaultTab;
      setActiveTab(defaultTab);
      showToast(
        `Welcome, ${authenticatedUser.name}`,
        `Logged into ${activeTenant.shortName} as ${ROLE_CONFIG[authenticatedUser.role].label}.`
      );
    };
    const handleRegisterSubmit = (e) => {
      e.preventDefault();
      if (!registerForm.name.trim() || !registerForm.identifier.trim() || !registerForm.passcode.trim()) {
        setAuthError("Please fill in Full Name, Login ID / Email / Phone, and Create a Passcode.");
        return;
      }
      const prefix = terms.isCollege ? "COL-2026-" : "STU-2026-";
      const generatedStudentId = authSelectedRole === "student_parent" ? registerForm.identifier.trim().toUpperCase().includes("-") ? registerForm.identifier.trim().toUpperCase() : `${prefix}${Math.floor(1e3 + Math.random() * 8999)}` : void 0;
      const newUser = {
        id: `USR-${Date.now().toString().slice(-4)}`,
        role: authSelectedRole,
        name: authSelectedRole === "student_parent" ? `${registerForm.name.trim()} (${registerForm.grade})` : registerForm.name.trim(),
        studentName: authSelectedRole === "student_parent" ? registerForm.name.trim() : void 0,
        studentId: generatedStudentId,
        email: authSelectedRole !== "student_parent" && registerForm.identifier.includes("@") ? registerForm.identifier.trim() : "",
        phone: authSelectedRole !== "student_parent" && !registerForm.identifier.includes("@") ? registerForm.identifier.trim() : registerForm.parentPhone || "",
        grade: authSelectedRole === "student_parent" ? registerForm.grade : void 0,
        section: authSelectedRole === "student_parent" ? registerForm.section || "A" : void 0,
        parentName: authSelectedRole === "student_parent" ? registerForm.parentName : void 0,
        subjectSpecialty: authSelectedRole === "teacher" ? registerForm.subjectOrRole.trim() || "Science" : void 0,
        identifier: generatedStudentId || registerForm.identifier.trim(),
        passcode: registerForm.passcode.trim(),
               staffType: authSelectedRole === "bus_staff" ? registerForm.staffType || "Driver" : void 0,
        busNumber: authSelectedRole === "bus_staff" ? (registerForm.busNumber || "").trim() || "RJ-20-PA-4512" : void 0,
        assignedRouteId: authSelectedRole === "bus_staff" ? registerForm.assignedRouteId || "BUS-01" : void 0,
        extraInfo: authSelectedRole === "student_parent" ? `${registerForm.grade}-${registerForm.section || "A"} \u2022 ID: ${generatedStudentId}` : authSelectedRole === "teacher" ? `${registerForm.department} \u2022 ${registerForm.subjectOrRole || "Faculty Member"}` : authSelectedRole === "headmaster" ? `${terms.headLabel}` : authSelectedRole === "bus_staff" ? `${registerForm.staffType || "Driver"} \u2022 Bus ${(registerForm.busNumber || "").trim() || "RJ-20-PA-4512"}` : "Careers & Recruitment Applicant"
      };
      setUsers((prev) => [newUser, ...prev]);
      if (authSelectedRole === "student_parent" && generatedStudentId) {
        setStudentResults((prev) => {
          if (prev.some((s) => s.studentId === generatedStudentId)) return prev;
          return [
            {
              studentId: generatedStudentId,
              studentName: registerForm.name.trim(),
              grade: registerForm.grade,
              section: registerForm.section || "A",
              rollNo: String(Math.floor(10 + Math.random() * 35)),
              parentName: registerForm.parentName || "Registered Parent",
              examCycle: "Unit Test - III / Mid-Sem (December 2026)",
              attendance: "100%",
              teacherRemarks: "Newly registered student profile. Evaluation pending.",
              isPendingEvaluation: true,
              subjects: [
                { name: "Core Subject I", obtained: 0, max: 50 },
                { name: "Core Subject II", obtained: 0, max: 50 },
                { name: "Core Subject III", obtained: 0, max: 50 },
                { name: "Applied Lab / Elective", obtained: 0, max: 50 },
                { name: "Communication & Aptitude", obtained: 0, max: 50 }
              ]
            },
            ...prev
          ];
        });
        setSelectedGradeFilter(registerForm.grade);
        setSelectedStudentId(generatedStudentId);
        setStudentFees((prev) => {
          if (prev.some((f) => f.rollNo === generatedStudentId)) return prev;
          return [
            {
              rollNo: generatedStudentId,
              studentName: registerForm.name.trim(),
              grade: registerForm.grade,
              section: registerForm.section || "A",
              parentName: registerForm.parentName || "Registered Parent",
              parentPhone: registerForm.parentPhone || "+91 98111 00000",
              busRoute: "Route 01: Talwandi \u2013 Vigyan Nagar Express",
              schoolFeeTerm: `${terms.feeTermPrefix} (2026\u201327)`,
              schoolFeeDueDate: "25 Dec 2026",
              schoolFeeAmount: terms.isCollege ? 45e3 : 18500,
              schoolFeeStatus: "PENDING",
              schoolFeePaidDate: "",
              schoolFeeTxnId: "",
              schoolFeeMethod: "",
              busFeeTerm: "GPS Campus Transport Fee (2026\u201327)",
              busFeeDueDate: "25 Dec 2026",
              busFeeAmount: 4800,
              busFeeStatus: "PENDING",
              busFeePaidDate: "",
              busFeeTxnId: "",
              busFeeMethod: ""
            },
            ...prev
          ];
        });
      } else if (authSelectedRole === "admission") {
        const regEmail = registerForm.identifier.includes("@") ? registerForm.identifier.trim() : "";
        const regPhone = !registerForm.identifier.includes("@") ? registerForm.identifier.trim() : registerForm.parentPhone.trim() || "+91 98290 55110";
        setAdmissionAppForm({
          studentName: registerForm.name.trim(),
          dob: "2014-06-15",
          gender: "Male",
          applyingGrade: registerForm.grade || terms.defaultUnit,
          previousSchool: "St. Mary Convent High School",
          previousPercentage: "89%",
          parentName: registerForm.parentName.trim() || "Parent / Guardian",
          parentPhone: regPhone,
          parentEmail: regEmail || "applicant@example.com",
          address: activeTenant.city,
          examSlot: "Sunday, 10 Jan 2027 \u2022 10:00 AM - 12:00 PM"
        });
        setAdmissionStep(1);
        setConfirmedAdmissionRecord(null);
        setSelectedGradeFilter("All");
      } else {
        setSelectedGradeFilter("All");
      }
      setCurrentUser(newUser);
      setAuthModalMode(null);
      setAuthError("");
      setBusFleetCategory("student");
      setSelectedBusId("BUS-01");
      setJobTrackQuery("");
      const defaultTab = ROLE_CONFIG[authSelectedRole].defaultTab;
      setActiveTab(defaultTab);
      showToast(
        "Registration Successful!",
        `Account created for ${newUser.name} at ${activeTenant.shortName}.`
      );
    };
    const handleTriggerAdmissionRegistration = () => {
      if (currentUser?.role === "admission") {
        setActiveTab("admission_portal");
        return;
      }
      handleOpenAuthModal("register", "admission");
    };
    const handleSaveAdmissionStepOne = (e) => {
      e.preventDefault();
      if (!admissionAppForm.studentName.trim() || !admissionAppForm.parentName.trim() || !admissionAppForm.parentPhone.trim()) {
        showToast(
          "Required Details Missing",
          "Please complete Candidate Name, Guardian Name, and Mobile Number.",
          "error"
        );
        return;
      }
      setAdmissionCardDetails((prev) => ({
        ...prev,
        holder: admissionAppForm.parentName.trim()
      }));
      setAdmissionStep(2);
      showToast(
        "Admission Registration Saved",
        "Proceeding to Step 2: Select your preferred online fee payment option."
      );
    };
    const handleCompleteAdmissionFeePayment = (e) => {
      e.preventDefault();
      const totalFee = 1500 + (includeProspectusKit ? 300 : 0);
      if (admissionPayMethod === "UPI") {
        setUpiQrUtrInput(`UPI${Math.floor(1e11 + Math.random() * 9e11)}`);
        setUpiQrCountdown(599);
        setUpiVpaCopied(false);
        setUpiQrModal({
          source: "admission",
          amount: totalFee,
          payeeName: activeTenant.name,
          vpa: activeTenant.admissionsVpa,
          purpose: `2027\u201328 Admission Registration Fee (${admissionAppForm.applyingGrade})`,
          payerLabel: `${admissionAppForm.studentName.trim()} \u2022 Guardian: ${admissionAppForm.parentName.trim()}`,
          selectedApp: admissionUpiApp,
          payerUpiId: admissionUpiId
        });
        return;
      }
      finalizeAdmissionPaymentRecord(`ADM-TXN-${Math.floor(1e5 + Math.random() * 899999)}`);
    };
    const finalizeAdmissionPaymentRecord = (customTxnId) => {
      const totalFee = 1500 + (includeProspectusKit ? 300 : 0);
      const txnId = customTxnId || `ADM-TXN-${Math.floor(1e5 + Math.random() * 899999)}`;
      const appId = `ADM-2027-${1050 + applications.length}`;
      const gradeNum = admissionAppForm.applyingGrade.replace(/\D/g, "") || "8";
      const rollNo = `ENT-${gradeNum}${Math.floor(100 + Math.random() * 899)}`;
      let methodDisplay = "";
      if (admissionPayMethod === "UPI") {
        methodDisplay = `UPI (${admissionUpiApp})`;
      } else if (admissionPayMethod === "CARD") {
        methodDisplay = "Credit / Debit Card";
      } else if (admissionPayMethod === "NETBANKING") {
        methodDisplay = `Net Banking (${admissionBank})`;
      } else {
        methodDisplay = `Digital Wallet (${admissionWallet})`;
      }
      const finalizedRecord = {
        applicationId: appId,
        studentName: admissionAppForm.studentName.trim(),
        dob: admissionAppForm.dob,
        gender: admissionAppForm.gender,
        applyingGrade: admissionAppForm.applyingGrade,
        previousSchool: admissionAppForm.previousSchool.trim() || "Not Specified",
        previousPercentage: admissionAppForm.previousPercentage,
        parentName: admissionAppForm.parentName.trim(),
        parentPhone: admissionAppForm.parentPhone.trim(),
        parentEmail: admissionAppForm.parentEmail.trim() || "applicant@example.com",
        address: admissionAppForm.address.trim() || activeTenant.city,
        feeAmount: totalFee,
        includeProspectusKit,
        paymentStatus: "PAID",
        upiTransactionId: txnId,
        upiApp: methodDisplay,
        examDate: "2027-01-10",
        examTime: admissionAppForm.examSlot,
        examCenter: `${activeTenant.shortName} Main Block, Hall 102`,
        rollNumber: rollNo,
        submittedAt: "15 Dec 2026, 02:17 AM"
      };
      setApplications((prev) => [finalizedRecord, ...prev]);
      setConfirmedAdmissionRecord(finalizedRecord);
      setAdmissionStep(3);
      showToast(
        "Admission Fee Paid & Verified!",
        `Application ${appId} confirmed via ${methodDisplay}. Admit Card & Receipt ready.`
      );
    };
    const handleLogout = () => {
      const prevName = currentUser?.name;
      setCurrentUser(null);
      setActiveTab("home");
      setMobileMenuOpen(false);
      setBusFleetCategory("student");
      setSelectedBusId("BUS-01");
      setSelectedGradeFilter("All");
      setJobTrackQuery("");
      showToast("Logged Out", `Signed out from ${prevName || "your session"}.`, "info");
    };
    const handleConfirmUpiPayment = () => {
      if (!upiModalApp) return;
      const finalTxnId = upiTxnInput.trim() || `UPI${Date.now()}`;
      const updatedApp = {
        ...upiModalApp,
        paymentStatus: "PAID",
        upiTransactionId: finalTxnId,
        upiApp: selectedUpiApp
      };
      setApplications(
        (prev) => prev.map((a) => a.applicationId === updatedApp.applicationId ? updatedApp : a)
      );
      setUpiModalApp(null);
      setAdmitCardApp(updatedApp);
      showToast("UPI Payment Verified!", `Admit Card ${updatedApp.rollNumber} is now ready.`);
    };
    const handleOpenFeeCheckout = (record, feeType) => {
      setFeeCheckoutModal({ record, feeType });
      setSelectedFeePayMethod("UPI");
      setFeeCardForm((prev) => ({
        ...prev,
        name: record.parentName || "Parent / Guardian"
      }));
    };
    const handleConfirmStudentFeePayment = (e) => {
      e.preventDefault();
      if (!feeCheckoutModal) return;
      const { record, feeType } = feeCheckoutModal;
      const totalPayable = feeType === "school" ? record.schoolFeeAmount : feeType === "bus" ? record.busFeeAmount : record.schoolFeeAmount + record.busFeeAmount;
      if (selectedFeePayMethod === "UPI") {
        const purposeText = feeType === "school" ? record.schoolFeeTerm : feeType === "bus" ? record.busFeeTerm : `${record.schoolFeeTerm} + Transport Fee`;
        setUpiQrUtrInput(`UPI${Math.floor(1e11 + Math.random() * 9e11)}`);
        setUpiQrCountdown(599);
        setUpiVpaCopied(false);
        setFeeCheckoutModal(null);
        setUpiQrModal({
          source: "student_fee",
          record,
          feeType,
          amount: totalPayable,
          payeeName: activeTenant.name,
          vpa: activeTenant.upiMerchantVpa,
          purpose: purposeText,
          payerLabel: `${record.studentName} (${record.rollNo} \u2022 ${record.grade}-${record.section})`,
          selectedApp: feeUpiApp,
          payerUpiId: feeUpiIdInput
        });
        return;
      }
      finalizeStudentFeePaymentRecord(
        record,
        feeType,
        `TXN-2026-${Math.floor(1e4 + Math.random() * 89999)}`
      );
    };
    const finalizeStudentFeePaymentRecord = (record, feeType, customTxnId) => {
      const generatedTxnId = customTxnId || `TXN-2026-${Math.floor(1e4 + Math.random() * 89999)}`;
      const nowLabel = "15 Dec 2026, 02:17 AM";
      let methodLabel = "";
      if (selectedFeePayMethod === "UPI") {
        methodLabel = `UPI (${feeUpiApp})`;
      } else if (selectedFeePayMethod === "CARD") {
        methodLabel = "Credit / Debit Card";
      } else if (selectedFeePayMethod === "NETBANKING") {
        methodLabel = `Net Banking (${feeBankName})`;
      } else {
        methodLabel = `Wallet (${feeWalletName})`;
      }
      let updatedRecord = null;
      setStudentFees(
        (prev) => prev.map((item) => {
          if (item.rollNo !== record.rollNo) return item;
          const nextItem = { ...item };
          if (feeType === "school" || feeType === "combined") {
            nextItem.schoolFeeStatus = "PAID";
            nextItem.schoolFeePaidDate = nowLabel;
            nextItem.schoolFeeTxnId = generatedTxnId;
            nextItem.schoolFeeMethod = methodLabel;
          }
          if (feeType === "bus" || feeType === "combined") {
            nextItem.busFeeStatus = "PAID";
            nextItem.busFeePaidDate = nowLabel;
            nextItem.busFeeTxnId = feeType === "combined" ? `TXN-2026-${Math.floor(1e4 + Math.random() * 89999)}` : generatedTxnId;
            nextItem.busFeeMethod = methodLabel;
          }
          updatedRecord = nextItem;
          return nextItem;
        })
      );
      setFeeCheckoutModal(null);
      if (updatedRecord) {
        setFeeReceiptModal({ record: updatedRecord, receiptScope: feeType });
      }
      const paidLabel = feeType === "school" ? "Academic Tuition Fee" : feeType === "bus" ? "Campus Transport Fee" : "Combined Tuition & Transport Fees";
      showToast(
        "Payment Successful!",
        `${paidLabel} routed to ${activeTenant.shortName} via ${methodLabel}. Receipt ${generatedTxnId} generated.`
      );
    };
    const billingTotal = (inv) => {
      const base = inv.students * PLATFORM_RATE;
      return Math.round((base + base * PLATFORM_GST) * 100) / 100;
    };
    const billingMethodLabel = (method) => {
      if (method === "UPI") return `UPI (${feeUpiApp})`;
      if (method === "CARD") return "Credit / Debit Card";
      if (method === "NETBANKING") return `Net Banking (${feeBankName})`;
      if (method === "WALLET") return `Wallet (${feeWalletName})`;
      return "Bank Transfer (NEFT / IMPS / RTGS)";
    };
    const handleOpenBillingPay = (inv) => {
      setBillingPayModal({ invoice: inv });
      setBillingMethod("UPI");
      setBillingBankUtr("");
    };
    const finalizeBillingPayment = (inv, methodLabel, txnId) => {
      setPlatformInvoices(
        (prev) => prev.map(
          (i) => i.id === inv.id ? { ...i, status: "PAID", daysOverdue: void 0, paidVia: methodLabel, paidTxn: txnId } : i
        )
      );
      setBillingPayModal(null);
      showToast(
        "Payment Successful!",
        `${inv.id} paid via ${methodLabel}. Reference ${txnId}. (Demo: no real money moved.)`
      );
    };
    const handleConfirmBillingPay = (e) => {
      e.preventDefault();
      if (!billingPayModal) return;
      const inv = billingPayModal.invoice;
      const amount = billingTotal(inv);
      if (billingMethod === "UPI") {
        setUpiQrUtrInput(`UPI${Math.floor(1e11 + Math.random() * 9e11)}`);
        setUpiQrCountdown(599);
        setUpiVpaCopied(false);
        setBillingPayModal(null);
        setUpiQrModal({
          source: "platform_invoice",
          invoice: inv,
          amount,
          payeeName: "EduCloud Platform Billing",
          vpa: PLATFORM_VPA,
          purpose: `${inv.id} \u2022 ${inv.period} platform subscription`,
          payerLabel: `${activeTenant.name} \u2022 ${inv.students.toLocaleString("en-IN")} students`,
          methodLabel: billingMethodLabel("UPI")
        });
        return;
      }
      const ref = billingMethod === "BANK" && billingBankUtr.trim() ? billingBankUtr.trim() : `PB-${Math.floor(1e5 + Math.random() * 899999)}`;
      finalizeBillingPayment(inv, billingMethodLabel(billingMethod), ref);
    };
    const handleVerifyLargeUpiQrPayment = () => {
      if (!upiQrModal) return;
      const verifiedUtr = upiQrUtrInput.trim() || `UPI${Math.floor(1e11 + Math.random() * 9e11)}`;
      const activeQrContext = upiQrModal;
      setUpiQrModal(null);
      if (activeQrContext.source === "admission") {
        finalizeAdmissionPaymentRecord(verifiedUtr);
      } else if (activeQrContext.source === "platform_invoice") {
        finalizeBillingPayment(activeQrContext.invoice, activeQrContext.methodLabel, verifiedUtr);
      } else if (activeQrContext.source === "student_fee") {
        finalizeStudentFeePaymentRecord(
          activeQrContext.record,
          activeQrContext.feeType,
          verifiedUtr
        );
      }
    };
    const handleCancelLargeUpiQrModal = () => {
      if (!upiQrModal) return;
      const prevContext = upiQrModal;
      setUpiQrModal(null);
      if (prevContext.source === "platform_invoice" && prevContext.invoice) {
        setBillingPayModal({ invoice: prevContext.invoice });
        setBillingMethod("UPI");
      }
      if (prevContext.source === "student_fee" && prevContext.record) {
        setFeeCheckoutModal({
          record: prevContext.record,
          feeType: prevContext.feeType
        });
      }
      showToast(
        "UPI Scan Cancelled",
        "You can retry UPI payment or switch to Card, Net Banking, or Wallet.",
        "info"
      );
    };
    const handleUpdateJobStatus = (applicationId, newStatus) => {
      setJobApplications(
        (prev) => prev.map((app) => app.applicationId === applicationId ? { ...app, status: newStatus } : app)
      );
      showToast("Candidate Status Updated", `${applicationId} marked as "${newStatus}".`);
    };
    const handlePrintStudentFeeReceipt = (record, scope = "school") => {
      if (!record) return;
      const includeSchool = (scope === "school" || scope === "combined") && record.schoolFeeStatus === "PAID";
      const includeBus = (scope === "bus" || scope === "combined") && record.busFeeStatus === "PAID";
      if (!includeSchool && !includeBus) {
        showToast(
          "No Paid Fee Selected",
          "Please complete the fee payment before printing a receipt.",
          "error"
        );
        return;
      }
      const totalPaid = (includeSchool ? record.schoolFeeAmount : 0) + (includeBus ? record.busFeeAmount : 0);
      const receiptTitle = includeSchool && includeBus ? "Consolidated Tuition & Transport Fee Receipt" : includeSchool ? "Official Academic Tuition Fee Receipt" : "Official Campus Transport Fee Receipt";
      const receiptNo = includeSchool ? record.schoolFeeTxnId || `RCPT-${record.rollNo}` : record.busFeeTxnId || `RCPT-${record.rollNo}`;
      const rowsHtml = `
      ${includeSchool ? `<tr>
              <td>1</td>
              <td>
                <strong>${record.schoolFeeTerm}</strong><br/>
                <span style="color:#64748b;font-size:11px;">Paid via ${record.schoolFeeMethod} \u2022 Txn ID: ${record.schoolFeeTxnId} (${record.schoolFeePaidDate})</span>
              </td>
              <td><span style="color:#065f46;font-weight:800;">PAID</span></td>
              <td class="num">\u20B9${record.schoolFeeAmount.toLocaleString("en-IN")}.00</td>
            </tr>` : ""}
      ${includeBus ? `<tr>
              <td>${includeSchool ? "2" : "1"}</td>
              <td>
                <strong>${record.busFeeTerm}</strong><br/>
                <span style="color:#64748b;font-size:11px;">Route: ${record.busRoute} \u2022 Paid via ${record.busFeeMethod} \u2022 Txn ID: ${record.busFeeTxnId} (${record.busFeePaidDate})</span>
              </td>
              <td><span style="color:#065f46;font-weight:800;">PAID</span></td>
              <td class="num">\u20B9${record.busFeeAmount.toLocaleString("en-IN")}.00</td>
            </tr>` : ""}
    `;
      const bodyHtml = `
      <div class="header">
        <div>
          <h1 class="school-title">${activeTenant.name.toUpperCase()}</h1>
          <p class="school-sub">${activeTenant.affiliation}</p>
          <p class="school-sub">Accounts &amp; Student Fee Treasury \u2022 Phone: ${activeTenant.phone}</p>
        </div>
        <div style="text-align:right;">
          <span class="badge">Payment Verified \u2022 Paid</span>
          <p style="font-size:11px;font-weight:700;margin:6px 0 0 0;">Receipt No: ${receiptNo}</p>
        </div>
      </div>

      <div class="doc-title">${receiptTitle}</div>

      <div class="meta-grid">
        <div class="meta-row"><span class="lbl">Student Name:</span> <span class="val">${record.studentName}</span></div>
        <div class="meta-row"><span class="lbl">Enrollment / Roll No:</span> <span class="val">${record.rollNo}</span></div>
        <div class="meta-row"><span class="lbl">${terms.unitLabel}:</span> <span class="val">${record.grade} - Section ${record.section}</span></div>
        <div class="meta-row"><span class="lbl">Academic Session:</span> <span class="val">2026\u20132027</span></div>
        <div class="meta-row"><span class="lbl">Parent / Guardian:</span> <span class="val">${record.parentName}</span></div>
        <div class="meta-row"><span class="lbl">Registered Mobile:</span> <span class="val">${record.parentPhone}</span></div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:45px;">#</th>
            <th>Fee Head &amp; Payment Reference</th>
            <th style="width:90px;">Status</th>
            <th class="num" style="width:130px;">Amount Paid</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="total-row">
            <td colspan="3">TOTAL AMOUNT RECEIVED (INR)</td>
            <td class="num">\u20B9${totalPaid.toLocaleString("en-IN")}.00</td>
          </tr>
        </tbody>
      </table>

      <div class="footer">
        <div>
          <p style="margin:0;font-weight:700;color:#0f172a;">Computer-Generated Official E-Receipt</p>
          <p style="margin:2px 0 0 0;">Settled directly to ${activeTenant.name} (${activeTenant.razorpayAccountId}).</p>
        </div>
        <div class="seal">
          ${activeTenant.shortName}<br/>Accounts Verified
        </div>
      </div>
    `;
      printDocumentHtml(
        `${receiptTitle} - ${record.studentName}`,
        bodyHtml,
        activeTenant.primaryHex
      );
      showToast("Opening Print Preview", `Preparing ${receiptTitle} for ${record.studentName}...`, "info");
    };
    const handlePrintAdmissionReceipt = (app) => {
      if (!app) return;
      const bodyHtml = `
      <div class="header">
        <div>
          <h1 class="school-title">${activeTenant.name.toUpperCase()}</h1>
          <p class="school-sub">${activeTenant.affiliation}</p>
          <p class="school-sub">Admissions &amp; Entrance Assessment Cell \u2022 Session 2027\u201328</p>
        </div>
        <div style="text-align:right;">
          <span class="badge">Fee Paid \u2022 Confirmed</span>
          <p style="font-size:11px;font-weight:700;margin:6px 0 0 0;">App ID: ${app.applicationId}</p>
        </div>
      </div>

      <div class="doc-title">Official Admission Registration Fee Receipt</div>

      <div class="meta-grid">
        <div class="meta-row"><span class="lbl">Candidate Name:</span> <span class="val">${app.studentName}</span></div>
        <div class="meta-row"><span class="lbl">Entrance Roll No:</span> <span class="val">${app.rollNumber}</span></div>
        <div class="meta-row"><span class="lbl">Applying ${terms.unitShort}:</span> <span class="val">${app.applyingGrade}</span></div>
        <div class="meta-row"><span class="lbl">Parent / Guardian:</span> <span class="val">${app.parentName}</span></div>
        <div class="meta-row"><span class="lbl">Payment Mode:</span> <span class="val">${app.upiApp}</span></div>
        <div class="meta-row"><span class="lbl">Transaction / UTR ID:</span> <span class="val">${app.upiTransactionId}</span></div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:45px;">#</th>
            <th>Admission Fee Description</th>
            <th style="width:90px;">Status</th>
            <th class="num" style="width:130px;">Amount Paid</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td><strong>2027\u201328 Admission Registration &amp; Entrance Assessment Fee</strong></td>
            <td><span style="color:#065f46;font-weight:800;">PAID</span></td>
            <td class="num">\u20B91,500.00</td>
          </tr>
          ${app.includeProspectusKit ? `<tr>
                  <td>2</td>
                  <td><strong>Printed Prospectus &amp; Past Entrance Sample Test Kit</strong></td>
                  <td><span style="color:#065f46;font-weight:800;">PAID</span></td>
                  <td class="num">\u20B9300.00</td>
                </tr>` : ""}
          <tr class="total-row">
            <td colspan="3">TOTAL ADMISSION FEE PAID (INR)</td>
            <td class="num">\u20B9${app.feeAmount.toLocaleString("en-IN")}.00</td>
          </tr>
        </tbody>
      </table>

      <div class="footer">
        <div>
          <p style="margin:0;font-weight:700;color:#0f172a;">Exam Center: ${app.examCenter}</p>
          <p style="margin:2px 0 0 0;">Date &amp; Slot: ${app.examDate} \u2022 ${app.examTime}</p>
        </div>
        <div class="seal">
          ${activeTenant.shortName}<br/>Admissions Verified
        </div>
      </div>
    `;
      printDocumentHtml(
        `Admission Fee Receipt - ${app.applicationId}`,
        bodyHtml,
        activeTenant.primaryHex
      );
    };
    const handlePrintAdmitCard = (app) => {
      if (!app) return;
      const bodyHtml = `
      <div class="header">
        <div>
          <h1 class="school-title">${activeTenant.name.toUpperCase()}</h1>
          <p class="school-sub">${activeTenant.affiliation}</p>
          <p class="school-sub">Controller of Entrance Examinations \u2022 Academic Session 2027\u201328</p>
        </div>
        <div style="text-align:right;">
          <span class="badge">Hall Ticket \u2022 Verified</span>
          <p style="font-size:12px;font-weight:900;color:${activeTenant.primaryHex};margin:6px 0 0 0;">Roll: ${app.rollNumber}</p>
        </div>
      </div>

      <div class="doc-title">Entrance Assessment Admit Card / Hall Ticket</div>

      <div class="meta-grid">
        <div class="meta-row"><span class="lbl">Candidate Name:</span> <span class="val">${app.studentName}</span></div>
        <div class="meta-row"><span class="lbl">Application ID:</span> <span class="val">${app.applicationId}</span></div>
        <div class="meta-row"><span class="lbl">Applying ${terms.unitShort}:</span> <span class="val">${app.applyingGrade}</span></div>
        <div class="meta-row"><span class="lbl">Parent / Guardian:</span> <span class="val">${app.parentName} (${app.parentPhone})</span></div>
        <div class="meta-row"><span class="lbl">Exam Date &amp; Time:</span> <span class="val">${app.examDate} \u2022 ${app.examTime}</span></div>
        <div class="meta-row"><span class="lbl">Examination Venue:</span> <span class="val">${app.examCenter}</span></div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Important Candidate Instructions</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1. Please report to the Examination Center at least 30 minutes prior to the scheduled reporting time.</td></tr>
          <tr><td>2. Carry a printed copy of this Hall Ticket along with a valid Photo ID proof.</td></tr>
          <tr><td>3. Fee Settlement Reference: <strong>${app.upiTransactionId}</strong> (${app.upiApp} \u2014 \u20B9${app.feeAmount.toLocaleString("en-IN")}).</td></tr>
        </tbody>
      </table>

      <div class="footer">
        <div>
          <p style="margin:0;font-weight:700;color:#0f172a;">Candidate / Guardian Signature</p>
          <p style="margin:14px 0 0 0;">______________________________</p>
        </div>
        <div class="seal">
          Controller of Exams<br/>${activeTenant.shortName}
        </div>
      </div>
    `;
      printDocumentHtml(`Admit Card - ${app.rollNumber}`, bodyHtml, activeTenant.primaryHex);
    };
    const handlePrintReportCard = (student) => {
      if (!student) return;
      const totalObtained = student.subjects.reduce((acc, s) => acc + s.obtained, 0);
      const totalMax = student.subjects.reduce((acc, s) => acc + s.max, 0);
      const overallPct = totalMax > 0 ? Math.round(totalObtained / totalMax * 1e3) / 10 : 0;
      const overallGradeObj = calculateGrade(overallPct);
      const isPending = Boolean(student.isPendingEvaluation);
      const sameGradePeers = studentResults.filter((s) => s.grade === student.grade && !s.isPendingEvaluation).map((s) => ({
        studentId: s.studentId,
        total: s.subjects.reduce((sum, sub) => sum + sub.obtained, 0)
      })).sort((a, b) => b.total - a.total);
      const rankIndex = sameGradePeers.findIndex((p) => p.studentId === student.studentId);
      const classRankLabel = isPending ? "Pending Evaluation" : rankIndex >= 0 ? `#${rankIndex + 1} in ${student.grade}` : "Top 10%";
      const resultStatusLabel = isPending ? "EVALUATION PENDING" : overallPct >= 33 ? "PASSED / PROMOTED" : "COMPARTMENT / RE-TEST";
      const getSubjectRemark = (pct) => {
        if (isPending) return "Evaluation Pending";
        if (pct >= 90) return "Outstanding Mastery";
        if (pct >= 80) return "Commendable Performance";
        if (pct >= 70) return "Very Good Progress";
        if (pct >= 60) return "Satisfactory";
        return "Needs Focused Practice";
      };
      const subjectRowsHtml = student.subjects.map((sub, idx) => {
        const subPct = sub.max > 0 ? Math.round(sub.obtained / sub.max * 100) : 0;
        const subGrade = calculateGrade(subPct);
        return `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${sub.name}</strong></td>
            <td class="num">${sub.max}</td>
            <td class="num"><strong>${isPending ? "\u2014" : sub.obtained}</strong></td>
            <td class="num">${isPending ? "\u2014" : `${subPct}%`}</td>
            <td style="text-align:center;font-weight:800;color:${activeTenant.primaryHex};">${isPending ? "Pending" : subGrade.grade}</td>
            <td style="color:#475569;">${getSubjectRemark(subPct)}</td>
          </tr>
        `;
      }).join("");
      const bodyHtml = `
      <div class="header">
        <div>
          <h1 class="school-title">${activeTenant.name.toUpperCase()}</h1>
          <p class="school-sub">${activeTenant.affiliation}</p>
          <p class="school-sub">Academic Session 2026\u201327 \u2022 Official Statement of Marks</p>
        </div>
        <div style="text-align:right;">
          <span class="badge">${resultStatusLabel}</span>
          <p style="font-size:11px;font-weight:700;margin:6px 0 0 0;">ID: ${student.studentId}</p>
        </div>
      </div>

      <div class="doc-title">Official Academic Report Card \u2014 ${student.examCycle}</div>

      <div class="meta-grid">
        <div class="meta-row"><span class="lbl">Student Name:</span> <span class="val">${student.studentName}</span></div>
        <div class="meta-row"><span class="lbl">Roll No. / ID:</span> <span class="val">Roll #${student.rollNo} (${student.studentId})</span></div>
        <div class="meta-row"><span class="lbl">${terms.unitLabel}:</span> <span class="val">${student.grade} - Section ${student.section}</span></div>
        <div class="meta-row"><span class="lbl">Parent / Guardian:</span> <span class="val">${student.parentName || "Registered Guardian"}</span></div>
        <div class="meta-row"><span class="lbl">Attendance:</span> <span class="val">${student.attendance}</span></div>
        <div class="meta-row"><span class="lbl">Batch Rank:</span> <span class="val">${classRankLabel}</span></div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:40px;">#</th>
            <th>Subject / Course Name</th>
            <th class="num" style="width:85px;">Max Marks</th>
            <th class="num" style="width:105px;">Marks Obtained</th>
            <th class="num" style="width:85px;">Percentage</th>
            <th style="width:70px;text-align:center;">Grade</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          ${subjectRowsHtml}
          <tr class="total-row">
            <td colspan="2">GRAND TOTAL / AGGREGATE</td>
            <td class="num">${totalMax}</td>
            <td class="num">${isPending ? "\u2014" : totalObtained}</td>
            <td class="num">${isPending ? "\u2014" : `${overallPct}%`}</td>
            <td style="text-align:center;">${isPending ? "\u2014" : overallGradeObj.grade}</td>
            <td>${resultStatusLabel}</td>
          </tr>
        </tbody>
      </table>

      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;font-size:12px;color:#1e3a8a;margin-bottom:24px;">
        <strong>Faculty Advisor Remarks:</strong> ${student.teacherRemarks}
      </div>

      <div class="footer" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;text-align:center;align-items:end;">
        <div>
          <p style="margin:26px 0 4px 0;border-top:1px solid #64748b;padding-top:6px;font-weight:700;color:#0f172a;">Class / Faculty Advisor</p>
          <p style="margin:0;font-size:10px;color:#64748b;">Verified &amp; Evaluated</p>
        </div>
        <div>
          <p style="margin:26px 0 4px 0;border-top:1px solid #64748b;padding-top:6px;font-weight:700;color:#0f172a;">Examination Controller</p>
          <p style="margin:0;font-size:10px;color:#64748b;">Academic Assessment Cell</p>
        </div>
        <div>
          <div class="seal" style="margin-bottom:6px;">${activeTenant.shortName}<br/>Official Seal</div>
          <p style="margin:0;border-top:1px solid #64748b;padding-top:6px;font-weight:700;color:#0f172a;">${terms.headLabel}</p>
        </div>
      </div>
    `;
      printDocumentHtml(
        `Report Card - ${student.studentName} (${student.studentId})`,
        bodyHtml,
        activeTenant.primaryHex
      );
      showToast(
        "Opening Report Card Print Preview",
        `Preparing Official Report Card for ${student.studentName} (${student.grade})...`,
        "info"
      );
    };
    const handlePublishNewJob = (e) => {
      e.preventDefault();
      if (!newJobForm.title.trim()) {
        showToast("Job Title Required", "Please enter a position title before publishing.", "error");
        return;
      }
      const newOpening = {
        id: `JOB-2026-0${jobOpenings.length + 1}`,
        title: newJobForm.title.trim(),
        category: newJobForm.category,
        department: newJobForm.department,
        employmentType: "Full-Time",
        experience: newJobForm.experience,
        qualification: newJobForm.qualification,
        salaryRange: newJobForm.salaryRange,
        vacancies: Number(newJobForm.vacancies) || 1,
        deadline: newJobForm.deadline,
        responsibilities: [
          `Deliver high-standard academic or operational excellence at ${activeTenant.name}.`,
          "Collaborate with campus leadership, faculty, and students through the ERP portal."
        ]
      };
      setJobOpenings((prev) => [newOpening, ...prev]);
      setNewJobForm((prev) => ({ ...prev, title: "" }));
      showToast("Vacancy Published", `"${newOpening.title}" is now live on the Careers board.`);
    };
    const isHeadmaster = currentUser?.role === "headmaster";
    const isTeacher = currentUser?.role === "teacher";
    const isOutsider = currentUser?.role === "outsider";
    const isStudentParent = currentUser?.role === "student_parent";
    const isAdmissionApplicant = currentUser?.role === "admission";
    const isBusStaff = currentUser?.role === "bus_staff";

    const lockedStudentGrade = isStudentParent ? currentUser?.grade || terms.defaultUnit : null;
    const lockedStudentId = isStudentParent ? currentUser?.studentId : null;
    const tenantUnitsList = terms.unitsList;
    const visibleSchoolPeriods = useMemo(() => {
      if (isStudentParent) {
        return schoolPeriods.filter((p) => p.grade === lockedStudentGrade);
      }
      if (isTeacher && currentUser) {
        const teacherNameLower = (currentUser.name || "").trim().toLowerCase();
        const directMatches = schoolPeriods.filter(
          (p) => p.teacher.trim().toLowerCase() === teacherNameLower && tenantUnitsList.includes(p.grade)
        );
        if (directMatches.length > 0) return directMatches;
        return schoolPeriods.filter(
          (p) => p.teacher === "Mrs. Sunita Verma" && tenantUnitsList.includes(p.grade)
        );
      }
      if (selectedPeriodGrade === "All Classes") {
        return schoolPeriods.filter((p) => tenantUnitsList.includes(p.grade));
      }
      return schoolPeriods.filter((p) => p.grade === selectedPeriodGrade);
    }, [
      schoolPeriods,
      isStudentParent,
      lockedStudentGrade,
      isTeacher,
      currentUser,
      selectedPeriodGrade,
      tenantUnitsList
    ]);
    const handleSaveSchoolPeriodSlot = (e) => {
      e.preventDefault();
      if (!periodForm.subject.trim() || !periodForm.teacher.trim()) {
        showToast("Missing Fields", "Please enter both Subject and Assigned Faculty.", "error");
        return;
      }
      const timeObj = PERIOD_TIME_SLOTS.find((t) => t.period === Number(periodForm.period));
      const slotTime = timeObj ? timeObj.time : "08:00 AM - 08:45 AM";
      setSchoolPeriods((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.day === periodForm.day && item.grade === periodForm.grade && item.period === Number(periodForm.period)
        );
        const updatedSlot = {
          id: existingIdx >= 0 ? prev[existingIdx].id : `PRD-${periodForm.grade.replace(/\s+/g, "")}-${periodForm.day.slice(0, 3).toUpperCase()}-P${periodForm.period}`,
          day: periodForm.day,
          grade: periodForm.grade,
          period: Number(periodForm.period),
          time: slotTime,
          subject: periodForm.subject.trim(),
          teacher: periodForm.teacher.trim(),
          room: periodForm.room.trim() || "Room 101"
        };
        if (existingIdx >= 0) {
          const copy = [...prev];
          copy[existingIdx] = updatedSlot;
          return copy;
        }
        return [...prev, updatedSlot];
      });
      setSelectedPeriodDay(periodForm.day);
      setPeriodForm((prev) => ({ ...prev, subject: "" }));
      showToast(
        "Timetable Slot Updated",
        `${periodForm.grade} \u2022 ${periodForm.day} Period ${periodForm.period} updated live.`
      );
    };
    const activeStudentFeeRecord = useMemo(() => {
      if (!isStudentParent) return null;
      if (lockedStudentId) {
        const exact = studentFees.find(
          (f) => f.rollNo.toLowerCase() === lockedStudentId.toLowerCase()
        );
        if (exact) return exact;
      }
      const unitMatch = studentFees.find((f) => tenantUnitsList.includes(f.grade));
      return unitMatch || studentFees[0] || null;
    }, [isStudentParent, studentFees, lockedStudentId, tenantUnitsList]);
    const filteredExams = useMemo(() => {
      return examSchedules.filter((ex) => {
        const inTenantScope = isStudentParent ? ex.grade === lockedStudentGrade : selectedGradeFilter === "All" ? tenantUnitsList.includes(ex.grade) : ex.grade === selectedGradeFilter;
        const cycleMatch = selectedCycleFilter === "All" || ex.examCycle === selectedCycleFilter;
        return inTenantScope && cycleMatch;
      });
    }, [
      examSchedules,
      isStudentParent,
      lockedStudentGrade,
      selectedGradeFilter,
      selectedCycleFilter,
      tenantUnitsList
    ]);
    const visibleStudentsList = useMemo(() => {
      if (isStudentParent) {
        if (lockedStudentId) {
          const exact = studentResults.filter(
            (s) => s.studentId.toLowerCase() === lockedStudentId.toLowerCase()
          );
          if (exact.length > 0) return exact;
        }
        const gradeMatches = studentResults.filter((s) => s.grade === lockedStudentGrade);
        return gradeMatches.length > 0 ? [gradeMatches[0]] : [studentResults[0]];
      }
      const q = resultSearch.trim().toLowerCase();
      const scoped = studentResults.filter((s) => tenantUnitsList.includes(s.grade));
      const list = scoped.length > 0 ? scoped : studentResults;
      if (!q) return list;
      return list.filter(
        (s) => s.studentName.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.grade.toLowerCase().includes(q)
      );
    }, [
      studentResults,
      isStudentParent,
      lockedStudentId,
      lockedStudentGrade,
      resultSearch,
      tenantUnitsList
    ]);
    const activeStudentResult = useMemo(() => {
      if (isStudentParent) {
        return visibleStudentsList[0] || studentResults[0];
      }
      return visibleStudentsList.find((s) => s.studentId === selectedStudentId) || visibleStudentsList[0] || studentResults[0];
    }, [isStudentParent, visibleStudentsList, selectedStudentId, studentResults]);
    const activeFleetRoutes = useMemo(() => {
      if (isHeadmaster && busFleetCategory === "staff") {
        return STAFF_BUS_ROUTES;
      }
      return STUDENT_BUS_ROUTES;
    }, [isHeadmaster, busFleetCategory]);
    const activeBus = useMemo(() => {
      return activeFleetRoutes.find((b) => b.id === selectedBusId) || activeFleetRoutes[0];
    }, [activeFleetRoutes, selectedBusId]);
    const isLiveBus = !!live && activeBus.id === "BUS-01";
    const liveProgress = isLiveBus && live.stops && live.stops.length > 1 ? projectLiveProgress(live.stops, live.lat, live.lng) : null;
    const activeBusProgress = liveProgress ?? (busProgress[activeBus.id] ?? 0.4);
    const liveEta = isLiveBus && live.tripRunning && Array.isArray(live.etaMinutes) && live.etaMinutes.length ? live.etaMinutes[live.etaMinutes.length - 1] : null;
    const displaySpeed = isLiveBus ? live.speedKmh : activeBus.speedKmh;
    const activeBusCoords = useMemo(
      () => interpolatePosition(activeBus.stops, activeBusProgress),
      [activeBus, activeBusProgress]
    );
    const liveLabel = !isLiveBus ? null : live.status === "offline" ? { text: `Bus offline \u2022 last seen ${live.secondsAgo}s ago`, cls: "bg-rose-100 text-rose-800" } : live.status === "finished" ? { text: "Trip finished \u2022 bus parked at campus", cls: "bg-slate-200 text-slate-700" } : !live.tripRunning ? { text: "Bus parked \u2022 trip not started", cls: "bg-amber-100 text-amber-800" } : { text: `Live GPS \u2022 updated ${live.secondsAgo}s ago`, cls: "bg-emerald-100 text-emerald-800" };
    const dynamicEtaMinutes = liveEta != null ? Math.max(1, Math.round(liveEta)) : Math.max(1, Math.round((1 - activeBusProgress) * 24));
    const filteredJobOpenings = useMemo(() => {
      if (jobCategoryFilter === "All") return jobOpenings;
      return jobOpenings.filter((j) => j.category === jobCategoryFilter);
    }, [jobOpenings, jobCategoryFilter]);
    const myJobApplications = useMemo(() => {
      if (!isOutsider || !currentUser) return jobApplications;
      return jobApplications.filter((app) => {
        if (app.ownerUserId && app.ownerUserId === currentUser.id) return true;
        if (currentUser.email && app.email && app.email.toLowerCase() === currentUser.email.toLowerCase()) {
          return true;
        }
        if (currentUser.phone && app.phone && app.phone.replace(/\s+/g, "") === currentUser.phone.replace(/\s+/g, "")) {
          return true;
        }
        if (currentUser.name && app.applicantName && app.applicantName.toLowerCase() === currentUser.name.toLowerCase()) {
          return true;
        }
        return false;
      });
    }, [isOutsider, currentUser, jobApplications]);
    const trackedJobApplications = useMemo(() => {
      const baseList = isOutsider ? myJobApplications : jobApplications;
      const q = jobTrackQuery.trim().toLowerCase();
      if (!q) return baseList;
      return baseList.filter(
        (app) => app.applicationId.toLowerCase().includes(q) || app.applicantName.toLowerCase().includes(q) || app.roleTitle.toLowerCase().includes(q) || app.phone.toLowerCase().includes(q)
      );
    }, [isOutsider, myJobApplications, jobApplications, jobTrackQuery]);
    const feeLedgerStats = useMemo(() => {
      let schoolCollected = 0;
      let schoolPaidCount = 0;
      let busCollected = 0;
      let busPaidCount = 0;
      let totalPendingAmount = 0;
      let studentsWithPendingCount = 0;
      studentFees.forEach((f) => {
        if (f.schoolFeeStatus === "PAID") {
          schoolCollected += f.schoolFeeAmount;
          schoolPaidCount += 1;
        } else {
          totalPendingAmount += f.schoolFeeAmount;
        }
        if (f.busFeeStatus === "PAID") {
          busCollected += f.busFeeAmount;
          busPaidCount += 1;
        } else {
          totalPendingAmount += f.busFeeAmount;
        }
        if (f.schoolFeeStatus === "PENDING" || f.busFeeStatus === "PENDING") {
          studentsWithPendingCount += 1;
        }
      });
      return {
        schoolCollected,
        schoolPaidCount,
        busCollected,
        busPaidCount,
        totalPendingAmount,
        studentsWithPendingCount,
        totalStudents: studentFees.length
      };
    }, [studentFees]);
    const filteredFeeLedger = useMemo(() => {
      const q = ledgerSearchQuery.trim().toLowerCase();
      return studentFees.filter((f) => {
        const matchesQuery = !q || f.studentName.toLowerCase().includes(q) || f.rollNo.toLowerCase().includes(q) || f.parentName.toLowerCase().includes(q) || f.busRoute.toLowerCase().includes(q);
        const matchesGrade = ledgerGradeFilter === "ALL" || f.grade === ledgerGradeFilter;
        let matchesStatus = true;
        if (ledgerStatusFilter === "FULLY PAID") {
          matchesStatus = f.schoolFeeStatus === "PAID" && f.busFeeStatus === "PAID";
        } else if (ledgerStatusFilter === "SCHOOL FEE PENDING") {
          matchesStatus = f.schoolFeeStatus === "PENDING";
        } else if (ledgerStatusFilter === "BUS FEE PENDING") {
          matchesStatus = f.busFeeStatus === "PENDING";
        } else if (ledgerStatusFilter === "ANY PENDING") {
          matchesStatus = f.schoolFeeStatus === "PENDING" || f.busFeeStatus === "PENDING";
        }
        return matchesQuery && matchesGrade && matchesStatus;
      });
    }, [studentFees, ledgerSearchQuery, ledgerGradeFilter, ledgerStatusFilter]);
    const handleOpenJobModal = (job) => {
      setApplyModalJob(job);
      setJobApplicationForm({
        applicantName: currentUser?.name || "",
        email: currentUser?.email || "",
        phone: currentUser?.phone || "",
        roleTitle: job === "GENERAL" ? "General Faculty / Administrative Pool" : job.title,
        category: job === "GENERAL" ? "Teaching Faculty" : job.category,
        qualification: "M.Sc. / B.Ed. / NET Qualified",
        experienceYears: "3 Years",
        currentInstitution: "",
        expectedCtc: "",
        resumeFileName: "Candidate_Resume_2026.pdf (380 KB)",
        coverNote: ""
      });
    };
    const handleJobApplicationSubmit = (e) => {
      e.preventDefault();
      if (!jobApplicationForm.applicantName.trim() || !jobApplicationForm.phone.trim()) {
        showToast("Required Fields", "Please enter your Full Name and Mobile Number.", "error");
        return;
      }
      const newRefId = `HR-2026-${Math.floor(100 + Math.random() * 899)}`;
      const newRecord = {
        applicationId: newRefId,
        ownerUserId: currentUser?.id || null,
        jobId: applyModalJob === "GENERAL" ? "GEN-POOL" : applyModalJob.id,
        roleTitle: jobApplicationForm.roleTitle,
        category: jobApplicationForm.category,
        applicantName: jobApplicationForm.applicantName.trim(),
        email: jobApplicationForm.email.trim() || currentUser?.email || "applicant@example.com",
        phone: jobApplicationForm.phone.trim(),
        qualification: jobApplicationForm.qualification,
        experienceYears: jobApplicationForm.experienceYears,
        currentInstitution: jobApplicationForm.currentInstitution || "Not Specified",
        expectedCtc: jobApplicationForm.expectedCtc || "As per Institutional Norms",
        resumeFileName: jobApplicationForm.resumeFileName || "Candidate_Resume_2026.pdf (380 KB)",
        coverNote: jobApplicationForm.coverNote,
        appliedDate: "15 Dec 2026",
        status: "Under Review"
      };
      setJobApplications((prev) => [newRecord, ...prev]);
      setLatestJobReceipt(newRecord);
      setApplyModalJob(null);
      showToast("Application Submitted!", `Reference ID ${newRefId} generated.`);
    };
    const handleSaveStudentMarks = () => {
      setStudentResults(
        (prev) => prev.map((stu) => {
          if (stu.studentId !== editingStudentId) return stu;
          return {
            ...stu,
            isPendingEvaluation: false,
            subjects: draftMarks.map((d) => ({
              ...d,
              obtained: Math.max(0, Math.min(d.max, Number(d.obtained) || 0))
            }))
          };
        })
      );
      showToast("Marks Published Live", "Student report card updated in real time.");
    };
    const handlePublishNewExam = (e) => {
      e.preventDefault();
      if (!newExamForm.subject.trim() || !newExamForm.syllabus.trim()) {
        showToast("Missing Details", "Please enter Subject and Syllabus chapters.", "error");
        return;
      }
      const created = {
        id: `EX-${107 + examSchedules.length}`,
        examCycle: "Unit Test - III / Mid-Sem (December 2026)",
        grade: newExamForm.grade,
        subject: newExamForm.subject.trim(),
        date: newExamForm.date,
        time: `${formatExamTime(examStartTime)} - ${formatExamTime(examEndTime)}`,
        maxMarks: Number(newExamForm.maxMarks) || 50,
        room: newExamForm.room,
        syllabus: newExamForm.syllabus.trim()
      };
      setExamSchedules((prev) => [created, ...prev]);
      setNewExamForm((prev) => ({ ...prev, subject: "", syllabus: "" }));
      showToast("Exam Scheduled", `${created.grade} ${created.subject} added to timetable.`);
    };
    const activeTenantMonthlyBase = activeTenant.studentCount * PLATFORM_RATE;
    const activeTenantMonthlyGst = Math.round(activeTenantMonthlyBase * PLATFORM_GST * 100) / 100;
    const activeTenantMonthlyTotal = activeTenantMonthlyBase + activeTenantMonthlyGst;
    const inr2 = (n) => "\u20B9" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return /* @__PURE__ */ react_shim_default.createElement("div", { className: "min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans" }, toast && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3" }, /* @__PURE__ */ react_shim_default.createElement(
      CheckCircle2,
      {
        className: `w-5 h-5 shrink-0 mt-0.5 ${toast.type === "error" ? "text-rose-400" : toast.type === "info" ? "text-sky-400" : "text-emerald-400"}`
      }
    ), /* @__PURE__ */ react_shim_default.createElement("div", { className: "text-xs flex-1" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-sm" }, toast.title), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-300 mt-0.5" }, toast.message)), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setToast(null),
        className: "text-slate-400 hover:text-white cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-4 h-4" })
    )), !isClientPitchMode ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-slate-950 text-slate-200 border-b border-slate-800" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-extrabold" }, /* @__PURE__ */ react_shim_default.createElement(Layers, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "Model A SaaS Operator")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-slate-400 hidden sm:inline" }, "Tenant:"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: activeTenantId,
        onChange: (e) => {
          const nextId = e.target.value;
          setActiveTenantId(nextId);
          syncUrlParams(nextId, false);
          setCurrentUser(null);
          setActiveTab("home");
        },
        className: "px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-white font-bold text-xs cursor-pointer"
      },
      tenants.map((t) => /* @__PURE__ */ react_shim_default.createElement("option", { key: t.id, value: t.id }, t.name, " (", t.type === "college" ? "College" : "School", ")"))
    )), /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-sky-300 font-mono text-[11px] font-bold" }, /* @__PURE__ */ react_shim_default.createElement(Globe, { className: "w-3 h-3 text-sky-400" }), /* @__PURE__ */ react_shim_default.createElement("span", null, activeSubdomainHost))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "hidden xl:inline text-[11px] text-emerald-400 font-bold" }, inr2(activeTenantMonthlyTotal), "/mo"), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setIsClientPitchMode(true);
          syncUrlParams(activeTenantId, true);
          showToast(
            "Standalone Client View Active",
            `Showing ${activeSubdomainHost} exactly as the client sees it.`,
            "info"
          );
        },
        className: "px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[11px] flex items-center gap-1.5 shadow-sm cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Eye, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Client View (Pitch Mode)")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setSuperAdminTab("customize");
          setSuperAdminModalOpen(true);
        },
        className: "px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] flex items-center gap-1.5 shadow-sm cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Sliders, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "White-Label Customizer & SaaS Billing")
    )))) : /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setIsClientPitchMode(false);
          syncUrlParams(activeTenantId, false);
          showToast("Operator Console Restored", "Returned to Multi-Campus SaaS Operator view.", "info");
        },
        title: "Return to SaaS Operator Console",
        className: "fixed bottom-4 left-4 z-50 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-900 text-slate-200 hover:text-white border border-slate-700/80 shadow-lg backdrop-blur-md text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
      },
      /* @__PURE__ */ react_shim_default.createElement(Sliders, { className: "w-3 h-3 text-amber-300" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Operator Console")
    ), /* @__PURE__ */ react_shim_default.createElement("header", { className: "sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setActiveTab("home"),
        className: "flex items-center gap-3 text-left cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(
        "div",
        {
          className: "w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm",
          style: {
            backgroundColor: activeTenant.primaryHex,
            color: activeTenant.accentHex
          }
        },
        /* @__PURE__ */ react_shim_default.createElement(GraduationCap, { className: "w-6 h-6" })
      ),
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement("h1", { className: "text-base sm:text-lg font-black tracking-tight text-slate-900 leading-none" }, activeTenant.shortName), /* @__PURE__ */ react_shim_default.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${terms.isCollege ? "bg-indigo-100 text-indigo-900" : "bg-sky-100 text-sky-900"}`
        },
        terms.isCollege ? "College" : "School"
      )), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] font-bold text-slate-500 mt-0.5 line-clamp-1" }, activeTenant.tagline))
    )), /* @__PURE__ */ react_shim_default.createElement("nav", { className: "hidden lg:flex items-center gap-1" }, visibleNavItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: item.id,
          onClick: () => setActiveTab(item.id),
          style: isActive ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${isActive ? "text-white shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`
        },
        /* @__PURE__ */ react_shim_default.createElement(Icon, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ react_shim_default.createElement("span", null, item.label)
      );
    }), !currentUser ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2 ml-2 pl-2 border-l border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenAuthModal("login", "student_parent"),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-3.5 py-2 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer hover:opacity-95"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogIn, { className: "w-3.5 h-3.5", style: { color: activeTenant.accentHex } }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Login")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenAuthModal("register", "student_parent"),
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-3.5 py-2 rounded-xl text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer hover:opacity-95"
      },
      /* @__PURE__ */ react_shim_default.createElement(UserPlus, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Register")
    )) : /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleLogout,
        className: "ml-2 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogOut, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Logout")
    )), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setMobileMenuOpen(!mobileMenuOpen),
        className: "lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer",
        "aria-label": "Toggle Menu"
      },
      mobileMenuOpen ? /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" }) : /* @__PURE__ */ react_shim_default.createElement(Menu, { className: "w-5 h-5" })
    )), mobileMenuOpen && /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1.5 shadow-lg" }, visibleNavItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: item.id,
          onClick: () => {
            setActiveTab(item.id);
            setMobileMenuOpen(false);
          },
          style: isActive ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${isActive ? "text-white" : "text-slate-700 hover:bg-slate-100"}`
        },
        /* @__PURE__ */ react_shim_default.createElement(Icon, { className: "w-4 h-4" }),
        /* @__PURE__ */ react_shim_default.createElement("span", null, item.label)
      );
    }), !currentUser ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2 pt-2 border-t border-slate-100" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setMobileMenuOpen(false);
          handleOpenAuthModal("login", "student_parent");
        },
        style: { backgroundColor: activeTenant.primaryHex },
        className: "py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogIn, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Login")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setMobileMenuOpen(false);
          handleOpenAuthModal("register", "student_parent");
        },
        style: { backgroundColor: activeTenant.accentHex },
        className: "py-2.5 rounded-xl text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(UserPlus, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Register")
    )) : /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleLogout,
        className: "w-full mt-2 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogOut, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Logout (", ROLE_CONFIG[currentUser.role].shortLabel, ")")
    ))), currentUser && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-slate-900 text-white border-b border-slate-800" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${ROLE_CONFIG[currentUser.role].badgeBg}`
      },
      ROLE_CONFIG[currentUser.role].label
    ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-bold text-slate-100" }, currentUser.name), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-slate-400 hidden sm:inline" }, "\u2022 ", currentUser.extraInfo)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2.5" }, isStudentParent && activeTenant.enabledModules.fees && /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setActiveTab("fees"),
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-3 py-1 rounded-lg text-slate-950 font-extrabold text-[11px] flex items-center gap-1.5 shadow-sm cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(CreditCard, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Pay ", terms.isCollege ? "Semester" : "School", " & Bus Fees")
    ), isHeadmaster && activeTenant.enabledModules.fees && /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setActiveTab("fee-ledger"),
        className: "px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-[11px] flex items-center gap-1.5 shadow-sm cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Receipt, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Fee Collection Ledger")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleLogout,
        className: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-[11px] cursor-pointer"
      },
      "Switch Role / Logout"
    )))), /* @__PURE__ */ react_shim_default.createElement("main", { className: "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" },activeTab === "notices" && (isHeadmaster || isTeacher || isStudentParent || isBusStaff) && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(AlertCircle, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Circulars & Announcements"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Campus Notice Board"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, isHeadmaster ? "Publish official notices instantly to Students, Teachers, and Bus Staff." : "Official notices and circulars published by the Headmaster.")), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-extrabold self-start md:self-auto" }, notices.length, " Active Notice(s)")), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handlePublishNotice, className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Publish New Notice (Headmaster Only)"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("input", { type: "text", required: true, placeholder: "Notice Title *", value: newNoticeForm.title, onChange: (e) => setNewNoticeForm({ ...newNoticeForm, title: e.target.value }), className: "sm:col-span-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold" }), /* @__PURE__ */ react_shim_default.createElement("select", { value: newNoticeForm.category, onChange: (e) => setNewNoticeForm({ ...newNoticeForm, category: e.target.value }), className: "px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white" }, /* @__PURE__ */ react_shim_default.createElement("option", { value: "General" }, "Category: General"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Schedule" }, "Category: Schedule / Holiday"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Academic" }, "Category: Academic / Exams"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Transport" }, "Category: Bus / Transport")), /* @__PURE__ */ react_shim_default.createElement("select", { value: newNoticeForm.audience, onChange: (e) => setNewNoticeForm({ ...newNoticeForm, audience: e.target.value }), className: "px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white" }, /* @__PURE__ */ react_shim_default.createElement("option", { value: "All" }, "Audience: All"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Students & Parents" }, "Audience: Students & Parents"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Teachers" }, "Audience: Teachers"), /* @__PURE__ */ react_shim_default.createElement("option", { value: "Bus Staff" }, "Audience: Bus Staff"))), /* @__PURE__ */ react_shim_default.createElement("textarea", { rows: 3, required: true, placeholder: "Write the full notice message here...", value: newNoticeForm.body, onChange: (e) => setNewNoticeForm({ ...newNoticeForm, body: e.target.value }), className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs" }), /* @__PURE__ */ react_shim_default.createElement("button", { type: "submit", style: { backgroundColor: activeTenant.primaryHex }, className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer" }, /* @__PURE__ */ react_shim_default.createElement(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "Publish Notice Live"))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, notices.map((ntc) => /* @__PURE__ */ react_shim_default.createElement("div", { key: ntc.id, className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-2.5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 text-[11px] font-extrabold" }, ntc.category), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-bold" }, "For: ", ntc.audience), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] text-slate-500 font-semibold" }, ntc.date)), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("button", { onClick: () => { setNotices((prev) => prev.filter((item) => item.id !== ntc.id)); showToast("Notice Deleted", `Removed "${ntc.title}".`, "info"); }, className: "px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold cursor-pointer" }, "Delete")), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, ntc.title), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-600 leading-relaxed" }, ntc.body), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-400 font-semibold pt-1" }, "Posted by: ", ntc.postedBy))))), 
 activeTab === "periods" && (isHeadmaster || isTeacher || isStudentParent) && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(CalendarDays, { className: "w-3.5 h-3.5" }), terms.isCollege ? "Daily Lecture & Lab Slot Allocation" : "Daily Bell Schedule & Subject Allocation"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, isHeadmaster && `Master ${terms.periodLabel} Matrix (${terms.isCollege ? "All Semesters & Branches" : "All Classes Grades 6\u201312"})`, isTeacher && `My Teaching Schedule & Assigned Batches \u2014 ${currentUser?.name}`, isStudentParent && `${lockedStudentGrade} Weekly ${terms.periodLabel}`), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, activeTenant.name, " \u2022 ", activeTenant.affiliation)), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement("label", { className: "text-xs font-extrabold text-slate-700" }, "Filter ", terms.unitShort, ":"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: selectedPeriodGrade,
        onChange: (e) => setSelectedPeriodGrade(e.target.value),
        className: "px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-extrabold bg-white text-slate-900"
      },
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "All Classes" }, "All ", terms.isCollege ? "Branches / Semesters" : "Classes (Grades 6\u201312)"),
      tenantUnitsList.map((g) => /* @__PURE__ */ react_shim_default.createElement("option", { key: g, value: g }, g))
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap gap-1.5" }, SCHOOL_DAYS.map((day) => {
      const active = selectedPeriodDay === day;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: day,
          onClick: () => setSelectedPeriodDay(day),
          style: active ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${active ? "text-white shadow-sm" : "bg-slate-100 hover:bg-slate-200 text-slate-700"}`
        },
        day
      );
    })), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-bold text-slate-500 px-2" }, "Campus Hours: 08:00 AM \u2013 01:15 PM (7 Slots + Break)")), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, selectedPeriodGrade === "All Classes" ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "px-6 py-4 bg-slate-900 text-white flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-sm font-extrabold" }, selectedPeriodDay, " \u2014 Master ", terms.unitLabel, " Matrix"), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs text-amber-300 font-bold" }, tenantUnitsList.length, " Active ", terms.isCollege ? "Batches" : "Classes")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ react_shim_default.createElement("table", { className: "w-full text-left border-collapse text-xs" }, /* @__PURE__ */ react_shim_default.createElement("thead", null, /* @__PURE__ */ react_shim_default.createElement("tr", { className: "bg-slate-100 text-slate-800 font-extrabold border-b border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4 min-w-[140px]" }, "Slot & Time"), tenantUnitsList.map((g) => /* @__PURE__ */ react_shim_default.createElement("th", { key: g, className: "py-3.5 px-4 min-w-[175px]" }, g)))), /* @__PURE__ */ react_shim_default.createElement("tbody", { className: "divide-y divide-slate-200" }, PERIOD_TIME_SLOTS.map((slot) => {
      if (slot.isBreak) {
        return /* @__PURE__ */ react_shim_default.createElement("tr", { key: "RECESS", className: "bg-amber-50/80" }, /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 px-4 font-extrabold text-amber-900" }, slot.label, /* @__PURE__ */ react_shim_default.createElement("span", { className: "block text-[11px] font-normal text-amber-700" }, slot.time)), /* @__PURE__ */ react_shim_default.createElement(
          "td",
          {
            colSpan: tenantUnitsList.length,
            className: "py-2.5 px-4 text-center font-extrabold text-amber-900 tracking-wide"
          },
          "CAMPUS RECESS & BREAK (25 MINS)"
        ));
      }
      return /* @__PURE__ */ react_shim_default.createElement("tr", { key: slot.period, className: "hover:bg-slate-50/80" }, /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4 font-extrabold text-slate-900 bg-slate-50/60" }, slot.label, /* @__PURE__ */ react_shim_default.createElement("span", { className: "block text-[11px] font-semibold text-slate-500" }, slot.time)), tenantUnitsList.map((g) => {
        const cell = schoolPeriods.find(
          (p) => p.day === selectedPeriodDay && p.grade === g && p.period === slot.period
        );
        return /* @__PURE__ */ react_shim_default.createElement("td", { key: g, className: "py-3 px-4 align-top" }, cell ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 space-y-0.5" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-blue-950" }, cell.subject), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] font-semibold text-slate-700" }, cell.teacher), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[10px] text-slate-500" }, cell.room)) : /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-slate-400" }, "\u2014"));
      }));
    }))))) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4" }, PERIOD_TIME_SLOTS.map((slot) => {
      if (slot.isBreak) {
        return /* @__PURE__ */ react_shim_default.createElement(
          "div",
          {
            key: "RECESS",
            className: "rounded-3xl border border-amber-200 bg-amber-50 p-5 flex flex-col justify-center items-center text-center"
          },
          /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[11px] font-extrabold" }, slot.time),
          /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-amber-950 mt-2" }, "Recess Break"),
          /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-amber-800 mt-1" }, "25 Minutes Morning Break")
        );
      }
      const item = visibleSchoolPeriods.find(
        (p) => p.day === selectedPeriodDay && p.period === slot.period
      );
      return /* @__PURE__ */ react_shim_default.createElement(
        "div",
        {
          key: slot.period,
          className: "bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-2"
        },
        /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement(
          "span",
          {
            style: { backgroundColor: activeTenant.primaryHex },
            className: "px-2.5 py-0.5 rounded-full text-white text-[11px] font-extrabold"
          },
          slot.label
        ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] font-bold text-slate-500" }, slot.time)),
        /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-slate-900 pt-1" }, item?.subject || "Free / Activity Slot"),
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-semibold text-blue-800" }, item?.teacher),
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-500" }, item?.room)
      );
    })), /* @__PURE__ */ react_shim_default.createElement(
      "form",
      {
        onSubmit: handleSaveSchoolPeriodSlot,
        className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Assign / Update ", terms.unitShort, " Period Slot"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Changes sync immediately to Faculty and Student timetables")),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-6 gap-3" }, /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: periodForm.day,
          onChange: (e) => setPeriodForm({ ...periodForm, day: e.target.value }),
          className: "px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
        },
        SCHOOL_DAYS.map((d) => /* @__PURE__ */ react_shim_default.createElement("option", { key: d, value: d }, d))
      ), /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: periodForm.grade,
          onChange: (e) => setPeriodForm({ ...periodForm, grade: e.target.value }),
          className: "px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
        },
        tenantUnitsList.map((g) => /* @__PURE__ */ react_shim_default.createElement("option", { key: g, value: g }, g))
      ), /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: periodForm.period,
          onChange: (e) => setPeriodForm({ ...periodForm, period: Number(e.target.value) }),
          className: "px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
        },
        [1, 2, 3, 4, 5, 6, 7].map((num) => /* @__PURE__ */ react_shim_default.createElement("option", { key: num, value: num }, "Slot ", num))
      ), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "Subject / Course",
          value: periodForm.subject,
          onChange: (e) => setPeriodForm({ ...periodForm, subject: e.target.value }),
          className: "px-3 py-2.5 rounded-xl border border-slate-300 text-xs"
        }
      ), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "Assigned Faculty",
          value: periodForm.teacher,
          onChange: (e) => setPeriodForm({ ...periodForm, teacher: e.target.value }),
          className: "px-3 py-2.5 rounded-xl border border-slate-300 text-xs"
        }
      ), /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          type: "submit",
          style: { backgroundColor: activeTenant.primaryHex },
          className: "px-4 py-2.5 rounded-xl text-white text-xs font-extrabold cursor-pointer"
        },
        "Save Slot"
      ))
    )), isTeacher && /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4" }, PERIOD_TIME_SLOTS.map((slot) => {
      if (slot.isBreak) {
        return /* @__PURE__ */ react_shim_default.createElement(
          "div",
          {
            key: "RECESS",
            className: "rounded-3xl border border-amber-200 bg-amber-50 p-5 flex flex-col justify-center items-center text-center"
          },
          /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[11px] font-extrabold" }, slot.time),
          /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-amber-950 mt-2" }, "Recess Break"),
          /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-amber-800 mt-1" }, "Faculty Lounge Break")
        );
      }
      const assignedSlot = visibleSchoolPeriods.find(
        (p) => p.day === selectedPeriodDay && p.period === slot.period
      );
      return /* @__PURE__ */ react_shim_default.createElement(
        "div",
        {
          key: slot.period,
          className: `rounded-3xl border p-5 shadow-sm space-y-2 ${assignedSlot ? "bg-white border-emerald-200" : "bg-slate-100/80 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement(
          "span",
          {
            className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${assignedSlot ? "bg-emerald-700 text-white" : "bg-slate-300 text-slate-700"}`
          },
          slot.label
        ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] font-bold text-slate-500" }, slot.time)),
        assignedSlot ? /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement("div", { className: "pt-1" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-block px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-900 font-extrabold text-xs mb-1" }, assignedSlot.grade), /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-slate-900" }, assignedSlot.subject)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-semibold text-slate-600 flex items-center gap-1.5" }, /* @__PURE__ */ react_shim_default.createElement(MapPin, { className: "w-3.5 h-3.5 text-emerald-700" }), /* @__PURE__ */ react_shim_default.createElement("span", null, assignedSlot.room))) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "pt-2" }, /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-sm font-extrabold text-slate-600" }, "Free / Research Prep Slot"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, "No lecture scheduled in this slot"))
      );
    })), isStudentParent && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4" }, PERIOD_TIME_SLOTS.map((slot) => {
      if (slot.isBreak) {
        return /* @__PURE__ */ react_shim_default.createElement(
          "div",
          {
            key: "RECESS",
            className: "rounded-3xl border border-amber-200 bg-amber-50 p-5 flex flex-col justify-center items-center text-center"
          },
          /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[11px] font-extrabold" }, slot.time),
          /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-amber-950 mt-2" }, "Recess Break"),
          /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-amber-800 mt-1" }, "25 Minutes Morning Break")
        );
      }
      const classSlot = visibleSchoolPeriods.find(
        (p) => p.day === selectedPeriodDay && p.period === slot.period
      );
      return /* @__PURE__ */ react_shim_default.createElement(
        "div",
        {
          key: slot.period,
          className: "bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-2.5"
        },
        /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-sky-700 text-white text-[11px] font-extrabold" }, slot.label), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] font-bold text-slate-500" }, slot.time)),
        /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-slate-900 pt-1" }, classSlot?.subject || "Library / Self Study"),
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-semibold text-blue-900" }, classSlot?.teacher),
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-500 flex items-center gap-1" }, /* @__PURE__ */ react_shim_default.createElement(MapPin, { className: "w-3 h-3 text-sky-700" }), /* @__PURE__ */ react_shim_default.createElement("span", null, classSlot?.room))
      );
    })))), activeTab === "home" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl border border-slate-800" }, /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        className: "absolute inset-0 bg-cover bg-center opacity-25",
        style: {
          backgroundImage: 'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80")'
        }
      }
    ), /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        className: "absolute inset-0 opacity-90",
        style: {
          background: `linear-gradient(115deg, #020617 15%, ${activeTenant.primaryHex} 85%)`
        }
      }
    ), /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-7 space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-extrabold" }, /* @__PURE__ */ react_shim_default.createElement(Trophy, { className: "w-4 h-4" }), /* @__PURE__ */ react_shim_default.createElement("span", null, activeTenant.affiliation)), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight" }, activeTenant.name, " ", /* @__PURE__ */ react_shim_default.createElement("span", { style: { color: activeTenant.accentHex } }, "Smart Campus Portal")), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed" }, terms.isCollege ? "Unified university & degree college ERP for Semester Fee Payments, Lecture Timetables, Mid-Sem Schedules, Grade Cards, Shuttle GPS Telemetry, and Faculty Recruitment." : "Unified school ERP for Student & Parent Fee Payments, Class Periods, Unit Test Timetables, Live Scorecards, AIS-140 GPS Bus Fleet Telemetry, and Faculty Recruitment."), !currentUser ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-3 pt-2" }, activeTenant.enabledModules.admissions && /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleTriggerAdmissionRegistration,
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-6 py-3.5 rounded-2xl text-slate-950 text-sm font-black shadow-lg flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(GraduationCap, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Register for Admission")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenAuthModal("login", "student_parent"),
        className: "px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-sm font-extrabold shadow-lg flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogIn, { className: "w-4 h-4", style: { color: activeTenant.accentHex } }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Portal Login")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenAuthModal("register", "student_parent"),
        className: "px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-extrabold flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(UserPlus, { className: "w-4 h-4", style: { color: activeTenant.accentHex } }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "New Registration")
    )) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-3 pt-2" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setActiveTab(ROLE_CONFIG[currentUser.role]?.defaultTab || "exams"),
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-6 py-3.5 rounded-2xl text-slate-950 text-sm font-black shadow-lg flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Open My Workspace"),
      /* @__PURE__ */ react_shim_default.createElement(ArrowRight, { className: "w-4 h-4" })
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-extrabold uppercase tracking-wider text-amber-300" }, "Institutional Honors & Milestones"), /* @__PURE__ */ react_shim_default.createElement(Medal, { className: "w-5 h-5 text-amber-300" })), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, SCHOOL_ACHIEVEMENTS.slice(0, 2).map((ach) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: ach.id,
        className: "p-3.5 rounded-2xl bg-slate-950/60 border border-white/10"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between text-[11px] font-extrabold text-amber-300" }, /* @__PURE__ */ react_shim_default.createElement("span", null, ach.badge), /* @__PURE__ */ react_shim_default.createElement("span", null, ach.metric)),
      /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-sm font-bold text-white mt-1" }, ach.title)
    )))))), activeTenant.enabledModules.admissions && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-gradient-to-r from-indigo-950 via-blue-950 to-slate-900 rounded-3xl border border-indigo-800/60 p-6 sm:p-8 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2.5 max-w-2xl" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider" }, /* @__PURE__ */ react_shim_default.createElement(Sparkles, { className: "w-3.5 h-3.5" }), terms.admissionLabel, " \u2022 Session 2027\u201328 Open"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-2xl sm:text-3xl font-black tracking-tight" }, "Register for Admission & Entrance Assessment"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs sm:text-sm text-slate-300 leading-relaxed" }, "Apply online for ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.name), ", pay registration fees via", " ", /* @__PURE__ */ react_shim_default.createElement("strong", { className: "text-amber-300" }, "UPI QR, Credit/Debit Card, Net Banking, or Digital Wallets"), ", and download your QR-verified Entrance Admit Card & Fee Receipt.")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleTriggerAdmissionRegistration,
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-6 py-4 rounded-2xl text-slate-950 text-sm font-black shadow-xl flex items-center justify-center gap-2 shrink-0 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Register for Admission Now"),
      /* @__PURE__ */ react_shim_default.createElement(ArrowRight, { className: "w-4 h-4" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900" }, "Role-Based Portal Gateway (", terms.isCollege ? "College Mode" : "School Mode", ")"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Sign in or register under any role to experience tailored", " ", terms.isCollege ? "university & college" : "K-12 school", " workflows")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-4" }, Object.values(ROLE_CONFIG).map((role) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: role.id,
        className: "bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ react_shim_default.createElement(
        "span",
        {
          className: `inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${role.badgeBg}`
        },
        role.label
      ), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-600 leading-relaxed" }, role.description)),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2 pt-2 border-t border-slate-100" }, /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          onClick: () => handleOpenAuthModal("login", role.id),
          style: { backgroundColor: activeTenant.primaryHex },
          className: "py-2 rounded-xl text-white text-xs font-extrabold cursor-pointer"
        },
        "Login"
      ), /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          onClick: () => handleOpenAuthModal("register", role.id),
          className: "py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer"
        },
        "Register"
      ))
    ))))), activeTab === "admission_portal" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(GraduationCap, { className: "w-3.5 h-3.5" }), activeTenant.name, " \u2022 2027\u201328 Admissions"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Admission Registration & Fee Payment"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Applicant Account: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, currentUser?.name || "New Applicant"), " \u2022 Pay registration fees via UPI, Card, Net Banking, or Wallet.")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2 text-xs font-extrabold" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setAdmissionStep(1),
        className: `px-3.5 py-2 rounded-xl border cursor-pointer ${admissionStep === 1 ? "bg-blue-900 text-white border-blue-900" : "bg-slate-100 text-slate-700 border-slate-200"}`
      },
      "1. Admission Form"
    ), /* @__PURE__ */ react_shim_default.createElement(ChevronRight, { className: "w-4 h-4 text-slate-400" }), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setAdmissionStep(2),
        className: `px-3.5 py-2 rounded-xl border cursor-pointer ${admissionStep === 2 ? "bg-blue-900 text-white border-blue-900" : "bg-slate-100 text-slate-700 border-slate-200"}`
      },
      "2. Fees (Multiple Options)"
    ), /* @__PURE__ */ react_shim_default.createElement(ChevronRight, { className: "w-4 h-4 text-slate-400" }), /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-3.5 py-2 rounded-xl border ${admissionStep === 3 ? "bg-emerald-700 text-white border-emerald-700" : "bg-slate-100 text-slate-500 border-slate-200"}`
      },
      "3. Admit Card"
    )))), admissionStep === 1 && /* @__PURE__ */ react_shim_default.createElement(
      "form",
      {
        onSubmit: handleSaveAdmissionStepOne,
        className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, "Step 1: Candidate & Guardian Admission Registration Form")), /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setAdmissionAppForm({
              studentName: admissionAppForm.studentName || "Aarav Kulkarni",
              dob: "2014-05-18",
              gender: "Male",
              applyingGrade: admissionAppForm.applyingGrade || terms.defaultUnit,
              previousSchool: "Cambridge International School",
              previousPercentage: "91.5%",
              parentName: admissionAppForm.parentName || "Deepak Kulkarni",
              parentPhone: admissionAppForm.parentPhone || "+91 98290 44120",
              parentEmail: admissionAppForm.parentEmail || "deepak.kulkarni@email.com",
              address: activeTenant.city,
              examSlot: "Sunday, 10 Jan 2027 \u2022 10:00 AM - 12:00 PM"
            });
            showToast("Sample Details Filled", "Ready to proceed to Fee Payment.", "info");
          },
          className: "px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer"
        },
        "Fill Sample Details"
      )),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Candidate Full Name *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: admissionAppForm.studentName,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, studentName: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Applying For ", terms.unitShort, " *"), /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: admissionAppForm.applyingGrade,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, applyingGrade: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white font-bold"
        },
        tenantUnitsList.map((g) => /* @__PURE__ */ react_shim_default.createElement("option", { key: g, value: g }, g))
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Date of Birth *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
             {
          type: "date",
          required: true,
          value: admissionAppForm.dob,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, dob: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }

      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Parent / Guardian Name *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: admissionAppForm.parentName,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, parentName: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Mobile Number *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "tel",
          required: true,
          value: admissionAppForm.parentPhone,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, parentPhone: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Preferred Entrance Test Slot"), /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: admissionAppForm.examSlot,
          onChange: (e) => setAdmissionAppForm({ ...admissionAppForm, examSlot: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
        },
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "Sunday, 10 Jan 2027 \u2022 10:00 AM - 12:00 PM" }, "Sunday, 10 Jan 2027 \u2022 10:00 AM - 12:00 PM"),
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "Sunday, 17 Jan 2027 \u2022 10:00 AM - 12:00 PM" }, "Sunday, 17 Jan 2027 \u2022 10:00 AM - 12:00 PM")
      ))),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex justify-end pt-2" }, /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          type: "submit",
          style: { backgroundColor: activeTenant.primaryHex },
          className: "px-6 py-3.5 rounded-2xl text-white text-sm font-extrabold shadow-lg flex items-center gap-2 cursor-pointer"
        },
        /* @__PURE__ */ react_shim_default.createElement("span", null, "Save & Continue to Fee Payment"),
        /* @__PURE__ */ react_shim_default.createElement(ArrowRight, { className: "w-4 h-4" })
      ))
    ), admissionStep === 2 && /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid lg:grid-cols-12 gap-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5 h-fit" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-3" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Admission Fee Breakdown"), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setAdmissionStep(1),
        className: "text-xs font-bold text-blue-800 hover:underline cursor-pointer"
      },
      "Edit Form"
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 text-sm" }, admissionAppForm.studentName, " (", admissionAppForm.applyingGrade, ")"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-600" }, "Guardian: ", admissionAppForm.parentName, " \u2022 ", admissionAppForm.parentPhone)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2.5 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between py-1.5" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-semibold text-slate-700" }, "Admission Registration & Entrance Fee"), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-slate-900" }, "\u20B91,500.00")), /* @__PURE__ */ react_shim_default.createElement("label", { className: "flex items-start justify-between gap-3 p-3 rounded-2xl border border-slate-200 bg-indigo-50/40 cursor-pointer" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "checkbox",
        checked: includeProspectusKit,
        onChange: (e) => setIncludeProspectusKit(e.target.checked),
        className: "mt-0.5 rounded border-slate-300"
      }
    ), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, "Printed Prospectus & Sample Test Kit (Optional)"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-500" }, "Includes past entrance sample papers & syllabus guide"))), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-indigo-900 shrink-0" }, "+\u20B9300")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "border-t border-slate-200 pt-3 flex items-center justify-between text-base" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-slate-900" }, "Total Payable Fee"), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-black text-blue-900 text-xl" }, "\u20B9", (1500 + (includeProspectusKit ? 300 : 0)).toLocaleString("en-IN"), ".00")))), /* @__PURE__ */ react_shim_default.createElement(
      "form",
      {
        onSubmit: handleCompleteAdmissionFeePayment,
        className: "lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, "Step 2: Choose Payment Method"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Direct settlement to ", activeTenant.name, " (", activeTenant.razorpayAccountId, ")")),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5" }, [
        { id: "UPI", label: "UPI / QR", sub: "GPay, PhonePe, Paytm", icon: QrCode },
        {
          id: "CARD",
          label: "Credit / Debit Card",
          sub: "Visa, Mastercard, RuPay",
          icon: CreditCard
        },
        {
          id: "NETBANKING",
          label: "Net Banking",
          sub: "All Major Indian Banks",
          icon: Landmark
        },
        {
          id: "WALLET",
          label: "Digital Wallets",
          sub: "Paytm, Amazon Pay",
          icon: Wallet
        }
      ].map((opt) => {
        const Icon = opt.icon;
        const active = admissionPayMethod === opt.id;
        return /* @__PURE__ */ react_shim_default.createElement(
          "button",
          {
            key: opt.id,
            type: "button",
            onClick: () => setAdmissionPayMethod(opt.id),
            style: active ? { backgroundColor: activeTenant.primaryHex } : void 0,
            className: `p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${active ? "text-white border-transparent shadow-md" : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"}`
          },
          /* @__PURE__ */ react_shim_default.createElement(Icon, { className: "w-5 h-5 mb-1.5" }),
          /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-extrabold" }, opt.label),
          /* @__PURE__ */ react_shim_default.createElement(
            "p",
            {
              className: `text-[10px] mt-0.5 ${active ? "text-blue-200" : "text-slate-500"}`
            },
            opt.sub
          )
        );
      })),
      admissionPayMethod === "UPI" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "text-xs space-y-1" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, "Scan QR or Pay via UPI App"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-600" }, "Merchant VPA: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.admissionsVpa))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0" }, /* @__PURE__ */ react_shim_default.createElement(QrCode, { className: "w-12 h-12 text-slate-900" }))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-4 gap-2" }, ["Google Pay", "PhonePe", "Paytm", "BHIM UPI"].map((app) => /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: app,
          type: "button",
          onClick: () => setAdmissionUpiApp(app),
          className: `py-2 px-2 rounded-xl border text-xs font-bold cursor-pointer ${admissionUpiApp === app ? "bg-blue-900 text-white border-blue-900" : "bg-white text-slate-700 border-slate-200"}`
        },
        app
      )))),
      admissionPayMethod === "CARD" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3" }, /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: admissionCardDetails.number,
          onChange: (e) => setAdmissionCardDetails({
            ...admissionCardDetails,
            number: e.target.value
          }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono bg-white"
        }
      )),
      admissionPayMethod === "NETBANKING" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: admissionBank,
          onChange: (e) => setAdmissionBank(e.target.value),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
        },
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "HDFC Bank" }, "HDFC Bank"),
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "State Bank of India (SBI)" }, "State Bank of India (SBI)"),
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "ICICI Bank" }, "ICICI Bank")
      )),
      admissionPayMethod === "WALLET" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-3 gap-2" }, ["Paytm Wallet", "Amazon Pay", "PhonePe Wallet"].map((w) => /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: w,
          type: "button",
          onClick: () => setAdmissionWallet(w),
          className: `py-2.5 px-2 rounded-xl border text-xs font-bold cursor-pointer ${admissionWallet === w ? "bg-blue-900 text-white border-blue-900" : "bg-white text-slate-700 border-slate-200"}`
        },
        w
      ))),
      /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
        },
        /* @__PURE__ */ react_shim_default.createElement(ShieldCheck, { className: "w-4 h-4" }),
        /* @__PURE__ */ react_shim_default.createElement("span", null, "Pay \u20B9", (1500 + (includeProspectusKit ? 300 : 0)).toLocaleString("en-IN"), ".00 & Confirm Admission")
      )
    )), admissionStep === 3 && confirmedAdmissionRecord && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 shadow-sm space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0" }, /* @__PURE__ */ react_shim_default.createElement(CheckCircle2, { className: "w-7 h-7" })), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold" }, "Admission Confirmed \u2022 Fee Paid"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-black text-slate-900 mt-1" }, "Application ID: ", confirmedAdmissionRecord.applicationId), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-600" }, "Paid \u20B9", confirmedAdmissionRecord.feeAmount.toLocaleString("en-IN"), " via", " ", /* @__PURE__ */ react_shim_default.createElement("strong", null, confirmedAdmissionRecord.upiApp), " \u2022 Txn ID:", " ", /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-mono" }, confirmedAdmissionRecord.upiTransactionId)))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdmitCardApp(confirmedAdmissionRecord),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-4 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(QrCode, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "View & Print Admit Card")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdmissionReceiptModal(confirmedAdmissionRecord),
        className: "px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Receipt, { className: "w-4 h-4 text-emerald-400" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Admission Fee Receipt")
    ))))), activeTab === "fees" && isStudentParent && activeStudentFeeRecord && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(CreditCard, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Fee Treasury"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, terms.isCollege ? "Semester Tuition & Campus Shuttle Fees" : "School Tuition & Bus Transport Fees"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Student: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeStudentFeeRecord.studentName), " (", activeStudentFeeRecord.rollNo, " \u2022 ", activeStudentFeeRecord.grade, ")")), activeStudentFeeRecord.schoolFeeStatus === "PENDING" && activeStudentFeeRecord.busFeeStatus === "PENDING" && /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenFeeCheckout(activeStudentFeeRecord, "combined"),
        style: { backgroundColor: activeTenant.accentHex },
        className: "px-5 py-3 rounded-2xl text-slate-950 text-xs font-black shadow-md flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Sparkles, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Pay Combined Total (\u20B9", (activeStudentFeeRecord.schoolFeeAmount + activeStudentFeeRecord.busFeeAmount).toLocaleString("en-IN"), ")")
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid md:grid-cols-2 gap-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 py-1 rounded-full text-xs font-extrabold bg-blue-50 text-blue-900" }, "Academic Tuition Fee"), /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-3 py-1 rounded-full text-xs font-extrabold ${activeStudentFeeRecord.schoolFeeStatus === "PAID" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`
      },
      activeStudentFeeRecord.schoolFeeStatus
    )), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, activeStudentFeeRecord.schoolFeeTerm), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-3xl font-black text-slate-900" }, "\u20B9", activeStudentFeeRecord.schoolFeeAmount.toLocaleString("en-IN")), activeStudentFeeRecord.schoolFeeStatus === "PAID" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950" }, "Paid via ", activeStudentFeeRecord.schoolFeeMethod, " \u2022 Txn:", " ", activeStudentFeeRecord.schoolFeeTxnId)), activeStudentFeeRecord.schoolFeeStatus === "PENDING" ? /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenFeeCheckout(activeStudentFeeRecord, "school"),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "w-full py-3 rounded-2xl text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(CreditCard, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Pay Tuition Fee Online (UPI QR / Card / Bank)")
    ) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setFeeReceiptModal({
          record: activeStudentFeeRecord,
          receiptScope: "school"
        }),
        className: "py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Receipt, { className: "w-4 h-4 text-blue-900" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "View Receipt")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handlePrintStudentFeeReceipt(activeStudentFeeRecord, "school"),
        className: "py-3 px-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4 text-emerald-400" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Fee Receipt")
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 py-1 rounded-full text-xs font-extrabold bg-purple-50 text-purple-900" }, "Transport Fee"), /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-3 py-1 rounded-full text-xs font-extrabold ${activeStudentFeeRecord.busFeeStatus === "PAID" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`
      },
      activeStudentFeeRecord.busFeeStatus
    )), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, activeStudentFeeRecord.busFeeTerm), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-3xl font-black text-slate-900" }, "\u20B9", activeStudentFeeRecord.busFeeAmount.toLocaleString("en-IN")), activeStudentFeeRecord.busFeeStatus === "PAID" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950" }, "Paid via ", activeStudentFeeRecord.busFeeMethod, " \u2022 Txn:", " ", activeStudentFeeRecord.busFeeTxnId)), activeStudentFeeRecord.busFeeStatus === "PENDING" ? /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenFeeCheckout(activeStudentFeeRecord, "bus"),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "w-full py-3 rounded-2xl text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Bus, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Pay Transport Fee Online")
    ) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setFeeReceiptModal({
          record: activeStudentFeeRecord,
          receiptScope: "bus"
        }),
        className: "py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Receipt, { className: "w-4 h-4 text-blue-900" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "View Receipt")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handlePrintStudentFeeReceipt(activeStudentFeeRecord, "bus"),
        className: "py-3 px-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4 text-emerald-400" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Transport Receipt")
    ))))), activeTab === "exams" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Calendar, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Examination Cell"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, isStudentParent ? `${lockedStudentGrade} ${terms.examLabel}` : `${terms.examLabel} & Syllabus`)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2.5" }, !isStudentParent && /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: selectedGradeFilter,
        onChange: (e) => setSelectedGradeFilter(e.target.value),
        className: "px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
      },
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "All" }, "All ", terms.isCollege ? "Semesters" : "Grades"),
      tenantUnitsList.map((u) => /* @__PURE__ */ react_shim_default.createElement("option", { key: u, value: u }, u))
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setPrintScheduleOpen(true),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-4 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Date Sheet")
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-5" }, filteredExams.map((ex) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: ex.id,
        className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between gap-2 mb-2" }, /* @__PURE__ */ react_shim_default.createElement(
        "span",
        {
          style: { backgroundColor: activeTenant.primaryHex },
          className: "px-2.5 py-1 rounded-full text-[11px] font-extrabold text-white"
        },
        ex.grade
      ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200" }, "Max Marks: ", ex.maxMarks)), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, ex.subject), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, ex.examCycle), /* @__PURE__ */ react_shim_default.createElement("div", { className: "mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "flex items-center gap-2 text-slate-700 font-bold" }, /* @__PURE__ */ react_shim_default.createElement(Calendar, { className: "w-3.5 h-3.5 text-blue-800" }), /* @__PURE__ */ react_shim_default.createElement("span", null, ex.date)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "flex items-center gap-2 text-slate-600" }, /* @__PURE__ */ react_shim_default.createElement(Clock, { className: "w-3.5 h-3.5 text-blue-800" }), /* @__PURE__ */ react_shim_default.createElement("span", null, ex.time)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "flex items-center gap-2 text-slate-600" }, /* @__PURE__ */ react_shim_default.createElement(MapPin, { className: "w-3.5 h-3.5 text-blue-800" }), /* @__PURE__ */ react_shim_default.createElement("span", null, ex.room)))),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "pt-3 border-t border-slate-100 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-800 mb-1" }, "Syllabus Scope:"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-600 leading-relaxed" }, ex.syllabus))
    )))), activeTab === "results" && activeStudentResult && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Award, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Assessment Scorecard"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, isStudentParent ? `${activeStudentResult.studentName} \u2014 Official Statement of Marks` : "Student Results & Official Report Cards")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handlePrintReportCard(activeStudentResult),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-4 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Report Card")
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: `grid gap-6 ${isStudentParent ? "lg:grid-cols-1" : "lg:grid-cols-12"}` }, !isStudentParent && /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative" }, /* @__PURE__ */ react_shim_default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-3" }), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        placeholder: "Search student name, ID...",
        value: resultSearch,
        onChange: (e) => setResultSearch(e.target.value),
        className: "w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2" }, visibleStudentsList.map((stu) => {
      const active = stu.studentId === activeStudentResult.studentId;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: stu.studentId,
          onClick: () => setSelectedStudentId(stu.studentId),
          style: active ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${active ? "text-white border-transparent shadow-sm" : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-extrabold" }, stu.studentName),
        /* @__PURE__ */ react_shim_default.createElement(
          "p",
          {
            className: `text-[11px] mt-0.5 ${active ? "text-blue-200" : "text-slate-500"}`
          },
          stu.studentId,
          " \u2022 ",
          stu.grade
        )
      );
    }))), /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        className: `${isStudentParent ? "" : "lg:col-span-8"} bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6`
      },
      (() => {
        const totalObtained = activeStudentResult.subjects.reduce(
          (acc, s) => acc + s.obtained,
          0
        );
        const totalMax = activeStudentResult.subjects.reduce((acc, s) => acc + s.max, 0);
        const pct = totalMax > 0 ? Math.round(totalObtained / totalMax * 1e3) / 10 : 0;
        const gradeObj = calculateGrade(pct);
        return /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-blue-900" }, activeStudentResult.examCycle), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-black text-slate-900 mt-0.5" }, activeStudentResult.studentName), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, "ID: ", activeStudentResult.studentId, " \u2022 ", activeStudentResult.grade, " \u2022 Attendance: ", activeStudentResult.attendance)), activeStudentResult.isPendingEvaluation ? /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-4 py-2 rounded-2xl bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold" }, "Evaluation Pending") : /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "text-right" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Aggregate Score"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xl font-black text-slate-900" }, totalObtained, " / ", totalMax, " (", pct, "%)")), /* @__PURE__ */ react_shim_default.createElement(
          "span",
          {
            className: `px-3.5 py-2 rounded-2xl border text-sm font-black ${gradeObj.color}`
          },
          "Grade ",
          gradeObj.grade
        ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, activeStudentResult.subjects.map((sub) => {
          const subPct = Math.round(sub.obtained / sub.max * 100);
          const subGrade = calculateGrade(subPct);
          return /* @__PURE__ */ react_shim_default.createElement(
            "div",
            {
              key: sub.name,
              className: "p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
            },
            /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between text-xs" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-slate-900" }, sub.name), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-bold text-slate-700" }, activeStudentResult.isPendingEvaluation ? "Pending" : `${sub.obtained} / ${sub.max}`), !activeStudentResult.isPendingEvaluation && /* @__PURE__ */ react_shim_default.createElement(
              "span",
              {
                className: `px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${subGrade.color}`
              },
              subGrade.grade
            ))),
            /* @__PURE__ */ react_shim_default.createElement("div", { className: "w-full h-2 rounded-full bg-slate-200 overflow-hidden" }, /* @__PURE__ */ react_shim_default.createElement(
              "div",
              {
                className: "h-full rounded-full transition-all",
                style: {
                  width: `${activeStudentResult.isPendingEvaluation ? 0 : subPct}%`,
                  backgroundColor: activeTenant.primaryHex
                }
              }
            ))
          );
        })), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-blue-950" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold" }, "Faculty Advisor Remarks: "), activeStudentResult.teacherRemarks));
      })()
    ))),activeTab === "bus_staff_desk" && isBusStaff && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, liveGpsActive ? "Live GPS Broadcasting Active" : "Phone GPS Transmitter"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, liveGpsActive ? "Your phone is sending live location to Parents & Headmaster. Screen awake lock is active." : "Tap Start Live Trip to broadcast this bus's real-time GPS location.")), !liveGpsActive ? /* @__PURE__ */ react_shim_default.createElement("button", { onClick: () => startLiveDriverGps(currentUser?.assignedRouteId || "BUS-01"), className: "px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer" }, "Start Live GPS Trip") : /* @__PURE__ */ react_shim_default.createElement("button", { onClick: () => stopLiveDriverGps(currentUser?.assignedRouteId || "BUS-01"), className: "px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer" }, "Stop Live GPS Trip")),
 /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-900 bg-orange-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Bus, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Transport Duty"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Bus Staff Duty Desk \u2014 ", currentUser?.name), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Assigned Bus: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, currentUser?.busNumber || activeBus.busNumber), " \u2022 ", activeBus.routeName)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setSimulationActive(!simulationActive);
          showToast(
            simulationActive ? "GPS Broadcast Paused" : "Live GPS Broadcast Started",
            simulationActive ? "Location updates paused for this bus." : `Sharing live GPS location for ${currentUser?.busNumber || activeBus.busNumber}.`,
            simulationActive ? "info" : "success"
          );
        },
        className: `px-5 py-3 rounded-2xl text-white text-xs font-extrabold flex items-center gap-2 shadow-md cursor-pointer ${simulationActive ? "bg-rose-600 hover:bg-rose-700" : "bg-emerald-600 hover:bg-emerald-700"}`
      },
      simulationActive ? /* @__PURE__ */ react_shim_default.createElement(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ react_shim_default.createElement(Play, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, simulationActive ? "Stop Live GPS Trip" : "Start Live GPS Trip")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setActiveTab("transport"),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-4 py-3 rounded-2xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Navigation, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Open Live Map")
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid md:grid-cols-2 gap-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Route Stops & Schedule"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2.5" }, activeBus.stops.map((stop, idx) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: stop.name,
        className: "p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, idx + 1, ". ", stop.name), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Scheduled: ", stop.time)),
      /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          onClick: () => showToast("Stop Marked Reached", `${stop.name} marked completed for ${currentUser?.busNumber || activeBus.busNumber}.`),
          className: "px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-extrabold cursor-pointer"
        },
        "Mark Reached"
      )
    )))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Quick Campus Control Alerts"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Notify the Principal and parents immediately if there is a delay on your route."), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid gap-2.5" }, [
      { label: "Traffic Delay (10-15 mins)", msg: "Traffic delay alert sent to parents and campus office.", cls: "bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200" },
      { label: "Reached Campus Gate Safely", msg: "Safe arrival notification sent to all parents on this route.", cls: "bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-200" },
      { label: "Emergency / Breakdown SOS", msg: "Priority breakdown alert dispatched to Transport Control Room.", cls: "bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-200" }
    ].map((alertBtn) => /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        key: alertBtn.label,
        onClick: () => showToast(alertBtn.label, alertBtn.msg, alertBtn.label.includes("SOS") ? "error" : "info"),
        className: `w-full py-3 px-4 rounded-2xl border text-left text-xs font-extrabold cursor-pointer ${alertBtn.cls}`
      },
      alertBtn.label
    )))))), 
activeTab === "transport" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, "Live Hardware / Phone GPS Feed (BUS-01)"), /* @__PURE__ */ react_shim_default.createElement("span", { className: liveBusData["BUS-01"]?.status === "LIVE" ? "px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold" : "px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold" }, liveBusData["BUS-01"]?.status === "LIVE" ? "LIVE NOW" : "OFFLINE")), liveBusData["BUS-01"] ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-3 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3 rounded-xl bg-slate-50 border border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500 font-bold" }, "Coordinates"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 mt-0.5" }, liveBusData["BUS-01"].lat, ", ", liveBusData["BUS-01"].lng)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3 rounded-xl bg-slate-50 border border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500 font-bold" }, "Live Speed"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 mt-0.5" }, liveBusData["BUS-01"].speed, " km/h")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center" }, /* @__PURE__ */ react_shim_default.createElement("a", { href: `https://www.google.com/maps?q=${liveBusData["BUS-01"].lat},${liveBusData["BUS-01"].lng}`, target: "_blank", rel: "noopener noreferrer", className: "text-blue-700 font-extrabold underline" }, "Open Live Pin on Google Maps"))) : /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" },"Waiting for driver to tap Start Live GPS Trip..."), /* @__PURE__ */ react_shim_default.createElement("div", { id: "live-bus-map", className: "w-full h-72 rounded-2xl border border-slate-200 overflow-hidden z-0" })),

 /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-900 bg-blue-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Navigation, { className: "w-3.5 h-3.5" }), "AIS-140 Live Satellite GPS Telemetry"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, activeTenant.shortName, " ", terms.transportLabel)), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex bg-slate-100 p-1 rounded-2xl" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setBusFleetCategory("student");
          setSelectedBusId(STUDENT_BUS_ROUTES[0].id);
        },
        className: `px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${busFleetCategory === "student" ? "bg-blue-900 text-white shadow-sm" : "text-slate-700"}`
      },
      "Student Fleet (",
      STUDENT_BUS_ROUTES.length,
      ")"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setBusFleetCategory("staff");
          setSelectedBusId(STAFF_BUS_ROUTES[0].id);
        },
        className: `px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${busFleetCategory === "staff" ? "bg-purple-800 text-white shadow-sm" : "text-slate-700"}`
      },
      "Staff Coaches (",
      STAFF_BUS_ROUTES.length,
      ")"
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid lg:grid-cols-12 gap-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-4 space-y-3" }, activeFleetRoutes.map((bus) => {
      const selected = bus.id === activeBus.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: bus.id,
          onClick: () => setSelectedBusId(bus.id),
          className: `w-full p-4 rounded-3xl border text-left transition-all cursor-pointer ${selected ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white hover:bg-slate-50 text-slate-900 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between text-xs" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-amber-400" }, bus.busNumber), /* @__PURE__ */ react_shim_default.createElement(
          "span",
          {
            className: `px-2 py-0.5 rounded-full text-[10px] font-bold ${selected ? "bg-emerald-500/20 text-emerald-300" : "bg-emerald-50 text-emerald-800"}`
          },
          bus.status
        )),
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-sm font-extrabold mt-1" }, bus.routeName),
        /* @__PURE__ */ react_shim_default.createElement(
          "p",
          {
            className: `text-xs mt-1 ${selected ? "text-slate-300" : "text-slate-500"}`
          },
          "Next: ",
          bus.nextStop,
          " \u2022 ",
          live && bus.id === "BUS-01" ? live.speedKmh : bus.speedKmh,
          " km/h",
          live && bus.id === "BUS-01" ? " \u2022 LIVE" : ""
        )
      );
    })), /* @__PURE__ */ react_shim_default.createElement("div", { className: "lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-base font-extrabold text-slate-900" }, activeBus.routeName), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Driver: ", activeBus.driverName, " \u2022 ", activeBus.capacity)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setSimulationActive(!simulationActive),
        className: "px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
      },
      simulationActive ? /* @__PURE__ */ react_shim_default.createElement(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ react_shim_default.createElement(Play, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, simulationActive ? "Pause GPS" : "Resume GPS")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setSosModalBus(activeBus),
        className: "px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold cursor-pointer"
      },
      "Crew / SOS"
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2 text-[11px] font-bold" }, liveLabel ? /* @__PURE__ */ react_shim_default.createElement("span", { className: `px-3 py-1 rounded-full ${liveLabel.cls}` }, liveLabel.text) : /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 py-1 rounded-full bg-slate-100 text-slate-600" }, "Demo simulation (real GPS is shown for Route 01 when the tracking server is running)")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative h-64 rounded-2xl bg-slate-950 overflow-hidden border border-slate-800" }, /* @__PURE__ */ react_shim_default.createElement("svg", { viewBox: "0 0 100 100", className: "w-full h-full" }, /* @__PURE__ */ react_shim_default.createElement(
      "polyline",
      {
        fill: "none",
        stroke: activeBus.color,
        strokeWidth: "1.6",
        strokeDasharray: "2 1.5",
        points: activeBus.stops.map((s) => `${s.x},${s.y}`).join(" ")
      }
    ), activeBus.stops.map((stop, idx) => /* @__PURE__ */ react_shim_default.createElement("g", { key: stop.name }, /* @__PURE__ */ react_shim_default.createElement(
      "circle",
      {
        cx: stop.x,
        cy: stop.y,
        r: idx === activeBus.stops.length - 1 ? 2.8 : 2,
        fill: idx === activeBus.stops.length - 1 ? "#fbbf24" : "#ffffff"
      }
    ), /* @__PURE__ */ react_shim_default.createElement(
      "text",
      {
        x: stop.x,
        y: stop.y - 3.5,
        textAnchor: "middle",
        fill: "#cbd5e1",
        fontSize: "3",
        fontWeight: "bold"
      },
      stop.name.split(" ")[0]
    ))), /* @__PURE__ */ react_shim_default.createElement(
      "circle",
      {
        cx: activeBusCoords.x,
        cy: activeBusCoords.y,
        r: "3.4",
        fill: "#22c55e",
        stroke: "#ffffff",
        strokeWidth: "1"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-white" }, /* @__PURE__ */ react_shim_default.createElement("span", null, "Live Speed: ", /* @__PURE__ */ react_shim_default.createElement("strong", { className: "text-emerald-400" }, displaySpeed, " km/h")), /* @__PURE__ */ react_shim_default.createElement("span", null, "Campus ETA: ", /* @__PURE__ */ react_shim_default.createElement("strong", { className: "text-amber-300" }, dynamicEtaMinutes, " mins")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setEtaAlertSubscribed((prev) => ({
            ...prev,
            [activeBus.id]: !prev[activeBus.id]
          }));
          showToast(
            "Arrival Alert Updated",
            `10-minute SMS/App notification updated for ${activeBus.busNumber}.`,
            "info"
          );
        },
        className: "px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold text-[11px] cursor-pointer"
      },
      etaAlertSubscribed[activeBus.id] ? "Alert Active \u2713" : "Notify 10m Prior"
    )))))), activeTab === "platform-billing" && isHeadmaster && (() => {
      const money = (n) => "\u20B9" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const calc = (students) => {
        const base = students * PLATFORM_RATE;
        const gst = Math.round(base * PLATFORM_GST * 100) / 100;
        return { base, gst, total: base + gst };
      };
      const next = calc(activeTenant.studentCount);
      const overdue = platformInvoices.filter((i) => i.status === "OVERDUE");
      const overdueTotal = overdue.reduce((sum, i) => sum + calc(i.students).total, 0);
      return /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-800 bg-indigo-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Wallet, { className: "w-3.5 h-3.5" }), "Platform Subscription"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Platform Billing"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, activeTenant.name, " is billed \u20B9", PLATFORM_RATE, " per active student per month plus 18% GST, based on the student count on the last day of each month.")), overdue.length > 0 && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900" }, /* @__PURE__ */ react_shim_default.createElement(AlertCircle, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold" }, overdue.length, " invoice overdue \u2022 ", money(overdueTotal), " outstanding"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "mt-0.5" }, "The account becomes read-only 7 days after the due date. No data is deleted, and access returns automatically once payment is received."))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-indigo-50 border border-indigo-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-indigo-800" }, "Active Students"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-indigo-950 mt-1" }, activeTenant.studentCount.toLocaleString("en-IN"))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-emerald-50 border border-emerald-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-emerald-800" }, "Estimated Next Invoice"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-emerald-950 mt-1" }, money(next.total)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-emerald-700 mt-1" }, money(next.base), " + ", money(next.gst), " GST")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-amber-50 border border-amber-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-amber-800" }, "Outstanding"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-amber-950 mt-1" }, money(overdueTotal)))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ react_shim_default.createElement("table", { className: "w-full text-xs" }, /* @__PURE__ */ react_shim_default.createElement("thead", null, /* @__PURE__ */ react_shim_default.createElement("tr", { className: "text-left text-slate-500 border-b border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Invoice"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Period"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Students counted"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Total (incl. GST)"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Due"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2 pr-3" }, "Status"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-2" }))), /* @__PURE__ */ react_shim_default.createElement("tbody", null, platformInvoices.map((inv) => /* @__PURE__ */ react_shim_default.createElement("tr", { key: inv.id, className: "border-b border-slate-100" }, /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3 font-bold text-slate-900" }, inv.id), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3" }, inv.period), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3" }, inv.students.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3 font-bold" }, money(calc(inv.students).total)), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3" }, inv.due), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 pr-3" }, /* @__PURE__ */ react_shim_default.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full text-[10px] font-bold ${inv.status === "PAID" ? "bg-emerald-100 text-emerald-800" : inv.status === "OVERDUE" ? "bg-rose-100 text-rose-800" : "bg-blue-100 text-blue-800"}`
        },
        inv.status === "OVERDUE" ? `OVERDUE (${inv.daysOverdue}d)` : inv.status
      ), inv.paidVia && /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[10px] text-slate-500 mt-0.5" }, inv.paidVia, " \u2022 ", inv.paidTxn)), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-2.5 text-right" }, inv.status !== "PAID" && /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          onClick: () => handleOpenBillingPay(inv),
          className: "px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold cursor-pointer"
        },
        "Pay"
      ))))))), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-500" }, "Demo data. Pay opens UPI QR, card, net banking, wallet and bank transfer options, but only marks the invoice as paid here. It is not connected to a payment gateway yet.")));
    })(), activeTab === "fee-ledger" && isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Receipt, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Accounts & Split-Routing Audit"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Tuition & Transport Fee Collection Ledger"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Linked Settlement Account: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.razorpayAccountId), " \u2022 Platform Convenience Fee Split: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.platformSplitPercent, "%"))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-emerald-50 border border-emerald-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-emerald-800" }, "Tuition Fees Collected"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-emerald-950 mt-1" }, "\u20B9", feeLedgerStats.schoolCollected.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-emerald-700 mt-1" }, feeLedgerStats.schoolPaidCount, " of ", feeLedgerStats.totalStudents, " Students Paid")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-blue-50 border border-blue-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-blue-800" }, "Transport Fees Collected"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-blue-950 mt-1" }, "\u20B9", feeLedgerStats.busCollected.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-blue-700 mt-1" }, feeLedgerStats.busPaidCount, " of ", feeLedgerStats.totalStudents, " Students Paid")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-amber-50 border border-amber-200" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-bold text-amber-800" }, "Total Pending Dues"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-amber-950 mt-1" }, "\u20B9", feeLedgerStats.totalPendingAmount.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-amber-700 mt-1" }, feeLedgerStats.studentsWithPendingCount, " Student(s) Pending"))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "overflow-x-auto border border-slate-200 rounded-2xl" }, /* @__PURE__ */ react_shim_default.createElement("table", { className: "w-full text-left border-collapse text-xs" }, /* @__PURE__ */ react_shim_default.createElement("thead", null, /* @__PURE__ */ react_shim_default.createElement("tr", { className: "bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4" }, "Student & ", terms.unitShort), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4" }, "Guardian Contact"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4" }, "Tuition Fee"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4" }, "Transport Fee"), /* @__PURE__ */ react_shim_default.createElement("th", { className: "py-3.5 px-4 text-right" }, "Actions"))), /* @__PURE__ */ react_shim_default.createElement("tbody", { className: "divide-y divide-slate-200" }, filteredFeeLedger.map((row) => /* @__PURE__ */ react_shim_default.createElement("tr", { key: row.rollNo, className: "hover:bg-slate-50/80" }, /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, row.studentName), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, row.rollNo, " \u2022 ", row.grade)), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-bold text-slate-800" }, row.parentName), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, row.parentPhone)), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-slate-900 mr-2" }, "\u20B9", row.schoolFeeAmount.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-2 py-0.5 rounded-full text-[10px] font-extrabold ${row.schoolFeeStatus === "PAID" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`
      },
      row.schoolFeeStatus
    )), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-extrabold text-slate-900 mr-2" }, "\u20B9", row.busFeeAmount.toLocaleString("en-IN")), /* @__PURE__ */ react_shim_default.createElement(
      "span",
      {
        className: `px-2 py-0.5 rounded-full text-[10px] font-extrabold ${row.busFeeStatus === "PAID" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`
      },
      row.busFeeStatus
    )), /* @__PURE__ */ react_shim_default.createElement("td", { className: "py-3.5 px-4 text-right space-x-2" }, (row.schoolFeeStatus === "PAID" || row.busFeeStatus === "PAID") && /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setFeeReceiptModal({ record: row, receiptScope: "combined" }),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-3 py-1.5 rounded-xl text-white font-bold cursor-pointer"
      },
      "Receipt"
    ))))))))), activeTab === "careers" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-800 bg-purple-50 px-3 py-1 rounded-full mb-2" }, /* @__PURE__ */ react_shim_default.createElement(Briefcase, { className: "w-3.5 h-3.5" }), activeTenant.shortName, " Recruitment 2026\u201327"), /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, "Careers at ", activeTenant.name)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex bg-slate-100 p-1 rounded-2xl" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setCareersSubTab("openings"),
        className: `px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${careersSubTab === "openings" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      "Open Vacancies (",
      jobOpenings.length,
      ")"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setCareersSubTab("track"),
        className: `px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${careersSubTab === "track" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      isOutsider ? `My Applications (${myJobApplications.length})` : "Track Application Status"
    )), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handleOpenJobModal("GENERAL"),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-4 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Plus, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Submit General CV")
    ))), careersSubTab === "openings" ? /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-4" }, filteredJobOpenings.map((job) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: job.id,
        className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-50 text-blue-900" }, job.category), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900 mt-1" }, job.title), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-600 mt-1" }, job.qualification, " \u2022 ", job.salaryRange)),
      /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          onClick: () => handleOpenJobModal(job),
          style: { backgroundColor: activeTenant.primaryHex },
          className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold cursor-pointer shrink-0"
        },
        "Apply Now"
      )
    ))) : /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4" }, trackedJobApplications.map((app) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: app.applicationId,
        className: "p-5 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-extrabold text-blue-800" }, app.applicationId), /* @__PURE__ */ react_shim_default.createElement("h4", { className: "text-base font-extrabold text-slate-900" }, app.applicantName, " \u2014 ", app.roleTitle)),
      /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-200" }, app.status)
    )))), activeTab === "admin" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h2", { className: "text-2xl font-extrabold text-slate-900" }, isHeadmaster ? `${terms.headLabel} Master Control Desk` : `${terms.teacherLabel} Marks & Exam Desk`), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, activeTenant.name, " \u2022 Live ERP Operations")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap bg-slate-100 p-1 rounded-2xl gap-1" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdminSubTab("marks"),
        className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${adminSubTab === "marks" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      "Marks Entry"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdminSubTab("schedule"),
        className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${adminSubTab === "schedule" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      "Exam Scheduler"
    ), isHeadmaster && /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdminSubTab("admissions_ledger"),
        className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${adminSubTab === "admissions_ledger" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      "Admissions (",
      applications.length,
      ")"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdminSubTab("hr"),
        className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${adminSubTab === "hr" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`
      },
      "HR (",
      jobApplications.length,
      ")"
    )))), adminSubTab === "marks" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-4" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, "Publish Marks Live"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: editingStudentId,
        onChange: (e) => setEditingStudentId(e.target.value),
        className: "px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
      },
      studentResults.map((s) => /* @__PURE__ */ react_shim_default.createElement("option", { key: s.studentId, value: s.studentId }, s.studentName, " (", s.grade, " \u2022 ", s.studentId, ")"))
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4" }, draftMarks.map((sub, idx) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: sub.name,
        className: "p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2"
      },
      /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-extrabold text-slate-800" }, sub.name, " (Max ", sub.max, ")"),
      /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "number",
          min: 0,
          max: sub.max,
          value: sub.obtained,
          onChange: (e) => {
            const val = e.target.value;
            setDraftMarks(
              (prev) => prev.map((m, i) => i === idx ? { ...m, obtained: val } : m)
            );
          },
          className: "w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
        }
      )
    ))), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: handleSaveStudentMarks,
        className: "px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(CheckCircle2, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Save & Publish Results Live")
    )), adminSubTab === "schedule" && /* @__PURE__ */ react_shim_default.createElement(
      "form",
      {
        onSubmit: handlePublishNewExam,
        className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4"
      },
      /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, "Schedule New Exam Paper"),
      /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, terms.unitShort), /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: newExamForm.grade,
          onChange: (e) => setNewExamForm({ ...newExamForm, grade: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
        },
        tenantUnitsList.map((u) => /* @__PURE__ */ react_shim_default.createElement("option", { key: u, value: u }, u))
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Subject *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: newExamForm.subject,
          onChange: (e) => setNewExamForm({ ...newExamForm, subject: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Exam Date"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "date",
          value: newExamForm.date,
          onChange: (e) => setNewExamForm({ ...newExamForm, date: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      ))),
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Syllabus *"), /* @__PURE__ */ react_shim_default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: newExamForm.syllabus,
          onChange: (e) => setNewExamForm({ ...newExamForm, syllabus: e.target.value }),
          className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        }
      )),
      /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          type: "submit",
          style: { backgroundColor: activeTenant.primaryHex },
          className: "px-6 py-3 rounded-xl text-white text-xs font-extrabold cursor-pointer"
        },
        "Publish Exam Paper"
      )
    ), adminSubTab === "admissions_ledger" && isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3" }, applications.map((app) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: app.applicationId,
        className: "p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 text-sm" }, app.applicationId, " \u2014 ", app.studentName, " (", app.applyingGrade, ")"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Guardian: ", app.parentName, " \u2022 ", app.parentPhone)),
      /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 py-1 rounded-full font-extrabold bg-emerald-100 text-emerald-800" }, app.paymentStatus)
    ))), adminSubTab === "hr" && isHeadmaster && /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3" }, jobApplications.map((app) => /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        key: app.applicationId,
        className: "p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"
      },
      /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 text-sm" }, app.applicationId, " \u2014 ", app.applicantName, " (", app.roleTitle, ")")),
      /* @__PURE__ */ react_shim_default.createElement(
        "select",
        {
          value: app.status,
          onChange: (e) => handleUpdateJobStatus(app.applicationId, e.target.value),
          className: "px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold text-xs"
        },
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "Under Review" }, "Under Review"),
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "Shortlisted for Demo Class" }, "Shortlisted for Demo Class"),
        /* @__PURE__ */ react_shim_default.createElement("option", { value: "Offer Letter Issued" }, "Offer Letter Issued")
      )
    ))))), superAdminModalOpen && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 my-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between gap-4 border-b border-slate-200 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider" }, /* @__PURE__ */ react_shim_default.createElement(Sliders, { className: "w-3.5 h-3.5" }), "EduCloud SaaS Vendor Console"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-black text-slate-900 mt-1" }, "White-Label Institution Studio & Commercial Billing"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Customize branding, toggle modules, configure per-student SaaS charges, or deploy a new School / College portal.")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setSuperAdminModalOpen(false),
        className: "p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-3 bg-slate-100 p-1 rounded-2xl text-xs font-extrabold" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setSuperAdminTab("customize"),
        className: `py-2.5 rounded-xl cursor-pointer ${superAdminTab === "customize" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`
      },
      "1. Brand & Modules"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setSuperAdminTab("billing"),
        className: `py-2.5 rounded-xl cursor-pointer ${superAdminTab === "billing" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`
      },
      "2. Pricing & Revenue Split"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setSuperAdminTab("new_client"),
        className: `py-2.5 rounded-xl cursor-pointer ${superAdminTab === "new_client" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`
      },
      "3. + Deploy New Client"
    )), superAdminTab === "customize" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-0.5" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[10px] font-extrabold uppercase tracking-wider text-amber-300" }, "Model A Dedicated Subdomain Endpoint"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2 font-mono text-sm font-black text-sky-300" }, /* @__PURE__ */ react_shim_default.createElement(Globe, { className: "w-4 h-4 text-sky-400 shrink-0" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "https://", activeSubdomainHost)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-400 font-mono truncate max-w-md" }, "Demo Query: ?tenant=", activeTenant.id, "&view=client")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2 shrink-0" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          const pitchUrl = buildClientPitchUrl(activeTenant);
          if (navigator.clipboard) {
            navigator.clipboard.writeText(pitchUrl).catch(() => {
            });
          }
          setPitchLinkCopied(true);
          setTimeout(() => setPitchLinkCopied(false), 2200);
          showToast(
            "Pitch Link Copied!",
            `Copied standalone client URL for ${activeTenant.shortName}.`
          );
        },
        className: "px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
      },
      pitchLinkCopied ? /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "Pitch Link Copied!")) : /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "Copy Pitch Link"))
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Institution Official Name"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: activeTenant.name,
        onChange: (e) => handleUpdateActiveTenant({ name: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Subdomain Prefix (.", SAAS_BASE_DOMAIN, ")"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center rounded-xl border border-slate-300 overflow-hidden bg-slate-50" }, /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: activeTenant.subdomain,
        onChange: (e) => handleUpdateActiveTenant({
          subdomain: slugifySubdomain(e.target.value)
        }),
        className: "w-full px-3.5 py-2.5 text-xs font-mono font-bold bg-white outline-none"
      }
    ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 text-xs font-mono text-slate-500 shrink-0" }, ".", SAAS_BASE_DOMAIN))), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Institution Type (Switches Terminology)"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: activeTenant.type,
        onChange: (e) => handleUpdateActiveTenant({ type: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
      },
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "school" }, "K-12 School (Grades, Headmaster, Unit Tests)"),
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "college" }, "College / University (Semesters, Dean, Mid-Sem)")
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Institution UPI Merchant VPA"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: activeTenant.upiMerchantVpa,
        onChange: (e) => handleUpdateActiveTenant({
          upiMerchantVpa: e.target.value,
          admissionsVpa: e.target.value
        }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "sm:col-span-2" }, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Affiliation / University Header"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: activeTenant.affiliation,
        onChange: (e) => handleUpdateActiveTenant({ affiliation: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-2" }, "White-Label Brand Theme Color"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-wrap gap-2.5" }, [
      { label: "Royal Navy & Gold", primary: "#1e3a8a", accent: "#fbbf24" },
      { label: "Emerald & Amber", primary: "#065f46", accent: "#fcd34d" },
      { label: "Tech Slate & Cyan", primary: "#0f172a", accent: "#38bdf8" },
      { label: "Crimson & Gold", primary: "#881337", accent: "#fde047" },
      { label: "Indigo & Lime", primary: "#312e81", accent: "#a3e635" }
    ].map((theme) => /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        key: theme.label,
        type: "button",
        onClick: () => handleUpdateActiveTenant({
          primaryHex: theme.primary,
          accentHex: theme.accent
        }),
        className: "px-3 py-2 rounded-xl border border-slate-200 hover:border-slate-400 text-xs font-bold flex items-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(
        "span",
        {
          className: "w-4 h-4 rounded-full",
          style: { backgroundColor: theme.primary }
        }
      ),
      /* @__PURE__ */ react_shim_default.createElement("span", null, theme.label)
    )))), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-2" }, "Licensed ERP Modules (Enable / Disable per Client Contract)"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs" }, [
      { key: "periods", label: "Timetable / Periods" },
      { key: "fees", label: "Online Fee Gateway" },
      { key: "exams", label: "Exam Date Sheets" },
      { key: "results", label: "Digital Scorecards" },
      { key: "transport", label: "GPS Bus Tracking" },
      { key: "admissions", label: "Online Admissions" },
      { key: "careers", label: "Careers & HR Portal" }
    ].map((mod) => {
      const active = activeTenant.enabledModules[mod.key];
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: mod.key,
          type: "button",
          onClick: () => handleToggleTenantModule(mod.key),
          className: `p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer ${active ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-extrabold" : "bg-slate-50 border-slate-200 text-slate-500 font-semibold"}`
        },
        /* @__PURE__ */ react_shim_default.createElement("span", null, mod.label),
        /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[10px] uppercase" }, active ? "ON" : "OFF")
      );
    })))), superAdminTab === "billing" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Active Enrolled Students"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "number",
        value: activeTenant.studentCount,
        onChange: (e) => handleUpdateActiveTenant({ studentCount: Number(e.target.value) || 0 }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-extrabold"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "SaaS Rate / Student / Month (\u20B9)"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "number",
        value: activeTenant.ratePerStudentMonth,
        onChange: (e) => handleUpdateActiveTenant({
          ratePerStudentMonth: Number(e.target.value) || 0
        }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-extrabold"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "GST on Invoice"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-extrabold text-slate-700" }, Math.round(PLATFORM_GST * 100), "%"))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-5 rounded-2xl bg-slate-900 text-white space-y-2" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between text-xs text-slate-400" }, /* @__PURE__ */ react_shim_default.createElement("span", null, "Monthly SaaS Subscription Invoice (incl. GST)"), /* @__PURE__ */ react_shim_default.createElement("span", null, "Billed on the last day of each month")), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-3xl font-black text-amber-300" }, inr2(activeTenantMonthlyTotal), " / month"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-300" }, "(", activeTenant.studentCount, " students \xD7 \u20B9", PLATFORM_RATE, ") = ", inr2(activeTenantMonthlyBase), " +", " ", inr2(activeTenantMonthlyGst), " GST \u2022 Plus", " ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.platformSplitPercent, "%"), " Razorpay Route platform fee split on online fee transactions."))), superAdminTab === "new_client" && /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleDeployNewClientTenant, className: "space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 gap-3.5" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "New School or College Name *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        required: true,
        placeholder: "e.g., Horizon Degree College",
        value: newClientForm.name,
        onChange: (e) => setNewClientForm({ ...newClientForm, name: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Subdomain (.", SAAS_BASE_DOMAIN, ") *"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center rounded-xl border border-slate-300 overflow-hidden bg-slate-50" }, /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        placeholder: "horizon",
        value: newClientForm.subdomain,
        onChange: (e) => setNewClientForm({
          ...newClientForm,
          subdomain: slugifySubdomain(e.target.value)
        }),
        className: "w-full px-3 py-2.5 text-xs font-mono font-bold bg-white outline-none"
      }
    ), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-2.5 text-[11px] font-mono text-slate-500 shrink-0" }, ".", SAAS_BASE_DOMAIN))), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Institution Category *"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: newClientForm.type,
        onChange: (e) => setNewClientForm({ ...newClientForm, type: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
      },
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "school" }, "K-12 School"),
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "college" }, "Degree / Engineering College")
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Client UPI Merchant ID"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: newClientForm.upiMerchantVpa,
        onChange: (e) => setNewClientForm({ ...newClientForm, upiMerchantVpa: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "sm:col-span-2" }, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Affiliation / University Details"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: newClientForm.affiliation,
        onChange: (e) => setNewClientForm({ ...newClientForm, affiliation: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        className: "w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg cursor-pointer"
      },
      "Provision & Launch ",
      newClientForm.subdomain || "campus",
      ".",
      SAAS_BASE_DOMAIN
    )))), authModalMode && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] font-extrabold uppercase tracking-wider text-blue-800" }, activeTenant.shortName, " Unified Authentication"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 mt-0.5" }, authModalMode === "login" ? "Sign In to Your Portal" : "Create New Portal Account")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAuthModalMode(null),
        className: "p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 bg-slate-100 p-1 rounded-2xl" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setAuthModalMode("login");
          setAuthError("");
        },
        className: `py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${authModalMode === "login" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`
      },
      "Portal Login"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setAuthModalMode("register");
          setAuthError("");
        },
        className: `py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${authModalMode === "register" ? "bg-white text-blue-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`
      },
      "New Registration"
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-extrabold text-slate-700 mb-2" }, "Select Account Category"), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2" }, Object.values(ROLE_CONFIG).map((roleObj) => {
      const selected = authSelectedRole === roleObj.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: roleObj.id,
          type: "button",
          onClick: () => handleSelectAuthRole(roleObj.id),
          style: selected ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `p-3 rounded-2xl border text-left transition-all cursor-pointer ${selected ? "text-white border-transparent shadow-sm" : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs font-extrabold" }, roleObj.label)
      );
    }))), authError && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2" }, /* @__PURE__ */ react_shim_default.createElement(AlertCircle, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ react_shim_default.createElement("span", null, authError)), authModalMode === "login" ? /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleLoginSubmit, className: "space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, ROLE_CONFIG[authSelectedRole].placeholderIdentifier), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        required: true,
        value: loginForm.identifier,
        onChange: (e) => setLoginForm({ ...loginForm, identifier: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Portal Passcode / PIN"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "password",
        required: true,
        value: loginForm.passcode,
        onChange: (e) => setLoginForm({ ...loginForm, passcode: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        style: { backgroundColor: activeTenant.primaryHex },
        className: "w-full py-3 rounded-xl text-white text-sm font-extrabold shadow-md flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(LogIn, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Login as ", ROLE_CONFIG[authSelectedRole].shortLabel)
    )) : /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleRegisterSubmit, className: "space-y-3.5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Full Name *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        required: true,
        placeholder: "Enter full name",
        value: registerForm.name,
        onChange: (e) => setRegisterForm({ ...registerForm, name: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "ID, Email or Mobile *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        required: true,
        placeholder: "ID or email@example.com",
        value: registerForm.identifier,
        onChange: (e) => setRegisterForm({ ...registerForm, identifier: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    ))), (authSelectedRole === "student_parent" || authSelectedRole === "admission") && /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, terms.unitLabel, " *"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: registerForm.grade,
        onChange: (e) => setRegisterForm({ ...registerForm, grade: e.target.value }),
        className: "w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
      },
      tenantUnitsList.map((u) => /* @__PURE__ */ react_shim_default.createElement("option", { key: u, value: u }, u))
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Guardian Name"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        placeholder: "Guardian name",
        value: registerForm.parentName,
        onChange: (e) => setRegisterForm({ ...registerForm, parentName: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement("div", null,authSelectedRole === "bus_staff" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-3 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Staff Role *"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: registerForm.staffType,
        onChange: (e) => setRegisterForm({ ...registerForm, staffType: e.target.value }),
        className: "w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
      },
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "Driver" }, "Driver"),
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "Conductor" }, "Conductor"),
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "Lady Attendant" }, "Lady Attendant"),
      /* @__PURE__ */ react_shim_default.createElement("option", { value: "Transport Supervisor" }, "Transport Supervisor")
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Bus Number *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        placeholder: "e.g., RJ-20-PA-4512",
        value: registerForm.busNumber,
        onChange: (e) => setRegisterForm({ ...registerForm, busNumber: e.target.value }),
        className: "w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Assigned Route *"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: registerForm.assignedRouteId,
        onChange: (e) => setRegisterForm({ ...registerForm, assignedRouteId: e.target.value }),
        className: "w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
      },
      [...STUDENT_BUS_ROUTES, ...STAFF_BUS_ROUTES].map((b) => /* @__PURE__ */ react_shim_default.createElement("option", { key: b.id, value: b.id }, b.busNumber, " - ", b.id))
    ))), 
 /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Create Portal Passcode *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "password",
        required: true,
        placeholder: "Choose a secure passcode",
        value: registerForm.passcode,
        onChange: (e) => setRegisterForm({ ...registerForm, passcode: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    )), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        style: { backgroundColor: activeTenant.accentHex },
        className: "w-full py-3 rounded-xl text-slate-950 text-sm font-extrabold shadow-md flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(UserPlus, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Complete ", ROLE_CONFIG[authSelectedRole].shortLabel, " Registration")
    )))), admitCardApp && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between border-b border-slate-200 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full" }, "Fee Verified \u2022 Hall Ticket"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 mt-1" }, activeTenant.shortName, " Entrance Admit Card")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdmitCardApp(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Roll Number"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-blue-900 text-sm" }, admitCardApp.rollNumber)), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Application ID"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-bold text-slate-900" }, admitCardApp.applicationId)), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Candidate Name"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-bold text-slate-900" }, admitCardApp.studentName)), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Applying ", terms.unitShort), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-bold text-slate-900" }, admitCardApp.applyingGrade))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex justify-end gap-2" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handlePrintAdmitCard(admitCardApp),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Hall Ticket")
    )))), applyModalJob && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-extrabold text-purple-800" }, activeTenant.shortName, " Recruitment Application"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900 mt-0.5" }, applyModalJob === "GENERAL" ? "Submit General Faculty / Staff Application" : applyModalJob.title)), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setApplyModalJob(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleJobApplicationSubmit, className: "space-y-3.5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid sm:grid-cols-2 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Full Name *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        required: true,
        value: jobApplicationForm.applicantName,
        onChange: (e) => setJobApplicationForm({ ...jobApplicationForm, applicantName: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "Mobile Number *"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "tel",
        required: true,
        value: jobApplicationForm.phone,
        onChange: (e) => setJobApplicationForm({ ...jobApplicationForm, phone: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        style: { backgroundColor: activeTenant.primaryHex },
        className: "w-full py-3 rounded-xl text-white text-sm font-extrabold cursor-pointer"
      },
      "Submit Application & Get Tracking ID"
    )))), sosModalBus && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, "Transport Control & Crew Contact"), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setSosModalBus(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900 text-sm" }, sosModalBus.id, " (", sosModalBus.busNumber, ")"), /* @__PURE__ */ react_shim_default.createElement("p", null, /* @__PURE__ */ react_shim_default.createElement("strong", null, "Driver:"), " ", sosModalBus.driverName, " \u2014 ", sosModalBus.driverPhone), /* @__PURE__ */ react_shim_default.createElement("p", null, /* @__PURE__ */ react_shim_default.createElement("strong", null, "Campus Control Room:"), " ", activeTenant.phone)), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => {
          setSosModalBus(null);
          showToast(
            "Priority Dispatch Pinged",
            `Transport control notified for ${sosModalBus.busNumber}.`,
            "info"
          );
        },
        className: "w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
      },
      "Send Priority Dispatch Alert"
    ))), printScheduleOpen && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-lg font-extrabold text-slate-900" }, activeTenant.shortName, " Examination Date Sheet"), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setPrintScheduleOpen(false),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex justify-end gap-2" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => window.print(),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print / Save as PDF")
    )))), feeCheckoutModal && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-extrabold text-blue-800 uppercase tracking-wider" }, activeTenant.shortName, " Fee Gateway"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 mt-0.5" }, feeCheckoutModal.feeType === "school" ? "Pay Academic Tuition Fee" : feeCheckoutModal.feeType === "bus" ? "Pay Transport Fee" : "Pay Combined Fees"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, feeCheckoutModal.record.studentName, " (", feeCheckoutModal.record.rollNo, ")")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setFeeCheckoutModal(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-400" }, "Total Payable Amount"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-amber-300" }, "\u20B9", (feeCheckoutModal.feeType === "school" ? feeCheckoutModal.record.schoolFeeAmount : feeCheckoutModal.feeType === "bus" ? feeCheckoutModal.record.busFeeAmount : feeCheckoutModal.record.schoolFeeAmount + feeCheckoutModal.record.busFeeAmount).toLocaleString("en-IN"), ".00")), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30" }, "Direct Settlement")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2" }, [
      { id: "UPI", label: "UPI / QR", icon: QrCode },
      { id: "CARD", label: "Card", icon: CreditCard },
      { id: "NETBANKING", label: "Net Banking", icon: Landmark },
      { id: "WALLET", label: "Wallets", icon: Wallet }
    ].map((opt) => {
      const Icon = opt.icon;
      const active = selectedFeePayMethod === opt.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: opt.id,
          type: "button",
          onClick: () => setSelectedFeePayMethod(opt.id),
          style: active ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-xs font-extrabold transition-all cursor-pointer ${active ? "text-white border-transparent shadow-sm" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement(Icon, { className: "w-4 h-4" }),
        /* @__PURE__ */ react_shim_default.createElement("span", null, opt.label)
      );
    })), /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleConfirmStudentFeePayment, className: "space-y-4" }, selectedFeePayMethod === "UPI" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, "Instant UPI QR Checkout"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Merchant VPA: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, activeTenant.upiMerchantVpa))), /* @__PURE__ */ react_shim_default.createElement(QrCode, { className: "w-12 h-12 text-slate-900" })), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        className: "w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(ShieldCheck, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Confirm & Pay \u20B9", (feeCheckoutModal.feeType === "school" ? feeCheckoutModal.record.schoolFeeAmount : feeCheckoutModal.feeType === "bus" ? feeCheckoutModal.record.busFeeAmount : feeCheckoutModal.record.schoolFeeAmount + feeCheckoutModal.record.busFeeAmount).toLocaleString("en-IN"))
    )))), admissionReceiptModal && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between border-b border-slate-200 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900" }, activeTenant.name), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, "Official Admission Fee Receipt")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setAdmissionReceiptModal(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex justify-end" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => handlePrintAdmissionReceipt(admissionReceiptModal),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Receipt")
    )))), feeReceiptModal && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between border-b border-slate-200 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200" }, /* @__PURE__ */ react_shim_default.createElement(CheckCircle2, { className: "w-3 h-3" }), "Official E-Receipt"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 mt-1" }, activeTenant.name), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500" }, activeTenant.affiliation)), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setFeeReceiptModal(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Student Name"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, feeReceiptModal.record.studentName)), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "ID & ", terms.unitShort), /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-blue-900" }, feeReceiptModal.record.rollNo, " \u2022 ", feeReceiptModal.record.grade))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center justify-end gap-2.5" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setFeeReceiptModal(null),
        className: "px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
      },
      "Close"
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => handlePrintStudentFeeReceipt(
          feeReceiptModal.record,
          feeReceiptModal.receiptScope
        ),
        style: { backgroundColor: activeTenant.primaryHex },
        className: "px-5 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(Printer, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "Print Official Receipt")
    )))), upiQrModal && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("style", null, `
            @keyframes oakridgeQrScanLine {
              0%, 100% { transform: translateY(8px); }
              50% { transform: translateY(236px); }
            }
          `), /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-blue-900/20 space-y-5 my-6" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between gap-3 border-b border-slate-200 pb-4" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("div", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-[11px] font-extrabold uppercase tracking-wider" }, /* @__PURE__ */ react_shim_default.createElement(QrCode, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "BHIM UPI Instant QR Gateway")), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-black text-slate-900 mt-1" }, "Scan QR with Any UPI App"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, upiQrModal.purpose)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-center gap-2 shrink-0" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold flex items-center gap-1.5" }, /* @__PURE__ */ react_shim_default.createElement(Clock, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-mono" }, String(Math.floor(upiQrCountdown / 60)).padStart(2, "0"), ":", String(upiQrCountdown % 60).padStart(2, "0"))), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: handleCancelLargeUpiQrModal,
        className: "p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    ))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] uppercase tracking-wider text-slate-400 font-bold" }, "Payee Merchant"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-sm font-extrabold text-white" }, upiQrModal.payeeName), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-300 mt-0.5" }, upiQrModal.payerLabel)), /* @__PURE__ */ react_shim_default.createElement("div", { className: "text-right" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] uppercase tracking-wider text-slate-400 font-bold" }, "Exact Amount"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl sm:text-3xl font-black text-amber-300" }, "\u20B9", upiQrModal.amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex flex-col items-center justify-center" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative p-4 bg-white rounded-3xl border-2 border-slate-900 shadow-xl" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "relative w-64 h-64 bg-white flex items-center justify-center overflow-hidden rounded-xl" }, /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        className: "absolute left-2 right-2 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-85 z-10 pointer-events-none",
        style: { animation: "oakridgeQrScanLine 2.8s ease-in-out infinite" }
      }
    ), /* @__PURE__ */ react_shim_default.createElement(
      "svg",
      {
        viewBox: "0 0 29 29",
        className: "w-full h-full text-slate-950",
        shapeRendering: "crispEdges"
      },
      /* @__PURE__ */ react_shim_default.createElement("rect", { width: "29", height: "29", fill: "#ffffff" }),
      /* @__PURE__ */ react_shim_default.createElement(
        "path",
        {
          fill: "#020617",
          d: "M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z"
        }
      ),
      /* @__PURE__ */ react_shim_default.createElement(
        "path",
        {
          fill: "#020617",
          d: "M21,1 h7 v7 h-7 z M22,2 v5 h5 v-5 z M23,3 h3 v3 h-3 z"
        }
      ),
      /* @__PURE__ */ react_shim_default.createElement(
        "path",
        {
          fill: "#020617",
          d: "M1,21 h7 v7 h-7 z M2,22 v5 h5 v-5 z M3,23 h3 v3 h-3 z"
        }
      ),
      /* @__PURE__ */ react_shim_default.createElement(
        "path",
        {
          fill: "#020617",
          d: "M10,1 h2 v1 h-2 z M14,1 h1 v2 h-1 z M17,1 h2 v1 h-2 z\n                         M10,3 h1 v2 h-1 z M12,3 h2 v1 h-2 z M16,3 h3 v2 h-3 z\n                         M10,6 h3 v1 h-3 z M15,6 h2 v2 h-2 z M18,6 h1 v1 h-1 z\n                         M1,10 h2 v2 h-2 z M5,10 h3 v1 h-3 z M10,10 h1 v3 h-1 z M18,10 h2 v2 h-2 z M22,10 h3 v1 h-3 z M27,10 h1 v3 h-1 z\n                         M2,13 h2 v1 h-2 z M6,13 h2 v2 h-2 z M21,13 h2 v1 h-2 z M25,13 h2 v2 h-2 z\n                         M1,16 h3 v1 h-3 z M5,16 h2 v2 h-2 z M9,16 h1 v3 h-1 z M19,16 h2 v1 h-2 z M23,16 h3 v2 h-3 z\n                         M2,19 h2 v1 h-2 z M6,19 h3 v1 h-3 z M20,19 h2 v2 h-2 z M24,19 h4 v1 h-4 z\n                         M10,21 h2 v2 h-2 z M14,21 h3 v1 h-3 z M19,21 h2 v3 h-2 z M23,21 h2 v2 h-2 z M27,21 h1 v2 h-1 z\n                         M11,24 h3 v1 h-3 z M16,24 h2 v2 h-2 z M21,24 h3 v1 h-3 z M25,24 h2 v3 h-2 z\n                         M10,27 h4 v1 h-4 z M15,27 h2 v1 h-2 z M19,27 h3 v1 h-3 z M24,27 h4 v1 h-4 z"
        }
      ),
      /* @__PURE__ */ react_shim_default.createElement(
        "path",
        {
          fill: "#020617",
          d: "M20,20 h5 v5 h-5 z M21,21 v3 h3 v-3 z M22,22 h1 v1 h-1 z"
        }
      )
    ), /* @__PURE__ */ react_shim_default.createElement("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none" }, /* @__PURE__ */ react_shim_default.createElement(
      "div",
      {
        style: {
          backgroundColor: activeTenant.primaryHex,
          color: activeTenant.accentHex
        },
        className: "w-12 h-12 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center"
      },
      /* @__PURE__ */ react_shim_default.createElement(GraduationCap, { className: "w-6 h-6" })
    )))), /* @__PURE__ */ react_shim_default.createElement("div", { className: "mt-3 flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-100 border border-slate-200 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-slate-500 font-semibold" }, "UPI ID:"), /* @__PURE__ */ react_shim_default.createElement("span", { className: "font-mono font-extrabold text-slate-900" }, upiQrModal.vpa), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(upiQrModal.vpa).catch(() => {
            });
          }
          setUpiVpaCopied(true);
          setTimeout(() => setUpiVpaCopied(false), 2e3);
        },
        className: "px-2.5 py-1 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-blue-900 font-extrabold text-[11px] flex items-center gap-1 cursor-pointer"
      },
      upiVpaCopied ? /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-emerald-700" }, "Copied!")) : /* @__PURE__ */ react_shim_default.createElement(react_shim_default.Fragment, null, /* @__PURE__ */ react_shim_default.createElement(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ react_shim_default.createElement("span", null, "Copy"))
    ))), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1" }, "12-Digit UPI Transaction / UTR Reference Number (Optional)"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: upiQrUtrInput,
        onChange: (e) => setUpiQrUtrInput(e.target.value),
        placeholder: "Enter 12-digit UTR from your UPI app",
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-2.5 pt-1" }, /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: handleVerifyLargeUpiQrPayment,
        className: "w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(CheckCircle2, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, "I Have Paid \u2014 Verify & Generate Receipt")
    ), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "button",
        onClick: handleCancelLargeUpiQrModal,
        className: "w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
      },
      "Cancel / Change Payment Method"
    )))), billingPayModal && /* @__PURE__ */ react_shim_default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("span", { className: "text-xs font-extrabold text-blue-800 uppercase tracking-wider" }, "Platform Subscription Payment"), /* @__PURE__ */ react_shim_default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 mt-0.5" }, "Pay Invoice ", billingPayModal.invoice.id), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, billingPayModal.invoice.period, " \u2022 ", billingPayModal.invoice.students.toLocaleString("en-IN"), " students")), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        onClick: () => setBillingPayModal(null),
        className: "p-1.5 rounded-xl text-slate-400 hover:text-slate-700 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-xs text-slate-400" }, "Total Payable (incl. 18% GST)"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-2xl font-black text-amber-300" }, "\u20B9", billingTotal(billingPayModal.invoice).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), /* @__PURE__ */ react_shim_default.createElement("span", { className: "px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30" }, "Demo Mode")), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-3 sm:grid-cols-5 gap-2" }, [
      { id: "UPI", label: "UPI / QR", icon: QrCode },
      { id: "CARD", label: "Card", icon: CreditCard },
      { id: "NETBANKING", label: "Net Banking", icon: Landmark },
      { id: "WALLET", label: "Wallets", icon: Wallet },
      { id: "BANK", label: "Bank Transfer", icon: Landmark }
    ].map((opt) => {
      const Icon = opt.icon;
      const active = billingMethod === opt.id;
      return /* @__PURE__ */ react_shim_default.createElement(
        "button",
        {
          key: opt.id,
          type: "button",
          onClick: () => setBillingMethod(opt.id),
          style: active ? { backgroundColor: activeTenant.primaryHex } : void 0,
          className: `p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-[11px] font-extrabold transition-all cursor-pointer ${active ? "text-white border-transparent shadow-sm" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"}`
        },
        /* @__PURE__ */ react_shim_default.createElement(Icon, { className: "w-4 h-4" }),
        /* @__PURE__ */ react_shim_default.createElement("span", null, opt.label)
      );
    })), /* @__PURE__ */ react_shim_default.createElement("form", { onSubmit: handleConfirmBillingPay, className: "space-y-4" }, billingMethod === "UPI" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, "Instant UPI QR Checkout"), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-slate-500" }, "Payee UPI ID: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, PLATFORM_VPA))), /* @__PURE__ */ react_shim_default.createElement(QrCode, { className: "w-12 h-12 text-slate-900" })), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2" }, ["Google Pay", "PhonePe", "Paytm", "BHIM UPI"].map((app) => /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        key: app,
        type: "button",
        onClick: () => setFeeUpiApp(app),
        className: `px-2 py-2 rounded-xl border text-[11px] font-bold cursor-pointer ${feeUpiApp === app ? "bg-blue-50 border-blue-600 text-blue-900" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`
      },
      app
    )))), billingMethod === "CARD" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Card Number"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: feeCardForm.number,
        onChange: (e) => setFeeCardForm({ ...feeCardForm, number: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Name on Card"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: feeCardForm.name,
        onChange: (e) => setFeeCardForm({ ...feeCardForm, name: e.target.value }),
        placeholder: "Cardholder name",
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Expiry"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: feeCardForm.expiry,
        onChange: (e) => setFeeCardForm({ ...feeCardForm, expiry: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    )), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "CVV"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "password",
        value: feeCardForm.cvv,
        onChange: (e) => setFeeCardForm({ ...feeCardForm, cvv: e.target.value }),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-slate-500" }, "Demo only. Card details are not sent anywhere.")), billingMethod === "NETBANKING" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "text-xs" }, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Choose your bank"), /* @__PURE__ */ react_shim_default.createElement(
      "select",
      {
        value: feeBankName,
        onChange: (e) => setFeeBankName(e.target.value),
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      },
      ["HDFC Bank", "State Bank of India", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank", "Bank of Baroda", "Punjab National Bank"].map((b) => /* @__PURE__ */ react_shim_default.createElement("option", { key: b, value: b }, b))
    )), billingMethod === "WALLET" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "grid grid-cols-2 gap-2" }, ["Amazon Pay", "PhonePe Wallet", "Paytm Wallet", "MobiKwik"].map((w) => /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        key: w,
        type: "button",
        onClick: () => setFeeWalletName(w),
        className: `px-3 py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${feeWalletName === w ? "bg-blue-50 border-blue-600 text-blue-900" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`
      },
      w
    ))), billingMethod === "BANK" && /* @__PURE__ */ react_shim_default.createElement("div", { className: "space-y-3 text-xs" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-extrabold text-slate-900" }, "Transfer using NEFT, IMPS or RTGS"), /* @__PURE__ */ react_shim_default.createElement("p", null, "Account name: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, PLATFORM_BANK.accountName)), /* @__PURE__ */ react_shim_default.createElement("p", null, "Account number: ", /* @__PURE__ */ react_shim_default.createElement("strong", { className: "font-mono" }, PLATFORM_BANK.accountNumber)), /* @__PURE__ */ react_shim_default.createElement("p", null, "IFSC: ", /* @__PURE__ */ react_shim_default.createElement("strong", { className: "font-mono" }, PLATFORM_BANK.ifsc)), /* @__PURE__ */ react_shim_default.createElement("p", null, "Bank: ", /* @__PURE__ */ react_shim_default.createElement("strong", null, PLATFORM_BANK.bank)), /* @__PURE__ */ react_shim_default.createElement("p", { className: "text-[11px] text-amber-700" }, "Placeholder details. Replace them with your real account before going live.")), /* @__PURE__ */ react_shim_default.createElement("div", null, /* @__PURE__ */ react_shim_default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Transfer reference / UTR (optional)"), /* @__PURE__ */ react_shim_default.createElement(
      "input",
      {
        type: "text",
        value: billingBankUtr,
        onChange: (e) => setBillingBankUtr(e.target.value),
        placeholder: "Enter the UTR from your bank",
        className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
      }
    ))), /* @__PURE__ */ react_shim_default.createElement(
      "button",
      {
        type: "submit",
        className: "w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
      },
      /* @__PURE__ */ react_shim_default.createElement(ShieldCheck, { className: "w-4 h-4" }),
      /* @__PURE__ */ react_shim_default.createElement("span", null, billingMethod === "UPI" ? "Show QR & Pay \u20B9" : "Confirm & Pay \u20B9", billingTotal(billingPayModal.invoice).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
    )))), /* @__PURE__ */ react_shim_default.createElement("footer", { className: "bg-slate-900 text-slate-400 text-xs py-6 px-4 mt-12 border-t border-slate-800" }, /* @__PURE__ */ react_shim_default.createElement("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3" }, /* @__PURE__ */ react_shim_default.createElement("p", { className: "font-semibold text-slate-300" }, "\xA9 2026 ", activeTenant.name, " \u2022 Powered by EduCloud White-Label ERP SaaS"), /* @__PURE__ */ react_shim_default.createElement("p", null, activeTenant.affiliation))));
  }

  // b/entry.jsx
  var el = document.getElementById("root");
  if (!el) {
    el = document.createElement("div");
    el.id = "root";
    document.body.appendChild(el);
  }
  window.ReactDOM.createRoot(el).render(/* @__PURE__ */ react_shim_default.createElement(App, null));
})();
