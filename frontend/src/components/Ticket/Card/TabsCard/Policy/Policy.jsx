import "./Policy.css";
import { policy } from "../../../../../lib/dataTrip.js";

const Policy = () => {
  return (
    <div className="mt-2 flex h-96 justify-center overflow-y-auto rounded-b-xl bg-[#FBFBFB] px-1 pb-4">
      <div className="overflow-auto">
        {/* <div className="flex flex-col">
          <div className="px-4 py-2">
            <div className="pb-2 text-lg font-medium">Chính sách hủy vé</div>
            <div className="flex w-full flex-col">
              <div className="content-editor has-bullet no-margin text-[15px]">
                <ul>
                  <li>
                    <p>Chỉ được chuyển đổi vé 1 lần duy nhất</p>
                  </li>
                  <li>
                    <p>
                      Chi phí hủy vé từ 10% – 30% giá vé tùy thuộc thời gian hủy
                      vé so với giờ khởi hành ghi trên vé và số lượng vé cá
                      nhân/tập thể áp dụng theo các quy định hiện hành.
                    </p>
                  </li>
                  <li>
                    <p>
                      Quý khách khi có nhu cầu muốn thay đổi hoặc hủy vé đã
                      thanh toán, cần liên hệ với Trung tâm tổng đài 1900 6067
                      hoặc quầy vé chậm nhất trước 24h so với giờ xe khởi hành
                      được ghi trên vé, trên email hoặc tin nhắn để được hướng
                      dẫn thêm.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="divide bg-[#F7f7f7] h-[6px]"></div>
          <div className="px-4 py-2">
            <div className="pb-2 text-lg font-medium">Yêu cầu khi lên xe</div>
            <div className="content-editor has-bullet no-margin text-[15px]">
              <ul>
                <li>
                  <p>
                    Có mặt tại Văn phòng/Bến xe (Địa điểm xe đón trực tiếp)
                    trước 30 phút để làm thủ tục lên xe (đối với ngày lễ tết cần
                    ra trước 60 phút).
                  </p>
                </li>
                <li>
                  <p>
                    Xuất trình thông tin vé được gửi qua SMS/Email/Futa App hoặc
                    liên hệ quầy vé để nhận thông tin vé trước khi lên xe.
                  </p>
                </li>
                <li>
                  <p>Không mang thức ăn/đồ uống có mùi lên xe.</p>
                </li>

                <li>
                  <p>
                    Không hút thuốc, không sử dụng đồ uống có cồn hoặc sử dụng
                    chất kích thích trên xe.
                  </p>
                </li>

                <li>
                  <p>Không mang các vật dễ cháy nổ lên xe.</p>
                </li>

                <li>
                  <p>Không vứt rác trên xe.</p>
                </li>
              </ul>
            </div>
          </div>
        </div> */}
        {policy.map((section) => (
          <div key={section.id} className="flex flex-col">
            <div className="divide bg-[#F7f7f7] h-[6px]"></div>
            <div className="px-4 py-2">
              <div className="pb-2 text-lg font-medium">{section.title}</div>
              <div className="content-editor has-bullet no-margin text-[15px]">
                <ul>
                  {section.items.map((item, index) => (
                    <li key={`${section.id}-${index}`}>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Policy;
