// Page numbers refer to the printed first edition of 5G New Radio in Bullets.
export const modulesB = [
  {
    id: 7,
    title: ["Random access", "Truy nhập ngẫu nhiên"],
    lessons: [
      {
        id: "prach",
        title: ["Choose a PRACH preamble", "Chọn preamble trên PRACH"],
        summary: ["Find a time, a frequency and a sequence for the phone’s first transmission.", "Tìm thời điểm, tần số và chuỗi tín hiệu cho lần phát đầu tiên của điện thoại."],
        book: [["7.2", 289], ["7.2.2", 293], ["7.2.4", 301], ["16.10", 559]],
        specs: [["38.211", "6.3.3"], ["38.213", "8.1"], ["38.321", "5.1.2"]],
        steps: [
          {
            title: ["Read the access rules", "Đọc cấu hình truy nhập"],
            body: [
              "The phone can hear the cell, but the base station has yet to hear the phone. SIB1 tells the phone when and where to transmit on the Physical Random Access Channel (PRACH).",
              "Điện thoại đã thu được tín hiệu của ô, còn trạm gốc chưa nghe thấy điện thoại. SIB1 cho biết thời điểm và vị trí phát trên kênh truy nhập ngẫu nhiên vật lý (PRACH)."
            ],
            detail: [
              "Look for RACH-ConfigCommon in the initial uplink bandwidth part. The prach-ConfigurationIndex selects a preamble format and a pattern in time. The fields msg1-FDM and msg1-FrequencyStart specify how many frequency occasions exist in parallel and where the first one begins.",
              "Tìm RACH-ConfigCommon trong phần băng thông đường lên ban đầu. Trường prach-ConfigurationIndex chọn định dạng preamble và lịch phát. Hai trường msg1-FDM và msg1-FrequencyStart cho biết có bao nhiêu cơ hội phát song song trên miền tần số và vị trí bắt đầu của cơ hội đầu tiên."
            ]
          },
          {
            title: ["Select a beam", "Chọn búp sóng"],
            body: [
              "The gNB broadcasts synchronization blocks in different directions. The UE measures their received power and selects an eligible block. Follow SSB 1 to its associated access resources.",
              "gNB phát các khối đồng bộ theo nhiều hướng. UE đo công suất thu rồi chọn một khối phù hợp. Hãy theo SSB 1 để tìm tài nguyên truy nhập tương ứng."
            ],
            detail: [
              "The UE compares SS-RSRP with rsrp-ThresholdSSB. Here each occasion is associated with one SSB. This association helps the gNB choose a receive direction. A cell can also associate several SSBs with one occasion and separate them by preamble index.",
              "UE so sánh SS-RSRP với rsrp-ThresholdSSB. Trong ví dụ này, mỗi cơ hội phát gắn với một SSB, giúp gNB chọn hướng thu. Một ô cũng có thể ghép nhiều SSB vào cùng một cơ hội và phân biệt chúng bằng chỉ số preamble."
            ]
          },
          {
            title: ["Find a valid occasion", "Tìm cơ hội phát hợp lệ"],
            body: [
              "A PRACH occasion is one opportunity to send a preamble at a particular time and frequency. In this TDD cell the UE must also check which symbols permit uplink transmission.",
              "Mỗi cơ hội PRACH cho phép phát một preamble tại một thời điểm và dải tần cụ thể. Trong ô TDD này, UE còn phải kiểm tra những ký hiệu nào cho phép phát đường lên."
            ],
            detail: [
              "For example, configuration index 79 in the FR1 unpaired table offers format A1 in subframe 9 of every radio frame. A 30 kHz short preamble on a 30 kHz uplink grid occupies 12 PRBs. Only occasions satisfying the TDD and SSB timing rules are eligible.",
              "Ví dụ, chỉ số cấu hình 79 trong bảng FR1 cho phổ không ghép cặp quy định định dạng A1 ở khung con 9 của mỗi khung vô tuyến. Preamble ngắn 30 kHz trên lưới đường lên 30 kHz chiếm 12 PRB. Cơ hội phát phải thỏa quy tắc thời gian TDD và SSB."
            ]
          },
          {
            title: ["Pick a sequence", "Chọn chuỗi phát"],
            body: [
              "Suppose the UE randomly picks preamble 7 from the allowed group. A second phone could pick the same number in the same occasion. The network will have to resolve that collision.",
              "Giả sử UE chọn ngẫu nhiên preamble 7 trong nhóm được phép. Một điện thoại khác có thể chọn cùng số trong cùng cơ hội phát. Khi đó mạng cần giải quyết tranh chấp."
            ],
            detail: [
              "The preamble index selects a root sequence and cyclic shift. For a Zadoff–Chu root u of length L, sample n is exp(−jπu n(n+1)/L). The UE shifts the sequence cyclically using the configured spacing. The root index and preamble index have different meanings.",
              "Chỉ số preamble xác định chuỗi gốc và độ dịch vòng. Với chuỗi Zadoff–Chu có gốc u và độ dài L, mẫu n bằng exp(−jπu n(n+1)/L). UE dịch vòng chuỗi theo khoảng cách đã cấu hình. Chỉ số gốc và chỉ số preamble có ý nghĩa khác nhau."
            ]
          },
          {
            title: ["Detect the arrival", "Xác định thời điểm tín hiệu đến"],
            body: [
              "The phone sends the selected waveform. The gNB compares the received samples with the possible preambles. A strong correlation peak identifies a candidate and gives an estimate of its arrival time.",
              "Điện thoại phát dạng sóng đã chọn. gNB so sánh mẫu thu với các preamble có thể có. Đỉnh tương quan cao cho biết chuỗi ứng viên và giúp ước lượng thời điểm tín hiệu đến."
            ],
            detail: [
              "For A1, the transmitter transforms a length-139 sequence, maps it to PRACH tones and generates two useful waveform repetitions after a cyclic prefix. At 30 kHz each repetition lasts about 33.3 µs. A late peak helps the gNB calculate a timing advance for Msg2.",
              "Với A1, máy phát biến đổi chuỗi dài 139 phần tử, ánh xạ lên các sóng mang con PRACH và tạo hai lần lặp của dạng sóng hữu ích sau tiền tố vòng. Ở 30 kHz, mỗi lần lặp dài khoảng 33,3 µs. Đỉnh đến muộn giúp gNB tính lệnh căn chỉnh thời gian cho Msg2."
            ]
          }
        ],
        quiz: {
          q: ["Two phones choose preamble 7. When can their requests collide?", "Hai điện thoại cùng chọn preamble 7. Khi nào hai yêu cầu có thể xung đột?"],
          options: [
            ["They share a PCI but use separate occasions.", "Chúng dùng cùng PCI nhưng khác cơ hội phát."],
            ["They transmit in the same PRACH occasion on the same cell.", "Chúng phát trong cùng cơ hội PRACH của cùng ô."],
            ["They measure the same downlink power.", "Chúng đo được cùng mức công suất đường xuống."]
          ],
          correct: 1,
          why: ["The gNB can see a single detection when the same sequence arrives in the same time and frequency resource. Both UEs might then follow the same grant.", "gNB có thể chỉ phát hiện một tín hiệu khi cùng một chuỗi đến trên cùng tài nguyên thời gian và tần số. Cả hai UE khi đó có thể dùng chung một cấp phát."]
        }
      },
      {
        id: "random-access",
        title: ["From Msg1 to Msg4", "Từ Msg1 đến Msg4"],
        summary: ["Follow a successful access attempt, then see what happens when a response is lost.", "Theo dõi một lần truy nhập thành công rồi xem điều gì xảy ra khi mất phản hồi."],
        book: [["13.1.1", 425], ["13.2", 440], ["15.3", 536]],
        specs: [["38.321", "5.1"], ["38.213", "8"], ["38.331", "5.3.3"]],
        steps: [
          {
            title: ["Msg1 · Request access", "Msg1 · Yêu cầu truy nhập"],
            body: [
              "A phone setting up its first connection sends preamble 7 on PRACH. The gNB detects a request. It still needs to discover which phone sent it.",
              "Điện thoại đang thiết lập kết nối lần đầu phát preamble 7 trên PRACH. gNB phát hiện yêu cầu nhưng vẫn cần xác định điện thoại nào đã gửi yêu cầu đó."
            ],
            detail: [
              "This example uses four-step contention-based access. The UE derives an RA-RNTI from the occasion’s first symbol, slot, frequency index and uplink carrier. Other devices using that occasion will monitor the same RA-RNTI during the response window.",
              "Đây là truy nhập ngẫu nhiên dựa trên tranh chấp gồm bốn bước. UE tính RA-RNTI từ ký hiệu đầu, khe, chỉ số tần số của cơ hội PRACH và sóng mang đường lên. Các thiết bị dùng cùng cơ hội sẽ theo dõi cùng RA-RNTI trong cửa sổ phản hồi."
            ]
          },
          {
            title: ["Msg2 · Read the response", "Msg2 · Đọc phản hồi"],
            body: [
              "The UE monitors PDCCH for the RA-RNTI. The indicated PDSCH carries a Random Access Response (RAR). The phone looks for its preamble identifier, RAPID 7, in that response.",
              "UE theo dõi PDCCH theo RA-RNTI. PDSCH được chỉ định mang phản hồi truy nhập ngẫu nhiên (RAR). Điện thoại tìm định danh preamble của mình, RAPID 7, trong phản hồi đó."
            ],
            detail: [
              "A matching entry supplies a timing advance command, an uplink grant and a temporary C-RNTI. Timing advance moves the next transmission earlier so it arrives aligned with other users. The grant specifies how to send Msg3. One response can carry entries for several preambles.",
              "Mục khớp với RAPID cung cấp lệnh căn chỉnh thời gian, cấp phát đường lên và C-RNTI tạm thời. Lệnh này giúp UE phát sớm hơn để tín hiệu đến đồng bộ với các UE khác. Cấp phát cho biết cách gửi Msg3. Một phản hồi có thể chứa nhiều mục."
            ]
          },
          {
            title: ["Msg3 · Identify the UE", "Msg3 · Nhận diện UE"],
            body: [
              "The phone applies timing advance and uses the grant to send RRCSetupRequest on PUSCH. If two phones received the same grant, their transmissions may overlap here.",
              "Điện thoại điều chỉnh thời điểm phát và dùng cấp phát để gửi RRCSetupRequest trên PUSCH. Nếu hai điện thoại cùng nhận một cấp phát, tín hiệu của chúng có thể chồng lên nhau ở bước này."
            ],
            detail: [
              "In this initial-access case, the RRC request is a common control channel (CCCH) message. MAC places it in a transport block for UL-SCH. The UE starts a contention resolution timer after Msg3 and keeps the temporary identifier for monitoring the downlink.",
              "Trong lần truy nhập ban đầu này, yêu cầu RRC là bản tin trên kênh điều khiển chung (CCCH). MAC đóng gói bản tin vào khối truyền tải cho UL-SCH. Sau Msg3, UE khởi động bộ định thời giải quyết tranh chấp và giữ định danh tạm thời để theo dõi đường xuống."
            ]
          },
          {
            title: ["Msg4 · Resolve contention", "Msg4 · Giải quyết tranh chấp"],
            body: [
              "The gNB replies to the UE whose request it decoded. The phone compares the returned identity with its own Msg3. A match means it won access.",
              "gNB trả lời UE có yêu cầu mà nó giải mã được. Điện thoại so sánh định danh nhận lại với Msg3 của mình. Nếu khớp, UE đã truy nhập thành công."
            ],
            detail: [
              "Here the UE monitors PDCCH using the temporary C-RNTI. On PDSCH, a MAC control element echoes the first 48 bits of the Msg3 CCCH SDU. A match promotes the temporary identifier to C-RNTI. This example also delivers RRCSetup in the downlink transmission.",
              "UE theo dõi PDCCH bằng C-RNTI tạm thời. Trên PDSCH, một phần tử điều khiển MAC gửi lại 48 bit đầu của CCCH SDU trong Msg3. Nếu khớp, định danh tạm trở thành C-RNTI. Trong ví dụ này, bản tin đường xuống cũng mang RRCSetup."
            ]
          },
          {
            title: ["Try a missed response", "Thử tình huống mất phản hồi"],
            body: [
              "Replay the exchange with Msg2 missing. When the response window closes, the UE has no grant for Msg3. It can select another occasion after a backoff.",
              "Thử phát lại khi mất Msg2. Lúc cửa sổ phản hồi đóng, UE chưa có cấp phát để gửi Msg3. Sau một khoảng chờ, UE có thể chọn cơ hội khác."
            ],
            detail: [
              "MAC increments the preamble counter. If attempts remain, it chooses a random delay within the applicable backoff interval and reselects resources. A retry on the same beam can raise transmit power. Reaching the configured attempt limit triggers a random access problem indication to upper layers.",
              "MAC tăng bộ đếm lần phát preamble. Nếu còn lượt thử, UE chọn ngẫu nhiên thời gian chờ trong khoảng cho phép rồi chọn lại tài nguyên. UE có thể tăng công suất khi thử lại trên cùng búp sóng. Khi hết số lần thử, MAC báo lỗi truy nhập lên lớp trên."
            ]
          }
        ],
        quiz: {
          q: ["The RAR contains only RAPID 13. You sent preamble 7. What should you do?", "RAR chỉ có RAPID 13. Bạn đã gửi preamble 7. Bạn cần làm gì?"],
          options: [
            ["Use the grant for RAPID 13.", "Dùng cấp phát của RAPID 13."],
            ["Send Msg4 on PRACH.", "Gửi Msg4 trên PRACH."],
            ["Keep monitoring until a match or the window expires.", "Tiếp tục theo dõi đến khi thấy RAPID khớp hoặc hết cửa sổ."]
          ],
          correct: 2,
          why: ["RA-RNTI identifies the occasion. RAPID selects the response entry for your preamble. The UE needs both before it can use the grant.", "RA-RNTI nhận diện cơ hội phát. RAPID xác định mục phản hồi cho preamble của bạn. UE cần khớp cả hai trước khi dùng cấp phát."]
        }
      }
    ]
  },
  {
    id: 8,
    title: ["Uplink control", "Điều khiển đường lên"],
    lessons: [
      {
        id: "uci",
        title: ["How the UE replies", "Cách UE phản hồi"],
        summary: ["Distinguish three kinds of uplink control information (UCI) and find their radio resources.", "Phân biệt ba loại thông tin điều khiển đường lên (UCI) và tìm tài nguyên truyền tương ứng."],
        book: [["7.3", 308], ["13.5.1", 460], ["13.6", 471], ["13.7.1", 493]],
        specs: [["38.213", "9.2"], ["38.213", "9.3"], ["38.321", "5.4.4"]],
        steps: [
          {
            title: ["Confirm a downlink block", "Xác nhận khối đường xuống"],
            body: [
              "The gNB sent one block on PDSCH. The phone checks the decoded bits. Choose ACK for a successful check or NACK for failure and see what the scheduler learns.",
              "gNB gửi một khối trên PDSCH. Điện thoại kiểm tra các bit đã giải mã. Chọn ACK khi kiểm tra thành công hoặc NACK khi thất bại để xem bộ lập lịch nhận được thông tin gì."
            ],
            detail: [
              "Hybrid automatic repeat request (HARQ) uses feedback to decide whether to send more coded bits for the same block. Here one feedback bit suffices. For PDSCH ending in slot 0 and feedback offset K₁ = 4, the UE replies in slot 4.",
              "Cơ chế yêu cầu truyền lại tự động kết hợp (HARQ) dùng phản hồi để quyết định có gửi thêm bit mã cho cùng khối hay không. Ở đây chỉ cần một bit phản hồi. PDSCH kết thúc ở khe 0 và độ lệch K₁ = 4 nên UE trả lời ở khe 4."
            ]
          },
          {
            title: ["Request an uplink grant", "Xin cấp phát đường lên"],
            body: [
              "Now a photo is waiting to upload. The phone lacks a suitable uplink grant. A positive Scheduling Request (SR) tells the gNB that the phone needs resources.",
              "Lúc này có một ảnh đang chờ tải lên. Điện thoại chưa có cấp phát đường lên phù hợp. Yêu cầu lập lịch (SR) dương báo cho gNB rằng điện thoại cần tài nguyên."
            ],
            detail: [
              "RRC configures SR occasions and a PUCCH resource. When the MAC conditions for an SR are met, the UE signals on the next eligible occasion. The scheduler learns how much data remains from a Buffer Status Report, sent later on UL-SCH.",
              "RRC cấu hình các cơ hội gửi SR và một tài nguyên PUCCH. Khi thỏa điều kiện gửi SR ở MAC, UE báo hiệu tại cơ hội hợp lệ tiếp theo. Bộ lập lịch biết lượng dữ liệu còn chờ qua báo cáo trạng thái bộ đệm gửi sau đó trên UL-SCH."
            ]
          },
          {
            title: ["Report the channel", "Báo cáo trạng thái kênh"],
            body: [
              "The phone measures reference signals to estimate how well it could receive data. Channel State Information (CSI) helps the gNB choose a beam, layer count and transmission rate.",
              "Điện thoại đo tín hiệu tham chiếu để ước lượng khả năng thu dữ liệu. Thông tin trạng thái kênh (CSI) giúp gNB chọn búp sóng, số lớp và tốc độ truyền."
            ],
            detail: [
              "A CSI-ReportConfig defines the quantities and reporting schedule. For example, a periodic report on PUCCH can include the selected CSI-RS resource (CRI), rank (RI), precoder preference (PMI) and quality (CQI). An aperiodic report can be triggered for PUSCH.",
              "CSI-ReportConfig quy định các đại lượng và lịch báo cáo. Ví dụ, báo cáo định kỳ trên PUCCH có thể gồm tài nguyên CSI-RS được chọn (CRI), hạng (RI), bộ tiền mã hóa đề xuất (PMI) và chất lượng (CQI). Báo cáo không định kỳ có thể được kích hoạt trên PUSCH."
            ]
          },
          {
            title: ["Locate the PUCCH resource", "Tìm tài nguyên PUCCH"],
            body: [
              "Return to the one-bit ACK. The Physical Uplink Control Channel (PUCCH) carries it on a configured resource. Size narrows the choices and the downlink assignment identifies the resource.",
              "Quay lại ACK dài một bit. Kênh điều khiển vật lý đường lên (PUCCH) mang bit này trên một tài nguyên đã cấu hình. Kích thước giúp thu hẹp lựa chọn, còn lệnh cấp phát đường xuống chỉ ra tài nguyên."
            ],
            detail: [
              "With dedicated PUCCH configuration and one HARQ-ACK bit, start in resource set 0. In a set of eight entries, a PUCCH resource indicator of 0 selects the first entry. In this example it specifies format 0, one PRB and two symbols.",
              "Với PUCCH đã cấu hình riêng và một bit HARQ-ACK, hãy bắt đầu từ tập tài nguyên 0. Nếu có tám mục, chỉ thị tài nguyên PUCCH bằng 0 chọn mục đầu tiên. Ví dụ này dùng định dạng 0, một PRB và hai ký hiệu."
            ]
          },
          {
            title: ["Share a PUSCH transmission", "Gửi chung trên PUSCH"],
            body: [
              "Suppose the phone also has an uplink data grant that overlaps the feedback symbols. With enough processing time, the UE can carry this ACK alongside its data on PUSCH.",
              "Giả sử điện thoại cũng có cấp phát dữ liệu đường lên trùng với các ký hiệu phản hồi. Nếu đủ thời gian xử lý, UE có thể gửi ACK này cùng dữ liệu trên PUSCH."
            ],
            detail: [
              "In this single-carrier example the UE multiplexes HARQ-ACK into the overlapping PUSCH and omits the separate PUCCH. The gNB uses the grant and UCI configuration to locate the feedback. A positive SR alone has different rules because a grant already exists.",
              "Trong ví dụ một sóng mang này, UE ghép HARQ-ACK vào PUSCH bị trùng và bỏ lần phát PUCCH riêng. gNB dựa vào cấp phát và cấu hình UCI để tìm phản hồi. SR dương gửi riêng tuân theo quy tắc khác vì UE đã có cấp phát."
            ]
          }
        ],
        quiz: {
          q: ["Which message requests uplink resources when data is waiting?", "Thông tin nào dùng để xin tài nguyên đường lên khi có dữ liệu đang chờ?"],
          options: [["Scheduling Request (SR)", "Yêu cầu lập lịch (SR)"], ["HARQ-ACK", "HARQ-ACK"], ["Channel Quality Indicator (CQI)", "Chỉ thị chất lượng kênh (CQI)"]],
          correct: 0,
          why: ["SR asks for a grant. HARQ-ACK reports a decoding result. CQI recommends a transmission quality level.", "SR dùng để xin cấp phát. HARQ-ACK báo kết quả giải mã. CQI đề xuất mức chất lượng truyền dẫn."]
        }
      },
      {
        id: "pucch-formats",
        title: ["Five PUCCH formats", "Năm định dạng PUCCH"],
        summary: ["Compare payload size, duration and pilot placement for formats 0 through 4.", "So sánh số bit, thời lượng và vị trí tín hiệu tham chiếu của các định dạng từ 0 đến 4."],
        book: [["7.3.1", 313], ["7.3.2", 315], ["7.3.3", 319], ["7.3.4", 321], ["7.3.5", 324], ["7.5.2", 357]],
        specs: [["38.211", "6.3.2"], ["38.211", "6.4.1.3"], ["38.212", "6.3.1"], ["38.213", "9.2"]],
        steps: [
          {
            title: ["Format 0 · A short sequence", "Định dạng 0 · Chuỗi ngắn"],
            body: [
              "Start with one ACK bit and two available symbols. The UE signals the answer by choosing a cyclic shift of a known sequence. The gNB checks which shift it receives.",
              "Bắt đầu với một bit ACK và hai ký hiệu khả dụng. UE biểu diễn câu trả lời bằng cách chọn độ dịch vòng của một chuỗi đã biết. gNB xác định độ dịch vòng thu được."
            ],
            detail: [
              "Format 0 uses one PRB over one or two OFDM symbols for up to two HARQ-ACK bits, with SR handled by the sequence and resource rules. The receiver compares sequence candidates directly. All 12 tones per symbol participate, with no separate DM-RS.",
              "Định dạng 0 dùng một PRB trong một hoặc hai ký hiệu OFDM để gửi tối đa hai bit HARQ-ACK. SR tuân theo quy tắc chọn chuỗi và tài nguyên. Máy thu so sánh trực tiếp các chuỗi ứng viên. Cả 12 sóng mang con đều tham gia, không cần DM-RS riêng."
            ]
          },
          {
            title: ["Format 1 · Spread over time", "Định dạng 1 · Trải theo thời gian"],
            body: [
              "Use a longer resource for the same small payload. In this 14-symbol example the receiver alternates between estimating the channel from DM-RS and collecting the two-bit answer.",
              "Dùng tài nguyên dài hơn cho lượng thông tin nhỏ tương tự. Trong ví dụ 14 ký hiệu này, máy thu luân phiên ước lượng kênh từ DM-RS và thu câu trả lời hai bit."
            ],
            detail: [
              "Format 1 spans 4–14 symbols on one PRB. BPSK carries one bit and QPSK carries two. With hopping disabled here, DM-RS occupies relative symbols 0, 2, …, 12. A time-domain orthogonal cover code spreads the modulated information over the seven odd symbols.",
              "Định dạng 1 kéo dài 4–14 ký hiệu trên một PRB. BPSK mang một bit, QPSK mang hai bit. Khi tắt nhảy tần, DM-RS ở các ký hiệu tương đối 0, 2, …, 12. Mã phủ trực giao miền thời gian trải thông tin đã điều chế lên bảy ký hiệu lẻ."
            ]
          },
          {
            title: ["Format 2 · Mix pilots and data", "Định dạng 2 · Xen kẽ tín hiệu và dữ liệu"],
            body: [
              "An eight-bit report must fit into two symbols. Use two PRBs. In every PRB, four reference tones help the gNB estimate the channel while eight tones carry QPSK.",
              "Một báo cáo tám bit cần gói gọn trong hai ký hiệu. Hãy dùng hai PRB. Trong mỗi PRB, bốn sóng mang tham chiếu giúp gNB ước lượng kênh, còn tám sóng mang truyền QPSK."
            ],
            detail: [
              "Formats 2–4 support more than two bits. This eight-bit UCI uses a short block code without a CRC. Format 2 places DM-RS on subcarriers 1, 4, 7 and 10 of each PRB. Rate matching fills 2 × 2 × 8 × 2 = 64 coded bits.",
              "Định dạng 2–4 hỗ trợ hơn hai bit. UCI tám bit dùng mã khối ngắn và không gắn CRC. Định dạng 2 đặt DM-RS ở các sóng mang con 1, 4, 7 và 10 trong từng PRB. Sau phối hợp tốc độ, số bit mã bằng 2 × 2 × 8 × 2 = 64."
            ]
          },
          {
            title: ["Format 3 · A larger report", "Định dạng 3 · Báo cáo dài hơn"],
            body: [
              "Now send 20 information bits over ten symbols and two PRBs. Whole symbols carry DM-RS, so it is easy to count the remaining symbols available for UCI.",
              "Bây giờ gửi 20 bit thông tin trong mười ký hiệu trên hai PRB. DM-RS chiếm trọn từng ký hiệu nên có thể đếm số ký hiệu còn lại dành cho UCI."
            ],
            detail: [
              "A 20-bit payload takes an 11-bit CRC and Polar coding. With no hopping or additional DM-RS, pilots occupy relative symbols 2 and 7. Eight data symbols × 24 tones × 2 bits give 384 rate-matched bits. The UE applies transform precoding before mapping.",
              "Khối 20 bit được gắn CRC 11 bit rồi mã hóa Polar. Khi tắt nhảy tần và DM-RS bổ sung, tín hiệu tham chiếu nằm ở ký hiệu tương đối 2 và 7. Tám ký hiệu dữ liệu × 24 sóng mang × 2 bit cho 384 bit mã. UE tiền mã hóa biến đổi trước khi ánh xạ."
            ]
          },
          {
            title: ["Format 4 · Share one PRB", "Định dạng 4 · Dùng chung một PRB"],
            body: [
              "Two UEs can share a long resource using different orthogonal cover codes (OCCs). Here one UE sends 12 information bits on one PRB over ten symbols.",
              "Hai UE có thể dùng chung một tài nguyên dài nhờ các mã phủ trực giao (OCC) khác nhau. Ở đây một UE gửi 12 bit thông tin trên một PRB trong mười ký hiệu."
            ],
            detail: [
              "The 12-bit report takes a six-bit CRC and Polar coding. The two pilot symbols leave eight data symbols. An OCC of length 2 halves the QPSK symbol budget per UE to 8 × 12 / 2 = 48, carrying 96 coded bits before spreading and transform precoding.",
              "Báo cáo 12 bit được gắn CRC sáu bit rồi mã hóa Polar. Trừ hai ký hiệu tham chiếu còn tám ký hiệu dữ liệu. OCC dài 2 làm số ký hiệu QPSK mỗi UE giảm còn 8 × 12 / 2 = 48, mang 96 bit mã trước khi trải và tiền mã hóa biến đổi."
            ]
          }
        ],
        quiz: {
          q: ["Which format fits eight UCI bits in two symbols?", "Định dạng nào mang tám bit UCI trong hai ký hiệu?"],
          options: [["Format 0", "Định dạng 0"], ["Format 2", "Định dạng 2"], ["Format 4", "Định dạng 4"]],
          correct: 1,
          why: ["Format 2 combines a short duration with a larger payload. Format 0 handles small feedback, while format 4 needs at least four symbols.", "Định dạng 2 cho phép gửi nhiều bit trong thời gian ngắn. Định dạng 0 dùng cho phản hồi ít bit, còn định dạng 4 cần ít nhất bốn ký hiệu."]
        }
      }
    ]
  },
  {
    id: 9,
    title: ["Uplink data", "Dữ liệu đường lên"],
    lessons: [
      {
        id: "ul-sch",
        title: ["Encode an uplink block", "Mã hóa khối đường lên"],
        summary: ["Track the bit count from a MAC transport block to the coded bits on PUSCH.", "Theo dõi số bit từ khối truyền tải của MAC đến các bit mã trên PUSCH."],
        book: [["7.4.1", 330], ["7.4.2", 332], ["7.4.3", 333]],
        specs: [["38.214", "6.1.4"], ["38.212", "5.2.2"], ["38.212", "6.2"], ["38.212", "6.3.2"]],
        steps: [
          {
            title: ["Read the grant", "Đọc cấp phát"],
            body: [
              "MAC needs to know how many bits will fit in the Uplink Shared Channel (UL-SCH) transport block. Start with one layer, ten PRBs, twelve symbols and MCS index 0.",
              "MAC cần biết bao nhiêu bit vừa với khối truyền tải trên kênh chia sẻ đường lên (UL-SCH). Bắt đầu với một lớp, mười PRB, mười hai ký hiệu và chỉ số MCS 0."
            ],
            detail: [
              "Reserve 12 RE per PRB for DM-RS and its unused code group. With no other overhead, 10 × (12 × 12 − 12) = 1,320 RE remain. QPSK at rate 120/1024 gives 309.375 information bits before quantization. The small-block TBS procedure gives 304 bits, or 38 bytes.",
              "Dành 12 RE mỗi PRB cho DM-RS và nhóm mã không mang dữ liệu. Khi không có phụ phí khác, còn 10 × (12 × 12 − 12) = 1.320 RE. QPSK với tốc độ mã 120/1024 cho 309,375 bit thông tin trước lượng tử hóa. Quy trình TBS cho khối nhỏ cho kết quả 304 bit, tức 38 byte."
            ]
          },
          {
            title: ["Attach a checksum", "Gắn mã kiểm tra"],
            body: [
              "The UE calculates a cyclic redundancy check (CRC) over the whole transport block. The gNB will repeat the calculation after decoding to check whether the bits arrived intact.",
              "UE tính mã kiểm tra dư vòng (CRC) cho toàn bộ khối truyền tải. Sau khi giải mã, gNB sẽ tính lại để kiểm tra tính toàn vẹn của các bit đã thu."
            ],
            detail: [
              "For a transport block of at most 3,824 bits, UL-SCH attaches CRC16. Larger blocks use CRC24A. Our 304 bits become 320. Switch to MCS 1 and watch the transport block grow to 408 bits before CRC and 424 bits after it.",
              "Với khối truyền tải dài tối đa 3.824 bit, UL-SCH gắn CRC16. Khối lớn hơn dùng CRC24A. Khối 304 bit trở thành 320 bit. Chuyển sang MCS 1 để thấy kích thước tăng lên 408 bit trước CRC và 424 bit sau CRC."
            ]
          },
          {
            title: ["Build the LDPC block", "Tạo khối mã LDPC"],
            body: [
              "The encoder adds redundancy so the receiver can correct errors. The low rate selects LDPC base graph 2 (BG2). This small transport block fits into a single code block.",
              "Bộ mã hóa thêm thông tin dư để máy thu sửa lỗi. Tốc độ mã thấp dẫn đến lựa chọn đồ thị cơ sở 2 (BG2) của LDPC. Khối truyền tải nhỏ này vừa trong một khối mã."
            ],
            detail: [
              "BG2 permits up to 3,840 bits per code block. Larger inputs need segmentation and a CRC24B per segment. Here 8 × Zc ≥ 320 gives lifting size 40. Pad to K = 10 × 40 = 400 using 80 fillers. After initial puncturing, N = 50 × 40 = 2,000 positions.",
              "BG2 cho phép tối đa 3.840 bit mỗi khối mã. Đầu vào lớn hơn cần phân đoạn và gắn CRC24B cho từng đoạn. Ở đây 8 × Zc ≥ 320 cho hệ số nâng 40. Thêm 80 bit đệm để K = 10 × 40 = 400. Sau bước đục lỗ ban đầu còn N = 50 × 40 = 2.000 vị trí."
            ]
          },
          {
            title: ["Fit the coded bits", "Điều chỉnh số bit mã"],
            body: [
              "The physical allocation has room for 2,640 coded bits. Rate matching reads from a circular buffer. It skips filler positions and wraps around when extra copies are needed.",
              "Tài nguyên vật lý chứa được 2.640 bit mã. Bước phối hợp tốc độ đọc từ bộ đệm vòng, bỏ qua các vị trí đệm và quay về đầu khi cần lặp bit."
            ],
            detail: [
              "Without UCI, the budget is E = 1,320 RE × 2 bits per QPSK symbol × 1 layer. The redundancy version selects a starting point. Bit interleaving then prepares the selected bits for modulation. On retransmission, another starting point can expose different parity bits.",
              "Khi không có UCI, quỹ bit là E = 1.320 RE × 2 bit mỗi ký hiệu QPSK × 1 lớp. Phiên bản dư xác định điểm bắt đầu đọc. Các bit được xen kẽ trước khi điều chế. Khi phát lại, điểm bắt đầu khác có thể đưa thêm các bit kiểm tra khác đến máy thu."
            ]
          },
          {
            title: ["Make room for CSI", "Dành chỗ cho CSI"],
            body: [
              "Add a CSI report to the same transmission. The total capacity stays fixed. The UE assigns some positions to the encoded report and adjusts the UL-SCH rate matching accordingly.",
              "Thêm báo cáo CSI vào cùng lần truyền. Tổng dung lượng vẫn cố định. UE dành một số vị trí cho báo cáo đã mã hóa và điều chỉnh việc phối hợp tốc độ của UL-SCH tương ứng."
            ],
            detail: [
              "The UE encodes UCI separately. Its size, beta offsets and available resources determine the CSI budget. In this CSI-only control example, G_UL-SCH = 2,640 − G_CSI. The multiplexer places the streams in defined positions so the gNB can separate them before decoding.",
              "UE mã hóa UCI riêng. Kích thước UCI, hệ số bù beta và tài nguyên khả dụng quyết định số bit dành cho CSI. Ở đây phần điều khiển chỉ gồm CSI nên G_UL-SCH = 2.640 − G_CSI. Bộ ghép đặt hai luồng vào các vị trí quy định để gNB tách trước khi giải mã."
            ]
          }
        ],
        quiz: {
          q: ["Why can a 304-bit transport block occupy 2,640 coded positions?", "Vì sao khối truyền tải 304 bit có thể chiếm 2.640 vị trí bit mã?"],
          options: [["Each PRB adds 304 payload bits.", "Mỗi PRB thêm 304 bit tải tin."], ["CRC alone creates the remaining bits.", "Chỉ riêng CRC tạo ra toàn bộ số bit còn lại."], ["Coding and rate matching add redundancy and repeat selected bits.", "Mã hóa và phối hợp tốc độ thêm thông tin dư và lặp các bit được chọn."]],
          correct: 2,
          why: ["The TBS counts the MAC block. The physical bit budget counts every transmitted coded bit, including repetitions.", "TBS đếm số bit trong khối MAC. Quỹ bit vật lý tính mọi bit mã được phát, kể cả các bit lặp."]
        }
      },
      {
        id: "pusch",
        title: ["Build the PUSCH waveform", "Tạo dạng sóng PUSCH"],
        summary: ["Turn bits into complex symbols, place pilots and compare two uplink waveforms.", "Biến bit thành ký hiệu phức, đặt tín hiệu tham chiếu và so sánh hai dạng sóng đường lên."],
        book: [["7.4.3", 333], ["7.5.1", 351], ["7.5.4", 369]],
        specs: [["38.211", "6.3.1"], ["38.211", "6.4.1.1"], ["38.211", "6.4.1.2"], ["38.214", "6.2.3"]],
        steps: [
          {
            title: ["Scramble the bits", "Xáo trộn các bit"],
            body: [
              "The Physical Uplink Shared Channel (PUSCH) starts with a stream of coded bits. The UE combines them with a reproducible binary sequence. Try the four-bit example on the diagram.",
              "Kênh chia sẻ vật lý đường lên (PUSCH) bắt đầu với một luồng bit mã. UE kết hợp luồng này với một chuỗi nhị phân có thể tái tạo. Hãy thử ví dụ bốn bit trên hình."
            ],
            detail: [
              "Each 1 in the scrambling sequence flips the corresponding data bit. In this illustration 1011 XOR 0110 gives 1101. For ordinary data, the UE and gNB derive the sequence from the RNTI and a scrambling identity, which can default to the PCI.",
              "Mỗi bit 1 trong chuỗi xáo trộn đảo bit dữ liệu tương ứng. Trong minh họa này, 1011 XOR 0110 cho 1101. Với dữ liệu thông thường, UE và gNB tạo chuỗi từ RNTI và định danh xáo trộn, có thể dùng PCI làm giá trị mặc định."
            ]
          },
          {
            title: ["Map pairs to QPSK", "Ánh xạ cặp bit lên QPSK"],
            body: [
              "Read the scrambled stream two bits at a time. The first bit sets the sign of the horizontal coordinate. The second sets the sign of the vertical coordinate.",
              "Đọc luồng đã xáo trộn theo từng cặp bit. Bit đầu quyết định dấu của tọa độ ngang. Bit thứ hai quyết định dấu của tọa độ dọc."
            ],
            detail: [
              "The pairs 11 and 01 become (−1−j)/√2 and (1−j)/√2. Dividing by √2 gives each point unit energy. With one layer, the modulated sequence stays in order. A multiple-layer transmission distributes successive symbols across the layers before precoding.",
              "Hai cặp 11 và 01 trở thành (−1−j)/√2 và (1−j)/√2. Chia cho √2 giúp mỗi điểm có năng lượng bằng 1. Với một lớp, thứ tự ký hiệu được giữ nguyên. Khi phát nhiều lớp, các ký hiệu liên tiếp được phân lên từng lớp trước khi tiền mã hóa."
            ]
          },
          {
            title: ["Toggle transform precoding", "Bật hoặc tắt tiền mã hóa biến đổi"],
            body: [
              "Compare ordinary CP-OFDM with DFT-s-OFDM. Enabling the transform spreads each input symbol across the assigned subcarriers. This can reduce power peaks at the phone’s amplifier.",
              "So sánh CP-OFDM thông thường và DFT-s-OFDM. Khi bật phép biến đổi, mỗi ký hiệu đầu vào được trải lên các sóng mang con đã cấp. Cách này có thể giảm đỉnh công suất tại bộ khuếch đại của điện thoại."
            ],
            detail: [
              "For our single layer and ten contiguous PRBs, each full data symbol uses a 120-point discrete Fourier transform (DFT). With the transform disabled, symbols pass directly to the spatial precoder. Both paths ultimately need an inverse FFT and cyclic prefix to produce time samples.",
              "Với một lớp và mười PRB liên tiếp, mỗi ký hiệu OFDM toàn dữ liệu dùng phép biến đổi Fourier rời rạc (DFT) 120 điểm. Khi tắt biến đổi, ký hiệu đi thẳng đến bộ tiền mã hóa không gian. Cả hai cách đều cần FFT ngược và tiền tố vòng để tạo mẫu miền thời gian."
            ]
          },
          {
            title: ["Place reference signals", "Đặt tín hiệu tham chiếu"],
            body: [
              "The gNB needs known tones to measure how the channel changed the signal. Find the demodulation reference signal (DM-RS) in symbol 2. The other reserved tones stay empty.",
              "gNB cần các sóng mang đã biết để đo tác động của kênh lên tín hiệu. Hãy tìm tín hiệu tham chiếu giải điều chế (DM-RS) ở ký hiệu 2. Các vị trí dự trữ còn lại được để trống."
            ],
            detail: [
              "This type-A allocation uses type-1 DM-RS, port 0 and two CDM groups without data. Within each PRB, the pilot uses even tones and the odd tones stay reserved. Optional PT-RS tracks phase drift when configured and triggered. It is off for this low-rate example.",
              "Cấp phát kiểu A dùng DM-RS loại 1, cổng 0 và hai nhóm CDM không mang dữ liệu. Trong từng PRB, tín hiệu tham chiếu dùng các sóng mang chẵn, các vị trí lẻ được dự trữ. PT-RS có thể theo dõi trôi pha khi thỏa cấu hình kích hoạt. Ví dụ tốc độ thấp này tắt PT-RS."
            ]
          },
          {
            title: ["Fill the grant", "Ánh xạ lên tài nguyên được cấp"],
            body: [
              "Inspect PRBs 10 through 19. Each has twelve scheduled symbols, numbered 0 to 11. After setting aside symbol 2, eleven symbols per PRB remain for the coded stream.",
              "Kiểm tra các PRB từ 10 đến 19. Mỗi PRB có mười hai ký hiệu được cấp, đánh số từ 0 đến 11. Sau khi dành riêng ký hiệu 2, mỗi PRB còn mười một ký hiệu cho luồng đã mã hóa."
            ],
            detail: [
              "Count 10 × 11 × 12 = 1,320 data RE. The mapper fills available tones in increasing frequency order, then moves forward in time. The gNB reverses the mapping, estimates the channel, equalizes the samples and undoes transform precoding when enabled.",
              "Có 10 × 11 × 12 = 1.320 RE dữ liệu. Bộ ánh xạ đi theo chiều tần số tăng dần trên các vị trí khả dụng rồi chuyển sang ký hiệu kế tiếp. gNB tách các RE, ước lượng kênh, cân bằng mẫu và thực hiện biến đổi ngược nếu đã bật tiền mã hóa biến đổi."
            ]
          }
        ],
        quiz: {
          q: ["What does the 120-point DFT change in this allocation?", "Phép DFT 120 điểm thay đổi điều gì trong cấp phát này?"],
          options: [["How symbols are spread across tones", "Cách trải ký hiệu lên các sóng mang con"], ["The number of granted PRBs", "Số PRB được cấp"], ["The transport-block CRC length", "Độ dài CRC của khối truyền tải"]],
          correct: 0,
          why: ["The DFT combines 120 input symbols into 120 frequency components. The same ten PRBs carry the result.", "DFT kết hợp 120 ký hiệu đầu vào thành 120 thành phần tần số. Kết quả vẫn được truyền trên mười PRB đã cấp."]
        }
      }
    ]
  },
  {
    id: 10,
    title: ["SRS and scheduling", "SRS và lập lịch"],
    lessons: [
      {
        id: "srs",
        title: ["Sound the uplink channel", "Thăm dò kênh đường lên"],
        summary: ["Measure the uplink using a known Sounding Reference Signal (SRS).", "Đo kênh đường lên bằng tín hiệu tham chiếu thăm dò (SRS) đã biết."],
        book: [["7.5.3", 358], ["9.3", 386], ["13.3.3", 453]],
        specs: [["38.211", "6.4.1.4"], ["38.214", "6.2.1"], ["38.331", "6.3.2"]],
        steps: [
          {
            title: ["Set the sounding period", "Đặt chu kỳ thăm dò"],
            body: [
              "Before allocating resources, the gNB wants to know which frequencies reach it clearly. It configures the UE to transmit a known SRS even when the UE has no data to send.",
              "Trước khi cấp tài nguyên, gNB muốn biết dải tần nào cho tín hiệu thu rõ. gNB cấu hình UE phát SRS đã biết kể cả khi UE chưa có dữ liệu cần gửi."
            ],
            detail: [
              "Here the SRS is periodic. With offset 4 and period 10 slots, transmissions fall in uplink slots 4 and 14. At 30 kHz that is a 5 ms interval. Try period 5. NR also supports semi-persistent and aperiodic sounding.",
              "SRS trong ví dụ này được phát định kỳ. Độ lệch 4 và chu kỳ 10 khe cho các lần phát ở khe đường lên 4 và 14. Với khoảng cách 30 kHz, hai lần phát cách nhau 5 ms. Thử chu kỳ 5 khe. NR cũng hỗ trợ SRS bán liên tục và không định kỳ."
            ]
          },
          {
            title: ["Space out the pilots", "Bố trí các mẫu tham chiếu"],
            body: [
              "Look across four PRBs. A comb spacing of two puts the known signal on every other subcarrier. Change the comb offset to move between even and odd tones.",
              "Quan sát bốn PRB. Khoảng cách lược bằng hai đặt tín hiệu đã biết trên các sóng mang con cách nhau hai vị trí. Đổi độ lệch lược để chuyển giữa vị trí chẵn và lẻ."
            ],
            detail: [
              "For this single-port resource, C-SRS = 0 and B-SRS = 0 give four PRBs without frequency hopping. The 48 tones contain 48 / 2 = 24 SRS samples per symbol. An offset of 1 selects local indices 1, 3, …, 47.",
              "Tài nguyên một cổng này dùng C-SRS = 0 và B-SRS = 0 để chọn bốn PRB, không nhảy tần. Trong 48 sóng mang có 48 / 2 = 24 mẫu SRS mỗi ký hiệu. Độ lệch 1 chọn các chỉ số cục bộ 1, 3, …, 47."
            ]
          },
          {
            title: ["Count from the slot end", "Đếm từ cuối khe"],
            body: [
              "The UE sends one sounding symbol at the end of the uplink slot. Read the time index carefully. With normal cyclic prefix, the last symbol is numbered 13.",
              "UE phát một ký hiệu thăm dò ở cuối khe đường lên. Hãy chú ý chỉ số thời gian. Với tiền tố vòng thông thường, ký hiệu cuối có chỉ số 13."
            ],
            detail: [
              "RRC counts SRS startPosition backwards from the last symbol. Here startPosition = 0 gives l₀ = 14 − 1 − 0 = 13. An SRS resource can span 1, 2 or 4 consecutive symbols. Its configured duration must fit the available uplink symbols.",
              "RRC đếm startPosition của SRS ngược từ ký hiệu cuối. Ở đây startPosition = 0 cho l₀ = 14 − 1 − 0 = 13. Tài nguyên SRS có thể kéo dài 1, 2 hoặc 4 ký hiệu liên tiếp. Thời lượng cấu hình phải vừa với các ký hiệu đường lên khả dụng."
            ]
          },
          {
            title: ["Estimate channel gain", "Ước lượng hệ số kênh"],
            body: [
              "The gNB knows the SRS value the UE sent on each pilot tone. Comparing the received value with that original reveals the amplitude change and phase rotation introduced by the channel.",
              "gNB biết giá trị SRS mà UE phát trên từng sóng mang tham chiếu. So sánh giá trị thu với giá trị gốc giúp xác định mức thay đổi biên độ và góc quay pha do kênh gây ra."
            ],
            detail: [
              "A simple one-port model is Y[k] = H[k]X[k] + noise. The estimate Ĥ[k] = Y[k]/X[k] uses complex division. If X = 1 and Y = 0.6 + 0.8j, the estimated magnitude is 1. The chart shows only magnitude. Real receivers can average and interpolate estimates.",
              "Mô hình một cổng đơn giản là Y[k] = H[k]X[k] + nhiễu. Ước lượng Ĥ[k] = Y[k]/X[k] dùng phép chia số phức. Nếu X = 1 và Y = 0,6 + 0,8j, độ lớn ước lượng bằng 1. Biểu đồ chỉ hiển thị độ lớn. Máy thu thực tế có thể lấy trung bình và nội suy."
            ]
          },
          {
            title: ["Compare PRBs", "So sánh các PRB"],
            body: [
              "Compare the pilot amplitudes in PRB 1 and PRB 2. The stronger region in PRB 2 is an attractive candidate for a future grant if interference is similar.",
              "So sánh biên độ tín hiệu tham chiếu trong PRB 1 và PRB 2. Nếu mức nhiễu tương tự nhau, vùng tín hiệu mạnh hơn trong PRB 2 là ứng viên tốt cho lần cấp phát tiếp theo."
            ],
            detail: [
              "The illustrated scheduler can combine sounding with interference, power limits and queue length. SRS helps it plan a future transmission. The DM-RS sent with that PUSCH gives the receiver a fresh estimate for demodulation on the actual data allocation.",
              "Bộ lập lịch minh họa có thể kết hợp kết quả thăm dò với nhiễu, giới hạn công suất và độ dài hàng đợi. SRS giúp lập kế hoạch phát. DM-RS đi kèm PUSCH cung cấp ước lượng mới để máy thu giải điều chế trên chính tài nguyên dữ liệu."
            ]
          }
        ],
        quiz: {
          q: ["How many SRS tones occupy four PRBs with comb spacing 2 on one port?", "Bốn PRB có bao nhiêu sóng mang SRS khi khoảng cách lược bằng 2 và dùng một cổng?"],
          options: [["12", "12"], ["24", "24"], ["48", "48"]],
          correct: 1,
          why: ["Four PRBs contain 48 tones. This comb selects half of them. Changing the offset moves the samples while keeping their count.", "Bốn PRB có 48 sóng mang. Lược này chọn một nửa. Đổi độ lệch chỉ thay đổi vị trí mẫu, số lượng vẫn giữ nguyên."]
        }
      },
      {
        id: "scheduling",
        title: ["Schedule an upload", "Lập lịch tải lên"],
        summary: ["See how a request, a buffer report and a channel estimate inform an uplink grant.", "Xem cách yêu cầu, báo cáo bộ đệm và ước lượng kênh giúp gNB cấp phát đường lên."],
        book: [["13.7.1", 493], ["13.7.2", 496], ["7.4.4", 339]],
        specs: [["38.321", "5.4"], ["38.212", "7.3.1.1"], ["38.214", "6.1.2"]],
        steps: [
          {
            title: ["A packet arrives", "Gói dữ liệu đến"],
            body: [
              "The phone has an active connection. A burst of upload data arrives while the UE has no suitable grant. Its MAC layer requests resources using an SR on PUCCH.",
              "Điện thoại đang kết nối. Một đợt dữ liệu cần tải lên xuất hiện khi UE chưa có cấp phát phù hợp. Lớp MAC yêu cầu tài nguyên bằng SR trên PUCCH."
            ],
            detail: [
              "A regular Buffer Status Report (BSR) is triggered in this example. With no available UL-SCH resources for it, the UE triggers an SR. The network already configured an SR resource and periodicity, so the UE can use the next valid opportunity.",
              "Trong ví dụ này, UE kích hoạt báo cáo trạng thái bộ đệm (BSR) loại thường. Do chưa có tài nguyên UL-SCH để gửi báo cáo, UE kích hoạt SR. Mạng đã cấu hình tài nguyên và chu kỳ SR nên UE có thể dùng cơ hội hợp lệ kế tiếp."
            ]
          },
          {
            title: ["Receive a first grant", "Nhận cấp phát đầu tiên"],
            body: [
              "The gNB learns that data is waiting and sends a small initial grant. On PDCCH, the phone decodes downlink control information (DCI) format 0_0 for an uplink transmission.",
              "gNB biết có dữ liệu đang chờ và gửi một cấp phát nhỏ ban đầu. Trên PDCCH, điện thoại giải mã thông tin điều khiển đường xuống (DCI) định dạng 0_0 để phát đường lên."
            ],
            detail: [
              "The DCI identifies a frequency assignment, a time-domain allocation, an MCS and a HARQ process. The UE looks up the indicated time-domain row to obtain the slot offset K₂, starting symbol and length. These parameters define its next PUSCH transmission.",
              "DCI xác định cấp phát tần số, cấp phát thời gian, MCS và tiến trình HARQ. UE tra dòng cấp phát thời gian được chỉ định để lấy độ lệch khe K₂, ký hiệu bắt đầu và độ dài. Các tham số này xác định lần phát PUSCH tiếp theo."
            ]
          },
          {
            title: ["Report the queue", "Báo lượng dữ liệu chờ"],
            body: [
              "The UE includes a BSR in a MAC packet sent on PUSCH. Switch between the small and large queues. Both could have produced exactly the same initial scheduling request.",
              "UE đưa BSR vào gói MAC truyền trên PUSCH. Hãy chuyển giữa hàng đợi ngắn và dài. Cả hai trường hợp đều có thể tạo yêu cầu lập lịch ban đầu giống hệt nhau."
            ],
            detail: [
              "A short BSR has a three-bit logical channel group ID and a five-bit buffer size index. The index points to a range of byte counts remaining after assembling the MAC packet. A long BSR can describe several logical channel groups.",
              "BSR ngắn chứa mã nhóm kênh logic ba bit và chỉ số kích thước bộ đệm năm bit. Chỉ số biểu thị khoảng số byte còn chờ sau khi ghép gói MAC. BSR dài có thể mô tả nhiều nhóm kênh logic."
            ]
          },
          {
            title: ["Size the next grant", "Chọn kích thước cấp phát tiếp theo"],
            body: [
              "The gNB combines the queue estimate with recent sounding measurements. Here the scheduler assigns four PRBs to a small queue and ten to a large one, then signals DCI 0_1.",
              "gNB kết hợp ước lượng hàng đợi với kết quả thăm dò gần nhất. Bộ lập lịch ở đây cấp bốn PRB cho hàng đợi ngắn và mười PRB cho hàng đợi dài, rồi báo bằng DCI 0_1."
            ],
            detail: [
              "These choices illustrate a scheduling policy. The gNB can also consider delay targets, available transmit power and competing users. With suitable configuration, DCI 0_1 can identify an SRS resource and indicate precoding and layer information for codebook-based PUSCH.",
              "Các lựa chọn này minh họa một chính sách lập lịch. gNB còn có thể xét độ trễ mục tiêu, công suất phát khả dụng và các UE khác. Khi được cấu hình phù hợp, DCI 0_1 có thể chỉ ra tài nguyên SRS, thông tin tiền mã hóa và số lớp cho PUSCH dùng bảng mã."
            ]
          },
          {
            title: ["Send the queued bytes", "Gửi dữ liệu trong hàng đợi"],
            body: [
              "MAC fills the new transport block in logical channel priority order. The UE encodes and transmits it on the assigned PUSCH. The gNB checks the decoded block’s CRC.",
              "MAC điền dữ liệu vào khối truyền tải mới theo mức ưu tiên kênh logic. UE mã hóa rồi phát trên PUSCH đã cấp. gNB kiểm tra CRC của khối đã giải mã."
            ],
            detail: [
              "If decoding fails, the gNB can grant a retransmission on the same HARQ process with the new data indicator (NDI) unchanged. The receiver combines soft information from the attempts. A toggled NDI on that process indicates a new transport block in this dynamic-grant example.",
              "Nếu giải mã thất bại, gNB có thể cấp phát truyền lại trên cùng tiến trình HARQ và giữ nguyên chỉ thị dữ liệu mới (NDI). Máy thu kết hợp thông tin mềm của các lần thu. Trong ví dụ cấp phát động này, đảo NDI trên tiến trình đó báo hiệu một khối truyền tải mới."
            ]
          }
        ],
        quiz: {
          q: ["Which input tells the scheduler roughly how many bytes are waiting?", "Thông tin nào cho bộ lập lịch biết gần đúng số byte đang chờ?"],
          options: [["SRS", "SRS"], ["SR", "SR"], ["BSR", "BSR"]],
          correct: 2,
          why: ["The BSR quantizes the remaining queue size. SR requests resources and SRS probes the channel.", "BSR lượng tử hóa kích thước hàng đợi còn lại. SR yêu cầu tài nguyên còn SRS thăm dò kênh."]
        }
      }
    ]
  },
  {
    id: 11,
    title: ["Beams and MIMO", "Búp sóng và MIMO"],
    lessons: [
      {
        id: "csi",
        title: ["From beam sweep to CSI", "Từ quét búp sóng đến báo cáo CSI"],
        summary: ["Follow two downlink beams and interpret a four-part channel report.", "Theo dõi hai búp sóng đường xuống và đọc báo cáo kênh gồm bốn thành phần."],
        book: [["3.7.4", 220], ["9.2", 384], ["10.4", 393], ["13.6", 471]],
        specs: [["38.211", "7.4.1.5"], ["38.215", "5.1.2"], ["38.214", "5.2"]],
        steps: [
          {
            title: ["Sweep the coverage area", "Quét vùng phủ sóng"],
            body: [
              "The base station sends synchronization blocks in two directions. The phone measures each one. This first sweep helps the phone find a usable direction for access.",
              "Trạm gốc phát các khối đồng bộ theo hai hướng. Điện thoại đo từng khối. Lần quét đầu tiên giúp điện thoại tìm hướng phù hợp để truy nhập."
            ],
            detail: [
              "An SSB index identifies a block in a burst. Here each block uses a different transmit beam. Once connected, the UE can measure more focused beams using configured CSI reference signals (CSI-RS). Repeated measurements allow the network to track movement or blockage.",
              "Chỉ số SSB nhận diện một khối trong cụm phát. Trong ví dụ này, mỗi khối dùng một búp phát khác nhau. Khi đã kết nối, UE có thể đo các búp hẹp hơn bằng tín hiệu tham chiếu CSI (CSI-RS) đã cấu hình. Đo lặp lại giúp mạng theo dõi chuyển động hoặc vật cản."
            ]
          },
          {
            title: ["Compare received power", "So sánh công suất thu"],
            body: [
              "Read the CSI-RSRP values. At −72 dBm, resource 1 is stronger than resource 0 at −88 dBm. Switch the stronger beam to explore how the selection changes.",
              "Đọc các giá trị CSI-RSRP. Tài nguyên 1 ở mức −72 dBm mạnh hơn tài nguyên 0 ở mức −88 dBm. Hãy đổi búp mạnh hơn để xem lựa chọn thay đổi như thế nào."
            ],
            detail: [
              "CSI-RSRP measures average received power on the relevant CSI-RS resource elements. The 16 dB difference corresponds to a power ratio of 10^(16/10) ≈ 40. A stronger signal can still suffer interference. This example holds interference and other channel conditions equal.",
              "CSI-RSRP đo công suất thu trung bình trên các phần tử tài nguyên CSI-RS liên quan. Chênh lệch 16 dB tương ứng tỷ số công suất 10^(16/10) ≈ 40. Tín hiệu mạnh vẫn có thể chịu nhiễu. Ví dụ này giả sử mức nhiễu và các điều kiện khác như nhau."
            ]
          },
          {
            title: ["CRI · Name the resource", "CRI · Chỉ ra tài nguyên"],
            body: [
              "The phone reports a CSI-RS Resource Indicator (CRI). Here CRI 1 tells the gNB which configured reference resource the phone selected for the rest of its report.",
              "Điện thoại gửi chỉ thị tài nguyên CSI-RS (CRI). Ở đây CRI bằng 1 cho gNB biết điện thoại đã chọn tài nguyên tham chiếu nào để lập các phần còn lại của báo cáo."
            ],
            detail: [
              "The resource set has two entries, so one bit can distinguish them. The gNB knows which transmit weights it used for each entry. The CRI is meaningful in that configured set. The same number in a different set can refer to another direction.",
              "Tập tài nguyên có hai mục nên một bit đủ để phân biệt. gNB biết bộ trọng số phát đã dùng cho từng mục. CRI có ý nghĩa trong tập đã cấu hình đó. Cùng một giá trị ở tập khác có thể chỉ hướng khác."
            ]
          },
          {
            title: ["RI and PMI · Shape the signal", "RI và PMI · Định hình tín hiệu"],
            body: [
              "Suppose the measured channel can carry two independent streams. The UE recommends two layers with Rank Indicator (RI) 2 and suggests how to combine them using a Precoding Matrix Indicator (PMI).",
              "Giả sử kênh đo được có thể truyền hai luồng độc lập. UE đề xuất hai lớp bằng chỉ thị hạng (RI) bằng 2 và đề xuất cách kết hợp chúng qua chỉ thị ma trận tiền mã hóa (PMI)."
            ],
            detail: [
              "For a configured codebook, the UE evaluates allowed ranks and precoders against a channel estimate. PMI identifies a preferred matrix for the reported rank. A high received power alone cannot establish rank 2. The two spatial paths must also be sufficiently distinguishable.",
              "Với bảng mã đã cấu hình, UE đánh giá các hạng và bộ tiền mã hóa được phép dựa trên ước lượng kênh. PMI xác định ma trận phù hợp với hạng đã báo. Muốn đạt hạng 2, ngoài công suất thu tốt, máy thu còn phải phân biệt được hai đường truyền không gian."
            ]
          },
          {
            title: ["CQI · Recommend a rate", "CQI · Đề xuất tốc độ"],
            body: [
              "The UE estimates which data rate the selected beam and layers can support. The gNB receives this Channel Quality Indicator (CQI) and chooses a modulation and coding scheme for the next grant.",
              "UE ước lượng tốc độ dữ liệu mà búp sóng và các lớp đã chọn hỗ trợ được. gNB nhận chỉ thị chất lượng kênh (CQI) rồi chọn phương thức điều chế và mã hóa cho lần cấp phát tiếp theo."
            ],
            detail: [
              "In CQI table 1, index 10 corresponds to 64QAM and rate 466/1024. The UE seeks the highest supported entry meeting the 10% block error probability target under the reference assumptions. The scheduler may adjust its MCS choice based on recent HARQ results.",
              "Trong bảng CQI 1, chỉ số 10 tương ứng 64QAM và tốc độ mã 466/1024. UE tìm mức cao nhất thỏa mục tiêu xác suất lỗi khối không quá 10% theo điều kiện tham chiếu. Bộ lập lịch có thể điều chỉnh MCS dựa trên kết quả HARQ gần đây."
            ]
          }
        ],
        quiz: {
          q: ["Which field recommends the number of spatial layers?", "Trường nào đề xuất số lớp không gian?"],
          options: [["RI", "RI"], ["CRI", "CRI"], ["PMI", "PMI"]],
          correct: 0,
          why: ["RI recommends the rank. CRI identifies a reference resource and PMI identifies precoding weights for that rank.", "RI đề xuất hạng. CRI chỉ tài nguyên tham chiếu và PMI chỉ bộ trọng số tiền mã hóa cho hạng đó."]
        }
      },
      {
        id: "mimo",
        title: ["From layers to antennas", "Từ lớp đến ăng-ten"],
        summary: ["Trace one or two layers through a small 2 × 2 MIMO channel.", "Theo dõi một hoặc hai lớp qua mô hình kênh MIMO 2 × 2."],
        book: [["1.20", 92], ["2.6", 127], ["4.3.3", 244], ["13.6.3", 478]],
        specs: [["38.211", "7.3.1.3"], ["38.214", "5.2.2.2"]],
        steps: [
          {
            title: ["Choose the rank", "Chọn hạng"],
            body: [
              "Multiple-input multiple-output (MIMO) transmission uses several antennas. Here there are two at each end. Toggle the rank to see how the same hardware can send one stream or two.",
              "Truyền nhiều đầu vào, nhiều đầu ra (MIMO) sử dụng nhiều ăng-ten. Ở đây mỗi đầu có hai ăng-ten. Hãy đổi hạng để xem cùng phần cứng có thể gửi một hoặc hai luồng."
            ],
            detail: [
              "A layer is an independent stream of modulation symbols. Rank 1 can use both transmit antennas for one stream. Rank 2 sends two streams in the same time-frequency resource when the channel can separate them. The diagram treats each transmit path as one antenna for clarity.",
              "Mỗi lớp là một luồng ký hiệu điều chế độc lập. Hạng 1 có thể dùng cả hai ăng-ten phát cho một luồng. Hạng 2 gửi hai luồng trên cùng tài nguyên thời gian và tần số khi kênh cho phép tách chúng. Hình minh họa dùng một ăng-ten cho mỗi đường phát."
            ]
          },
          {
            title: ["Distribute the symbols", "Phân phối các ký hiệu"],
            body: [
              "Start with one codeword’s modulated sequence d₀, d₁, d₂, d₃. At rank 2, the first pair travels together. The next pair follows on the next available resource element.",
              "Bắt đầu với chuỗi ký hiệu điều chế d₀, d₁, d₂, d₃ từ một từ mã. Ở hạng 2, hai ký hiệu đầu đi cùng nhau. Cặp tiếp theo dùng phần tử tài nguyên khả dụng kế tiếp."
            ],
            detail: [
              "Layer 0 gets d₀, d₂, … and layer 1 gets d₁, d₃, … . At one resource element the layer vector is s = [d₀, d₁]ᵀ. With rank 1, all symbols stay on layer 0 in their original order.",
              "Lớp 0 nhận d₀, d₂, … còn lớp 1 nhận d₁, d₃, … Tại một phần tử tài nguyên, vectơ lớp là s = [d₀, d₁]ᵀ. Với hạng 1, mọi ký hiệu vẫn nằm trên lớp 0 theo thứ tự ban đầu."
            ]
          },
          {
            title: ["Apply precoding weights", "Áp dụng trọng số tiền mã hóa"],
            body: [
              "The precoder combines the layers into transmit signals. Follow the links from the two layers. Each transmit path can contain a weighted contribution from both layers.",
              "Bộ tiền mã hóa kết hợp các lớp thành tín hiệu phát. Hãy theo các đường nối từ hai lớp. Mỗi đường phát có thể chứa thành phần có trọng số từ cả hai lớp."
            ],
            detail: [
              "Multiply x = Ws. With the illustrated rank-2 weights, x₀ = (s₀ + s₁)/2 and x₁ = (s₀ − s₁)/2. As a simple arithmetic check, take s₀ = s₁ = 1. Then x₀ = 1 and x₁ = 0. Other weights change the mixture.",
              "Tính x = Ws. Với trọng số hạng 2 trong hình, x₀ = (s₀ + s₁)/2 và x₁ = (s₀ − s₁)/2. Thử phép tính đơn giản với s₀ = s₁ = 1. Khi đó x₀ = 1 và x₁ = 0. Đổi trọng số sẽ thay đổi cách kết hợp."
            ]
          },
          {
            title: ["Cross the radio channel", "Đi qua kênh vô tuyến"],
            body: [
              "Radio propagation changes the transmitted signals before they reach the receiver. The matrix H describes those paths. Here the second path delivers only 80% of its input amplitude.",
              "Quá trình lan truyền vô tuyến làm thay đổi tín hiệu trước khi đến máy thu. Ma trận H mô tả các đường truyền đó. Ở đây đường thứ hai chỉ giữ lại 80% biên độ đầu vào."
            ],
            detail: [
              "The model is y = Hx + n, with noise n. For the pictured diagonal channel, ignoring noise gives y₀ = x₀ and y₁ = 0.8x₁. Real channels can also have phase shifts and cross-coupling, so each receiver can hear both transmitters.",
              "Mô hình là y = Hx + n với nhiễu n. Với kênh đường chéo trong hình, khi bỏ qua nhiễu ta có y₀ = x₀ và y₁ = 0,8x₁. Kênh thực tế có thể gây dịch pha và ghép chéo, khiến mỗi ăng-ten thu nhận được cả hai tín hiệu phát."
            ]
          },
          {
            title: ["Recover the layers", "Khôi phục các lớp"],
            body: [
              "The UE uses DM-RS to estimate how each layer arrived. An equalizer then separates the streams. Reversing the layer mapping restores the original order for demodulation and decoding.",
              "UE dùng DM-RS để ước lượng tác động của kênh lên từng lớp. Bộ cân bằng tách các luồng. Bước ánh xạ lớp ngược khôi phục thứ tự ban đầu để giải điều chế và giải mã."
            ],
            detail: [
              "In this noise-free rank-2 example, undoing the gain and the weights gives s₀ = y₀ + y₁/0.8 and s₁ = y₀ − y₁/0.8. If one path becomes very weak, division amplifies noise. Rank 1 may then deliver more reliable throughput.",
              "Với hạng 2 và bỏ qua nhiễu, loại bỏ tác động của kênh và trọng số cho s₀ = y₀ + y₁/0,8 và s₁ = y₀ − y₁/0,8. Nếu một đường truyền quá yếu, phép chia sẽ khuếch đại nhiễu. Khi đó hạng 1 có thể cho thông lượng ổn định hơn."
            ]
          }
        ],
        quiz: {
          q: ["At rank 2, which symbols go to layer 1 from one codeword?", "Ở hạng 2, lớp 1 nhận những ký hiệu nào từ một từ mã?"],
          options: [["d₀, d₂, …", "d₀, d₂, …"], ["d₁, d₃, …", "d₁, d₃, …"], ["d₀, d₁, d₂, d₃, …", "d₀, d₁, d₂, d₃, …"]],
          correct: 1,
          why: ["Layer mapping alternates symbols between layers 0 and 1. The precoder then combines those layers for transmission.", "Bộ ánh xạ lần lượt đưa các ký hiệu vào lớp 0 và lớp 1. Bộ tiền mã hóa sau đó kết hợp các lớp để phát."]
        }
      }
    ]
  },
  {
    id: 12,
    title: ["End-to-end practice", "Thực hành toàn trình"],
    lessons: [
      {
        id: "initial-access",
        title: ["From power-on to access", "Từ bật máy đến truy nhập"],
        summary: ["Trace one phone from its first synchronization signal to contention resolution.", "Theo dõi điện thoại từ tín hiệu đồng bộ đầu tiên đến khi giải quyết tranh chấp."],
        book: [["3.4", 146], ["6.1", 266], ["6.2", 269], ["13.1.1", 425]],
        specs: [["38.211", "7.4.3"], ["38.213", "13"], ["38.331", "5.2"], ["38.321", "5.1"]],
        steps: [
          {
            title: ["Detect a cell", "Phát hiện ô vô tuyến"],
            body: [
              "Your phone starts with no slot clock for this cell. It searches for a PSS correlation peak, refines its synchronization and uses the SSS to finish identifying the cell.",
              "Điện thoại chưa biết mốc thời gian khe của ô này. Máy tìm đỉnh tương quan PSS, tinh chỉnh đồng bộ rồi dùng SSS để xác định đầy đủ mã nhận dạng ô."
            ],
            detail: [
              "The PSS gives N_ID⁽²⁾ = 2. The SSS search yields N_ID⁽¹⁾ = 5. Combine them to get PCI = 3 × 5 + 2 = 17. Change PCI to 18 and notice how the two sequence indices and PBCH pilot offset change together.",
              "PSS cho N_ID⁽²⁾ = 2. Quá trình tìm SSS cho N_ID⁽¹⁾ = 5. Kết hợp lại ta có PCI = 3 × 5 + 2 = 17. Đổi PCI thành 18 và quan sát hai chỉ số chuỗi cùng độ lệch tín hiệu tham chiếu PBCH thay đổi."
            ]
          },
          {
            title: ["Decode the MIB", "Giải mã MIB"],
            body: [
              "The UE knows where the PBCH pilots sit inside the synchronization block. It uses them to estimate the channel, recover the broadcast bits and read the Master Information Block (MIB).",
              "UE biết vị trí tín hiệu tham chiếu PBCH trong khối đồng bộ. Thiết bị dùng chúng để ước lượng kênh, khôi phục các bit quảng bá và đọc khối thông tin chính (MIB)."
            ],
            detail: [
              "For PCI 17, v = 17 mod 4 = 1. The UE tests the appropriate PBCH DM-RS hypotheses, equalizes and decodes PBCH. In this cell pdcch-ConfigSIB1 in the MIB supplies the indices for CORESET 0 and Search Space 0.",
              "Với PCI 17, v = 17 mod 4 = 1. UE thử các giả thuyết DM-RS của PBCH phù hợp, cân bằng và giải mã PBCH. Trong ô này, pdcch-ConfigSIB1 trong MIB cung cấp các chỉ số cho CORESET 0 và Search Space 0."
            ]
          },
          {
            title: ["Find SIB1", "Tìm SIB1"],
            body: [
              "Follow the control channel first. The UE looks for a PDCCH assignment addressed to SI-RNTI. That assignment tells the UE where to decode SIB1 on PDSCH.",
              "Hãy theo kênh điều khiển trước. UE tìm lệnh cấp phát trên PDCCH dành cho SI-RNTI. Lệnh này cho UE biết nơi giải mã SIB1 trên PDSCH."
            ],
            detail: [
              "DCI format 1_0 identifies the time and frequency allocation and MCS for the system information. The UE checks cell access information in SIB1. In the initial uplink BWP it reads RACH-ConfigCommon to determine which PRACH resources are available.",
              "DCI định dạng 1_0 chỉ ra cấp phát thời gian, tần số và MCS cho thông tin hệ thống. UE kiểm tra thông tin truy nhập ô trong SIB1. Ở BWP đường lên ban đầu, UE đọc RACH-ConfigCommon để xác định các tài nguyên PRACH khả dụng."
            ]
          },
          {
            title: ["Request timing and a grant", "Xin căn chỉnh thời gian và cấp phát"],
            body: [
              "In Msg1 the phone sends preamble 7 in an eligible PRACH occasion. In Msg2 the gNB returns a Random Access Response. Match the RAPID to the preamble you selected.",
              "Ở Msg1, điện thoại phát preamble 7 trong một cơ hội PRACH hợp lệ. Ở Msg2, gNB gửi phản hồi truy nhập ngẫu nhiên. Hãy đối chiếu RAPID với preamble đã chọn."
            ],
            detail: [
              "The UE switches from monitoring SI-RNTI for system information to monitoring the occasion’s RA-RNTI for the response. RAPID 7 identifies the matching entry. Its timing advance and uplink grant prepare Msg3. Change the preamble to 13 and check which identifier follows it.",
              "UE chuyển từ theo dõi SI-RNTI để nhận thông tin hệ thống sang theo dõi RA-RNTI của cơ hội PRACH để nhận phản hồi. RAPID 7 xác định mục phù hợp. Lệnh căn chỉnh thời gian và cấp phát đường lên giúp UE chuẩn bị Msg3. Đổi preamble thành 13 rồi kiểm tra định danh thay đổi theo."
            ]
          },
          {
            title: ["Confirm the winning UE", "Xác nhận UE truy nhập thành công"],
            body: [
              "The phone sends RRCSetupRequest on PUSCH in Msg3. It receives Msg4 on PDSCH and checks the echoed identity. A match completes contention-based random access.",
              "Điện thoại gửi RRCSetupRequest trên PUSCH trong Msg3. Máy nhận Msg4 trên PDSCH và kiểm tra định danh được gửi lại. Nếu khớp, quá trình truy nhập ngẫu nhiên dựa trên tranh chấp hoàn tất."
            ],
            detail: [
              "In this example the UE accepts RRCSetup and sends RRCSetupComplete on a subsequent grant. Core registration, security procedures and a PDU session are also needed for the internet data exchange in the next lesson. Those steps happen between the two traces.",
              "Trong ví dụ này, UE chấp nhận RRCSetup và gửi RRCSetupComplete bằng một cấp phát sau đó. Để trao đổi dữ liệu Internet như trong bài kế tiếp, UE còn cần đăng ký với mạng lõi, thực hiện thủ tục bảo mật và thiết lập phiên PDU. Các bước đó diễn ra giữa hai chuỗi sự kiện."
            ]
          }
        ],
        quiz: {
          q: ["The MIB decoded successfully. How does the UE find the PDSCH carrying SIB1?", "UE đã giải mã MIB thành công. Làm sao tìm PDSCH mang SIB1?"],
          options: [["Read the timing advance from Msg2.", "Đọc lệnh căn chỉnh thời gian từ Msg2."], ["Use the PCI as a PRB index.", "Dùng PCI làm chỉ số PRB."], ["Monitor the indicated PDCCH resources for an SI-RNTI assignment.", "Theo dõi tài nguyên PDCCH được chỉ định để tìm cấp phát dành cho SI-RNTI."]],
          correct: 2,
          why: ["The MIB points to the control resources. The decoded DCI identifies the PDSCH allocation, and the UE reads SIB1 there.", "MIB chỉ đến tài nguyên điều khiển. DCI giải mã được chỉ ra cấp phát PDSCH và UE đọc SIB1 tại đó."]
        }
      },
      {
        id: "connected-data",
        title: ["Follow a packet exchange", "Theo dõi trao đổi gói tin"],
        summary: ["Read a ten-slot TDD timeline using the three timing offsets K₀, K₁ and K₂.", "Đọc dòng thời gian TDD gồm mười khe bằng ba độ lệch K₀, K₁ và K₂."],
        book: [["3.5.6", 173], ["3.5.4", 168], ["13.5", 459], ["16.3", 550]],
        specs: [["38.214", "5.1.2.1"], ["38.213", "9.2.3"], ["38.214", "6.1.2.1"]],
        steps: [
          {
            title: ["Slot n · Read a DL assignment", "Khe n · Đọc cấp phát đường xuống"],
            body: [
              "With an active data session, the phone receives a web packet. Start at slot 0. The gNB sends DCI 1_0 on PDCCH to schedule the downlink data.",
              "Khi phiên dữ liệu đang hoạt động, điện thoại nhận một gói tin web. Bắt đầu ở khe 0. gNB phát DCI 1_0 trên PDCCH để lập lịch dữ liệu đường xuống."
            ],
            detail: [
              "At 30 kHz each slot lasts 0.5 ms. The example repeats three downlink slots (D), one special slot (S) and one uplink slot (U). The UE checks the DCI with its C-RNTI and retrieves an allocation row giving K₀ = 0.",
              "Ở khoảng cách 30 kHz, mỗi khe dài 0,5 ms. Ví dụ lặp lại ba khe đường xuống (D), một khe đặc biệt (S) và một khe đường lên (U). UE kiểm tra DCI bằng C-RNTI và tra dòng cấp phát cho K₀ = 0."
            ]
          },
          {
            title: ["Slot n · Decode PDSCH", "Khe n · Giải mã PDSCH"],
            body: [
              "K₀ counts slots from the scheduling DCI to the downlink data. Zero means the UE receives the scheduled PDSCH in the same slot, on the indicated symbols and PRBs.",
              "K₀ đếm số khe từ DCI lập lịch đến dữ liệu đường xuống. Giá trị 0 nghĩa là UE nhận PDSCH trong cùng khe trên các ký hiệu và PRB đã chỉ định."
            ],
            detail: [
              "Here the control region comes first and the data follows. The UE estimates the channel using DM-RS, equalizes, demodulates and descrambles. It reverses rate matching, decodes LDPC and checks the transport block CRC. A successful DL-SCH block passes to MAC.",
              "Ở đây vùng điều khiển xuất hiện trước rồi đến dữ liệu. UE dùng DM-RS để ước lượng kênh, cân bằng, giải điều chế và giải xáo trộn. UE khôi phục tốc độ, giải mã LDPC và kiểm tra CRC khối truyền tải. Khối DL-SCH hợp lệ được chuyển lên MAC."
            ]
          },
          {
            title: ["Slot n + 4 · Give feedback", "Khe n + 4 · Gửi phản hồi"],
            body: [
              "K₁ counts slots from PDSCH to HARQ feedback. With K₁ = 4 the phone sends ACK on PUCCH in slot 4. Switch to NACK to model a failed decoding attempt.",
              "K₁ đếm số khe từ PDSCH đến phản hồi HARQ. Với K₁ = 4, điện thoại gửi ACK trên PUCCH ở khe 4. Chuyển sang NACK để mô phỏng một lần giải mã thất bại."
            ],
            detail: [
              "The slot starts 4 × 0.5 ms = 2 ms after the start of slot 0. The uplink direction makes the feedback possible. A NACK can cause a later downlink retransmission. The uplink grant in the next step is an independent scheduling decision.",
              "Khe này bắt đầu sau đầu khe 0 một khoảng 4 × 0,5 ms = 2 ms. Hướng đường lên cho phép phát phản hồi. NACK có thể dẫn đến truyền lại đường xuống sau đó. Cấp phát đường lên ở bước kế tiếp là một quyết định lập lịch độc lập."
            ]
          },
          {
            title: ["Slot n + 5 · Get a UL grant", "Khe n + 5 · Nhận cấp phát đường lên"],
            body: [
              "The next downlink slot begins a new pattern. The gNB sends DCI 0_0 on PDCCH to schedule queued uplink data. The UE reads K₂ = 4 from the indicated allocation.",
              "Khe đường xuống tiếp theo mở đầu một chu kỳ mới. gNB phát DCI 0_0 trên PDCCH để lập lịch dữ liệu đường lên đang chờ. UE tra cấp phát được chỉ định và đọc K₂ = 4."
            ],
            detail: [
              "K₂ starts from the uplink grant’s slot. Here that is slot 5, so 5 + 4 gives PUSCH slot 9. The UE prepares its transport block, follows the indicated MCS, and maps coded symbols and DM-RS into the grant.",
              "K₂ được tính từ khe nhận lệnh cấp phát đường lên. Ở đây đó là khe 5, nên 5 + 4 cho khe PUSCH 9. UE chuẩn bị khối truyền tải, áp dụng MCS được chỉ định rồi ánh xạ các ký hiệu mã và DM-RS lên tài nguyên được cấp."
            ]
          },
          {
            title: ["Slot n + 9 · Send PUSCH", "Khe n + 9 · Phát PUSCH"],
            body: [
              "The UE transmits its data in the next full uplink slot. The gNB uses DM-RS to estimate the channel and decodes UL-SCH. Move the first slot to 10 and predict the new timing.",
              "UE truyền dữ liệu ở khe đường lên đầy đủ kế tiếp. gNB dùng DM-RS để ước lượng kênh và giải mã UL-SCH. Đổi khe đầu tiên thành 10 rồi dự đoán các mốc thời gian mới."
            ],
            detail: [
              "Starting at slot 10 gives PDCCH and PDSCH in 10, feedback in 14, the uplink grant in 15 and PUSCH in 19. The last transmission starts at 9.5 ms within the 10 ms frame. Each offset is measured from its own triggering event.",
              "Bắt đầu ở khe 10 thì PDCCH và PDSCH ở khe 10, phản hồi ở khe 14, cấp phát đường lên ở khe 15 và PUSCH ở khe 19. Lần phát cuối bắt đầu tại mốc 9,5 ms trong khung 10 ms. Mỗi độ lệch được tính từ sự kiện kích hoạt tương ứng."
            ]
          }
        ],
        quiz: {
          q: ["The UL grant arrives in slot 15 with K₂ = 4. When does PUSCH start?", "Cấp phát đường lên đến ở khe 15 với K₂ = 4. PUSCH bắt đầu ở khe nào?"],
          options: [["Slot 19", "Khe 19"], ["Slot 14", "Khe 14"], ["Slot 15", "Khe 15"]],
          correct: 0,
          why: ["Add K₂ to the grant slot. Slot 19 is an uplink slot, four slots or 2 ms after slot 15.", "Cộng K₂ vào khe nhận cấp phát. Khe 19 là khe đường lên, cách khe 15 bốn khe, tức 2 ms."]
        }
      }
    ]
  }
]
