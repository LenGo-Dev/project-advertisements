//selectors

//actions

import {API_URL} from "../config";
import {fetchAdsSuccess, setError, setStatus} from "./adsRedux";

const createActionName = (actionName) => `app/user/${actionName}`
const LOG_IN = createActionName('LOG_IN');
const LOG_OUT = createActionName('LOG_OUT');

//action creators
export const logIn = payload => ({
  type: LOG_IN,
  payload
})

export const logOut = () => ({
  type: LOG_OUT,
});

export const getProfile = () => async dispatch => {
  try {
    const res = await fetch(`${API_URL}/auth/user`);
    if (!res.ok) throw new Error('Failed to get user Id');
    const data = await res.json();
    dispatch(logIn(data));
  } catch (err) {
  }
};
export const initialUserState = {
  user: null,
  isLogged: false,
};

const usersReducer = (userStoreState = initialUserState, action) => {
  switch (action.type) {
    case LOG_IN:
      return {
        ...userStoreState,
        user: action.payload,
        isLogged: !!action.payload,
      };
    case LOG_OUT:
      return {
        ...userStoreState,
        user: null,
        isLogged: false
      };

    default:
      return userStoreState;
  }
}

export default usersReducer;