import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCollectionApi, createRecordApi, updateRecordApi, deleteRecordApi, fetchDashboardStatsApi } from '../../services/api';

export const fetchCollectionData = createAsyncThunk('erp/fetchCollection', async (colName) => {
  const data = await fetchCollectionApi(colName);
  return { colName, records: data.data || [] };
});

export const fetchDashboardStats = createAsyncThunk('erp/fetchStats', async () => {
  const data = await fetchDashboardStatsApi();
  return data;
});

export const saveRecord = createAsyncThunk('erp/saveRecord', async ({ colName, record }) => {
  const id = record._id || record.id;
  let result;
  if (id) {
    result = await updateRecordApi(colName, id, record);
  } else {
    result = await createRecordApi(colName, record);
  }
  return { colName, record: result.data };
});

export const deleteRecord = createAsyncThunk('erp/deleteRecord', async ({ colName, id }) => {
  await deleteRecordApi(colName, id);
  return { colName, id };
});

const erpSlice = createSlice({
  name: 'erp',
  initialState: {
    activeModule: 'dashboard',
    collections: {},
    stats: null,
    loading: false,
    socketConnected: false,
    user: {
      name: 'Apon Khan',
      email: 'sadatcse@gmail.com',
      role: 'Super Admin',
      department: 'Executive Management'
    },
    notifications: [
      { id: 1, title: 'PO Production On Track', message: 'PO-LINE-01 reached 18,500 pcs sewn output today.', time: '10m ago', type: 'success' },
      { id: 2, title: 'System Connected', message: 'MongoDB Change Stream real-time sync active.', time: '1h ago', type: 'info' }
    ]
  },
  reducers: {
    setActiveModule: (state, action) => {
      state.activeModule = action.payload;
    },
    setSocketStatus: (state, action) => {
      state.socketConnected = action.payload;
    },
    handleRealtimeDbChange: (state, action) => {
      const { collection, action: eventAction, data, id } = action.payload;
      if (!state.collections[collection]) state.collections[collection] = [];
      
      if (eventAction === 'create') {
        const exists = state.collections[collection].find(r => (r._id || r.id) === (data._id || data.id));
        if (!exists) state.collections[collection].unshift({ ...data, id: data._id });
      } else if (eventAction === 'update') {
        const idx = state.collections[collection].findIndex(r => (r._id || r.id) === (data._id || data.id));
        if (idx !== -1) state.collections[collection][idx] = { ...data, id: data._id };
      } else if (eventAction === 'delete') {
        state.collections[collection] = state.collections[collection].filter(r => (r._id || r.id) !== id);
      }

      state.notifications.unshift({
        id: Date.now(),
        title: `Real-time Sync: ${collection}`,
        message: `Record ${eventAction}d in ${collection}`,
        time: 'Just now',
        type: 'info'
      });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCollectionData.fulfilled, (state, action) => {
        const { colName, records } = action.payload;
        state.collections[colName] = records.map(r => ({ ...r, id: r._id || r.id }));
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(saveRecord.fulfilled, (state, action) => {
        const { colName, record } = action.payload;
        if (record && colName) {
          if (!state.collections[colName]) state.collections[colName] = [];
          const idx = state.collections[colName].findIndex(r => (r._id || r.id) === (record._id || record.id));
          if (idx !== -1) {
            state.collections[colName][idx] = { ...record, id: record._id || record.id };
          } else {
            state.collections[colName].unshift({ ...record, id: record._id || record.id });
          }
        }
      })
      .addCase(deleteRecord.fulfilled, (state, action) => {
        const { colName, id } = action.payload;
        if (colName && state.collections[colName]) {
          state.collections[colName] = state.collections[colName].filter(r => (r._id || r.id) !== id);
        }
      });
  }
});

export const { setActiveModule, setSocketStatus, handleRealtimeDbChange } = erpSlice.actions;
export default erpSlice.reducer;
