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

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>טוען...</div>;

  return (
    <div style={{ direction: 'rtl', padding: '10px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '15px' }}>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>חודש הקודם</button>
        <h2 style={{ margin: 0, fontSize: '20px', minWidth: '150px', textAlign: 'center' }}>{getHeaderTitle()}</h2>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>חודש הבא</button>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(7, 1fr)', 
        gap: '5px' 
      }}>
        {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].map(d => (
          <div key={d} style={{ fontWeight: 'bold', textAlign: 'center', borderBottom: '2px solid #333', fontSize: '14px', paddingBottom: '5px' }}>{d}</div>
        ))}
        {calendarGrid.map(item => item.isBlank ? 
          <div key={item.id} style={{ background: '#f9f9f9', border: '1px solid #eee', minHeight: '70px' }} /> : 
          <Day key={item.key} dateKey={item.key} data={item.value} />
        )}
      </div>
    </div>
  );
};

export default Calendar;