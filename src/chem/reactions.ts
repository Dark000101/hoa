export type ReactionCategory =
  | 'tỏa nhiệt'
  | 'kết tủa'
  | 'trao đổi'
  | 'axit-bazơ'
  | 'nhận biết'
  | 'hữu cơ · polime';

export type CurriculumChapter =
  | 'Vô cơ · Cơ bản'
  | 'Chương 1 · Este – Lipit'
  | 'Chương 2 · Cacbohiđrat'
  | 'Chương 3 · Amin – Protein'
  | 'Chương 4 · Polime';

export type CardGroupKey = 'inorganic' | 'ch1-2' | 'ch3-4';

export interface ChemicalCard {
  id: string;
  symbol: string;
  name: string;
  tmClassName: string;
  stateLabel: string;
  cardAccentHex: string;
  shapeCue: string;
  trainingTip: string;
  groups: CardGroupKey[];
}

export interface ReactionVisuals {
  initialLiquidHex: string;
  finalLiquidHex: string;
  hasGasBubbles: boolean;
  bubbleColorHex?: string;
  gasFormula?: string;
  hasPrecipitate: boolean;
  precipitateHex?: string;
  precipitateLabel?: string;
  hasExothermicGlow: boolean;
  solidDepositedOnMetal?: boolean;
  silverMirror?: boolean;
  polymerBeads?: boolean;
  polymerHex?: string;
  polymerLabel?: string;
}

export interface ChemicalReaction {
  id: string;
  title: string;
  equation: string;
  category: ReactionCategory;
  chapter: CurriculumChapter;
  gradeLevel: string;
  requiredCardIds: string[];
  phenomenon: string;
  explanation: string;
  safetyNote: string;
  tmTrainingCue: string;
  visuals: ReactionVisuals;
}

