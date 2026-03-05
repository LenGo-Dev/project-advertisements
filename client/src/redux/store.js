// import {createStore, combineReducers, compose, applyMiddleware} from 'redux';
// import { thunk } from 'redux-thunk';
// import initialState from "./initialState";
// import adsReducer from './adsRedux'
// import usersReducer from "./usersRedux";
//
// const subreducers = {
//   ads: adsReducer,
//   user: usersReducer,
// };
//
// const reducer = combineReducers(subreducers);
// const store = createStore(
//   reducer,
//   initialState,
//   compose(
//     applyMiddleware(thunk),
//     window.__REDUX_DEVTOOLS_EXTENSION__
//       ? window.__REDUX_DEVTOOLS_EXTENSION__()
//       : (f) => f
//
//   )
// );
//
// export default store;

import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import adsReducer, { initialAdsState } from './adsRedux';
import usersReducer, { initialUserState } from './usersRedux';

const subreducers = {
  adsStore: adsReducer,
  userStore: usersReducer,
};

const reducer = combineReducers(subreducers);

const store = createStore(
  reducer,
  {
    adsStore: initialAdsState,
    userStore: initialUserState,
  },
  compose(
    applyMiddleware(thunk),
    window.__REDUX_DEVTOOLS_EXTENSION__
      ? window.__REDUX_DEVTOOLS_EXTENSION__()
      : f => f,
  )
);

export default store;