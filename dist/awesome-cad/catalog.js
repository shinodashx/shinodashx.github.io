const catalog =
{
  "categories": {
    "brep": "B-Rep & Surfaces",
    "generation": "CAD Generation",
    "assembly": "CAD Assembly",
    "image": "Image to CAD",
    "reconstruction": "3D Reconstruction",
    "sketch": "CAD Sketches",
    "editing": "CAD Editing",
    "agents": "CAD Agents",
    "verification": "Verification & Repair",
    "abstraction": "Shape Abstraction",
    "analysis": "CAD Analysis",
    "alignment": "Retrieval & Alignment",
    "datasets": "Datasets",
    "benchmarks": "Benchmarks"
  },
  "papers": [
    {
      "id": "neural-1",
      "category": "brep",
      "title": "Autoregressive B-Rep Shape Generation with Parametric Surfaces",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "summary": "自回归地生成曲面类型和参数，保留 B-Rep 中可供后续编辑的原生几何信息。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.17093",
        "Code": "https://github.com/dafei-qin/ParaCAD"
      },
      "image": "images/neural-1.webp",
      "llm": false,
      "date": "2026-07-19"
    },
    {
      "id": "neural-2",
      "category": "brep",
      "title": "BrepForge: Factorized B-rep Synthesis via Wireframe Composition and Boundary-Conditioned Surface Instantiation",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "summary": "先组合顶点与边构成线框，再以边界为条件生成曲面，把拓扑构造和几何拟合分开处理。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.19411"
      },
      "image": "images/neural-2.webp",
      "llm": false,
      "date": "2026-05-19"
    },
    {
      "id": "cad-015",
      "category": "brep",
      "title": "BrepLLM: Enabling Large Language Models to Understand Boundary Representations",
      "venue": "ECCV 2026",
      "year": 2026,
      "summary": "对面和边做自适应 UV 采样，将几何与拓扑编码为图并与语言对齐，使大模型能直接描述 B-Rep、回答几何问题。",
      "status": "部分源码公开（编码器与对齐训练）",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.16413",
        "Code": "https://github.com/user-deng/BrepLLM"
      },
      "image": "images/cad-015.webp",
      "figure": "https://arxiv.org/pdf/2512.16413#page=5",
      "topic": "B-Rep 几何问答",
      "llm": true,
      "date": "2025-12-18"
    },
    {
      "id": "cad-016",
      "category": "brep",
      "title": "BrepCoder: A Unified Multimodal Large Language Model for Multi-task B-rep Reasoning",
      "venue": "ECCV 2026",
      "year": 2026,
      "summary": "把建模历史写成类 Python 代码，通过逆向建模预训练对齐 B-Rep 与代码，再统一处理程序补全、纠错和 CAD 问答。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2602.22284"
      },
      "image": "images/cad-016.webp",
      "figure": "https://arxiv.org/pdf/2602.22284#page=5",
      "topic": "B-Rep 逆向编程",
      "llm": true,
      "date": "2026-02-25"
    },
    {
      "id": "cad-017",
      "category": "brep",
      "title": "Pointer-CAD: Unifying B-Rep and Command Sequences via Pointer-based Edges & Faces Selection",
      "venue": "CVPR 2026",
      "year": 2026,
      "summary": "每步生成指令时读取当前 B-Rep，用指针选中具体的边或面，支持圆角、倒角等依赖实体选择的操作。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.04337",
        "Code": "https://github.com/Snitro/Pointer-CAD"
      },
      "image": "images/cad-017.webp",
      "figure": "https://arxiv.org/pdf/2603.04337#page=5",
      "topic": "边面选择",
      "llm": true,
      "date": "2026-03-04"
    },
    {
      "id": "cad-018",
      "category": "brep",
      "title": "Pointer-CAD v2: Plan-Then-Construct CAD Generation with Dimension-Aware Parametric Precision",
      "venue": "ECCV 2026",
      "year": 2026,
      "summary": "先生成包含尺寸的建模计划，再结合当前 B-Rep 逐步选取实体、预测连续参数，减少离散量化造成的尺寸误差。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.29301",
        "Code": "https://github.com/Snitro/Pointer-CAD-v2"
      },
      "image": "images/cad-018.webp",
      "figure": "https://arxiv.org/pdf/2606.29301#page=5",
      "topic": "连续尺寸预测",
      "llm": true,
      "date": "2026-06-28"
    },
    {
      "id": "cad-019",
      "category": "brep",
      "title": "Towards High-Fidelity CAD Generation via LLM-Driven Program Generation and Text-Based B-Rep Primitive Grounding",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "FutureCAD 让大模型在 CadQuery 程序中用文字描述目标几何，再由 BRepGround 定位对应的面或边，解决复杂选面问题。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.11831",
        "Code": "https://github.com/JohanStackk/FutureCAD"
      },
      "image": "images/cad-019.webp",
      "figure": "https://arxiv.org/pdf/2603.11831#page=3",
      "topic": "文本定位边面",
      "llm": true,
      "date": "2026-03-12"
    },
    {
      "id": "cad-020",
      "category": "brep",
      "title": "STEP-LLM: Generating CAD STEP Models from Natural Language with Large Language Models",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将 STEP 实体及交叉引用按深度优先顺序重排，配合结构注释和检索示例，让语言模型直接生成 STEP 文件。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2601.12641",
        "Code": "https://github.com/JasonShiii/STEP-LLM"
      },
      "image": "images/cad-020.webp",
      "figure": "https://arxiv.org/pdf/2601.12641#page=4",
      "topic": "STEP 直接生成",
      "llm": true,
      "date": "2026-01-19"
    },
    {
      "id": "cad-021",
      "category": "brep",
      "title": "B-repLer: Language-guided Editing of CAD Models",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "summary": "利用多模态大模型和 CAD 工具构造 BrepEDIT-240K 编辑对，再按文字指令在潜空间修改 B-Rep，无需原始建模历史。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2508.10201",
        "Code": "https://github.com/yilinliu77/Brepler",
        "Project": "https://yilinliu77.github.io/brepler.github.io/"
      },
      "image": "images/cad-021.webp",
      "figure": "https://arxiv.org/pdf/2508.10201#page=1",
      "topic": "B-Rep 编辑",
      "llm": true,
      "date": "2025-08-13"
    },
    {
      "id": "cad-022",
      "category": "brep",
      "title": "NURBGen: High-Fidelity Text-to-CAD Generation through LLM-Driven NURBS Modeling",
      "venue": "AAAI 2026",
      "year": 2026,
      "summary": "微调大模型预测 NURBS 控制点、节点向量、阶次和权重，再结合解析曲面重建可编辑的 B-Rep。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2511.06194",
        "Code": "https://github.com/SadilKhan/NURBGen"
      },
      "image": "images/cad-022.webp",
      "figure": "https://arxiv.org/pdf/2511.06194#page=3",
      "topic": "NURBS 曲面生成",
      "llm": true,
      "date": "2025-11-09"
    },
    {
      "id": "cad-023",
      "category": "brep",
      "title": "DreamCAD: Scaling Multi-modal CAD Generation using Differentiable Parametric Surfaces",
      "venue": "ECCV 2026",
      "year": 2026,
      "summary": "通过可微参数曲面和点级监督学习 B-Rep 生成，使用大模型生成 CADCap-1M 描述，并把曲面信息转成 NURBS 表达。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.05607"
      },
      "image": "images/cad-023.webp",
      "figure": "https://arxiv.org/pdf/2603.05607#page=6",
      "topic": "参数曲面重建",
      "llm": true,
      "date": "2026-03-05"
    },
    {
      "id": "cad-024",
      "category": "brep",
      "title": "MIRAGE-CAD: Construction-Mediated Multimodal Generation of Executable CAD Programs",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将文本、图像、点云或 STEP 输入统一映射到建模计划，再由代码模型生成 Python 程序，调用 OpenCASCADE 构造实体。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.28669",
        "Code": "https://github.com/Cad-Kernel/MIRAGE-CAD"
      },
      "image": "images/cad-024.webp",
      "figure": "https://arxiv.org/pdf/2608.28669#page=4",
      "topic": "多模态转 STEP",
      "llm": true,
      "date": "2026-08-24"
    },
    {
      "id": "neural-10",
      "category": "brep",
      "title": "BrepGPT: Autoregressive B-rep Generation with Voronoi Half-Patch",
      "venue": "SIGGRAPH Asia 2025 · TOG",
      "year": 2025,
      "summary": "用 Voronoi 半面片编码局部几何与邻接关系，让自回归模型逐步构造 B-Rep。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2511.22171",
        "Code": "https://github.com/BunnySoCrazy/BrepGPT"
      },
      "image": "images/neural-10.webp",
      "llm": false,
      "date": "2025-11-27"
    },
    {
      "id": "neural-11",
      "category": "brep",
      "title": "AutoBrep: Autoregressive B-Rep Generation with Unified Topology and Geometry",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "summary": "将拓扑连接和几何参数放入统一的序列表示，自回归生成边界模型。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.03018",
        "Code": "https://github.com/AutodeskAILab/AutoBrep"
      },
      "image": "images/neural-11.webp",
      "llm": false,
      "date": "2025-12-02"
    },
    {
      "id": "neural-14",
      "category": "brep",
      "title": "Stitch-A-Shape: Bottom-up Learning for B-Rep Generation",
      "venue": "SIGGRAPH 2025",
      "year": 2025,
      "summary": "从局部几何单元开始，自底向上学习如何拼接出完整的边界模型。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://doi.org/10.1145/3721238.3730661"
      },
      "image": "images/neural-14.webp",
      "llm": false,
      "date": "2025-07-27"
    },
    {
      "id": "neural-15",
      "category": "brep",
      "title": "BrepDiff: Single-stage B-rep Diffusion Model",
      "venue": "SIGGRAPH 2025",
      "year": 2025,
      "summary": "在同一个扩散过程中生成 B-Rep 的几何元素和拓扑关系，简化分阶段采样流程。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://doi.org/10.1145/3721238.3730698",
        "Project": "https://brepdiff.github.io/"
      },
      "image": "images/neural-15.webp",
      "llm": false,
      "date": "2025-07-27"
    },
    {
      "id": "neural-16",
      "category": "brep",
      "title": "HoLa: B-Rep Generation using a Holistic Latent Representation",
      "venue": "SIGGRAPH 2025 · TOG",
      "year": 2025,
      "summary": "把整个实体的边界表示压缩为统一的潜变量，再从该表示生成几何与拓扑。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2504.14257",
        "Project": "https://vcc.tech/research/2025/HolaBRep"
      },
      "image": "images/neural-16.webp",
      "llm": false,
      "date": "2025-04-19"
    },
    {
      "id": "neural-17",
      "category": "brep",
      "title": "CLR-Wire: Towards Continuous Latent Representations for 3D Curve Wireframe Generation",
      "venue": "SIGGRAPH 2025",
      "year": 2025,
      "summary": "为三维曲线线框学习连续潜表示，生成带曲线边和连接关系的结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2504.19174",
        "Code": "https://github.com/qixuema/CLR-Wire"
      },
      "image": "images/neural-17.webp",
      "llm": false,
      "date": "2025-04-27"
    },
    {
      "id": "neural-18",
      "category": "brep",
      "title": "DTGBrepGen: A Novel B-rep Generative Model through Decoupling Topology and Geometry",
      "venue": "CVPR 2025",
      "year": 2025,
      "summary": "将拓扑生成与几何生成分开建模，使模型能分别学习连接关系和实体形状。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2503.13110",
        "Code": "https://github.com/jinli99/DTGBrepGen",
        "Project": "https://jinli99.github.io/DTGBrepGen/"
      },
      "image": "images/neural-18.webp",
      "llm": false,
      "date": "2025-03-17"
    },
    {
      "id": "cad-025",
      "category": "brep",
      "title": "Don't Mesh with Me: Generating Constructive Solid Geometry Instead of Meshes by Fine-Tuning a Code-Generation LLM",
      "venue": "CVPR 2025 Workshop",
      "year": 2025,
      "summary": "把 B-Rep 转成基于构造实体几何（CSG）的 Python 脚本，用 GPT-4 补充文字标注，微调代码模型按位置和描述补全几何。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2411.15279",
        "Resources": "https://github.com/mxmws/dont_mesh_with_me"
      },
      "image": "images/cad-025.webp",
      "figure": "https://arxiv.org/pdf/2411.15279#page=4",
      "topic": "实体几何补全",
      "llm": true,
      "date": "2024-11-22"
    },
    {
      "id": "neural-30",
      "category": "brep",
      "title": "BrepGen: A B-rep Generative Diffusion Model with Structured Latent Geometry",
      "venue": "SIGGRAPH 2024 · TOG",
      "year": 2024,
      "summary": "用层级树表示面、边和顶点，逐层扩散生成几何，并通过合并重复节点恢复共享拓扑。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2401.15563",
        "Code": "https://github.com/samxuxiang/BrepGen"
      },
      "image": "images/neural-30.webp",
      "llm": false,
      "date": "2024-01-28"
    },
    {
      "id": "neural-33",
      "category": "brep",
      "title": "SolidGen: An Autoregressive Model for Direct B-rep Synthesis",
      "venue": "ICLR 2024",
      "year": 2024,
      "summary": "按顶点、边和面的依赖关系逐步生成实体，直接输出 B-Rep 的几何与拓扑。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openreview.net/forum?id=ZR2CDgADRo"
      },
      "image": "images/neural-33.webp",
      "llm": false,
      "date": "2024-05"
    },
    {
      "id": "neural-34",
      "category": "brep",
      "title": "Brep2Seq: A Dataset and Hierarchical Deep Learning Network for Reconstruction and Generation of Computer-Aided Design Models",
      "venue": "JCDE 2024",
      "year": 2024,
      "summary": "构建实体边界与建模序列配对的数据集，通过层级网络从 B-Rep 反推构造步骤。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://academic.oup.com/jcde/article/11/1/110/7582276",
        "Code": "https://github.com/zhangshuming0668/Brep2Seq"
      },
      "image": "images/neural-34.webp",
      "llm": false,
      "date": "2024-01-19"
    },
    {
      "id": "neural-67",
      "category": "brep",
      "title": "Split-and-Fit: Learning B-Reps via Structure-Aware Voronoi Partitioning",
      "venue": "SIGGRAPH 2024 · TOG",
      "year": 2024,
      "summary": "通过结构感知的 Voronoi 划分定位边界特征，再分别拟合顶点、边和面以恢复 B-Rep。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2406.05261",
        "Code": "https://github.com/yilinliu77/NVDNet"
      },
      "image": "images/neural-67.webp",
      "llm": false,
      "date": "2024-06-07"
    },
    {
      "id": "neural-80",
      "category": "brep",
      "title": "ComplexGen: CAD Reconstruction by B-Rep Chain Complex Generation",
      "venue": "SIGGRAPH 2022",
      "year": 2022,
      "summary": "将顶点、边、面之间的关联表示为链复形，联合优化几何拟合与拓扑一致性。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2205.14573",
        "Code": "https://github.com/guohaoxiang/ComplexGen",
        "Project": "https://haopan.github.io/complexgen.html"
      },
      "image": "images/neural-80.webp",
      "llm": false,
      "date": "2022-05-29"
    },
    {
      "id": "cad-026",
      "category": "generation",
      "title": "GOPR-CAD: Graph-of-Operations Progressive Reasoning for CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "大模型逐步构造操作依赖图，明确特征、参数和相互关系，再由确定性编译器执行建模。MHCAD 用于检查生成结构是否正确。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.11470"
      },
      "image": "images/cad-026.webp",
      "figure": "https://arxiv.org/pdf/2611.11470#page=4",
      "topic": "操作图生成",
      "llm": true,
      "date": "2026-11-08"
    },
    {
      "id": "cad-027",
      "category": "generation",
      "title": "CAD-WAM: Anticipating Geometry for Text-to-CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将完整的 CAD 操作作为预测单位，让语言模型同时预测下一步指令和执行后的几何状态。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.39306",
        "Code": "https://github.com/Lzy-1037/CAD-WAM"
      },
      "image": "images/cad-027.webp",
      "figure": "https://arxiv.org/pdf/2610.39306#page=5",
      "topic": "几何状态预测",
      "llm": true,
      "date": "2026-10-29"
    },
    {
      "id": "cad-028",
      "category": "generation",
      "title": "Intent2CAD: How Semantic-Parametric Supervision Shapes Text-to-CAD Generation",
      "venue": "NeurIPS 2026",
      "year": 2026,
      "summary": "从已有程序中提取语义特征、可复用参数和参数关系，比较不同粒度的监督如何影响生成程序的可编辑性。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.03449",
        "Code": "https://github.com/JinboYang94/Intent2CAD"
      },
      "image": "images/cad-028.webp",
      "figure": "https://arxiv.org/pdf/2611.03449#page=5",
      "topic": "设计意图建模",
      "llm": true,
      "date": "2026-11-02"
    },
    {
      "id": "cad-029",
      "category": "generation",
      "title": "HierCAD: Hierarchical Text-to-CAD Design via Structure Alignment and Parameter Grounding",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将构造树拆成对象级建模顺序和零件级拓扑，用结构对齐与参数定位联合训练，减少复杂零件的结构和尺寸错误。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.11339",
        "Code": "https://github.com/Collab-Gen/HierCAD"
      },
      "image": "images/cad-029.webp",
      "figure": "https://arxiv.org/pdf/2607.11339#page=4",
      "topic": "构造树分解",
      "llm": true,
      "date": "2026-07-13"
    },
    {
      "id": "cad-030",
      "category": "generation",
      "title": "Arko-T: A Foundation Model for Text-to-Structured 3D Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "Arko-T 将文本需求转成可执行的 build123d 参数化程序。训练中加入中间设计状态和程序执行结果，保留特征依赖。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.30429"
      },
      "image": "images/cad-030.webp",
      "figure": "https://arxiv.org/pdf/2606.30429#page=5",
      "topic": "参数化程序生成",
      "llm": true,
      "date": "2026-06-29"
    },
    {
      "id": "cad-031",
      "category": "generation",
      "title": "Learning Hierarchical and Geometry-Aware Graph Representations for Text-to-CAD",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "Graph-CAD 先预测分层几何图，明确部件和约束关系，再据此生成建模代码，减少长程序中的约束遗漏。",
      "status": "部分源码公开（提示、推理与评测）",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.10075",
        "Code": "https://github.com/EESJGong/Graph-CAD"
      },
      "image": "images/cad-031.webp",
      "figure": "https://arxiv.org/pdf/2604.10075#page=4",
      "topic": "几何图推理",
      "llm": true,
      "date": "2026-04-11"
    },
    {
      "id": "cad-032",
      "category": "generation",
      "title": "Plan then Act: Bi-level CAD Command Sequence Generation",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "将文本建模分成高层规划与低层命令生成。大模型先整理几何需求，命令解码器再按计划生成具体操作。",
      "status": "待发布",
      "links": {
        "Paper": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/364b1fd43002260dd1a9502d51d5375e-Abstract-Conference.html",
        "Resources": "https://github.com/QiferG/Plan-then-Act"
      },
      "image": "images/cad-032.webp",
      "figure": "https://proceedings.iclr.cc/paper_files/paper/2026/file/364b1fd43002260dd1a9502d51d5375e-Paper-Conference.pdf#page=4",
      "topic": "分层指令生成",
      "llm": true,
      "date": "2026-04"
    },
    {
      "id": "cad-033",
      "category": "generation",
      "title": "CAD-Tokenizer: Towards Text-based CAD Prototyping via Modality-Specific Tokenization",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "用序列 VQ-VAE 把曲线等 CAD 图元压缩为专用词元，结合受约束解码，让大模型统一完成文本建模与编辑。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2509.21150",
        "Resources": "https://github.com/rwang37/CAD-Tokenizer"
      },
      "image": "images/cad-033.webp",
      "figure": "https://arxiv.org/pdf/2509.21150#page=4",
      "topic": "图元编码",
      "llm": true,
      "date": "2025-09-25"
    },
    {
      "id": "cad-034",
      "category": "generation",
      "title": "Bridging Tokens and Geometry: Token-wise 3D Supervision for CAD Generation",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "将参数词元映射到几何中的三维点，为每一步提供位置误差监督，并用语法约束减少无效指令。论文也在大模型骨干上验证该方法。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://proceedings.mlr.press/v306/guan26g.html"
      },
      "image": "images/cad-034.webp",
      "figure": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/guan26g/guan26g.pdf#page=4",
      "topic": "几何监督",
      "llm": true,
      "date": "2026-07"
    },
    {
      "id": "cad-035",
      "category": "generation",
      "title": "CADmium: Fine-Tuning Code Language Models for Text-Driven Sequential CAD Design",
      "venue": "TMLR 2026",
      "year": 2026,
      "summary": "用 GPT-4.1 为建模序列生成自然语言描述，再微调代码语言模型，让它从文字逐步生成可执行的 CAD 设计。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2507.09792",
        "Code": "https://github.com/chandar-lab/CADmium"
      },
      "image": "images/cad-035.webp",
      "figure": "https://arxiv.org/pdf/2507.09792#page=2",
      "topic": "建模序列生成",
      "llm": true,
      "date": "2025-07-13"
    },
    {
      "id": "cad-043",
      "category": "generation",
      "title": "Design-Specification Tiling for ICL-based CAD Code Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "按设计规格拆分需求，检索能共同覆盖各项要求的少量示例，减少上下文中重复案例对 CAD 代码生成的干扰。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.12712"
      },
      "image": "images/cad-043.webp",
      "figure": "https://arxiv.org/pdf/2603.12712#page=4",
      "topic": "建模示例检索",
      "llm": true,
      "date": "2026-03-13"
    },
    {
      "id": "cad-044",
      "category": "generation",
      "title": "Test-Time Scaling for CAD Generation via Verifier-Free Consensus Selection",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "让大模型采样多个候选程序，执行后比较形状或拓扑的一致性，选择与其他候选最吻合的结果，无需额外评审模型。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.09706"
      },
      "image": "images/cad-044.webp",
      "figure": "https://arxiv.org/pdf/2608.09706#page=3",
      "topic": "候选程序筛选",
      "llm": true,
      "date": "2026-08-10"
    },
    {
      "id": "cad-045",
      "category": "generation",
      "title": "ExpConCAD: Experience-Guided Text-to-CAD Generation from Shape Descriptions with Implicit Spatial Constraints",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从文本恢复构造结构，再检索相似零件的建模经验，补全未明说的空间约束并生成 CadQuery。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.24760",
        "Resources": "https://github.com/Hotjiashell/ExpConCAD"
      },
      "image": "images/cad-045.webp",
      "figure": "https://arxiv.org/pdf/2608.24760#page=4",
      "topic": "空间约束补全",
      "llm": true,
      "date": "2026-08-25"
    },
    {
      "id": "cad-046",
      "category": "generation",
      "title": "Enhancing Creativity in 3D Generative Design via a TRIZ-Inspired Text-to-CAD Framework",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将 TRIZ 发明原理写入大模型提示，生成多个可编辑的设计变体，再通过工程分析和参数优化比较方案。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.21378"
      },
      "image": "images/cad-046.webp",
      "figure": "https://arxiv.org/pdf/2606.21378#page=4",
      "topic": "设计变体生成",
      "llm": true,
      "date": "2026-06-19"
    },
    {
      "id": "cad-047",
      "category": "generation",
      "title": "Controllable CAD Generation and Interactive Editing of Fluid Rotors",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "VaneCraft 让语言智能体把转子设计需求转换成几何控制参数，支持按参数修改叶片，也能从已有模型反求参数。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.33617"
      },
      "image": "images/cad-047.webp",
      "figure": "https://arxiv.org/pdf/2611.33617#page=2",
      "topic": "转子参数化设计",
      "llm": true,
      "date": "2026-11-25"
    },
    {
      "id": "cad-036",
      "category": "generation",
      "title": "CAD-Coder: Text-to-CAD Generation with Chain-of-Thought and Geometric Reward",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "微调语言模型先说明建模步骤、再编写 CadQuery，随后用程序执行结果和几何重合度作为强化学习奖励。",
      "status": "部分源码公开（推理）",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.19713",
        "Code": "https://github.com/gudo7208/CAD-Coder"
      },
      "image": "images/cad-036.webp",
      "figure": "https://arxiv.org/pdf/2505.19713#page=4",
      "topic": "CadQuery 生成",
      "llm": true,
      "date": "2025-05-26"
    },
    {
      "id": "cad-037",
      "category": "generation",
      "title": "Text-to-CadQuery: Automating CAD Model Generation from Text with Scalable Large Language Models",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "将 Text2CAD 的草图与拉伸序列确定性地转换成 CadQuery 脚本，用配对数据微调代码大模型，直接从文字生成 Python 程序。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.06507",
        "Code": "https://github.com/Text-to-CadQuery/Text-to-CadQuery"
      },
      "image": "images/cad-037.webp",
      "figure": "https://arxiv.org/pdf/2505.06507#page=5",
      "topic": "CadQuery 生成",
      "llm": true,
      "date": "2025-05-10"
    },
    {
      "id": "cad-038",
      "category": "generation",
      "title": "CAD-Llama: Leveraging Large Language Models for Computer-Aided Design Parametric 3D Model Generation",
      "venue": "CVPR 2025",
      "year": 2025,
      "summary": "CAD-Llama 将命令转换成带层级语义的结构化参数代码 SPCC，再让预训练语言模型学习文字、建模操作和参数之间的对应。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.04481"
      },
      "image": "images/cad-038.webp",
      "figure": "https://arxiv.org/pdf/2505.04481#page=3",
      "topic": "结构化指令生成",
      "llm": true,
      "date": "2025-05-07"
    },
    {
      "id": "cad-039",
      "category": "generation",
      "title": "Text-to-CAD Generation Through Infusing Visual Feedback in Large Language Models",
      "venue": "ICML 2025",
      "year": 2025,
      "summary": "CADFusion 交替学习真实建模序列和渲染结果的视觉偏好，让文本生成的操作序列同时符合语法和目标外形。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2501.19054",
        "Code": "https://github.com/microsoft/CADFusion"
      },
      "image": "images/cad-039.webp",
      "figure": "https://arxiv.org/pdf/2501.19054#page=4",
      "topic": "视觉偏好学习",
      "llm": true,
      "date": "2025-01-31"
    },
    {
      "id": "cad-040",
      "category": "generation",
      "title": "FlexCAD: Unified and Versatile Controllable CAD Generation with Fine-tuned Large Language Models",
      "venue": "ICLR 2025",
      "year": 2025,
      "summary": "把草图、面、环和曲线组织成层级文本，随机遮盖指定层级并微调大模型，使用户能控制要补全的局部几何。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2411.05823",
        "Code": "https://github.com/microsoft/FlexCAD"
      },
      "image": "images/cad-040.webp",
      "figure": "https://arxiv.org/pdf/2411.05823#page=4",
      "topic": "局部结构补全",
      "llm": true,
      "date": "2024-11-05"
    },
    {
      "id": "cad-042",
      "category": "generation",
      "title": "Automated CAD Modeling Sequence Generation from Text Descriptions via Transformer-Based Large Language Models",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "TCADGen 分别融合参数和外观描述，先预测建模序列，再由 CADLLM 依据各步置信度修正不可靠的命令。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.19490",
        "Resources": "https://github.com/lanlanguai/CADLLM"
      },
      "image": "images/cad-042.webp",
      "figure": "https://arxiv.org/pdf/2505.19490#page=3",
      "topic": "命令置信度修正",
      "llm": true,
      "date": "2025-05-26"
    },
    {
      "id": "neural-23",
      "category": "generation",
      "title": "Revisiting CAD Model Generation by Learning Raster Sketch",
      "venue": "AAAI 2025",
      "year": 2025,
      "summary": "先生成栅格草图和拉伸参数，再恢复草图轮廓，减少直接预测长图元序列的困难。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2503.00928",
        "Dataset": "https://github.com/BunnySoCrazy/RECAD"
      },
      "image": "images/neural-23.webp",
      "llm": false,
      "date": "2025-03-02"
    },
    {
      "id": "cad-041",
      "category": "generation",
      "title": "Text2CAD: Generating Sequential CAD Models from Beginner-to-Expert Level Text Prompts",
      "venue": "NeurIPS 2024",
      "year": 2024,
      "summary": "用 Mistral 和 LLaVA-NeXT 为 DeepCAD 生成从粗略描述到精确尺寸的多级提示，再训练 Transformer 将文字转成草图与拉伸序列。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2409.17106",
        "Code": "https://github.com/SadilKhan/Text2CAD",
        "Project": "https://sadilkhan.github.io/text2cad-project/"
      },
      "image": "images/cad-041.webp",
      "figure": "https://arxiv.org/pdf/2409.17106#page=4",
      "topic": "多级文本建模",
      "llm": true,
      "date": "2024-09-25"
    },
    {
      "id": "neural-32",
      "category": "generation",
      "title": "Generating 3D House Wireframes with Semantics",
      "venue": "ECCV 2024",
      "year": 2024,
      "summary": "以线段为基本生成单元，联合预测建筑线框和各部分的语义标签。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2407.12267",
        "Project": "https://vcc.tech/research/2024/3DWire"
      },
      "image": "images/neural-32.webp",
      "llm": false,
      "date": "2024-07-17"
    },
    {
      "id": "neural-35",
      "category": "generation",
      "title": "VQ-CAD: Computer-Aided Design model generation with vector quantized diffusion",
      "venue": "CAGD 2024",
      "year": 2024,
      "summary": "用向量量化压缩 CAD 操作序列，再在离散潜空间中通过扩散采样新设计。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://www.sciencedirect.com/science/article/pii/S016783962400061X"
      },
      "image": "images/neural-35.webp",
      "llm": false,
      "date": "2024-06"
    },
    {
      "id": "neural-38",
      "category": "generation",
      "title": "Hierarchical Neural Coding for Controllable CAD Model Generation",
      "venue": "ICML 2023",
      "year": 2023,
      "summary": "针对 CAD 模型的不同结构层级学习离散编码，允许指定部分设计后补全其余结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2307.00149",
        "Code": "https://github.com/samxuxiang/hnc-cad",
        "Project": "https://hnc-cad.github.io/"
      },
      "image": "images/neural-38.webp",
      "llm": false,
      "date": "2023-06-30"
    },
    {
      "id": "neural-39",
      "category": "generation",
      "title": "SkexGen: Autoregressive Generation of CAD Construction Sequences with Disentangled Codebooks",
      "venue": "ICML 2022",
      "year": 2022,
      "summary": "将草图拓扑、几何和拉伸操作编码到独立码本，通过组合不同编码控制生成结果。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2207.04632",
        "Code": "https://github.com/samxuxiang/SkexGen",
        "Project": "https://samxuxiang.github.io/skexgen"
      },
      "image": "images/neural-39.webp",
      "llm": false,
      "date": "2022-07-11"
    },
    {
      "id": "neural-43",
      "category": "generation",
      "title": "DeepCAD: A Deep Generative Network for Computer-Aided Design Models",
      "venue": "ICCV 2021",
      "year": 2021,
      "summary": "将草图和拉伸操作编码成指令序列，用 Transformer 学习设计表示并生成可执行的新模型。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2105.09492",
        "Code": "https://github.com/ChrisWu1997/DeepCAD",
        "Project": "https://www.cs.columbia.edu/cg/deepcad/"
      },
      "image": "images/neural-43.webp",
      "llm": false,
      "date": "2021-05-20"
    },
    {
      "id": "neural-45",
      "category": "generation",
      "title": "Roof-GAN: Learning to Generate Roof Geometry and Relations for Residential Houses",
      "venue": "CVPR 2021",
      "year": 2021,
      "summary": "通过生成对抗网络联合预测屋顶几何及屋面之间的关系，使相邻屋面协调衔接。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2012.09340",
        "Code": "https://github.com/yi-ming-qian/roofgan"
      },
      "image": "images/neural-45.webp",
      "llm": false,
      "date": "2020-12-17"
    },
    {
      "id": "neural-46",
      "category": "generation",
      "title": "Computer-aided design as language",
      "venue": "NeurIPS 2021",
      "year": 2021,
      "summary": "将参数化 CAD 建模描述为语言建模任务，学习几何实体和约束的生成顺序。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2105.02769"
      },
      "image": "images/neural-46.webp",
      "llm": false,
      "date": "2021-05-06"
    },
    {
      "id": "cad-001",
      "category": "assembly",
      "title": "BRepAssemblyLLM: Reasoning over BReps for Executable CAD Assembly",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从两个零件的原生 B-Rep 中选出配合面或边，再用局部坐标系预测相对位姿。训练时奖励正确接触、惩罚实体穿透。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.16240"
      },
      "image": "images/cad-001.webp",
      "figure": "https://arxiv.org/pdf/2612.16240#page=4",
      "topic": "配合实体与位姿预测",
      "llm": true,
      "date": "2026-12-10"
    },
    {
      "id": "cad-002",
      "category": "assembly",
      "title": "CADMate: Generating CAD Assembly Plan with Geometric Chain-of-Thought and Spatial Physical Rewards",
      "venue": "ACL 2026",
      "year": 2026,
      "summary": "根据装配参考图和拆散的零件，逐步预测每件的六自由度变换。用几何推理链训练动作生成，再以定位精度和避碰奖励优化装配顺序。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://aclanthology.org/2026.acl-long.834/"
      },
      "image": "images/cad-002.webp",
      "figure": "https://aclanthology.org/2026.acl-long.834.pdf#page=3",
      "topic": "装配序列规划",
      "llm": true,
      "date": "2026-07"
    },
    {
      "id": "cad-003",
      "category": "assembly",
      "title": "SPADA: A Verifiable Test-Driven Agent for Controllable Parametric CAD Assembly Generation",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "SPADA 同时生成参数化装配代码和验证测试。智能体反复编译、测试、修正，检查尺寸联动和物理可行性。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://proceedings.mlr.press/v306/zheng26q.html"
      },
      "image": "images/cad-003.webp",
      "figure": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zheng26q/zheng26q.pdf#page=5",
      "topic": "可验证装配生成",
      "llm": true,
      "date": "2026-07"
    },
    {
      "id": "cad-004",
      "category": "assembly",
      "title": "ASSEMCAD: Production-Ready CAD Assembly Generation from Natural Language",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "大模型先写出零件类型、几何接口与配合关系，再由装配库计算刚体变换，用真实 B-Rep 验证接口能否接合。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.05123",
        "Project": "https://github.com/KnowledgeXLab/ASSEMCAD"
      },
      "image": "images/cad-004.webp",
      "figure": "https://arxiv.org/pdf/2607.05123#page=6",
      "topic": "装配接口建模",
      "llm": true,
      "date": "2026-07-06"
    },
    {
      "id": "cad-005",
      "category": "assembly",
      "title": "Embodied CAD: Solver-Grounded LLM Agents for Parametric B-Rep Assembly Modeling",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "大模型逐步选择建模或装配操作，求解器检查参数、放置和配合约束，并将失败原因反馈给模型修正。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.31252"
      },
      "image": "images/cad-005.webp",
      "figure": "https://arxiv.org/pdf/2606.31252#page=2",
      "topic": "配合约束求解",
      "llm": true,
      "date": "2026-06-30"
    },
    {
      "id": "cad-006",
      "category": "assembly",
      "title": "ArtiCAD: Articulated CAD Assembly Design via Multi-Agent Code Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "ArtiCAD 在生成零件前先定义连接点与关节参数。多个智能体分工建模和装配，验证失败时回退到出错的设计或代码步骤。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.10992",
        "Project": "https://github.com/shui-yuan/articad"
      },
      "image": "images/cad-006.webp",
      "figure": "https://arxiv.org/pdf/2604.10992#page=7",
      "topic": "关节装配生成",
      "llm": true,
      "date": "2026-04-13"
    },
    {
      "id": "cad-007",
      "category": "assembly",
      "title": "Agent-Aided Design for Dynamic CAD Models",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "AADvark 将 FreeCAD 装配求解器和运动可视化接入大模型，生成带自由度的机构，并检查零件能否按预期联动。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.15184"
      },
      "image": "images/cad-007.webp",
      "figure": "https://arxiv.org/pdf/2604.15184#page=2",
      "topic": "运动机构建模",
      "llm": true,
      "date": "2026-04-16"
    },
    {
      "id": "cad-008",
      "category": "assembly",
      "title": "CADKnitter: Compositional CAD Generation from Text and Geometry Guidance",
      "venue": "SIGGRAPH Asia 2026",
      "year": 2026,
      "summary": "给定已有零件和文字需求，用接触面引导扩散模型生成相配的另一件。多模态大模型负责为 KnitCAD 标注装配语义。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.11199",
        "Code": "https://github.com/Fsoft-AIC/CADKnitter"
      },
      "image": "images/cad-008.webp",
      "figure": "https://arxiv.org/pdf/2512.11199#page=4",
      "topic": "互补零件生成",
      "llm": true,
      "date": "2025-12-12"
    },
    {
      "id": "cad-009",
      "category": "assembly",
      "title": "Error Notebook-Guided, Training-Free Part Retrieval in 3D CAD Assemblies via Vision-Language Models",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "从装配体中检索符合规格的零件。先把视觉语言模型的错误推理改写成案例，推理时检索相似案例纠正选择。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2509.01350"
      },
      "image": "images/cad-009.webp",
      "figure": "https://arxiv.org/pdf/2509.01350#page=4",
      "topic": "装配体零件检索",
      "llm": true,
      "date": "2025-09-01"
    },
    {
      "id": "cad-010",
      "category": "assembly",
      "title": "VisCAD: A Foundation Model Suite with Multimodal Industrial CAD Intelligence",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "VisCAD-M1 从照片、工程图或文字生成零件程序，装配模块再规划配合关系、估计位姿并放置零件。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.03811"
      },
      "image": "images/cad-010.webp",
      "figure": "https://arxiv.org/pdf/2609.03811#page=2",
      "topic": "零件生成与放置",
      "llm": true,
      "date": "2026-09-03"
    },
    {
      "id": "cad-011",
      "category": "assembly",
      "title": "IndustryForge-27B: A Domain-Enhanced Multimodal Foundation Model for Industrial CAD",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "在 Qwen 视觉语言模型上联合训练工程图问答、零件与装配体编程和工业软件 API 调用，让同一模型能读图并操作 CAD 软件。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.28050"
      },
      "image": "images/cad-011.webp",
      "figure": "https://arxiv.org/pdf/2607.28050#page=5",
      "topic": "工业装配编程",
      "llm": true,
      "date": "2026-07-30"
    },
    {
      "id": "cad-012",
      "category": "assembly",
      "title": "Self-Improving CAD Generation Agents with Finite Element Analysis as Feedback",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "根据工程需求生成多零件 STEP 装配体，将有限元分析的结果反馈给智能体，逐轮修正几何与结构设计。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.17448"
      },
      "image": "images/cad-012.webp",
      "figure": "https://arxiv.org/pdf/2605.17448#page=3",
      "topic": "装配体结构优化",
      "llm": true,
      "date": "2026-05-17"
    },
    {
      "id": "cad-013",
      "category": "assembly",
      "title": "MUSE: Benchmarking Assembly Structure and Interface Geometry in Multi-Component Text-to-CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "MUSE 给出多零件设计规格，分别检查代码执行、实体有效性、装配结构与接口几何，以及功能要求是否满足。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.28579",
        "Code": "https://github.com/dong7313/muse"
      },
      "image": "images/cad-013.webp",
      "figure": "https://arxiv.org/pdf/2605.28579#page=4",
      "topic": "装配接口评测",
      "llm": true,
      "date": "2026-05-27"
    },
    {
      "id": "cad-014",
      "category": "assembly",
      "title": "CADEngBench: It Looks Like CAD, but Does It Work? Evaluating Parametric Design, Assembly Reasoning, and Physics Simulation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "用两组任务评估参数化零件和装配体。前者检查改尺寸后的几何与仿真响应，后者考查配合实体、关节坐标系和运动。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.09296",
        "Code": "https://github.com/coderjs-lab/cadengbench"
      },
      "image": "images/cad-014.webp",
      "figure": "https://arxiv.org/pdf/2608.09296#page=2",
      "topic": "装配与仿真评测",
      "llm": true,
      "date": "2026-08-10"
    },
    {
      "id": "neural-31",
      "category": "assembly",
      "title": "Learn to Create Simple LEGO Micro Buildings",
      "venue": "SIGGRAPH Asia 2024 · TOG",
      "year": 2024,
      "summary": "学习用有限种积木搭建微型建筑，在离散的拼装空间中生成新结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://doi.org/10.1145/3687755",
        "Code": "https://github.com/Occulte/LEGO_Buildings_Generation"
      },
      "image": "images/neural-31.webp",
      "llm": false,
      "date": "2024-11-19"
    },
    {
      "id": "neural-70",
      "category": "assembly",
      "title": "PlankAssembly: Robust 3D Reconstruction from Three Orthographic Views with Learnt Shape Programs",
      "venue": "ICCV 2023",
      "year": 2023,
      "summary": "从三视图恢复板件尺寸和空间布局，用形状程序表达可重新组装的家具结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2308.05744",
        "Code": "https://github.com/manycore-research/PlankAssembly/",
        "Project": "https://manycore-research.github.io/PlankAssembly/"
      },
      "image": "images/neural-70.webp",
      "llm": false,
      "date": "2023-08-10"
    },
    {
      "id": "neural-123",
      "category": "assembly",
      "title": "JoinABLe: Learning Bottom-up Assembly of Parametric CAD Joints",
      "venue": "CVPR 2022",
      "year": 2022,
      "summary": "分析两个 CAD 零件的面与边，预测可配合的几何实体和关节轴，再搜索装配位姿。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2111.12772",
        "Code": "https://github.com/AutodeskAILab/JoinABLe",
        "Dataset": "https://github.com/AutodeskAILab/Fusion360GalleryDataset"
      },
      "image": "images/neural-123.webp",
      "llm": false,
      "date": "2021-11-24"
    },
    {
      "id": "neural-106",
      "category": "assembly",
      "title": "ShapeAssembly: Learning to Generate Programs for 3D Shape Structure Synthesis",
      "venue": "SIGGRAPH Asia 2020",
      "year": 2020,
      "summary": "用包含长方体、附着与对称操作的程序描述部件装配，学习生成具有层级结构的三维物体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://rkjones4.github.io/pdf/shapeAssembly.pdf",
        "Code": "https://github.com/rkjones4/shapeAssembly",
        "Project": "https://rkjones4.github.io/shapeAssembly.html"
      },
      "image": "images/neural-106.webp",
      "llm": false,
      "date": "2020-11-27"
    },
    {
      "id": "cad-048",
      "category": "image",
      "title": "VidCADeau: Operation-Grounded Video-to-CAD Generation with Human-Derived Camera Motion",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从移动相机视频生成 CadQuery。模型根据当前建模操作检索相关视角，并用修改源程序得到的反事实样本学习区分相似几何。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.10776"
      },
      "image": "images/cad-048.webp",
      "figure": "https://arxiv.org/pdf/2612.10776#page=4",
      "topic": "视频重建",
      "llm": true,
      "date": "2026-12-07"
    },
    {
      "id": "cad-049",
      "category": "image",
      "title": "CADeau: Multimodal Generation of CAD Models from Text and Images",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADeau 用深度预测作为训练时的辅助任务，推理时凭文字和多视角 RGB 图像生成可编辑的 CadQuery 程序。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.10754"
      },
      "image": "images/cad-049.webp",
      "figure": "https://arxiv.org/pdf/2612.10754#page=7",
      "topic": "多视图重建",
      "llm": true,
      "date": "2026-12-07"
    },
    {
      "id": "cad-050",
      "category": "image",
      "title": "VISTA-CAD: Vision-Informed Structured Text-to-Parametric CAD with Deterministic Verification",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "VISTA-CAD 先识别参考图里的组件，生成带符号尺寸的中间表示，再编译、渲染并逐轮比较各视图，决定是否接受修改。",
      "status": "暂无法核实",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.02631"
      },
      "image": "images/cad-050.webp",
      "figure": "https://arxiv.org/pdf/2612.02631#page=3",
      "topic": "图像转参数程序",
      "llm": true,
      "date": "2026-12-01"
    },
    {
      "id": "cad-051",
      "category": "image",
      "title": "CADForge: Agentic Single-View CAD Reconstruction with Explicit Geometry Reasoning",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADForge 将单张图拆成部件，先推理每个部件的几何约束，再用数学代码求出建模参数并组合成实体。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.04262"
      },
      "image": "images/cad-051.webp",
      "figure": "https://arxiv.org/pdf/2610.04262#page=4",
      "topic": "单视图几何推理",
      "llm": true,
      "date": "2026-10-03"
    },
    {
      "id": "cad-052",
      "category": "image",
      "title": "A Design-Intent-Preserving Agent Harness for Parametric CAD Modeling",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "DIP-CAD 从图像重建草图和实体时显式记录几何引用，使后续尺寸修改能够沿特征依赖传播。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.22688"
      },
      "image": "images/cad-052.webp",
      "figure": "https://arxiv.org/pdf/2609.22688#page=3",
      "topic": "特征依赖恢复",
      "llm": true,
      "date": "2026-09-19"
    },
    {
      "id": "cad-053",
      "category": "image",
      "title": "ConCAD: Constraint-Aware Image-to-CAD Generation with Dual-Granularity Rewards",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "ConCAD 同时奖励代码中正确的约束关系与执行后的形状重合度，区分外形相近但构造逻辑不同的零件。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.34494"
      },
      "image": "images/cad-053.webp",
      "figure": "https://arxiv.org/pdf/2609.34494#page=3",
      "topic": "图像约束推理",
      "llm": true,
      "date": "2026-09-28"
    },
    {
      "id": "cad-054",
      "category": "image",
      "title": "IterCAD: Iterative Program Repair for CAD Code Generation from Orthographic Views",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将正投影视图重建改成程序修复任务。视觉语言模型根据当前渲染结果决定修改代码或停止，再用多轮强化学习优化修复策略。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.24020"
      },
      "image": "images/cad-054.webp",
      "figure": "https://arxiv.org/pdf/2608.24020#page=5",
      "topic": "正投影程序修复",
      "llm": true,
      "date": "2026-08-25"
    },
    {
      "id": "cad-055",
      "category": "image",
      "title": "Drawing-Recode: Annotation Grounding for Parametric CAD Code Generation from Raster 2D CAD Drawings",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "Drawing-Recode 分开识别工程图中的几何与尺寸标注，用交叉注意力将标注绑定到图元，由大模型生成 SPCC 参数化代码。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.27558"
      },
      "image": "images/cad-055.webp",
      "figure": "https://arxiv.org/pdf/2607.27558#page=3",
      "topic": "尺寸标注定位",
      "llm": true,
      "date": "2026-07-30"
    },
    {
      "id": "cad-056",
      "category": "image",
      "title": "Ortho2CAD: 3D CAD generation from orthographic drawings using vision language models",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从 STEP 自动生成含隐藏线和尺寸的正投影图。视觉语言模型编写 CadQuery，再把重投影结果与输入图比较并修订。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.08891",
        "Code": "https://github.com/AdityaJoglekar/Ortho2CAD"
      },
      "image": "images/cad-056.webp",
      "figure": "https://arxiv.org/pdf/2607.08891#page=4",
      "topic": "三视图重建",
      "llm": true,
      "date": "2026-07-09"
    },
    {
      "id": "cad-057",
      "category": "image",
      "title": "Rethinking Human Intent-to-CAD: Parametric CAD Model Generation via Cooperative Multi-Task Alignment and Spatial-Aware Reinforcement Learning",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "HiCAD 对齐手绘草图、文字和可执行程序，通过多任务学习统一不同输入，再用空间奖励约束生成结果的几何与拓扑。",
      "status": "部分源码公开（推理与数据工具）",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.15681",
        "Code": "https://github.com/zqwlearning/HiCAD-Code"
      },
      "image": "images/cad-057.webp",
      "figure": "https://arxiv.org/pdf/2610.15681#page=5",
      "topic": "手绘草图建模",
      "llm": true,
      "date": "2026-10-11"
    },
    {
      "id": "cad-058",
      "category": "image",
      "title": "GIFT: Bootstrapping Image-to-CAD Program Synthesis via Geometric Feedback",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "GIFT 让模型为同一图像生成多个候选程序，执行并计算几何误差。高质量候选用于再训练，失败样本用于构造针对性增强数据。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.27448"
      },
      "image": "images/cad-058.webp",
      "figure": "https://arxiv.org/pdf/2603.27448#page=29",
      "topic": "图像转建模程序",
      "llm": true,
      "date": "2026-03-28"
    },
    {
      "id": "cad-059",
      "category": "image",
      "title": "CME-CAD: Heterogeneous Collaborative Multi-Expert Reinforcement Learning for CAD Code Generation",
      "venue": "CVPR 2026",
      "year": 2026,
      "summary": "CME-CAD 通过多专家微调和协作强化学习，从带尺寸的正投影图生成 CadQuery。CADExpert 同时提供推理步骤、代码和三维结果。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.23333"
      },
      "image": "images/cad-059.webp",
      "figure": "https://arxiv.org/pdf/2512.23333#page=4",
      "topic": "工程图转代码",
      "llm": true,
      "date": "2025-12-29"
    },
    {
      "id": "cad-060",
      "category": "image",
      "title": "ReCAD: Reinforcement Learning Enhanced Parametric CAD Model Generation with Vision-Language Models",
      "venue": "AAAI 2026",
      "year": 2026,
      "summary": "将 CAD 脚本重写成参数化代码，据此生成训练描述。ReCAD 再用参数化程序引导强化学习，让视觉语言模型处理复杂建模要求。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.06328"
      },
      "image": "images/cad-060.webp",
      "figure": "https://arxiv.org/pdf/2512.06328#page=4",
      "topic": "参数化代码生成",
      "llm": true,
      "date": "2025-12-06"
    },
    {
      "id": "cad-062",
      "category": "image",
      "title": "From Intent to Execution: Multimodal Chain-of-Thought Reinforcement Learning for Precise CAD Code Generation",
      "venue": "AAAI 2026",
      "year": 2026,
      "summary": "CAD-RL 用多模态推理示例初始化模型，再通过强化学习和数值词元损失改善尺寸预测。配套 ExeCAD 将设计说明与可执行脚本对齐。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2508.10118"
      },
      "image": "images/cad-062.webp",
      "figure": "https://arxiv.org/pdf/2508.10118#page=3",
      "topic": "尺寸推理",
      "llm": true,
      "date": "2025-08-13"
    },
    {
      "id": "cad-061",
      "category": "image",
      "title": "GACO-CAD: Geometry-Augmented and Conciseness-Optimized CAD Model Generation from Single Image",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "GACO-CAD 在监督微调时加入深度和法线信息，再用强化学习同时优化重建几何与建模步骤的简洁性。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2510.17157"
      },
      "image": "images/cad-061.webp",
      "figure": "https://arxiv.org/pdf/2510.17157#page=4",
      "topic": "图像几何重建",
      "llm": true,
      "date": "2025-10-20"
    },
    {
      "id": "cad-063",
      "category": "image",
      "title": "CReFT-CAD: Boosting Orthographic Projection Reasoning for CAD via Reinforcement Fine-Tuning",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "构建带尺寸的三视图基准 TriView2CAD，先按难度递增训练投影推理，再通过监督微调提高指令理解和尺寸提取能力。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2506.00568",
        "Code": "https://github.com/KeNiu042/CReFT-CAD"
      },
      "image": "images/cad-063.webp",
      "figure": "https://arxiv.org/pdf/2506.00568#page=4",
      "topic": "三视图推理",
      "llm": true,
      "date": "2025-05-31"
    },
    {
      "id": "cad-064",
      "category": "image",
      "title": "CAD-Coder: An Open-Source Vision-Language Model for Computer-Aided Design Code Generation",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "使用 GenCAD-Code 中的图像与程序对微调视觉语言模型，直接从零件图像生成可编辑的 CadQuery 脚本，并测试其对实拍照片的泛化能力。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.14646",
        "Code": "https://github.com/anniedoris/CAD-Coder"
      },
      "image": "images/cad-064.webp",
      "figure": "https://arxiv.org/pdf/2505.14646#page=2",
      "topic": "图像转代码",
      "llm": true,
      "date": "2025-05-20"
    },
    {
      "id": "cad-065",
      "category": "image",
      "title": "CAD-GPT: Synthesising CAD Construction Sequence with Spatial Reasoning-Enhanced Multimodal LLMs",
      "venue": "AAAI 2025",
      "year": 2025,
      "summary": "CAD-GPT 将草图平面的三维位置与旋转角映射为一维语言表示，从单张图或文本生成草图和拉伸命令。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2412.19663",
        "Resources": "https://github.com/SiyuWang0906/CAD-GPT",
        "Project": "https://openiwin.github.io/CAD-GPT/"
      },
      "image": "images/cad-065.webp",
      "figure": "https://arxiv.org/pdf/2412.19663#page=3",
      "topic": "草图平面定位",
      "llm": true,
      "date": "2024-12-27"
    },
    {
      "id": "cad-066",
      "category": "image",
      "title": "From 2D CAD Drawings to 3D Parametric Models: A Vision-Language Approach",
      "venue": "AAAI 2025",
      "year": 2025,
      "summary": "CAD2Program 将二维图纸作为图像输入，由视觉语言模型输出描述板件位置和尺寸的程序，重建可调参数的三维结构。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2412.11892",
        "Project": "https://manycore-research.github.io/CAD2Program/"
      },
      "image": "images/cad-066.webp",
      "figure": "https://arxiv.org/pdf/2412.11892#page=2",
      "topic": "图纸转板件模型",
      "llm": true,
      "date": "2024-12-16"
    },
    {
      "id": "cad-067",
      "category": "image",
      "title": "Img2CAD: Reverse Engineering 3D CAD Models from Images through VLM-Assisted Conditional Factorization",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "summary": "先由视觉语言模型预测零件的离散结构，再用条件流匹配估计连续几何属性，分开处理结构识别与尺寸回归。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2408.01437",
        "Code": "https://github.com/qq456cvb/Img2CAD",
        "Project": "https://anonymous123342.github.io/"
      },
      "image": "images/cad-067.webp",
      "figure": "https://arxiv.org/pdf/2408.01437#page=4",
      "topic": "结构与尺寸恢复",
      "llm": true,
      "date": "2024-07-19"
    },
    {
      "id": "neural-19",
      "category": "image",
      "title": "CADCrafter: Generating Computer-Aided Design Models from Unconstrained Images",
      "venue": "CVPR 2025",
      "year": 2025,
      "summary": "从自然图像中提取物体的几何特征，预测可在 CAD 软件中执行的建模序列。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2504.04753"
      },
      "image": "images/neural-19.webp",
      "llm": false,
      "date": "2025-04-07"
    },
    {
      "id": "neural-20",
      "category": "image",
      "title": "CADDreamer: CAD object Generation from Single-view Images",
      "venue": "CVPR 2025",
      "year": 2025,
      "summary": "从单张图像推断物体的多视角几何和基元信息，再拟合、相交并裁剪曲面生成 CAD 实体。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2502.20732",
        "Project": "https://lidan233.github.io/caddreamer/"
      },
      "image": "images/neural-20.webp",
      "llm": false,
      "date": "2025-02-28"
    },
    {
      "id": "cad-068",
      "category": "image",
      "title": "OpenECAD: An Efficient Visual Language Model for Editable 3D-CAD Design",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "微调小型视觉语言模型，从零件图像预测二维草图和三维构造指令。草图中显式记录依赖关系，可通过 CAD 软件接口重建可编辑文件。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2406.09913"
      },
      "image": "images/cad-068.webp",
      "figure": "https://arxiv.org/pdf/2406.09913#page=4",
      "topic": "图像转建模指令",
      "llm": true,
      "date": "2024-06-14"
    },
    {
      "id": "cad-069",
      "category": "image",
      "title": "Text2CAD: Text to 3D CAD Generation via Technical Drawings",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "用 GPT-4 从轴测图生成训练描述，再训练扩散模型由文本生成轴测图和正投影视图，为三维重建提供几何依据。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2411.06206"
      },
      "image": "images/cad-069.webp",
      "figure": "https://arxiv.org/pdf/2411.06206#page=3",
      "topic": "文本生成工程图",
      "llm": true,
      "date": "2024-11-09"
    },
    {
      "id": "neural-58",
      "category": "image",
      "title": "Img2CAD: Conditioned 3D CAD Model Generation from Single Image with Structured Visual Geometry",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "从单图提取结构化视觉几何特征，以此为条件生成三维 CAD 建模序列。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2410.03417"
      },
      "image": "images/neural-58.webp",
      "llm": false,
      "date": "2024-10-04"
    },
    {
      "id": "cad-135",
      "category": "reconstruction",
      "title": "ABRA-CAD: Geometry-Guided Reconstruction of CAD Solids and Construction Programs",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从 B-Rep 的面提取拉伸轮廓和孔等候选特征，通过布尔搜索和轻量策略网络确定操作顺序，生成可编辑的 CadQuery 程序。方法也支持网格、点云和三视图输入。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.37420"
      },
      "image": "images/cad-135.webp",
      "figure": "https://arxiv.org/pdf/2611.37420#page=1",
      "topic": "从 B-Rep、网格、点云与工程图恢复建模历史",
      "llm": false,
      "date": "2026-11-27"
    },
    {
      "id": "cad-070",
      "category": "reconstruction",
      "title": "CADMAGEDDON: High-Fidelity CAD Reconstruction with Local Inference",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将网格逆向建模拆成一连串视觉判断。模型决定下一步建什么、哪里需要改，几何工具负责测量与精确构造。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.22563",
        "Code": "https://github.com/kulibinai/cadmageddon"
      },
      "image": "images/cad-070.webp",
      "figure": "https://arxiv.org/pdf/2611.22563#page=5",
      "topic": "网格逆向建模",
      "llm": true,
      "date": "2026-11-17"
    },
    {
      "id": "cad-071",
      "category": "reconstruction",
      "title": "CADFather: Autonomous CAD Reconstruction through Coordinated Tool Use",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADFather 比对目标网格和中间渲染，选择要扩展的候选程序、调用的工具和停止时机，逐步重建建模历史。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.09127",
        "Code": "https://github.com/kulibinai/cadfather"
      },
      "image": "images/cad-071.webp",
      "figure": "https://arxiv.org/pdf/2610.09127#page=4",
      "topic": "网格逆向建模",
      "llm": true,
      "date": "2026-10-06"
    },
    {
      "id": "cad-072",
      "category": "reconstruction",
      "title": "PrimitiveCAD: An LLM-Based Point-to-CAD Reconstruction with Primitive-Aware Tokenization and Operation Alignment",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "将点云编码成区分几何基元的词元，用操作对齐损失校准大模型预测，再通过特征线奖励保留细节。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.08698"
      },
      "image": "images/cad-072.webp",
      "figure": "https://arxiv.org/pdf/2610.08698#page=3",
      "topic": "点云特征恢复",
      "llm": true,
      "date": "2026-10-06"
    },
    {
      "id": "cad-073",
      "category": "reconstruction",
      "title": "StepCAD: Mesh-to-CAD Code Generation via LLM Policy and Geometry-Guided Search",
      "venue": "NeurIPS 2026",
      "year": 2026,
      "summary": "StepCAD 根据输入网格和当前实体预测下一步 CAD 操作，用几何误差指导搜索，减少早期建模错误的累积。",
      "status": "部分源码公开（推理）",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.03799",
        "Code": "https://github.com/ghadinehme/StepCAD"
      },
      "image": "images/cad-073.webp",
      "figure": "https://arxiv.org/pdf/2610.03799#page=6",
      "topic": "网格转程序",
      "llm": true,
      "date": "2026-10-01"
    },
    {
      "id": "cad-074",
      "category": "reconstruction",
      "title": "CADENA: Stepwise CAD Reverse Engineering",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADENA 每次只生成一个特征，把当前几何与目标网格重新对比后继续建模。另用 CADENA-Bench 分零件类别评测逆向重建。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.00799",
        "Code": "https://github.com/zhemdi/cadena"
      },
      "image": "images/cad-074.webp",
      "figure": "https://arxiv.org/pdf/2608.00799#page=4",
      "topic": "网格分步重建",
      "llm": true,
      "date": "2026-08-01"
    },
    {
      "id": "cad-075",
      "category": "reconstruction",
      "title": "GuideCAD: A Lightweight Multimodal Framework for 3D CAD Model Generation via Prefix Embedding",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "GuideCAD 将图像特征映射成大模型可读的前缀，与文字一起编码，再由轻量解码器预测可编辑的 CAD 构造序列。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.07024",
        "Code": "https://github.com/mskimS2/GuideCAD"
      },
      "image": "images/cad-075.webp",
      "figure": "https://arxiv.org/pdf/2606.07024#page=7",
      "topic": "图文条件建模",
      "llm": true,
      "date": "2026-06-05"
    },
    {
      "id": "cad-076",
      "category": "reconstruction",
      "title": "UniCAD: A Unified Benchmark and Universal Model for Multi-Modal Multi-Task CAD",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "UniCAD 将文本、草图、图像、点云和 B-Rep 接入同一多模态大模型，统一评测建模、逆向重建、问答和装配。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.05058"
      },
      "image": "images/cad-076.webp",
      "figure": "https://arxiv.org/pdf/2606.05058#page=4",
      "topic": "多任务建模",
      "llm": true,
      "date": "2026-06-03"
    },
    {
      "id": "cad-077",
      "category": "reconstruction",
      "title": "CADReasoner: Iterative Program Editing for CAD Reverse Engineering",
      "venue": "CVPR 2026 Findings",
      "year": 2026,
      "summary": "CADReasoner 执行当前 CadQuery 程序，比较重建表面与输入扫描之间的差异，再据此迭代编辑程序。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.29847",
        "Code": "https://github.com/zhemdi/CADReasoner"
      },
      "image": "images/cad-077.webp",
      "figure": "https://arxiv.org/pdf/2603.29847#page=2",
      "topic": "扫描模型修复",
      "llm": true,
      "date": "2026-02-18"
    },
    {
      "id": "cad-078",
      "category": "reconstruction",
      "title": "PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从无标注三维形状采样候选建模程序，按执行后的几何吻合度筛选伪标签，再增强程序并反复微调 CAD-Recode。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2602.12561"
      },
      "image": "images/cad-078.webp",
      "figure": "https://arxiv.org/pdf/2602.12561#page=3",
      "topic": "无标注形状重建",
      "llm": true,
      "date": "2026-02-13"
    },
    {
      "id": "cad-079",
      "category": "reconstruction",
      "title": "cadrille: Multi-modal CAD Reconstruction with Reinforcement Learning",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "cadrille 用同一模型从点云、图像或文字重建 CAD 程序。先用合成数据监督微调，再用执行反馈进行强化学习。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.22914",
        "Code": "https://github.com/col14m/cadrille"
      },
      "image": "images/cad-079.webp",
      "figure": "https://arxiv.org/pdf/2505.22914#page=5",
      "topic": "多模态重建",
      "llm": true,
      "date": "2025-05-28"
    },
    {
      "id": "cad-080",
      "category": "reconstruction",
      "title": "CAD-Recode: Reverse Engineering CAD Code from Point Clouds",
      "venue": "ICCV 2025",
      "year": 2025,
      "summary": "CAD-Recode 将点云投影到代码大模型的输入空间，直接生成描述草图和拉伸操作的 Python 程序，并构造百万级合成训练集。",
      "status": "部分源码公开（推理示例）",
      "links": {
        "Paper": "https://arxiv.org/abs/2412.14042",
        "Code": "https://github.com/filaPro/cad-recode"
      },
      "image": "images/cad-080.webp",
      "figure": "https://arxiv.org/pdf/2412.14042#page=5",
      "topic": "点云转程序",
      "llm": true,
      "date": "2024-12-18"
    },
    {
      "id": "neural-51",
      "category": "reconstruction",
      "title": "Parametric Point Cloud Completion for Polygonal Surface Reconstruction",
      "venue": "CVPR 2025",
      "year": 2025,
      "summary": "在多边形表面重建前补全缺失的参数化几何信息，改善稀疏点云下的形状恢复。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2503.08363",
        "Project": "https://parametric-completion.github.io/"
      },
      "image": "images/neural-51.webp",
      "llm": false,
      "date": "2025-03-11"
    },
    {
      "id": "neural-53",
      "category": "reconstruction",
      "title": "BGPSeg: Boundary-Guided Primitive Instance Segmentation of Point Clouds",
      "venue": "TIP 2025",
      "year": 2025,
      "summary": "引入边界线索分割点云中的几何基元，减少相邻曲面在交界处的误分。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://ieeexplore.ieee.org/abstract/document/10896454"
      },
      "image": "images/neural-53.webp",
      "llm": false,
      "date": "2025-02-19"
    },
    {
      "id": "cad-081",
      "category": "reconstruction",
      "title": "CAD-MLLM: Unifying Multimodality-Conditioned CAD Generation With MLLM",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "CAD-MLLM 对齐文本、图像、点云与 CAD 命令，让同一大模型接收单一或组合输入，生成参数化建模序列。",
      "status": "部分源码公开（评测代码）",
      "links": {
        "Paper": "https://arxiv.org/abs/2411.04954",
        "Code": "https://github.com/DavidXu-JJ/CAD-MLLM-metrics",
        "Data": "https://github.com/CAD-MLLM/CAD-MLLM",
        "Project": "https://cad-mllm.github.io/"
      },
      "image": "images/cad-081.webp",
      "figure": "https://arxiv.org/pdf/2411.04954#page=7",
      "topic": "多模态指令生成",
      "llm": true,
      "date": "2024-11-07"
    },
    {
      "id": "neural-59",
      "category": "reconstruction",
      "title": "PS-CAD: Local Geometry Guidance via Prompting and Selection for CAD Reconstruction",
      "venue": "TOG 2025",
      "year": 2025,
      "summary": "从输入几何中提取局部提示并筛选候选建模操作，改善小特征和复杂零件的重建。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2405.15188",
        "DOI": "https://doi.org/10.1145/3733595"
      },
      "image": "images/neural-59.webp",
      "llm": false,
      "date": "2024-05-24"
    },
    {
      "id": "neural-61",
      "category": "reconstruction",
      "title": "Draw Step by Step: Reconstructing CAD Construction Sequences from Point Clouds via Multimodal Diffusion",
      "venue": "CVPR 2024",
      "year": 2024,
      "summary": "利用多模态扩散逐步预测草图与拉伸操作，从点云恢复 CAD 构造历史。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2024/papers/Ma_Draw_Step_by_Step_Reconstructing_CAD_Construction_Sequences_from_Point_CVPR_2024_paper.pdf"
      },
      "image": "images/neural-61.webp",
      "llm": false,
      "date": "2024-06-16"
    },
    {
      "id": "neural-62",
      "category": "reconstruction",
      "title": "CAD-SIGNet: CAD Language Inference from Point Clouds using Layer-wise Sketch Instance Guided Attention",
      "venue": "CVPR 2024",
      "year": 2024,
      "summary": "逐层定位点云中的草图实例，用对应的局部特征引导建模指令预测。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2024/papers/Khan_CAD-SIGNet_CAD_Language_Inference_from_Point_Clouds_using_Layer-wise_Sketch_CVPR_2024_paper.pdf"
      },
      "image": "images/neural-62.webp",
      "llm": false,
      "date": "2024-06-16"
    },
    {
      "id": "neural-63",
      "category": "reconstruction",
      "title": "Point2CAD: Reverse Engineering CAD Models from 3D Point Clouds",
      "venue": "CVPR 2024",
      "year": 2024,
      "summary": "对点云分割得到的曲面逐一拟合，再通过曲面求交和裁剪恢复 CAD 边界及连接关系。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2024/papers/Liu_Point2CAD_Reverse_Engineering_CAD_Models_from_3D_Point_Clouds_CVPR_2024_paper.pdf",
        "Code": "https://github.com/prs-eth/point2cad",
        "Project": "https://www.obukhov.ai/point2cad.html"
      },
      "image": "images/neural-63.webp",
      "llm": false,
      "date": "2024-06"
    },
    {
      "id": "neural-66",
      "category": "reconstruction",
      "title": "PolyGNN: Polyhedron-based Graph Neural Network for 3D Building Reconstruction from Point Clouds",
      "venue": "ISPRS 2024",
      "year": 2024,
      "summary": "将空间划分为多面体单元，并通过图神经网络判断哪些单元组成建筑实体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://www.sciencedirect.com/science/article/pii/S0924271624003691",
        "Code": "https://github.com/chenzhaiyu/polygnn"
      },
      "image": "images/neural-66.webp",
      "llm": false,
      "date": "2024-12"
    },
    {
      "id": "neural-69",
      "category": "reconstruction",
      "title": "SECAD-Net: Self-Supervised CAD Reconstruction by Learning Sketch-Extrude Operations",
      "venue": "CVPR 2023",
      "year": 2023,
      "summary": "通过可微草图和拉伸操作构造实体，仅用形状监督学习反推 CAD 结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2023/papers/Li_SECAD-Net_Self-Supervised_CAD_Reconstruction_by_Learning_Sketch-Extrude_Operations_CVPR_2023_paper.pdf",
        "Code": "https://github.com/BunnySoCrazy/SECAD-Net"
      },
      "image": "images/neural-69.webp",
      "llm": false,
      "date": "2023-06"
    },
    {
      "id": "neural-71",
      "category": "reconstruction",
      "title": "Surface and Edge Detection for Primitive Fitting of Point Clouds",
      "venue": "SIGGRAPH 2023",
      "year": 2023,
      "summary": "同时检测点云中的曲面和交线，用边界信息提高几何基元的拟合精度。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://jianweiguo.net/publications/papers/2023_sig_SEDNet.pdf",
        "Code": "https://github.com/yuanqili78/SED-Net"
      },
      "image": "images/neural-71.webp",
      "llm": false,
      "date": "2023-07-23"
    },
    {
      "id": "neural-72",
      "category": "reconstruction",
      "title": "BPNet: Bézier Primitive Segmentation on 3D Point Clouds",
      "venue": "IJCAI 2023",
      "year": 2023,
      "summary": "将点云分解成 Bézier 曲面基元，估计每个点所属的曲面和参数位置。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2307.04013",
        "Code": "https://github.com/bizerfr/BPNet"
      },
      "image": "images/neural-72.webp",
      "llm": false,
      "date": "2023-07-08"
    },
    {
      "id": "neural-74",
      "category": "reconstruction",
      "title": "Reconstructing compact building models from point clouds using deep implicit fields",
      "venue": "ISPRS 2022",
      "year": 2022,
      "summary": "用隐式场从建筑点云推断内外关系，提取由少量平面组成的紧凑模型。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://www.sciencedirect.com/science/article/pii/S0924271622002611",
        "Code": "https://github.com/chenzhaiyu/points2poly"
      },
      "image": "images/neural-74.webp",
      "llm": false,
      "date": "2022-12"
    },
    {
      "id": "neural-76",
      "category": "reconstruction",
      "title": "Point2Cyl: Reverse Engineering 3D Objects from Point Clouds to Extrusion Cylinders",
      "venue": "CVPR 2022",
      "year": 2022,
      "summary": "识别点云中的拉伸部件并估计拉伸轴和截面，将点云转为可编辑的拉伸操作。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2112.09329",
        "Code": "https://github.com/mikacuy/point2cyl",
        "Project": "https://point2cyl.github.io/"
      },
      "image": "images/neural-76.webp",
      "llm": false,
      "date": "2021-12-17"
    },
    {
      "id": "neural-77",
      "category": "reconstruction",
      "title": "ExtrudeNet: Unsupervised Inverse Sketch-and-Extrude for Shape Parsing",
      "venue": "ECCV 2022",
      "year": 2022,
      "summary": "将草图轮廓与拉伸参数纳入可微重建过程，在没有操作标注时反推建模步骤。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2209.15632",
        "Code": "https://github.com/kimren227/ExtrudeNet",
        "Project": "https://kimren227.github.io/projects/ExtrudeNet/"
      },
      "image": "images/neural-77.webp",
      "llm": false,
      "date": "2022-09-30"
    },
    {
      "id": "neural-79",
      "category": "reconstruction",
      "title": "Reconstructing editable prismatic CAD from rounded voxel models",
      "venue": "SIGGRAPH Asia 2022",
      "year": 2022,
      "summary": "从带圆角的体素模型推断棱柱结构和截面参数，恢复可编辑的 CAD 实体。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2209.01161"
      },
      "image": "images/neural-79.webp",
      "llm": false,
      "date": "2022-09-02"
    },
    {
      "id": "neural-82",
      "category": "reconstruction",
      "title": "LC2WF: Learning to Construct 3D Building Wireframes from 3D Line Clouds",
      "venue": "BMVC 2022",
      "year": 2022,
      "summary": "从三维线段集合中识别建筑角点与连接关系，生成结构完整的建筑线框。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2208.11948",
        "Code": "https://github.com/Luo1Cheng/LC2WF"
      },
      "image": "images/neural-82.webp",
      "llm": false,
      "date": "2022-08-25"
    },
    {
      "id": "neural-83",
      "category": "reconstruction",
      "title": "HPNet: Deep Primitive Segmentation Using Hybrid Representations",
      "venue": "ICCV 2021",
      "year": 2021,
      "summary": "融合点特征、几何一致性和法向等多种描述信息，分割点云中的曲面基元。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/ICCV2021/papers/Yan_HPNet_Deep_Primitive_Segmentation_Using_Hybrid_Representations_ICCV_2021_paper.pdf",
        "Code": "https://github.com/SimingYan/HPNet"
      },
      "image": "images/neural-83.webp",
      "llm": false,
      "date": "2021-10"
    },
    {
      "id": "neural-84",
      "category": "reconstruction",
      "title": "CPFN: Cascaded Primitive Fitting Networks for High-Resolution Point Clouds",
      "venue": "ICCV 2021",
      "year": 2021,
      "summary": "先在全局点云上识别主要基元，再对局部区域精细拟合，补充小型几何特征。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/ICCV2021/papers/Le_CPFN_Cascaded_Primitive_Fitting_Networks_for_High-Resolution_Point_Clouds_ICCV_2021_paper.pdf",
        "Code": "https://github.com/erictuanle/CPFN"
      },
      "image": "images/neural-84.webp",
      "llm": false,
      "date": "2021-10"
    },
    {
      "id": "neural-86",
      "category": "reconstruction",
      "title": "PC2WF: 3D Wireframe Reconstruction from Raw Point Clouds",
      "venue": "ICLR 2021",
      "year": 2021,
      "summary": "从原始点云检测三维角点并判断角点之间的连接，恢复物体线框。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2103.02766",
        "Code": "https://github.com/YujiaLiu76/PC2WF"
      },
      "image": "images/neural-86.webp",
      "llm": false,
      "date": "2021-03-04"
    },
    {
      "id": "neural-87",
      "category": "reconstruction",
      "title": "Intuitive and Efficient Roof Modeling for Reconstruction and Synthesis",
      "venue": "SIGGRAPH Asia 2021",
      "year": 2021,
      "summary": "将屋面几何和结构关系纳入优化过程，支持从约束重建屋顶及交互式调整。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2109.07683",
        "Code": "https://github.com/llorz/SGA21_roofOptimization"
      },
      "image": "images/neural-87.webp",
      "llm": false,
      "date": "2021-09-16"
    },
    {
      "id": "neural-91",
      "category": "reconstruction",
      "title": "PIE-NET: Parametric Inference of Point Cloud Edges",
      "venue": "NeurIPS 2020",
      "year": 2020,
      "summary": "在点云中识别边界点与角点，并估计连接它们的直线、圆弧等参数曲线。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2007.04883",
        "Code": "https://github.com/wangxiaogang866/PIE-NET"
      },
      "image": "images/neural-91.webp",
      "llm": false,
      "date": "2020-07-09"
    },
    {
      "id": "neural-93",
      "category": "reconstruction",
      "title": "ParSeNet: A Parametric Surface Fitting Network for 3D Point Clouds",
      "venue": "ECCV 2020",
      "year": 2020,
      "summary": "对点云进行曲面分割，再分别拟合解析曲面或自由曲面，恢复参数化表面。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2003.12181",
        "Code": "https://github.com/Hippogriff/parsenet-codebase",
        "Project": "https://hippogriff.github.io/parsenet/"
      },
      "image": "images/neural-93.webp",
      "llm": false,
      "date": "2020-03-26"
    },
    {
      "id": "neural-94",
      "category": "reconstruction",
      "title": "Supervised Fitting of Geometric Primitives to 3D Point Clouds",
      "venue": "CVPR 2019 oral",
      "year": 2019,
      "summary": "预测点的归属、法向和基元类型，通过可微拟合模块估计平面、球面、圆柱和圆锥参数。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1811.08988",
        "Code": "https://github.com/lingxiaoli94/SPFN"
      },
      "image": "images/neural-94.webp",
      "llm": false,
      "date": "2018-11-22"
    },
    {
      "id": "cad-091",
      "category": "sketch",
      "title": "A Solver-Aided Hierarchical Language for LLM-Driven CAD Design",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "AIDL 允许大模型用层级结构描述二维部件、相对位置和几何约束，由求解器计算满足约束的具体尺寸与坐标。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2502.09819"
      },
      "image": "images/cad-091.webp",
      "figure": "https://arxiv.org/pdf/2502.09819#page=2",
      "topic": "草图约束求解",
      "llm": true,
      "date": "2025-02-13"
    },
    {
      "id": "neural-55",
      "category": "sketch",
      "title": "PICASSO: A Feed-Forward Framework for Parametric Inference of CAD Sketches via Rendering Self-Supervision",
      "venue": "WACV 2025",
      "year": 2025,
      "summary": "渲染预测的参数化草图并与输入图像比较，通过自监督训练一次前向推理即可恢复图元。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2407.13394"
      },
      "image": "images/neural-55.webp",
      "llm": false,
      "date": "2024-07-18"
    },
    {
      "id": "cad-093",
      "category": "sketch",
      "title": "CadVLM: Bridging Language and Vision in the Generation of Parametric CAD Sketches",
      "venue": "ECCV 2024",
      "year": 2024,
      "summary": "联合编码草图图像与图元序列，通过跨模态对齐和重建训练，完成草图补全、自动添加约束和从图像生成草图。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2409.17457"
      },
      "image": "images/cad-093.webp",
      "figure": "https://arxiv.org/pdf/2409.17457#page=5",
      "topic": "草图自动约束",
      "llm": true,
      "date": "2024-09-26"
    },
    {
      "id": "neural-57",
      "category": "sketch",
      "title": "DAVINCI: A Single-Stage Architecture for Constrained CAD Sketch Inference",
      "venue": "BMVC 2024",
      "year": 2024,
      "summary": "用单阶段网络联合预测草图图元及其几何约束，恢复可编辑的参数化草图。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2410.22857"
      },
      "image": "images/neural-57.webp",
      "llm": false,
      "date": "2024-10-30"
    },
    {
      "id": "neural-37",
      "category": "sketch",
      "title": "SketchGen: Generating Constrained CAD Sketches",
      "venue": "NeurIPS 2021",
      "year": 2021,
      "summary": "将草图图元和几何约束组织成序列，学习生成具有约束关系的参数化草图。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://proceedings.neurips.cc/paper_files/paper/2021/file/28891cb4ab421830acc36b1f5fd6c91e-Paper.pdf",
        "Code": "https://github.com/wamiq-reyaz/sketchgen"
      },
      "image": "images/neural-37.webp",
      "llm": false,
      "date": "2021-12"
    },
    {
      "id": "neural-40",
      "category": "sketch",
      "title": "Discovering Design Concepts for CAD Sketches",
      "venue": "NeurIPS 2022",
      "year": 2022,
      "summary": "从大量受约束草图中发现重复出现的图元组合和约束模式，形成可复用的设计概念。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2210.14451",
        "Code": "https://github.com/yyuezhi/SketchConcept"
      },
      "image": "images/neural-40.webp",
      "llm": false,
      "date": "2022-10-26"
    },
    {
      "id": "neural-41",
      "category": "sketch",
      "title": "CAD2Sketch: Generating Concept Sketches from CAD Sequences",
      "venue": "SIGGRAPH Asia 2022",
      "year": 2022,
      "summary": "从 CAD 模型的构建过程提取绘制线条，模拟设计师绘制概念草图的顺序和风格。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://repo-sam.inria.fr/d3/cad2sketch/cad2sketch_paper.pdf",
        "Code": "https://gitlab.inria.fr/D3/cad2sketch",
        "Project": "https://repo-sam.inria.fr/d3/cad2sketch/"
      },
      "image": "images/neural-41.webp",
      "llm": false,
      "date": "2022-11-30"
    },
    {
      "id": "neural-42",
      "category": "sketch",
      "title": "Free2CAD: Parsing Freehand Drawings into CAD Commands",
      "venue": "SIGGRAPH 2022",
      "year": 2022,
      "summary": "将自由手绘笔画分组并解析成连续的建模命令，逐步重建三维形体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://geometry.cs.ucl.ac.uk/projects/2022/free2cad/paper_docs/Free2CAD_SIG_2022.pdf",
        "Code": "https://github.com/Enigma-li/Free2CAD",
        "Project": "https://geometry.cs.ucl.ac.uk/projects/2022/free2cad/"
      },
      "image": "images/neural-42.webp",
      "llm": false,
      "date": "2022-07"
    },
    {
      "id": "neural-73",
      "category": "sketch",
      "title": "Vitruvion: A Generative Model of Parametric CAD Sketches",
      "venue": "ICLR 2022",
      "year": 2022,
      "summary": "分别学习草图图元和约束的分布，支持从头生成草图、补全草图和添加约束。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2109.14124",
        "Code": "https://github.com/PrincetonLIPS/vitruvion"
      },
      "image": "images/neural-73.webp",
      "llm": false,
      "date": "2021-09-29"
    },
    {
      "id": "neural-44",
      "category": "sketch",
      "title": "Engineering Sketch Generation for Computer-Aided Design",
      "venue": "CVPR 2021 workshop",
      "year": 2021,
      "summary": "学习工程草图中的图元与约束分布，生成可继续调整尺寸的参数化草图。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2021W/SketchDL/papers/Willis_Engineering_Sketch_Generation_for_Computer-Aided_Design_CVPRW_2021_paper.pdf"
      },
      "image": "images/neural-44.webp",
      "llm": false,
      "date": "2021-06"
    },
    {
      "id": "neural-47",
      "category": "sketch",
      "title": "DeepSVG: A Hierarchical Generative Network for Vector Graphics Animation",
      "venue": "NeurIPS 2020",
      "year": 2020,
      "summary": "以路径和绘制命令两层结构表示 SVG，学习可插值、可编辑的矢量图形表示。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2007.11301",
        "Code": "https://github.com/alexandre01/deepsvg",
        "Project": "https://alexandre01.github.io/deepsvg/"
      },
      "image": "images/neural-47.webp",
      "llm": false,
      "date": "2020-07-22"
    },
    {
      "id": "neural-88",
      "category": "sketch",
      "title": "Sketch2CAD: Sequential CAD Modeling by Sketching in Context",
      "venue": "SIGGRAPH Asia 2020",
      "year": 2020,
      "summary": "将用户在当前模型上绘制的笔画解释为下一步 CAD 操作，支持连续交互建模。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://enigma-li.github.io/projects/sketch2cad/Sketch2CAD_SIGA_2020.pdf",
        "Code": "https://github.com/Enigma-li/Sketch2CAD",
        "Project": "https://geometry.cs.ucl.ac.uk/projects/2020/sketch2cad/"
      },
      "image": "images/neural-88.webp",
      "llm": false,
      "date": "2020-11-27"
    },
    {
      "id": "cad-082",
      "category": "editing",
      "title": "COMICA: A System for Collaborative Multimodal Iteration in Computer-Aided Design",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "COMICA 保存每轮二维设计状态，让视觉语言模型提出局部修改，再用求解器维持用户未明确提及的几何关系。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.05143"
      },
      "image": "images/cad-082.webp",
      "figure": "https://arxiv.org/pdf/2612.05143#page=4",
      "topic": "二维协同编辑",
      "llm": true,
      "date": "2026-12-03"
    },
    {
      "id": "cad-083",
      "category": "editing",
      "title": "AgenticCADedit: A Stateful, Tool-Mediated Agentic Approach to Multimodal 3D CAD Editing",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "AgenticCADedit 保留 CAD 会话状态，每次只提交一小步编辑。模型可高亮检查选中的面或边，并单独撤销错误操作。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.29621"
      },
      "image": "images/cad-083.webp",
      "figure": "https://arxiv.org/pdf/2609.29621#page=2",
      "topic": "多模态局部编辑",
      "llm": true,
      "date": "2026-08-28"
    },
    {
      "id": "cad-084",
      "category": "editing",
      "title": "IterCAD: An Iterative Multimodal Agent for Visually-Grounded CAD Generation and Editing",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "IterCAD 将生成和编辑统一为多轮交互。模型观察每次执行的渲染结果并调整代码，训练时利用有效代码前缀和几何奖励。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.13368",
        "Code": "https://github.com/KnowledgeXLab/IterCAD"
      },
      "image": "images/cad-084.webp",
      "figure": "https://arxiv.org/pdf/2606.13368#page=3",
      "topic": "多轮交互编辑",
      "llm": true,
      "date": "2026-06-11"
    },
    {
      "id": "cad-085",
      "category": "editing",
      "title": "CAD-Refiner: A Unified Framework for CAD Generation and Iterative Editing",
      "venue": "CVPR 2026",
      "year": 2026,
      "summary": "CAD-Refiner 从输入中提取拓扑图与操作信息，将已有建模序列注入解码过程，再据几何反馈迭代生成或修改 CAD。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_CAD-Refiner_A_Unified_Framework_for_CAD_Generation_and_Iterative_Editing_CVPR_2026_paper.html"
      },
      "image": "images/cad-085.webp",
      "figure": "https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_CAD-Refiner_A_Unified_Framework_for_CAD_Generation_and_Iterative_Editing_CVPR_2026_paper.pdf#page=3",
      "topic": "拓扑引导编辑",
      "llm": true,
      "date": "2026-06"
    },
    {
      "id": "cad-086",
      "category": "editing",
      "title": "PR-CAD: Progressive Refinement for Unified Controllable and Faithful Text-to-CAD Generation with Large Language Models",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "PR-CAD 将意图理解、参数估计和编辑定位放入同一智能体，用强化学习训练模型，支持从粗略描述开始逐次细化尺寸与形状。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.19773"
      },
      "image": "images/cad-086.webp",
      "figure": "https://arxiv.org/pdf/2604.19773#page=2",
      "topic": "渐进式建模",
      "llm": true,
      "date": "2026-03-27"
    },
    {
      "id": "cad-087",
      "category": "editing",
      "title": "CADMorph: Geometry-Driven Parametric CAD Editing via a Plan-Generate-Verify Loop",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "CADMorph 从目标形状反推需要修改的参数位置，让微调后的 Llama 补全候选参数，再用形状距离筛选保留原结构的方案。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2512.11480"
      },
      "image": "images/cad-087.webp",
      "figure": "https://arxiv.org/pdf/2512.11480#page=4",
      "topic": "参数反求",
      "llm": true,
      "date": "2025-12-12"
    },
    {
      "id": "cad-088",
      "category": "editing",
      "title": "GeoCAD: Local Geometry-Controllable CAD Generation with Large Language Models",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "GeoCAD 结合顶点几何和视觉语言模型标注局部特征，训练大模型按文字生成指定区域，同时保留周围结构。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2506.10337",
        "Code": "https://github.com/Zhanwei-Z/GeoCAD"
      },
      "image": "images/cad-088.webp",
      "figure": "https://arxiv.org/pdf/2506.10337#page=1",
      "topic": "局部特征修改",
      "llm": true,
      "date": "2025-06-12"
    },
    {
      "id": "cad-090",
      "category": "editing",
      "title": "CAD-Coder: Text-Guided CAD Files Code Generation",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "将文字要求转成 Python 绘图脚本，执行后得到可编辑、含尺寸标注的 DXF 草图。配套数据包含约 2.9 万组文件与代码。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.08686"
      },
      "image": "images/cad-090.webp",
      "figure": "https://arxiv.org/pdf/2505.08686#page=2",
      "topic": "DXF 草图生成",
      "llm": true,
      "date": "2025-05-13"
    },
    {
      "id": "cad-092",
      "category": "editing",
      "title": "CAD-Editor: A Locate-then-Infill Framework with Automated Training Data Synthesis for Text-Based CAD Editing",
      "venue": "ICML 2025",
      "year": 2025,
      "summary": "CAD-Editor 先根据文字定位需要改写的建模片段，再补全该处的命令。通过自动生成编辑前后模型和指令三元组解决训练数据不足。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2502.03997",
        "Code": "https://github.com/microsoft/CAD-Editor"
      },
      "image": "images/cad-092.webp",
      "figure": "https://arxiv.org/pdf/2502.03997#page=5",
      "topic": "指令定位与补全",
      "llm": true,
      "date": "2025-02-06"
    },
    {
      "id": "neural-110",
      "category": "editing",
      "title": "DeFillet: Detection and Removal of Fillet Regions in Polygonal CAD Models",
      "venue": "SIGGRAPH 2025 · TOG",
      "year": 2025,
      "summary": "识别 CAD 模型上的圆角区域，移除过渡面并恢复相邻面的交线，便于进一步修改设计。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://raw.githubusercontent.com/xiaowuga/xiaowuga.github.io/main/pub/static/pdf/Defillet_Sig_2025.pdf",
        "Code": "https://github.com/xiaowuga/DeFillet",
        "Project": "https://xiaowuga.github.io/pub/DeFillet.html"
      },
      "image": "images/neural-110.webp",
      "llm": false,
      "date": "2025-07-27"
    },
    {
      "id": "cad-094",
      "category": "agents",
      "title": "Multi-Agent CAD Code Generation",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "summary": "CAD-Factory 把需求分解、代码生成、执行渲染和编辑分配给不同智能体，根据运行错误与视觉差异修改 CAD 程序。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3799902.3811067",
        "Project": "https://cad-factory.github.io/"
      },
      "image": "images/cad-094.webp",
      "figure": "https://cad-factory.github.io/pdf/main.pdf#page=4",
      "topic": "多智能体编程",
      "llm": true,
      "date": "2026-07-19"
    },
    {
      "id": "cad-095",
      "category": "agents",
      "title": "CRAFT: Corrective and Robust Multi-Agent Framework for Text-to-Parametric CAD",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CRAFT 先把需求写成保留符号参数的 JSON，再生成 OpenSCAD。多个智能体分别纠正执行错误和视觉偏差，使成品可继续调参。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.00076",
        "Code": "https://github.com/idealab-isu/CRAFT"
      },
      "image": "images/cad-095.webp",
      "figure": "https://arxiv.org/pdf/2611.00076#page=3",
      "topic": "OpenSCAD 生成",
      "llm": true,
      "date": "2026-10-16"
    },
    {
      "id": "cad-096",
      "category": "agents",
      "title": "DeciCAD: Harness-Grounded Learning of Action Policies for CAD Agents",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "DeciCAD 将建模操作、几何反馈和持续更新的设计状态组织成智能体环境，从交互轨迹提取决策样本，再用强化学习改进操作策略。",
      "status": "待发布",
      "links": {
        "Paper": "https://arxiv.org/abs/2610.21755",
        "Resources": "https://github.com/PhysAGI/PhysCAD"
      },
      "image": "images/cad-096.webp",
      "figure": "https://arxiv.org/pdf/2610.21755#page=3",
      "topic": "建模策略学习",
      "llm": true,
      "date": "2026-10-15"
    },
    {
      "id": "cad-097",
      "category": "agents",
      "title": "CADIR: A Cross-Backend Editable Intermediate Representation for Agentic CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADIR 通过构建图和几何引用跟踪面、边及特征依赖，让智能体能检索局部结构，并跨 FreeCAD、SolidWorks 和 Fusion 360 恢复可编辑的建模历史。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.00891",
        "Code": "https://github.com/NiJingzhe/SimpleCADAPI"
      },
      "image": "images/cad-097.webp",
      "figure": "https://arxiv.org/pdf/2608.00891#page=3",
      "topic": "跨软件编辑",
      "llm": true,
      "date": "2026-08-01"
    },
    {
      "id": "cad-098",
      "category": "agents",
      "title": "ArtisanCAD: An Industrial-Level CAD Agent with Expert-Grounded Knowledge Distillation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "ArtisanCAD 将专家的 CATIA 录屏、宏和工程说明转成可复用的参数化操作，让智能体能参照已有工艺构建汽车零件变体。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.05750"
      },
      "image": "images/cad-098.webp",
      "figure": "https://arxiv.org/pdf/2607.05750#page=2",
      "topic": "专家操作复用",
      "llm": true,
      "date": "2026-07-07"
    },
    {
      "id": "cad-099",
      "category": "agents",
      "title": "TOOLCAD: Exploring Tool-Using Large Language Models in Text-to-CAD Generation with Reinforcement Learning",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "TOOLCAD 为语言模型提供逐步调用 CAD 工具的交互环境，结合人工示范和实时反馈，通过课程式强化学习训练建模策略。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.07960"
      },
      "image": "images/cad-099.webp",
      "figure": "https://arxiv.org/pdf/2604.07960#page=3",
      "topic": "CAD 工具调用",
      "llm": true,
      "date": "2026-04-09"
    },
    {
      "id": "cad-100",
      "category": "agents",
      "title": "Clarify Before You Draw: Proactive Agents for Robust Text-to-CAD Generation",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "ProCAD 在写代码前先找出需求中缺失或歧义的尺寸和几何关系，向用户提问，再把补全后的规格交给编程智能体。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2602.03045",
        "Code": "https://github.com/BoYuanVisionary/Pro-CAD"
      },
      "image": "images/cad-100.webp",
      "figure": "https://arxiv.org/pdf/2602.03045#page=3",
      "topic": "需求澄清",
      "llm": true,
      "date": "2026-02-03"
    },
    {
      "id": "cad-101",
      "category": "agents",
      "title": "CADDesigner: Conceptual CAD Model Generation with a General-Purpose Agent",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "CADDesigner 接收文本与草图，通过对话澄清概念设计要求，再调度代码生成、执行和视觉检查工具完成建模。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2508.01031",
        "Code": "https://github.com/562590763/CADDesigner-Code"
      },
      "image": "images/cad-101.webp",
      "figure": "https://arxiv.org/pdf/2508.01031#page=3",
      "topic": "概念设计",
      "llm": true,
      "date": "2025-08-01"
    },
    {
      "id": "cad-102",
      "category": "agents",
      "title": "From Idea to CAD: A Language Model-Driven Multi-Agent System for Collaborative Design",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "由需求分析、CAD 建模与视觉质检三个角色协作，从草图和说明出发，查阅工具文档并检查生成结果。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2503.04417"
      },
      "image": "images/cad-102.webp",
      "figure": "https://arxiv.org/pdf/2503.04417#page=3",
      "topic": "协同质检",
      "llm": true,
      "date": "2025-03-06"
    },
    {
      "id": "cad-103",
      "category": "agents",
      "title": "CAD-Assistant: Tool-Augmented VLLMs as Generic CAD Task Solvers",
      "venue": "ICCV 2025",
      "year": 2025,
      "summary": "CAD-Assistant 用视觉语言模型规划操作，调用专用 CAD 工具并观察几何变化，完成草图约束、建模等多类任务。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2412.13810",
        "Code": "https://github.com/dimitrismallis/CAD-Assistant"
      },
      "image": "images/cad-103.webp",
      "figure": "https://arxiv.org/pdf/2412.13810#page=4",
      "topic": "FreeCAD 操作",
      "llm": true,
      "date": "2024-12-18"
    },
    {
      "id": "neural-98",
      "category": "agents",
      "title": "ShapeCraft: LLM Agents for Structured, Textured and Interactive 3D Modeling",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "大语言模型将文字描述分解成任务图，再由多个智能体共同编写形状程序、添加纹理和交互行为。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2510.17603",
        "Project": "https://sanbingyouyong.github.io/shapecraft/"
      },
      "image": "images/neural-98.webp",
      "llm": true,
      "date": "2025-10-20"
    },
    {
      "id": "neural-101",
      "category": "agents",
      "title": "ShapeLib: Designing a library of programmatic 3D shape abstractions with Large Language Models",
      "venue": "TOG 2026",
      "year": 2026,
      "summary": "从文字要求和示例形状出发，让大语言模型提出并测试可复用的三维造型函数，构建过程式建模库。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2502.08884",
        "Code": "https://github.com/rkjones4/ShapeLib",
        "DOI": "https://doi.org/10.1145/3840293"
      },
      "image": "images/neural-101.webp",
      "llm": true,
      "date": "2025-02-13",
      "topic": "ShapeLib 过程式程序库"
    },
    {
      "id": "cad-104",
      "category": "agents",
      "title": "Query2CAD: Generating CAD models using natural language queries",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "Query2CAD 让语言模型生成 CAD 宏，执行后将错误或视觉反馈交给模型修订，无需专门训练。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2406.00144",
        "Code": "https://github.com/akshay140601/Query2CAD"
      },
      "image": "images/cad-104.webp",
      "figure": "https://arxiv.org/pdf/2406.00144#page=2",
      "topic": "CAD 宏生成",
      "llm": true,
      "date": "2024-05-31"
    },
    {
      "id": "cad-105",
      "category": "agents",
      "title": "CADgpt: Harnessing Natural Language Processing for 3D Modelling to Enhance Computer-Aided Design Workflows",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "将 GPT-4 接入 Rhino，把自然语言请求翻译为 Rhino 或 Grasshopper 可执行操作，让用户通过对话建立三维模型。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2401.05476"
      },
      "image": "images/cad-105.webp",
      "figure": "https://arxiv.org/pdf/2401.05476#page=3",
      "topic": "Rhino 对话建模",
      "llm": true,
      "date": "2024-01-10"
    },
    {
      "id": "cad-106",
      "category": "verification",
      "title": "ReliCAD: From Uncertain LLM Generation to Reliable Parametric CAD Modeling",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "ReliCAD 将用户要求整理成可检查的设计规格，利用 CAD 内核验证生成结果，再把失败证据交给大模型定向修复。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.22325"
      },
      "image": "images/cad-106.webp",
      "figure": "https://arxiv.org/pdf/2609.22325#page=4",
      "topic": "规格核验",
      "llm": true,
      "date": "2026-09-16"
    },
    {
      "id": "cad-107",
      "category": "verification",
      "title": "CIT-CAD: Constraint Intent Tree-based CAD Code Generation and Verification",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CIT-CAD 用约束意图树记录部件、层级、操作和几何关系。将程序实际满足的约束与树逐项对照，定位并修复偏差。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.07434"
      },
      "image": "images/cad-107.webp",
      "figure": "https://arxiv.org/pdf/2609.07434#page=4",
      "topic": "约束定位与修复",
      "llm": true,
      "date": "2026-09-07"
    },
    {
      "id": "cad-108",
      "category": "verification",
      "title": "RA-CAD: Learning Post-Execution Critique for State-Aware Text-to-CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "RA-CAD 将执行后的评语和修订代码一起作为学习目标，根据整轮交互最终达到的几何精度优化反馈与修正策略。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.05714"
      },
      "image": "images/cad-108.webp",
      "figure": "https://arxiv.org/pdf/2608.05714#page=3",
      "topic": "执行反馈学习",
      "llm": true,
      "date": "2026-08-06"
    },
    {
      "id": "cad-109",
      "category": "verification",
      "title": "TraceCAD: Trace-Guided Repair for Agentic CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "TraceCAD 持续记录特征、操作与失败原因，只在相关依赖范围内搜索修改，并检查已满足的需求能否保留。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.03062"
      },
      "image": "images/cad-109.webp",
      "figure": "https://arxiv.org/pdf/2608.03062#page=3",
      "topic": "局部程序修复",
      "llm": true,
      "date": "2026-08-04"
    },
    {
      "id": "cad-110",
      "category": "verification",
      "title": "Physics-in-the-Loop: A Hybrid Agentic Architecture for Validated CAD Engineering Design",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "从载荷与约束条件出发，多个智能体负责规划、建模和评估。每轮将有限元仿真结果反馈给模型，调整结构设计。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.19717"
      },
      "image": "images/cad-110.webp",
      "figure": "https://arxiv.org/pdf/2605.19717#page=4",
      "topic": "有限元反馈优化",
      "llm": true,
      "date": "2026-05-19"
    },
    {
      "id": "cad-111",
      "category": "verification",
      "title": "CADSmith: Multi-Agent CAD Generation with Programmatic Geometric Validation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADSmith 让规划、编程和验证智能体协作，调用 OpenCASCADE 测量包围盒、体积与实体有效性，再据此修改 CadQuery。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.26512",
        "Code": "https://github.com/jabarkle/CADSmith"
      },
      "image": "images/cad-111.webp",
      "figure": "https://arxiv.org/pdf/2603.26512#page=1",
      "topic": "实体测量与验证",
      "llm": true,
      "date": "2026-03-27"
    },
    {
      "id": "cad-112",
      "category": "verification",
      "title": "Seek-CAD: A Self-refined Generative Modeling for 3D Parametric CAD Using Local Inference via DeepSeek",
      "venue": "ICLR 2026",
      "year": 2026,
      "summary": "Seek-CAD 在本地运行 DeepSeek-R1，逐步渲染生成的模型，结合视觉反馈和推理记录修正参数与操作。",
      "status": "部分源码公开（数据与可视化）",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.17702",
        "Code": "https://github.com/Sunny-Hack/Seek-CAD"
      },
      "image": "images/cad-112.webp",
      "figure": "https://arxiv.org/pdf/2505.17702#page=4",
      "topic": "视觉自纠错",
      "llm": true,
      "date": "2025-05-23"
    },
    {
      "id": "cad-089",
      "category": "verification",
      "title": "CADReview: Automatically Reviewing CAD Programs with Error Detection and Correction",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "CADReview 配对参考图与含错误的 CAD 程序，训练多模态模型先定位几何错误并给出反馈，再据此修复代码。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.22304",
        "Code": "https://github.com/Gary-code/CADReview"
      },
      "image": "images/cad-089.webp",
      "figure": "https://arxiv.org/pdf/2505.22304#page=3",
      "topic": "程序审查与修复",
      "llm": true,
      "date": "2025-05-28"
    },
    {
      "id": "cad-113",
      "category": "verification",
      "title": "CAD-Judge: Toward Efficient Morphological Grading and Verification for Text-to-CAD Generation",
      "venue": "arXiv 2025",
      "year": 2025,
      "summary": "CAD-Judge 用编译器检查程序语法与生成形态，既为偏好训练提供评分，也在推理时指导智能体修改候选结果。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2508.04002",
        "Code": "https://github.com/zhouzheyuan/cad-judge"
      },
      "image": "images/cad-113.webp",
      "figure": "https://arxiv.org/pdf/2508.04002#page=4",
      "topic": "编译器评分",
      "llm": true,
      "date": "2025-08-06"
    },
    {
      "id": "cad-114",
      "category": "verification",
      "title": "Generating CAD Code with Vision-Language Models for 3D Designs",
      "venue": "ICLR 2025",
      "year": 2025,
      "summary": "CADCodeVerify 根据用户需求生成核验问题，让视觉语言模型检查程序渲染图并反馈给代码生成器。配套 CADPrompt 提供专家脚本。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2410.05340",
        "Resources": "https://github.com/Kamel773/CAD_Code_Generation"
      },
      "image": "images/cad-114.webp",
      "figure": "https://arxiv.org/pdf/2410.05340#page=2",
      "topic": "渲染核验",
      "llm": true,
      "date": "2024-10-07"
    },
    {
      "id": "neural-96",
      "category": "abstraction",
      "title": "HiT: Hierarchical Transformers for Unsupervised 3D Shape Abstraction",
      "venue": "3DV 2026",
      "year": 2026,
      "summary": "用层级 Transformer 从粗到细分解形状，在无监督训练中学习不同物体共享的子结构。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2510.27088",
        "Project": "https://aditya-vora.github.io/HiT/"
      },
      "image": "images/neural-96.webp",
      "llm": false,
      "date": "2025-10-31"
    },
    {
      "id": "neural-97",
      "category": "abstraction",
      "title": "PrimitiveAnything: Human-Crafted 3D Primitive Assembly Generation with Auto-Regressive Transformer",
      "venue": "SIGGRAPH 2025",
      "year": 2025,
      "summary": "将人工设计的基元组合转换为序列，用自回归 Transformer 预测构成目标物体的基元及其布置。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.04622",
        "Code": "https://github.com/PrimitiveAnything/PrimitiveAnything",
        "Project": "https://primitiveanything.github.io/"
      },
      "image": "images/neural-97.webp",
      "llm": false,
      "date": "2025-05-07"
    },
    {
      "id": "neural-99",
      "category": "abstraction",
      "title": "SuperDec: 3D Scene Decomposition with Superquadric Primitives",
      "venue": "ICCV 2025",
      "year": 2025,
      "summary": "将场景分解为多个超二次曲面，利用紧凑的参数同时描述物体的位置、方向与形状。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2504.00992",
        "Code": "https://github.com/elisabettafedele/superdec",
        "Project": "https://super-dec.github.io/"
      },
      "image": "images/neural-99.webp",
      "llm": false,
      "date": "2025-04-01"
    },
    {
      "id": "neural-100",
      "category": "abstraction",
      "title": "Light-SQ: Structure-aware Shape Abstraction with Superquadrics for Generated Meshes",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "summary": "用少量超二次曲面近似生成网格，同时保留部件之间的空间结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2509.24986",
        "Code": "https://github.com/johannwyh/Light-SQ"
      },
      "image": "images/neural-100.webp",
      "llm": false,
      "date": "2025-09-29"
    },
    {
      "id": "neural-64",
      "category": "abstraction",
      "title": "DPA-Net: Structured 3D Abstraction from Sparse Views via Differentiable Primitive Assembly",
      "venue": "ECCV 2024",
      "year": 2024,
      "summary": "从稀疏视角估计几何基元，通过可微装配优化各基元的尺寸、姿态与组合。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2404.00875"
      },
      "image": "images/neural-64.webp",
      "llm": false,
      "date": "2024-04-01"
    },
    {
      "id": "neural-65",
      "category": "abstraction",
      "title": "Differentiable Convex Polyhedra Optimization from Multi-view Images",
      "venue": "ECCV 2024",
      "year": 2024,
      "summary": "根据多个视角的图像优化凸多面体的平面参数，得到紧凑的三维几何表示。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2407.15686",
        "Code": "https://github.com/kimren227/DiffConvex"
      },
      "image": "images/neural-65.webp",
      "llm": false,
      "date": "2024-07-22"
    },
    {
      "id": "neural-68",
      "category": "abstraction",
      "title": "D2CSG: Unsupervised Learning of Compact CSG Trees with Dual Complements and Dropouts",
      "venue": "NeurIPS 2023",
      "year": 2023,
      "summary": "从形状监督中学习紧凑的构造实体几何树，用布尔运算组合基本几何体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openreview.net/forum?id=tQYGjnxPOm",
        "Code": "https://github.com/FENGGENYU/D2CSG"
      },
      "image": "images/neural-68.webp",
      "llm": false,
      "date": "2023-12"
    },
    {
      "id": "neural-103",
      "category": "abstraction",
      "title": "SweepNet: Unsupervised Learning Shape Abstraction via Neural Sweepers",
      "venue": "ECCV 2024",
      "year": 2024,
      "summary": "用截面沿路径扫掠形成的几何体近似物体，无需部件标注即可学习结构化分解。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2407.06305",
        "Code": "https://github.com/mingrui-zhao/SweepNet/tree/code",
        "Project": "https://mingrui-zhao.github.io/SweepNet/"
      },
      "image": "images/neural-103.webp",
      "llm": false,
      "date": "2024-07-08"
    },
    {
      "id": "neural-36",
      "category": "abstraction",
      "title": "PartNeRF: Generating Part-Aware Editable 3D Shapes without 3D Supervision",
      "venue": "CVPR 2023",
      "year": 2023,
      "summary": "用多个局部神经辐射场表示物体部件，支持对单个部件进行移动、变形或替换。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2303.09554",
        "Code": "https://github.com/ktertikas/part_nerf",
        "Project": "https://ktertikas.github.io/part_nerf"
      },
      "image": "images/neural-36.webp",
      "llm": false,
      "date": "2023-03-16"
    },
    {
      "id": "neural-102",
      "category": "abstraction",
      "title": "Improving Unsupervised Visual Program Inference with Code Rewriting Families",
      "venue": "ICCV 2023 (oral)",
      "year": 2023,
      "summary": "对已有候选程序做等价改写与结构优化，用改进后的程序反过来训练视觉程序推断模型。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2309.14972",
        "Code": "https://github.com/bardofcodes/coref/",
        "Project": "https://bardofcodes.github.io/coref/"
      },
      "image": "images/neural-102.webp",
      "llm": false,
      "date": "2023-09-26"
    },
    {
      "id": "neural-78",
      "category": "abstraction",
      "title": "Unsupervised Learning of Shape Programs with Repeatable Implicit Parts",
      "venue": "NeurIPS 2022",
      "year": 2022,
      "summary": "学习可重复调用的隐式部件及其组合方式，用结构化程序表示三维物体。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openreview.net/forum?id=EENzpzcs4Vy",
        "Project": "https://progrip-project.github.io/"
      },
      "image": "images/neural-78.webp",
      "llm": false,
      "date": "2022-11"
    },
    {
      "id": "neural-81",
      "category": "abstraction",
      "title": "CAPRI-Net: Learning Compact CAD Shapes with Adaptive Primitive Assembly",
      "venue": "CVPR 2022",
      "year": 2022,
      "summary": "学习用自适应基元及布尔运算表示形状，得到紧凑的实体几何分解。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2104.05652",
        "Code": "https://github.com/FENGGENYU/CAPRI-Net",
        "Project": "https://fenggenyu.github.io/capri.html"
      },
      "image": "images/neural-81.webp",
      "llm": false,
      "date": "2021-04-12"
    },
    {
      "id": "neural-85",
      "category": "abstraction",
      "title": "CSG-Stump: A Learning Friendly CSG-Like Representation for Interpretable Shape Parsing",
      "venue": "ICCV 2021",
      "year": 2021,
      "summary": "用固定层次的布尔组合表示实体形状，让网络能直接学习基元和构造关系。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2108.11305",
        "Code": "https://github.com/kimren227/CSGStumpNet",
        "Project": "https://kimren227.github.io/projects/CSGStump/"
      },
      "image": "images/neural-85.webp",
      "llm": false,
      "date": "2021-08-25"
    },
    {
      "id": "neural-104",
      "category": "abstraction",
      "title": "ShapeMOD: Macro Operation Discovery for 3D Shape Programs",
      "venue": "SIGGRAPH 2021",
      "year": 2021,
      "summary": "在一组建模程序中寻找反复出现的操作组合，将其提取为带参数的宏，缩短程序描述。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://rkjones4.github.io/pdf/shapeMOD.pdf",
        "Code": "https://github.com/rkjones4/shapeMOD",
        "Project": "https://rkjones4.github.io/shapeMOD.html"
      },
      "image": "images/neural-104.webp",
      "llm": false,
      "date": "2021-07-19"
    },
    {
      "id": "neural-89",
      "category": "abstraction",
      "title": "CvxNet: Learnable Convex Decomposition",
      "venue": "CVPR 2020",
      "year": 2020,
      "summary": "用多个可学习的凸体逼近复杂形状，并从图像或点云预测各凸体的空间范围。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content_CVPR_2020/papers/Deng_CvxNet_Learnable_Convex_Decomposition_CVPR_2020_paper.pdf",
        "Code": "https://github.com/tensorflow/graphics/tree/master/tensorflow_graphics/projects/cvxnet",
        "Project": "https://cvxnet.github.io/"
      },
      "image": "images/neural-89.webp",
      "llm": false,
      "date": "2020-06"
    },
    {
      "id": "neural-90",
      "category": "abstraction",
      "title": "BSP-Net: Generating Compact Meshes via Binary Space Partitioning",
      "venue": "CVPR 2020 oral",
      "year": 2020,
      "summary": "通过二叉空间分割学习平面和凸区域组合，生成带锐利边界的紧凑多边形网格。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1911.06971",
        "Code": "https://github.com/czq142857/BSP-NET-pytorch",
        "Project": "https://bsp-net.github.io/"
      },
      "image": "images/neural-90.webp",
      "llm": false,
      "date": "2019-11-16"
    },
    {
      "id": "neural-92",
      "category": "abstraction",
      "title": "UCSG-Net -- Unsupervised Discovering of Constructive Solid Geometry Tree",
      "venue": "NeurIPS 2020",
      "year": 2020,
      "summary": "只用目标形状作为监督，联合学习几何基元和构造实体所需的布尔操作。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2006.09102",
        "Code": "https://github.com/kacperkan/ucsgnet",
        "Project": "https://kacperkan.github.io/ucsgnet/"
      },
      "image": "images/neural-92.webp",
      "llm": false,
      "date": "2020-06-16"
    },
    {
      "id": "neural-105",
      "category": "abstraction",
      "title": "Learning Unsupervised Hierarchical Part Decomposition of 3D Objects from a Single RGB Image",
      "venue": "CVPR 2020",
      "year": 2020,
      "summary": "从一张 RGB 图像预测由粗到细的部件层级，无需部件标签即可学习形状分解。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content_CVPR_2020/papers/Paschalidou_Learning_Unsupervised_Hierarchical_Part_Decomposition_of_3D_Objects_From_a_CVPR_2020_paper.pdf",
        "Code": "https://github.com/paschalidoud/hierarchical_primitives"
      },
      "image": "images/neural-105.webp",
      "llm": false,
      "date": "2020-06"
    },
    {
      "id": "neural-48",
      "category": "abstraction",
      "title": "SDM-NET: Deep Generative Network for Structured Deformable Mesh",
      "venue": "TOG 2019",
      "year": 2019,
      "summary": "分别学习部件结构和部件网格变形，再将二者组合成结构化三维形状。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://doi.org/10.1145/3355089.3356488",
        "Code": "https://github.com/gaolinorange/SDMNET_stamp"
      },
      "image": "images/neural-48.webp",
      "llm": false,
      "date": "2019-11-08"
    },
    {
      "id": "neural-49",
      "category": "abstraction",
      "title": "StructureNet: Hierarchical Graph Networks for 3D Shape Generation",
      "venue": "SIGGRAPH Asia 2019",
      "year": 2019,
      "summary": "用层级关系图表示部件及其连接和对称关系，支持生成、插值和编辑结构化物体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1908.00575",
        "Code": "https://github.com/daerduoCarey/structurenet",
        "Project": "https://cs.stanford.edu/~kaichun/structurenet/"
      },
      "image": "images/neural-49.webp",
      "llm": false,
      "date": "2019-08-01"
    },
    {
      "id": "neural-107",
      "category": "abstraction",
      "title": "Superquadrics Revisited: Learning 3D Shape Parsing beyond Cuboids",
      "venue": "CVPR 2019",
      "year": 2019,
      "summary": "将物体分解为一组可变形的超二次曲面，学习每个部件的形状、大小和位姿。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1904.09970",
        "Code": "https://github.com/paschalidoud/superquadric_parsing",
        "Project": "https://superquadrics.com/learnable-superquadrics.html"
      },
      "image": "images/neural-107.webp",
      "llm": false,
      "date": "2019-04-22"
    },
    {
      "id": "neural-50",
      "category": "abstraction",
      "title": "AtlasNet: A Papier-Mâché Approach to Learning 3D Surface Generation",
      "venue": "CVPR 2018",
      "year": 2018,
      "summary": "学习将多个二维参数域映射到三维曲面，用一组局部曲面片重建物体。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1802.05384",
        "Code": "https://github.com/ThibaultGROUEIX/AtlasNet",
        "Project": "https://imagine.enpc.fr/~groueixt/atlasnet/"
      },
      "image": "images/neural-50.webp",
      "llm": false,
      "date": "2018-02-15"
    },
    {
      "id": "neural-95",
      "category": "abstraction",
      "title": "CSGNet: Neural Shape Parser for Constructive Solid Geometry",
      "venue": "CVPR 2018",
      "year": 2018,
      "summary": "将输入形状解析为构造实体几何程序，逐步预测基本形体与布尔操作。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1712.08290",
        "Code": "https://github.com/Hippogriff/CSGNet"
      },
      "image": "images/neural-95.webp",
      "llm": false,
      "date": "2017-12-22"
    },
    {
      "id": "neural-108",
      "category": "abstraction",
      "title": "Im2Struct: Recovering 3D Shape Structure from a Single RGB Image",
      "venue": "CVPR 2018",
      "year": 2018,
      "summary": "从单幅图像中恢复物体的部件层级和空间布局，用结构化几何体描述三维形状。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content_cvpr_2018/papers/Niu_Im2Struct_Recovering_3D_CVPR_2018_paper.pdf",
        "Code": "https://github.com/chengjieniu/Im2Struct"
      },
      "image": "images/neural-108.webp",
      "llm": false,
      "date": "2018-06"
    },
    {
      "id": "neural-109",
      "category": "abstraction",
      "title": "Learning Shape Abstractions by Assembling Volumetric Primitives",
      "venue": "CVPR 2017",
      "year": 2017,
      "summary": "学习用少量体积基元覆盖目标形状，提取可在同类物体之间比较的部件结构。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content_cvpr_2017/papers/Tulsiani_Learning_Shape_Abstractions_CVPR_2017_paper.pdf",
        "Code": "https://github.com/shubhtuls/volumetricPrimitives",
        "Project": "https://shubhtuls.github.io/volumetricPrimitives/"
      },
      "image": "images/neural-109.webp",
      "llm": false,
      "date": "2017-07"
    },
    {
      "id": "neural-111",
      "category": "analysis",
      "title": "QueryCAD: Grounded Question Answering for CAD Models",
      "venue": "ICRA 2025",
      "year": 2025,
      "summary": "大语言模型将问题写成可执行查询，SegCAD 根据部件描述定位模型中的相关实例，再读取几何属性来回答尺寸与空间关系问题。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2409.08704",
        "Code": "https://github.com/claudius-kienle/querycad",
        "Project": "https://claudius-kienle.github.io/querycad/"
      },
      "image": "images/neural-111.webp",
      "llm": true,
      "date": "2024-09-13"
    },
    {
      "id": "cad-133",
      "category": "analysis",
      "title": "Leveraging Vision-Language Models for Manufacturing Feature Recognition in CAD Designs",
      "venue": "arXiv 2024",
      "year": 2024,
      "summary": "以专家标注为参照，比较五种视觉语言模型从 CAD 视图识别制造特征的能力，分别评估名称、数量和误报。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2411.02810"
      },
      "image": "images/cad-133.webp",
      "figure": "https://arxiv.org/pdf/2411.02810#page=5",
      "topic": "制造特征识别",
      "llm": true,
      "date": "2024-11-05"
    },
    {
      "id": "cad-134",
      "category": "analysis",
      "title": "CADTalk: An Algorithm and Benchmark for Semantic Commenting of CAD Programs",
      "venue": "CVPR 2024",
      "year": 2024,
      "summary": "CADTalk 用 ChatGPT 提议部件名称，将程序执行产生的多视图与图像分割结果对应，再把部件语义写回 CAD 程序。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2311.16703",
        "Code": "https://github.com/YYYYYHC/CADTalk",
        "Project": "https://enigma-li.github.io/CADTalk/"
      },
      "image": "images/cad-134.webp",
      "figure": "https://arxiv.org/pdf/2311.16703#page=3",
      "topic": "程序语义注释",
      "llm": true,
      "date": "2023-11-28"
    },
    {
      "id": "neural-112",
      "category": "analysis",
      "title": "BrepMFR: Enhancing machining feature recognition in B-rep models through deep learning and domain adaptation",
      "venue": "CAGD 2024",
      "year": 2024,
      "summary": "从 B-Rep 学习面及其邻接关系的特征，识别零件上的加工特征。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://www.sciencedirect.com/science/article/pii/S0167839624000529",
        "Code": "https://github.com/zhangshuming0668/BrepMFR"
      },
      "image": "images/neural-112.webp",
      "llm": false,
      "date": "2024-06"
    },
    {
      "id": "neural-114",
      "category": "analysis",
      "title": "Robust Symmetry Detection via Riemannian Langevin Dynamics",
      "venue": "SIGGRAPH Asia 2024",
      "year": 2024,
      "summary": "将对称变换的搜索表示为流形上的采样问题，用黎曼朗之万动力学寻找可靠的对称关系。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2410.02786",
        "Code": "https://colab.research.google.com/drive/1mzytIuqjgIj2D_K3VTt-qhMtluVdVBGg?usp=sharing",
        "Project": "https://symmetry-langevin.github.io/"
      },
      "image": "images/neural-114.webp",
      "llm": false,
      "date": "2024-09-18"
    },
    {
      "id": "neural-115",
      "category": "analysis",
      "title": "FuS-GCN: Efficient B-rep based graph convolutional networks for 3D-CAD model classification and retrieval",
      "venue": "AEI 2023",
      "year": 2023,
      "summary": "在 B-Rep 图上融合曲面特征和连接信息，得到用于零件分类与相似模型检索的表示。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://www.sciencedirect.com/science/article/pii/S1474034623001362"
      },
      "image": "images/neural-115.webp",
      "llm": false,
      "date": "2023-04"
    },
    {
      "id": "neural-75",
      "category": "analysis",
      "title": "CADOps-Net: Jointly Learning CAD Operation Types and Steps from Boundary-Representations",
      "venue": "3DV 2022",
      "year": 2022,
      "summary": "从 B-Rep 同时预测各面的建模操作类型和所属步骤，恢复实体的构造信息。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2208.10555"
      },
      "image": "images/neural-75.webp",
      "llm": false,
      "date": "2022-08-22"
    },
    {
      "id": "neural-116",
      "category": "analysis",
      "title": "GAT-CADNet: Graph Attention Network for Panoptic Symbol Spotting in CAD Drawings",
      "venue": "CVPR 2022",
      "year": 2022,
      "summary": "将二维 CAD 图元表示为图节点，用图注意力同时识别图纸符号的类别和实例。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content/CVPR2022/papers/Zheng_GAT-CADNet_Graph_Attention_Network_for_Panoptic_Symbol_Spotting_in_CAD_CVPR_2022_paper.pdf",
        "Code": "https://github.com/Liberation-happy/GAT-CADNet"
      },
      "image": "images/neural-116.webp",
      "llm": false,
      "date": "2022-06"
    },
    {
      "id": "neural-117",
      "category": "analysis",
      "title": "UV-Net: Learning from Boundary Representations",
      "venue": "CVPR 2021",
      "year": 2021,
      "summary": "在曲面和曲线的参数域采样几何信息，再沿面邻接图聚合特征，用于分类和分割。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2006.10211",
        "Code": "https://github.com/AutodeskAILab/UV-Net"
      },
      "image": "images/neural-117.webp",
      "llm": false,
      "date": "2020-06-18"
    },
    {
      "id": "neural-118",
      "category": "analysis",
      "title": "BRepNet: A Topological Message Passing System for Solid Models",
      "venue": "CVPR 2021",
      "year": 2021,
      "summary": "沿半边及其相邻拓扑实体传递消息，从原生 B-Rep 推断各面所属的建模操作。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2104.00706",
        "Code": "https://github.com/AutodeskAILab/BRepNet",
        "Dataset": "https://github.com/AutodeskAILab/Fusion360GalleryDataset"
      },
      "image": "images/neural-118.webp",
      "llm": false,
      "date": "2021-04-01"
    },
    {
      "id": "neural-121",
      "category": "alignment",
      "title": "CAD-Estate: Large-scale CAD Model Annotation in RGB Videos",
      "venue": "ICCV 2023",
      "year": 2023,
      "summary": "把视频中的物体与 CAD 模型及其三维位姿关联起来，为场景级检索和对齐提供大规模标注。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2306.09011",
        "Code": "https://github.com/google-research/cad-estate"
      },
      "image": "images/neural-121.webp",
      "llm": false,
      "date": "2023-06-15"
    },
    {
      "id": "neural-122",
      "category": "alignment",
      "title": "ROCA: Robust CAD Model Retrieval and Alignment from a Single Image",
      "venue": "CVPR 2022",
      "year": 2022,
      "summary": "从单张室内照片检索物体对应的 CAD 模型，同时估计尺度、旋转和平移。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2112.01988",
        "Code": "https://github.com/cangumeli/ROCA",
        "Project": "https://cangumeli.github.io/ROCA/"
      },
      "image": "images/neural-122.webp",
      "llm": false,
      "date": "2021-12-03"
    },
    {
      "id": "neural-124",
      "category": "alignment",
      "title": "SceneCAD: Predicting Object Alignments and Layouts in RGB-D Scans",
      "venue": "ECCV 2020",
      "year": 2020,
      "summary": "联合估计扫描场景的房间布局和物体位姿，让对齐后的 CAD 模型与环境几何相互协调。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2003.12622",
        "Code": "https://github.com/skanti/scenecad"
      },
      "image": "images/neural-124.webp",
      "llm": false,
      "date": "2020-03-27"
    },
    {
      "id": "neural-125",
      "category": "alignment",
      "title": "CAD-Deform: Deformable Fitting of CAD Models to 3D Scans",
      "venue": "ECCV 2020",
      "year": 2020,
      "summary": "在初始对齐后对 CAD 模型进行非刚性变形，使局部几何更贴合扫描数据。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2007.11965",
        "Code": "https://github.com/alexeybokhovkin/CAD-Deform"
      },
      "image": "images/neural-125.webp",
      "llm": false,
      "date": "2020-07-23"
    },
    {
      "id": "neural-126",
      "category": "alignment",
      "title": "End-to-End CAD Model Retrieval and 9DoF Alignment in 3D Scans",
      "venue": "ICCV 2019",
      "year": 2019,
      "summary": "端到端地从场景扫描中检索 CAD 模型，并预测三个方向的缩放、旋转和平移。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1906.04201",
        "Project": "https://www.niessnerlab.org/projects/avetisyan2019end2end.html"
      },
      "image": "images/neural-126.webp",
      "llm": false,
      "date": "2019-06-10"
    },
    {
      "id": "neural-127",
      "category": "alignment",
      "title": "Joint Embedding of 3D Scan and CAD Objects",
      "venue": "ICCV 2019",
      "year": 2019,
      "summary": "将不完整的三维扫描和完整的 CAD 模型映射到共享特征空间，支持跨域形状检索。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1908.06989",
        "Project": "https://www.niessnerlab.org/projects/dahnert2019embedding.html"
      },
      "image": "images/neural-127.webp",
      "llm": false,
      "date": "2019-08-19"
    },
    {
      "id": "neural-128",
      "category": "alignment",
      "title": "Scan2CAD: Learning CAD Model Alignment in RGB-D Scans",
      "venue": "CVPR 2019 (Oral)",
      "year": 2019,
      "summary": "学习扫描点与 CAD 模型之间的对应关系，将完整物体模型配准到 RGB-D 室内扫描中。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/1811.11187",
        "Code": "https://github.com/skanti/Scan2CAD",
        "Project": "https://www.niessnerlab.org/projects/avetisyan2019scan2cad.html"
      },
      "image": "images/neural-128.webp",
      "llm": false,
      "date": "2018-11-27"
    },
    {
      "id": "cad-115",
      "category": "datasets",
      "title": "FllumaOne: A Code-Native Multimodal CAD Dataset with Executable Programs and Kernel-Validated Feature Histories",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "FllumaOne 将 10 万份经内核验证的程序与特征树、STEP、点云、图像和多级文字描述对齐，并提供代码大模型微调基线。",
      "status": "部分源码公开（基线代码）",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.17696",
        "Code": "https://github.com/Cad-Kernel/FllumaOne-100K"
      },
      "image": "images/cad-115.webp",
      "figure": "https://arxiv.org/pdf/2606.17696#page=6",
      "topic": "多模态程序数据",
      "llm": true,
      "date": "2026-06-16"
    },
    {
      "id": "cad-116",
      "category": "datasets",
      "title": "CADFS: A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models",
      "venue": "CVPR 2026",
      "year": 2026,
      "summary": "CADFS 从真实模型复原可执行的 FeatureScript 历史，覆盖 15 类建模操作，并微调视觉语言模型从文本或图像恢复复杂特征。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.01925",
        "Code": "https://github.com/VladPyatov/CADFS"
      },
      "image": "images/cad-116.webp",
      "figure": "https://arxiv.org/pdf/2605.01925#page=5",
      "topic": "特征历史恢复",
      "llm": true,
      "date": "2026-05-03"
    },
    {
      "id": "cad-117",
      "category": "datasets",
      "title": "Zero-to-CAD: Agentic Synthesis of Interpretable CAD Programs at Million-Scale Without Real Data",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "Zero-to-CAD 让大模型查阅文档、调用工具并执行候选代码，在没有真实建模历史的条件下合成约百万条程序，用于训练多视图重建模型。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.24479"
      },
      "image": "images/cad-117.webp",
      "figure": "https://arxiv.org/pdf/2604.24479#page=1",
      "topic": "程序合成",
      "llm": true,
      "date": "2026-04-27"
    },
    {
      "id": "cad-118",
      "category": "datasets",
      "title": "SldprtNet: A Large-Scale Multimodal Dataset for CAD Generation in Language-Driven 3D Design",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "SldprtNet 将工业零件的 SolidWorks 文件、参数化脚本和多视图渲染对齐，使用视觉语言模型生成描述并经人工核验。",
      "status": "部分源码公开（转换与推理）",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.13098",
        "Code": "https://github.com/anonymous22666aaai/SLDPRT-NET"
      },
      "image": "images/cad-118.webp",
      "figure": "https://arxiv.org/pdf/2603.13098#page=1",
      "topic": "工业零件标注",
      "llm": true,
      "date": "2026-03-13"
    },
    {
      "id": "cad-120",
      "category": "datasets",
      "title": "CADEvolve: Creating Realistic CAD via Program Evolution",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADEvolve 从简单基元出发，用视觉语言模型反复编辑和验证程序，再改变参数扩充样本，生成复杂 CadQuery 代码与渲染图对。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2602.16317",
        "Code": "https://github.com/zhemdi/CADEvolve"
      },
      "image": "images/cad-120.webp",
      "figure": "https://arxiv.org/pdf/2602.16317#page=1",
      "topic": "程序演化与增强",
      "llm": true,
      "date": "2026-02-18"
    },
    {
      "id": "neural-131",
      "category": "datasets",
      "title": "HistCAD: Constraint-Aware Parametric CAD Histories for Evaluating Editability",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "提供带几何约束和完整参数化建模历史的 CAD 数据，用于研究构造步骤与可编辑性。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2602.19171"
      },
      "image": "images/neural-131.webp",
      "llm": false,
      "date": "2025-12-08"
    },
    {
      "id": "cad-119",
      "category": "datasets",
      "title": "Learning From Design Procedure To Generate CAD Programs for Data Augmentation",
      "venue": "NeurIPS 2025 Workshop",
      "year": 2025,
      "summary": "将参考曲面程序和建模步骤同时交给大模型，替换参考曲面来生成含样条边界的新零件，增加训练样本中的曲面变化。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.06894"
      },
      "image": "images/cad-119.webp",
      "figure": "https://arxiv.org/pdf/2603.06894#page=4",
      "topic": "曲面样本增强",
      "llm": true,
      "date": "2026-03-06"
    },
    {
      "id": "cad-132",
      "category": "datasets",
      "title": "VideoCAD: A Dataset and Model for Learning Long-Horizon 3D CAD UI Interactions from Video",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "VideoCAD 将真实建模历史重放为带操作标签的视频，用于学习长序列界面操作，并通过视频问答测试大模型的三维空间推理。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2505.24838",
        "Code": "https://github.com/ghadinehme/VideoCAD",
        "Project": "https://ghadinehme.github.io/videocad.github.io/"
      },
      "image": "images/cad-132.webp",
      "figure": "https://arxiv.org/pdf/2505.24838#page=3",
      "topic": "建模视频问答",
      "llm": true,
      "date": "2025-05-30"
    },
    {
      "id": "neural-129",
      "category": "datasets",
      "title": "ArchCAD-400K: A Large-Scale CAD drawings Dataset and New Baseline for Panoptic Symbol Spotting",
      "venue": "NeurIPS 2025",
      "year": 2025,
      "summary": "提供大规模建筑 CAD 图纸及符号标注，并建立同时识别符号类别与实例的评测基线。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2503.22346",
        "Dataset": "https://huggingface.co/datasets/jackluoluo/ArchCAD"
      },
      "image": "images/neural-129.webp",
      "llm": false,
      "date": "2025-03-28"
    },
    {
      "id": "neural-137",
      "category": "datasets",
      "title": "Slice-100K: A Multimodal Dataset for Extrusion-based 3D Printing",
      "venue": "NeurIPS 2024",
      "year": 2024,
      "summary": "将三维模型与切片后的打印路径和 G-code 对齐，为挤出式三维打印建立多模态数据集。",
      "status": "有公开代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2407.04180",
        "Code": "https://github.com/idealab-isu/Slice-100K",
        "Project": "https://slice-100k.github.io/"
      },
      "image": "images/neural-137.webp",
      "llm": false,
      "date": "2024-07-04"
    },
    {
      "id": "neural-133",
      "category": "datasets",
      "title": "Fusion 360 Gallery: A Dataset and Environment for Programmatic CAD Construction from Human Design Sequences",
      "venue": "SIGGRAPH 2021",
      "year": 2021,
      "summary": "收集人类设计师的真实建模操作和中间状态，提供可执行的重建环境。配套数据还覆盖装配与面分割。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://arxiv.org/abs/2010.02392",
        "Dataset": "https://github.com/AutodeskAILab/Fusion360GalleryDataset"
      },
      "image": "images/neural-133.webp",
      "llm": false,
      "date": "2020-10-05"
    },
    {
      "id": "neural-136",
      "category": "datasets",
      "title": "ABC: A Big CAD Model Dataset For Geometric Deep Learning",
      "venue": "CVPR 2019",
      "year": 2019,
      "summary": "汇集约一百万个含精确参数曲线和曲面的 CAD 模型，为曲面分割、特征检测与重建提供几何真值。",
      "status": "未收录代码链接",
      "links": {
        "Paper": "https://openaccess.thecvf.com/content_CVPR_2019/html/Koch_ABC_A_Big_CAD_Model_Dataset_for_Geometric_Deep_Learning_CVPR_2019_paper.html",
        "Project": "https://deep-geometry.github.io/abc-dataset/"
      },
      "image": "images/neural-136.webp",
      "llm": false,
      "date": "2019-06"
    },
    {
      "id": "cad-136",
      "category": "benchmarks",
      "title": "Blueprint2CAD: Benchmarking Foundation Models on Engineering Drawing-to-CAD Render Correspondence",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "为 29,925 个零件生成六个视角的工程图和渲染图，构建 BlueCAD-30K 数据集。通过跨视角检索和同一零件判别，评测视觉编码器与视觉语言模型能否把图纸匹配到正确的 CAD 零件。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.02433",
        "Code": "https://github.com/alexvalgui/blueprint2cad",
        "Dataset": "https://huggingface.co/datasets/alex-novineer/blueprint2cad"
      },
      "image": "images/cad-136.webp",
      "figure": "https://arxiv.org/pdf/2611.02433#page=1",
      "topic": "工程图与 CAD 渲染图匹配评测",
      "llm": true,
      "date": "2026-11-02"
    },
    {
      "id": "cad-121",
      "category": "benchmarks",
      "title": "CADAgentBench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADAgentBench 将读图重建和结构优化放入可交互的仿真环境。智能体可反复建模、渲染和求解，最后由独立规则验证设计。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2612.06015",
        "Code": "https://github.com/cadagentbench/cadagentbench"
      },
      "image": "images/cad-121.webp",
      "figure": "https://arxiv.org/pdf/2612.06015#page=4",
      "topic": "工程流程评测",
      "llm": true,
      "date": "2026-12-03"
    },
    {
      "id": "cad-122",
      "category": "benchmarks",
      "title": "PySWBench: A Native CAD Generation Benchmark with Agentic Evaluation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "PySWBench 从原生 SolidWorks 零件恢复建模程序，评测文本建模、工程图重建和同族零件修改，并追踪尺寸错误如何传递。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2611.40526"
      },
      "image": "images/cad-122.webp",
      "figure": "https://arxiv.org/pdf/2611.40526#page=3",
      "topic": "原生建模评测",
      "llm": true,
      "date": "2026-11-30"
    },
    {
      "id": "cad-123",
      "category": "benchmarks",
      "title": "CADWorld: Computer-Use Benchmark for Long-Horizon Computer-Aided Design",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "CADWorld 在 FreeCAD 中考查智能体能否连续完成多步操作，检查原生工程文件的尺寸、构造结构及后续工程状态。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.16251",
        "Code": "https://github.com/Zdong104/CADWORLD"
      },
      "image": "images/cad-123.webp",
      "figure": "https://arxiv.org/pdf/2609.16251#page=2",
      "topic": "软件操作评测",
      "llm": true,
      "date": "2026-09-14"
    },
    {
      "id": "cad-124",
      "category": "benchmarks",
      "title": "Decodable but Not Actionable: Auditing the Representation-Behavior Gap in Frozen LLMs for Geometric Constraints",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "移除参数化 CAD 序列中的显式约束标注，比较语言模型内部能否解码几何关系，以及这些信息能否影响实际预测。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2608.17843"
      },
      "image": "images/cad-124.webp",
      "figure": "https://arxiv.org/pdf/2608.17843#page=3",
      "topic": "几何约束探测",
      "llm": true,
      "date": "2026-08-18"
    },
    {
      "id": "cad-125",
      "category": "benchmarks",
      "title": "Wrong Design Intent Is Worse Than Never Conditioning: A Derangement-Control Diagnosis of Header Conditioning in CAD Program Completion",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "分别给代码模型正确、错配和缺失的设计意图，使用独立的可执行几何断言测量三种条件对 CAD 程序补全的影响。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.23191"
      },
      "image": "images/cad-125.webp",
      "figure": "https://arxiv.org/pdf/2607.23191#page=7",
      "topic": "设计意图评测",
      "llm": true,
      "date": "2026-07-25"
    },
    {
      "id": "cad-126",
      "category": "benchmarks",
      "title": "Foundation Models for Automatic CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "LLMForge 在 97 道机械设计题上比较基础模型，结合结构化输出校验、特征评分和多轮反馈，分析不同评审方式的效果。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2607.05573"
      },
      "image": "images/cad-126.webp",
      "figure": "https://arxiv.org/pdf/2607.05573#page=6",
      "topic": "多模型建模对比",
      "llm": true,
      "date": "2026-07-06"
    },
    {
      "id": "cad-127",
      "category": "benchmarks",
      "title": "Op-CAD: Benchmarking and Investigating Operation-oriented CAD Generation",
      "venue": "ICML 2026",
      "year": 2026,
      "summary": "Op-CAD 将建模历史拆成单步操作，再用几何信息指导视觉语言模型分层标注。提出 CF-IoU，单独衡量圆角和倒角的生成质量。",
      "status": "源码公开",
      "links": {
        "Paper": "https://proceedings.mlr.press/v306/bai26a.html",
        "Code": "https://github.com/Baiyixue01/op-cad"
      },
      "image": "images/cad-127.webp",
      "figure": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/bai26a/bai26a.pdf#page=3",
      "topic": "单步操作评测",
      "llm": true,
      "date": "2026-07"
    },
    {
      "id": "cad-128",
      "category": "benchmarks",
      "title": "Text-to-CAD Evaluation with CADTests",
      "venue": "NeurIPS 2026",
      "year": 2026,
      "summary": "CADTests 将设计要求写成可执行的几何测试，通过对参考程序注入变异来筛选测试，检查候选模型是否真正满足规格。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.07807",
        "Code": "https://github.com/dimitrismallis/CADTestBench"
      },
      "image": "images/cad-128.webp",
      "figure": "https://arxiv.org/pdf/2605.07807#page=5",
      "topic": "可执行几何测试",
      "llm": true,
      "date": "2026-05-08"
    },
    {
      "id": "cad-129",
      "category": "benchmarks",
      "title": "BenchCAD: A Comprehensive, Industry-Standard Benchmark for Programmatic CAD",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "BenchCAD 将零件理解、视觉到代码重建和程序编辑放到同一基准中，检查模型能否从识别工程特征走到正确修改程序。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.10865",
        "Code": "https://github.com/BenchCAD/BenchCAD-main"
      },
      "image": "images/cad-129.webp",
      "figure": "https://arxiv.org/pdf/2605.10865#page=2",
      "topic": "程序理解与编辑",
      "llm": true,
      "date": "2026-05-11"
    },
    {
      "id": "cad-130",
      "category": "benchmarks",
      "title": "Text2CAD-Bench: A Benchmark for LLM-based Text-to-Parametric CAD Generation",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "Text2CAD-Bench 将 600 个设计任务分为四档难度，每题配有通俗几何描述和专业建模步骤，用于比较模型对不同表达的适应性。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.18430"
      },
      "image": "images/cad-130.webp",
      "figure": "https://arxiv.org/pdf/2605.18430#page=2",
      "topic": "文本建模评测",
      "llm": true,
      "date": "2026-05-18"
    },
    {
      "id": "cad-131",
      "category": "benchmarks",
      "title": "neuralCAD-Edit: An Expert Benchmark for Multimodal-Instructed 3D CAD Model Editing",
      "venue": "arXiv 2026",
      "year": 2026,
      "summary": "neuralCAD-Edit 记录工程师一边操作 CAD、一边口述、指示或绘图的编辑请求，用自动指标和人工验收比较模型与专业人员的修改结果。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.16170",
        "Code": "https://github.com/AutodeskAILab/neuralCAD-Edit"
      },
      "image": "images/cad-131.webp",
      "figure": "https://arxiv.org/pdf/2604.16170#page=5",
      "topic": "编辑能力评测",
      "llm": true,
      "date": "2026-04-17"
    },
    {
      "id": "acm-3842561",
      "category": "reconstruction",
      "title": "CADRec: Reconstructing a CAD Sequence Recursively with Localized Geometric Contexts",
      "venue": "SIGGRAPH Asia 2026 · TOG",
      "year": 2026,
      "date": "2026-11-09",
      "summary": "CADRec 让多模态大模型根据局部点云决定继续拆分零件，或直接为当前区域生成 CadQuery 程序。再将局部程序映射回全局坐标系，组合成可编辑的 CAD 建模序列。",
      "status": "源码公开",
      "links": {
        "Paper": "https://shinodashx.github.io/CADRec/files/CADRec.pdf",
        "Code": "https://github.com/shinodashx/CADRec",
        "Project": "https://shinodashx.github.io/CADRec/",
        "Checkpoint": "https://huggingface.co/shinodashx/CADRec/tree/main",
        "DOI": "https://doi.org/10.1145/3842561"
      },
      "image": "images/cadrec.webp",
      "llm": true
    },
    {
      "id": "acm-3862473",
      "category": "brep",
      "title": "BRepDSN: A Dual-stream Network Design for B-Rep Representation Learning Leveraging the Duality of Face and Boundary Vertices",
      "venue": "TOG 2026",
      "year": 2026,
      "date": "2026-11-18",
      "summary": "BRepDSN 在面邻接图和顶点邻接图之间双向传递信息，利用面与边界顶点的对比学习保留小孔和过渡面等细节，支持建模步骤分割、加工特征识别与装配配合预测。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3862473",
        "Code": "https://github.com/shinodashx/BrepDSN",
        "Project": "https://shinodashx.github.io/BrepDSN/"
      },
      "image": "images/brepdsn.webp",
      "llm": false
    },
    {
      "id": "acm-3763857",
      "category": "abstraction",
      "title": "LLM-Primitives: Large Language Model for 3D Reconstruction with Primitives",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "date": "2025-12-14",
      "summary": "将点云特征送入大语言模型，预测从基元中心指向表面的向量，减少直接回归基元参数的歧义，得到紧凑的三维形状分解。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3757377.3763857",
        "Project": "https://llm-primitives.github.io/LLM-Primitives/"
      },
      "image": "images/prims.webp",
      "llm": true
    },
    {
      "id": "acm-3811173",
      "category": "assembly",
      "title": "SimArt: Decomposing Monolithic Meshes into Sim-ready Articulated Assets via MLLM",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-03-24",
      "summary": "SimArt 用稀疏三维 VQ-VAE 压缩网格表示，让多模态大模型联合预测部件划分和关节运动，将整体网格转成可仿真的关节装配体。",
      "status": "部分源码公开（推理与处理工具）",
      "links": {
        "Paper": "https://arxiv.org/abs/2603.23386",
        "Code": "https://github.com/ByteDance-Seed/SimArt",
        "Project": "https://simart-mllm.github.io/",
        "DOI": "https://doi.org/10.1145/3799902.3811173"
      },
      "image": "images/sim.webp",
      "llm": true
    },
    {
      "id": "acm-3842332",
      "category": "brep",
      "title": "FlowAR-BRep: Interleaved Autoregression and Flow Matching for Single-Stage B-Rep Generation",
      "venue": "SIGGRAPH Asia 2026",
      "year": 2026,
      "date": "2026-11-30",
      "summary": "交替生成拓扑和连续几何。Transformer 预测边引用、层级分隔符和包围盒，流匹配模块据此生成几何，在同一序列内构造 B-Rep。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3829340.3842332",
        "Project": "https://sa2026.conference-schedule.org/presentation/?id=papers_2227&sess=sess134"
      },
      "image": "images/flow.webp",
      "llm": false
    },
    {
      "id": "acm-3842251",
      "category": "editing",
      "title": "Validity-Assured Regeneration of Parametric Solid Modeling",
      "venue": "SIGGRAPH Asia 2026",
      "year": 2026,
      "date": "2026-11-30",
      "summary": "修改建模参数后，跟踪相邻建模步骤间的 B-Rep 变化，判断哪些特征可安全复用，减少重复计算并保持实体重建结果正确。",
      "status": "部分源码公开（格式转换与实验工具）",
      "links": {
        "Paper": "https://doi.org/10.1145/3829340.3842251",
        "Code": "https://github.com/chenchenzi718/Fusion2FreeCAD",
        "Project": "https://mechano-pesudo.github.io/VAR/"
      },
      "image": "images/var.webp",
      "llm": false
    },
    {
      "id": "acm-3842152",
      "category": "assembly",
      "title": "PART: Learning 3D Part Assembly and Retrieval with Transformers",
      "venue": "SIGGRAPH Asia 2026",
      "year": 2026,
      "date": "2026-09-17",
      "summary": "给定目标形状和零件库，Transformer 逐步选择匹配零件并估计六自由度位姿，联合完成零件检索与装配。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.19872",
        "Code": "https://github.com/iambrc/PART",
        "Project": "https://iambrc.github.io/PART-project-page/",
        "DOI": "https://doi.org/10.1145/3829340.3842152"
      },
      "image": "images/part.webp",
      "llm": false
    },
    {
      "id": "acm-3842547",
      "category": "brep",
      "title": "Topology-First B-Rep Meshing",
      "venue": "SIGGRAPH Asia 2026 · TOG",
      "year": 2026,
      "date": "2026-04-02",
      "summary": "先依据 B-Rep 的拓扑关系确定网格连接，再处理曲线和曲面几何误差，使网格保留原始面片边界。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.02141",
        "DOI": "https://doi.org/10.1145/3842547"
      },
      "image": "images/topology.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2604.02141#page=1"
    },
    {
      "id": "acm-3811197",
      "category": "brep",
      "title": "Flatten the Complex: Joint B-Rep Generation via Compositional k-Cell Particles",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-01-25",
      "summary": "用统一粒子表示顶点、边和面，联合生成几何与连接关系，支持图像、点云条件生成以及局部补全。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2601.17733",
        "DOI": "https://doi.org/10.1145/3799902.3811197"
      },
      "image": "images/flatten.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2601.17733#page=1"
    },
    {
      "id": "acm-3811057",
      "category": "brep",
      "title": "DualBrep: A Dual-Field Continuous Representation for B-rep Modelling",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-06-30",
      "summary": "将离散拓扑与连续几何编码进两个连续场，支持在统一表示上学习、生成与恢复具有共享边界的 B-Rep。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2606.31579",
        "Code": "https://github.com/AutodeskAILab/DualBrep",
        "DOI": "https://doi.org/10.1145/3799902.3811057"
      },
      "image": "images/dual.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2606.31579#page=1"
    },
    {
      "id": "acm-3811174",
      "category": "image",
      "title": "Img2CADSeq: Image-to-CAD Generation via Sequence-Based Diffusion",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-05-13",
      "summary": "把 B-Rep 的结构编码为序列，利用多阶段扩散从单张图像预测实体边界，输出可导入 CAD 软件的 STEP 文件。",
      "status": "论文提供的仓库暂时无法访问",
      "links": {
        "Paper": "https://arxiv.org/abs/2605.13293",
        "DOI": "https://doi.org/10.1145/3799902.3811174"
      },
      "image": "images/img2cadseq.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2605.13293#page=1"
    },
    {
      "id": "acm-3811375",
      "category": "assembly",
      "title": "Sketch2Arti: Sketch-based Articulation Modeling of CAD Objects",
      "venue": "SIGGRAPH 2026 · TOG",
      "year": 2026,
      "date": "2026-04-28",
      "summary": "用户在静态 CAD 模型上画出运动意图，系统推断活动部件及关节参数，并补全运动时暴露的内部结构。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://arxiv.org/abs/2604.25781",
        "Project": "https://arlo-yang.github.io/Sketch2Arti/",
        "DOI": "https://doi.org/10.1145/3811375"
      },
      "image": "images/sketch2arti.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2604.25781#page=1"
    },
    {
      "id": "acm-3811068",
      "category": "assembly",
      "title": "Computational Design of Coordinate-Motion Assemblies",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-07-19",
      "summary": "根据目标外形和联动要求设计零件间的接触几何，使装配体通过接触约束实现指定的协调运动。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3799902.3811068",
        "Project": "https://s2026.conference-schedule.org/presentation/?id=papers_362&sess=sess128"
      },
      "image": "images/coord.webp",
      "llm": false
    },
    {
      "id": "acm-3730908",
      "category": "brep",
      "title": "Boolean Operation for CAD Models Using a Hybrid Representation",
      "venue": "SIGGRAPH 2025 · TOG",
      "year": 2025,
      "date": "2025-07-27",
      "summary": "将 B-Rep 映射到误差可控的三角网格，以保守相交检测定位曲面交线，再处理退化和拓扑问题，得到水密的实体布尔运算结果。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3730908"
      },
      "image": "images/bool.webp",
      "llm": false
    },
    {
      "id": "acm-3730824",
      "category": "assembly",
      "title": "Learning to Assemble with Alternative Plans",
      "venue": "SIGGRAPH 2025 · TOG",
      "year": 2025,
      "date": "2025-07-27",
      "summary": "为同一结构学习多种可行装配顺序，利用替代方案保留后续装配选择，减少逐件拼装时陷入死路的情况。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3730824",
        "Code": "https://github.com/KIKI007/LearningToAssemble"
      },
      "image": "images/learn.webp",
      "llm": false,
      "figure": "https://kiki007.github.io/assets/pdf/Wang2025Learn2Assemble.pdf#page=1"
    },
    {
      "id": "acm-3702226",
      "category": "assembly",
      "title": "PhysFiT: Physical-aware 3D Shape Understanding for Finishing Incomplete Assembly",
      "venue": "TOG 2025",
      "year": 2025,
      "date": "2024-11-13",
      "summary": "从候选零件中寻找缺失部件，并结合连通性、稳定性和对称性约束，修复不完整的家具装配体。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3702226",
        "Project": "https://sa2025.conference-schedule.org/presentation/?id=tog_118&sess=sess104"
      },
      "image": "images/phys.webp",
      "llm": false
    },
    {
      "id": "acm-3763972",
      "category": "assembly",
      "title": "Assembler: Scalable 3D Part Assembly via Anchor Point Diffusion",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "date": "2025-06-20",
      "summary": "在零件上选取锚点，对锚点位置进行扩散去噪，再恢复每个零件的刚体变换，用于大量零件的三维装配。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2506.17074",
        "Code": "https://github.com/assembler3d/assembler3d",
        "Project": "https://assembler3d.github.io/",
        "DOI": "https://doi.org/10.1145/3757377.3763972"
      },
      "image": "images/assembler.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2506.17074#page=1"
    },
    {
      "id": "acm-3763881",
      "category": "assembly",
      "title": "LegoACE: Autoregressive Construction Engine for Expressive LEGO® Assemblies",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "date": "2025-12-14",
      "summary": "把积木类型、位置与方向编码为搭建序列，训练自回归模型生成结构完整且可继续调整的积木装配体。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3757377.3763881",
        "Code": "https://github.com/VAST-AI-Research/LegoACE",
        "Project": "https://xh38.github.io/publication/LegoACE"
      },
      "image": "images/lego.webp",
      "llm": false
    },
    {
      "id": "acm-3658236",
      "category": "alignment",
      "title": "DiffCAD: Weakly-Supervised Probabilistic CAD Model Retrieval and Alignment from an RGB Image",
      "venue": "SIGGRAPH 2024 · TOG",
      "year": 2024,
      "date": "2023-11-30",
      "summary": "从单张室内照片中检索对应的 CAD 模型，用条件扩散预测物体尺度和空间对齐关系，保留多个可能的匹配结果。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2311.18610",
        "Code": "https://github.com/DaoyiG/DiffCAD",
        "Project": "https://daoyig.github.io/Diff_CAD/",
        "DOI": "https://doi.org/10.1145/3658236"
      },
      "image": "images/diffcad.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2311.18610#page=1"
    },
    {
      "id": "acm-3658171",
      "category": "reconstruction",
      "title": "NeurCADRecon: Neural Representation for Reconstructing CAD Surfaces by Enforcing Zero Gaussian Curvature",
      "venue": "SIGGRAPH 2024 · TOG",
      "year": 2024,
      "date": "2024-04-20",
      "summary": "从点云拟合神经隐式曲面，通过零高斯曲率约束恢复平面、柱面等工程曲面，同时保留零件的尖锐边界。",
      "status": "源码公开",
      "links": {
        "Paper": "https://arxiv.org/abs/2404.13420",
        "Code": "https://github.com/QiujieDong/NeurCADRecon",
        "DOI": "https://doi.org/10.1145/3658171"
      },
      "image": "images/neurcad.webp",
      "llm": false,
      "figure": "https://arxiv.org/pdf/2404.13420#page=1"
    },
    {
      "id": "acm-3687608",
      "category": "abstraction",
      "title": "DiffCSG: Differentiable CSG via Rasterization",
      "venue": "SIGGRAPH Asia 2024",
      "year": 2024,
      "date": "2024-12-03",
      "summary": "将构造实体几何的布尔组合纳入可微栅格化流程，根据目标视图反向优化基元参数，使 CSG 程序与观测几何对齐。",
      "status": "部分源码公开（可微栅格化模块）",
      "links": {
        "Paper": "https://doi.org/10.1145/3680528.3687608",
        "Code": "https://github.com/YYYYYHC/DiffCSGcode",
        "Project": "https://yyyyyhc.github.io/DiffCSG/"
      },
      "image": "images/diffcsg.webp",
      "llm": false,
      "figure": "https://www-sop.inria.fr/reves/Basilic/2024/YBPZML24/DiffCSG.pdf#page=1"
    },
    {
      "id": "acm-3842580",
      "category": "brep",
      "title": "CSG Sweeps: Feature-aware sweep surfacing of deformable CSGs",
      "venue": "SIGGRAPH Asia 2026 · TOG",
      "year": 2026,
      "date": "2026-11-09",
      "summary": "计算可变形 CSG 实体沿轨迹运动形成的扫掠面，追踪分片光滑表面之间的交线，保留扫掠体的尖锐特征。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3842580",
        "Code": "https://github.com/jjxia81/Swept-Volume-CSG"
      },
      "image": "images/sweep.webp",
      "llm": false
    },
    {
      "id": "acm-3842167",
      "category": "image",
      "title": "CGGT: Curve-Grounded Geometry Transformer for 3D Parametric Curve Reconstruction",
      "venue": "SIGGRAPH Asia 2026",
      "year": 2026,
      "date": "2026-09-13",
      "summary": "从多张二维图像联合恢复三维参数曲线，利用曲线特征建立跨视图对应，生成可编辑的三维线框。",
      "status": "暂未核实公开代码",
      "links": {
        "Paper": "https://arxiv.org/abs/2609.14521",
        "Project": "https://zhirui-gao.github.io/cggt/",
        "DOI": "https://doi.org/10.1145/3829340.3842167"
      },
      "image": "images/cggt.webp",
      "llm": false
    },
    {
      "id": "acm-3771546",
      "category": "brep",
      "title": "NeuPPS: Neural Piecewise Parametric Surfaces",
      "venue": "TOG 2026",
      "year": 2026,
      "date": "2025-12-19",
      "summary": "用任意边数的神经参数曲面片拟合复杂形状，在较粗的面片布局上保持相邻面片的连续性。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3771546",
        "Project": "https://s2026.conference-schedule.org/presentation/?id=paperstog_121&sess=sess125"
      },
      "image": "images/neupps.webp",
      "llm": false
    },
    {
      "id": "acm-3811227",
      "category": "sketch",
      "title": "NeuralSketch2Surf: Fast Neural Surfacing of Unoriented 3D Sketches",
      "venue": "SIGGRAPH 2026",
      "year": 2026,
      "date": "2026-07-19",
      "summary": "从没有一致朝向的三维草图曲线中推断连续表面，使用户可以在交互绘制过程中预览曲面。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3799902.3811227",
        "Code": "https://github.com/Hongsheng-Y/NeuralSketch2Surf"
      },
      "image": "images/nss.webp",
      "llm": false
    },
    {
      "id": "acm-3763900",
      "category": "sketch",
      "title": "Variational Neural Surfacing of 3D Sketches",
      "venue": "SIGGRAPH Asia 2025",
      "year": 2025,
      "date": "2025-12-14",
      "summary": "将三维草图的几何约束与曲面平滑目标写入变分优化，通过神经隐式表示补出笔画之间的曲面。",
      "status": "源码公开",
      "links": {
        "Paper": "https://doi.org/10.1145/3757377.3763900",
        "Code": "https://github.com/zytadam/Variational-Neural-Surfacing-of-3D-Sketches",
        "Project": "https://zytadam.github.io/publications/vns/"
      },
      "image": "images/vns.webp",
      "llm": false
    },
    {
      "id": "acm-3730704",
      "category": "abstraction",
      "title": "Unsupervised Decomposition of 3D Shapes into Expressive and Editable Extruded Profile Primitives",
      "venue": "SIGGRAPH 2025",
      "year": 2025,
      "date": "2025-07-27",
      "summary": "3D2EP 用二维轮廓沿三维曲线扫掠形成可编辑的基元，在没有分解标注时学习把复杂形状拆成少量轮廓和路径。",
      "status": "未找到公开实现",
      "links": {
        "Paper": "https://doi.org/10.1145/3721238.3730704",
        "Project": "https://s2025schedule.siggraph.org/index.html%3Fpost_type%3Dpage%26p%3D14%26id%3Dpapers_817%26sess%3Dsess126.html"
      },
      "image": "images/xtr.webp",
      "llm": false,
      "topic": "3D2EP 挤出轮廓"
    }
  ]
};
