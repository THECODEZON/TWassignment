import { useMemo } from "react";
import useCalendar from "./useCalendar";
import SpiralBinding from "./SpiralBinding";
import HeroPanel from "./HeroPanel";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import "./styles.css";

export default function WallCalendar() {
  const cal = useCalendar();

  // Dynamic theme binding
  const cardStyle = useMemo(() => ({
    "--accent": cal.currentMonthData.themeColor,
  }), [cal.currentMonthData.themeColor]);

  return (
    <div className="wc-root">
      <div className="wc-card" style={cardStyle}>
        <SpiralBinding />
        
        <div className="wc-body">
          <HeroPanel 
            currentYear={cal.currentYear}
            currentMonthData={cal.currentMonthData}
            imgVisible={cal.imgVisible}
            setImgVisible={cal.setImgVisible}
            handleNavigate={cal.handleNavigate}
            isPrevDisabled={cal.isPrevDisabled}
          />
          
          <div className="wc-right">
            <CalendarGrid 
              calDays={cal.calDays}
              animKey={cal.animKey}
              animDir={cal.animDir}
              selStart={cal.selStart}
              selEnd={cal.selEnd}
              today={cal.today}
              handleDateClick={cal.handleDateClick}
            />
            
            <NotesPanel 
              rangeSummary={cal.rangeSummary}
              noteLabel={cal.noteLabel}
              editing={cal.editing}
              currentNote={cal.currentNote}
              draft={cal.draft}
              setDraft={cal.setDraft}
              startEdit={cal.startEdit}
              saveNote={cal.saveNote}
              cancelEdit={cal.cancelEdit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
