import React, { useState, useEffect } from 'react';

// --- أيقونات SVG مدمجة (لا تحتاج لتثبيت أي حزمة) ---
const CalculatorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
);

const ActivityIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
);

const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
);

const LightbulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
);

const App: React.FC = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [tip, setTip] = useState<string>('');
  const [color, setColor] = useState<string>('text-gray-400');
  const [bgColor, setBgColor] = useState<string>('bg-gray-50');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w > 0 && h > 0) {
      const heightInMeters = h / 100;
      const bmiValue = w / (heightInMeters * heightInMeters);
      const bmiFormatted = bmiValue.toFixed(1);
      setBmi(bmiFormatted);

      if (bmiValue < 18.5) {
        setMessage('وزن أقل من الطبيعي');
        setTip('نصيحة: ركز على تناول البروتينات والنشويات المعقدة لزيادة الوزن بطريقة صحية.');
        setColor('text-blue-600');
        setBgColor('bg-blue-50');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setMessage('وزن مثالي - أحسنت!');
        setTip('نصيحة: استمر في ممارسة الرياضة وتناول وجبات متوازنة للحفاظ على رشاقتك.');
        setColor('text-green-600');
        setBgColor('bg-green-50');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setMessage('زيادة في الوزن');
        setTip('نصيحة: حاول تقليل السكريات المضافة وزيادة النشاط البدني اليومي بمقدار 30 دقيقة مشي.');
        setColor('text-yellow-600');
        setBgColor('bg-yellow-50');
      } else {
        setMessage('سمنة - يرجى الانتباه');
        setTip('نصيحة: يفضل استشارة أخصائي تغذية وابدأ بتقليل الوجبات السريعة تدريجياً.');
        setColor('text-red-600');
        setBgColor('bg-red-50');
      }
    }
  };

  const resetAll = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setMessage('');
    setTip('');
    setBgColor('bg-gray-50');
  };

  if (!isLoaded) return <div className="p-10 text-center font-sans">جاري التحميل...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 md:p-6" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 font-sans transition-all duration-500 text-right">
        
        {/* رأس التطبيق */}
        <div className="bg-emerald-600 p-8 text-white text-center relative">
          <div className="absolute top-4 left-4 opacity-20">
            <ActivityIcon size={40} />
          </div>
          <h1 className="text-2xl font-black mb-2 text-white">حاسبة الوزن الذكية</h1>
          <p className="text-emerald-100 text-sm">اعرف حالتك الصحية بدقة وسرعة</p>
        </div>

        {/* مدخلات البيانات */}
        <div className="p-8">
          <form onSubmit={calculateBmi} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">الوزن (كيلوجرام)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="مثال: 70"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all text-center font-bold text-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">الطول (سنتيمتر)</label>
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="مثال: 170"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all text-center font-bold text-lg"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-emerald-100 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <CalculatorIcon /> احسب مؤشر BMI
            </button>
          </form>

          {/* ظهور النتيجة */}
          {bmi && (
            <div className={`mt-8 p-6 ${bgColor} rounded-[2rem] border border-gray-200 transition-colors duration-500 animate-in fade-in zoom-in-95`}>
              <div className="text-center mb-4">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">نتيجتك هي</p>
                <div className={`text-5xl font-black mb-2 ${color}`}>{bmi}</div>
                <p className={`font-black text-lg ${color}`}>{message}</p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm p-4 rounded-2xl border border-white/50 flex gap-3 text-right shadow-sm">
                <div className={color + " shrink-0 mt-0.5"}>
                  <LightbulbIcon />
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                  {tip}
                </p>
              </div>

              <button 
                onClick={resetAll}
                className="mt-6 w-full flex items-center justify-center gap-2 text-gray-400 hover:text-emerald-600 font-bold text-sm transition-colors"
              >
                <RefreshIcon /> إعادة المحاولة
              </button>
            </div>
          )}

          {/* تنبيه بسيط */}
          <div className="mt-8 flex gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 text-right">
            <div className="text-blue-500 shrink-0">
              <InfoIcon />
            </div>
            <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
              <strong>تنبيه:</strong> هذا المؤشر هو أداة استرشادية فقط ولا يغني عن تشخيص الطبيب المختص.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
