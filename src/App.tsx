/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Plus, 
  Server, 
  Terminal, 
  Search, 
  Bell, 
  HelpCircle, 
  Settings, 
  Tag, 
  Upload, 
  Play, 
  Key, 
  Brain, 
  StopCircle, 
  Download, 
  BarChart3, 
  Filter, 
  RefreshCw, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal,
  Box as Architecture
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: '标注看板', icon: LayoutDashboard },
  { id: 'models', label: '模型与场景管理', icon: Cpu },
];

const FOOTER_ITEMS = [
  { id: 'status', label: '系统状态', icon: Server },
  { id: 'logs', label: 'API 日志', icon: Terminal },
];

const STATS = [
  { label: '成功', value: '9,412', color: 'text-emerald-600' },
  { label: '失败', value: '372', color: 'text-rose-600' },
  { label: '剩余', value: '2,696', color: 'text-slate-700' },
  { label: '平均匹配', value: '94.2%', color: 'text-blue-600' },
  { label: '平均速度', value: '120/s', color: 'text-slate-700' },
  { label: '工作节点', value: '12 活跃', color: 'text-slate-700' },
];

const TABLE_DATA = [
  {
    id: '01',
    title: '基础设施建设二期项目',
    projectId: 'PRJ-2023-9021',
    l1: '工业',
    l2: '制造业',
    l3: '汽车零部件',
    method: '大模型',
    modelId: 'GPT-4-Turbo',
    match: '98%',
    status: 'success'
  },
  {
    id: '02',
    title: '智能电网效率与监控解决方案',
    projectId: 'PRJ-2023-8842',
    l1: '能源',
    l2: '可再生能源',
    l3: '电网',
    method: '关键词',
    modelId: 'Regex-v2.1',
    match: '85%',
    status: 'warning'
  },
  {
    id: '03',
    title: '市场合规监管框架更新',
    projectId: 'PRJ-2023-7710',
    l1: '市场监管',
    l2: '法律',
    l3: '合规',
    method: '大模型',
    modelId: 'GPT-3.5-L3',
    match: '94%',
    status: 'success'
  },
  {
    id: '04',
    title: '农业物联网传感器实施',
    projectId: 'PRJ-2023-6623',
    l1: '工业',
    l2: '农业科技',
    l3: '田间监控',
    method: '大模型',
    modelId: 'Claude-2',
    match: '99%',
    status: 'success'
  }
];

const MODELS_DATA = [
  { id: 'M-001', name: 'GPT-4-Turbo', type: '大语言模型', version: 'v2.4', status: '活跃', accuracy: '98.2%', updated: '2024-03-15' },
  { id: 'M-002', name: 'Claude-3-Opus', type: '大语言模型', version: 'v1.0', status: '活跃', accuracy: '99.1%', updated: '2024-03-18' },
  { id: 'M-003', name: 'Regex-v2.1', type: '规则引擎', version: 'v2.1', status: '待机', accuracy: '85.4%', updated: '2024-02-28' },
  { id: 'M-004', name: 'GPT-3.5-L3', type: '大语言模型', version: 'v3.2', status: '活跃', accuracy: '94.8%', updated: '2024-03-10' },
];

const MODEL_STATS = [
  { label: '总模型数', value: '24', color: 'text-blue-600' },
  { label: '活跃模型', value: '18', color: 'text-emerald-600' },
  { label: '平均准确率', value: '96.5%', color: 'text-blue-600' },
  { label: '本月训练', value: '5', color: 'text-slate-700' },
];

const SCENES_DATA = [
  { 
    id: 'S-001', 
    name: '电商商机', 
    description: '针对电商场景定制的自动化标注模型，已集成 12 个子类别。',
    activeModels: 4,
    status: '已优化',
    accuracy: '98.5%',
    icon: Architecture
  },
  { 
    id: 'S-002', 
    name: '金融合规', 
    description: '金融行业合规性检查，支持多语言法律文本分析。',
    activeModels: 3,
    status: '运行中',
    accuracy: '97.2%',
    icon: Server
  },
  { 
    id: 'S-003', 
    name: '工业制造', 
    description: '工业零部件分类与缺陷检测，支持高频实时流处理。',
    activeModels: 5,
    status: '已优化',
    accuracy: '99.1%',
    icon: Cpu
  },
];

