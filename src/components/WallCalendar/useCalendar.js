import { useState, useMemo, useCallback, useEffect } from "react";
import { MONTH_DATA, MIN_YEAR } from "./constants";

/* Helper functions */
function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1);
  let startDow = firstDay.getDay();
  startDow = startDow === 0 ? 6 : startDow - 1; // Mon=0 .. Sun=6

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = startDow - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, currentMonth: false, date: new Date(year, month - 1, daysInPrev - i) });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true, date: new Date(year, month, d) });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, currentMonth: false, date: new Date(year, month + 1, d) });
  }
  return cells;
}

export function isSameDay(a, b) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function dateOnly(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function daysBetween(a, b) {
  return Math.round((dateOnly(b) - dateOnly(a)) / 86400000) + 1;
}

export function rangeKey(start, end) {
  const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return `${fmt(start)}:${fmt(end)}`;
}

export function monthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

export function formatDate(d) {
  if (!d) return "";
  return `${MONTH_DATA[d.getMonth()].short} ${d.getDate()}`;
}

export default function useCalendar() {
  const today = useMemo(() => new Date(), []);

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  
  const [selStart, setSelStart] = useState(null);
  const [selEnd, setSelEnd] = useState(null);
  
  const [notes, setNotes] = useState({});
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  
  const [imgVisible, setImgVisible] = useState(true);
  const [animKey, setAnimKey] = useState(0);
  const [animDir, setAnimDir] = useState(null);

  const calDays = useMemo(
    () => buildCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const noteKey = useMemo(() => {
    if (selStart && selEnd) return rangeKey(selStart, selEnd);
    return monthKey(currentYear, currentMonth);
  }, [selStart, selEnd, currentYear, currentMonth]);

  const currentNote = notes[noteKey] || "";

  useEffect(() => {
    setDraft(currentNote);
    setEditing(false);
  }, [noteKey, currentNote]);

  const handleNavigate = useCallback(
    (dir) => {
      setAnimDir(dir > 0 ? "r" : "l");
      setAnimKey((k) => k + 1);
      setImgVisible(false);
      setTimeout(() => setImgVisible(true), 80);
      setSelStart(null);
      setSelEnd(null);

      if (dir === 1) {
        if (currentMonth === 11) {
          setCurrentMonth(0);
          setCurrentYear((y) => y + 1);
        } else setCurrentMonth((m) => m + 1);
      } else {
        if (currentMonth === 0) {
          setCurrentMonth(11);
          setCurrentYear((y) => y - 1);
        } else setCurrentMonth((m) => m - 1);
      }
    },
    [currentMonth]
  );

  const handleDateClick = useCallback(
    (cell) => {
      if (!cell.currentMonth) return;
      const d = cell.date;
      if (!selStart || (selStart && selEnd)) {
        setSelStart(d);
        setSelEnd(null);
      } else if (isSameDay(d, selStart)) {
        setSelStart(null);
        setSelEnd(null);
      } else if (d < selStart) {
        setSelStart(d);
        setSelEnd(null);
      } else {
        setSelEnd(d);
      }
    },
    [selStart, selEnd]
  );

  const isPrevDisabled = currentYear === MIN_YEAR && currentMonth === 0;
  const currentMonthData = MONTH_DATA[currentMonth];

  const noteLabel = useMemo(() => {
    if (selStart && selEnd) return `Note for ${formatDate(selStart)}\u2013${formatDate(selEnd)}`;
    return `${currentMonthData.short} ${currentYear}`;
  }, [selStart, selEnd, currentMonthData, currentYear]);

  const saveNote = () => {
    setNotes((prev) => ({ ...prev, [noteKey]: draft }));
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(currentNote);
    setEditing(false);
  };

  const startEdit = () => {
    setDraft(currentNote);
    setEditing(true);
  };

  const rangeSummary = useMemo(() => {
    if (!selStart || !selEnd) return null;
    const days = daysBetween(selStart, selEnd);
    return `${formatDate(selStart)} \u2192 ${formatDate(selEnd)} \u00b7 ${days} day${days !== 1 ? "s" : ""}`;
  }, [selStart, selEnd]);

  return {
    today,
    currentYear,
    currentMonth,
    currentMonthData,
    calDays,
    selStart,
    selEnd,
    animKey,
    animDir,
    imgVisible,
    setImgVisible,
    handleNavigate,
    handleDateClick,
    isPrevDisabled,
    editing,
    draft,
    setDraft,
    currentNote,
    saveNote,
    cancelEdit,
    startEdit,
    noteLabel,
    rangeSummary,
  };
}
