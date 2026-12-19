// ============================================
//  data.js — Edit this file to update your site
//  Just change the values below and refresh your browser!
// ============================================

const siteData = {

  // --- Profile ---
  name: "Shenyi Zhang",
  title: "Postdoctoral Fellow",
  affiliation: "Institute for Math & AI, Wuhan University",
  bio: `I am a postdoctoral fellow at Institute for Math & AI, Wuhan University, where I am conducting research in AI Security. I received my Ph.D. from School of Cyber Science and Engineering, Wuhan University, advised by Prof. Qian Wang at NIS&P lab.`,
  photo: "images/avatar.png",

  // --- Links ---
  email: "shenyizhang@whu.edu.cn",
  secondaryEmail: "syzhang.whu@gmail.com",
  scholarUrl: "https://scholar.google.com/citations?user=xj4Mxp8AAAAJ",
  githubUrl: "https://github.com/shenyizg",
  twitterUrl: "",
  cvPdfUrl: "",

  // --- Research Interests ---
  // icon: one of "shield" | "target" | "wave" | "lock"
  // works[].match: substring of a publication title — the link is resolved automatically
  researchIntro: "My work focuses on <strong>adversarial robustness of AI systems</strong>, especially <strong>safety alignment</strong> and <strong>privacy in large language models</strong>.",
  research: [
    {
      icon: "shield",
      title: "Safety Alignment of LLMs",
      description: "Large language models can be steered into the very behaviors their alignment was meant to prevent. I study why safety alignment breaks down, and how to make it hold — for text and multimodal models alike.",
      tags: ["Jailbreak Attack & Defense", "Representation Engineering", "Multimodal LLMs"],
      works: [
        { name: "JBShield", venue: "USENIX Security '25", match: "JBShield" },
        { name: "MMAligner", venue: "CCS '26", match: "MMAligner" }
      ]
    },
    {
      icon: "target",
      title: "Adversarial Robustness",
      description: "Deep learning models remain fragile under small, deliberate perturbations. I study how these vulnerabilities arise under realistic threat models, and what they imply for building systems that are robust by design.",
      tags: ["Black-box Attacks", "Transferability", "Imperceptibility"],
      works: [
        { name: "Perception-driven Attack", venue: "TIFS '24", match: "Perception-driven" },
        { name: "MEF-Attack", venue: "TIFS '26", match: "Maximin Expected Flatness" }
      ]
    },
    {
      icon: "wave",
      title: "Speech & Multimodal Security",
      description: "Speech and multimodal interfaces increasingly carry security-critical decisions. I examine how such systems can be subverted, and how to make them dependable once deployed in the real world.",
      tags: ["Speech Recognition", "Speaker Verification", "Audio Language Models"],
      works: [
        { name: "ZQ-Attack", venue: "CCS '24", match: "Zero-query" },
        { name: "PolyVoice", venue: "CCS '26", match: "PolyVoice" }
      ]
    },
    {
      icon: "lock",
      title: "Privacy & Model Protection",
      description: "A deployed model puts both its owner's assets and its users' data at risk. I work on protecting model intellectual property and preserving privacy across the machine learning lifecycle.",
      tags: ["Model IP Protection", "Training Data Privacy", "Trusted Execution"],
      works: [
        { name: "VOID", venue: "USENIX Security '26", match: "VOID" },
        { name: "Amulet", venue: "Preprint", match: "Amulet" }
      ]
    }
  ],

  // --- Education (shown as 2nd section) ---
  education: [
    {
      date: "2022 — 2025",
      degree: "Ph.D. in Cyberspace Security",
      school: "Wuhan University"
    },
    {
      date: "2020 — 2022",
      degree: "M.S. in Electronic Information",
      school: "Wuhan University"
    },
    {
      date: "2015 — 2019",
      degree: "B.E. in Communication Engineering",
      school: "Shandong University"
    }
  ],

  // --- Publications ---
  // Top-4 security conferences: CCS, USENIX Security, S&P, NDSS
  // Their abbreviations will be auto-bolded in venue text.
  publicationsNote: "† Corresponding author",
  publications: [
    {
      year: 2026,
      papers: [
        {
          title: "MMAligner: Safeguarding Multimodal Large Language Models through Representation Calibration",
          authors: "Shenyi Zhang, Keyan Guo, Zihao Wang, Xuebin Li, Lingchen Zhao, Hongxin Hu, Chao Shen, Qian Wang†",
          venue: "ACM Conference on Computer and Communications Security (CCS), 2026",
          links: { paper: "https://dl.acm.org/doi/10.1145/3830454.3832599", preprint: "https://arxiv.org/abs/2608.05909", code: "https://github.com/shenyizg/MMAligner", slide: "files/MMAligner-ACM-CCS-2026.pdf" }
        },
        {
          title: "PolyVoice: Exploiting Cluster-Level Vulnerabilities for One-to-Many Impersonation in Speaker Verification Systems",
          authors: "Yunjie Ge, Jinlong Jiang, Yuchen Liu, Huayi Duan, Shenyi Zhang, Lingchen Zhao†, Chao Shen, Qian Wang",
          venue: "ACM Conference on Computer and Communications Security (CCS), 2026",
          links: { paper: "https://dl.acm.org/doi/10.1145/3830454.3832636" }
        },
        {
          title: "VOID: Defeating Unauthorized Mimicry in Latent Diffusion Models",
          authors: "Chunlin Qiu, Ang Li, Tianxiao Huang, Ruilin Gan, Yunjie Ge, Shenyi Zhang, Huayi Duan, Lingchen Zhao, Chao Shen, Qian Wang†",
          venue: "USENIX Security Symposium (USENIX Security), 2026",
          links: { paper: "https://www.usenix.org/conference/usenixsecurity26/presentation/qiu-chunlin", preprint: "https://arxiv.org/abs/2606.12263", code: "https://doi.org/10.5281/zenodo.20233998" }
        },
        {
          title: "Sparse Tokens Suffice: Jailbreaking Audio Language Models via Token-Aware Gradient Optimization",
          authors: "Zheng Fang, Xiaosen Wang, Shenyi Zhang†, Shaokang Wang, Zhijin Ge",
          venue: "International Conference on Machine Learning (ICML), 2026",
          links: { paper: "https://proceedings.mlr.press/v306/fang26r.html", preprint: "https://arxiv.org/abs/2605.04700" }
        },
        {
          title: "Divide and Conquer: Policy-Aware Jailbreak Defense for Large Language Models",
          authors: "Yuchen Zhai, Shengnan Guo, Shenyi Zhang, Lingchen Zhao†",
          venue: "International Conference on Knowledge Science, Engineering and Management (KSEM), 2026",
          links: { paper: "https://link.springer.com/chapter/10.1007/978-981-92-2859-1_29" }
        },
        {
          title: "Boosting Adversarial Transferability with Low-Cost Optimization via Maximin Expected Flatness",
          authors: "Chunlin Qiu, Ang Li, Yiheng Duan, Shenyi Zhang, Yuanjie Zhang, Lingchen Zhao, Qian Wang†",
          venue: "IEEE Transactions on Information Forensics and Security (TIFS), 2026",
          links: { paper: "https://ieeexplore.ieee.org/abstract/document/11364188", code: "https://github.com/SignedQiu/MEFAttack" }
        }
      ]
    },
    {
      year: 2025,
      papers: [
        {
          title: "IntentBreaker: Intent-Adaptive Jailbreak Attack on Large Language Models",
          authors: "Shengnan Guo, Yuchen Zhai, Shenyi Zhang, Lingchen Zhao, Zhangyi Wang†",
          venue: "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases (ECML PKDD), 2025",
          links: { paper: "https://link.springer.com/chapter/10.1007/978-3-032-06078-5_14" }
        },
        {
          title: "Selective Masking Adversarial Attack on Automatic Speech Recognition Systems",
          authors: "Zheng Fang, Shenyi Zhang, Tao Wang, Bowen Li, Lingchen Zhao, Zhangyi Wang†",
          venue: "IEEE International Conference on Multimedia and Expo (ICME), 2025",
          links: { paper: "https://ieeexplore.ieee.org/document/11210179", preprint: "https://arxiv.org/abs/2504.04394" }
        },
        {
          title: "JBShield: Defending Large Language Models from Jailbreak Attacks through Activated Concept Analysis and Manipulation",
          authors: "Shenyi Zhang, Yuchen Zhai, Keyan Guo, Hongxin Hu, Shengnan Guo, Zheng Fang, Lingchen Zhao, Chao Shen, Cong Wang, Qian Wang†",
          venue: "USENIX Security Symposium (USENIX Security), 2025",
          links: { paper: "https://www.usenix.org/conference/usenixsecurity25/presentation/zhang-shenyi", preprint: "https://arxiv.org/abs/2502.07557", code: "https://github.com/NISPLab/JBShield", slides: "files/slide-jbshield.pdf" }
        }
      ]
    },
    {
      year: 2024,
      papers: [
        {
          title: "Zero-query Adversarial Attack on Black-box Automatic Speech Recognition Systems",
          authors: "Zheng Fang, Tao Wang, Lingchen Zhao†, Shenyi Zhang, Bowen Li, Yunjie Ge, Qi Li, Chao Shen, Qian Wang",
          venue: "ACM Conference on Computer and Communications Security (CCS), 2024",
          links: { paper: "https://dl.acm.org/doi/abs/10.1145/3658644.3670309", preprint: "https://arxiv.org/abs/2406.19311" }
        },
        {
          title: "Hijacking Attacks against Neural Networks by Analyzing Training Data",
          authors: "Yunjie Ge, Qian Wang, Huayang Huang, Qi Li, Cong Wang, Chao Shen, Lingchen Zhao†, Peipei Jiang, Zheng Fang, Shenyi Zhang",
          venue: "USENIX Security Symposium (USENIX Security), 2024",
          links: { paper: "https://www.usenix.org/conference/usenixsecurity24/presentation/ge-hijacking", preprint: "https://arxiv.org/abs/2401.09740", code: "https://github.com/NISPLab/CleanSheet/" }
        },
        {
          title: "Enhancing the Transferability of Adversarial Examples with Noise Injection Augmentation",
          authors: "Yiheng Duan, Yunjie Ge, Zixuan Wang, Jiayi Yu, Shenyi Zhang, Libing Wu†",
          venue: "IEEE International Conference on Multimedia and Expo (ICME), 2024",
          links: { paper: "https://ieeexplore.ieee.org/document/10688210" }
        },
        {
          title: "Perception-driven Imperceptible Adversarial Attack against Decision-based Black-box Models",
          authors: "Shenyi Zhang, Baolin Zheng, Peipei Jiang, Lingchen Zhao, Chao Shen, Qian Wang†",
          venue: "IEEE Transactions on Information Forensics and Security (TIFS), 2024",
          links: { paper: "https://ieeexplore.ieee.org/abstract/document/10415445", code: "https://github.com/syzhangcodes/ImperceptibleAttack" }
        }
      ]
    },
    {
      year: 2021,
      papers: [
        {
          title: "Black-box Adversarial Attacks on Commercial Speech Platforms with Minimal Information",
          authors: "Baolin Zheng, Peipei Jiang, Qian Wang†, Qi Li, Chao Shen, Cong Wang, Yunjie Ge, Qingyang Teng, Shenyi Zhang",
          venue: "ACM Conference on Computer and Communications Security (CCS), 2021",
          links: { paper: "https://dl.acm.org/doi/abs/10.1145/3460120.3485383", preprint: "https://arxiv.org/abs/2110.09714" }
        }
      ]
    },
    {
      year: "Preprint",
      papers: [
        {
          title: "Amulet: Fast TEE-Shielded Inference for On-Device Model Protection",
          authors: "Zikai Mao, Lingchen Zhao, Lei Xu, Wentao Dong, Shenyi Zhang, Cong Wang, Qian Wang",
          venue: "arXiv, 2512.07495",
          links: { preprint: "https://arxiv.org/abs/2512.07495" }
        }
      ]
    }
  ],

  // --- Teaching ---
  teaching: [
    {
      term: "Spring 2023",
      course: "Data Structures and Algorithms",
      role: "Teaching Assistant — Wuhan University"
    },
    {
      term: "Spring 2023",
      course: "Data Structures Experiments",
      role: "Teaching Assistant — Wuhan University"
    },
    {
      term: "Fall 2018",
      course: "Automatic Control Theory",
      role: "Course Assistant — Shandong University"
    },
  ],

  // --- Services ---
  services: {
    "Program Committee Member": [
      "Program Committee Member, USENIX Security Symposium (USENIX Security) 2027",
      "Program Committee Member, ACM Multimedia Conference (ACM MM) 2025, 2026",
      "Program Committee Member, AAAI Conference on Artificial Intelligence (AAAI) 2027",
      "Artifact Evaluation Committee Member, USENIX Security Symposium (USENIX Security) 2026",
      "Artifact Evaluation Committee Member, Network and Distributed System Security Symposium (NDSS) 2027",
      "Artifact Evaluation Committee Member, IEEE Symposium on Security and Privacy (IEEE S&P) 2027",
    ],
    "External Reviewer": [
      "USENIX Security Symposium (USENIX Security) 2024, 2027",
      "ACM Conference on Computer and Communications Security (CCS) 2026",
      "IEEE Symposium on Security and Privacy (S&P) 2027"
    ],
    "Journal Reviewer": [
      "IEEE Transactions on Information Forensics and Security (TIFS)",
      "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "IEEE Transactions on Image Processing (TIP)",
      "IEEE Transactions on Multimedia (TMM)",
      "IEEE Transactions on Emerging Topics in Computing (TETC)",
      "IEEE/ACM Transactions on Networking (TON)",
      "ACM Transactions on Knowledge Discovery from Data (TKDD)",
      "ACM Transactions on Cyber-Physical Systems (TCPS)",
      "ACM Transactions on Internet Technology (TOIT)",
      "Computer Vision and Image Understanding (CVIU)",
      "Expert Systems With Applications (ESWA)",
      "Journal of Systems Architecture (JSA)",
      "Information Processing and Management (IPM)",
      "Information Sciences",
      "Knowledge-Based Systems (KBS)",
      "Neurocomputing",
      "Signal Processing: Image Communication (IMAGE)"
    ]
  },

  // --- Talks ---
  talks: [
    {
      title: "MMAligner: Safeguarding Multimodal Large Language Models through Representation Calibration",
      detail: "ACM CCS 2026",
      link: "files/MMAligner-ACM-CCS-2026.pdf"
    },
    {
      title: "ACM SIGSAC China Postgraduate Academic Forum on Cyberspace Security",
      detail: "2025",
      link: "https://www.bilibili.com/video/BV1pEn7zdExm"
    },
    {
      title: "JBShield: Defending Large Language Models from Jailbreak Attacks through Activated Concept Analysis and Manipulation",
      detail: "USENIX Security 2025",
      link: "files/slide-jbshield.pdf"
    }
  ],

  // --- Footer ---
  footerText: "© 2026 Shenyi Zhang. Built with care."
};
