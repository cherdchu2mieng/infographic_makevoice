import React, { useState } from 'react';
import { 
  Mic, 
  Cpu, 
  Users, 
  Lock, 
  Unlock, 
  ChevronRight, 
  CheckCircle2, 
  Terminal,
  MessageSquare,
  Zap,
  Activity
} from 'lucide-react';

const App = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "กการรับคำสั่งเสียง (Voice Input)",
      desc: "ผู้ใช้พูดคำสั่งผ่านไมโครโฟน เช่น 'ช่วยวิเคราะห์ไฟล์และสรุปงานให้หน่อย'",
      icon: <Mic className="w-8 h-8 text-blue-400" />,
      color: "blue",
      details: "ใช้ระบบ STT (Speech-to-Text) เช่น OpenAI Whisper แปลงเสียงเป็นข้อความ"
    },
    {
      id: 2,
      title: "การวิเคราะห์ความตั้งใจ (Master AI)",
      desc: "AI ตัวหลัก (Claude) ตีความข้อความและแตกงานออกเป็นงานย่อยๆ",
      icon: <Cpu className="w-8 h-8 text-purple-400" />,
      color: "purple",
      details: "คิดแผนงาน (Decomposition): งานนี้ต้องใช้ Agent 3 ตัว"
    },
    {
      id: 3,
      title: "การทำงานพร้อมกัน (Parallel Action)",
      desc: "เรียกใช้ Sub-agents หลายตัวรุมทำงานที่ได้รับมอบหมาย",
      icon: <Users className="w-8 h-8 text-pink-400" />,
      color: "pink",
      details: "Agent 1: สรุปงาน / Agent 2: วิเคราะห์โค้ด / Agent 3: เช็คประวัติ"
    },
    {
      id: 4,
      title: "ระบบล็อก (Agent Locking)",
      desc: "รันสคริปต์ agent-lock.sh เพื่อจองคิวงานและป้องกันไฟล์เสีย",
      icon: <Lock className="w-8 h-8 text-yellow-400" />,
      color: "yellow",
      details: "สร้างไฟล์ .lock เพื่อบอกว่า 'ฉันกำลังทำงานนี้อยู่ ห้ามบอทตัวอื่นมายุ่ง'"
    },
    {
      id: 5,
      title: "สรุปผลงาน (Result Synthesis)",
      desc: "รวบรวมข้อมูลจากบอททุกตัวมาตอบกลับเจ้านาย",
      icon: <CheckCircle2 className="w-8 h-8 text-green-400" />,
      color: "green",
      details: "AI สรุปรายงานสุดท้ายและปลดล็อก (Unlock) เพื่อรอรับคำสั่งใหม่"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-4">
            <Zap className="w-4 h-4" />
            <span>Interactive Workflow System</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            เส้นทางการทำงานของ Multi-Agent AI
          </h1>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
            ทำความเข้าใจว่าคำสั่งเสียงของคุณ กลายเป็นผลลัพธ์จากกองทัพ AI ได้อย่างไร
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                  activeStep === index 
                    ? `bg-slate-900 border-${step.color}-500/50 shadow-lg shadow-${step.color}-500/10` 
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 opacity-60 hover:opacity-100'
                }`}
              >
                <div className={`p-2 rounded-lg bg-slate-800 border border-slate-700`}>
                  {step.icon}
                </div>
                <div>
                  <h3 className={`font-bold ${activeStep === index ? `text-${step.color}-400` : 'text-slate-200'}`}>
                    {step.id}. {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{step.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 min-h-[500px] flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Activity className="w-32 h-32 text-blue-500" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                  {steps[activeStep].icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{steps[activeStep].title}</h2>
                  <span className="text-xs uppercase tracking-wider text-slate-500">Processing Stage {activeStep + 1} of 5</span>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 mb-8 leading-relaxed">
                <p className="text-slate-300 text-lg italic mb-4">"{steps[activeStep].desc}"</p>
                <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg w-fit">
                   <CheckCircle2 className="w-4 h-4" />
                   <span>{steps[activeStep].details}</span>
                </div>
              </div>

              <div className="mt-auto border-t border-slate-800 pt-8">
                {activeStep === 0 && (
                  <div className="flex justify-center py-8">
                    <div className="relative">
                      <div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping"></div>
                      <div className="relative w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center">
                        <Mic className="w-10 h-10 text-white" />
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-purple-400" />
                      <div className="flex-1 ml-3 h-2 bg-slate-700 rounded-full overflow-hidden">
                         <div className="h-full bg-purple-500 w-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-pink-500/20 border border-pink-500/50 rounded-lg flex items-center justify-center mb-2">
                          <Users className="w-6 h-6 text-pink-400" />
                        </div>
                        <span className="text-xs font-mono">Agent {i}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="bg-black/80 rounded-xl p-4 font-mono text-xs overflow-hidden border border-slate-700">
                    <div className="flex gap-2 mb-2 text-slate-500 border-b border-slate-800 pb-2">
                      <Terminal className="w-4 h-4" />
                      <span>agent-lock.sh status</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-emerald-400">🟢 Agent 1: IDLE (Unlocked)</p>
                      <p className="text-blue-400 flex items-center gap-2">🔵 Agent 2: <span className="bg-blue-500 text-white px-1 rounded">LOCKED</span></p>
                    </div>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="flex flex-col items-center justify-center py-4 text-center">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                    </div>
                    <h4 className="text-lg font-bold">งานเสร็จสิ้น 100%</h4>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-auto pt-8 flex justify-between items-center">
              <button 
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors disabled:opacity-0"
                disabled={activeStep === 0}
              >
                ← ย้อนกลับ
              </button>
              <button 
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2"
                disabled={activeStep === steps.length - 1}
              >
                ถัดไป <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;