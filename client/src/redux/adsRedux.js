import { API_URL } from '../config';


// selectors
export const selectAds = state => state.adsStore.ads;
export const selectCurrentAd = state => state.adsStore.currentAd;
export const selectAdsStatus = state => state.adsStore.status;
export const selectAdsError = state => state.adsStore.error;

// action names
const createActionName = actionName => `app/ads/${actionName}`;
const FETCH_ADS        = createActionName('FETCH_ADS');
const FETCH_SINGLE_AD  = createActionName('FETCH_SINGLE_AD');
const SEARCH_ADS       = createActionName('SEARCH_ADS');
const ADD_AD           = createActionName('ADD_AD');
const EDIT_AD          = createActionName('EDIT_AD');
const DELETE_AD        = createActionName('DELETE_AD');
const SET_STATUS       = createActionName('SET_STATUS');
const SET_ERROR        = createActionName('SET_ERROR');

// action creators
export const fetchAdsSuccess      = payload => ({ type: FETCH_ADS,       payload });
export const fetchSingleAdSuccess = payload => ({ type: FETCH_SINGLE_AD, payload });
export const searchAdsSuccess     = payload => ({ type: SEARCH_ADS,      payload });
export const addAdSuccess         = payload => ({ type: ADD_AD,          payload });
export const editAdSuccess        = payload => ({ type: EDIT_AD,         payload });
export const deleteAdSuccess      = payload => ({ type: DELETE_AD,       payload });
export const setStatus            = payload => ({ type: SET_STATUS,      payload });
export const setError             = payload => ({ type: SET_ERROR,       payload });

// initial state — must be an object, not [], because reducer spreads state.ads etc.
export const initialAdsState = {
  ads: [],
  currentAd: null,
  status: 'idle',  // 'idle' | 'loading' | 'success' | 'error'
  error: null,
};

// thunks

// Fetch all ads
export const fetchAds = () => async dispatch => {
  dispatch(setStatus('loading'));
  try {
    const res = await fetch(`${API_URL}/api/ads`);
    if (!res.ok) throw new Error('Failed to fetch ads');
    const data = await res.json();
    dispatch(fetchAdsSuccess(data));
    dispatch(setStatus('success'));
  } catch (err) {
    dispatch(setError(err.message));
    dispatch(setStatus('error'));
  }
};

// Fetch single ad
export const fetchSingleAd = id => async dispatch => {
  dispatch(setStatus('loading'));
  try {
    const res = await fetch(`${API_URL}/api/ads/${id}`);
    if (!res.ok) throw new Error('Failed to fetch ad');
    const data = await res.json();
    dispatch(fetchSingleAdSuccess(data));
    dispatch(setStatus('success'));
  } catch (err) {
    dispatch(setError(err.message));
    dispatch(setStatus('error'));
  }
};

// Search ads by phrase
export const searchAds = phrase => async dispatch => {
  dispatch(setStatus('loading'));
  try {
    const res = await fetch(`${API_URL}/api/ads/search/${phrase}`);

    if (!res.ok) throw new Error('Search failed');

    const data = await res.json();

    dispatch(searchAdsSuccess(data));
    dispatch(setStatus('success'));

  } catch (err) {
    dispatch(setError(err.message));
    dispatch(setStatus('error'));
  }
};

// Add ad — adData is FormData (supports image upload), so do NOT set Content-Type manually
// (the browser sets it automatically with the correct multipart boundary)
export const addAd = adData => async (dispatch, getState) => {
  const user = getState().userStore.user;

  if (!user) throw new Error('Not logged in');

  const res = await fetch(`${API_URL}/api/ads`, {
    method: 'POST',
    body: adData,
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Failed to create ad');
  }

  const data = await res.json();
  dispatch(addAdSuccess(data));
  return data;
};

// Edit ad — adData is a plain object { id, title, content, price, location }
export const editAd = ({ id, formData }) => async (dispatch, getState) => {

  const user = getState().userStore.user;
  if (!user) throw new Error('Not logged in');

  const res = await fetch(`${API_URL}/api/ads/${id}`, {
    method: 'PUT',
    body: formData
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Failed to edit ad');
  }

  const data = await res.json();

  dispatch(editAdSuccess(data));
  return data;
};

// Delete ad
export const deleteAd = id => async (dispatch, getState) => {
  const user = getState().userStore.user;
  if (!user) throw new Error('Not logged in');

  const res = await fetch(`${API_URL}/api/ads/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'Failed to delete ad');
  }

  dispatch(deleteAdSuccess(id));
};

// reducer
const adsReducer = (adsStoreState = initialAdsState, action) => {
  switch (action.type) {
    case FETCH_ADS:
    case SEARCH_ADS:
      return { ...adsStoreState, ads: action.payload };
    case FETCH_SINGLE_AD:
      return { ...adsStoreState, currentAd: action.payload };
    case ADD_AD:
      return { ...adsStoreState, ads: [action.payload, ...adsStoreState.ads] };
    case EDIT_AD:
      return {
        ...adsStoreState,
        ads: adsStoreState.ads.map(ad => ad.id === action.payload.id ? action.payload : ad),
        // keep currentAd in sync if it's the one being edited
        currentAd: adsStoreState.currentAd?.id === action.payload.id ? action.payload : adsStoreState.currentAd,
      };
    case DELETE_AD:
      return {
        ...adsStoreState,
        ads: adsStoreState.ads.filter(ad => ad.id !== action.payload),
        currentAd: adsStoreState.currentAd?.id === action.payload ? null : adsStoreState.currentAd,
      };
    case SET_STATUS:
      return { ...adsStoreState, status: action.payload };
    case SET_ERROR:
      return { ...adsStoreState, error: action.payload };
    default:
      return adsStoreState;
  }
};

export default adsReducer;