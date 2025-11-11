import API from './api';

export const signup = async (data) => {
  const res = await API.post('/users/signup', data);
  return res.data;
};

export const login = async (data) => {
  const res = await API.post('/users/login', data);
  return res.data;
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

export const logout = () => {
  localStorage.removeItem('user');
};
