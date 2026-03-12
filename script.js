// ============================================================
// DATASET — Syntax-Based Cloze Test (Passages 1–30)
// ============================================================
const PASSAGES = [
  {
    id: 1,
    topic: "Space Exploration",
    text: "In early 2024, a private spacecraft has [B1] touched down on the moon. The lander, [B2] Odysseus, was developed by a Texas-based company to carry out science experiments. NASA reported that the mission was [B3] because it captured vital environment data. This data helps scientists understand the lunar surface [B4] by orbiting satellites. Improved landing [B5] remains a key goal for future missions seeking to explore the far side of the moon.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Success","(B) Succeed","(C) Successful","(D) Successfully"],
        answer: "D",
        explanation: "Trạng từ (adverb) cần đứng giữa trợ động từ 'has' và động từ chính 'touched'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Name","(B) Namely","(C) Named","(D) Naming"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho danh từ 'lander' — danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Significance","(B) Signify","(C) Significant","(D) Significantly"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'was'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Observe","(B) Observation","(C) Observed","(D) Observing"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'surface'. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Precision","(B) Precise","(C) Precisely","(D) Preciseness"],
        answer: "A",
        explanation: "Danh từ làm trung tâm của cụm danh từ 'landing [Noun]'. (Quy tắc Danh Từ Neo)"
      }
    ]
  },
  {
    id: 2,
    topic: "AI in Education",
    text: "This study investigates an AI platform [B1] to enhance reading skills. Participants were [B2] assigned to groups using biometric feedback mechanisms. Quantitative results showed that the platform was [B3] for reducing learner anxiety. Biometric data, [B4] heart rate variability, provided objective evidence of stress reduction. The system can [B5] adjust difficulty levels based on real-time cognitive load, ensuring that students remain engaged without becoming overwhelmed.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Design","(B) Designer","(C) Designed","(D) Designing"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho danh từ 'platform. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Random","(B) Randomize","(C) Randomly","(D) Randomness"],
        answer: "C",
        explanation: "Trạng từ (adverb) cần đứng giữa trợ động từ 'were' và động từ chính 'assigned'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Effect","(B) Effective","(C) Effectively","(D) Effectiveness"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'was'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Include","(B) Inclusion","(C) Inclusive","(D) Including"],
        answer: "D",
        explanation: "Dạng V-ing dùng làm từ bổ nghĩa kiểu giới từ 'including'. Sau giới từ luôn dùng danh động từ (-ing). (Quy tắc Kích Hoạt Danh Động Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Dynamic","(B) Dynamism","(C) Dynamically","(D) Dynamize"],
        answer: "C",
        explanation: "Trạng từ đứng giữa động từ khiếm khuyết 'can' và động từ chính 'adjust' (Quy tắc Khoảng Trống Modal)"
      }
    ]
  },
  {
    id: 3,
    topic: "Space Exploration",
    text: "Japan's space agency announced that its SLIM spacecraft had [B1] landed on the moon. Although the lander touched down the wrong way up, it remained [B2] to ground control for several months. The data [B3] by the spacecraft provided valuable insights about the touchdown area. One goal was to show [B4] landing technology using new sensors. This mission was [B5] for showing that precise targets can be reached within ten meters.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Success","(B) Succeed","(C) Successful","(D) Successfully"],
        answer: "D",
        explanation: "Trạng từ (adverb) cần đứng giữa trợ động từ 'had' và động từ chính 'landed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Communication","(B) Communicate","(C) Communicative","(D) Communicable"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remained'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Collect","(B) Collection","(C) Collected","(D) Collecting"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'data. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Precision","(B) Precise","(C) Precisely","(D) Preciseness"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'technology'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Note","(B) Notable","(C) Notably","(D) Notation"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'was'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 4,
    topic: "Space Exploration",
    text: "China launched the Chang'e 6 spacecraft, [B1] to the moon's far side. The mission [B2] returned to Earth with rock and soil samples. These samples, [B3] from the lunar surface, are the first ever from that region. Scientists found the collection process to be [B4] despite the technical difficulties of deep space communication. This achievement makes China the first country to bring back lunar material [B5] from the hidden side of the moon.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Head","(B) Heading","(C) Headed","(D) Headily"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'spacecraft. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Triumph","(B) Triumphant","(C) Triumphantly","(D) Triumphal"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa chủ ngữ và động từ 'returned'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Gather","(B) Gathering","(C) Gathered","(D) Gatherer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'samples. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Impression","(B) Impressive","(C) Impressively","(D) Impress"],
        answer: "B",
        explanation: "Tính từ làm bổ ngữ tân ngữ sau 'to be'. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Recover","(B) Recovery","(C) Recovering","(D) Recovered"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'material. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 5,
    topic: "AI in Education",
    text: "Eye-tracking technology offers [B1] insights into reading behavior. Fixation patterns [B2] by the sensors indicate comprehension levels and cognitive processing demands. The platform is [B3] in identifying where learners struggle with complex vocabulary. Research shows that users [B4] using these tools develop better strategies. This approach is [B5] for managing the cognitive load of second language students during complex tasks.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Granularity","(B) Granular","(C) Granularly","(D) Granule"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'insights'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Record","(B) Recording","(C) Recorded","(D) Recorder"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'patterns. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Power","(B) Powerful","(C) Powerfully","(D) Empower"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Active","(B) Actively","(C) Activity","(D) Activate"],
        answer: "B",
        explanation: "Trạng từ đứng trước động từ 'using'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Essential","(B) Essence","(C) Essentially","(D) Essentialism"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 6,
    topic: "Space Exploration",
    text: "Two astronauts were [B1] transported to the space station in June. However, technical issues [B2] during the flight prevented their immediate return. The spacecraft remained [B3] at the station for several months while engineers investigated the problem. NASA officials [B4] monitored the situation to ensure the safety of the crew. The final plan [B5] by the agency involves returning the astronauts on a different vehicle next year.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Safety","(B) Safe","(C) Safely","(D) Safeguard"],
        answer: "C",
        explanation: "Trạng từ (adverb) cần đứng giữa trợ động từ 'were' và động từ chính 'transported'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Identify","(B) Identification","(C) Identifying","(D) Identified"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'issues. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Dock","(B) Docked","(C) Docking","(D) Docker"],
        answer: "B",
        explanation: "Phân từ dùng làm tính từ, đứng sau động từ liên kết 'remained'. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Continuous","(B) Continually","(C) Continuity","(D) Continue"],
        answer: "B",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'officials' và động từ 'monitored'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Approve","(B) Approval","(C) Approving","(D) Approved"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'plan. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 7,
    topic: "AI in Education",
    text: "AI tools boost learner engagement by providing [B1] feedback. Gamified platforms are [B2] because they use reward systems and progress tracking. A student [B3] by points and badges often studies for longer periods. These features [B4] increase motivation in language classrooms. The interface must be [B5] to ensure that users do not feel frustrated during the learning process.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Instant","(B) Instantly","(C) Instance","(D) Instantaneous"],
        answer: "A",
        explanation: "Tính từ bổ nghĩa cho danh từ 'feedback'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Attraction","(B) Attract","(C) Attractive","(D) Attractively"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'are'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Motivate","(B) Motivation","(C) Motivating","(D) Motivated"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'student. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Significant","(B) Signify","(C) Significance","(D) Significantly"],
        answer: "D",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'features' và động từ 'increase'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Intuition","(B) Intuitive","(C) Intuitively","(D) Intuit"],
        answer: "B",
        explanation: "Tính từ đứng sau cụm modal liên kết 'must be'. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 8,
    topic: "Space Exploration",
    text: "The Starship rocket is a [B1] reusable vehicle for space transport. Recent flights have [B2] demonstrated its ability to land and be recovered. The Super Heavy booster, [B3] by a large structure, was secured safely during a test. This technology is [B4] for reducing the cost of exploration. Future missions [B5] by private companies will likely use similar systems to reach distant planets.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Complete","(B) Completion","(C) Completely","(D) Completist"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'reusable'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Success","(B) Succeed","(C) Successful","(D) Successfully"],
        answer: "D",
        explanation: "Trạng từ (adverb) cần đứng giữa trợ động từ 'have' và động từ chính 'demonstrated'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Catch","(B) Catching","(C) Caught","(D) Catcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'booster. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Value","(B) Valuable","(C) Valuably","(D) Valueless"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Conduct","(B) Conducting","(C) Conducted","(D) Conductor"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'missions. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 9,
    topic: "Space Exploration",
    text: "Jupiter's moon Europa is a [B1] candidate for supporting life. Scientists [B2] believe that a large ocean exists beneath its icy surface. The Europa Clipper, [B3] in October, will search for chemical signs of life. Its journey is [B4] because it requires several gravity assists from other planets. Data [B5] by the explorer will help us understand if the moon has the right conditions for life.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Good","(B) Well","(C) Goodness","(D) Better"],
        answer: "A",
        explanation: "Tính từ bổ nghĩa cho danh từ 'candidate'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Strong","(B) Strength","(C) Strongly","(D) Strengthen"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'scientists' và động từ 'believe'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Launch","(B) Launching","(C) Launched","(D) Launcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'Clipper. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Complexity","(B) Complex","(C) Complexly","(D) Complexion"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Provide","(B) Provision","(C) Providing","(D) Provided"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'Data. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 10,
    topic: "AI in Education",
    text: "Cognitive Load Theory explains how learners [B1] process new information. Instructional materials [B2] by teachers should minimize extraneous distractions. The goal is to make learning [B3] for all students regardless of their initial level. An AI system can [B4] adjust content to match individual needs. This method is [B5] for improving reading outcomes in second language education.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Efficient","(B) Efficiency","(C) Efficiently","(D) Efficacious"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'learners' và động từ 'process'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Select","(B) Selection","(C) Selecting","(D) Selected"],
        answer: "D",
        explanation: "Mệnh đề quan hệ rút gọn bị động (V-ed) bổ nghĩa cho 'materials. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Manage","(B) Manager","(C) Manageable","(D) Management"],
        answer: "C",
        explanation: "Tính từ làm bổ ngữ tân ngữ sau 'make + noun'. (Quy tắc Cầu Nối Liên Kết) (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Automation","(B) Automatic","(C) Automatically","(D) Automate"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa modal 'can' và động từ 'adjust'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Benefit","(B) Beneficial","(C) Beneficially","(D) Beneficiary"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 11,
    topic: "Space Exploration",
    text: "In October 2024, the Super Heavy booster, [B1] by a massive structure with metal arms, was secured safely. This achievement follows recent flights [B2] demonstrating the rocket's reusable capabilities. Engineers [B3] the project believe this technology is [B4] for reducing space travel costs. The data [B5] from this flight will help refine future landing maneuvers.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Catch","(B) Catching","(C) Caught","(D) Catcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Success","(B) Succeed","(C) Successful","(D) Successfully"],
        answer: "D",
        explanation: "Trạng từ đứng giữa chủ ngữ 'flights' và phân từ hiện tại 'demonstrating'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Management","(B) Manager","(C) Managing","(D) Managed"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the project' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Essence","(B) Essential","(C) Essentially","(D) Essentialism"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Gather","(B) Gathering","(C) Gathered","(D) Gatherer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'from' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 12,
    topic: "AI in Education",
    text: "A study [B1] biometric feedback investigated the efficacy of an AI reading platform. Participants [B2] into two groups completed standardized proficiency tests. The platform, [B3] specialized sensors, provided real-time data on heart rate variability. Results [B4] by the researchers indicated a moderate reduction in learner anxiety. This system remains [B5] for students who experience high cognitive load during reading tasks.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Use","(B) Useful","(C) Using","(D) Usage"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'biometric feedback' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Divide","(B) Division","(C) Divided","(D) Dividing"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'into' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Incorporate","(B) Incorporation","(C) Incorporating","(D) Incorporated"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'sensors' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Analyze","(B) Analysis","(C) Analyzed","(D) Analyzing"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Benefit","(B) Beneficial","(C) Beneficially","(D) Beneficiary"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remains'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 13,
    topic: "Space Exploration",
    text: "The Chang'e 6 spacecraft, [B1] back rock and soil samples, returned from the moon's far side in June. These materials, [B2] from the lunar surface, are the first ever from that region. Scientists [B3] the mission reported that the spacecraft performed [B4] during the descent. The successful recovery makes China the first country [B5] such rare geological material from the hidden lunar side.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Carry","(B) Carrier","(C) Carrying","(D) Carried"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'samples' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Collect","(B) Collection","(C) Collected","(D) Collecting"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'from' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Observe","(B) Observation","(C) Observing","(D) Observed"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the mission' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Perfection","(B) Perfect","(C) Perfectly","(D) Perfected"],
        answer: "C",
        explanation: "Trạng từ đứng sau động từ 'performed' để bổ nghĩa cách thức. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Secure","(B) Securing","(C) Secured","(D) Securely"],
        answer: "B",
        explanation: "Phân từ hiện tại sau 'country' trong cấu trúc kiểu vô định từ. (Quy tắc Ghost Relative Chủ Động)"
      }
    ]
  },
  {
    id: 14,
    topic: "Space Exploration",
    text: "The Hera spacecraft, [B1] by the European Space Agency, is on its way to an asteroid system. This mission, [B2] Dimorphos, aims to examine the site of a previous NASA collision. Data [B3] by the probe will help develop planetary defense plans. Scientists [B4] this data hope to understand how the strike affected the asteroid's orbit. The journey is [B5] to take approximately two years.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Launch","(B) Launching","(C) Launched","(D) Launcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Target","(B) Targeting","(C) Targeted","(D) Targeter"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'Dimorphos' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Capture","(B) Capturing","(C) Captured","(D) Capturer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Evaluate","(B) Evaluation","(C) Evaluating","(D) Evaluated"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'this data' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Expectation","(B) Expect","(C) Expected","(D) Expectedly"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 15,
    topic: "AI in Education",
    text: "Instructional materials [B1] for EFL students should minimize extraneous distractions. A platform [B2] AI algorithms can dynamically adjust text complexity. Teachers [B3] these tools find that student motivation increases [B4]. This approach is [B5] for managing the cognitive load of learners who struggle with complex syntactic structures.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Design","(B) Designing","(C) Designed","(D) Designer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'for' → cần V-ed. Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Employ","(B) Employing","(C) Employed","(D) Employment"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'AI algorithms' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Adoption","(B) Adoptive","(C) Adopting","(D) Adopted"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these tools' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Significance","(B) Signify","(C) Significant","(D) Significantly"],
        answer: "D",
        explanation: "Trạng từ bổ nghĩa cho động từ 'increases'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Value","(B) Valuable","(C) Valuably","(D) Valueless"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 16,
    topic: "Space Exploration",
    text: "The Europa Clipper, [B1] in October, is designed to search for life on Jupiter's moon. Scientists [B2] the project believe a large ocean exists beneath the moon's icy crust. The spacecraft, [B3] gravity assists from Mars and Earth, will increase its momentum. Missions [B4] such complex maneuvers are [B5] for modern space exploration.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Launch","(B) Launching","(C) Launched","(D) Launcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Lead","(B) Leading","(C) Led","(D) Leader"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the project' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Use","(B) Usefully","(C) Using","(D) Used"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'gravity assists' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Require","(B) Requiring","(C) Required","(D) Requirement"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'maneuvers' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Necessity","(B) Necessary","(C) Necessarily","(D) Necessitate"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'are'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 17,
    topic: "AI in Education",
    text: "Eye-tracking technology, [B1] fixation patterns, provides granular insights into reading behavior. Patterns [B2] by the system reveal specific areas where learners struggle. An AI platform [B3] this information can provide instant scaffolding. Feedback [B4] in this manner remains [B5] to learners at the B1-B2 level.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Measure","(B) Measurement","(C) Measuring","(D) Measured"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'fixation patterns' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Record","(B) Recording","(C) Recorded","(D) Recorder"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Process","(B) Processing","(C) Processed","(D) Processor"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'this information' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Deliver","(B) Delivering","(C) Delivered","(D) Deliverer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Access","(B) Accessible","(C) Accessibly","(D) Accession"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remains'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 18,
    topic: "Natural Disasters",
    text: "The 2004 Indian Ocean tsunami, [B1] by an undersea earthquake, brought the phenomenon to global attention. This disaster, [B2] millions of lives across several countries, led to improved warning systems. Scientists [B3] the earthquake found that it was [B4] powerful. Research [B5] on this event continues to provide vital safety information for coastal communities.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Cause","(B) Causing","(C) Caused","(D) Causation"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Affect","(B) Affecting","(C) Affected","(D) Affection"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'millions of lives' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Study","(B) Studying","(C) Studied","(D) Studious"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the earthquake' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Extreme","(B) Extremity","(C) Extremely","(D) Extremist"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'powerful'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Conduct","(B) Conducting","(C) Conducted","(D) Conductor"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'on' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 19,
    topic: "History & Culture",
    text: "The Eiffel Tower, [B1] for the 1889 World's Fair, was originally intended to be temporary. The structure, [B2] millions of visitors every year, is now a global icon. Engineers [B3] the tower's history note that its design was [B4] controversial at the time. Maintenance [B5] by specialized teams ensures the tower remains safe for the public.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Build","(B) Building","(C) Built","(D) Builder"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'for' → cần V-ed. Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Attract","(B) Attracting","(C) Attracted","(D) Attraction"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'millions of visitors' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Review","(B) Reviewing","(C) Reviewed","(D) Reviewer"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the tower's history' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) High","(B) Height","(C) Highly","(D) Highlight"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'controversial'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Perform","(B) Performing","(C) Performed","(D) Performer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 20,
    topic: "Space Exploration",
    text: "Astronauts [B1] at the space station faced an extended stay due to technical issues. The spacecraft [B2] their arrival experienced problems with its return system. NASA officials [B3] the situation decided to delay the trip until next year. The crew, [B4] with daily tasks on the ISS, remains [B5] despite the change in plans.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Station","(B) Stationing","(C) Stationed","(D) Stationary"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'at' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Follow","(B) Following","(C) Followed","(D) Follower"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'their arrival' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Evaluate","(B) Evaluating","(C) Evaluated","(D) Evaluator"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the situation' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Assist","(B) Assisting","(C) Assisted","(D) Assistance"],
        answer: "B",
        explanation: "Reduced Relative (Active): Noun + [Blank] + with requires V-ing. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Positive","(B) Positivity","(C) Positively","(D) Positivism"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remains'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 21,
    topic: "Space Exploration",
    text: "NASA's Europa Clipper mission [B1] to be one of the most ambitious searches for life. While Europa [B2] appears to be just an icy moon, scientists believe it hides a vast ocean. The spacecraft [B3] must travel for years before reaching its target. During the flight, the mission's status will [B4] remain [B5] to ground control teams. This journey is essential for understanding if the moon has the right conditions to support life.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Seem","(B) Seeming","(C) Seems","(D) Seemly"],
        answer: "C",
        explanation: "Verb (Main): Subject 'NASA's Europa Clipper mission' requires a finite verb."
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Simple","(B) Simply","(C) Simplicity","(D) Simplification"],
        answer: "B",
        explanation: "Adverb: Placed before the linking verb 'appears' to modify the whole clause. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Necessitate","(B) Necessary","(C) Necessarily","(D) Necessity"],
        answer: "C",
        explanation: "Adverb: Placed between subject and modal verb 'must.' (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Constant","(B) Constantly","(C) Constancy","(D) Constantness"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'will' và động từ liên kết 'remain'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Visibility","(B) Visible","(C) Visibly","(D) Visualize"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remain'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 22,
    topic: "Space Exploration",
    text: "The Boeing Starliner spacecraft [B1] remained docked at the ISS for several months. NASA officials [B2] became [B3] that technical issues with the propulsion system were too severe for a crewed return. Engineers [B4] could [B5] identify the cause of the leaks while the vehicle was in orbit. Consequently, the astronauts must wait for a SpaceX vehicle to bring them home next year.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Original","(B) Originally","(C) Origin","(D) Originate"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'remained'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Quick","(B) Quickly","(C) Quickness","(D) Quicken"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'became'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Awareness","(B) Aware","(C) Awaring","(D) Awarely"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'became'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Hard","(B) Hardly","(C) Hardness","(D) Harden"],
        answer: "B",
        explanation: "Adverb: Placed between subject and modal verb 'could.' (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Successful","(B) Successfully","(C) Success","(D) Succeed"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'could' và động từ chính 'identify'. (Quy tắc Khoảng Trống Modal)"
      }
    ]
  },
  {
    id: 23,
    topic: "Space Exploration",
    text: "SpaceX's Starship system is a vehicle [B1] designed for complete reusability. Recent tests [B2] appear [B3] to the company's long-term goals for Mars exploration. The Super Heavy booster [B4] can [B5] return to the launch pad after delivering its payload. This capability makes space travel more affordable by reducing the need for expensive new hardware for every single flight.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Specific","(B) Specifically","(C) Specification","(D) Specifying"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho phân từ quá khứ 'designed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Actuality","(B) Actual","(C) Actually","(D) Actualize"],
        answer: "C",
        explanation: "Trạng từ đứng giữa chủ ngữ 'tests' và động từ 'appear'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Encouragement","(B) Encourage","(C) Encouraging","(D) Encouragingly"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'appear'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Now","(B) New","(C) Newly","(D) Newness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa chủ ngữ và động từ khiếm khuyết 'can'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Safe","(B) Safely","(C) Safety","(D) Safeguard"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'can' và động từ chính 'return'. (Quy tắc Khoảng Trống Modal)"
      }
    ]
  },
  {
    id: 24,
    topic: "AI in Education",
    text: "An AI-enhanced reading platform [B1] becomes [B2] for students who struggle with high cognitive load. The system [B3] will [B4] adjust text difficulty based on biometric data. This approach [B5] seems effective because it prevents learners from feeling overwhelmed by complex vocabulary. By managing the mental effort required, the platform allows students to focus on building better reading strategies.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Increase","(B) Increasing","(C) Increasingly","(D) Increased"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ hoặc động từ liên kết phía sau. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Value","(B) Valuable","(C) Valuably","(D) Valuation"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'becomes'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Automatic","(B) Automatically","(C) Automation","(D) Automate"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'system' và modal 'will'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Dynamic","(B) Dynamically","(C) Dynamism","(D) Dynamize"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'will' và động từ chính 'adjust'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Note","(B) Notable","(C) Notably","(D) Notation"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'seems'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 25,
    topic: "AI in Education",
    text: "Biometric feedback [B1] provides real-time data on a learner's physiological state. Heart rate variability (HRV) [B2] can [B3] indicate when a student is experiencing stress. If a student's HRV [B4] remains [B5], it suggests they are in a state of relaxed focus. This objective evidence helps researchers understand the dynamic interaction between the learner and the digital material.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Objective","(B) Objectively","(C) Objectify","(D) Objectivity"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho động từ chính 'provides'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Reliability","(B) Reliable","(C) Reliably","(D) Reliance"],
        answer: "C",
        explanation: "Trạng từ đứng giữa chủ ngữ 'HRV' và modal 'can'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Accurate","(B) Accurately","(C) Accuracy","(D) Accurateness"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'can' và động từ chính 'indicate'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Stability","(B) Stabilize","(C) Stable","(D) Stably"],
        answer: "D",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'remains'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) High","(B) Highly","(C) Height","(D) Heighten"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remains'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 26,
    topic: "AI in Education",
    text: "Cognitive Load Theory suggests that learning [B1] becomes [B2] when extraneous distractions are minimized. Instructional materials [B3] should [B4] present information in a clear and organized way. If the interface [B5] appears cluttered, the learner's brain may struggle to process the essential content. AI tools can help solve this problem by tailoring the presentation to match individual proficiency.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Efficiency","(B) Efficient","(C) Efficiently","(D) Efficacy"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'becomes'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Improvement","(B) Improve","(C) Improved","(D) Improvisation"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'becomes'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Ideal","(B) Ideally","(C) Idealist","(D) Idealize"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'materials' và modal 'should'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Logic","(B) Logical","(C) Logically","(D) Logician"],
        answer: "C",
        explanation: "Trạng từ đứng giữa modal 'should' và động từ chính 'present'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Excessive","(B) Excessively","(C) Excess","(D) Exceed"],
        answer: "B",
        explanation: "Phân từ dùng làm tính từ, đứng sau động từ liên kết 'appears'. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 27,
    topic: "Space Exploration",
    text: "The Hera spacecraft is [B1] headed to an asteroid system to examine the site of a previous collision. This mission [B2] will [B3] provide data needed to develop planetary defense plans. The results [B4] appear [B5] for future safety because they show if we can change the orbit of space rocks. Scientists believe that early detection and action are the best ways to protect Earth.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Current","(B) Currently","(C) Currency","(D) Curricular"],
        answer: "B",
        explanation: "Adverb: Placed between linking verb 'is' and past participle 'headed.' (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Potential","(B) Potentially","(C) Potency","(D) Potentiality"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'mission' và modal 'will'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Vital","(B) Vitally","(C) Vitality","(D) Vitalize"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'will' và động từ chính 'provide'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Significance","(B) Significant","(C) Significantly","(D) Signify"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'appear'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Essential","(B) Essence","(C) Essentially","(D) Essentialism"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'appear'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 28,
    topic: "AI in Education",
    text: "The Smart Sparrow platform [B1] became [B2] for its ability to integrate eye-tracking technology. The system [B3] can [B4] detect where a student is looking on the screen. If the gaze [B5] remains fixed on a single word, the AI provides a brief explanation or a simpler synonym to aid comprehension.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Note","(B) Notable","(C) Notably","(D) Notability"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'became'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Recognition","(B) Recognize","(C) Recognized","(D) Recognizable"],
        answer: "D",
        explanation: "Phân từ dùng làm tính từ, đứng sau động từ liên kết 'became'. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Precision","(B) Precise","(C) Precisely","(D) Preciseness"],
        answer: "C",
        explanation: "Trạng từ đứng giữa chủ ngữ 'system' và modal 'can'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Instant","(B) Instantly","(C) Instance","(D) Instantaneous"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'can' và động từ chính 'detect'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Durability","(B) Durable","(C) Durably","(D) Duration"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remains'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 29,
    topic: "AI in Education",
    text: "AI-powered chatbots have [B1] become [B2] for practicing speaking and listening skills. These agents [B3] can [B4] simulate realistic dialogues in low-stress environments. The experience [B5] appears helpful for building confidence before students engage in real-life conversations. By providing instant feedback, these tools help learners improve their pronunciation and fluency.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Rapid","(B) Rapidly","(C) Rapidity","(D) Rapidness"],
        answer: "B",
        explanation: "Trạng từ đứng giữa trợ động từ 'have' và động từ chính 'become'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Popularity","(B) Popularize","(C) Popular","(D) Popularly"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'become'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Effective","(B) Effectively","(C) Effect","(D) Effectiveness"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'agents' và modal 'can'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Realistic","(B) Realistically","(C) Reality","(D) Realize"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'can' và động từ chính 'simulate'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Sincere","(B) Sincerely","(C) Sincerity","(D) Sincereness"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'appears'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 30,
    topic: "AI in Education",
    text: "Eye-tracking metrics like fixation durations [B1] remain [B2] indicators of cognitive processing. Researchers [B3] should [B4] analyze these patterns to identify where learners face difficulties. If the data [B5] appears inconsistent, it may be due to poor calibration of the sensors. Ensuring high accuracy is vital for drawing meaningful conclusions from biometric studies.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Reliable","(B) Reliably","(C) Reliability","(D) Reliance"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho động từ liên kết 'remain'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Use","(B) Useful","(C) Usefully","(D) Usage"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remain'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Care","(B) Careful","(C) Carefully","(D) Careless"],
        answer: "C",
        explanation: "Trạng từ đứng giữa chủ ngữ 'researchers' và modal 'should'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Systematic","(B) Systematically","(C) System","(D) Systematize"],
        answer: "B",
        explanation: "Trạng từ đứng giữa modal 'should' và động từ chính 'analyze'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Sudden","(B) Suddenly","(C) Suddenness","(D) Suddening"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'appears'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  // ── PASSAGES 31–50 ─────────────────────────────────────────
  {
    id: 31,
    topic: "AI in Education — Mixed Methods",
    text: "The research on AI-enhanced reading platforms employed a mixed-methods approach. This involved both [B1] analyses of comprehension scores and [B2] exploration through focus group discussions. Quantitative results revealed that the platform was not only [B3] for improving skills but also [B4] for reducing learner anxiety. The study highlights the potential of providing a [B5] adaptive learning environment to optimize student performance and engagement.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Quantify","(B) Quantitative","(C) Quantitatively","(D) Quantification"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'analyses'. Cấu trúc song hành: 'both [Adj] analyses and [Adj] exploration'. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Quality","(B) Qualify","(C) Qualitative","(D) Qualitatively"],
        answer: "C",
        explanation: "Tính từ bổ nghĩa cho danh từ 'exploration'. Cấu trúc song hành yêu cầu cùng dạng với Chỗ trống 1. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Effect","(B) Effective","(C) Effectively","(D) Effectiveness"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'was'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Power","(B) Powerful","(C) Powerfully","(D) Empower"],
        answer: "B",
        explanation: "Tính từ đứng sau động từ liên kết 'was' (ẩn đi). Cấu trúc song hành với Chỗ trống 3. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Person","(B) Personal","(C) Personalize","(D) Personalized"],
        answer: "D",
        explanation: "Past participle used as adjective to modify 'adaptive learning environment.' Reduced relative: 'an environment [that is] personalized.' (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 32,
    topic: "Space Exploration — SLIM Mission",
    text: "Japan's space agency, JAXA, celebrated a major milestone when its SLIM spacecraft landed on the moon. One purpose of this mission was to show a new [B1] landing technology. Although the lander experienced some [B2] and [B3] problems, it successfully collected data. The experiment was successful because the craft was able to land within a [B4] small area. Scientists hope to improve future mission [B5] and safety by analyzing the touchdown data.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Precision","(B) Precise","(C) Precisely","(D) Preciseness"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'landing technology'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Communicate","(B) Communication","(C) Communicative","(D) Communicable"],
        answer: "B",
        explanation: "Danh từ cần thiết trong cấu trúc song hành 'some [Noun] and [Noun] problems'. (Quy tắc Song Hành)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Power","(B) Powerful","(C) Powerfully","(D) Empower"],
        answer: "A",
        explanation: "Danh từ song hành với Chỗ trống 2: 'some [communication] and [power] problems'. (Quy tắc Song Hành)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Note","(B) Notable","(C) Notably","(D) Notation"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'small'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Precise","(B) Precision","(C) Precisely","(D) Preciseness"],
        answer: "B",
        explanation: "Danh từ trong cụm danh từ song hành 'mission [precision] and safety'. (Quy tắc Song Hành)"
      }
    ]
  },
  {
    id: 33,
    topic: "Space Exploration — Planetary Defense",
    text: "NASA's DART mission was a [B1] achievement in planetary defense. The spacecraft was not only [B2] crashed into an asteroid but also [B3] tracked by ground telescopes. Scientists [B4] the impact found that it was [B5] successful in changing the orbit of Dimorphos. This mission proved that a kinetic impactor can alter the path of a space rock.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) History","(B) Historical","(C) Historically","(D) Historicize"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'achievement'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Intent","(B) Intentional","(C) Intentionally","(D) Intention"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'was' và phân từ 'crashed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Close","(B) Closely","(C) Closeness","(D) Closer"],
        answer: "B",
        explanation: "Trạng từ đứng giữa 'also' và phân từ 'tracked'. Song hành với Chỗ trống 2. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Analyze","(B) Analysis","(C) Analyzing","(D) Analyzed"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the impact' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Remark","(B) Remarkable","(C) Remarkably","(D) Remarkableness"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'successful'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 34,
    topic: "AI in Education — Gamification",
    text: "Gamification strategies [B1] used in language classrooms have shown [B2] results. A platform [B3] reward mechanics can [B4] boost the motivation of even reluctant learners. Teachers [B5] these platforms report that students become more willing to attempt challenging tasks. This suggests that game design principles are transferable to formal academic settings.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Wide","(B) Widely","(C) Width","(D) Widen"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'strategies' và phân từ 'used'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Promise","(B) Promising","(C) Promised","(D) Promisingly"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'results'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Incorporate","(B) Incorporation","(C) Incorporating","(D) Incorporated"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'reward mechanics' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Significant","(B) Significance","(C) Significantly","(D) Signify"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'boost'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Implement","(B) Implementing","(C) Implemented","(D) Implementation"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these platforms' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      }
    ]
  },
  {
    id: 35,
    topic: "Space Exploration — Mars Mission",
    text: "NASA's Perseverance rover has [B1] collected rock samples on the surface of Mars. The samples, [B2] in sealed tubes, await a future retrieval mission. Scientists [B3] the data believe Mars was once [B4] warmer and wetter than it is today. The rover is [B5] for determining if microbial life ever existed on the red planet.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) System","(B) Systematic","(C) Systematically","(D) Systematize"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'has' và phân từ 'collected'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Store","(B) Storing","(C) Stored","(D) Storage"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Analyze","(B) Analysis","(C) Analyzing","(D) Analyzed"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'the data' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Consider","(B) Considerable","(C) Considerably","(D) Consideration"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'warmer'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Critic","(B) Critical","(C) Critically","(D) Criticize"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 36,
    topic: "AI in Education — Adaptive Systems",
    text: "An adaptive learning system [B1] monitors a student's performance can [B2] identify knowledge gaps. The content [B3] by the algorithm is [B4] tailored to individual needs. Teachers [B5] find that such systems reduce the time needed to diagnose learning difficulties. This allows educators to focus on targeted instruction rather than general review.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Continuous","(B) Continually","(C) Continuity","(D) Continue"],
        answer: "B",
        explanation: "Trạng từ đứng giữa chủ ngữ 'system' và động từ 'monitors'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Accurate","(B) Accuracy","(C) Accurately","(D) Accurateness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'identify'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Select","(B) Selecting","(C) Selected","(D) Selection"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Precise","(B) Precision","(C) Precisely","(D) Preciseness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'is' và phân từ 'tailored'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Consistent","(B) Consistently","(C) Consistency","(D) Consistentize"],
        answer: "B",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'Teachers' và động từ 'find'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 37,
    topic: "Space Exploration — James Webb Telescope",
    text: "The James Webb Space Telescope has [B1] transformed our understanding of the early universe. Images [B2] by the telescope reveal galaxies [B3] billions of light-years away. Scientists [B4] these images are [B5] optimistic that we will soon detect signs of atmospheres around distant planets. The telescope's infrared capability makes it uniquely suited for this purpose.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Fundamental","(B) Fundament","(C) Fundamentally","(D) Fundamentalize"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'has' và phân từ 'transformed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Capture","(B) Capturing","(C) Captured","(D) Capturer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Form","(B) Forming","(C) Formed","(D) Formation"],
        answer: "B",
        explanation: "Reduced Relative (Active): Noun + [Blank] + Object/adverb phrase (billions of light-years away) requires V-ing. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Study","(B) Studying","(C) Studied","(D) Studious"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these images' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Grow","(B) Growing","(C) Grown","(D) Growingly"],
        answer: "B",
        explanation: "Adverb (present participle used adverbially) modifying the adjective 'optimistic.' (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 38,
    topic: "AI in Education — Feedback Systems",
    text: "Automated feedback systems have [B1] changed the way students receive corrections. Errors [B2] by the AI are [B3] explained using plain language. Students [B4] these corrections feel [B5] confident about revising their work. This approach reduces the dependency on teachers for immediate error correction, freeing instructors to focus on higher-order skills.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Drama","(B) Dramatic","(C) Dramatically","(D) Dramatize"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'have' và phân từ 'changed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Detect","(B) Detecting","(C) Detected","(D) Detector"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Clear","(B) Clearance","(C) Clearly","(D) Clarity"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'are' và phân từ 'explained'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Receive","(B) Receiving","(C) Received","(D) Reception"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these corrections' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) More","(B) Most","(C) Much","(D) Many"],
        answer: "A",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'confident' — so sánh hơn. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 39,
    topic: "Space Exploration — Artemis Program",
    text: "NASA's Artemis program is [B1] designed to return humans to the moon. Astronauts [B2] for this mission will undergo [B3] rigorous training. The lunar Gateway, a space station [B4] in orbit around the moon, will serve as a staging point. This infrastructure is [B5] for supporting long-duration missions to the lunar surface and eventually to Mars.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Specific","(B) Specifier","(C) Specifically","(D) Specification"],
        answer: "C",
        explanation: "Trạng từ đứng giữa động từ liên kết 'is' và phân từ quá khứ 'designed'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Select","(B) Selecting","(C) Selected","(D) Selection"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'for' → cần V-ed. Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Exception","(B) Exceptional","(C) Exceptionally","(D) Except"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'rigorous'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Position","(B) Positioning","(C) Positioned","(D) Positional"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Vital","(B) Vitality","(C) Vitalize","(D) Vitally"],
        answer: "A",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'is'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      }
    ]
  },
  {
    id: 40,
    topic: "AI in Education — Language Assessment",
    text: "AI-powered writing assessment tools have [B1] reduced the burden on teachers during high-stakes examinations. Essays [B2] by the system receive [B3] detailed feedback within seconds. Students [B4] automated scores tend to perform [B5] on subsequent writing tasks. This suggests that machine-generated feedback can be as effective as teacher feedback when it is specific and timely.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Notice","(B) Notable","(C) Noticeably","(D) Noticeableness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'have' và phân từ 'reduced'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Score","(B) Scoring","(C) Scored","(D) Scorer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Instant","(B) Instantaneous","(C) Instance","(D) Instantly"],
        answer: "A",
        explanation: "Tính từ bổ nghĩa cho danh từ 'feedback'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Review","(B) Reviewing","(C) Reviewed","(D) Reviewer"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'automated scores' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Significant","(B) Signify","(C) Significance","(D) Significantly"],
        answer: "D",
        explanation: "Trạng từ bổ nghĩa cho động từ 'perform'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 41,
    topic: "Space Exploration — Black Holes",
    text: "The first image of a black hole, [B1] by the Event Horizon Telescope, was released in 2019. Scientists [B2] this project spent years [B3] vast amounts of data from observatories worldwide. The image remained [B4] despite its low resolution because it confirmed Einstein's theory. Research [B5] on black holes continues to challenge our understanding of space and time.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Capture","(B) Capturing","(C) Captured","(D) Capturer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Lead","(B) Leading","(C) Led","(D) Leader"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'this project' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Process","(B) Processing","(C) Processed","(D) Processor"],
        answer: "B",
        explanation: "Danh động từ (-ing) sau giới từ/cụm thời gian 'spent ... [processing]'. Sau giới từ luôn dùng V-ing, không dùng động từ nguyên thể. (Quy tắc Kích Hoạt Danh Động Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Impress","(B) Impression","(C) Impressive","(D) Impressively"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'remained'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Base","(B) Based","(C) Basing","(D) Basic"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'on' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 42,
    topic: "AI in Education — Reading Comprehension",
    text: "Reading comprehension is a [B1] complex skill that involves multiple cognitive processes. AI platforms [B2] NLP technology can [B3] parse a text and generate questions [B4] its difficulty level. Learners [B5] these platforms report gains in both reading speed and accuracy. The ability to instantly generate targeted questions makes AI an indispensable tool for modern reading instruction.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Remark","(B) Remarkable","(C) Remarkably","(D) Remarkableness"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'complex'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Employ","(B) Employing","(C) Employed","(D) Employment"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'NLP technology' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Efficient","(B) Efficiency","(C) Efficiently","(D) Efficacious"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'parse'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Match","(B) Matching","(C) Matched","(D) Matcher"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'its difficulty level' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Use","(B) Using","(C) Used","(D) Useful"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these platforms' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      }
    ]
  },
  {
    id: 43,
    topic: "Space Exploration — Solar Energy",
    text: "Solar panels [B1] on the International Space Station provide a [B2] supply of electricity. Engineers [B3] these systems must [B4] monitor power output to avoid failures. The energy [B5] by the panels is used to sustain life support systems, scientific instruments, and communication equipment aboard the station.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Install","(B) Installing","(C) Installed","(D) Installer"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'on' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Reliability","(B) Reliable","(C) Reliably","(D) Reliance"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'supply'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Maintain","(B) Maintaining","(C) Maintained","(D) Maintenance"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these systems' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Constant","(B) Constantly","(C) Constancy","(D) Constantness"],
        answer: "B",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'must' và động từ chính 'monitor'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Generate","(B) Generating","(C) Generated","(D) Generator"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      }
    ]
  },
  {
    id: 44,
    topic: "AI in Education — Vocabulary Acquisition",
    text: "Vocabulary acquisition remains a [B1] challenge for EFL learners at all proficiency levels. AI tools [B2] spaced repetition algorithms can [B3] present new words at the optimal moment for retention. Learners [B4] these tools tend to retain vocabulary [B5] longer than those using traditional flashcard methods. The personalized scheduling of review sessions is the key advantage of AI-based vocabulary systems.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Persist","(B) Persistent","(C) Persistently","(D) Persistence"],
        answer: "B",
        explanation: "Tính từ bổ nghĩa cho danh từ 'challenge'. Kiểm tra: trước chỗ trống có mạo từ/từ hạn định không? Sau chỗ trống là danh từ? → Cần tính từ. (Quy tắc Danh Từ Neo)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Employ","(B) Employing","(C) Employed","(D) Employment"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'spaced repetition algorithms' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Precise","(B) Precision","(C) Precisely","(D) Preciseness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'present'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Train","(B) Training","(C) Trained","(D) Trainer"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these tools' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Consider","(B) Considerable","(C) Considerably","(D) Consideration"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho trạng từ 'longer'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 45,
    topic: "Space Exploration — Exoplanets",
    text: "The Kepler Space Telescope [B1] identified thousands of exoplanets during its mission. Planets [B2] in the habitable zone of their star are [B3] interesting to astrobiologists. Scientists [B4] these worlds must [B5] consider the presence of liquid water before declaring a planet potentially habitable. The search for Earth-like exoplanets remains one of the most exciting frontiers in modern astronomy.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Success","(B) Succeed","(C) Successful","(D) Successfully"],
        answer: "D",
        explanation: "Trạng từ cần đứng giữa chủ ngữ 'Kepler Space Telescope' và động từ 'identified'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Locate","(B) Locating","(C) Located","(D) Location"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Particular","(B) Particularity","(C) Particularly","(D) Particularize"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'interesting'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Investigate","(B) Investigating","(C) Investigated","(D) Investigation"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these worlds' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Care","(B) Careful","(C) Carefulness","(D) Carefully"],
        answer: "D",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'must' và động từ chính 'consider'. (Quy tắc Khoảng Trống Modal)"
      }
    ]
  },
  {
    id: 46,
    topic: "AI in Education — Pronunciation",
    text: "AI-powered pronunciation trainers have [B1] helped non-native speakers improve their spoken English. Feedback [B2] by the system highlights [B3] specific phonemes that cause difficulty. Learners [B4] these tools can [B5] compare their pronunciation to a native speaker model in real time. This immediate comparison accelerates the correction of fossilized pronunciation errors.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Immense","(B) Immensity","(C) Immensely","(D) Immenseness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'have' và phân từ 'helped'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Generate","(B) Generating","(C) Generated","(D) Generator"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Precise","(B) Precision","(C) Precisely","(D) Preciseness"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'specific'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Use","(B) Using","(C) Used","(D) Useful"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these tools' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Direct","(B) Direction","(C) Directly","(D) Directness"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'compare'. (Quy tắc Khoảng Trống Modal)"
      }
    ]
  },
  {
    id: 47,
    topic: "Space Exploration — Voyager Probes",
    text: "The Voyager probes, [B1] in 1977, have now entered interstellar space. Data [B2] by these spacecraft remains [B3] valuable despite the probes' age. Scientists [B4] this mission are [B5] proud of the achievement, noting that Voyager 1 is the most distant human-made object in existence. The probes continue to transmit signals, though the signal strength grows weaker each year.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Launch","(B) Launching","(C) Launched","(D) Launcher"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'in' → cần V-ed. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Transmit","(B) Transmitting","(C) Transmitted","(D) Transmitter"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Surprise","(B) Surprisingly","(C) Surprised","(D) Surprising"],
        answer: "B",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'valuable'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Chronicle","(B) Chronicling","(C) Chronicled","(D) Chronicle"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'this mission' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Deep","(B) Depth","(C) Deeply","(D) Deepen"],
        answer: "C",
        explanation: "Trạng từ bổ nghĩa cho tính từ 'proud'. (Quy tắc Khoảng Trống Trạng Từ)"
      }
    ]
  },
  {
    id: 48,
    topic: "AI in Education — Teacher Support",
    text: "AI tools [B1] supporting teachers have become [B2] in modern classrooms. A platform [B3] lesson planning features can [B4] generate differentiated materials for learners at different levels. Teachers [B5] such tools report that they spend less time on administrative tasks and more time on direct instruction. This reallocation of effort leads to better student outcomes overall.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Specific","(B) Specifics","(C) Specifically","(D) Specifier"],
        answer: "C",
        explanation: "Trạng từ đứng giữa chủ ngữ 'tools' và phân từ 'supporting'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Everywhere","(B) Ubiquity","(C) Ubiquitous","(D) Ubiquitously"],
        answer: "C",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'become'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Offer","(B) Offering","(C) Offered","(D) Offerer"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'lesson planning features' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Instant","(B) Instance","(C) Instantly","(D) Instantaneous"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'generate'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Adopt","(B) Adopting","(C) Adopted","(D) Adoption"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'such tools' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      }
    ]
  },
  {
    id: 49,
    topic: "Space Exploration — Climate Satellites",
    text: "Earth observation satellites [B1] in low orbit can [B2] monitor changes in sea level, ice coverage, and vegetation. Data [B3] by these instruments has [B4] improved our ability to predict extreme weather events. Scientists [B5] climate models rely on satellite data to increase the accuracy of long-range forecasts. Without this continuous monitoring, our understanding of climate change would be significantly limited.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Orbit","(B) Orbiting","(C) Orbited","(D) Orbital"],
        answer: "B",
        explanation: "Reduced Relative (Active): Noun + [Blank] + adverb phrase (in low orbit) requires V-ing — active sense, the satellites orbit. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Continuous","(B) Continuity","(C) Continuously","(D) Continue"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'can' và động từ chính 'monitor'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Collect","(B) Collecting","(C) Collected","(D) Collection"],
        answer: "C",
        explanation: "Mệnh đề quan hệ rút gọn (bị động): Danh từ + [Chỗ trống] + 'by' → cần V-ed (phân từ quá khứ). Danh từ nhận hành động. (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Drama","(B) Dramatic","(C) Dramatically","(D) Dramatize"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa trợ động từ 'has' và phân từ 'improved'. (Quy tắc Khoảng Trống Trạng Từ)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Build","(B) Building","(C) Built","(D) Builder"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'climate models' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      }
    ]
  },
  {
    id: 50,
    topic: "AI in Education — Future Directions",
    text: "The future of AI in education appears [B1]. Technologies [B2] today will [B3] be replaced by more advanced systems within a decade. Educators [B4] these tools must [B5] ensure that learners develop critical thinking skills alongside technological competence. The most effective AI-enhanced classrooms will be those where technology supports, rather than replaces, the irreplaceable role of the human teacher.",
    questions: [
      {
        blank: "B1", label: "Blank 1",
        options: ["(A) Promise","(B) Promising","(C) Promised","(D) Promisingly"],
        answer: "B",
        explanation: "Tính từ (adjective) đứng sau động từ liên kết 'appears'. Động từ liên kết = is/was/remain/become/appear → sau đó cần tính từ. (Quy tắc Cầu Nối Liên Kết)"
      },
      {
        blank: "B2", label: "Blank 2",
        options: ["(A) Use","(B) Using","(C) Used","(D) Useful"],
        answer: "C",
        explanation: "Reduced Relative (Passive): Noun + [Blank] + (time adverb 'today') implies passive — 'technologies [that are] used today.' (Quy tắc Ghost Relative Bị Động)"
      },
      {
        blank: "B3", label: "Blank 3",
        options: ["(A) Event","(B) Eventual","(C) Eventually","(D) Eventuality"],
        answer: "C",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'will' và động từ chính 'be'. (Quy tắc Khoảng Trống Modal)"
      },
      {
        blank: "B4", label: "Blank 4",
        options: ["(A) Implement","(B) Implementing","(C) Implemented","(D) Implementation"],
        answer: "B",
        explanation: "Mệnh đề quan hệ rút gọn (chủ động): Danh từ + [Chỗ trống] + tân ngữ 'these tools' → cần V-ing. Danh từ thực hiện hành động. (Quy tắc Ghost Relative Chủ Động)"
      },
      {
        blank: "B5", label: "Blank 5",
        options: ["(A) Careful","(B) Careless","(C) Care","(D) Carefully"],
        answer: "D",
        explanation: "Trạng từ cần đứng giữa động từ khiếm khuyết 'must' và động từ chính 'ensure'. (Quy tắc Khoảng Trống Modal)"
      }
    ]
  }
];

