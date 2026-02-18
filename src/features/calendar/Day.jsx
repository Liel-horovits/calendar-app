import { useDispatch } from 'react-redux';
import { addEvent } from './calendarSlice';

const Day = ({ dateKey, data }) => {
  const dispatch = useDispatch();
  const dayOfMonth = new Date(dateKey).getDate();

  const handleAddEvent = () => {
    const eventName = prompt("הזן שם לאירוע:");
    if (eventName) {
      dispatch(addEvent({ date: dateKey, eventName }));
    }
  };

  const showEvents = () => {
    if (data.events && data.events.length > 0) {
      alert(data.events.join("\n"));
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', minHeight: '100px', textAlign: 'center' }}>
      <div style={{ fontWeight: 'bold' }}>{dayOfMonth}</div>
      <div style={{ fontSize: '0.9em' }}>{data.hebrew}</div>
      <div 
        onClick={showEvents} 
        style={{ cursor: 'pointer', color: 'blue', margin: '5px 0' }}
      >
        אירועים: {data.events ? data.events.length : 0}
      </div>
      <button onClick={handleAddEvent}>+</button>
    </div>
  );
};

export default Day;