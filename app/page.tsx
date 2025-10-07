"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Rocket,
  Server,
  Cpu,
  FileCode2,
  Terminal,
  FolderTree,
  TriangleAlert,
  Download,
  Gauge,
  PlayCircle,
  FileText,
  GitBranch,
  Activity,
  ChevronDown,
  BookMarked,
  Layers,
  Wrench,
  Menu,
} from "lucide-react";
import CopyBlock from "@/components/CopyBlock";

// -----------------------------
// 1. 数据结构定义 (Data Structure Definition)
// -----------------------------
const sectionsConfig = [
  {
    title: "1 · 快速上手",
    icon: Layers,
    items: [
      { id: "intro", label: "概览" },
      { id: "connect", label: "登录与连接" },
      { id: "prereq", label: "前置准备" },
      { id: "layout", label: "目录结构" },
      { id: "env", label: "虚拟环境" },
      { id: "data", label: "数据与模型" },
      { id: "slurm", label: "提交脚本" },
      { id: "submit", label: "提交与监控" },
      { id: "results", label: "查看结果" },
    ],
  },
  {
    title: "2 · 实战案例",
    icon: BookMarked,
    items: [{ id: "case_yolov12", label: "实战：YOLOv12医学影像检测" }],
  },
  {
    title: "3 · 常见问题 & 速查",
    icon: Wrench,
    items: [
      { id: "trouble", label: "常见问题" },
      { id: "cheatsheet", label: "命令速查" },
      { id: "auto", label: "一键封装" },
    ],
  },
];

// -----------------------------
// 2. 小工具：滚动高亮 Hook (ScrollSpy Hook) - 保持不变
// -----------------------------
function useScrollSpy(ids: string[], opts: { offset?: number } = {}) {
  const { offset = 120 } = opts;
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const handler = () => {
      let current = ids[0];
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top - offset <= 0) current = sec.id;
        else break;
      }
      setActiveId(current);
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [ids, offset]);

  return activeId;
}

// -----------------------------
// 3. 可复用组件 (Reusable Components)
// -----------------------------

// 侧边栏目录列表组件
const NavLinkList = ({
  items,
  activeId,
}: {
  items: { id: string; label: string }[];
  activeId: string;
}) => (
  <div className="space-y-1">
    {items.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        aria-current={activeId === item.id ? "true" : undefined}
        className={`block text-sm rounded px-2 py-1 transition-colors ${
          activeId === item.id
            ? "bg-zinc-100 text-zinc-900 font-medium"
            : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
        }`}
      >
        {item.label}
      </a>
    ))}
  </div>
);

// 内容分区组件 - 保持不变
const Section = ({
  id,
  icon: Icon,
  title,
  children,
  tag,
}: {
  id: string;
  icon: any;
  title: string;
  children: React.ReactNode;
  tag?: string;
}) => (
  <section id={id} className="scroll-mt-24">
    <Card className="mb-6 shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-zinc-600" />
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </div>
        {tag && <Badge variant="secondary">{tag}</Badge>}
      </CardHeader>
      <CardContent className="space-y-4 prose prose-zinc max-w-none dark:prose-invert">
        {children}
      </CardContent>
    </Card>
  </section>
);