// ============================================================
// QUY TẮC NGỮ PHÁP — SYNTAX RULES (TIẾNG VIỆT)
// ============================================================
const RULES = [
  {
    tag: "Quy Tắc 1",
    name: "Khoảng Trống Trạng Từ",
    pattern: "Trợ động từ / Modal + [BLANK] + Động từ chính  →  Trạng từ (Adverb)",
    example: "The spacecraft has <span class='highlight'>successfully</span> landed on the moon.",
    explanation: "Khi chỗ trống nằm giữa trợ động từ (has, were, will) hoặc modal (can, should, must) và động từ chính, cần điền trạng từ để bổ nghĩa cho hành động. Mẹo nhận biết: has/were/will/can/should/must + ___ + V-nguyên thể/V-ed → TRẠNG TỪ."
  },
  {
    tag: "Quy Tắc 2",
    name: "Cầu Nối Liên Kết",
    pattern: "Động từ liên kết (is/was/remain/become/appear) + [BLANK]  →  Tính từ (Adjective)",
    example: "The mission remained <span class='highlight'>accessible</span> to ground control.",
    explanation: "Sau các động từ liên kết, chỗ trống mô tả chủ ngữ → cần TÍNH TỪ, không phải trạng từ. Kiểm tra nhanh: thay động từ liên kết bằng 'seems' (có vẻ) → nếu câu vẫn đúng nghĩa, điền tính từ. Ví dụ: The mission seemed significant ✓ (không phải significantly)."
  },
  {
    tag: "Quy Tắc 3",
    name: "Ghost Relative — Bị Động",
    pattern: "Danh từ + [BLANK] + Giới từ (by/from/for/in)  →  Phân từ quá khứ V-ed",
    example: "Data <span class='highlight'>collected</span> by the probe revealed key findings.",
    explanation: "Khi danh từ đứng trước chỗ trống và sau chỗ trống có giới từ (đặc biệt là 'by'), cần phân từ quá khứ V-ed. Đây là mệnh đề quan hệ rút gọn bị động: 'data collected by' = 'data that was collected by'. Danh từ NHẬN hành động."
  },
  {
    tag: "Quy Tắc 4",
    name: "Ghost Relative — Chủ Động",
    pattern: "Danh từ + [BLANK] + Tân ngữ / Cụm danh từ  →  Phân từ hiện tại V-ing",
    example: "Scientists <span class='highlight'>studying</span> the data found surprising results.",
    explanation: "Khi danh từ đứng trước chỗ trống và sau chỗ trống là tân ngữ trực tiếp (không có giới từ 'by'), cần phân từ hiện tại V-ing. Đây là mệnh đề quan hệ rút gọn chủ động: 'scientists studying the data' = 'scientists who study the data'. Danh từ THỰC HIỆN hành động."
  },
  {
    tag: "Quy Tắc 5",
    name: "Danh Từ Neo",
    pattern: "Mạo từ / Từ hạn định + [BLANK] + Danh từ  →  Tính từ (Adjective)",
    example: "Improved landing <span class='highlight'>precision</span> remains a key goal.",
    explanation: "Khi chỗ trống nằm giữa một từ hạn định (a, the, this, an) và một danh từ, cần điền tính từ để bổ nghĩa cho danh từ đó. Đôi khi chỗ trống chính là danh từ trung tâm của cụm — hãy xem từ phía trước có phải tính từ/mạo từ không."
  },
  {
    tag: "Quy Tắc 6",
    name: "Khoảng Trống Modal",
    pattern: "Modal (can/will/should/must) + [BLANK] + Động từ  →  Trạng từ (Adverb)",
    example: "The system can <span class='highlight'>automatically</span> adjust difficulty levels.",
    explanation: "Giữa động từ khiếm khuyết (modal) và động từ chính, chỗ trống cần trạng từ chỉ CÁCH THỨC thực hiện hành động. Cấu trúc: modal + TRẠNG TỪ + V-nguyên thể. Ví dụ: can automatically adjust, will significantly improve, should carefully analyze."
  },
  {
    tag: "Quy Tắc 7",
    name: "Kích Hoạt Danh Động Từ",
    pattern: "Giới từ + [BLANK]  →  Danh động từ V-ing (Gerund)",
    example: "Biometric data, <span class='highlight'>including</span> heart rate variability, provided evidence.",
    explanation: "Sau giới từ, chỗ trống luôn cần danh động từ (-ing form). Giới từ KHÔNG BAO GIỜ đứng trước động từ nguyên thể. Ví dụ: by improving ✓, by improve ✗. Lưu ý: 'including', 'following', 'considering' thường xuất hiện ở dạng này trong bài thi."
  }
];

