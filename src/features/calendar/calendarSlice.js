import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchMonthData = createAsyncThunk(
  'calendar/fetchMonthData',
  async ({ month, year }, { rejectWithValue }) => {
    try {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      const formattedStart = startDate.toLocaleDateString('en-CA');
      const formattedEnd = endDate.toLocaleDateString('en-CA');

      const response = await axios.get(`https://www.hebcal.com/converter?cfg=json&start=${formattedStart}&end=${formattedEnd}&g2h=1`);
      return response.data.hdates;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const calendarSlice = createSlice({
  name: 'calendar',
  initialState: {
    days: {},
    loading: false,
    error: null
  },
  reducers: {
    addEvent: (state, action) => {
      const { date, eventName } = action.payload;
      if (state.days[date]) {
        if (!state.days[date].events) {
          state.days[date].events = [];
        }
        state.days[date].events.push(eventName);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMonthData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMonthData.fulfilled, (state, action) => {
        state.days = action.payload;
        state.loading = false;
      })
      .addCase(fetchMonthData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        alert(action.payload);
      });
  }
});

export const { addEvent } = calendarSlice.actions;
export default calendarSlice.reducer;