import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

const DUMMY_BASE = process.env.NEXT_PUBLIC_BASE_URL;


console.log('API Base URL:', DUMMY_BASE);
export const fetchCountries = createAsyncThunk('data/fetchCountries', async () => {
// Replace with your real API
    const { data } = await axios.get(`${DUMMY_BASE}/countries`)
    return data
})


export const fetchTopProducts = createAsyncThunk('data/fetchTopProducts', async () => {
    const { data } = await axios.get(`${DUMMY_BASE}/top-products`)
    return data
})


export const fetchMonthlySales = createAsyncThunk('data/fetchMonthlySales', async () => {
    const { data } = await axios.get(`${DUMMY_BASE}/monthly-sales`)
    return data
})


export const fetchRegions = createAsyncThunk('data/fetchRegions', async () => {
    const { data } = await axios.get(`${DUMMY_BASE}/regions`)
    return data
})



type DataState = {
    countries: Array<{ country: string; products: string[]; totalRevenue: number; transactions: number }>
    topProducts: Array<{ name: string; sold: number; stock: number }>
    monthlySales: Array<{ month: string; units: number }>
    regions: Array<{ region: string; revenue: number; items: number }>

}


const initialState: DataState = {
    countries: [],
    topProducts: [],
    monthlySales: [],
    regions: [],
}


const slice = createSlice({
    name: 'data',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchCountries.fulfilled, (state, action: PayloadAction<any>) => {
            state.countries = action.payload.data || []
        })
        builder.addCase(fetchTopProducts.fulfilled, (state, action: PayloadAction<any>) => {
            state.topProducts = action.payload.data || []
        })
        builder.addCase(fetchMonthlySales.fulfilled, (state, action: PayloadAction<any>) => {
            state.monthlySales = action.payload.data || []
        })
        builder.addCase(fetchRegions.fulfilled, (state, action: PayloadAction<any>) => {
            state.regions = action.payload.data || []
        })
    },
})


export default slice.reducer