import { configureStore } from '@reduxjs/toolkit';
import orgReducer from './orgSlice';

function loadState() {
  try {
    const saved = localStorage.getItem('org-data');
    if (!saved) return undefined;

    const parsed = JSON.parse(saved);
    const orgData = parsed.state ?? parsed;

    if (orgData?.departments && orgData?.teams && orgData?.employees) {
      return { org: orgData };
    }

    return undefined;
  } catch {
    return undefined;
  }
}


function saveState(state) {
  try {
    localStorage.setItem('org-data', JSON.stringify(state.org));
  } catch (error) {
   console.log(error)
  }
}

export const store = configureStore({
  reducer: { org: orgReducer },
  preloadedState: loadState(),
});

store.subscribe(() => saveState(store.getState()));
