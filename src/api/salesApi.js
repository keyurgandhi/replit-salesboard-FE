import apiClient from './apiClient'

export const getSummary = async () => {
  const res = await apiClient.get('/sales/summary')
  return res.data
}

export const getByMonth = async () => {
  const res = await apiClient.get('/sales/by-month')
  return res.data
}

export const getByRegion = async () => {
  const res = await apiClient.get('/sales/by-region')
  return res.data
}

export const getTransactions = async (params = {}) => {
  const res = await apiClient.get('/sales/transactions', { params })
  return res.data
}
