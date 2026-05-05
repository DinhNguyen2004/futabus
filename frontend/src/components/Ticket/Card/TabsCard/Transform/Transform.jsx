import { transferPolicy } from "../../../../../lib/dataTrip";
const Transform = () => {
  return (
    <div className="mt-2 flex h-96 justify-center overflow-y-auto rounded-b-xl bg-[#FBFBFB] px-1 pb-4">
      <div className="w-full text-base px-5">
        <p style={{ columnCount: 1 }}>
          <strong>
            <span style={{ color: "rgb(29, 28, 29)" }}>Đón/ trả tận nơi</span>
          </strong>
        </p>
        <p style={{ columnCount: 1, fontWeight: "500" }}>
          {transferPolicy.map((section) => (
            <>
              <span style={{ color: "rgb(29, 28, 29)" }}>
                - {section.label} :{" "}
              </span>
              <em>
                <span style={{ color: "rgb(29, 28, 29)" }}>
                  {section.content}
                </span>
                <br />
              </em>
            </>
          ))}
          {/* 1 */}
        </p>
      </div>
    </div>
  );
};

export default Transform;
