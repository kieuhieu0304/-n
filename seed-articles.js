// Bài viết mẫu cho "Thư viện sức khỏe". Nội dung mang tính tham khảo chung.
const AUTHOR = 'Ban chuyên môn Phòng khám';

module.exports = [
  // ---------- THUỐC ----------
  { category: 'drug', icon: '💊', date: '2026-11-05',
    title: 'Paracetamol: dùng đúng cách để giảm đau, hạ sốt an toàn',
    summary: 'Paracetamol là thuốc giảm đau, hạ sốt thông dụng nhưng dùng quá liều có thể gây hại cho gan.',
    content: `Paracetamol (acetaminophen) là một trong những thuốc giảm đau, hạ sốt được dùng phổ biến nhất, thường dùng cho đau đầu, đau răng, đau cơ và sốt nhẹ.

Điều quan trọng nhất là dùng đúng liều ghi trên nhãn hoặc theo hướng dẫn của bác sĩ, dược sĩ, và giữ khoảng cách giữa các lần uống theo hướng dẫn. Nhiều thuốc cảm, thuốc cúm dạng phối hợp cũng chứa paracetamol, vì vậy cần đọc kỹ thành phần để tránh uống trùng.

Quá liều paracetamol có thể gây tổn thương gan nghiêm trọng. Người có bệnh gan, uống rượu thường xuyên, phụ nữ mang thai hoặc cho con bú, và trẻ nhỏ cần hỏi ý kiến bác sĩ hoặc dược sĩ trước khi dùng. Nếu sốt cao kéo dài hoặc đau không giảm, hãy đi khám thay vì tăng liều.` },
  { category: 'drug', icon: '🧪', date: '2026-10-28',
    title: 'Kháng sinh: khi nào cần dùng và vì sao không nên tự ý dùng',
    summary: 'Kháng sinh chỉ có tác dụng với vi khuẩn, không điều trị được cảm lạnh hay cúm do virus.',
    content: `Kháng sinh là nhóm thuốc diệt hoặc ức chế vi khuẩn. Chúng không có tác dụng với bệnh do virus như cảm lạnh thông thường, cúm hay đa số trường hợp viêm họng do virus.

Dùng kháng sinh không cần thiết hoặc không đúng cách làm vi khuẩn dễ trở nên kháng thuốc, khiến những lần nhiễm khuẩn sau khó điều trị hơn. Vì vậy chỉ nên dùng khi có chỉ định của bác sĩ.

Khi được kê kháng sinh, hãy uống đủ liều, đủ thời gian theo hướng dẫn, kể cả khi đã thấy đỡ. Không dùng lại thuốc còn thừa hay chia sẻ thuốc cho người khác. Nếu xuất hiện phát ban, khó thở, sưng môi mặt, cần ngừng thuốc và đến cơ sở y tế ngay.` },
  { category: 'drug', icon: '🏷️', date: '2026-09-15',
    title: 'Cách đọc nhãn và bảo quản thuốc đúng cách',
    summary: 'Đọc kỹ nhãn thuốc và bảo quản đúng giúp thuốc giữ được hiệu quả và an toàn.',
    content: `Trước khi dùng thuốc, hãy đọc kỹ nhãn và tờ hướng dẫn: tên thuốc và hoạt chất, công dụng, liều dùng, chống chỉ định, tác dụng không mong muốn và hạn sử dụng. Không dùng thuốc đã hết hạn hoặc có dấu hiệu bất thường như đổi màu, vón cục, có mùi lạ.

Hầu hết thuốc nên để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đặt ngoài tầm với của trẻ em. Một số thuốc cần bảo quản trong tủ lạnh, hãy làm đúng theo hướng dẫn trên nhãn.

Nếu đang dùng nhiều loại thuốc, thực phẩm chức năng hay thảo dược, hãy báo cho bác sĩ hoặc dược sĩ để tránh tương tác thuốc. Thuốc cũ không dùng nữa nên được mang đến điểm thu hồi thuốc, không vứt bừa bãi.` },

  // ---------- DƯỢC LIỆU ----------
  { category: 'herb', icon: '🌿', date: '2026-11-01',
    title: 'Gừng: gia vị quen thuộc và những lưu ý khi dùng',
    summary: 'Gừng được dùng rộng rãi trong ẩm thực và y học cổ truyền, nhưng không thay thế thuốc điều trị.',
    content: `Gừng là củ quen thuộc trong bếp Việt, thường dùng nấu ăn, pha trà hoặc làm mứt. Trong y học cổ truyền, gừng được xem là vị có tính ấm, hay dùng khi cảm lạnh, đầy bụng.

Một số nghiên cứu cho thấy gừng có thể giúp giảm buồn nôn nhẹ, chẳng hạn khi say tàu xe. Tuy vậy, hiệu quả còn tùy người và không thay thế cho thuốc khi bệnh cần điều trị.

Người đang dùng thuốc chống đông máu, có bệnh dạ dày như viêm loét, hoặc đang mang thai nên hỏi bác sĩ trước khi dùng gừng với lượng lớn hoặc dạng thực phẩm bổ sung. Dùng vừa phải trong chế độ ăn hằng ngày thường là an toàn.` },
  { category: 'herb', icon: '🌱', date: '2026-10-20',
    title: 'Nghệ và curcumin: điều khoa học đã biết',
    summary: 'Nghệ là gia vị và dược liệu quen thuộc; curcumin được nghiên cứu nhiều nhưng bằng chứng lâm sàng còn hạn chế.',
    content: `Nghệ là gia vị tạo màu vàng cho nhiều món ăn, hoạt chất chính là curcumin. Trong dân gian, nghệ thường được dùng để hỗ trợ tiêu hóa và chăm sóc vết thương ngoài da.

Curcumin được nghiên cứu nhiều với đặc tính chống oxy hóa và kháng viêm, nhưng phần lớn kết quả mới ở mức nghiên cứu ban đầu, và cơ thể hấp thu curcumin kém. Vì vậy không nên xem nghệ là thuốc chữa bệnh.

Người có sỏi mật, đang dùng thuốc chống đông hoặc chuẩn bị phẫu thuật nên hỏi ý kiến bác sĩ trước khi dùng nghệ dạng viên hoặc liều cao. Dùng nghệ như gia vị trong bữa ăn thường không gây vấn đề.` },
  { category: 'herb', icon: '🍵', date: '2026-08-30',
    title: 'Dùng thảo dược an toàn: những điều cần biết',
    summary: 'Tự nhiên không có nghĩa là hoàn toàn an toàn: thảo dược cũng có thể gây tác dụng phụ và tương tác thuốc.',
    content: `Nhiều người tin rằng thảo dược lành tính vì có nguồn gốc tự nhiên, nhưng thảo dược chứa hoạt chất và vẫn có thể gây dị ứng, tác dụng phụ hoặc tương tác với thuốc đang dùng.

Hãy chọn sản phẩm có nguồn gốc rõ ràng, ghi rõ thành phần và hạn dùng; tránh các sản phẩm quảng cáo "chữa khỏi mọi bệnh". Không tự ý dùng thảo dược thay cho thuốc điều trị các bệnh mạn tính như huyết áp, tiểu đường.

Trước khi dùng, đặc biệt khi mang thai, cho con bú, cho trẻ nhỏ, người cao tuổi hoặc đang dùng thuốc khác, hãy hỏi bác sĩ hoặc dược sĩ. Nếu thấy buồn nôn, phát ban, chóng mặt sau khi dùng, hãy ngừng và đi khám.` },

  // ---------- BỆNH ----------
  { category: 'disease', icon: '🤧', date: '2026-11-08',
    title: 'Cảm cúm: cách chăm sóc tại nhà và dấu hiệu cần đi khám',
    summary: 'Phần lớn cảm cúm tự khỏi sau vài ngày, nhưng một số dấu hiệu cần được bác sĩ thăm khám.',
    content: `Cúm do virus gây ra, thường có sốt, ho, đau họng, nghẹt mũi, đau mỏi người và mệt. Đa số người khỏe mạnh hồi phục sau khoảng một tuần với nghỉ ngơi, uống đủ nước và ăn uống đầy đủ.

Thuốc hạ sốt, giảm đau có thể giúp dễ chịu hơn nhưng cần dùng đúng hướng dẫn. Kháng sinh không có tác dụng với virus cúm. Hãy đeo khẩu trang khi ho, rửa tay thường xuyên và nghỉ ở nhà để tránh lây cho người khác.

Cần đi khám sớm nếu sốt cao kéo dài, khó thở, đau tức ngực, lú lẫn, hoặc bệnh không cải thiện sau vài ngày. Trẻ nhỏ, phụ nữ mang thai, người cao tuổi và người có bệnh nền có nguy cơ biến chứng cao hơn. Tiêm vắc xin cúm hằng năm giúp giảm nguy cơ mắc bệnh nặng.` },
  { category: 'disease', icon: '🩺', date: '2026-10-12',
    title: 'Tăng huyết áp: vì sao cần đo huyết áp định kỳ',
    summary: 'Tăng huyết áp thường không có triệu chứng rõ ràng, nên đo huyết áp định kỳ là cách phát hiện sớm.',
    content: `Tăng huyết áp là tình trạng áp lực máu lên thành động mạch cao kéo dài. Bệnh thường diễn tiến âm thầm, nhiều người chỉ phát hiện khi đã có biến chứng như đột quỵ, bệnh tim hoặc suy thận.

Theo nhiều hướng dẫn, huyết áp từ 140/90 mmHg trở lên khi đo đúng cách ở nhiều thời điểm được xem là tăng huyết áp. Việc chẩn đoán và đặt mục tiêu điều trị cần do bác sĩ quyết định.

Giảm muối trong khẩu phần ăn, tăng rau xanh và trái cây, vận động đều đặn, giữ cân nặng hợp lý, hạn chế rượu bia và không hút thuốc đều giúp kiểm soát huyết áp. Nếu bác sĩ đã kê thuốc, hãy uống đều đặn và không tự ý ngừng thuốc khi thấy huyết áp đã ổn.` },
  { category: 'disease', icon: '🍬', date: '2026-09-22',
    title: 'Đái tháo đường típ 2: nhận biết sớm và sống chung với bệnh',
    summary: 'Phát hiện sớm và kiểm soát đường huyết tốt giúp giảm nguy cơ biến chứng lâu dài.',
    content: `Đái tháo đường típ 2 xảy ra khi cơ thể không dùng insulin hiệu quả, làm đường huyết tăng cao. Các dấu hiệu có thể gặp gồm khát nhiều, tiểu nhiều, mệt mỏi, sụt cân không rõ nguyên nhân, vết thương lâu lành; tuy nhiên nhiều người ban đầu không có triệu chứng.

Thừa cân, ít vận động, tiền sử gia đình và tuổi cao là các yếu tố nguy cơ. Người có yếu tố nguy cơ nên kiểm tra đường huyết định kỳ theo hướng dẫn của bác sĩ.

Kiểm soát bệnh dựa trên chế độ ăn hợp lý, vận động thường xuyên, dùng thuốc theo chỉ định và theo dõi định kỳ. Đường huyết kéo dài cao có thể gây tổn thương mắt, thận, thần kinh và mạch máu, nên việc tái khám đều đặn rất quan trọng.` },

  // ---------- CƠ THỂ ----------
  { category: 'body', icon: '❤️', date: '2026-11-10',
    title: 'Trái tim: cơ quan làm việc không ngừng nghỉ',
    summary: 'Tim bơm máu đi nuôi toàn cơ thể; lối sống lành mạnh là cách đơn giản để bảo vệ tim.',
    content: `Tim là một khối cơ rỗng có nhiệm vụ bơm máu mang oxy và dưỡng chất đến khắp cơ thể. Ở người trưởng thành, nhịp tim khi nghỉ ngơi thường vào khoảng 60 đến 100 lần mỗi phút.

Để bảo vệ tim, nên vận động thể lực đều đặn, ăn nhiều rau quả và ngũ cốc nguyên hạt, hạn chế muối, đường và chất béo bão hòa, ngủ đủ giấc, không hút thuốc và kiểm soát huyết áp, mỡ máu, đường huyết.

Hãy đến cơ sở y tế ngay nếu có đau thắt ngực, khó thở đột ngột, vã mồ hôi lạnh, choáng váng hoặc ngất. Đây có thể là dấu hiệu của vấn đề tim mạch cấp tính cần được xử trí khẩn cấp.` },
  { category: 'body', icon: '🧬', date: '2026-10-05',
    title: 'Lá gan: nhà máy chuyển hóa của cơ thể',
    summary: 'Gan tham gia chuyển hóa, lọc độc và tạo mật; hạn chế rượu bia và tiêm vắc xin viêm gan B giúp bảo vệ gan.',
    content: `Gan là tạng lớn nằm ở phần trên bên phải của ổ bụng. Gan tham gia chuyển hóa chất dinh dưỡng, xử lý và thải độc nhiều chất, dự trữ năng lượng và sản xuất mật giúp tiêu hóa chất béo.

Tổn thương gan có thể diễn ra âm thầm trong thời gian dài. Các nguyên nhân thường gặp gồm viêm gan virus, uống nhiều rượu bia, thừa cân gây gan nhiễm mỡ và dùng thuốc hoặc thảo dược không đúng cách.

Để bảo vệ gan, hãy tiêm vắc xin viêm gan B, hạn chế rượu bia, giữ cân nặng hợp lý, ăn uống cân đối và không tự ý dùng thuốc hay thực phẩm bổ sung kéo dài. Nếu có vàng da, nước tiểu sẫm màu, mệt mỏi kéo dài, hãy đi khám.` },
  { category: 'body', icon: '🍽️', date: '2026-09-05',
    title: 'Dạ dày và những thói quen ăn uống tốt',
    summary: 'Ăn uống điều độ giúp dạ dày hoạt động tốt; đau bụng kéo dài hoặc đi ngoài phân đen cần được khám sớm.',
    content: `Dạ dày chứa và nghiền thức ăn, tiết axit và enzym để bắt đầu quá trình tiêu hóa. Lớp niêm mạc dạ dày bảo vệ thành dạ dày khỏi tác động của axit.

Thói quen tốt cho dạ dày gồm ăn đúng bữa, nhai kỹ, tránh ăn quá no, hạn chế rượu bia, đồ quá cay, nhiều dầu mỡ và không hút thuốc. Dùng thuốc giảm đau nhóm kháng viêm không steroid (NSAID) kéo dài có thể gây kích ứng và loét dạ dày, nên cần dùng theo chỉ dẫn của bác sĩ.

Hãy đi khám sớm nếu đau thượng vị kéo dài, nôn ra máu, đi ngoài phân đen, sụt cân không rõ lý do hoặc khó nuốt. Vi khuẩn H. pylori là một nguyên nhân phổ biến gây viêm loét dạ dày và có thể được xét nghiệm, điều trị theo chỉ định.` }
].map((a) => ({ ...a, author: AUTHOR }));
