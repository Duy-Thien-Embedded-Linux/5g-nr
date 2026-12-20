// Each exercise opens on the step where its control and result are both visible.
export const labs = {
  'phone-to-network': [
    0,
    'Switch from uplink to downlink. Follow the orange packets. Which device receives the web page, and which part of the route uses radio?',
    'Chuyển từ đường lên sang đường xuống và theo dõi các gói màu cam. Thiết bị nào nhận trang web? Đoạn nào dùng sóng vô tuyến?',
  ],
  'inside-the-gnb': [
    1,
    'Switch between the two planes. Identify the top radio protocol, the part of the CU that hosts it, and the endpoint in the core.',
    'Đổi qua lại giữa hai mặt phẳng. Xác định giao thức vô tuyến trên cùng, khối CU chứa nó và điểm cuối trong mạng lõi.',
  ],
  'ofdm-time': [
    4,
    'Double the subcarrier spacing. Predict the new slot duration, then check the number of slots in 10 ms.',
    'Tăng gấp đôi khoảng cách sóng mang con. Dự đoán thời lượng khe mới rồi kiểm tra số khe trong 10 ms.',
  ],
  'resource-grid': [
    3,
    'Start a 24-RB bandwidth part at CRB 16. Find the last CRB. Then change the width while keeping the start fixed.',
    'Đặt phần băng thông 24 RB bắt đầu tại CRB 16. Tìm CRB cuối. Sau đó đổi độ rộng và giữ nguyên vị trí đầu.',
  ],
  'sync-sequences': [
    4,
    'Set the identity group to 335 and the sector to 2. What is the largest possible PCI? Change only the group and watch which sequence stays fixed.',
    'Đặt nhóm nhận dạng là 335 và NID₂ là 2. PCI lớn nhất là bao nhiêu? Chỉ đổi nhóm và xem chuỗi nào giữ nguyên.',
  ],
  'cell-search': [
    2,
    'Move the arrival time from 24 to 40 samples, then set the frequency error to −6 kHz. Compare the peak position and the phase arrow.',
    'Đổi thời điểm đến từ 24 sang 40 mẫu, rồi đặt sai lệch tần số là −6 kHz. So sánh vị trí đỉnh và hướng mũi tên pha.',
  ],
  'ssb-map': [
    3,
    'Change the PCI from 17 to 18. Zoom in on the orange reference elements. Does their count change when their positions shift?',
    'Đổi PCI từ 17 sang 18. Phóng to các phần tử tham chiếu màu cam. Số lượng có thay đổi khi vị trí dịch đi không?',
  ],
  'mib-to-sib1': [
    2,
    'Try CORESET 0 configuration indices 0 and 5. Check which dimension of the control region grows.',
    'Thử chỉ số cấu hình CORESET 0 là 0 và 5. Kiểm tra chiều nào của vùng điều khiển tăng lên.',
  ],
  'control-resources': [
    3,
    'Compare the two level-4 candidates. Now choose level 8. Count the occupied CCEs and predict the number of coded bits.',
    'So sánh hai ứng viên mức 4 rồi chọn mức 8. Đếm số CCE bị chiếm và dự đoán số bit đã mã hóa.',
  ],
  'dci-chain': [
    3,
    'Change the aggregation level from 4 to 8. Does rate matching remove bits or repeat them? Compare E with N.',
    'Đổi mức kết tập từ 4 sang 8. Khâu phối hợp tốc độ bỏ bớt bit hay lặp bit? So sánh E với N.',
  ],
  'transport-block': [
    1,
    'Keep 10 PRBs and raise MCS from 0 to 1. Check why the transport block grows even though the coded bit budget stays fixed.',
    'Giữ 10 PRB và tăng MCS từ 0 lên 1. Tìm lý do khối truyền tải tăng dù số bit mã hóa khả dụng giữ nguyên.',
  ],
  'data-to-air': [
    2,
    'Switch from one to two layers with a fixed codeword. How many symbols go to each layer? Then move the QPSK point by changing the bit pair.',
    'Chuyển từ một sang hai lớp với từ mã cố định. Mỗi lớp nhận bao nhiêu ký hiệu? Sau đó đổi cặp bit để di chuyển điểm QPSK.',
  ],
  prach: [
    2,
    'Select another SSB and follow the line to its PRACH occasion. Then choose a different preamble for the same occasion.',
    'Chọn một SSB khác và theo dõi đường nối đến cơ hội PRACH. Sau đó đổi preamble cho cùng cơ hội.',
  ],
  'random-access': [
    3,
    'Compare a matching RAR with a timeout. Which message would the UE send next in each case?',
    'So sánh trường hợp nhận RAR phù hợp và hết thời gian chờ. Trong mỗi trường hợp, UE sẽ gửi bản tin nào tiếp theo?',
  ],
  uci: [
    4,
    'Choose NACK and toggle PUSCH overlap. Track the same feedback bit as its physical channel changes.',
    'Chọn NACK và bật tắt tùy chọn trùng PUSCH. Theo dõi cùng bit phản hồi khi kênh vật lý thay đổi.',
  ],
  'pucch-formats': [
    2,
    'Compare formats 0 and 2. Count the symbols and pilot positions. Which format carries the eight-bit report?',
    'So sánh định dạng 0 và 2. Đếm số ký hiệu và vị trí tham chiếu. Định dạng nào truyền báo cáo tám bit?',
  ],
  'ul-sch': [
    2,
    'Choose MCS 1 and compare the lifting size and filler bits with MCS 0. Check the final coded length.',
    'Chọn MCS 1 và so sánh hệ số nâng cùng số bit đệm với MCS 0. Kiểm tra độ dài mã cuối cùng.',
  ],
  pusch: [
    2,
    'Toggle transform precoding and trace the first modulation symbol. How many subcarriers can it influence after the DFT?',
    'Bật tắt tiền mã hóa biến đổi và theo dõi ký hiệu điều chế đầu tiên. Sau DFT, nó có thể ảnh hưởng đến bao nhiêu sóng mang con?',
  ],
  srs: [
    1,
    'Switch the comb offset and halve the sounding period. Compare the occupied tones and the number of SRS occasions.',
    'Đổi độ lệch lược rồi giảm một nửa chu kỳ thăm dò. So sánh các sóng mang được dùng và số cơ hội phát SRS.',
  ],
  scheduling: [
    3,
    'Change the buffer size. Compare the first grant with the one the scheduler chooses after receiving the buffer status report.',
    'Đổi lượng dữ liệu trong bộ đệm. So sánh cấp phát đầu tiên với cấp phát sau khi bộ lập lịch nhận báo cáo bộ đệm.',
  ],
  csi: [
    2,
    'Make beam 0 stronger than beam 1. Which CSI-RS resource does the UE recommend now?',
    'Chọn búp sóng 0 mạnh hơn búp sóng 1. UE sẽ đề xuất tài nguyên CSI-RS nào?',
  ],
  mimo: [
    2,
    'Switch between ranks 1 and 2. Follow the layers into the precoder and compare the dimensions of W.',
    'Chuyển giữa hạng 1 và 2. Theo dõi các lớp vào bộ tiền mã hóa và so sánh kích thước của W.',
  ],
  'initial-access': [
    0,
    'Change the PCI, then the preamble. Compare the reference-signal offset with the identifier used to match Msg2.',
    'Đổi PCI rồi đổi preamble. So sánh độ lệch tín hiệu tham chiếu và mã nhận dạng dùng để đối chiếu Msg2.',
  ],
  'connected-data': [
    4,
    'Move the first slot to 10. Find the feedback slot and the PUSCH slot. Check which scheduling event each offset refers to.',
    'Đặt khe đầu là 10. Tìm khe phản hồi và khe PUSCH. Kiểm tra mốc lập lịch dùng để tính từng độ lệch.',
  ],
}
