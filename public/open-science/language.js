const button = document.querySelector('#language');
const elements = [...document.querySelectorAll('[data-i18n]')];
const english = new Map(elements.map(el => [el, el.innerHTML]));
const chinese = {
  pairedTitle:'两份结果放反了，能看出来吗？',
  pairedHeat:'把导热系数调到原来的两倍，板上 121 个采样点的温度都没变。可从右端传出去的热功率，却从 36 W 增到了 72 W。',
  pairedTask:'先只把题目交给 AI。拿到答案后，用 Python 脚本核对：力学题看应力和支座反力，传热题看热流密度和总功率。',
  pairedPrompt:'只下载题目（英文）↓', pairedFiles:'四个工程、参考答案与评分脚本 ↓', pairedDemo:'看力学演示 →',
  pairedLimits:'包里的错误示例是人为改出来的。要确认 AI 是否真的算过，还得看工程文件和运行记录。',
  reuseTitle:'其他项目如何使用 AgentFEM 数据',
  reuseGeometry:'一个模型能预测三种零件的变形吗？',
  reuseStudy:'FormaMech 用 AgentFEM 的支架、直管和弯头数据，训练了一个能处理三种几何形状的模型。',
  reuseCode:'FormaMech · 查看研究代码 ↗',
  reuseHeat:'怎样从 HDF5 文件里读出温度场？',
  reuseNotebook:'AeroTwin 以 AgentFEM 的瞬态导热数据为例，展示怎样查看网格、读取 61 个时刻的温度场。',
  reuseRead:'AeroTwin · 查看数据分析笔记 ↗',
  gallery:'仿真案例库 →',
  repair:'复合材料补片修复 · 计算提速后，损伤分布变了吗？ →',
  steel:'钢板冲压后会弹回多少？看仿真回放 →',
  examplesJump:'Python 数据示例 ↓',examplesTitle:'先用数据画一张图',examplesText:'下载脚本，按说明安装依赖，即可用已发布的数据复现结果图。不需要重新仿真或训练模型。',
  exampleMemory:'材料记忆 · 同样的应变，不同的应力 ↗',exampleHeat:'传热 · 比较三种加热方式 ↗',exampleRod:'软杆 · 比较不同平衡形状 ↗',examplePipe:'管道 · 比较不同阻尼系数 ↗',
  embedTitle:'把演示放进课堂',embedText:'课程页面或文章中也能使用这些交互演示。没有网络时，可以用 Python 做三道课堂练习：多久能升到指定温度？每周期做功少，功率就低吗？加热功率降到四成，温升还剩多少？数据随包提供，无需额外安装第三方库。',embedLink:'选择演示 →',
  fieldChecks:'AgentFEM · 用 NumPy 核对载荷和位移场 ↗', reviewKit:'批阅 JSON 答案 · Python ↓', seminarKit:'下载三道离线练习（中英双语）↓',
  pipeEntry:'管道搭建实验室 · 体验振动与减振 →',pipeTitle:'搭一条管路，<br>把振动降下来。',pipeText:'拼接直管和弯头，调整支撑，加装阻尼器。比较加装前后的振幅，看看不同频率下的减振效果。',pipeDetail:'组件降阶模型 · 浏览器实时计算 · 热位移与振动',
  learnTitle:'第一次用 AI 做有限元',learnText:'从悬臂梁到压杆失稳、负泊松比结构，六个练习配有提示词、参考结果和可下载讲义，支持中文、英文和法文。',learnLink:'开始入门练习 →',noteLink:'阅读 DENIM 手记 →',
  morphTitle:'画一条曲线，<br>让软杆去贴合。',morphText:'拖动目标点，或画出想要的形状。调整驱动分区和底座转角，看看软杆能接近到什么程度。',morphDetail:'平面软杆 · 准静态力学计算 · 形状预测与逆设计数据',
  collectionsTitle:'按研究问题找数据',collectionMemory:'材料记忆 ↗',collectionElasticity:'弹性力学 ↗',collectionHeat:'传热 ↗',collectionDynamics:'结构动力学与虚拟传感 ↗',collectionPipe:'管道搭建 ↗',collectionRod:'软杆设计 ↗',
  skip:'跳至案例与数据',back:'← Lab',title:'数据与模型',
  intro:'我们用 AgentFEM 做仿真，也用这些数据训练模型。<br>这里的案例可以在线体验，数据和模型可以下载使用。',code:'AgentFEM 源码 ↗',hub:'Hugging Face 合集 ↗',
  questions:'案例与数据',label:'在线体验 · 数据下载 · 模型代码',
  memoryTitle:'金属也有<br>“记忆”？',memoryText:'变形相同，之前的受力过程不同，应力也可能不同。在这里改变加载过程，看看 DENIM 如何预测这种差别。',memoryDetail:'DENIM · 弹塑性仿真数据 · 神经本构模型',
  demo:'体验案例 →',data:'数据集 ↗',model:'模型 ↗',
  structureTitle:'支架还能<br>减轻多少？',structureText:'承受相同载荷，少用一些材料，支架会多变形多少？调整结构试一试，也可以用配套数据训练自己的预测模型。',structureDetail:'GINO 系列模型 · 三维支架 · 网页展示预计算结果',
  heatTitle:'功率降到四成，<br>板子就会降温吗？',heatText:'加热 300 秒后调低功率，板上的最高温度先降了一点，30 秒后就超过了调节前的温度。拖动时间轴，看看直接关掉热源又会怎样。',heatDetail:'到第 600 秒，四成功率下的最高温升仍有全功率下的 66%（64 组工况的比值中位数）。',heatCta:'数据集 ↗',
  heatCaption:'最高温升 · 同一工况下的三种加热功率',heatTime:'时间 · 第 300 秒调节功率',heatCheck:'用 Python 核对结果 ↗',
  buildTitle:'想算自己的问题？',buildText:'AgentFEM 基于 FEniCSx 开发，代码开源。你可以用 Python 或命令行建立和运行有限元模型，也可以通过 MCP 接入 AI 助手。',docs:'使用文档 ↗',agent:'接入 AI 助手 ↗',community:'讨论与反馈 ↗',foot:'代码、数据和模型，欢迎使用与交流。'
};
let language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
function render() {
  const zh = language === 'zh';
  document.querySelector('#paired-demo').href = zh ? '../gallery/plane.html' : '../gallery/plane-en.html';
  document.querySelector('#repair').href = zh ? '../notes/composite-repair/zh.html' : '../notes/composite-repair/';
  document.querySelector('#steel').href = zh ? '../springback/zh.html' : '../springback/';
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.querySelector('#gallery').href = zh ? '../gallery/' : '../gallery/en.html';
  for (const el of elements) el.innerHTML = zh ? chinese[el.dataset.i18n] : english.get(el);
  button.textContent = zh ? 'EN' : '中文';
  button.setAttribute('aria-label', zh ? 'Switch to English' : '切换为中文');
  document.querySelectorAll('a[href^="./pipe-lab/"]').forEach(a=>a.href='./pipe-lab/?lang='+language);
  document.querySelector('#learn-entry').href = zh ? '../learn/' : '../learn/en.html';
}
button.addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; render(); });
render();