export const CHEMICAL_CARDS: ChemicalCard[] = [
  {
    id: 'Na',
    symbol: 'Na',
    name: 'Natri kim loại',
    tmClassName: 'The_Na',
    stateLabel: 'Rắn · Kim loại kiềm',
    cardAccentHex: '#0284C7',
    shapeCue: 'Khung vuông xanh dương đậm',
    trainingTip: 'Chụp 40 ảnh thẻ Na ở nhiều góc nghiêng và độ sáng khác nhau.',
    groups: ['inorganic'],
  },
  {
    id: 'H2O',
    symbol: 'H₂O',
    name: 'Nước tinh khiết',
    tmClassName: 'The_H2O',
    stateLabel: 'Lỏng · Dung môi trung tính',
    cardAccentHex: '#0EA5E9',
    shapeCue: 'Biểu tượng giọt nước xanh lam',
    trainingTip: 'Có thể dùng thẻ giấy hoặc cốc nước trong đặt trên tờ nền trắng.',
    groups: ['inorganic'],
  },
  {
    id: 'Fe',
    symbol: 'Fe',
    name: 'Sắt (đinh sắt)',
    tmClassName: 'The_Fe',
    stateLabel: 'Rắn · Kim loại chuyển tiếp',
    cardAccentHex: '#475569',
    shapeCue: 'Đường viền xám thép lục giác',
    trainingTip: 'Đưa đinh sắt hoặc thẻ chữ Fe rõ nét dưới ánh sáng đều.',
    groups: ['inorganic'],
  },
  {
    id: 'Zn',
    symbol: 'Zn',
    name: 'Kẽm kim loại',
    tmClassName: 'The_Zn',
    stateLabel: 'Rắn · Kim loại lưỡng tính',
    cardAccentHex: '#64748B',
    shapeCue: 'Hình ngũ giác ghi xám + chữ Zn',
    trainingTip: 'Phân biệt với thẻ Fe bằng hình ngũ giác hoặc hạt kẽm sáng bạc.',
    groups: ['inorganic'],
  },
  {
    id: 'Cu',
    symbol: 'Cu',
    name: 'Đồng kim loại',
    tmClassName: 'The_Cu',
    stateLabel: 'Rắn · Kim loại màu đỏ nâu',
    cardAccentHex: '#B45309',
    shapeCue: 'Thanh đồng đỏ nâu + chữ Cu',
    trainingTip: 'Màu đồng đỏ giúp Teachable Machine phân biệt rất nhanh.',
    groups: ['inorganic'],
  },
  {
    id: 'CuSO4',
    symbol: 'CuSO₄',
    name: 'Đồng(II) sunfat',
    tmClassName: 'The_CuSO4',
    stateLabel: 'Dung dịch · Màu xanh lam',
    cardAccentHex: '#0369A1',
    shapeCue: 'Ô màu xanh biển đặc trưng',
    trainingTip: 'Màu xanh lam rất dễ phân biệt với các dung dịch trong suốt.',
    groups: ['inorganic'],
  },
  {
    id: 'NaOH',
    symbol: 'NaOH',
    name: 'Natri hiđroxit',
    tmClassName: 'The_NaOH',
    stateLabel: 'Dung dịch · Bazơ kiềm mạnh',
    cardAccentHex: '#7C3AED',
    shapeCue: 'Hình thoi tím + chữ NaOH lớn',
    trainingTip: 'Tránh nhầm lẫn với HCl bằng cách thêm ký hiệu hình học khác biệt trên thẻ.',
    groups: ['inorganic', 'ch1-2'],
  },
  {
    id: 'HCl',
    symbol: 'HCl',
    name: 'Axit clohiđric',
    tmClassName: 'The_HCl',
    stateLabel: 'Dung dịch · Axit mạnh',
    cardAccentHex: '#D97706',
    shapeCue: 'Tam giác cảnh báo hổ phách',
    trainingTip: 'Đặt thẻ HCl có tam giác vàng cam để Teachable Machine tách biệt rõ với NaOH.',
    groups: ['inorganic', 'ch1-2', 'ch3-4'],
  },
  {
    id: 'Phenol',
    symbol: 'PP',
    name: 'Phenolphtalein',
    tmClassName: 'The_Phenol',
    stateLabel: 'Chất chỉ thị pH',
    cardAccentHex: '#DB2777',
    shapeCue: 'Vòng tròn hồng cánh sen',
    trainingTip: 'Dùng ký hiệu PP kèm vòng tròn hồng giúp nhận diện tức thì ở ngưỡng 90%.',
    groups: ['inorganic', 'ch3-4'],
  },
  {
    id: 'AgNO3',
    symbol: 'AgNO₃',
    name: 'Bạc nitrat',
    tmClassName: 'The_AgNO3',
    stateLabel: 'Dung dịch · Muối bạc',
    cardAccentHex: '#0F766E',
    shapeCue: 'Khung ngọc lục bảo nét đứt',
    trainingTip: 'Ghi chữ AgNO3 đậm màu đen trên nền thẻ trắng viền ngọc.',
    groups: ['inorganic'],
  },
  {
    id: 'NaCl',
    symbol: 'NaCl',
    name: 'Natri clorua',
    tmClassName: 'The_NaCl',
    stateLabel: 'Dung dịch · Muối ăn',
    cardAccentHex: '#059669',
    shapeCue: 'Lưới tinh thể lập phương xanh lá',
    trainingTip: 'Kết hợp chữ NaCl và hình tinh thể lập phương để tăng độ chính xác.',
    groups: ['inorganic'],
  },
  {
    id: 'CaCO3',
    symbol: 'CaCO₃',
    name: 'Đá vôi (Canxi cacbonat)',
    tmClassName: 'The_CaCO3',
    stateLabel: 'Rắn · Muối cacbonat',
    cardAccentHex: '#57534E',
    shapeCue: 'Viên đá trắng góc cạnh + CaCO3',
    trainingTip: 'Chụp viên đá vôi trắng hoặc thẻ CaCO3 trên nền bàn tối màu.',
    groups: ['inorganic'],
  },
  {
    id: 'BaCl2',
    symbol: 'BaCl₂',
    name: 'Bari clorua',
    tmClassName: 'The_BaCl2',
    stateLabel: 'Dung dịch · Muối bari',
    cardAccentHex: '#0D9488',
    shapeCue: 'Hai vạch song song xanh ngọc',
    trainingTip: 'Thêm dải hai vạch xanh ngọc trên thẻ để tránh nhầm với NaCl.',
    groups: ['inorganic'],
  },
  {
    id: 'I2',
    symbol: 'I₂',
    name: 'Dung dịch Iot',
    tmClassName: 'The_I2',
    stateLabel: 'Dung dịch · Nâu vàng',
    cardAccentHex: '#92400E',
    shapeCue: 'Giọt nâu cánh gián + chữ I2',
    trainingTip: 'Màu nâu vàng đặc trưng của cồn iot rất dễ phân loại qua webcam.',
    groups: ['ch1-2'],
  },
  {
    id: 'TinhBot',
    symbol: 'Tinh bột',
    name: 'Hồ tinh bột',
    tmClassName: 'The_TinhBot',
    stateLabel: 'Hỗn dịch · Polisaccarit',
    cardAccentHex: '#4F46E5',
    shapeCue: 'Chuỗi lục giác chàm + Hồ tinh bột',
    trainingTip: 'Có thể dùng mẫu lát khoai tây/cơm nguội hoặc thẻ in chuỗi lục giác.',
    groups: ['ch1-2'],
  },
  // Chương 1 - 2 Hóa 12
  {
    id: 'CH3COOC2H5',
    symbol: 'Etyl axetat',
    name: 'Etyl axetat (Este)',
    tmClassName: 'The_EtylAxetat',
    stateLabel: 'Lỏng · Mùi thơm dịu',
    cardAccentHex: '#0284C7',
    shapeCue: 'Nhóm chức -COO- đóng khung lam',
    trainingTip: 'Ghi rõ CH3COOC2H5 kèm ký hiệu nhóm -COO- nổi bật.',
    groups: ['ch1-2'],
  },
  {
    id: 'ChatBeo',
    symbol: 'Tristearin',
    name: 'Chất béo no (Tristearin)',
    tmClassName: 'The_ChatBeo',
    stateLabel: 'Rắn · Lipit no',
    cardAccentHex: '#CA8A04',
    shapeCue: 'Khung chữ E 3 nhánh vàng nghệ',
    trainingTip: 'Có thể chụp mẫu sáp/mỡ trắng hoặc thẻ hình khung 3 nhánh.',
    groups: ['ch1-2'],
  },
  {
    id: 'Triolein',
    symbol: 'Triolein',
    name: 'Chất béo không no',
    tmClassName: 'The_Triolein',
    stateLabel: 'Lỏng · Dầu thực vật',
    cardAccentHex: '#D97706',
    shapeCue: 'Liên kết đôi C=C màu cam',
    trainingTip: 'Chụp chai dầu ăn hoặc thẻ Triolein đánh dấu 3 liên kết đôi.',
    groups: ['ch1-2'],
  },
  {
    id: 'Br2',
    symbol: 'Br₂',
    name: 'Nước Brom',
    tmClassName: 'The_Br2',
    stateLabel: 'Dung dịch · Màu nâu đỏ',
    cardAccentHex: '#B91C1C',
    shapeCue: 'Ống nghiệm nâu đỏ + Br2',
    trainingTip: 'Màu nâu đỏ đậm giúp Teachable Machine phân biệt với I2.',
    groups: ['ch1-2', 'ch3-4'],
  },
  {
    id: 'Glucozo',
    symbol: 'Glucozơ',
    name: 'Dung dịch Glucozơ',
    tmClassName: 'The_Glucozo',
    stateLabel: 'Dung dịch · Monosaccarit',
    cardAccentHex: '#059669',
    shapeCue: 'Vòng lục giác C6H12O6 xanh lá',
    trainingTip: 'In vòng 6 cạnh kèm chữ Glucozơ đậm nét.',
    groups: ['ch1-2'],
  },
  {
    id: 'Saccarozo',
    symbol: 'Saccarozơ',
    name: 'Đường mía (Saccarozơ)',
    tmClassName: 'The_Saccarozo',
    stateLabel: 'Tinh thể/DD · Đisaccarit',
    cardAccentHex: '#0D9488',
    shapeCue: 'Vòng đôi 6-5 cạnh màu ngọc',
    trainingTip: 'Ký hiệu vòng đôi giúp AI tách biệt với vòng đơn Glucozơ.',
    groups: ['ch1-2'],
  },
  {
    id: 'AgNO3_NH3',
    symbol: 'AgNO₃/NH₃',
    name: 'Thuốc thử Tollens',
    tmClassName: 'The_Tollens',
    stateLabel: 'Dung dịch · Phức bạc',
    cardAccentHex: '#334155',
    shapeCue: 'Gương bạc viền xám ánh kim',
    trainingTip: 'Thêm nhãn Tollens + AgNO3/NH3 để nhận diện nhanh.',
    groups: ['ch1-2'],
  },
  {
    id: 'CuOH2',
    symbol: 'Cu(OH)₂',
    name: 'Đồng(II) hiđroxit',
    tmClassName: 'The_CuOH2',
    stateLabel: 'Kết tủa · Màu xanh lam',
    cardAccentHex: '#0369A1',
    shapeCue: 'Đám mây kết tủa xanh đậm',
    trainingTip: 'Màu xanh lam kết tủa rất dễ chụp bằng webcam.',
    groups: ['ch1-2', 'ch3-4'],
  },
  // Chương 3 - 4 Hóa 12
  {
    id: 'Anilin',
    symbol: 'Anilin',
    name: 'Anilin (C₆H₅NH₂)',
    tmClassName: 'The_Anilin',
    stateLabel: 'Lỏng · Amin thơm',
    cardAccentHex: '#7E22CE',
    shapeCue: 'Vòng benzen gắn -NH2 tím',
    trainingTip: 'In vòng benzen có vòng tròn bên trong gắn nhóm NH2.',
    groups: ['ch3-4'],
  },
  {
    id: 'CH3NH2',
    symbol: 'CH₃NH₂',
    name: 'Metylamin',
    tmClassName: 'The_Metylamin',
    stateLabel: 'Khí/DD · Amin béo',
    cardAccentHex: '#9333EA',
    shapeCue: 'Nhóm -NH2 màu tím hoa cà',
    trainingTip: 'Dùng chữ CH3NH2 cỡ lớn khác biệt với vòng benzen của Anilin.',
    groups: ['ch3-4'],
  },
  {
    id: 'Protein',
    symbol: 'Protein',
    name: 'Lòng trắng trứng (Protein)',
    tmClassName: 'The_Protein',
    stateLabel: 'Dung dịch keo · Polipeptit',
    cardAccentHex: '#E11D48',
    shapeCue: 'Chuỗi xoắn peptit màu đỏ hồng',
    trainingTip: 'Chụp cốc lòng trắng trứng pha loãng hoặc thẻ chuỗi peptit.',
    groups: ['ch3-4'],
  },
  {
    id: 'Etilen',
    symbol: 'CH₂=CH₂',
    name: 'Etilen (Monome PE)',
    tmClassName: 'The_Etilen',
    stateLabel: 'Khí · Anken đơn giản',
    cardAccentHex: '#0284C7',
    shapeCue: 'Nối đôi C=C viền xanh dương',
    trainingTip: 'Vẽ rõ liên kết đôi = ở giữa hai nguyên tử C.',
    groups: ['ch3-4'],
  },
  {
    id: 'Stiren',
    symbol: 'Stiren',
    name: 'Stiren (Monome PS)',
    tmClassName: 'The_Stiren',
    stateLabel: 'Lỏng · Vinylbenzen',
    cardAccentHex: '#2563EB',
    shapeCue: 'Vòng benzen + nhánh C=C',
    trainingTip: 'Phân biệt với Anilin bằng nhánh -CH=CH2 thay cho -NH2.',
    groups: ['ch3-4'],
  },
  {
    id: 'VinylClorua',
    symbol: 'CH₂=CHCl',
    name: 'Vinyl clorua (Monome PVC)',
    tmClassName: 'The_VinylClorua',
    stateLabel: 'Khí · Dẫn xuất halogen',
    cardAccentHex: '#0D9488',
    shapeCue: 'Nguyên tử Cl xanh ngọc + C=C',
    trainingTip: 'Tô màu xanh ngọc nổi bật cho nguyên tử Cl trên thẻ.',
    groups: ['ch3-4'],
  },
  {
    id: 'XucTac',
    symbol: 't°, p, xt',
    name: 'Điều kiện Trùng hợp',
    tmClassName: 'The_XucTac',
    stateLabel: 'Nhiệt độ · Áp suất · Xúc tác',
    cardAccentHex: '#EA580C',
    shapeCue: 'Biểu tượng mũi tên nhiệt cam',
    trainingTip: 'Thẻ điều kiện t°, p, xt dùng chung để kích hoạt các phản ứng polime.',
    groups: ['ch3-4'],
  },
];

