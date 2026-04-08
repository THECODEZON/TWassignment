import { DAY_HEADERS, HOLIDAYS } from "./constants";
import { isSameDay } from "./useCalendar";

export default function CalendarGrid({
  calDays,
  animKey,
  animDir,
  selStart,
  selEnd,
  today,
  handleDateClick
}) {

  const getCellClasses = (cell) => {
    const cls = ["wc-cell"];
    if (!cell.currentMonth) {
      cls.push("dim");
      return cls;
    }
    const d = cell.date;
    const isToday = isSameDay(d, today);
    const isS = selStart && isSameDay(d, selStart);
    const isE = selEnd && isSameDay(d, selEnd);
    const inR = selStart && selEnd && d > selStart && d < selEnd;

    if (isToday) {
      cls.push("today-cell");
      if (inR || isS || isE) cls.push("in-sel");
    } else if (isS && selEnd) cls.push("sel-s");
    else if (isE) cls.push("sel-e");
    else if (isS) cls.push("sel-s");
    else if (inR) cls.push("sel-m");
    return cls;
  };

  const getWrapClasses = (cell, col) => {
    const cls = ["wc-cw"];
    if (col === 5 || col === 6) cls.push("wknd-col");
    if (!cell.currentMonth) return cls;
    const d = cell.date;
    const isS = selStart && selEnd && isSameDay(d, selStart);
    const isE = selEnd && isSameDay(d, selEnd);
    const inR = selStart && selEnd && d > selStart && d < selEnd;
    if (isS) cls.push("r-start");
    if (isE) cls.push("r-end");
    if (inR) cls.push("r-mid");
    return cls;
  };

  const getHoliday = (cell) => {
    if (!cell.currentMonth) return null;
    const key = `${String(cell.date.getMonth() + 1).padStart(2, "0")}-${String(cell.date.getDate()).padStart(2, "0")}`;
    return HOLIDAYS[key] || null;
  };

  return (
    <>
      <div className="wc-headers">
        {DAY_HEADERS.map((h, i) => (
          <div key={h} className={`wc-dh${i >= 5 ? " wknd" : ""}`}>
            {h}
          </div>
        ))}
      </div>

      <div key={animKey} className={`wc-grid${animDir ? ` anim-${animDir}` : ""}`}>
        {calDays.map((cell, idx) => {
          const col = idx % 7;
          const holiday = getHoliday(cell);
          return (
            <div
              key={idx}
              className={getWrapClasses(cell, col).join(" ")}
              onClick={() => handleDateClick(cell)}
            >
              {holiday && cell.currentMonth && <span className="wc-tip">{holiday.name}</span>}
              <div className={getCellClasses(cell).join(" ")}>
                <span>{cell.day}</span>
                {holiday && cell.currentMonth && (
                  <span className="wc-hdot" style={{ background: holiday.color }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