// -----------------------------
// 4. 主页面组件 (Main Page Component)
// -----------------------------
export default function Page() {
  const allSteps = useMemo(() => sectionsConfig.flatMap(group => group.items), []);
  const activeId = useScrollSpy(allSteps.map(s => s.id), { offset: 120 });

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* 顶部栏 */}
      <header className="sticky top-0 z-30 w-full border-b backdrop-blur-sm bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-zinc-800">
            <Rocket className="h-5 w-5 text-blue-600" />
            <span>XJTLU HPC · YOLO 上手手册</span>
          </div>
          <div className="text-xs text-zinc-500 hidden sm:block">A800 • Slurm • Ultralytics • Conda</div>
        </div>
      </header>

      {/* 主体 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-[260px,1fr] gap-8">
        
        {/* 侧边目录（桌面端） */}
        <aside className="hidden lg:block sticky top-24 self-start">
          <Card className="max-h-[calc(100vh-140px)] overflow-y-auto">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FolderTree className="h-4 w-4" />
                快速导航
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sectionsConfig.map((group, index) => (
                <div key={group.title}>
                  <h3 className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                    <group.icon className="h-3.5 w-3.5" />
                    {group.title}
                  </h3>
                  <NavLinkList items={group.items} activeId={activeId} />
                  {index < sectionsConfig.length - 1 && <div className="mt-4 border-t border-zinc-200"></div>}
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>

        {/* 内容区 */}
        <div>
          {/* 移动端目录选择器 */}
          <div className="lg:hidden mb-6">
            <div className="relative">
              <select
                aria-label="章节导航"
                className="w-full appearance-none rounded-md border border-zinc-300 bg-white py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                value={activeId}
                onChange={(e) => {
                  const newHash = `#${e.target.value}`;
                  // 平滑滚动
                  document.querySelector(newHash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  // 更新 URL hash，但避免触发默认的瞬间跳转
                  if (history.pushState) {
                      history.pushState(null, "", newHash);
                  } else {
                      window.location.hash = newHash;
                  }
                }}
              >
                {sectionsConfig.map((group) => (
                  <optgroup label={group.title} key={group.title}>
                    {group.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            </div>
          </div>
          
          {/* --- 内容区开始 --- */}

          <Section id="intro" icon={Rocket} title="快速上手 · 概览" tag="YoLo11 on A800">
            <p>
              新人在 <b>XJTLU HPC</b> 的 <b>A800</b> 节点上，想要从零到能跑通 <b>Ultralytics YoLo11</b>。按照下方步骤顺序即可。
            </p>
            <div className="flex flex-wrap gap-2 text-sm text-zinc-600">
              <Badge variant="outline" className="gap-1"><Server className="h-3 w-3" /> Slurm</Badge>
              <Badge variant="outline" className="gap-1"><Cpu className="h-3 w-3" /> A800</Badge>
              <Badge variant="outline" className="gap-1"><FileCode2 className="h-3 w-3" /> Python 3.9</Badge>
              <Badge variant="outline" className="gap-1"><GitBranch className="h-3 w-3" /> Ultralytics 8.3.x</Badge>
            </div>
            <p className="mt-4">点击下方按钮快速跳转至对应步骤：</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {sectionsConfig.find(s => s.title.includes('快速上手'))?.items.slice(1).map((s) => (
                <Button key={s.id} variant="secondary" size="sm" asChild>
                  <a href={`#${s.id}`}>{s.label}</a>
                </Button>
              ))}
            </div>
          </Section>

          
          
          <Section id="connect" icon={Server} title="1.1 登录与连接">
            <p className="text-sm text-zinc-600">
              通常需要连接校园网才能访问 HPC。请确保网络设置为自动获取 DNS 服务器 (DHCP)。如果在校外，可能需要使用 aTrus 等工具。在此之前,你需要申请一个学校HPC的账号
            </p>
            <CopyBlock>{`# 使用 ssh 命令登录 (username 替换成你的用户名)
ssh username@login.hpc.xjtlu.edu.cn`}</CopyBlock>
            <p className="text-sm text-zinc-600">成功登录后，会看到欢迎信息，包括使用指南和服务器状态的链接。</p>
          </Section>

          <Section id="prereq" icon={Activity} title="1.2 前置准备">
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                确认分区名称（<code>gpua800</code> 等）：
                <div className="relative group">
                  <CopyBlock>
                    {`sinfo -s | sed -n '1p;2,10p'`}
                  </CopyBlock>
                </div>
              </li>
              <li>
                可用模块：
                <CopyBlock>{`module avail | head -n 50`}</CopyBlock>
              </li>
              <li>
                GPU/驱动连通测试：
                <CopyBlock>{`srun -p gpua800 --gres=gpu:1 --time=00:05:00 --pty bash
nvidia-smi`}</CopyBlock>
              </li>
            </ul>
          </Section>

          <Section id="layout" icon={FolderTree} title="1.3 创建目录结构" tag="建议模板">
            <CopyBlock>{`cd /gpfs/work/aac/xxxx/xxxx #你的工作目录
mkdir -p YoLo11/{data,models,scripts,logs,envs}
cd YoLo11
# 打印一下结构（忽略 envs 等）
# tree -I "envs|__pycache__|.git"`}</CopyBlock>
            <p className="text-sm text-zinc-600">保持「代码 / 模型 / 数据 / 日志」分离，便于复现与清理。</p>
          </Section>

          <Section id="env" icon={Terminal} title="1.4 创建与验证 Conda 环境">
            <CopyBlock>{`# 创建 & 激活（项目内环境）
conda create -p ./envs/yolo python=3.9 -y
source ./envs/yolo/bin/activate

# 安装依赖
pip install torch torchvision torchaudio ultralytics

# 验证
python - <<'PY'
import torch, ultralytics
print('CUDA available:', torch.cuda.is_available())
print('Ultralytics:', ultralytics.__version__)
PY`}</CopyBlock>
            <p className="text-sm text-zinc-600">如果集群无 <code>anaconda</code> 模块，直接用 <code>source ./envs/yolo/bin/activate</code> 即可。
            学校HPC下载速度巨慢,建议一个工作组就建立一个环境共享最好</p>
          </Section>

          <Section id="data" icon={Download} title="1.5 下载数据配置与模型权重">
            <CopyBlock>{`# COCO128 配置（data/）
cd /gpfs/work/aac/xxxx/xxxx/YoLo11/data
wget https://raw.githubusercontent.com/ultralytics/ultralytics/main/ultralytics/cfg/datasets/coco128.yaml -O coco128.yaml

# YOLO11n 权重（models/）
cd ../models
wget https://github.com/ultralytics/assets/releases/download/v8.3.0/yolo11n.pt -O yolo11n.pt
sha256sum yolo11n.pt  # 0ebbc80d4a7680d14987a577cd21342b65ecfd94632bd9a8da63ae6417644ee1`}</CopyBlock>
          </Section>

          <Section id="slurm" icon={FileText} title="1.6 Slurm 提交脚本（轻量验证）" tag="A800">
              <p className="text-sm text-zinc-600">
                  下面的脚本是提交给 Slurm 作业调度系统的“说明书”。其中 <code>#SBATCH</code> 开头的行是给 Slurm 看的，用来告诉它你需要什么样的计算资源。
              </p>
              <CopyBlock>{`# 文件：scripts/run_yolo_predict.sh
#!/bin/bash
# -------------------- Slurm 配置区 (SBATCH Directives) --------------------
#SBATCH --job-name=y11_c128_test    # 作业名称，方便用 squeue 命令查看
#SBATCH --partition=gpua800         # 提交到哪个分区/队列 (用 sinfo 查看)
#SBATCH --nodes=1                   # 申请1个计算节点
#SBATCH --gres=gpu:1                # 申请1块GPU (Generic RESource)
#SBATCH --cpus-per-task=4           # 为每个任务申请4个CPU核心
#SBATCH --mem=16G                   # 申请16GB的内存
#SBATCH --time=00:20:00             # 预计运行时间 (格式: 时:分:秒)，超时会被终止
#SBATCH --output=../logs/y11_c128_%j.out # 标准输出日志文件路径 (%j 会被替换为作业ID)
#SBATCH --error=../logs/y11_c128_%j.err  # 错误输出日志文件路径

# -------------------- 用户命令区 (Your Commands) --------------------
# 遇到错误时立即退出，防止无效占用资源
set -euo pipefail

# 切换到项目根目录
cd /gpfs/work/aac/xxxx/xxxx/YoLo11

# 加载计算所需的环境模块 (如果需要)
module load cuda/12.1

# 激活你的 Conda 环境
source ./envs/yolo/bin/activate

# 打印环境和CUDA信息，方便调试
echo '=== Env & CUDA ==='
python - <<'PY'
import torch, ultralytics
print('CUDA available:', torch.cuda.is_available())
print('GPU count:', torch.cuda.device_count())
print('Ultralytics version:', ultralytics.__version__)
PY

# 执行主要的Python脚本
echo '🚀 Starting YoLo11 validation on COCO128...'
python - <<'PY'
from ultralytics import YOLO
m = YOLO('./models/yolo11n.pt')
m.val(data='./data/coco128.yaml', imgsz=640, batch=8, device=0)
print('✅ Done. See runs/detect/val/ for metrics.')
PY`}</CopyBlock>
              <p className="text-sm text-zinc-600">
                  <strong>提示:</strong> 分区名 (partition) 一定要用 <code>sinfo</code> 命令确认，不同集群的名称可能不一样。
                  还值得注意的一点是,可以看一下目前队列的情况,选择闲着的队列任务完成更快,毕竟学校hpc算力资源宝贵
              </p>
          </Section>

          <Section id="submit" icon={PlayCircle} title="1.7 提交与监控">
            <p className="text-sm text-zinc-600">
                脚本写好后，我们就要提交给 Slurm 执行了。但在那之前，需要先给我们的 <code>.sh</code> 脚本文件“授权”，让它从一个普通的文本文件，变成一个可执行的程序。
            </p>
            <CopyBlock>{`# 切换到脚本所在目录
cd /gpfs/work/aac/xxxx/xxxx/YoLo11/scripts

# 给脚本加上“执行”权限 (eXecute)
# 不然系统可能会拒绝运行它，把它当成一个普通的文本文件
chmod +x run_yolo_predict.sh

# 提交作业给 Slurm
sbatch run_yolo_predict.sh

# 查看你自己的作业状态
squeue -u $USER

# 持续刷新监控作业状态 (每3秒一次, 按 Ctrl+C 退出)
watch -n 3 squeue -u $USER

# 实时查看日志输出 (<JOBID> 替换成 squeue 命令看到的真实编号)
tail -f ../logs/y11_c128_<JOBID>.out`}</CopyBlock>
        </Section>
          <Section id="results" icon={Gauge} title="1.8 查看结果与指标">
            <CopyBlock>{`# 结果目录（示例）
cd /gpfs/work/aac/xxxx/xxxx/YoLo11/runs/detect/val
ls -lh
# 典型文件：BoxPR_curve.png, confusion_matrix.png, val_batch*_pred.jpg, results.csv

# 快速提取指标（若有 results.csv）
awk -F, 'NR==2 {print "Precision:",$3,"Recall:",$4,"mAP50:",$5,"mAP50-95:",$6}' results.csv`}</CopyBlock>
          </Section>

          <Section id="case_yolov12" icon={Rocket} title="2 · 实战案例：YOLOv12 医学影像检测" tag="End-to-End">
            <p className="text-zinc-800">
              完整端到端示例：在 HPC 上进行 YOLOv12 的医学影像检测项目，包括环境准备、数据处理、训练脚本编写和任务提交。
            </p>

            <h3 className="font-semibold pt-2">2.1 环境准备与安装依赖</h3>
            <CopyBlock>{`# 创建并激活专用的 conda 环境
conda create -n yolov12_env python=3.11 -y
conda activate yolov12_env

# 安装 PyTorch (注意匹配服务器的 CUDA 版本)
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121

# 安装 YOLO 和其他依赖
pip install ultralytics opencv-python pycocotools`}</CopyBlock>

            <h3 className="font-semibold pt-2">2.2 获取代码、数据与模型</h3>
            <CopyBlock>{`# 创建工作目录并进入
mkdir -p /path/to/your/yolov12_project && cd /path/to/your/yolov12_project

# 下载 YOLOv12 代码并安装
git clone https://github.com/sunsmarterjie/yolov12.git .
pip install -e .

# 下载预训练模型
wget https://github.com/sunsmarterjie/yolov12/releases/download/turbo/yolov12n.pt

# 下载数据集 (示例)
git clone https://github.com/ieee8023/covid-chestxray-dataset.git`}</CopyBlock>

            <h3 className="font-semibold pt-2">2.3 编写 Slurm 作业提交脚本</h3>
            <p className="text-sm text-zinc-600">创建 <code>submit_yolov12_training.sh</code>，整合数据转换与训练步骤。</p>
            <CopyBlock>{`#!/bin/bash
#SBATCH --job-name=yolov12_lung     # 作业名称
#SBATCH --partition=gpua800       # 使用 A800 分区
#SBATCH --gres=gpu:1              # 申请 1 个 GPU
#SBATCH --cpus-per-task=4         # 申请 4 个 CPU 核心
#SBATCH --mem=48G                 # 申请 48GB 内存
#SBATCH --time=24:00:00           # 运行时长
#SBATCH --output=logs/lung_training_%j.out
#SBATCH --error=logs/lung_training_%j.err

# 确保logs目录存在
mkdir -p logs

# 激活环境
conda activate yolov12_env

# 执行数据转换 (按需)
# python convert_data.py

# 开始训练 (按需)
python train_lung_detection.py`}</CopyBlock>

            <h3 className="font-semibold pt-2">2.4 提交与监控</h3>
            <CopyBlock>{`# 提交作业
sbatch submit_yolov12_training.sh

# 查看作业状态
squeue -u $USER

# 实时监控 (每5秒刷新)
watch -n 5 'squeue -u $USER'

# 查看训练日志
tail -f logs/lung_training_*.out`}</CopyBlock>
            <h3 className="font-semibold pt-6 border-t mt-6 flex items-center gap-2">
              <Download className="h-5 w-5" />
              2.5 结果分析与下载
            </h3>
            <p className="text-sm text-zinc-600">
                训练作业完成后，我们就可以回到登录节点，检查训练成果，并把重要的结果文件（比如模型权重、指标图表）下载到自己的电脑上做进一步分析或报告。
            </p>

            <CopyBlock>{`# 1. 查看输出目录和生成的权重文件
# 路径中的 "yolov12_covid_lung5" 可能会因你的设置或重复运行而变化
ls -l runs/train/yolov12_covid_lung5/
ls -l runs/train/yolov12_covid_lung5/weights/

# 2. 查看训练指标（比如最后5行）
tail -n 5 runs/train/yolov12_covid_lung5/results.csv

# 3. 查看作业历史，确认作业已正常完成 (COMPLETED)
# 将 $USER 替换为你的用户名，或者直接使用 $USER 变量
sacct -u $USER -S today -o JobID,JobName,State,Elapsed`}</CopyBlock>

            <p className="mt-4 text-sm text-zinc-800 font-medium">
                下载结果到本地电脑：
            </p>
            <p className="text-sm text-zinc-600"></p>

          </Section>

          <Section id="trouble" icon={TriangleAlert} title="3 · 常见问题">
            <ul className="list-disc pl-5 text-sm space-y-2">
              <li><b>Partition 名称错误：</b> 使用 <code>sinfo</code> 查真实分区，替换 <code>#SBATCH --partition</code>。</li>
              <li><b>无法找到 conda：</b> 使用项目内 <code>./envs/yolo/bin/activate</code>，避免依赖系统模块。</li>
              <li><b>CUDA 不可用：</b> 在计算节点上运行 <code>nvidia-smi</code>，并确认 <code>module load cuda/&lt;ver&gt;</code>。</li>
              <li><b>日志空白：</b> 检查 <code>#SBATCH --output/--error</code> 路径权限与相对路径是否相对脚本所在目录。</li>
            </ul>
          </Section>

          <Section id="cheatsheet" icon={FileCode2} title="3 · 命令速查" tag="Cheatsheet">
            <p className="text-sm text-zinc-600">HPC 操作高频命令，便于快速复制。</p>

            <h3 className="font-semibold pt-2">文件与目录操作</h3>
            <CopyBlock>{`# 查看当前路径
pwd
# 查看目录内容 (详细列表)
ls -la
# 进入目录
cd /path/to/directory
# 创建目录
mkdir project_name
# 传输文件到服务器 (本地运行)
scp -r ./local_folder/ username@server:/remote/path/
# 从服务器下载文件 (本地运行)
scp -r username@server:/remote/path/ ./local_folder/
# 压缩文件夹
tar -czf archive.tar.gz folder/
# 解压文件
tar -xzf archive.tar.gz`}</CopyBlock>

            <h3 className="font-semibold pt-2">作业管理 (Slurm)</h3>
            <CopyBlock>{`# 查看所有作业
squeue
# 查看个人作业
squeue -u $USER
# 查看特定作业详情
scontrol show job <JOBID>
# 取消作业
scancel <JOBID>
# 查看今日历史作业
sacct -u $USER -S today
# 查看作业资源使用
sstat -j <JOBID>`}</CopyBlock>

            <h3 className="font-semibold pt-2">环境管理 (Conda)</h3>
            <CopyBlock>{`# 查看已有环境
conda env list
# 激活环境
conda activate env_name
# 退出环境
conda deactivate
# 创建新环境
conda create -n env_name python=3.11 -y
# 安装包
pip install package_name`}</CopyBlock>

            <h3 className="font-semibold pt-2">监控与调试</h3>
            <CopyBlock>{`# 实时监控个人作业 (每5秒)
watch -n 5 'squeue -u $USER'
# 实时查看日志文件
tail -f logfile.out
# 查看GPU使用情况 (在计算节点上)
nvidia-smi
# 查看系统资源
htop`}</CopyBlock>
          </Section>

          <Section id="auto" icon={CheckCircle2} title="3 · 一键封装" tag="脚本增强">
    <p className="text-sm text-zinc-600">
        每次都 <code>sbatch</code> 提交，然后再 <code>squeue</code> 监控，这个脚本就是把这两步合二为一
    </p>
    <CopyBlock>{`# 文件：scripts/submit_and_watch.sh
#!/bin/bash

# 如果脚本中任何命令执行失败，就立刻停止运行，保证安全
set -e

# 1. 提交作业，并通过管道“|”将 sbatch 的输出（如 "Submitted batch job 12345"）
#    传递给 awk 命令。awk '{print $4}' 会提取出第4个部分，也就是作业ID。
#    最后用 $() 把这个ID存入变量 jid 中。
jid=$(sbatch scripts/run_yolo_predict.sh | awk '{print $4}')

# 2. 在屏幕上打印出刚刚获取到的作业ID，方便我们确认。
echo "🎯 Job $jid submitted. Now watching..."

# 3. 使用 watch 命令，每5秒执行一次双引号内的指令：
#    - squeue -u \$USER: 列出你自己的所有作业。
#    - | (sed ...): 将作业列表通过管道传给 sed 命令进行过滤。
#    - sed -n '1p;/\${jid\}/p': 只打印输出的第一行（表头）和包含我们作业ID的那一行。
watch -n 5 "squeue -u \$USER | (sed -n '1p;/$\{jid\}/p')"
`}</CopyBlock>
    <p className="text-sm text-zinc-600 mt-2">
        <strong>使用方法：</strong> 先给这个新脚本也加上执行权限 <code>chmod +x scripts/submit_and_watch.sh</code>，然后直接运行 <code>bash scripts/submit_and_watch.sh</code> 
    </p>
</Section>

          {/* --- 内容区结束 --- */}

          <footer className="py-8 text-center text-xs text-zinc-500 border-t mt-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span>Made with</span>
              <span className="text-red-500 text-lg">❤️</span>
              <span>by FGHN</span>
            </div>
            <div>Updated: {new Date().toISOString().split('T')[0]} · Version 1.0 </div>
          </footer>
        </div>
      </main>
    </div>
  );
}