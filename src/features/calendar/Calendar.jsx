import { useEffect, useState, useLayoutEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMonthData } from './calendarSlice';
import Day from './Day';

const Calendar = () => {
  const dispatch = useDispatch();
  const { days, loading } = useSelector(state => state.calendar);
  const [calendarGrid, setCalendarGrid] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    dispatch(fetchMonthData({ month: currentDate.getMonth() + 1, year: currentDate.getFullYear() }));
  }, [dispatch, currentDate]);

  useLayoutEffect(() => {
    const dayEntries = Object.entries(days);
    if (dayEntries.length > 0) {
      const firstDate = new Date(dayEntries[0][0]);
      const startDayOfWeek = firstDate.getDay();
      const grid = [];

      for (let i = 0; i < startDayOfWeek; i++) {
        grid.push({ isBlank: true, id: `start-${i}` });
      }

      dayEntries.forEach(([key, value]) => {
        grid.push({ isBlank: false, key, value });
      });

      const lastDate = new Date(dayEntries[dayEntries.length - 1][0]);
      for (let i = lastDate.getDay(); i < 6; i++) {
        grid.push({ isBlank: true, id: `end-${i}` });
      }
      setCalendarGrid(grid);
    }
  }, [days]);

  const getHeaderTitle = () => {
    const keys = Object.keys(days);
    if (keys.length === 0) return "";
    return new Date(keys[0]).toLocaleString('he-IL', { month: 'long', year: 'numeric' });
  };

  if (loading) return <div>טוען...</div>;

  return (
    <div style={{ direction: 'rtl', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px' }}>
        <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>חודש הקודם</button>
        <h2>{getHeaderTitle()}</h2>
        <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>חודש הבא</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
        {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].map(d => (
          <div key={d} style={{ fontWeight: 'bold', textAlign: 'center', borderBottom: '1px solid black' }}>{d}</div>
        ))}
        {calendarGrid.map(item => item.isBlank ? 
          <div key={item.id} style={{ background: '#eee', minHeight: '80px' }} /> : 
          <Day key={item.key} dateKey={item.key} data={item.value} />
        )}
      </div>
    </div>
  );
};

export default Calendar;