import { Popover, Input } from "antd";
import { vietnamProvinces } from "../../../../lib/data";

const PopoverTrip = ({
  label,
  placeholder,
  open,
  setOpen,
  province,
  setProvince,
  onSelected,
}) => {
  const filteredProvince = vietnamProvinces.filter((v) =>
    v.label.toLowerCase().includes(province.toLowerCase()),
  );

  const handleSelect = (name) => {
    setProvince(name);

    setTimeout(() => {
      setOpen(false);
      onSelected?.();
    }, 200);
  };

  const elementContent = (
    <>
      <label className="hidden pl-9 text-sm font-medium 2lg:block">
        {label}
      </label>

      <div className="w-full py-2 2lg:w-auto">
        <div className="flex px-4">
          <Input
            value={province}
            className="input-search"
            allowClear
            style={{ fontSize: "18px" }}
            placeholder={placeholder}
            onChange={(e) => setProvince(e.target.value)}
          />
        </div>
      </div>

      <div className="min-w-[300px] border-[#F7F7F7] pt-4">
        <span className="pl-4 text-base font-medium uppercase">
          Tỉnh/Thành phố
        </span>

        <div className="mt-2 max-h-[300px] overflow-y-auto border-b-4 2lg:max-h-[250px]">
          {filteredProvince.map((v) => (
            <div
              key={v.value}
              onClick={() => handleSelect(v.label)}
              className="flex cursor-pointer border-b border-neutral-200 px-4 py-3 hover:bg-[#FEF6F3]"
            >
              <div className="text-[15px] font-medium">{v.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1">
      <label className="ml-5 text-[14px] text-[#111]">{label}</label>

      <Popover
        open={open}
        content={elementContent}
        arrow={false}
        trigger="click"
        onOpenChange={(next) => setOpen(next)}
      >
        <div
          className={`input-search item-start mt-1 flex w-full cursor-pointer font-medium 2lg:items-center
          ${open ? "input-focus-custom" : ""}
          ${
            !province
              ? "justify-center text-[#A2ABB3]"
              : "justify-start text-base"
          }`}
        >
          <span className="max-w-[140px] truncate 2lg:max-w-[220px]">
            {province || placeholder}
          </span>
        </div>
      </Popover>
    </div>
  );
};

export default PopoverTrip;
