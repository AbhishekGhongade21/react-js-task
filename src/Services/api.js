import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com/users',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(new Error(error.response?.data?.message || 'API Error'))
);

const CACHE_KEY = 'dummyUsers';
const getCache = () => JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
const setCache = (data) => sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));

export const userService = {
  getAllUsers: async (limit = 30, skip = 0) => {
    const cached = getCache();
    if (cached) return cached;

    const data = await api.get(`?limit=${limit}&skip=${skip}`);
    setCache(data);
    return data;
  },
  
  getUserById: async (id) => {
    const user = getCache()?.users?.find(u => String(u.id) === String(id));
    return user || api.get(`/${id}`);
  },
  
  addUser: async (userData) => {
    const newUser = await api.post('/add', userData);
    const data = getCache() || await api.get('?limit=30&skip=0');
    
    data.users.unshift({ ...newUser, id: newUser.id || Date.now() });
    setCache(data);
    
    return newUser;
  },
  
  updateUser: async (id, userData) => {
    let updatedUser = { id, ...userData };
    
    try {
      updatedUser = await api.put(`/${id}`, userData);
    } catch (e) {
      // Suppress 404 for local users
    }
    
    const data = getCache();
    if (data) {
      data.users = data.users.map(u => 
        String(u.id) === String(id) ? { ...u, ...updatedUser } : u
      );
      setCache(data);
    }
    
    return updatedUser;
  },
  
  deleteUser: async (id) => {
    try {
      await api.delete(`/${id}`);
    } catch (e) {
      // Suppress 404 for local users
    }
    
    const data = getCache();
    if (data) {
      data.users = data.users.filter(u => String(u.id) !== String(id));
      setCache(data);
    }
    
    return { id, isDeleted: true };
  },
};

export default api;
