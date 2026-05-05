import dayjs from "dayjs";
import "dayjs/locale/vi";
import updateLocale from "dayjs/plugin/updateLocale";

dayjs.extend(updateLocale);

dayjs.updateLocale("vi", {
  weekdaysMin: ["T2","T3","T4","T5","T6","T7","CN"],
  weekStart: 1
});

dayjs.locale("vi");