import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import { Anime } from '../types/anime'

interface AnimeState {
  data: Anime[]
  loading: boolean
  error: string | null
  query: string
}

const initialState: AnimeState = {
  data: [], loading: false, error: null, query: ''
}

export const fetchAnime = createAsyncThunk('anime/fetchAnime', async (query: string = '') => {
  const url = query ? `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}` : 'https://api.jikan.moe/v4/top/anime'
  const res = await axios.get(url)
  return res.data.data as Anime[]
})

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>){
      state.query = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAnime.pending, (state) => { state.loading = true; state.error = null })
    builder.addCase(fetchAnime.fulfilled, (state, action) => { state.loading = false; state.data = action.payload })
    builder.addCase(fetchAnime.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Error' })
  }
})

export const { setQuery } = animeSlice.actions
export default animeSlice.reducer