// ============================================================
// STATE
// ============================================================
let state = {
  currentPassage: 0,
  answers: {},
  submitted: {},
  stats: {
    total: 0,
    correct: 0,
    patternErrors: {
      "Khoảng Trống Trạng Từ": 0,
      "Cầu Nối Liên Kết": 0,
      "Ghost Relative — Bị Động": 0,
      "Ghost Relative — Chủ Động": 0,
      "Danh Từ Neo": 0,
      "Khoảng Trống Modal": 0,
      "Kích Hoạt Danh Động Từ": 0,
      "Khác": 0
    }
  }
};

function loadState() {
  try {
    const saved = localStorage.getItem('syntaxSurgeryVN');
    if (saved) state = JSON.parse(saved);
  } catch(e) {}
}
function saveState() {
  try { localStorage.setItem('syntaxSurgeryVN', JSON.stringify(state)); } catch(e) {}
}

// ============================================================
// ROUTING
// ============================================================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.page === name);
  });
  if (name === 'practice') renderPractice();
  if (name === 'progress') renderProgress();
  if (name === 'home') renderHomeStats();
  document.querySelector('.nav-links').classList.remove('open');
}

document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', () => showPage(el.dataset.page));
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// ============================================================
// HOME STATS
// ============================================================
function renderHomeStats() {
  document.getElementById('stat-total').textContent = state.stats.total;
  const acc = state.stats.total > 0
    ? Math.round(state.stats.correct / state.stats.total * 100) + '%'
    : '—';
  document.getElementById('stat-acc').textContent = acc;
}

