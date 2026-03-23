import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Scale, 
  Cpu, 
  Lock, 
  ChevronRight, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowRight,
  Gavel,
  FileText,
  Zap
} from 'lucide-react';
import { LegalScaleAnimation } from './components/LegalScaleAnimation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-legal-navy/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-legal-gold flex items-center justify-center rounded-lg">
            <Scale className="text-legal-navy w-6 h-6" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-wider text-white">LexAI</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['核心优势', '定制方案', '安全合规', '关于我们'].map((item) => (
            <a key={item} href={`#${item}`} className="text-sm font-medium text-slate-400 hover:text-legal-gold transition-colors">
              {item}
            </a>
          ))}
          <button className="px-6 py-2.5 bg-legal-gold text-legal-navy font-bold rounded-full hover:bg-white transition-all transform hover:scale-105">
            立即预约
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-legal-navy border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {['核心优势', '定制方案', '安全合规', '关于我们'].map((item) => (
              <a key={item} href={`#${item}`} className="text-lg font-serif text-slate-300" onClick={() => setIsOpen(false)}>
                {item}
              </a>
            ))}
            <button className="w-full py-4 bg-legal-gold text-legal-navy font-bold rounded-xl">
              立即预约部署
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass-card p-8 rounded-2xl hover:border-legal-gold/50 transition-all group"
  >
    <div className="w-14 h-14 bg-legal-gold/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-legal-gold/20 transition-colors">
      <Icon className="text-legal-gold w-7 h-7" />
    </div>
    <h3 className="text-2xl font-serif text-white mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-legal-gold selection:text-legal-navy">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
            alt="Legal Office" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-legal-navy via-legal-navy/90 to-legal-navy" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-legal-gold/10 border border-legal-gold/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-legal-gold animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-legal-gold uppercase">Enterprise Legal Intelligence</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-serif text-white leading-[1.1] mb-8">
              重塑法律边界 <br />
              <span className="text-gradient-gold italic">私有化大模型</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-xl mb-10 leading-relaxed">
              为顶级律所与企业法务部量身定制的 AI 基础设施。将法律权威性与神经网络的无限算力完美融合，确保每一行代码都承载正义的重量。
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button className="px-10 py-5 bg-legal-gold text-legal-navy font-bold rounded-full hover:shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all flex items-center justify-center gap-2 group">
                预约专属部署方案 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 border border-white/20 text-white font-bold rounded-full hover:bg-white/5 transition-all">
                查看技术白皮书
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <LegalScaleAnimation />
            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-4 -left-4 glass-card p-6 rounded-2xl"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-lg">
                  <CheckCircle2 className="text-emerald-500 w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-xs text-slate-400 uppercase tracking-tighter">法律条文精准匹配</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
          {['Red Circle Firms', 'Fortune 500', 'Legal Tech Alliance', 'Global Arbitration'].map((name) => (
            <span key={name} className="text-xl font-serif text-white tracking-widest uppercase">{name}</span>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="核心优势" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl lg:text-6xl text-white mb-6">权威、机密、极致精准</h2>
            <p className="text-slate-400 text-lg">我们不仅提供模型，更是在构建一个受法律保护的数字大脑。</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Lock}
              title="100% 私有化部署"
              desc="数据不出内网，模型在您的服务器上运行。完全隔离的计算环境，满足最严苛的法律保密协议。"
              delay={0.1}
            />
            <FeatureCard 
              icon={Cpu}
              title="深度行业微调"
              desc="基于数百万份判决书、法律法规及您的私有卷宗进行微调，让 AI 真正理解复杂的法律逻辑与术语。"
              delay={0.2}
            />
            <FeatureCard 
              icon={Shield}
              title="合规性实时监控"
              desc="内置法律合规性检查引擎，自动识别潜在风险，确保所有输出均符合现行法律框架。"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Image & Content Section */}
      <section className="py-32 bg-legal-slate/30">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000" 
                alt="Legal Tech" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-legal-gold/20 blur-[100px] -z-10" />
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-6xl text-white mb-10 leading-tight">
              从繁杂卷宗中 <br />
              <span className="italic text-legal-gold">提取正义的脉络</span>
            </h2>
            <div className="space-y-8">
              {[
                { icon: FileText, title: '智能合同审查', desc: '秒级识别合同漏洞，自动对标行业标准条款。' },
                { icon: Gavel, title: '诉讼策略模拟', desc: '基于历史判例大数据，预测案件走向与风险概率。' },
                { icon: Zap, title: '法律知识图谱', desc: '构建企业内部法律知识库，实现跨部门法律协同。' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-legal-gold/10 flex items-center justify-center">
                    <item.icon className="text-legal-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl text-white mb-2">{item.title}</h4>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-card rounded-[40px] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
               <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000" 
                alt="Abstract Tech" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <h2 className="text-4xl lg:text-7xl text-white mb-8 relative z-10">
              开启您的 <br />
              <span className="text-gradient-gold">专属法律智能时代</span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto relative z-10">
              立即联系我们的资深顾问，获取为您量身定制的私有化部署方案与技术演示。
            </p>
            
            <form className="max-w-md mx-auto relative z-10 flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="输入您的企业邮箱" 
                className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-full text-white focus:outline-none focus:border-legal-gold transition-all"
              />
              <button className="w-full py-5 bg-legal-gold text-legal-navy font-bold rounded-full hover:scale-[1.02] transition-all shadow-2xl">
                立即预约演示
              </button>
              <p className="text-xs text-slate-500">
                点击预约即表示您同意我们的《隐私协议》与《保密条款》
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-legal-gold flex items-center justify-center rounded-lg">
                <Scale className="text-legal-navy w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold tracking-wider text-white">LexAI</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              LexAI 致力于将最前沿的生成式 AI 技术引入法律行业，为全球菁英法律机构提供安全、精准、高效的智能解决方案。
            </p>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-6">产品</h5>
            <ul className="space-y-4 text-slate-500">
              <li>私有化部署</li>
              <li>模型微调服务</li>
              <li>法律知识库</li>
              <li>API 接口</li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-6">联系我们</h5>
            <ul className="space-y-4 text-slate-500">
              <li>上海市浦东新区陆家嘴环路</li>
              <li>contact@lexai.tech</li>
              <li>400-888-9999</li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">© 2026 LexAI Technology. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-600">
            <span>隐私政策</span>
            <span>服务条款</span>
            <span>Cookie 设置</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
