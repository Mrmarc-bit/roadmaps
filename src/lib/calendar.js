import { SYLLABUS } from '../data/syllabus';

export const downloadCalendar = () => {
  let ics = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//DevAcademy//Bootcamp//EN\n";
  const baseDate = new Date();
  SYLLABUS.forEach(w => {
    w.days.forEach((d, idx) => {
      const evDate = new Date(baseDate);
      evDate.setDate(baseDate.getDate() + (w.week - 1) * 7 + idx);
      const dStr = evDate.toISOString().replace(/-|:|\.\d+/g, "").split("T")[0];
      ics += `BEGIN:VEVENT\nSUMMARY:DevAcademy W${w.week}: ${d.topic}\nDESCRIPTION:${d.focus}\nDTSTART;VALUE=DATE:${dStr}\nEND:VEVENT\n`;
    });
  });
  ics += "END:VCALENDAR";
  const blob = new Blob([ics], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'devacademy_schedule.ics'; a.click();
};