// ============================================================
// SYNTAX GUIDE
// ============================================================
function renderGuide() {
  const list = document.getElementById('rule-list');
  list.innerHTML = RULES.map((r, i) => `
    <div class="rule-card" id="rule-${i}">
      <div class="rule-header" onclick="toggleRule(${i})">
        <div class="rule-title-row">
          <span class="rule-tag">${r.tag}</span>
          <span class="rule-name">${r.name}</span>
        </div>
        <span class="rule-chevron">▾</span>
      </div>
      <div class="rule-body">
        <div class="rule-pattern">${r.pattern}</div>
        <div class="rule-example">📝 Ví dụ: ${r.example}</div>
        <div class="rule-explanation">${r.explanation}</div>
      </div>
    </div>
  `).join('');
}

function toggleRule(i) {
  document.getElementById('rule-' + i).classList.toggle('open');
}

// ============================================================
// PRACTICE
// ============================================================
function renderPractice() {
  const passage = PASSAGES[state.currentPassage];
  const total = PASSAGES.length;

  document.getElementById('passage-label').textContent =
    `Bài ${state.currentPassage + 1} / ${total}`;
  document.getElementById('passage-progress-fill').style.width =
    ((state.currentPassage + 1) / total * 100) + '%';

  document.getElementById('prev-passage').disabled = state.currentPassage === 0;
  document.getElementById('next-passage').disabled = state.currentPassage === total - 1;

  document.getElementById('passage-topic').textContent = '◈ ' + passage.topic;
  const isSubmitted = !!state.submitted[passage.id];

  let html = passage.text;
  passage.questions.forEach((q, qi) => {
    const key = `${passage.id}_${qi}`;
    const chosen = state.answers[key];
    let cls = 'blank-token';
    let label = `[${q.blank}]`;
    if (isSubmitted && chosen) {
      const correct = chosen === q.answer;
      cls += correct ? ' correct' : ' wrong';
      const chosenOption = q.options.find(o => o.startsWith(`(${chosen})`));
      label = chosenOption ? chosenOption.replace(/^\([A-D]\) /, '') : label;
    }
    html = html.replace(`[${q.blank}]`, `<span class="${cls}" id="token-${qi}">${label}</span>`);
  });
  document.getElementById('passage-text').innerHTML = html;

  const qa = document.getElementById('questions-area');
  qa.innerHTML = passage.questions.map((q, qi) => {
    const key = `${passage.id}_${qi}`;
    const chosen = state.answers[key];
    return `
      <div class="question-block" id="qblock-${qi}">
        <div class="q-label">Chỗ trống ${qi + 1} — ${q.blank}</div>
        <div class="options-grid">
          ${q.options.map(opt => {
            const letter = opt.match(/^\(([A-D])\)/)[1];
            let cls = 'option-btn';
            if (chosen === letter) cls += ' selected';
            if (isSubmitted && letter === q.answer) cls += ' correct-ans';
            if (isSubmitted && chosen === letter && chosen !== q.answer) cls += ' wrong-ans';
            const disabled = isSubmitted ? 'disabled' : '';
            return `<button class="${cls}" data-qi="${qi}" data-letter="${letter}" ${disabled}>
              <span class="option-letter">${letter}</span>${opt.replace(/^\([A-D]\) /, '')}
            </button>`;
          }).join('')}
        </div>
        <div class="feedback-row ${isSubmitted ? 'show' : ''}" id="fb-${qi}">
          ${isSubmitted ? renderFeedback(q, chosen) : ''}
        </div>
      </div>
    `;
  }).join('');

  if (!isSubmitted) {
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => selectOption(btn));
    });
  }

  document.getElementById('submit-btn').style.display = isSubmitted ? 'none' : '';
  document.getElementById('next-btn').style.display = isSubmitted ? '' : 'none';
  document.getElementById('hint-box').style.display = 'none';

  const rp = document.getElementById('results-panel');
  if (isSubmitted) {
    const score = passage.questions.filter((q, qi) => {
      return state.answers[`${passage.id}_${qi}`] === q.answer;
    }).length;
    const total5 = passage.questions.length;
    rp.style.display = '';
    let cls = score === total5 ? 'perfect' : score >= 3 ? 'good' : 'poor';
    const msgs = {
      perfect: '🎯 Hoàn hảo! Xuất sắc!',
      good: '👍 Làm tốt lắm! Tiếp tục phát huy!',
      poor: '📚 Cần ôn luyện thêm! Xem lại phần giải thích nhé.'
    };
    rp.innerHTML = `
      <div class="score-display ${cls}">${score} / ${total5}</div>
      <div class="score-msg">${msgs[cls]}</div>
    `;
  } else {
    rp.style.display = 'none';
  }
}