export const CHEMICAL_REACTIONS: ChemicalReaction[] = [
  // ======================== CHƯƠNG 1 · ESTE – LIPIT ========================
  {
    id: 'este-naoh',
    title: 'Thủy phân Etyl axetat trong kiềm (Xà phòng hóa)',
    equation: 'CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH',
    category: 'hữu cơ · polime',
    chapter: 'Chương 1 · Este – Lipit',
    gradeLevel: 'Hóa 12 · Chương 1',
    requiredCardIds: ['CH3COOC2H5', 'NaOH'],
    phenomenon:
      'Ban đầu chất lỏng tách làm hai lớp; sau khi đun nhẹ và lắc đều, lớp este tan dần tạo dung dịch đồng nhất có mùi thơm nhẹ của ancol.',
    explanation:
      'Este bị thủy phân hoàn toàn một chiều trong dung dịch kiềm NaOH tạo muối natri axetat và ancol etylic.',
    safetyNote: 'Đun cách thủy nhẹ, tránh để hơi este và ancol tiếp xúc ngọn lửa trần.',
    tmTrainingCue:
      'Đặt thẻ Etyl axetat và thẻ NaOH cạnh nhau để kích hoạt quá trình xà phòng hóa.',
    visuals: {
      initialLiquidHex: '#FEF9C3',
      finalLiquidHex: '#F1F5F9',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'chatbeo-naoh',
    title: 'Xà phòng hóa Chất béo (Tristearin)',
    equation: '(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃',
    category: 'hữu cơ · polime',
    chapter: 'Chương 1 · Este – Lipit',
    gradeLevel: 'Hóa 12 · Chương 1',
    requiredCardIds: ['ChatBeo', 'NaOH'],
    phenomenon:
      'Chất béo nóng chảy và phản ứng với kiềm tạo hỗn hợp đặc sánh; khi thêm NaCl bão hòa thấy lớp xà phòng rắn màu trắng nổi lên trên.',
    explanation:
      'Trieste của glixerol và axit béo bị thủy phân trong dung dịch kiềm tạo muối natri của axit béo (xà phòng) và glixerol.',
    safetyNote: 'Khuấy đều khi đun để tránh dung dịch kiềm bắn ra ngoài.',
    tmTrainingCue:
      'Dùng thẻ Tristearin vàng nghệ ghép với thẻ NaOH tím.',
    visuals: {
      initialLiquidHex: '#FEF08A',
      finalLiquidHex: '#E2E8F0',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#FFFFFF',
      precipitateLabel: 'Muối xà phòng C₁₇H₃₅COONa',
      hasExothermicGlow: true,
    },
  },
  {
    id: 'triolein-br2',
    title: 'Triolein làm mất màu nước Brom',
    equation: '(C₁₇H₃₃COO)₃C₃H₅ + 3Br₂ → (C₁₇H₃₃Br₂COO)₃C₃H₅',
    category: 'nhận biết',
    chapter: 'Chương 1 · Este – Lipit',
    gradeLevel: 'Hóa 12 · Chương 1',
    requiredCardIds: ['Triolein', 'Br2'],
    phenomenon:
      'Nước brom màu nâu đỏ bị nhạt dần và mất màu hoàn toàn khi lắc cùng chất béo lỏng chứa gốc axit không no.',
    explanation:
      'Trong gốc oleat (C₁₇H₃₃COO-) có liên kết đôi C=C nên tham gia phản ứng cộng hợp brom theo tỉ lệ mol 1:3.',
    safetyNote: 'Nước brom có hơi độc nhẹ, cần thực hiện trong tủ hút hoặc lượng nhỏ.',
    tmTrainingCue:
      'Thí nghiệm mất màu nâu đỏ sang không màu rất trực quan để quay mẫu Teachable Machine.',
    visuals: {
      initialLiquidHex: '#D97706',
      finalLiquidHex: '#FEF3C7',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },

  // ======================== CHƯƠNG 2 · CACBOHIĐRAT ========================
  {
    id: 'glucozo-trangbac',
    title: 'Phản ứng tráng bạc của Glucozơ',
    equation: 'CH₂OH[CHOH]₄CHO + 2[Ag(NH₃)₂]OH → CH₂OH[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O',
    category: 'nhận biết',
    chapter: 'Chương 2 · Cacbohiđrat',
    gradeLevel: 'Hóa 12 · Chương 2',
    requiredCardIds: ['Glucozo', 'AgNO3_NH3'],
    phenomenon:
      'Xuất hiện lớp bạc kim loại sáng bóng bám chặt lên thành ống nghiệm / cốc thủy tinh (hiện tượng tráng gương).',
    explanation:
      'Trong phân tử glucozơ có nhóm chức anđehit (-CHO) nên khử được ion Ag⁺ trong phức bạc amoniacat thành kim loại Ag.',
    safetyNote: 'Không đun sôi mạnh hỗn hợp Tollens để tránh tạo kết tủa đen thay vì gương sáng.',
    tmTrainingCue:
      'Huấn luyện thẻ Glucozơ vòng lục giác cùng thẻ AgNO₃/NH₃ ánh kim.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#E2E8F0',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#CBD5E1',
      precipitateLabel: 'Lớp gương bạc Ag↓',
      hasExothermicGlow: true,
      silverMirror: true,
    },
  },
  {
    id: 'glucozo-cuoh2',
    title: 'Glucozơ hòa tan Cu(OH)₂ tạo phức xanh lam',
    equation: '2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O',
    category: 'nhận biết',
    chapter: 'Chương 2 · Cacbohiđrat',
    gradeLevel: 'Hóa 12 · Chương 2',
    requiredCardIds: ['Glucozo', 'CuOH2'],
    phenomenon:
      'Kết tủa xanh lơ Cu(OH)₂ tan nhanh ngay ở nhiệt độ thường tạo dung dịch phức đồng-glucozơ màu xanh lam thẫm.',
    explanation:
      'Glucozơ có nhiều nhóm -OH liền kề (tính chất ancol đa chức) nên phản ứng được với Cu(OH)₂ ở điều kiện thường.',
    safetyNote: 'Dùng kết tủa Cu(OH)₂ mới điều chế để phản ứng xảy ra rõ nét nhất.',
    tmTrainingCue:
      'Màu xanh lam thẫm đồng nhất khác hẳn kết tủa lơ lửng giúp AI phân biệt dễ dàng.',
    visuals: {
      initialLiquidHex: '#BAE6FD',
      finalLiquidHex: '#1D4ED8',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'saccarozo-hcl',
    title: 'Thủy phân Saccarozơ trong môi trường axit',
    equation: 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (Glucozơ) + C₆H₁₂O₆ (Fructozơ)',
    category: 'hữu cơ · polime',
    chapter: 'Chương 2 · Cacbohiđrat',
    gradeLevel: 'Hóa 12 · Chương 2',
    requiredCardIds: ['Saccarozo', 'HCl'],
    phenomenon:
      'Dung dịch trong suốt không đổi màu, tạo thành hỗn hợp hai monosaccarit đều có khả năng tráng bạc sau khi trung hòa axit.',
    explanation:
      'Saccarozơ là đisaccarit bị cắt liên kết glicozit dưới xúc tác axit H⁺ và đun nóng tạo 1 phân tử glucozơ và 1 phân tử fructozơ.',
    safetyNote: 'Cần trung hòa lượng axit HCl dư bằng NaHCO₃ trước khi thử phản ứng tráng bạc.',
    tmTrainingCue:
      'Thẻ Saccarozơ vòng đôi 6-5 cạnh đặt cùng thẻ HCl tam giác cam.',
    visuals: {
      initialLiquidHex: '#FEF3C7',
      finalLiquidHex: '#F8FAFC',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'tinhbot-hcl',
    title: 'Thủy phân Tinh bột thành Glucozơ',
    equation: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆',
    category: 'hữu cơ · polime',
    chapter: 'Chương 2 · Cacbohiđrat',
    gradeLevel: 'Hóa 12 · Chương 2',
    requiredCardIds: ['TinhBot', 'HCl'],
    phenomenon:
      'Hỗn dịch hồ tinh bột đục dần trở nên trong suốt hơn khi đun nóng với axit loãng và mất khả năng tạo màu xanh tím với I₂.',
    explanation:
      'Mạch polisaccarit của tinh bột bị thủy phân từng nấc qua đextrin, mantozơ rồi thành sản phẩm cuối là glucozơ.',
    safetyNote: 'Đun nhẹ hỗn hợp và tránh để cạn dung dịch axit.',
    tmTrainingCue:
      'Ghép thẻ Hồ tinh bột với thẻ axit HCl.',
    visuals: {
      initialLiquidHex: '#E2E8F0',
      finalLiquidHex: '#F8FAFC',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'i2-tinhbot',
    title: 'Nhận biết Hồ tinh bột bằng Iot',
    equation: 'Hồ tinh bột + I₂ → Hợp chất màu xanh tím',
    category: 'nhận biết',
    chapter: 'Chương 2 · Cacbohiđrat',
    gradeLevel: 'Hóa 12 · Chương 2',
    requiredCardIds: ['I2', 'TinhBot'],
    phenomenon:
      'Dung dịch iot màu nâu vàng khi nhỏ vào hồ tinh bột chuyển tức thì sang màu xanh tím đậm đặc trưng.',
    explanation:
      'Các phân tử amilozơ dạng xoắn lò xo trong tinh bột hấp phụ phân tử I₂ vào bên trong tạo phức xanh tím.',
    safetyNote: 'Tránh để cồn iot dính lên quần áo vì gây vết ố khó giặt.',
    tmTrainingCue:
      'Cực kỳ lý tưởng để dạy học sinh quay thí nghiệm thật bằng webcam do màu sắc thay đổi rất tương phản.',
    visuals: {
      initialLiquidHex: '#FEF3C7',
      finalLiquidHex: '#312E81',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },

  // ======================== CHƯƠNG 3 · AMIN – AMINO AXIT – PROTEIN ========================
  {
    id: 'anilin-br2',
    title: 'Anilin tác dụng với nước Brom',
    equation: 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr',
    category: 'kết tủa',
    chapter: 'Chương 3 · Amin – Protein',
    gradeLevel: 'Hóa 12 · Chương 3',
    requiredCardIds: ['Anilin', 'Br2'],
    phenomenon:
      'Nước brom mất màu nâu đỏ ngay lập tức và xuất hiện kết tủa trắng mịn 2,4,6-tribromoanilin.',
    explanation:
      'Nhóm -NH₂ đẩy electron làm tăng mật độ electron ở các vị trí ortho và para trên vòng benzen nên phản ứng thế brom xảy ra rất dễ dàng.',
    safetyNote: 'Anilin và nước brom đều độc và có mùi hắc; tránh hít trực tiếp.',
    tmTrainingCue:
      'Kết tủa trắng xuất hiện sau khi mất màu nâu đỏ rất dễ nhận biết trên nền tối.',
    visuals: {
      initialLiquidHex: '#D97706',
      finalLiquidHex: '#F1F5F9',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#FFFFFF',
      precipitateLabel: '2,4,6-tribromoanilin↓ trắng',
      hasExothermicGlow: false,
    },
  },
  {
    id: 'metylamin-phenol',
    title: 'Tính bazơ của Metylamin với Phenolphtalein',
    equation: 'CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻',
    category: 'axit-bazơ',
    chapter: 'Chương 3 · Amin – Protein',
    gradeLevel: 'Hóa 12 · Chương 3',
    requiredCardIds: ['CH3NH2', 'Phenol'],
    phenomenon:
      'Dung dịch chuyển nhanh sang màu hồng cánh sen do amin no tạo môi trường kiềm (pH > 8,2).',
    explanation:
      'Nhóm metyl (-CH₃) đẩy electron làm tăng mật độ e trên nguyên tử N, khiến metylamin nhận proton H⁺ của nước mạnh hơn NH₃.',
    safetyNote: 'Đóng kín lọ dung dịch metylamin sau khi lấy mẫu để tránh bay mùi khai.',
    tmTrainingCue:
      'So sánh trực quan với thẻ Anilin: Anilin không làm đổi màu phenolphtalein còn CH₃NH₂ hóa hồng.',
    visuals: {
      initialLiquidHex: '#F8FAFC',
      finalLiquidHex: '#EC4899',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'metylamin-hcl',
    title: 'Metylamin tác dụng với Axit Clohiđric',
    equation: 'CH₃NH₂ + HCl → CH₃NH₃Cl',
    category: 'axit-bazơ',
    chapter: 'Chương 3 · Amin – Protein',
    gradeLevel: 'Hóa 12 · Chương 3',
    requiredCardIds: ['CH3NH2', 'HCl'],
    phenomenon:
      'Sinh ra làn khói trắng mịn metylamoni clorua lơ lửng khi hơi hai chất tiếp xúc với nhau.',
    explanation:
      'Cặp electron tự do trên nguyên tử nitơ nhận trực tiếp ion H⁺ từ axit tạo muối amoni hữu cơ tan tốt trong nước.',
    safetyNote: 'Không hít hơi axit HCl đặc và khí metylamin.',
    tmTrainingCue:
      'Khói trắng xuất hiện trong không khí là dấu hiệu đặc trưng cho mô hình nhận diện.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#E2E8F0',
      hasGasBubbles: true,
      bubbleColorHex: '#FFFFFF',
      gasFormula: 'Khói CH₃NH₃Cl',
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'protein-cuoh2',
    title: 'Phản ứng màu Biure của Protein',
    equation: 'Protein (≥ 2 liên kết peptit) + Cu(OH)₂ → Phức chất màu tím',
    category: 'nhận biết',
    chapter: 'Chương 3 · Amin – Protein',
    gradeLevel: 'Hóa 12 · Chương 3',
    requiredCardIds: ['Protein', 'CuOH2'],
    phenomenon:
      'Kết tủa xanh Cu(OH)₂ tan ra tạo dung dịch có màu tím đặc trưng (phản ứng màu biure).',
    explanation:
      'Các nguyên tử N trong chuỗi liên kết peptit (-CO-NH-) tạo phức chất màu tím bền với ion Cu²⁺ trong môi trường kiềm.',
    safetyNote: 'Sử dụng lòng trắng trứng tươi pha loãng với nước sạch.',
    tmTrainingCue:
      'Màu tím biure phân biệt rõ với màu xanh lam thẫm của Glucozơ + Cu(OH)₂ khi dạy Teachable Machine.',
    visuals: {
      initialLiquidHex: '#BAE6FD',
      finalLiquidHex: '#7E22CE',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },

  // ======================== CHƯƠNG 4 · POLIME ========================
  {
    id: 'etilen-pe',
    title: 'Phản ứng trùng hợp Etilen tạo Polietilen (PE)',
    equation: 'nCH₂=CH₂ → (-CH₂-CH₂-)ₙ  (t°, p, xt)',
    category: 'hữu cơ · polime',
    chapter: 'Chương 4 · Polime',
    gradeLevel: 'Hóa 12 · Chương 4',
    requiredCardIds: ['Etilen', 'XucTac'],
    phenomenon:
      'Dưới nhiệt độ, áp suất và xúc tác thích hợp, khí etilen kết hợp liên tiếp thành hạt nhựa dẻo PE màu trắng đục.',
    explanation:
      'Liên kết π kém bền trong phân tử CH₂=CH₂ bị phá vỡ để nối các mắt xích thành mạch polime cacbon dài.',
    safetyNote: 'Phản ứng công nghiệp cần thiết bị chịu áp suất cao; mô phỏng an toàn bằng thẻ AI.',
    tmTrainingCue:
      'Ghép thẻ monome Etilen với thẻ điều kiện t°, p, xt để minh họa cơ chế trùng hợp.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#E0F2FE',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
      polymerBeads: true,
      polymerHex: '#F8FAFC',
      polymerLabel: 'Hạt nhựa PE dẻo',
    },
  },
  {
    id: 'stiren-ps',
    title: 'Phản ứng trùng hợp Stiren tạo Polistiren (PS)',
    equation: 'nC₆H₅-CH=CH₂ → (-CH(C₆H₅)-CH₂-)ₙ  (t°, xt)',
    category: 'hữu cơ · polime',
    chapter: 'Chương 4 · Polime',
    gradeLevel: 'Hóa 12 · Chương 4',
    requiredCardIds: ['Stiren', 'XucTac'],
    phenomenon:
      'Chất lỏng stiren đặc dần lại và đông cứng thành khối nhựa polistiren trong suốt, cứng và giòn.',
    explanation:
      'Nhánh vinyl (-CH=CH₂) của phân tử stiren mở nối đôi tạo mạch chính mang nhóm thế vòng phenyl.',
    safetyNote: 'Hơi monome stiren có mùi đặc trưng gây kích ứng; mô phỏng bằng thẻ giấy.',
    tmTrainingCue:
      'Dùng thẻ Stiren gắn vòng benzen ghép với thẻ t°, p, xt.',
    visuals: {
      initialLiquidHex: '#EFF6FF',
      finalLiquidHex: '#DBEAFE',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
      polymerBeads: true,
      polymerHex: '#BFDBFE',
      polymerLabel: 'Nhựa PS trong suốt',
    },
  },
  {
    id: 'vinylclorua-pvc',
    title: 'Phản ứng trùng hợp Vinyl clorua tạo PVC',
    equation: 'nCH₂=CH-Cl → (-CH₂-CH(Cl)-)ₙ  (t°, p, xt)',
    category: 'hữu cơ · polime',
    chapter: 'Chương 4 · Polime',
    gradeLevel: 'Hóa 12 · Chương 4',
    requiredCardIds: ['VinylClorua', 'XucTac'],
    phenomenon:
      'Tạo thành bột nhựa trắng poli(vinyl clorua) bền cơ học, cách điện tốt dùng làm ống dẫn nước và vỏ dây điện.',
    explanation:
      'Phân tử vinyl clorua trùng hợp mở nối đôi C=C tạo chuỗi polime chứa nguyên tử clo định kỳ.',
    safetyNote: 'Monome vinyl clorua là khí độc dễ cháy; luôn thực hành qua mô phỏng.',
    tmTrainingCue:
      'Ghép thẻ CH₂=CHCl xanh ngọc với thẻ điều kiện t°, p, xt.',
    visuals: {
      initialLiquidHex: '#F0FDFA',
      finalLiquidHex: '#CCFBF1',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
      polymerBeads: true,
      polymerHex: '#99F6E4',
      polymerLabel: 'Bột nhựa PVC',
    },
  },

  // ======================== VÔ CƠ · CƠ BẢN ========================
  {
    id: 'na-h2o',
    title: 'Natri tác dụng với Nước',
    equation: '2Na + 2H₂O → 2NaOH + H₂↑',
    category: 'tỏa nhiệt',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['Na', 'H2O'],
    phenomenon:
      'Mẩu Na nóng chảy thành giọt tròn, chạy trên mặt nước, sủi bọt khí H₂ mạnh và tỏa nhiều nhiệt.',
    explanation:
      'Natri là kim loại kiềm hoạt động rất mạnh, khử nước giải phóng khí hiđro (H₂) và tạo thành dung dịch kiềm NaOH.',
    safetyNote:
      'Trong phòng thí nghiệm thực tế, chỉ dùng mẩu Na bằng hạt đậu xanh và đứng sau kính chắn.',
    tmTrainingCue:
      'Huấn luyện 2 lớp riêng biệt (The_Na, The_H2O) khi đặt 2 thẻ cạnh nhau.',
    visuals: {
      initialLiquidHex: '#E0F2FE',
      finalLiquidHex: '#BAE6FD',
      hasGasBubbles: true,
      bubbleColorHex: '#FFFFFF',
      gasFormula: 'H₂↑',
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'fe-cuso4',
    title: 'Sắt đẩy Đồng khỏi dung dịch muối',
    equation: 'Fe + CuSO₄ → FeSO₄ + Cu↓',
    category: 'trao đổi',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['Fe', 'CuSO4'],
    phenomenon:
      'Dung dịch xanh lam nhạt dần sang màu xanh lục nhạt; lớp kim loại đồng màu đỏ nâu bám lên thanh sắt.',
    explanation:
      'Sắt đứng trước đồng trong dãy hoạt động hóa học nên đẩy được ion Cu²⁺ ra khỏi muối đồng(II) sunfat.',
    safetyNote: 'Tránh để dung dịch CuSO₄ tiếp xúc trực tiếp với da hoặc mắt.',
    tmTrainingCue:
      'Chụp mẫu cốc xanh lam trước phản ứng (CuSO4) và thẻ đinh sắt để kích hoạt mô phỏng.',
    visuals: {
      initialLiquidHex: '#0284C7',
      finalLiquidHex: '#A7F3D0',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#B45309',
      precipitateLabel: 'Cu↓ đỏ nâu',
      hasExothermicGlow: false,
      solidDepositedOnMetal: true,
    },
  },
  {
    id: 'naoh-phenol',
    title: 'Nhận biết Bazơ bằng Phenolphtalein',
    equation: 'NaOH + Phenolphtalein → Dung dịch màu hồng (pH > 8,2)',
    category: 'nhận biết',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['NaOH', 'Phenol'],
    phenomenon:
      'Ngay khi nhỏ chất chỉ thị phenolphtalein vào dung dịch NaOH, dung dịch chuyển tức thì sang màu hồng cánh sen.',
    explanation:
      'Môi trường kiềm có ion OH⁻ làm thay đổi cấu trúc phân tử chỉ thị phenolphtalein, tạo dạng có màu hồng đậm.',
    safetyNote: 'NaOH đặc có tính ăn mòn da; sử dụng nồng độ loãng 0,1M khi thực hành.',
    tmTrainingCue:
      'Phản ứng đổi màu rất dễ dạy Teachable Machine nhận diện trực tiếp từ camera quay cốc thủy tinh.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#EC4899',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'hcl-naoh',
    title: 'Phản ứng Trung hòa Axit – Bazơ',
    equation: 'HCl + NaOH → NaCl + H₂O',
    category: 'axit-bazơ',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['HCl', 'NaOH'],
    phenomenon:
      'Phản ứng xảy ra nhanh và tỏa nhiệt nhẹ; tạo muối ăn trung tính và nước không màu.',
    explanation:
      'Ion H⁺ của axit kết hợp với ion OH⁻ của bazơ tạo thành phân tử nước, làm pH dung dịch tiến về mức 7.',
    safetyNote: 'Luôn thao tác nhỏ từ từ axit vào bazơ khi chuẩn độ.',
    tmTrainingCue:
      'Đặt 2 thẻ HCl (tam giác vàng) và NaOH (hình thoi tím) cạnh nhau để kích hoạt.',
    visuals: {
      initialLiquidHex: '#FBCFE8',
      finalLiquidHex: '#F8FAFC',
      hasGasBubbles: false,
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'agno3-nacl',
    title: 'Tạo kết tủa trắng Bạc Clorua',
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    category: 'kết tủa',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['AgNO3', 'NaCl'],
    phenomenon:
      'Xuất hiện ngay kết tủa màu trắng vón cục lơ lửng rồi lắng xuống đáy cốc thủy tinh.',
    explanation:
      'Ion Ag⁺ kết hợp với ion Cl⁻ tạo muối bạc clorua không tan trong nước và axit loãng.',
    safetyNote: 'AgNO₃ dễ làm thâm đen da khi tiếp xúc ánh sáng; cần đeo găng tay.',
    tmTrainingCue:
      'Kết tủa trắng rất nổi bật trên nền bảng đen hoặc tờ giấy tối màu phía sau cốc.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#E2E8F0',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#FFFFFF',
      precipitateLabel: 'AgCl↓ trắng',
      hasExothermicGlow: false,
    },
  },
  {
    id: 'fe-hcl',
    title: 'Sắt tác dụng với Axit Clohiđric',
    equation: 'Fe + 2HCl → FeCl₂ + H₂↑',
    category: 'tỏa nhiệt',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['Fe', 'HCl'],
    phenomenon:
      'Bọt khí hiđro không màu sủi liên tục trên bề mặt sắt; dung dịch dần chuyển màu xanh lục nhạt.',
    explanation:
      'Kim loại sắt khử ion H⁺ thành khí H₂ và bị oxi hóa lên trạng thái sắt(II) tan trong dung dịch.',
    safetyNote: 'Khí H₂ dễ cháy nếu tích tụ kín; luôn thí nghiệm ở nơi thông thoáng.',
    tmTrainingCue:
      'Chụp 35–50 mẫu thẻ Fe và HCl dưới cùng góc webcam để mô hình ổn định.',
    visuals: {
      initialLiquidHex: '#FEF3C7',
      finalLiquidHex: '#D1FAE5',
      hasGasBubbles: true,
      bubbleColorHex: '#F8FAFC',
      gasFormula: 'H₂↑',
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'cu-agno3',
    title: 'Đồng đẩy Bạc ra khỏi dung dịch muối',
    equation: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓',
    category: 'trao đổi',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['Cu', 'AgNO3'],
    phenomenon:
      'Tinh thể bạc màu trắng xám bám sáng lấp lánh trên dây đồng; dung dịch không màu chuyển dần sang xanh lam.',
    explanation:
      'Đồng hoạt động hóa học mạnh hơn bạc nên khử ion Ag⁺ thành kim loại Ag tự do và tạo ion Cu²⁺ xanh lam.',
    safetyNote: 'Không chạm tay trực tiếp vào dung dịch AgNO₃ để tránh vết ố bạc trên da.',
    tmTrainingCue:
      'Huấn luyện thẻ Cu màu nâu đỏ rõ nét đối chiếu với thẻ AgNO₃ viền ngọc lục bảo.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#38BDF8',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#CBD5E1',
      precipitateLabel: 'Ag↓ trắng bạc',
      hasExothermicGlow: false,
      solidDepositedOnMetal: true,
    },
  },
  {
    id: 'zn-hcl',
    title: 'Điều chế khí Hiđro từ Kẽm và Axit',
    equation: 'Zn + 2HCl → ZnCl₂ + H₂↑',
    category: 'tỏa nhiệt',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['Zn', 'HCl'],
    phenomenon:
      'Hạt kẽm tan dần trong dung dịch axit, sủi bọt khí hiđro mạnh và đều, thành bình ấm lên.',
    explanation:
      'Đây là phản ứng chuẩn điều chế lượng nhỏ khí H₂ trong phòng thí nghiệm nhờ kẽm khử ion H⁺.',
    safetyNote: 'Kiểm tra độ tinh khiết khí H₂ trước khi thử đốt bằng que đóm.',
    tmTrainingCue:
      'Dùng thẻ ngũ giác Zn và tam giác vàng HCl giúp mô hình phân biệt với cặp Fe + HCl.',
    visuals: {
      initialLiquidHex: '#FEF3C7',
      finalLiquidHex: '#F8FAFC',
      hasGasBubbles: true,
      bubbleColorHex: '#FFFFFF',
      gasFormula: 'H₂↑',
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'zn-cuso4',
    title: 'Kẽm khử Đồng(II) sunfat',
    equation: 'Zn + CuSO₄ → ZnSO₄ + Cu↓',
    category: 'trao đổi',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['Zn', 'CuSO4'],
    phenomenon:
      'Màu xanh lam của dung dịch CuSO₄ nhạt dần đến mất màu; lớp bột đồng màu đỏ gạch bám lên viên kẽm.',
    explanation:
      'Kẽm đứng trước đồng trong dãy điện hóa nên đẩy hoàn toàn ion Cu²⁺ tạo muối ZnSO₄ không màu.',
    safetyNote: 'Thu hồi bã đồng sau phản ứng vào thùng rác chất thải vô cơ.',
    tmTrainingCue:
      'Có thể huấn luyện lớp theo màu dung dịch trước (xanh lam đậm) và sau (trong suốt có cặn đỏ).',
    visuals: {
      initialLiquidHex: '#0284C7',
      finalLiquidHex: '#E0F2FE',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#B45309',
      precipitateLabel: 'Cu↓ đỏ gạch',
      hasExothermicGlow: false,
      solidDepositedOnMetal: true,
    },
  },
  {
    id: 'cuso4-naoh',
    title: 'Tạo kết tủa xanh Đồng(II) hiđroxit',
    equation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',
    category: 'kết tủa',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['CuSO4', 'NaOH'],
    phenomenon:
      'Xuất hiện kết tủa keo màu xanh lam đậm lơ lửng ngay khi hai dung dịch tiếp xúc.',
    explanation:
      'Phản ứng trao đổi ion giữa Cu²⁺ và OH⁻ tạo hiđroxit không tan Cu(OH)₂ đặc trưng.',
    safetyNote: 'Đeo kính bảo hộ khi rót dung dịch NaOH vào muối đồng.',
    tmTrainingCue:
      'Kết tủa xanh đậm Cu(OH)₂ là một trong những mẫu hình ảnh dễ nhận diện nhất trên Teachable Machine.',
    visuals: {
      initialLiquidHex: '#38BDF8',
      finalLiquidHex: '#BAE6FD',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#0284C7',
      precipitateLabel: 'Cu(OH)₂↓ xanh lam',
      hasExothermicGlow: false,
    },
  },
  {
    id: 'caco3-hcl',
    title: 'Đá vôi tác dụng với Axit Clohiđric',
    equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
    category: 'trao đổi',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 8 – 12',
    requiredCardIds: ['CaCO3', 'HCl'],
    phenomenon:
      'Viên đá vôi sủi bọt khí cacbonic (CO₂) rất mạnh trên bề mặt và tan dần tạo dung dịch trong suốt.',
    explanation:
      'Axit mạnh HCl đẩy axit yếu H₂CO₃ ra khỏi muối cacbonat; axit cacbonic lập tức phân hủy thành H₂O và CO₂↑.',
    safetyNote: 'Không đậy kín nắp bình khi phản ứng sinh khí CO₂ áp suất cao.',
    tmTrainingCue:
      'Chụp thẻ CaCO₃ hoặc mẩu đá vôi trắng cùng thẻ HCl ở nhiều góc đặt trên bàn.',
    visuals: {
      initialLiquidHex: '#F8FAFC',
      finalLiquidHex: '#F1F5F9',
      hasGasBubbles: true,
      bubbleColorHex: '#E2E8F0',
      gasFormula: 'CO₂↑',
      hasPrecipitate: false,
      hasExothermicGlow: false,
    },
  },
  {
    id: 'bacl2-cuso4',
    title: 'Nhận biết gốc Sunfat bằng Bari clorua',
    equation: 'BaCl₂ + CuSO₄ → BaSO₄↓ + CuCl₂',
    category: 'kết tủa',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['BaCl2', 'CuSO4'],
    phenomenon:
      'Xuất hiện kết tủa trắng mịn BaSO₄ lắng xuống đáy, phần dung dịch phía trên có màu xanh ngọc CuCl₂.',
    explanation:
      'Ion Ba²⁺ kết hợp với gốc sunfat SO₄²⁻ tạo kết tủa bari sunfat bền vững, không tan ngay cả trong axit mạnh.',
    safetyNote: 'Muối bari tan (BaCl₂) có độc tính; cần rửa tay sạch sau khi thao tác.',
    tmTrainingCue:
      'Dùng thẻ BaCl₂ hai vạch xanh ngọc ghép với thẻ CuSO₄ xanh biển.',
    visuals: {
      initialLiquidHex: '#0EA5E9',
      finalLiquidHex: '#67E8F9',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#FFFFFF',
      precipitateLabel: 'BaSO₄↓ trắng bền',
      hasExothermicGlow: false,
    },
  },
  {
    id: 'bacl2-agno3',
    title: 'Nhận biết ion Clorua bằng Bạc nitrat',
    equation: 'BaCl₂ + 2AgNO₃ → 2AgCl↓ + Ba(NO₃)₂',
    category: 'kết tủa',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['BaCl2', 'AgNO3'],
    phenomenon:
      'Tạo ngay kết tủa trắng dày đặc AgCl không tan trong axit nitric loãng.',
    explanation:
      'Hai ion Cl⁻ trong phân tử BaCl₂ kết hợp với Ag⁺ tạo kết tủa bạc clorua màu trắng.',
    safetyNote: 'Tránh tiếp xúc trực tiếp với muối BaCl₂ và AgNO₃.',
    tmTrainingCue:
      'Dùng nền tối phía sau cốc nếu quay trực tiếp hiện tượng kết tủa trắng.',
    visuals: {
      initialLiquidHex: '#F1F5F9',
      finalLiquidHex: '#E2E8F0',
      hasGasBubbles: false,
      hasPrecipitate: true,
      precipitateHex: '#FFFFFF',
      precipitateLabel: 'AgCl↓ trắng',
      hasExothermicGlow: false,
    },
  },
  {
    id: 'na-hcl',
    title: 'Natri phản ứng mãnh liệt với Axit',
    equation: '2Na + 2HCl → 2NaCl + H₂↑',
    category: 'tỏa nhiệt',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 10 – 12',
    requiredCardIds: ['Na', 'HCl'],
    phenomenon:
      'Phản ứng xảy ra cực kỳ mãnh liệt, tỏa nhiệt lớn và giải phóng khí H₂ ồ ạt.',
    explanation:
      'Kim loại kiềm Na khử trực tiếp ion H⁺ trong axit nhanh hơn rất nhiều so với nước tinh khiết.',
    safetyNote:
      'Cảnh báo an toàn cao: KHÔNG thực hiện trực tiếp với Na lớn và HCl đặc; chỉ nên mô phỏng qua thẻ AI.',
    tmTrainingCue:
      'Ứng dụng tuyệt vời của Teachable Machine: mô phỏng phản ứng nguy hiểm bằng thẻ giấy an toàn tuyệt đối.',
    visuals: {
      initialLiquidHex: '#FEF3C7',
      finalLiquidHex: '#F1F5F9',
      hasGasBubbles: true,
      bubbleColorHex: '#FFFFFF',
      gasFormula: 'H₂↑',
      hasPrecipitate: false,
      hasExothermicGlow: true,
    },
  },
  {
    id: 'na-cuso4',
    title: 'Natri tác dụng với dung dịch Đồng(II) sunfat',
    equation: '2Na + 2H₂O + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄ + H₂↑',
    category: 'kết tủa',
    chapter: 'Vô cơ · Cơ bản',
    gradeLevel: 'Lớp 9 – 12',
    requiredCardIds: ['Na', 'CuSO4'],
    phenomenon:
      'Sủi bọt khí H₂ mạnh đồng thời xuất hiện kết tủa xanh lam Cu(OH)₂, không tạo ra kim loại đồng đỏ.',
    explanation:
      'Na ưu tiên tác dụng với nước trước tạo kiềm NaOH và H₂↑; sau đó NaOH mới trao đổi với CuSO₄ tạo kết tủa Cu(OH)₂↓.',
    safetyNote: 'Dùng mẩu Na rất nhỏ; đây là câu hỏi phân biệt kinh điển trong đề thi hóa học.',
    tmTrainingCue:
      'Giúp học sinh hiểu bản chất Na không đẩy được Cu trong dung dịch nước thông qua thí nghiệm thẻ AI.',
    visuals: {
      initialLiquidHex: '#0284C7',
      finalLiquidHex: '#E0F2FE',
      hasGasBubbles: true,
      bubbleColorHex: '#FFFFFF',
      gasFormula: 'H₂↑',
      hasPrecipitate: true,
      precipitateHex: '#0369A1',
      precipitateLabel: 'Cu(OH)₂↓ xanh lam',
      hasExothermicGlow: true,
    },
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question:
      'Khi không đặt bất kỳ thẻ hóa chất nào trước webcam, mô hình Teachable Machine vẫn nhận nhầm thành thẻ "Na" với độ tin cậy 78%. Nguyên nhân phổ biến nhất là gì?',
    options: [
      'Thiếu lớp "Background / Nền trống" khi thu thập dữ liệu huấn luyện',
      'Webcam có độ phân giải quá cao',
      'Phương trình hóa học chưa được cân bằng',
      'Số lượng Epochs đặt quá thấp (dưới 5)',
    ],
    correctIndex: 0,
    explanation:
      'Teachable Machine luôn cố phân loại khung hình vào một trong các lớp hiện có. Nếu không tạo thêm một lớp "Nen_trong" (Background) chứa ảnh mặt bàn trống, mô hình buộc phải gán nhãn thẻ gần giống nhất.',
  },
  {
    id: 'q2',
    question:
      'Vì sao trong code kích hoạt phản ứng hóa học, chúng ta nên dùng ngưỡng tin cậy (threshold ≥ 0.85) và đếm số khung hình ổn định liên tiếp?',
    options: [
      'Để tăng tốc độ quay của webcam lên 120 FPS',
      'Tránh phản ứng bị kích hoạt nhầm do nhiễu thoáng qua trong 1 khung hình',
      'Để Teachable Machine tự động pha chế hóa chất thật',
      'Bắt buộc bởi chuẩn HTML5 Canvas',
    ],
    correctIndex: 1,
    explanation:
      'Khi tay người di chuyển thẻ qua camera, xác suất có thể nhấp nháy trong 1–2 khung hình. Kiểm tra xác suất ≥ 85% liên tục trong 8–10 khung hình giúp phản ứng kích hoạt mượt mà và chính xác.',
  },
  {
    id: 'q3',
    question:
      'Để Teachable Machine phân biệt chính xác 2 thẻ dung dịch đều trong suốt là "HCl" và "NaOH" in trên giấy trắng, giải pháp thiết kế thẻ nào hiệu quả nhất?',
    options: [
      'Dùng cùng một phông chữ mảnh màu xám cho cả hai thẻ',
      'Chỉ chụp ảnh thẻ từ một góc duy nhất cố định',
      'Kết hợp ký hiệu hình học khác biệt và dải màu tương phản rõ trên mỗi thẻ',
      'Tắt toàn bộ đèn phòng khi thu thập ảnh mẫu',
    ],
    correctIndex: 2,
    explanation:
      'Mạng nơ-ron thị giác (MobileNet trong Teachable Machine) phân biệt đặc trưng hình khối và màu sắc rất tốt. Thêm tam giác hổ phách cho HCl và hình thoi tím cho NaOH giúp độ chính xác đạt trên 97%.',
  },
  {
    id: 'q4',
    question:
      'Sau khi huấn luyện xong trên teachablemachine.withgoogle.com, định dạng xuất nào tiện lợi nhất để nhúng ngay vào ứng dụng web JavaScript / p5.js?',
    options: [
      'Xuất file văn bản .txt chứa công thức hóa học',
      'Upload (sharable link) từ TensorFlow.js để lấy URL model.json và metadata.json',
      'Xuất ảnh PNG của biểu đồ Loss',
      'Lưu trực tiếp thành file .exe',
    ],
    correctIndex: 1,
    explanation:
      'Chọn Export Model → TensorFlow.js → Upload (sharable link) sẽ cấp cho bạn một URL dạng https://teachablemachine.withgoogle.com/models/XXXX/ để nạp trực tiếp vào tmImage.load() trên trình duyệt.',
  },
];
