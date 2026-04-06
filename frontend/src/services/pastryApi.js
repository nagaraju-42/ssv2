
import { apiClient } from './apiClient'
const unwrap = (res) => res.data.data

export const getStores         = ()          => apiClient.get('/stores').then(unwrap)
export const getStore          = (slug)      => apiClient.get(`/stores/${slug}`).then(unwrap)
export const login             = (payload)   => apiClient.post('/auth/login', payload).then(unwrap)
export const getDemoAccounts   = ()          => apiClient.get('/users/demo-accounts').then(unwrap)
export const getRiders         = ()          => apiClient.get('/users/riders').then(unwrap)
export const getOrders         = (params)    => apiClient.get('/orders', { params }).then(unwrap)
export const createOrder       = (payload)   => apiClient.post('/orders', payload).then(unwrap)
export const updateOrderStatus = (id, status) => apiClient.patch(`/orders/${id}/status`, { status }).then(unwrap)
export const assignRider       = (id, riderId) => apiClient.patch(`/orders/${id}/assign-rider`, { riderId }).then(unwrap)
export const getAdminDashboard = ()          => apiClient.get('/dashboard/admin').then(unwrap)
export const getOwnerDashboard = (slug)      => apiClient.get('/dashboard/owner', { params: { storeSlug: slug } }).then(unwrap)
export const getRiderDashboard = (riderId)   => apiClient.get('/dashboard/rider', { params: { riderId } }).then(unwrap)