export default function App() {
  const [batchSize, setBatchSize] = useState('100 条');
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="flex h-screen bg-[#F7F9FB] text-[#191C1E] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#F8FAFC] border-r border-slate-200 flex flex-col py-6 z-50">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#004BCA] flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <Architecture size={24} />
            </div>
            <div>
              <h2 className="text-lg font-black text-blue-700 leading-tight">B2B AI 数据</h2>
              <p className="text-xs text-slate-500 font-medium">精准架构师</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={cn(
                "w-[calc(100%-16px)] mx-2 flex items-center px-4 py-3 rounded-lg transition-all duration-300",
                currentView === item.id 
                  ? "bg-white text-blue-600 shadow-sm font-semibold" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100 font-medium"
              )}
            >
              <item.icon className="mr-3" size={20} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 mb-6">
          <button className="w-full py-2.5 px-4 bg-[#004BCA] text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 active:scale-95 transition-transform">
            <Plus size={18} />
            新建标注任务
          </button>
        </div>

        <div className="mt-auto border-t border-slate-200 pt-4">
          {FOOTER_ITEMS.map((item) => (
            <button
              key={item.id}
              className="w-[calc(100%-16px)] mx-2 flex items-center px-4 py-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all font-medium text-left"
            >
              <item.icon className="mr-3" size={18} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 font-headline">智能平台</h1>
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="搜索任务或数据集..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors"><Bell size={20} /></button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors"><HelpCircle size={20} /></button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors"><Settings size={20} /></button>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900">陈亚历克斯</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">首席架构师</p>
              </div>
              <img 
                src="https://picsum.photos/seed/alex/100/100" 
                alt="User profile" 
                className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 max-w-[1600px] mx-auto w-full">
          <AnimatePresence mode="wait">
            {currentView === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Page Title */}
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-blue-600 font-semibold mb-1">
                      <Tag size={18} />
                      <span className="text-xs tracking-widest uppercase">AI 标注服务</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 font-headline tracking-tight">
                      商机信息自动标注
                    </h2>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-900 font-semibold rounded-lg text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                      <Upload size={18} />
                      上传 Excel
                    </button>
                    <button className="px-5 py-2.5 bg-[#004BCA] text-white font-semibold rounded-lg text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-blue-600/20 transition-all active:scale-95">
                      <Play size={18} />
                      开始工作流
                    </button>
                  </div>
                </div>

                {/* Top Section: Controls & Progress */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                  {/* Execution Classification */}
                  <div className="lg:col-span-8 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        <div className="w-2 h-6 bg-blue-600 rounded-full" />
                        执行分类
                      </h3>
                      <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
                        <span className="text-xs font-medium text-slate-500 px-2">批次大小</span>
                        <select 
                          value={batchSize}
                          onChange={(e) => setBatchSize(e.target.value)}
                          className="bg-transparent border-none text-sm font-bold text-blue-600 focus:ring-0 py-0 pr-8"
                        >
                          <option>100 条</option>
                          <option>500 条</option>
                          <option>1000 条</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center gap-2">
                        <Key size={16} />
                        关键词分类
                      </button>
                      <button className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center gap-2">
                        <Brain size={16} />
                        大模型分类
                      </button>
                      <div className="w-px h-8 bg-slate-200 mx-1" />
                      <button className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg text-sm font-semibold hover:bg-rose-100 transition-colors flex items-center gap-2">
                        <StopCircle size={16} />
                        停止
                      </button>
                      <button className="px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-sm font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2 ml-auto">
                        <Download size={16} />
                        导出结果
                      </button>
                    </div>
                  </div>

                  {/* Global Progress */}
                  <div className="lg:col-span-4 bg-[#004BCA] text-white rounded-xl p-6 shadow-xl shadow-blue-600/10 relative overflow-hidden">
                    <div className="relative z-10 h-full flex flex-col">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-white/70 text-xs font-medium uppercase tracking-widest">全局进度</p>
                          <h3 className="text-2xl font-bold mt-1">78.4%</h3>
                        </div>
                        <BarChart3 className="text-white/40" size={32} />
                      </div>
                      <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mb-6">
                        <div className="bg-white h-full w-[78.4%] rounded-full shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-auto">
                        <div>
                          <p className="text-white/60 text-[10px] uppercase font-bold">总任务数</p>
                          <p className="text-lg font-bold">12,480</p>
                        </div>
                        <div>
                          <p className="text-white/60 text-[10px] uppercase font-bold">已完成</p>
                          <p className="text-lg font-bold">9,784</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 opacity-10">
                      <BarChart3 size={120} />
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  {STATS.map((stat, i) => (
                    <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center">
                      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                      <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <h3 className="font-bold text-lg">分类结果</h3>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-tight">
                        实时流
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Filter size={20} /></button>
                      <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><RefreshCw size={20} /></button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                          <th className="py-4 px-6 w-16">#</th>
                          <th className="py-4 px-6 min-w-[300px]">项目标题</th>
                          <th className="py-4 px-6">一级类别</th>
                          <th className="py-4 px-6">二级类别</th>
                          <th className="py-4 px-6">三级类别</th>
                          <th className="py-4 px-6">方法</th>
                          <th className="py-4 px-6">模型 ID</th>
                          <th className="py-4 px-6 text-center">匹配度</th>
                          <th className="py-4 px-6 text-right">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {TABLE_DATA.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50/80 transition-colors group">
                            <td className="py-5 px-6 text-sm text-slate-400 font-mono">{row.id}</td>
                            <td className="py-5 px-6">
                              <p className="text-sm font-semibold text-slate-900 line-clamp-1">{row.title}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">ID: {row.projectId}</p>
                            </td>
                            <td className="py-5 px-6">
                              <span className={cn(
                                "px-2.5 py-1 text-[11px] font-bold rounded-full",
                                row.l1 === '工业' ? "bg-emerald-100 text-emerald-700" : 
                                row.l1 === '能源' ? "bg-blue-100 text-blue-700" :
                                "bg-slate-100 text-slate-700 border border-slate-200"
                              )}>
                                {row.l1}
                              </span>
                            </td>
                            <td className="py-5 px-6 text-sm font-medium text-slate-600">{row.l2}</td>
                            <td className="py-5 px-6 text-sm font-medium text-slate-600">{row.l3}</td>
                            <td className="py-5 px-6">
                              <div className="flex items-center gap-2">
                                {row.method === '大模型' ? <Brain size={14} className="text-blue-600" /> : <Key size={14} className="text-blue-600" />}
                                <span className="text-xs font-semibold text-blue-600">{row.method}</span>
                              </div>
                            </td>
                            <td className="py-5 px-6 text-sm text-slate-500 font-mono">{row.modelId}</td>
                            <td className="py-5 px-6 text-center">
                              <div className={cn(
                                "inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-bold text-xs",
                                row.status === 'success' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                              )}>
                                <div className={cn("w-1.5 h-1.5 rounded-full", row.status === 'success' ? "bg-emerald-500" : "bg-amber-500")} />
                                {row.match}
                              </div>
                            </td>
                            <td className="py-5 px-6 text-right">
                              <button className="text-blue-600 font-bold text-xs hover:underline decoration-2 underline-offset-4">
                                查看详情
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-6 bg-slate-50 flex items-center justify-between border-t border-slate-100">
                    <p className="text-xs font-medium text-slate-500">显示 4 / 12,480 条记录</p>
                    <div className="flex items-center gap-1">
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:text-blue-600 transition-all">
                        <ChevronLeft size={16} />
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-xs shadow-sm">1</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:text-blue-600 transition-all font-bold text-xs">2</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:text-blue-600 transition-all font-bold text-xs">3</button>
                      <span className="px-2 text-slate-400 text-xs">...</span>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:text-blue-600 transition-all font-bold text-xs">420</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white hover:text-blue-600 transition-all">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="models"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Page Title */}
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-blue-600 font-semibold mb-1">
                      <Cpu size={18} />
                      <span className="text-xs tracking-widest uppercase">模型中心</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 font-headline tracking-tight">
                      模型与场景管理
                    </h2>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-900 font-semibold rounded-lg text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                      <RefreshCw size={18} />
                      同步模型
                    </button>
                    <button className="px-5 py-2.5 bg-[#004BCA] text-white font-semibold rounded-lg text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-blue-600/20 transition-all active:scale-95">
                      <Plus size={18} />
                      训练新模型
                    </button>
                  </div>
                </div>

                {/* Model Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {MODEL_STATS.map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                      <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Models Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-lg">已部署模型</h3>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">全部</button>
                      <button className="px-3 py-1.5 text-slate-500 text-xs font-bold">活跃</button>
                      <button className="px-3 py-1.5 text-slate-500 text-xs font-bold">待机</button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                          <th className="py-4 px-6 w-16">ID</th>
                          <th className="py-4 px-6">模型名称</th>
                          <th className="py-4 px-6">类型</th>
                          <th className="py-4 px-6">版本</th>
                          <th className="py-4 px-6">状态</th>
                          <th className="py-4 px-6">准确率</th>
                          <th className="py-4 px-6">最后更新</th>
                          <th className="py-4 px-6 text-right">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {MODELS_DATA.map((model) => (
                          <tr key={model.id} className="hover:bg-slate-50/80 transition-colors group">
                            <td className="py-5 px-6 text-sm text-slate-400 font-mono">{model.id}</td>
                            <td className="py-5 px-6">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                  <Brain size={18} />
                                </div>
                                <span className="text-sm font-semibold text-slate-900">{model.name}</span>
                              </div>
                            </td>
                            <td className="py-5 px-6 text-sm text-slate-600 font-medium">{model.type}</td>
                            <td className="py-5 px-6 text-sm text-slate-600 font-medium">{model.version}</td>
                            <td className="py-5 px-6">
                              <span className={cn(
                                "px-2.5 py-1 text-[11px] font-bold rounded-full",
                                model.status === '活跃' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
                              )}>
                                {model.status}
                              </span>
                            </td>
                            <td className="py-5 px-6">
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-blue-600 h-full rounded-full" 
                                    style={{ width: model.accuracy }}
                                  />
                                </div>
                                <span className="text-xs font-bold text-slate-900">{model.accuracy}</span>
                              </div>
                            </td>
                            <td className="py-5 px-6 text-sm text-slate-500">{model.updated}</td>
                            <td className="py-5 px-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Play size={16} /></button>
                                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><RefreshCw size={16} /></button>
                                <button className="p-2 text-slate-400 hover:text-rose-600 transition-colors"><MoreHorizontal size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Scene Management */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {SCENES_DATA.map((scene) => (
                    <div key={scene.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <scene.icon size={24} />
                        </div>
                        <span className={cn(
                          "text-[10px] font-bold px-2 py-1 rounded-full uppercase",
                          scene.status === '已优化' ? "text-emerald-600 bg-emerald-50" : "text-blue-600 bg-blue-50"
                        )}>
                          {scene.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">{scene.name}</h4>
                      <p className="text-xs text-slate-500 mb-4 line-clamp-2">{scene.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{scene.activeModels} 个活跃模型</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-blue-600">{scene.accuracy}</span>
                          <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FAB */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-600/40 flex items-center justify-center hover:scale-110 active:scale-90 transition-transform group z-50">
          <Plus size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold uppercase tracking-widest pointer-events-none">
            新建任务
          </span>
        </button>
      </main>
    </div>
  );
}
