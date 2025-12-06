import { defineStore } from 'pinia'
import { useToastStore } from './toast'

import api from '@/api/axios'

export const useIndexStore = defineStore('Index',{
  state:()=>({
    user:[]
  }),
  actions:{
    async Register(data){
      const response = await api.post('/register',data)
      return response.data
    },
    async Login(data){
      const response = await api.post('/login',data)
      this.user = response.data.user
      localStorage.setItem('token',response.data.token)
      return response.data
    },
    async CheckProfile(){
      const token = localStorage.getItem('token')
      if(!token){
        this.user = []
        return false
      }

      try {
        const response = await api.get('/profile')
        this.user = response.data.user
        return true
      } catch (error) {
        const ToastStore = useToastStore()
        ToastStore.Plus(error.response.data.message,'bg-red')
        localStorage.removeItem('token')
        this.user = []
        return false
      }
    }
  }
})
