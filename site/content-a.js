export const modulesA = [
  {
    id: 1,
    title: ["5G architecture", "Kiến trúc 5G"],
    lessons: [
      {
        id: "phone-to-network",
        title: ["How your phone connects", "Điện thoại kết nối thế nào?"],
        summary: [
          "Follow a request from your phone to a web server and back.",
          "Theo dõi một yêu cầu từ điện thoại đến máy chủ web và phản hồi gửi về."
        ],
        book: [["1.4", 15], ["1.4.3", 19], ["1.5.1", 30], ["1.6.4", 51]],
        specs: [["23.501", "4.2"], ["38.300", "4"]],
        steps: [
          {
            title: ["Meet the 5G network", "Làm quen với mạng 5G"],
            body: [
              "You tap a link to open a web page. Your phone (UE) sends a request to a base station (gNB). The base station forwards it to the 5G Core (5GC).",
              "Bạn chạm vào một đường dẫn để mở trang web. Điện thoại (UE) gửi yêu cầu đến trạm gốc (gNB). Trạm gốc chuyển tiếp yêu cầu đến mạng lõi 5G (5GC)."
            ],
            detail: [
              "Assume your phone has already registered and has an internet connection. This is a standalone 5G network. The gNB belongs to the radio access network, called NG-RAN. The web server sits in a data network beyond the 5G Core.",
              "Giả sử điện thoại đã đăng ký với mạng và có kết nối Internet. Đây là mạng 5G độc lập (Standalone). gNB thuộc mạng truy nhập vô tuyến, gọi là NG-RAN. Máy chủ web nằm trong mạng dữ liệu bên ngoài mạng lõi 5G."
            ]
          },
          {
            title: ["Your phone sends a request", "Điện thoại gửi yêu cầu"],
            body: [
              "A phone is one kind of user equipment, or UE. Its browser prepares the request. The modem turns the bits into a radio signal and sends it over the uplink.",
              "Điện thoại là một loại thiết bị người dùng (UE). Trình duyệt tạo yêu cầu. Modem biến các bit thành tín hiệu vô tuyến rồi phát trên đường lên (uplink)."
            ],
            detail: [
              "The radio interface between UE and gNB is called Uu. Before sending data, the UE needs a usable radio resource. In this example, the gNB assigns a time interval and a set of frequencies in an uplink grant.",
              "Giao diện vô tuyến giữa UE và gNB có tên là Uu. Để gửi dữ liệu, UE cần có tài nguyên vô tuyến. Trong ví dụ này, gNB cấp cho UE một khoảng thời gian và một tập tần số bằng lệnh cấp phát đường lên (uplink grant)."
            ]
          },
          {
            title: ["The gNB shares the air", "gNB chia sẻ tài nguyên vô tuyến"],
            body: [
              "Several phones can share a cell. The gNB schedules their transmissions, listens for your signal on the assigned resources and recovers your data before forwarding it toward the core.",
              "Nhiều điện thoại dùng chung một ô (cell). gNB lập lịch truyền, thu tín hiệu của bạn trên tài nguyên đã cấp và khôi phục dữ liệu để chuyển về mạng lõi."
            ],
            detail: [
              "The physical layer, PHY or Layer 1, converts between bits and radio waveforms. The gNB receives the waveform, estimates how the radio channel changed it, then demodulates and decodes it. A failed error check can trigger a retransmission.",
              "Lớp vật lý (PHY hay Layer 1) chuyển đổi giữa các bit và dạng sóng vô tuyến. gNB thu dạng sóng, ước lượng tác động của kênh truyền rồi giải điều chế và giải mã. Nếu phát hiện lỗi, hệ thống có thể yêu cầu truyền lại."
            ]
          },
          {
            title: ["The core routes the packet", "Mạng lõi định tuyến gói tin"],
            body: [
              "Inside the core, the User Plane Function (UPF) forwards your packet toward the web server. Other core functions manage your registration and set up the path your data follows.",
              "Trong mạng lõi, chức năng mặt phẳng người dùng (UPF) chuyển gói tin đến mạng chứa máy chủ web. Các chức năng khác quản lý việc đăng ký và thiết lập đường đi cho dữ liệu."
            ],
            detail: [
              "The Access and Mobility Management Function (AMF) handles registration and mobility. The Session Management Function (SMF) sets up the data session and programs the UPF over N4. The UPF exchanges user packets with the gNB over N3 and the data network over N6.",
              "AMF quản lý truy nhập, đăng ký và di động. SMF quản lý phiên, thiết lập phiên dữ liệu và cấu hình UPF qua N4. UPF trao đổi gói tin người dùng với gNB qua N3 và với mạng dữ liệu qua N6."
            ]
          },
          {
            title: ["Follow the page back", "Theo dõi dữ liệu trả về"],
            body: [
              "Select Downlink to follow a packet of the web page back to your phone. The server sends it through the UPF to the gNB, which transmits it over the radio link.",
              "Chọn Đường xuống để theo dõi một gói dữ liệu của trang web trở về điện thoại. Máy chủ gửi gói qua UPF đến gNB. Từ đó, gNB phát gói qua liên kết vô tuyến."
            ],
            detail: [
              "The page travels on the user plane. On the control plane, messages between the gNB and AMF use the N2 interface to manage the UE’s connection. When the UE moves, neighbouring gNBs can exchange XnAP messages over Xn to coordinate a handover.",
              "Nội dung trang đi trên mặt phẳng người dùng. Trên mặt phẳng điều khiển, gNB và AMF trao đổi bản tin qua N2 để quản lý kết nối của UE. Khi UE di chuyển, các gNB lân cận có thể trao đổi bản tin XnAP qua Xn để phối hợp chuyển giao."
            ]
          }
        ],
        quiz: {
          q: ["Which core function forwards the web page toward the gNB?", "Chức năng nào trong mạng lõi chuyển nội dung trang web về phía gNB?"],
          options: [["AMF", "AMF"], ["UPF", "UPF"], ["SMF", "SMF"]],
          correct: 1,
          why: [
            "The UPF forwards user packets over N3. The AMF manages access and mobility, while the SMF manages the session.",
            "UPF chuyển gói tin người dùng qua N3. AMF quản lý truy nhập và di động, còn SMF quản lý phiên."
          ]
        }
      },
      {
        id: "inside-the-gnb",
        title: ["Inside the gNB", "Bên trong gNB"],
        summary: [
          "Trace a control message and a web packet through the base station.",
          "Theo dõi một bản tin điều khiển và một gói dữ liệu web đi qua trạm gốc."
        ],
        book: [["1.5.3", 35], ["1.5.4", 38], ["1.7", 56], ["5", 248]],
        specs: [["38.401", "6"], ["38.300", "4.4"], ["38.300", "6"]],
        steps: [
          {
            title: ["Split the base station", "Tách chức năng của trạm gốc"],
            body: [
              "Open the gNB to see two logical units. The central unit (CU) manages higher-level protocols. The distributed unit (DU) handles time-sensitive processing for one or more cells.",
              "Một gNB có thể gồm hai khối chức năng. Khối tập trung (CU) xử lý các giao thức lớp trên. Khối phân tán (DU) đảm nhiệm các tác vụ cần phản hồi nhanh cho một hoặc nhiều ô."
            ],
            detail: [
              "One CU can serve several DUs through the F1 interface. The split sits between PDCP in the CU and RLC in the DU. The DU also hosts MAC and PHY. An engineer tracing downlink data across F1 observes packets before the DU schedules the radio transmission.",
              "Một CU có thể phục vụ nhiều DU qua giao diện F1. Điểm phân tách nằm giữa PDCP ở CU và RLC ở DU. DU cũng chứa MAC và PHY. Khi theo dõi đường xuống tại F1, kỹ sư thấy các gói trước khi DU lập lịch phát vô tuyến."
            ]
          },
          {
            title: ["Separate control and data", "Tách điều khiển và dữ liệu"],
            body: [
              "The CU can split again. CU-CP manages the connection on the control plane. CU-UP handles user-plane packets. Both work with the DU, which shares radio resources between traffic and signaling.",
              "CU có thể tách tiếp thành CU-CP để điều khiển kết nối và CU-UP để xử lý gói tin người dùng. Cả hai phối hợp với DU để chia sẻ tài nguyên vô tuyến giữa dữ liệu và báo hiệu."
            ],
            detail: [
              "CU-CP coordinates CU-UP over E1 using E1AP. It signals the DU over F1-C using F1AP and the AMF over NG-C (N2) using NGAP. CU-UP carries the web packet through GTP-U tunnels on NG-U (N3) and F1-U.",
              "CU-CP phối hợp với CU-UP qua E1 bằng E1AP, báo hiệu với DU qua F1-C bằng F1AP và với AMF qua NG-C (N2) bằng NGAP. CU-UP chuyển gói dữ liệu web qua các đường hầm GTP-U trên NG-U (N3) và F1-U."
            ]
          },
          {
            title: ["Trace a control message", "Theo dõi bản tin điều khiển"],
            body: [
              "The UE and CU-CP use Radio Resource Control (RRC) messages to configure the radio link. A registration message has a longer journey. The gNB relays it to the AMF.",
              "UE và CU-CP dùng bản tin điều khiển tài nguyên vô tuyến (RRC) để cấu hình liên kết. Bản tin đăng ký đi xa hơn vì gNB còn phải chuyển bản tin đó đến AMF."
            ],
            detail: [
              "Registration uses Non-Access Stratum (NAS) signaling between the UE and AMF. On signaling radio bearer 1, the UE wraps the NAS message in RRC, then processes it through PDCP, RLC, MAC and PHY. CU-CP extracts NAS and forwards it in NGAP.",
              "Thủ tục đăng ký dùng báo hiệu NAS (Non-Access Stratum) giữa UE và AMF. Trên kênh mang báo hiệu SRB1, UE đóng gói NAS vào RRC rồi xử lý lần lượt qua PDCP, RLC, MAC và PHY. CU-CP lấy bản tin NAS ra và chuyển tiếp trong NGAP."
            ]
          },
          {
            title: ["Trace the web packet", "Theo dõi gói dữ liệu web"],
            body: [
              "For the web page, the CU-UP maps each packet to a radio bearer and protects it. The DU can divide the packet into smaller pieces to fit the next transmission.",
              "Để gửi trang web, CU-UP ánh xạ từng gói vào một kênh mang vô tuyến và bảo vệ gói tin. DU có thể chia gói thành các phần nhỏ để vừa với lần truyền kế tiếp."
            ],
            detail: [
              "SDAP maps a quality-of-service flow to a data radio bearer. PDCP assigns sequence numbers and can cipher the data. RLC segments the PDCP unit to fit available space. In acknowledged mode, RLC can also retransmit missing pieces.",
              "SDAP ánh xạ luồng có yêu cầu chất lượng dịch vụ (QoS) vào kênh mang dữ liệu (DRB). PDCP gán số thứ tự và có thể mã hóa bảo mật. RLC phân đoạn đơn vị dữ liệu PDCP cho vừa tài nguyên được cấp. Ở chế độ có xác nhận, RLC còn có thể truyền lại các đoạn bị thiếu."
            ]
          },
          {
            title: ["Cross the MAC–PHY boundary", "Từ MAC sang PHY"],
            body: [
              "MAC combines data from several logical channels into a transport block. PHY receives the block and scheduling parameters, adds error protection and places the resulting symbols onto radio resources.",
              "MAC ghép dữ liệu từ nhiều kênh logic thành một khối truyền tải (transport block). PHY nhận khối cùng các tham số lập lịch, thêm khả năng chống lỗi và ánh xạ các ký hiệu lên tài nguyên vô tuyến."
            ],
            detail: [
              "For a downlink packet, the logical channel DTCH feeds the transport channel DL-SCH. PHY sends the coded block on the physical channel PDSCH. A separate control channel, PDCCH, tells the UE which resources to decode. MAC manages retransmissions through hybrid ARQ (HARQ).",
              "Với gói tin đường xuống, kênh logic DTCH đưa dữ liệu vào kênh truyền tải DL-SCH. PHY phát khối đã mã hóa kênh trên kênh vật lý PDSCH. Kênh điều khiển PDCCH cho UE biết cần giải mã ở đâu. MAC quản lý truyền lại bằng cơ chế HARQ."
            ]
          }
        ],
        quiz: {
          q: ["A packet has crossed F1-U toward the radio. Which unit schedules it?", "Gói đã đi qua F1-U về phía vô tuyến. Khối nào lập lịch phát gói đó?"],
          options: [["CU-CP", "CU-CP"], ["CU-UP", "CU-UP"], ["DU", "DU"]],
          correct: 2,
          why: [
            "The DU hosts the MAC scheduler and PHY. The CU-UP has already processed this packet through SDAP and PDCP.",
            "DU chứa bộ lập lịch MAC và lớp PHY. Trước đó, CU-UP đã xử lý gói qua SDAP và PDCP."
          ]
        }
      }
    ]
  },
  {
    id: 2,
    title: ["OFDM and the grid", "OFDM và lưới tài nguyên"],
    lessons: [
      {
        id: "ofdm-time",
        title: ["How 5G divides time", "5G chia thời gian thế nào?"],
        summary: [
          "See how changing the space between frequencies changes the duration of a slot.",
          "Xem khoảng cách giữa các tần số ảnh hưởng đến thời lượng một khe như thế nào."
        ],
        book: [["2.1", 102], ["2.2", 106], ["2.8", 132], ["2.9.1", 136]],
        specs: [["38.211", "4.2"], ["38.211", "4.3"], ["38.211", "5.3.1"]],
        steps: [
          {
            title: ["Send many tones together", "Phát đồng thời nhiều sóng mang con"],
            body: [
              "Imagine splitting a fast stream of data across many closely spaced radio tones. Each tone, called a subcarrier, carries its own value during the same short interval.",
              "Hãy hình dung một luồng dữ liệu tốc độ cao được chia cho nhiều sóng mang con đặt sát nhau. Trong cùng một khoảng thời gian ngắn, mỗi sóng mang con truyền một giá trị riêng."
            ],
            detail: [
              "In orthogonal frequency division multiplexing (OFDM), the spacing Δf between adjacent tones equals 1 divided by the useful symbol duration. At Δf = 30 kHz, adjacent tones differ by exactly one cycle in 33.33 µs. This lets a synchronized receiver separate them.",
              "Trong kỹ thuật ghép kênh phân chia theo tần số trực giao (OFDM), khoảng cách Δf là nghịch đảo thời gian hữu ích của ký hiệu. Với Δf = 30 kHz, hai sóng kề nhau lệch đúng một chu kỳ trong 33,33 µs. Nhờ vậy, máy thu đã đồng bộ có thể tách chúng."
            ]
          },
          {
            title: ["Leave room for echoes", "Chừa khoảng cho tín hiệu phản xạ"],
            body: [
              "A reflection from a building reaches your phone slightly late. The transmitter copies the end of each OFDM symbol to its front. This short cyclic prefix (CP) helps absorb the delay.",
              "Tín hiệu phản xạ từ tòa nhà đến điện thoại hơi muộn. Máy phát sao chép phần cuối của mỗi ký hiệu OFDM lên đầu. Tiền tố chu kỳ (CP) này giúp giảm ảnh hưởng của độ trễ."
            ],
            detail: [
              "The transmitter uses an inverse fast Fourier transform (IFFT) to build the waveform, then adds the CP. The receiver discards the CP and applies an FFT. With suitable timing, echoes within the CP leave the useful interval free of interference from the preceding symbol.",
              "Máy phát dùng phép biến đổi Fourier nhanh ngược (IFFT) để tạo dạng sóng rồi thêm CP. Máy thu bỏ CP và thực hiện FFT. Khi căn thời gian phù hợp, các tia phản xạ có độ trễ trong giới hạn CP không làm ký hiệu trước gây nhiễu lên phần hữu ích."
            ]
          },
          {
            title: ["Start with a radio frame", "Bắt đầu từ khung vô tuyến"],
            body: [
              "A radio frame lasts 10 milliseconds. Divide it into ten equal subframes, each lasting 1 millisecond. These two time intervals stay fixed as you change the subcarrier spacing.",
              "Một khung vô tuyến dài 10 mili giây, gồm 10 khung con bằng nhau, mỗi khung con dài 1 mili giây. Hai khoảng thời gian này giữ nguyên khi bạn đổi khoảng cách sóng mang con."
            ],
            detail: [
              "Subframes are numbered 0 through 9. A system frame number (SFN) identifies the frame modulo 1024. At 10 ms per frame, the counter returns to zero every 10.24 seconds. The UE uses the SFN to locate periodic events.",
              "Các khung con được đánh số từ 0 đến 9. Số khung hệ thống (SFN) được tính theo modulo 1024. Với mỗi khung dài 10 ms, bộ đếm trở về 0 sau mỗi 10,24 giây. UE dùng SFN để xác định thời điểm các sự kiện định kỳ."
            ]
          },
          {
            title: ["Zoom into a slot", "Phóng to một khe"],
            body: [
              "Our cell uses 30 kHz spacing. Two slots fit in one subframe, so each slot lasts 0.5 ms. With normal CP, each slot contains 14 OFDM symbols numbered 0 through 13.",
              "Ô đang xét dùng khoảng cách 30 kHz. Mỗi khung con chứa hai khe (slot), nên mỗi khe dài 0,5 ms. Với CP thường, một khe có 14 ký hiệu OFDM, đánh số từ 0 đến 13."
            ],
            detail: [
              "A 10 ms frame contains 20 slots here. Including the cyclic prefixes gives an average of 500 µs ÷ 14 ≈ 35.71 µs per symbol. Our cell uses time division duplexing (TDD) in band n78, so the uplink and downlink use the same frequencies at different times.",
              "Một khung 10 ms có 20 khe. Tính cả CP, mỗi ký hiệu dài trung bình 500 µs ÷ 14 ≈ 35,71 µs. Ô đang xét dùng chế độ song công phân chia theo thời gian (TDD) trên băng n78. Vì vậy, đường lên và đường xuống dùng cùng tần số ở các thời điểm khác nhau."
            ]
          },
          {
            title: ["Change the numerology", "Đổi bộ tham số numerology"],
            body: [
              "Compare 15, 30 and 60 kHz subcarrier spacing (SCS). Each time you double the spacing, the useful symbol duration halves and twice as many normal-CP slots fit in a subframe.",
              "So sánh khoảng cách sóng mang con (SCS) 15, 30 và 60 kHz. Mỗi lần tăng gấp đôi SCS, thời gian hữu ích của ký hiệu giảm một nửa, số khe CP thường trong khung con tăng gấp đôi."
            ],
            detail: [
              "The numerology index μ sets SCS = 15 × 2^μ kHz. For μ = 0, 1 and 2, the slot durations are 1, 0.5 and 0.25 ms. At 60 kHz, extended CP is another option with 12 symbols per slot.",
              "Chỉ số numerology μ xác định SCS bằng 15 kHz nhân với 2 mũ μ. Với μ = 0, 1 và 2, thời lượng khe lần lượt là 1, 0,5 và 0,25 ms. Ở 60 kHz, có thể dùng CP mở rộng với 12 ký hiệu mỗi khe."
            ]
          }
        ],
        quiz: {
          q: ["How many normal-CP slots fit in 1 ms at 60 kHz?", "Với SCS 60 kHz và CP thường, 1 ms chứa bao nhiêu khe?"],
          options: [["4 slots", "4 khe"], ["2 slots", "2 khe"], ["14 slots", "14 khe"]],
          correct: 0,
          why: [
            "At 60 kHz, μ = 2. Four 0.25 ms slots fill one 1 ms subframe. The number 14 counts symbols within each slot.",
            "Ở 60 kHz, μ = 2. Bốn khe dài 0,25 ms vừa một khung con 1 ms. Số 14 là số ký hiệu trong mỗi khe."
          ]
        }
      },
      {
        id: "resource-grid",
        title: ["Read the resource grid", "Đọc lưới tài nguyên"],
        summary: [
          "Locate one transmission inside the carrier, bandwidth part and slot.",
          "Xác định vị trí một lần truyền trong sóng mang, phần băng thông và khe."
        ],
        book: [["2.3", 113], ["2.3.2", 116], ["2.3.3", 118], ["2.4", 119]],
        specs: [["38.211", "4.4"], ["38.101-1", "5.3.2"], ["38.214", "5.1.2"]],
        steps: [
          {
            title: ["Choose one square", "Chọn một ô trên lưới"],
            body: [
              "Find one subcarrier during one OFDM symbol. That intersection is a resource element (RE). Each RE can carry a complex value, such as a data symbol or a known reference symbol.",
              "Tìm một sóng mang con trong một ký hiệu OFDM. Giao điểm đó là phần tử tài nguyên (RE). Mỗi RE có thể mang một giá trị phức, chẳng hạn ký hiệu dữ liệu hoặc ký hiệu tham chiếu đã biết."
            ],
            detail: [
              "A pair of indices (k, l) identifies frequency and time on the grid for one antenna port and numerology. For example, k = 5 and l = 2 mean the sixth subcarrier and third OFDM symbol when both axes start at zero.",
              "Cặp chỉ số (k, l) xác định tần số và thời gian trên lưới ứng với một cổng ăng-ten và một numerology. Ví dụ, k = 5 và l = 2 chỉ sóng mang con thứ sáu và ký hiệu OFDM thứ ba khi hai trục bắt đầu từ 0."
            ]
          },
          {
            title: ["Group twelve subcarriers", "Gom 12 sóng mang con"],
            body: [
              "Twelve adjacent subcarriers make one resource block (RB). At 30 kHz spacing, they occupy 360 kHz. Select that same block across all 14 symbols of a slot to count 168 REs.",
              "Mười hai sóng mang con liên tiếp tạo thành một khối tài nguyên (RB). Với SCS 30 kHz, khối rộng 360 kHz. Chọn khối này trên cả 14 ký hiệu của khe để đếm được 168 RE."
            ],
            detail: [
              "An RB defines a frequency width. The scheduler separately chooses the time interval. One RB over two symbols gives 12 × 2 = 24 REs. Over a full normal-CP slot it gives 12 × 14 = 168, including any positions reserved for other signals.",
              "RB xác định độ rộng theo tần số. Bộ lập lịch chọn riêng khoảng thời gian. Một RB qua hai ký hiệu có 12 × 2 = 24 RE. Qua cả khe CP thường, ta có 12 × 14 = 168 RE, bao gồm cả các vị trí dành cho tín hiệu khác."
            ]
          },
          {
            title: ["Fit the grid in 20 MHz", "Đặt lưới vào kênh 20 MHz"],
            body: [
              "For the example 20 MHz channel at 30 kHz spacing, the maximum transmission bandwidth covers 51 RBs. That gives 612 subcarriers, with some room left at the channel edges.",
              "Với kênh 20 MHz và SCS 30 kHz, băng thông truyền tối đa gồm 51 RB. Ta có 612 sóng mang con và vẫn còn khoảng bảo vệ ở hai biên của kênh."
            ],
            detail: [
              "Look up the RB count in TS 38.101-1, table 5.3.2-1. Multiplying 51 × 12 × 30 kHz gives 18.36 MHz. The remaining bandwidth provides room for guard bands. Changing the spacing also changes the table entry for the same channel bandwidth.",
              "Tra số RB trong bảng 5.3.2-1 của TS 38.101-1. Phép tính 51 × 12 × 30 kHz cho 18,36 MHz. Phần còn lại dành chỗ cho băng bảo vệ. Khi đổi SCS, cần tra lại số RB tương ứng dù độ rộng kênh giữ nguyên."
            ]
          },
          {
            title: ["Move the bandwidth part", "Dịch phần băng thông"],
            body: [
              "A bandwidth part (BWP) is a contiguous range of RBs with one numerology. The UE can work inside a smaller active BWP while the gNB uses the wider carrier for other devices.",
              "Phần băng thông (BWP) là dải RB liên tiếp dùng chung một numerology. UE có thể hoạt động trong BWP hẹp, còn gNB dùng phần khác của sóng mang để phục vụ các thiết bị khác."
            ],
            detail: [
              "Common resource blocks (CRBs) use Point A as the frequency reference. Physical resource blocks (PRBs) are numbered from zero inside the BWP. If a 24-RB BWP begins at CRB 8, local PRB 0 maps to CRB 8 and PRB 23 to CRB 31.",
              "Khối tài nguyên chung (CRB) lấy Point A làm mốc tần số. Khối tài nguyên vật lý (PRB) được đánh số từ 0 trong BWP. Nếu BWP rộng 24 RB bắt đầu tại CRB 8 thì PRB 0 ứng với CRB 8 và PRB 23 ứng với CRB 31."
            ]
          },
          {
            title: ["Count a downlink allocation", "Đếm tài nguyên được cấp"],
            body: [
              "Suppose the gNB assigns 10 PRBs over symbols 2 through 13 in a downlink slot. The rectangle contains 1,440 REs. Some positions must carry reference signals for the receiver.",
              "Giả sử gNB cấp 10 PRB từ ký hiệu 2 đến ký hiệu 13 trong một khe đường xuống. Hình chữ nhật có 1.440 RE. Máy thu cần một số vị trí để nhận tín hiệu tham chiếu."
            ],
            detail: [
              "There are 10 PRBs × 12 subcarriers × 12 symbols. Reserve 12 REs per PRB for demodulation reference signals (DM-RS). With no other overhead, that leaves 1,440 − 120 = 1,320 REs for data. We will use this allocation to size a transport block.",
              "Tổng số là 10 PRB × 12 sóng mang con × 12 ký hiệu. Dành 12 RE mỗi PRB cho tín hiệu tham chiếu giải điều chế (DM-RS). Nếu không có phần tài nguyên phụ nào khác, còn 1.440 − 120 = 1.320 RE cho dữ liệu. Ta sẽ dùng con số này để tính kích thước khối truyền tải."
            ]
          }
        ],
        quiz: {
          q: ["A BWP starts at CRB 8. Which CRB contains local PRB 5?", "BWP bắt đầu tại CRB 8. PRB 5 trong BWP ứng với CRB nào?"],
          options: [["CRB 5", "CRB 5"], ["CRB 12", "CRB 12"], ["CRB 13", "CRB 13"]],
          correct: 2,
          why: [
            "Add the BWP start to the local index. PRB 0 starts at CRB 8, so PRB 5 is at 8 + 5 = 13.",
            "Cộng vị trí đầu BWP với chỉ số cục bộ. PRB 0 bắt đầu tại CRB 8 nên PRB 5 nằm ở 8 + 5 = 13."
          ]
        }
      }
    ]
  },
  {
    id: 3,
    title: ["Cell search", "Tìm kiếm ô"],
    lessons: [
      {
        id: "sync-sequences",
        title: ["Build a cell identity", "Tạo mã nhận dạng ô"],
        summary: [
          "Generate two synchronization signals and combine their indices to identify cell 17.",
          "Tạo hai tín hiệu đồng bộ rồi kết hợp các chỉ số để nhận dạng ô 17."
        ],
        book: [["3.2", 142], ["3.4", 146]],
        specs: [["38.211", "7.4.2"], ["38.211", "7.4.3.1"]],
        steps: [
          {
            title: ["Start with three patterns", "Bắt đầu với ba mẫu tín hiệu"],
            body: [
              "When a phone first listens to a cell, it needs a pattern it already knows. Every NR cell sends one of three versions of the primary synchronization signal (PSS).",
              "Khi mới dò một ô, điện thoại cần một mẫu tín hiệu đã biết để đối chiếu. Mỗi ô NR phát một trong ba phiên bản của tín hiệu đồng bộ sơ cấp (PSS)."
            ],
            detail: [
              "Each PSS consists of 127 values, all +1 or −1. Its index NID2 can be 0, 1 or 2. Our example uses NID2 = 2. Detecting that pattern still leaves 336 possible cell identities, so the UE needs a second signal.",
              "Mỗi PSS gồm 127 giá trị, mỗi giá trị bằng +1 hoặc −1. Chỉ số NID2 có thể là 0, 1 hoặc 2. Ví dụ dùng NID2 = 2. Khi nhận ra mẫu này, UE vẫn còn 336 khả năng cho mã nhận dạng ô và cần thêm một tín hiệu."
            ]
          },
          {
            title: ["Generate the PSS", "Tạo chuỗi PSS"],
            body: [
              "The gNB builds one repeating bit sequence, chooses a different starting point for each PSS and turns the bits into signs. The phone can generate the same three patterns locally.",
              "gNB tạo một chuỗi bit tuần hoàn, chọn điểm bắt đầu khác nhau cho từng PSS rồi đổi các bit thành dấu. Điện thoại có thể tự tạo đúng ba mẫu đó."
            ],
            detail: [
              "Set x[0…6] to 0,1,1,0,1,1,1. Compute x[i+7] as the XOR of x[i+4] and x[i], giving 1 when they differ and 0 otherwise. For n = 0…126, read index (n + 43 × NID2) mod 127. Convert 0 to +1 and 1 to −1. NID2 = 2 starts at index 86.",
              "Đặt x[0…6] bằng 0,1,1,0,1,1,1. Tính x[i+7] bằng phép XOR giữa x[i+4] và x[i]. Hai bit khác nhau cho 1, giống nhau cho 0. Với n = 0…126, đọc tại chỉ số (n + 43 × NID2) mod 127. Đổi 0 thành +1 và 1 thành −1. Với NID2 = 2, bắt đầu ở chỉ số 86."
            ]
          },
          {
            title: ["Find the identity group", "Tìm nhóm nhận dạng ô"],
            body: [
              "The secondary synchronization signal (SSS) helps the UE find the cell identity group, NID1. Our cell belongs to group 5, so the gNB generates the SSS using 5 and the PSS index 2.",
              "Tín hiệu đồng bộ thứ cấp (SSS) giúp UE tìm nhóm nhận dạng ô NID1. Ô đang xét thuộc nhóm 5, nên gNB tạo SSS từ giá trị 5 và chỉ số PSS bằng 2."
            ],
            detail: [
              "NID1 ranges from 0 to 335. Generate two 127-bit sequences, each starting with 1,0,0,0,0,0,0. For the next bit at i+7, sequence a takes the XOR of positions i and i+4. Sequence b uses positions i and i+1.",
              "NID1 nằm trong khoảng từ 0 đến 335. Tạo hai chuỗi dài 127 bit, cùng bắt đầu bằng 1,0,0,0,0,0,0. Để tính bit tại i+7, chuỗi a lấy XOR của hai vị trí i và i+4. Chuỗi b dùng hai vị trí i và i+1."
            ]
          },
          {
            title: ["Combine the two sequences", "Kết hợp hai chuỗi"],
            body: [
              "Start reading the two sequences at different offsets. Convert both to signs and multiply them in pairs. The resulting 127 signs form the SSS that accompanies our PSS.",
              "Đọc hai chuỗi từ hai vị trí lệch nhau. Đổi từng chuỗi thành các giá trị +1 hoặc −1 rồi nhân từng cặp. Chuỗi 127 giá trị thu được là SSS đi cùng PSS của ô."
            ],
            detail: [
              "The offsets are m0 = 15 × floor(NID1 ÷ 112) + 5 × NID2 and m1 = NID1 mod 112. Here m0 = 10 and m1 = 5. Pair a[10] with b[5], then a[11] with b[6]. Wrap each index modulo 127.",
              "Độ dịch là m0 = 15 × floor(NID1 ÷ 112) + 5 × NID2 và m1 = NID1 mod 112. Ở đây m0 = 10 và m1 = 5. Ghép a[10] với b[5], rồi a[11] với b[6]. Mỗi chỉ số quay vòng theo modulo 127."
            ]
          },
          {
            title: ["Calculate the PCI", "Tính PCI"],
            body: [
              "Each group contains three physical cell identities (PCIs). Multiply the group number by three and add the PSS index. Group 5 with PSS index 2 gives PCI 17.",
              "Mỗi nhóm chứa ba mã nhận dạng ô vật lý (PCI). Nhân số nhóm với ba rồi cộng chỉ số PSS. Nhóm 5 và chỉ số PSS bằng 2 cho PCI 17."
            ],
            detail: [
              "PCI = 3 × NID1 + NID2 = 3 × 5 + 2. With 336 groups and three choices in each, the range is 0…1007. Networks reuse these identities in different places. A UE also needs broadcast information to identify a cell globally.",
              "PCI = 3 × NID1 + NID2 = 3 × 5 + 2. Với 336 nhóm, mỗi nhóm có ba lựa chọn, PCI nằm trong khoảng 0…1007. Mạng có thể dùng lại PCI ở nơi khác. UE cần thêm thông tin quảng bá để nhận dạng ô trên toàn mạng."
            ]
          }
        ],
        quiz: {
          q: ["Keep NID2 = 2 and change NID1 to 6. What is the PCI?", "Giữ NID2 = 2 và đổi NID1 thành 6. PCI bằng bao nhiêu?"],
          options: [["18", "18"], ["20", "20"], ["8", "8"]],
          correct: 1,
          why: [
            "PCI = 3 × 6 + 2 = 20. Cells 17 and 20 use the same PSS and different SSS sequences.",
            "PCI = 3 × 6 + 2 = 20. Hai ô 17 và 20 dùng cùng PSS và hai chuỗi SSS khác nhau."
          ]
        }
      },
      {
        id: "cell-search",
        title: ["Find a cell in the air", "Dò tìm một ô vô tuyến"],
        summary: [
          "Use a known waveform to find timing, correct frequency error and recover the PCI.",
          "Dùng dạng sóng đã biết để tìm thời điểm, hiệu chỉnh sai lệch tần số và xác định PCI."
        ],
        book: [["2.5.2", 123], ["3.2", 142], ["3.4", 146]],
        specs: [["38.101-1", "5.4.3"], ["38.213", "4.1"], ["38.211", "7.4.2"]],
        steps: [
          {
            title: ["Tune to a likely frequency", "Dò một tần số có thể có tín hiệu"],
            body: [
              "Your phone has just powered on. It tunes to one of the allowed synchronization frequencies and collects samples. At this point it still needs to discover where the OFDM symbols begin.",
              "Điện thoại vừa bật nguồn. Máy dò một tần số đồng bộ được phép và thu các mẫu tín hiệu. Lúc này máy vẫn cần tìm thời điểm bắt đầu các ký hiệu OFDM."
            ],
            detail: [
              "For initial search, the UE can use a list of candidate frequencies called the synchronization raster. A Global Synchronization Channel Number (GSCN) indexes each position. In band n78, the UE looks for a synchronization signal block (SSB) with 30 kHz spacing.",
              "Khi tìm ô ban đầu, UE có thể dùng danh sách tần số ứng viên gọi là lưới tần số đồng bộ (synchronization raster). Mỗi vị trí có một chỉ số GSCN. Trong băng n78, UE tìm khối tín hiệu đồng bộ (SSB) có SCS 30 kHz."
            ]
          },
          {
            title: ["Look for a correlation peak", "Tìm đỉnh tương quan"],
            body: [
              "Slide each of the three known PSS waveforms across the received samples. A strong match creates a peak. The peak position estimates timing, and the winning pattern gives NID2.",
              "Trượt lần lượt ba dạng sóng PSS đã biết qua các mẫu thu. Khi khớp tốt, kết quả tương quan xuất hiện đỉnh. Vị trí đỉnh cho ước lượng thời gian, mẫu khớp nhất cho NID2."
            ],
            detail: [
              "One receiver design multiplies each received sample by the complex conjugate of a reference sample, sums those products and takes the magnitude. In our example, the strongest reliable peak belongs to PSS 2. Delayed reflections can produce nearby peaks.",
              "Một cách xử lý ở máy thu là nhân từng mẫu thu với số phức liên hợp của mẫu tham chiếu, cộng các tích rồi lấy độ lớn. Trong ví dụ này, đỉnh đáng tin cậy lớn nhất ứng với PSS 2. Các tín hiệu phản xạ có thể tạo đỉnh ở gần đó."
            ]
          },
          {
            title: ["Correct frequency offset", "Hiệu chỉnh lệch tần số"],
            body: [
              "The phone and the base station have separate oscillators. A mismatch makes the received signal rotate in phase. The receiver estimates this rotation and applies the opposite rotation before decoding.",
              "Điện thoại và trạm gốc dùng hai bộ dao động riêng. Sai lệch tần số làm pha tín hiệu thu quay theo thời gian. Máy thu ước lượng độ quay rồi bù theo chiều ngược lại trước khi giải mã."
            ],
            detail: [
              "For example, compare the cyclic prefix with the matching samples at the end of a symbol. At 30 kHz spacing the copies are 33.33 µs apart. A +3 kHz residual offset rotates phase by 360° × 3,000 × 0.00003333 ≈ 36° between them.",
              "Ví dụ, so sánh CP với các mẫu tương ứng ở cuối ký hiệu. Với SCS 30 kHz, hai bản sao cách nhau 33,33 µs. Độ lệch tần số còn dư +3 kHz làm pha quay 360° × 3.000 × 0,00003333 ≈ 36° giữa hai bản sao."
            ]
          },
          {
            title: ["Read the second signal", "Đọc tín hiệu thứ hai"],
            body: [
              "With timing and frequency roughly aligned, the UE separates the subcarriers using an FFT. It looks two symbols after the PSS for the SSS and compares the received pattern with the possible groups.",
              "Khi đã đồng bộ sơ bộ thời gian và tần số, UE dùng FFT để tách các sóng mang con. UE tìm SSS sau PSS hai ký hiệu rồi so sánh mẫu thu với các nhóm có thể có."
            ],
            detail: [
              "The PSS fixes NID2 = 2. The receiver tests 336 reference SSS sequences, one per group for that NID2. The strongest match is group 5. The pair gives PCI = 3 × 5 + 2 = 17, which the UE uses to locate PBCH reference symbols.",
              "PSS đã xác định NID2 = 2. Máy thu thử 336 chuỗi SSS tham chiếu, mỗi nhóm một chuỗi ứng với NID2 đó. Mẫu khớp nhất là nhóm 5. Từ đó có PCI = 3 × 5 + 2 = 17, dùng để tìm vị trí các ký hiệu tham chiếu của PBCH."
            ]
          },
          {
            title: ["Confirm the timing", "Xác nhận thời điểm đồng bộ"],
            body: [
              "The UE now knows the local symbol timing and cell identity. To place the block inside a radio frame, it uses reference signals and timing bits from the physical broadcast channel (PBCH).",
              "UE đã biết ranh giới ký hiệu và mã nhận dạng ô. Để đặt khối vào đúng vị trí trong khung vô tuyến, UE dùng tín hiệu tham chiếu và các bit thời gian của kênh quảng bá vật lý (PBCH)."
            ],
            detail: [
              "For our n78 Case C example, SSB index 0 starts at symbol 2 of a half-frame. Other candidates start later. The UE can try candidate PBCH reference sequences, refine the channel estimate and check the decoded block’s CRC. A failed check prompts another hypothesis or search.",
              "Trong ví dụ n78 trường hợp C, SSB chỉ số 0 bắt đầu ở ký hiệu số 2 của nửa khung. Các ứng viên khác bắt đầu muộn hơn. UE có thể thử các chuỗi tham chiếu PBCH, tinh chỉnh ước lượng kênh rồi kiểm tra CRC. Nếu lỗi, UE có thể thử giả thuyết khác hoặc dò lại."
            ]
          }
        ],
        quiz: {
          q: ["A reliable PSS peak gives NID2 = 2. What does the UE still need to calculate PCI?", "Đỉnh PSS tin cậy cho NID2 = 2. UE còn cần gì để tính PCI?"],
          options: [
            ["The identity group from SSS", "Nhóm nhận dạng từ SSS"],
            ["The size of the active BWP", "Kích thước BWP đang hoạt động"],
            ["The system frame number", "Số khung hệ thống"]
          ],
          correct: 0,
          why: [
            "PSS identifies one of three patterns. The SSS supplies NID1, the group index needed for 3 × NID1 + NID2.",
            "PSS xác định một trong ba mẫu. SSS cho chỉ số nhóm NID1 để tính 3 × NID1 + NID2."
          ]
        }
      }
    ]
  },
  {
    id: 4,
    title: ["Broadcast information", "Thông tin quảng bá"],
    lessons: [
      {
        id: "ssb-map",
        title: ["Explore the SSB", "Khám phá khối SSB"],
        summary: [
          "Place synchronization, broadcast data and reference signals on one grid.",
          "Đặt tín hiệu đồng bộ, dữ liệu quảng bá và tín hiệu tham chiếu trên cùng một lưới."
        ],
        book: [["3.3", 144], ["3.4", 146], ["3.7.1", 213]],
        specs: [["38.211", "7.4.3"], ["38.211", "7.4.1.4"], ["38.211", "7.3.3"]],
        steps: [
          {
            title: ["Outline the block", "Xác định phạm vi của khối"],
            body: [
              "The gNB groups its synchronization signals and broadcast channel into an SS/PBCH block, or SSB. The block spans four consecutive OFDM symbols and 240 adjacent subcarriers.",
              "gNB gom các tín hiệu đồng bộ và kênh quảng bá thành một khối SS/PBCH, gọi tắt là SSB. Khối này trải trên bốn ký hiệu OFDM liên tiếp và 240 sóng mang con liền nhau."
            ],
            detail: [
              "Use local indices l = 0…3 for time and k = 0…239 for frequency. That gives 960 REs. With 30 kHz spacing, the block spans 7.2 MHz. In our first Case C candidate, local symbols 0…3 correspond to slot symbols 2…5.",
              "Dùng chỉ số cục bộ l = 0…3 cho thời gian và k = 0…239 cho tần số. Tổng cộng có 960 RE. Với SCS 30 kHz, khối chiếm 7,2 MHz. Ở ứng viên đầu tiên của trường hợp C, các ký hiệu cục bộ 0…3 ứng với ký hiệu 2…5 trong khe."
            ]
          },
          {
            title: ["Place the PSS", "Đặt PSS"],
            body: [
              "The first symbol carries the PSS near the middle of the block. The receiver knows where the sequence sits relative to the SSB, even while it is searching for the block itself.",
              "Ký hiệu đầu tiên mang PSS gần giữa khối theo tần số. Dù vẫn đang dò tìm SSB, máy thu đã biết vị trí tương đối của chuỗi này trong khối."
            ],
            detail: [
              "At l = 0, map the 127 PSS values to k = 56…182 in increasing order. The inclusive count is 182 − 56 + 1 = 127. The 56 positions below and 57 positions above this range are set to zero.",
              "Tại l = 0, ánh xạ 127 giá trị PSS lần lượt vào k = 56…182 theo thứ tự tăng dần. Tính cả hai đầu được 182 − 56 + 1 = 127. Đặt 56 vị trí phía dưới và 57 vị trí phía trên dải này bằng 0."
            ]
          },
          {
            title: ["Align the SSS", "Căn vị trí SSS"],
            body: [
              "Move two OFDM symbols forward while keeping the same subcarriers. This is where the UE reads the SSS. Broadcast data and reference symbols share the outer edges of this symbol.",
              "Tiến hai ký hiệu OFDM và giữ nguyên dải sóng mang con. Đây là vị trí UE đọc SSS. Hai mép của ký hiệu này được dùng cho dữ liệu quảng bá và tín hiệu tham chiếu."
            ],
            detail: [
              "At l = 2, SSS occupies k = 56…182. The eight REs at k = 48…55 and nine at k = 183…191 are zero. Each outer region has 48 REs, so the two edges contribute 96 positions to the PBCH region.",
              "Tại l = 2, SSS chiếm k = 56…182. Tám RE ở k = 48…55 và chín RE ở k = 183…191 được đặt bằng 0. Mỗi mép còn 48 RE, nên hai mép góp tổng cộng 96 vị trí cho vùng PBCH."
            ]
          },
          {
            title: ["Locate PBCH reference signals", "Tìm tín hiệu tham chiếu PBCH"],
            body: [
              "The UE compares known demodulation reference signals (DM-RS) with their received values to estimate how the channel changed them. The PCI determines which subcarriers carry these reference symbols.",
              "UE so sánh tín hiệu tham chiếu giải điều chế (DM-RS) đã biết với giá trị thu được để ước lượng tác động của kênh. PCI xác định các sóng mang con mang ký hiệu tham chiếu."
            ],
            detail: [
              "The frequency shift v = PCI mod 4 equals 1 for PCI 17. Within the PBCH region, use every fourth subcarrier starting at k = 1. Symbols 1 and 3 each have 60 pilots. Symbol 2 has 12 on each edge, giving 144 in total.",
              "Độ dịch tần số v = PCI mod 4 bằng 1 với PCI 17. Trong vùng PBCH, cứ cách bốn sóng mang con lại đặt một DM-RS, bắt đầu từ k = 1. Ký hiệu 1 và 3 có 60 DM-RS mỗi ký hiệu. Ký hiệu 2 có 12 ở mỗi mép, tổng cộng 144."
            ]
          },
          {
            title: ["Count the PBCH data", "Đếm dữ liệu PBCH"],
            body: [
              "Remove the reference positions from the PBCH region. The gNB fills the remaining positions with broadcast symbols. Each symbol carries two coded bits through quadrature phase shift keying (QPSK).",
              "Loại các vị trí tham chiếu khỏi vùng PBCH. gNB điền ký hiệu quảng bá vào những vị trí còn lại. Mỗi ký hiệu mang hai bit đã mã hóa nhờ điều chế khóa dịch pha cầu phương (QPSK)."
            ],
            detail: [
              "The PBCH region contains 240 + 96 + 240 = 576 REs. Subtract 144 DM-RS positions to leave 432 data REs, or 864 coded bits. Check all 960 positions by adding 432 data, 144 pilots, 254 synchronization and 130 zero REs.",
              "Vùng PBCH chứa 240 + 96 + 240 = 576 RE. Trừ 144 vị trí DM-RS còn 432 RE dữ liệu, tương ứng 864 bit đã mã hóa. Kiểm tra đủ 960 vị trí bằng cách cộng 432 RE dữ liệu, 144 RE tham chiếu, 254 RE đồng bộ và 130 RE bằng 0."
            ]
          }
        ],
        quiz: {
          q: ["How many PBCH data REs remain in local symbol 2?", "Ký hiệu cục bộ số 2 còn bao nhiêu RE dữ liệu PBCH?"],
          options: [["96 RE", "96 RE"], ["72 RE", "72 RE"], ["24 RE", "24 RE"]],
          correct: 1,
          why: [
            "Two edges provide 96 REs. PBCH DM-RS uses 24 of them, leaving 72 data REs in this symbol.",
            "Hai mép cung cấp 96 RE. DM-RS của PBCH dùng 24 RE, nên ký hiệu này còn 72 RE dữ liệu."
          ]
        }
      },
      {
        id: "mib-to-sib1",
        title: ["From the MIB to SIB1", "Từ MIB đến SIB1"],
        summary: [
          "Follow the information your phone needs before it can request access.",
          "Theo dõi các thông tin điện thoại cần thu trước khi yêu cầu truy nhập."
        ],
        book: [["3.5.3", 161], ["6.1", 266], ["6.2", 269]],
        specs: [["38.212", "7.1"], ["38.331", "6.2.2"], ["38.213", "13"], ["38.331", "5.2"]],
        steps: [
          {
            title: ["Decode the broadcast channel", "Giải mã kênh quảng bá"],
            body: [
              "The UE uses PBCH reference signals to correct the received symbols. It converts them to bit estimates, undoes the channel coding and checks for errors before reading the Master Information Block (MIB).",
              "UE dùng tín hiệu tham chiếu PBCH để hiệu chỉnh các ký hiệu thu. Máy ước lượng các bit, giải mã kênh và kiểm tra lỗi trước khi đọc khối thông tin chính (MIB)."
            ],
            detail: [
              "The gNB combines a 24-bit higher-layer message with eight additional bits, including timing information. It interleaves and scrambles the payload, attaches a 24-bit CRC, then uses Polar coding and rate matching to produce 864 coded bits. The receiver reverses these operations.",
              "gNB ghép bản tin 24 bit từ lớp trên với tám bit bổ sung, trong đó có thông tin thời gian. Sau khi xen kẽ và xáo trộn, gNB thêm CRC 24 bit rồi dùng mã Polar và phối hợp tốc độ để tạo 864 bit mã hóa. Máy thu thực hiện theo chiều ngược lại."
            ]
          },
          {
            title: ["Read the MIB fields", "Đọc các trường trong MIB"],
            body: [
              "The MIB tells the UE whether the cell is barred, which common subcarrier spacing to use and where to begin looking for the control message that schedules System Information Block 1 (SIB1).",
              "MIB cho UE biết ô có bị cấm truy nhập hay không, khoảng cách sóng mang con chung cần dùng và nơi bắt đầu tìm bản tin điều khiển lập lịch cho khối thông tin hệ thống số 1 (SIB1)."
            ],
            detail: [
              "In FR1, subCarrierSpacingCommon = scs30or120 means 30 kHz. The MIB carries six high bits of the system frame number, with four low bits supplied separately by PBCH. For this cell, SIB1 is present and pdcch-ConfigSIB1 provides two four-bit indices.",
              "Trong FR1, subCarrierSpacingCommon = scs30or120 có nghĩa là 30 kHz. MIB mang sáu bit cao của số khung hệ thống, PBCH bổ sung riêng bốn bit thấp. Ô này phát SIB1 nên trường pdcch-ConfigSIB1 cung cấp hai chỉ số, mỗi chỉ số dài bốn bit."
            ]
          },
          {
            title: ["Find CORESET 0", "Xác định CORESET 0"],
            body: [
              "The first index selects a control resource set, or CORESET. This defines the frequency region and duration where the UE can find the first physical downlink control channel (PDCCH).",
              "Chỉ số đầu tiên chọn tập tài nguyên điều khiển (CORESET). Tập này xác định vùng tần số và thời lượng để UE có thể tìm kênh điều khiển vật lý đường xuống (PDCCH) đầu tiên."
            ],
            detail: [
              "Our SSB and PDCCH both use 30 kHz spacing. For the n78 example, controlResourceSetZero = 0 selects row 0 of TS 38.213 table 13-4. The row gives 24 RBs, two symbols and an offset of zero RBs from the common RB containing the lowest SSB subcarrier.",
              "SSB và PDCCH đều dùng SCS 30 kHz. Với băng n78 trong ví dụ, controlResourceSetZero = 0 chọn hàng 0 của bảng 13-4 trong TS 38.213. Hàng này cho 24 RB, hai ký hiệu và độ dịch 0 RB so với RB chung chứa sóng mang con thấp nhất của SSB."
            ]
          },
          {
            title: ["Find the monitoring time", "Tìm thời điểm giám sát"],
            body: [
              "The second index selects SearchSpace 0. Together with the SSB index, it tells the phone when to monitor the control region. The UE looks for a scheduling message addressed to all phones reading system information.",
              "Chỉ số thứ hai chọn SearchSpace 0. Kết hợp với chỉ số SSB, nó cho điện thoại biết khi nào cần giám sát vùng điều khiển. UE tìm bản tin lập lịch dành cho các máy đang đọc thông tin hệ thống."
            ],
            detail: [
              "For multiplexing pattern 1, searchSpaceZero = 0 gives O = 0, M = 1 and first symbol 0 in table 13-11 of TS 38.213. With SSB index 0, the monitoring window covers slots 0 and 1 of an even-numbered frame. The UE can use a later occurrence after decoding the MIB.",
              "Với mẫu ghép kênh 1, searchSpaceZero = 0 cho O = 0, M = 1 và ký hiệu đầu tiên là 0 theo bảng 13-11 trong TS 38.213. Với SSB chỉ số 0, cửa sổ giám sát gồm khe 0 và 1 của khung có số chẵn. Sau khi giải mã MIB, UE có thể đợi lần xuất hiện kế tiếp."
            ]
          },
          {
            title: ["Receive SIB1 on PDSCH", "Thu SIB1 trên PDSCH"],
            body: [
              "A valid control message points to resources on the physical downlink shared channel (PDSCH). There the UE reads SIB1, which describes cell access rules and the resources available for random access.",
              "Bản tin điều khiển hợp lệ chỉ đến tài nguyên trên kênh chia sẻ vật lý đường xuống (PDSCH). Tại đó, UE đọc SIB1 để biết quy tắc truy nhập ô và các tài nguyên dành cho truy nhập ngẫu nhiên."
            ],
            detail: [
              "The UE checks DCI format 1_0 with the system information identifier SI-RNTI. A system information indicator of 0 selects SIB1. The UE uses the signaled allocation and coding parameters to decode PDSCH, then reads the operator identities and common uplink configuration in SIB1.",
              "UE kiểm tra DCI định dạng 1_0 với mã nhận dạng thông tin hệ thống SI-RNTI. Trường chỉ thị thông tin hệ thống bằng 0 chọn SIB1. UE dùng tài nguyên và tham số mã hóa được báo hiệu để giải mã PDSCH, rồi đọc mã nhà mạng và cấu hình đường lên chung trong SIB1."
            ]
          }
        ],
        quiz: {
          q: ["The UE has decoded the MIB. Which channel tells it where SIB1 will be sent?", "UE đã giải mã MIB. Kênh nào cho biết SIB1 sẽ được phát ở đâu?"],
          options: [["PBCH", "PBCH"], ["PDSCH", "PDSCH"], ["PDCCH", "PDCCH"]],
          correct: 2,
          why: [
            "The MIB points to the CORESET and search space. The UE reads the scheduling information on PDCCH, then receives SIB1 itself on PDSCH.",
            "MIB chỉ đến CORESET và không gian tìm kiếm. UE đọc thông tin lập lịch trên PDCCH rồi thu nội dung SIB1 trên PDSCH."
          ]
        }
      }
    ]
  },
  {
    id: 5,
    title: ["Downlink control", "Điều khiển đường xuống"],
    lessons: [
      {
        id: "control-resources",
        title: ["Where to look for PDCCH", "Tìm PDCCH ở đâu?"],
        summary: [
          "Break a control region into the candidates your phone can monitor.",
          "Chia vùng điều khiển thành các ứng viên mà điện thoại có thể giám sát."
        ],
        book: [["3.5.1", 154], ["3.5.2", 157], ["3.5.3", 161], ["3.7.2", 214]],
        specs: [["38.211", "7.3.2"], ["38.211", "7.4.1.3"], ["38.213", "10.1"], ["38.213", "13"]],
        steps: [
          {
            title: ["Select a control region", "Chọn vùng điều khiển"],
            body: [
              "The gNB needs to tell each phone when and where it can receive data. A control resource set (CORESET) defines the part of the grid available for sending those instructions on PDCCH.",
              "gNB cần cho từng điện thoại biết thời điểm và vị trí có thể nhận dữ liệu. Tập tài nguyên điều khiển (CORESET) xác định phần lưới có thể dùng để gửi chỉ dẫn qua PDCCH."
            ],
            detail: [
              "Start with CORESET 0 from the MIB. Its 24 RBs span 8.64 MHz at 30 kHz spacing. The duration is two symbols. A connected UE can receive additional CORESET configurations through RRC, each with its own frequency resources, duration and mapping rules.",
              "Bắt đầu với CORESET 0 lấy từ MIB. Ở SCS 30 kHz, 24 RB chiếm 8,64 MHz và kéo dài hai ký hiệu. Khi đã kết nối, UE có thể nhận thêm cấu hình CORESET qua RRC. Mỗi cấu hình có tài nguyên tần số, thời lượng và quy tắc ánh xạ riêng."
            ]
          },
          {
            title: ["Count the REGs", "Đếm số REG"],
            body: [
              "One resource element group (REG) covers one RB during one OFDM symbol. In our control region, each of the 24 RBs contributes two REGs, giving 48 in total.",
              "Một nhóm phần tử tài nguyên (REG) chiếm một RB trong một ký hiệu OFDM. Trong vùng điều khiển đang xét, mỗi RB trong số 24 RB đóng góp hai REG, tổng cộng 48 REG."
            ],
            detail: [
              "A PDCCH REG contains 12 REs. Three are reference signals at subcarrier offsets 1, 5 and 9 within the RB. The UE uses these to estimate the channel. The remaining nine REs carry QPSK symbols, equivalent to 18 coded bits per REG.",
              "Một REG của PDCCH có 12 RE. Ba RE tại vị trí 1, 5 và 9 trong RB mang tín hiệu tham chiếu cho UE ước lượng kênh. Chín RE còn lại mang các ký hiệu QPSK, tương ứng 18 bit đã mã hóa trên mỗi REG."
            ]
          },
          {
            title: ["Build a CCE", "Ghép thành CCE"],
            body: [
              "Six REGs make one control channel element (CCE). This is the basic unit used to allocate PDCCH. With 48 REGs, our CORESET has eight CCEs, numbered 0 through 7.",
              "Sáu REG tạo thành một phần tử kênh điều khiển (CCE). Đây là đơn vị cơ bản để cấp phát PDCCH. Với 48 REG, CORESET đang xét có tám CCE, đánh số từ 0 đến 7."
            ],
            detail: [
              "Each CCE carries 6 × 9 = 54 QPSK symbols. The CCE-to-REG mapping determines their physical locations. CORESET 0 interleaves bundles of six REGs using interleaver size 2 and a PCI-dependent shift. Consecutive CCEs can therefore be separated in frequency.",
              "Mỗi CCE mang 6 × 9 = 54 ký hiệu QPSK. Quy tắc ánh xạ CCE sang REG xác định vị trí vật lý. CORESET 0 xen kẽ các bó sáu REG với kích thước bộ xen kẽ là 2 và độ dịch phụ thuộc PCI. Vì vậy, hai CCE liên tiếp có thể nằm cách xa nhau theo tần số."
            ]
          },
          {
            title: ["Try an aggregation level", "Chọn mức kết tập"],
            body: [
              "One PDCCH candidate occupies a group of CCEs. The number in that group is the aggregation level (AL). Using more CCEs for the same message gives the receiver more coded observations.",
              "Một ứng viên PDCCH chiếm một nhóm CCE. Số CCE trong nhóm gọi là mức kết tập (AL). Dùng nhiều CCE hơn cho cùng bản tin giúp máy thu có thêm các quan sát để giải mã."
            ],
            detail: [
              "NR supports AL 1, 2, 4, 8 and 16. At AL 4 a candidate uses 24 REGs, with 216 data REs and 72 reference REs. Our eight-CCE region has room for two disjoint AL 4 candidates. The search space determines which candidates the UE actually tests.",
              "NR hỗ trợ AL 1, 2, 4, 8 và 16. Với AL 4, một ứng viên dùng 24 REG gồm 216 RE dữ liệu và 72 RE tham chiếu. Vùng tám CCE đủ chỗ cho hai ứng viên AL 4 không chồng lấn. Không gian tìm kiếm xác định các ứng viên UE thực sự cần thử."
            ]
          },
          {
            title: ["Monitor a search space", "Giám sát không gian tìm kiếm"],
            body: [
              "The search space tells the UE when to listen and which candidates to try. The phone attempts to decode each relevant candidate and checks whether the resulting message is intended for it.",
              "Không gian tìm kiếm cho UE biết khi nào cần nghe và phải thử những ứng viên nào. Điện thoại giải mã thử từng ứng viên phù hợp rồi kiểm tra xem bản tin có dành cho mình hay không."
            ],
            detail: [
              "A common search space lets many UEs find messages such as the scheduling information for SIB1. A UE-specific search space can give each UE a different set of candidate locations. This trial process is called blind decoding because the actual transmission location is initially unknown.",
              "Không gian tìm kiếm chung cho phép nhiều UE tìm bản tin như thông tin lập lịch SIB1. Không gian tìm kiếm riêng có thể cho mỗi UE một tập vị trí ứng viên khác nhau. Quá trình thử này gọi là giải mã mù vì ban đầu UE chưa biết vị trí phát thực tế."
            ]
          }
        ],
        quiz: {
          q: ["How many REGs does one AL 4 candidate use?", "Một ứng viên AL 4 dùng bao nhiêu REG?"],
          options: [["24 REG", "24 REG"], ["4 REG", "4 REG"], ["48 REG", "48 REG"]],
          correct: 0,
          why: [
            "AL 4 means four CCEs. Each contains six REGs, so the candidate occupies 4 × 6 = 24 REGs.",
            "AL 4 nghĩa là bốn CCE. Mỗi CCE gồm sáu REG, nên ứng viên chiếm 4 × 6 = 24 REG."
          ]
        }
      },
      {
        id: "dci-chain",
        title: ["Encode a scheduling message", "Mã hóa bản tin lập lịch"],
        summary: [
          "Turn the instruction for receiving SIB1 into 216 PDCCH symbols.",
          "Biến chỉ dẫn thu SIB1 thành 216 ký hiệu trên PDCCH."
        ],
        book: [["3.5", 151], ["3.5.6", 173], ["3.7.2", 214]],
        specs: [["38.212", "7.3"], ["38.212", "5.4.1"], ["38.211", "7.3.2"]],
        steps: [
          {
            title: ["Assemble DCI fields", "Ghép các trường DCI"],
            body: [
              "Downlink control information (DCI) carries scheduling instructions. Format 1_0 can schedule a downlink transmission such as SIB1. Format 0_0 can give the UE an uplink grant, even though the instruction travels downlink.",
              "Thông tin điều khiển đường xuống (DCI) mang chỉ dẫn lập lịch. Định dạng 1_0 có thể lập lịch đường xuống cho SIB1. Định dạng 0_0 có thể cấp tài nguyên đường lên cho UE dù chính chỉ dẫn đi trên đường xuống."
            ],
            detail: [
              "For SIB1 in a 24-RB CORESET 0, there are 300 contiguous frequency allocations, requiring 9 bits. Add 4 bits for time, 1 for mapping, 5 for modulation and coding, 2 for redundancy version, 1 for the system information indicator and 15 reserved bits. Total payload is 37 bits.",
              "Với SIB1 và CORESET 0 rộng 24 RB, có 300 cách cấp dải tần liên tiếp, cần 9 bit. Thêm 4 bit thời gian, 1 bit ánh xạ, 5 bit điều chế và mã hóa, 2 bit phiên bản dư thừa, 1 bit chỉ thị thông tin hệ thống và 15 bit dự phòng. Tổng cộng 37 bit."
            ]
          },
          {
            title: ["Mask the CRC", "Xáo trộn CRC bằng RNTI"],
            body: [
              "The gNB appends a cyclic redundancy check (CRC) so the receiver can detect errors. It also combines part of that check with a radio network temporary identifier (RNTI) that indicates the intended recipient.",
              "gNB thêm mã kiểm tra dư thừa tuần hoàn (CRC) để máy thu phát hiện lỗi. Trạm kết hợp một phần CRC với mã nhận dạng tạm thời mạng vô tuyến (RNTI) để chỉ đối tượng nhận."
            ],
            detail: [
              "DCI uses CRC24C. The gNB prepends 24 ones for the CRC calculation only, then attaches the 24 parity bits to the 37-bit payload. It XORs the last 16 parity bits with SI-RNTI = 0xFFFF for system information. The result has 61 bits.",
              "DCI dùng CRC24C. gNB thêm tạm 24 bit 1 ở đầu khi tính CRC, rồi nối 24 bit kiểm tra vào 37 bit dữ liệu. Với thông tin hệ thống, 16 bit kiểm tra cuối được XOR với SI-RNTI = 0xFFFF. Kết quả dài 61 bit."
            ]
          },
          {
            title: ["Apply Polar coding", "Mã hóa Polar"],
            body: [
              "A Polar code gives the receiver redundancy to recover a message from noisy observations. The encoder places the message bits in selected positions and fixes the remaining input positions to known values.",
              "Mã Polar thêm phần dư thừa để máy thu khôi phục bản tin khi tín hiệu có nhiễu. Bộ mã hóa đặt các bit bản tin vào những vị trí được chọn và gán giá trị đã biết cho các vị trí đầu vào còn lại."
            ],
            detail: [
              "For K = 61 input bits and E = 432 transmitted bits, the DCI Polar construction selects a mother code of length N = 512. It interleaves the input, chooses reliable positions accounting for rate matching, fills frozen positions with zeros and applies the Polar transform.",
              "Với K = 61 bit đầu vào và E = 432 bit cần phát, bộ mã Polar của DCI chọn mã mẹ dài N = 512. Bộ mã xen kẽ đầu vào, chọn các vị trí tin cậy có xét đến phối hợp tốc độ, đặt các vị trí đóng băng bằng 0 rồi thực hiện biến đổi Polar."
            ]
          },
          {
            title: ["Fit the candidate", "Khớp với ứng viên"],
            body: [
              "Rate matching adjusts the number of coded bits to fit the selected PDCCH candidate. At aggregation level 4, the gNB has space for 432 coded bits, so it transmits a subset of the Polar output.",
              "Phối hợp tốc độ (rate matching) điều chỉnh số bit mã hóa cho vừa ứng viên PDCCH. Với mức kết tập 4, gNB có chỗ cho 432 bit mã hóa nên chỉ phát một phần đầu ra của bộ mã Polar."
            ],
            detail: [
              "Four CCEs × six REGs × nine data REs × two bits per QPSK symbol gives E = 432. Since E is below 512 and K/E = 61/432 is at most 7/16, this example uses puncturing. After sub-block interleaving, 80 positions are omitted.",
              "Bốn CCE × sáu REG × chín RE dữ liệu × hai bit mỗi ký hiệu QPSK cho E = 432. Vì E nhỏ hơn 512 và K/E = 61/432 không vượt quá 7/16, ví dụ này dùng kỹ thuật đục lỗ (puncturing). Sau khi xen kẽ khối con, 80 vị trí được bỏ qua."
            ]
          },
          {
            title: ["Map the PDCCH", "Ánh xạ PDCCH"],
            body: [
              "The gNB scrambles the 432 bits, pairs them into 216 QPSK symbols and maps them into the selected REGs. The UE uses nearby reference symbols to estimate the channel before decoding.",
              "gNB xáo trộn 432 bit, ghép từng cặp thành 216 ký hiệu QPSK rồi ánh xạ vào các REG đã chọn. UE dùng các ký hiệu tham chiếu lân cận để ước lượng kênh trước khi giải mã."
            ],
            detail: [
              "PDCCH bit scrambling and CRC masking are separate operations. For this common search space the scrambling sequence uses the PCI and an RNTI parameter of zero. After descrambling and Polar decoding, the UE checks the CRC with SI-RNTI and reads the PDSCH assignment.",
              "Xáo trộn bit PDCCH và che CRC là hai thao tác riêng. Với không gian tìm kiếm chung này, chuỗi xáo trộn dùng PCI và tham số RNTI bằng 0. Sau khi giải xáo trộn và giải mã Polar, UE kiểm tra CRC bằng SI-RNTI rồi đọc chỉ dẫn cấp phát PDSCH."
            ]
          }
        ],
        quiz: {
          q: ["The same message now uses AL 8. How many coded bits fit?", "Vẫn bản tin đó nhưng chuyển sang AL 8. Có thể phát bao nhiêu bit mã hóa?"],
          options: [["512 bits", "512 bit"], ["432 bits", "432 bit"], ["864 bits", "864 bit"]],
          correct: 2,
          why: [
            "Each CCE carries 108 coded bits. Eight CCEs carry 864. Rate matching can repeat bits when the allocation exceeds the mother code length.",
            "Mỗi CCE mang 108 bit mã hóa. Tám CCE mang 864 bit. Phối hợp tốc độ có thể lặp bit khi số bit cần phát vượt quá chiều dài mã mẹ."
          ]
        }
      }
    ]
  },
  {
    id: 6,
    title: ["Downlink data", "Dữ liệu đường xuống"],
    lessons: [
      {
        id: "transport-block",
        title: ["Size a transport block", "Tính kích thước khối truyền tải"],
        summary: [
          "Work out how a 304-bit transport block becomes 2,640 coded bits on PDSCH.",
          "Tìm hiểu cách một khối truyền tải 304 bit tạo ra 2.640 bit mã hóa trên PDSCH."
        ],
        book: [["3.6.1", 186], ["3.6.2", 187], ["3.6.3", 190]],
        specs: [["38.214", "5.1.3"], ["38.212", "7.2"], ["38.212", "5.2.2"], ["38.212", "5.4.2"]],
        steps: [
          {
            title: ["Count usable resources", "Đếm tài nguyên khả dụng"],
            body: [
              "Return to the web page on a connected phone. A downlink assignment covers 10 PRBs for 12 OFDM symbols. First count how many resource elements are available for the coded data.",
              "Quay lại trang web trên điện thoại đã kết nối. Một lần cấp phát đường xuống gồm 10 PRB trong 12 ký hiệu OFDM. Trước tiên, hãy đếm số phần tử tài nguyên có thể mang dữ liệu đã mã hóa."
            ],
            detail: [
              "Each PRB has 12 × 12 = 144 REs in this interval. Subtract 12 DM-RS REs per PRB and assume zero additional overhead. The result, 132 REs per PRB, is below the 156-RE cap for the transport block size calculation. Across 10 PRBs, NRE = 1,320.",
              "Mỗi PRB có 12 × 12 = 144 RE trong khoảng này. Trừ 12 RE cho DM-RS mỗi PRB và giả sử không có tài nguyên phụ khác. Còn 132 RE mỗi PRB, thấp hơn mức trần 156 RE khi tính kích thước khối truyền tải. Với 10 PRB, NRE = 1.320."
            ]
          },
          {
            title: ["Choose the block size", "Xác định kích thước khối"],
            body: [
              "The modulation and coding scheme (MCS) determines the number of bits per symbol and the target code rate. Together with the available REs and layer count, these give a transport block size (TBS) of 304 bits.",
              "Sơ đồ điều chế và mã hóa (MCS) xác định số bit trên mỗi ký hiệu và tỷ lệ mã mục tiêu. Kết hợp với số RE khả dụng và số lớp truyền, ta có kích thước khối truyền tải (TBS) là 304 bit."
            ],
            detail: [
              "MCS table 1, index 0 gives QPSK (Qm = 2) and R = 120/1024. With one layer, Ninfo = 1,320 × 2 × 120/1024 = 309.375. Quantize down in steps of eight to 304. Table 5.1.3.2-1 in TS 38.214 contains 304, so MAC supplies 38 bytes.",
              "Bảng MCS 1, chỉ số 0 cho QPSK (Qm = 2) và R = 120/1024. Với một lớp, Ninfo = 1.320 × 2 × 120/1024 = 309,375. Lượng tử hóa xuống theo bước tám được 304. Bảng 5.1.3.2-1 trong TS 38.214 có giá trị 304, nên MAC cung cấp 38 byte."
            ]
          },
          {
            title: ["Attach the block CRC", "Thêm CRC cho khối"],
            body: [
              "MAC hands the transport block to PHY on the downlink shared transport channel (DL-SCH). PHY adds a CRC. The receiver can recompute this check after decoding to detect a corrupted block.",
              "MAC chuyển khối truyền tải cho PHY qua kênh truyền tải chia sẻ đường xuống (DL-SCH). PHY thêm CRC. Sau khi giải mã, máy thu tính lại CRC để phát hiện khối bị lỗi."
            ],
            detail: [
              "For a DL-SCH transport block of at most 3,824 bits, use CRC16. The 304-bit block becomes B = 304 + 16 = 320 bits. Larger transport blocks use CRC24A. MAC headers and any padding already count toward the original TBS.",
              "Khối truyền tải DL-SCH dài tối đa 3.824 bit dùng CRC16. Khối 304 bit trở thành B = 304 + 16 = 320 bit. Các khối lớn hơn dùng CRC24A. Phần đầu MAC và bit đệm, nếu có, đã được tính trong TBS ban đầu."
            ]
          },
          {
            title: ["Form an LDPC code block", "Tạo khối mã LDPC"],
            body: [
              "A low-density parity-check (LDPC) encoder adds redundancy in code blocks. A large transport block may need several code blocks, each with its own check. This small example fits in one.",
              "Bộ mã kiểm tra chẵn lẻ mật độ thấp (LDPC) thêm phần dư thừa theo từng khối mã. Khối truyền tải lớn có thể phải chia thành nhiều khối mã, mỗi khối có CRC riêng. Ví dụ này chỉ cần một khối."
            ],
            detail: [
              "Our low target rate selects base graph 2. Its 3,840-bit limit exceeds B = 320, so no code-block CRC is added. With Kb = 8, lifting size Zc = 40 fits 320 bits. The encoder input has 10 × 40 = 400 positions, including 80 filler positions.",
              "Tỷ lệ mã mục tiêu thấp dẫn đến chọn đồ thị cơ sở 2 (BG2). B = 320 nhỏ hơn giới hạn 3.840 bit nên không thêm CRC khối mã. Với Kb = 8, hệ số nâng Zc = 40 đủ chứa 320 bit. Đầu vào bộ mã có 10 × 40 = 400 vị trí, gồm 80 vị trí đệm."
            ]
          },
          {
            title: ["Match the coded length", "Khớp độ dài mã"],
            body: [
              "The physical downlink shared channel (PDSCH) has space for 1,320 QPSK symbols. Rate matching selects exactly 2,640 coded bits from the LDPC output. Some bits appear more than once in this transmission.",
              "Kênh chia sẻ vật lý đường xuống (PDSCH) có chỗ cho 1.320 ký hiệu QPSK. Khâu phối hợp tốc độ chọn đúng 2.640 bit mã hóa từ đầu ra LDPC. Một số bit xuất hiện nhiều lần trong lần truyền này."
            ],
            detail: [
              "BG2 supplies 50 × Zc = 2,000 positions after the initial puncture. With a full circular buffer and redundancy version 0, selection starts at position zero, skips 80 filler positions and wraps around. It selects 1,920 usable bits plus 720 repeats, then interleaves them for QPSK.",
              "Sau bước đục lỗ ban đầu, BG2 cho 50 × Zc = 2.000 vị trí. Với bộ đệm vòng đầy đủ và phiên bản dư thừa RV = 0, quá trình chọn bắt đầu từ vị trí 0, bỏ qua 80 vị trí đệm rồi quay vòng. Kết quả gồm 1.920 bit khả dụng và 720 bit lặp, sau đó được xen kẽ cho QPSK."
            ]
          }
        ],
        quiz: {
          q: ["What size does MAC deliver to PHY for this allocation?", "Với lần cấp phát này, MAC chuyển cho PHY khối có kích thước bao nhiêu?"],
          options: [["320 bits", "320 bit"], ["304 bits", "304 bit"], ["2,640 bits", "2.640 bit"]],
          correct: 1,
          why: [
            "MAC supplies the 304-bit transport block. PHY adds CRC16 to reach 320 bits, then uses LDPC and rate matching to deliver 2,640 coded bits.",
            "MAC cấp khối truyền tải 304 bit. PHY thêm CRC16 để có 320 bit rồi dùng LDPC và phối hợp tốc độ để tạo 2.640 bit mã hóa."
          ]
        }
      },
      {
        id: "data-to-air",
        title: ["From bits to antennas", "Từ bit đến ăng-ten"],
        summary: [
          "Follow one codeword through scrambling, modulation, layers and antenna mapping.",
          "Theo dõi một từ mã qua các bước xáo trộn, điều chế, phân lớp và ánh xạ ra ăng-ten."
        ],
        book: [["3.6.3", 190], ["3.7.3", 214], ["3.7.6", 234], ["4.3", 241]],
        specs: [["38.211", "7.3.1"], ["38.211", "7.4.1.1"], ["38.211", "7.4.1.2"], ["38.214", "5.1.6"]],
        steps: [
          {
            title: ["Scramble the codeword", "Xáo trộn từ mã"],
            body: [
              "The gNB combines the 2,640 coded bits with a reproducible sequence. This scrambling makes the transmitted pattern depend on the intended UE and its configuration. The receiver can generate the same sequence.",
              "gNB kết hợp 2.640 bit đã mã hóa với một chuỗi có thể tạo lại. Sau bước xáo trộn, mẫu phát phụ thuộc vào UE đích và cấu hình. Máy thu có thể tự tạo đúng chuỗi đó."
            ],
            detail: [
              "For PDSCH, a bitwise XOR combines data with a Gold sequence. Its initial value is RNTI × 2^15 + q × 2^14 + nID. Here q = 0 for the first codeword. With no dedicated scrambling identity configured, nID is the cell’s PCI, 17.",
              "Trên PDSCH, phép XOR từng bit kết hợp dữ liệu với chuỗi Gold. Giá trị khởi tạo bằng RNTI × 2^15 + q × 2^14 + nID. Từ mã đầu tiên có q = 0. Khi không cấu hình mã nhận dạng xáo trộn riêng, nID là PCI của ô, bằng 17."
            ]
          },
          {
            title: ["Turn pairs into QPSK", "Điều chế từng cặp bằng QPSK"],
            body: [
              "Take the scrambled bits two at a time. Each pair selects one of four points on a QPSK constellation. Now the 2,640 bits are 1,320 complex modulation symbols.",
              "Đọc chuỗi đã xáo trộn theo từng cặp bit. Mỗi cặp chọn một trong bốn điểm trên chòm sao QPSK. Như vậy 2.640 bit trở thành 1.320 ký hiệu điều chế phức."
            ],
            detail: [
              "The first bit controls the sign of the in-phase component I, and the second controls the quadrature component Q. A zero gives a positive sign. For example, 01 maps to (1 − j)/√2, with unit average symbol energy. The receiver estimates both bits from the received point.",
              "Bit đầu quyết định dấu của thành phần đồng pha I, bit sau quyết định dấu của thành phần vuông pha Q. Bit 0 cho dấu dương. Ví dụ, cặp 01 ánh xạ thành (1 − j)/√2, với năng lượng ký hiệu trung bình bằng 1. Máy thu ước lượng cả hai bit từ điểm thu."
            ]
          },
          {
            title: ["Map symbols to layers", "Ánh xạ ký hiệu lên lớp"],
            body: [
              "A layer is a stream of modulation symbols. Our one-layer transmission keeps all 1,320 symbols in order. With more layers, the transmitter can send several symbols on the same time and frequency resources.",
              "Một lớp là một luồng ký hiệu điều chế. Ví dụ một lớp giữ nguyên thứ tự cả 1.320 ký hiệu. Khi dùng nhiều lớp, máy phát có thể gửi đồng thời nhiều ký hiệu trên cùng tài nguyên thời gian và tần số."
            ],
            detail: [
              "To isolate layer mapping, hold the codeword length fixed and imagine two layers. Symbols 0, 2, 4… go to layer 0 and symbols 1, 3, 5… to layer 1, with 660 symbols each. A real scheduler recalculates the bit budget when it changes the layer count.",
              "Để xem riêng phép ánh xạ lớp, hãy giữ nguyên độ dài từ mã và thử hai lớp. Ký hiệu 0, 2, 4… vào lớp 0, còn 1, 3, 5… vào lớp 1, mỗi lớp có 660 ký hiệu. Khi đổi số lớp, bộ lập lịch thực tế tính lại số bit có thể truyền."
            ]
          },
          {
            title: ["Apply precoding weights", "Áp dụng trọng số tiền mã hóa"],
            body: [
              "A base station can use several antennas for a single layer. Precoding controls how much of the layer each antenna transmits and adjusts the phase so the signals can combine at the receiver.",
              "Trạm gốc có thể dùng nhiều ăng-ten để phát một lớp. Tiền mã hóa điều chỉnh biên độ và pha của tín hiệu tại từng ăng-ten để các tín hiệu có thể cộng với nhau tại máy thu."
            ],
            detail: [
              "In a simplified two-antenna example, a symbol s with equal weights produces s/√2 on each antenna. A different relative phase changes the beam direction. A logical antenna port is defined by what the UE can infer from its reference signals. Several physical elements can implement one port.",
              "Trong ví dụ đơn giản với hai ăng-ten, ký hiệu s và hai trọng số bằng nhau cho s/√2 trên mỗi ăng-ten. Đổi pha tương đối làm thay đổi hướng búp sóng. UE suy ra kênh của một cổng ăng-ten logic từ tín hiệu tham chiếu. Nhiều phần tử vật lý có thể tạo nên một cổng."
            ]
          },
          {
            title: ["Fill the PDSCH grid", "Điền lưới PDSCH"],
            body: [
              "The gNB maps data around reserved reference positions and creates the OFDM waveform. The UE uses DM-RS to estimate the effective channel. When configured, phase-tracking reference signals (PT-RS) help it follow phase changes.",
              "gNB ánh xạ dữ liệu vào các vị trí ngoài phần dành cho tín hiệu tham chiếu rồi tạo dạng sóng OFDM. UE dùng DM-RS để ước lượng kênh hiệu dụng. Khi được cấu hình, tín hiệu tham chiếu bám pha (PT-RS) giúp UE theo dõi biến thiên pha."
            ],
            detail: [
              "One valid allocation uses symbols 2…13, type 1 DM-RS with one CDM group reserved for pilots, and two DM-RS symbols carrying six pilots per PRB each. With PT-RS off and no other reservations, 1,440 − 120 = 1,320 REs carry the full one-layer QPSK stream.",
              "Một cấu hình hợp lệ dùng các ký hiệu 2…13, DM-RS loại 1 với một nhóm CDM dành cho tín hiệu tham chiếu và hai ký hiệu DM-RS, mỗi ký hiệu sáu RE tham chiếu trên mỗi PRB. Khi tắt PT-RS và không có tài nguyên dành riêng khác, 1.440 − 120 = 1.320 RE mang trọn luồng QPSK một lớp."
            ]
          }
        ],
        quiz: {
          q: ["Two antennas transmit weighted copies of the same stream. How many layers are sent?", "Hai ăng-ten phát các bản sao có trọng số của cùng một luồng. Có bao nhiêu lớp được phát?"],
          options: [["One layer", "Một lớp"], ["Two layers", "Hai lớp"], ["Four layers", "Bốn lớp"]],
          correct: 0,
          why: [
            "Both antennas carry the same layer with different possible weights. A second layer would carry a separate stream of modulation symbols.",
            "Cả hai ăng-ten cùng mang một lớp với các trọng số có thể khác nhau. Lớp thứ hai sẽ mang một luồng ký hiệu điều chế riêng."
          ]
        }
      }
    ]
  },
];