function renderFeedback(q, chosen) {
  if (!chosen) return `<span class="feedback-wrong">Chưa trả lời.</span>`;
  const isCorrect = chosen === q.answer;
  const status = isCorrect
    ? `<span class="feedback-correct">✓ Đúng rồi!</span>`
    : `<span class="feedback-wrong">✗ Đáp án đúng: (${q.answer})</span>`;
  return `${status}<div class="syntax-rule">💡 ${q.explanation}</div>`;
}

function selectOption(btn) {
  const qi = parseInt(btn.dataset.qi);
  const letter = btn.dataset.letter;
  const passage = PASSAGES[state.currentPassage];
  const key = `${passage.id}_${qi}`;

  state.answers[key] = letter;
  saveState();

  document.querySelectorAll(`[data-qi="${qi}"]`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  const tokenEl = document.getElementById(`token-${qi}`);
  if (tokenEl) {
    tokenEl.classList.add('answered');
    const opt = passage.questions[qi].options.find(o => o.startsWith(`(${letter})`));
    tokenEl.textContent = opt ? opt.replace(/^\([A-D]\) /, '') : `[${letter}]`;
  }
}

document.getElementById('submit-btn').addEventListener('click', () => {
  const passage = PASSAGES[state.currentPassage];
  state.submitted[passage.id] = true;

  passage.questions.forEach((q, qi) => {
    const key = `${passage.id}_${qi}`;
    const chosen = state.answers[key];
    if (chosen) {
      state.stats.total++;
      if (chosen === q.answer) {
        state.stats.correct++;
      } else {
        const rule = categorizeRule(q.explanation);
        state.stats.patternErrors[rule] = (state.stats.patternErrors[rule] || 0) + 1;
      }
    }
  });

  saveState();
  renderPractice();
});

function categorizeRule(explanation) {
  if (explanation.includes('Khoảng Trống Trạng Từ') || explanation.includes('Trạng từ đứng giữa trợ động từ') || explanation.includes('Trạng từ bổ nghĩa cho tính từ') || explanation.includes('Trạng từ bổ nghĩa cho động từ') || explanation.includes('Trạng từ đứng giữa chủ ngữ') || explanation.includes('Trạng từ đứng trước') || explanation.includes('Trạng từ đứng sau')) return 'Khoảng Trống Trạng Từ';
  if (explanation.includes('Khoảng Trống Modal') || explanation.includes('động từ khiếm khuyết') || explanation.includes('modal') && explanation.includes('động từ chính')) return 'Khoảng Trống Modal';
  if (explanation.includes('Cầu Nối Liên Kết') || explanation.includes('động từ liên kết') || explanation.includes('Tính từ đứng sau')) return 'Cầu Nối Liên Kết';
  if (explanation.includes('Bị Động') || (explanation.includes('V-ed') && !explanation.includes('V-ing'))) return 'Ghost Relative — Bị Động';
  if (explanation.includes('Chủ Động') || explanation.includes('V-ing') || explanation.includes('thực hiện hành động')) return 'Ghost Relative — Chủ Động';
  if (explanation.includes('Danh Từ Neo') || explanation.includes('bổ nghĩa cho danh từ') || explanation.includes('Danh từ làm trung tâm')) return 'Danh Từ Neo';
  if (explanation.includes('Danh Động Từ') || explanation.includes('danh động từ') || explanation.includes('Gerund')) return 'Kích Hoạt Danh Động Từ';
  return 'Khác';
}

document.getElementById('next-btn').addEventListener('click', () => {
  if (state.currentPassage < PASSAGES.length - 1) {
    state.currentPassage++;
    saveState();
    renderPractice();
  }
});

document.getElementById('prev-passage').addEventListener('click', () => {
  if (state.currentPassage > 0) {
    state.currentPassage--;
    saveState();
    renderPractice();
  }
});

document.getElementById('next-passage').addEventListener('click', () => {
  if (state.currentPassage < PASSAGES.length - 1) {
    state.currentPassage++;
    saveState();
    renderPractice();
  }
});

document.getElementById('hint-btn').addEventListener('click', () => {
  const hintBox = document.getElementById('hint-box');
  if (hintBox.style.display !== 'none') {
    hintBox.style.display = 'none';
    return;
  }
  const passage = PASSAGES[state.currentPassage];
  hintBox.innerHTML = `
    <h4>💡 Gợi Ý Cú Pháp</h4>
    ${passage.questions.map((q, i) => `
      <div class="hint-item">
        <strong>Chỗ trống ${i+1}:</strong> ${getHint(q.explanation)}
      </div>
    `).join('')}
  `;
  hintBox.style.display = 'block';
});

function getHint(explanation) {
  if (explanation.includes('Khoảng Trống Trạng Từ') || explanation.includes('Trạng từ đứng giữa trợ động từ') || explanation.includes('Trạng từ đứng giữa chủ ngữ') && !explanation.includes('modal')) {
    return '🔍 Nhìn vào từ ngay trước và sau chỗ trống. Có trợ động từ (has/were/will) không? Nếu có → cần TRẠNG TỪ (-ly).';
  }
  if (explanation.includes('Khoảng Trống Modal') || explanation.includes('động từ khiếm khuyết')) {
    return '🔍 Có động từ khiếm khuyết (can/will/should/must) ngay trước không? Nếu có → cần TRẠNG TỪ giữa modal và động từ chính.';
  }
  if (explanation.includes('Cầu Nối Liên Kết') || explanation.includes('động từ liên kết') || explanation.includes('Tính từ đứng sau')) {
    return '🔍 Từ ngay trước chỗ trống là động từ liên kết (is/was/remain/become/appear) phải không? Nếu đúng → cần TÍNH TỪ, không phải trạng từ.';
  }
  if (explanation.includes('Bị Động') || (explanation.includes('V-ed') && !explanation.includes('V-ing'))) {
    return '🔍 Nhìn sau chỗ trống: có giới từ "by", "from", "for", "in" không? Nếu có → cần PHÂN TỪ QUÁ KHỨ (-ed) — danh từ trước đang NHẬN hành động.';
  }
  if (explanation.includes('Chủ Động') || explanation.includes('V-ing') || explanation.includes('thực hiện hành động')) {
    return '🔍 Nhìn sau chỗ trống: có tân ngữ trực tiếp (cụm danh từ) không, mà không có "by"? → cần PHÂN TỪ HIỆN TẠI (-ing) — danh từ trước đang THỰC HIỆN hành động.';
  }
  if (explanation.includes('Danh Từ Neo') || explanation.includes('bổ nghĩa cho danh từ')) {
    return '🔍 Sau chỗ trống là một danh từ. Trước chỗ trống có mạo từ (a/the/an) hoặc tính từ không? → cần TÍNH TỪ để bổ nghĩa cho danh từ phía sau.';
  }
  if (explanation.includes('Danh Động Từ') || explanation.includes('danh động từ')) {
    return '🔍 Trước chỗ trống có giới từ không (by/for/of/in/after...)? Nếu có → cần DANH ĐỘNG TỪ (-ing form), không dùng động từ nguyên thể.';
  }
  return '🔍 Phân tích từ ngay trước và sau chỗ trống để xác định loại từ cần điền (trạng từ / tính từ / V-ed / V-ing).';
}

// ============================================================
// PROGRESS
// ============================================================
function renderProgress() {
  const { total, correct, patternErrors } = state.stats;
  const acc = total > 0 ? Math.round(correct / total * 100) : 0;
  const passagesCompleted = Object.keys(state.submitted).length;

  document.getElementById('progress-summary').innerHTML = `
    <div class="prog-stat"><div class="prog-num">${total}</div><div class="prog-label">Câu Đã Làm</div></div>
    <div class="prog-stat"><div class="prog-num">${correct}</div><div class="prog-label">Câu Đúng</div></div>
    <div class="prog-stat"><div class="prog-num">${acc}%</div><div class="prog-label">Độ Chính Xác</div></div>
    <div class="prog-stat"><div class="prog-num">${passagesCompleted}</div><div class="prog-label">Bài Đã Hoàn Thành</div></div>
  `;

  const maxErr = Math.max(...Object.values(patternErrors), 1);
  document.getElementById('bar-chart').innerHTML = Object.entries(patternErrors).map(([label, count]) => `
    <div class="bar-row">
      <div class="bar-label">${label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round(count/maxErr*100)}%"></div></div>
      <div class="bar-count">${count}</div>
    </div>
  `).join('');
}

document.getElementById('analyze-btn').addEventListener('click', () => {
  const panel = document.getElementById('analysis-panel');
  if (panel.style.display !== 'none') { panel.style.display = 'none'; return; }

  const { patternErrors, total } = state.stats;
  if (total === 0) {
    panel.innerHTML = '<p style="color:var(--text-muted)">Hãy hoàn thành một số bài trước để xem phân tích nhé!</p>';
    panel.style.display = 'block';
    return;
  }

  const sorted = Object.entries(patternErrors)
    .filter(([,v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);

  if (sorted.length === 0) {
    panel.innerHTML = '<h3>🎉 Không có lỗi nào!</h3><p style="color:var(--text-muted)">Xuất sắc! Bạn làm đúng tất cả các câu.</p>';
    panel.style.display = 'block';
    return;
  }

  const worst = sorted[0][0];
  const ruleMap = {
    'Khoảng Trống Trạng Từ': 'Luyện nhận biết khi nào trạng từ đứng giữa trợ động từ và động từ chính. Nhớ: has/were/will + ___ + V → trạng từ.',
    'Cầu Nối Liên Kết': 'Tập nhận ra động từ liên kết (is, was, remain, become, appear) — chúng LUÔN cần tính từ phía sau, không phải trạng từ.',
    'Ghost Relative — Bị Động': 'Xem giới từ sau chỗ trống. Có "by" không? Danh từ nhận hành động → V-ed (phân từ quá khứ).',
    'Ghost Relative — Chủ Động': 'Xem sau chỗ trống có tân ngữ trực tiếp không (không có "by")? Danh từ thực hiện hành động → V-ing.',
    'Danh Từ Neo': 'Mạo từ (a/the/an/this) trước chỗ trống là dấu hiệu → cần tính từ bổ nghĩa cho danh từ phía sau.',
    'Khoảng Trống Modal': 'Modal (can/will/should/must) + ___ + V-nguyên thể → điền trạng từ. Cấu trúc này rất phổ biến trong văn phong học thuật.',
    'Kích Hoạt Danh Động Từ': 'Giới từ LUÔN đứng trước danh động từ (-ing). Không bao giờ: preposition + V-nguyên thể.',
    'Khác': 'Xem lại phần Hướng Dẫn Ngữ Pháp để ôn tập quy tắc liên quan.'
  };

  panel.innerHTML = `
    <h3>📊 Kết Quả Phân Tích Lỗi</h3>
    ${sorted.map(([label, count]) => `
      <div class="analysis-item">
        <strong>${label}:</strong> ${count} lỗi
        — ${ruleMap[label] || 'Xem lại Hướng Dẫn Ngữ Pháp.'}
      </div>
    `).join('')}
    <div style="margin-top:1rem; padding:0.75rem; background:rgba(0,229,255,0.07); border-radius:8px; font-size:0.875rem;">
      🎯 <strong>Cần tập trung ôn luyện:</strong> <span style="color:var(--accent)">${worst}</span> — đây là điểm yếu nhất của bạn.
    </div>
  `;
  panel.style.display = 'block';
});

document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('Đặt lại toàn bộ tiến trình? Không thể hoàn tác!')) {
    state = {
      currentPassage: 0,
      answers: {},
      submitted: {},
      stats: { total: 0, correct: 0, patternErrors: {
        "Khoảng Trống Trạng Từ": 0,
        "Cầu Nối Liên Kết": 0,
        "Ghost Relative — Bị Động": 0,
        "Ghost Relative — Chủ Động": 0,
        "Danh Từ Neo": 0,
        "Khoảng Trống Modal": 0,
        "Kích Hoạt Danh Động Từ": 0,
        "Khác": 0
      }}
    };
    saveState();
    renderProgress();
    renderHomeStats();
    alert('Đã đặt lại tiến trình!');
  }
});

// ============================================================
// INIT
// ============================================================
loadState();
renderGuide();
renderHomeStats();
showPage('home');
