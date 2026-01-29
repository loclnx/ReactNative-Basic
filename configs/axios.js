import axios from 'axios'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export const getAllPerfumes = async () => {
    try {
        const res = await axios.get(`${API_URL}/perfumes`)
        return res.data
    } catch (error) {
        console.error('Error fetching perfumes:', error)
        throw error
    }
}

export const getPerfumeById = async (id) => {
    try {
        const res = await axios.get(`${API_URL}/perfumes/${id}`)
        return res.data
    } catch (error) {
        console.error(`Error fetching perfume with id ${id}:`, error)
        throw error
    }
}

export const createPerfume = async (perfumeData) => {
    try {
        const res = await axios.post(`${API_URL}/perfumes`, perfumeData)    
        return res.data
    } catch (error) {
        console.error('Error creating perfume:', error)
        throw error
    }   
}

export const updatePerfume = async (id, perfumeData) => {
    try {
        const res = await axios.put(`${API_URL}/perfumes/${id}`, perfumeData)
        return res.data
    } catch (error) {
        console.error(`Error updating perfume with id ${id}:`, error)
        throw error
    }
}

export const deletePerfume = async (id) => {
    try {
        const res = await axios.delete(`${API_URL}/perfumes/${id}`)
        return res.data
    } catch (error) {
        console.error(`Error deleting perfume with id ${id}:`, error)
        throw error
    }
}

