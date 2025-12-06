<script setup>
import { ref } from 'vue';
import { useToastStore } from '@/stores/toast';
import { useIndexStore } from '@/stores';
import router from '@/router';

const IndexStore = useIndexStore()
const ToastStore = useToastStore()

const form = ref()
const email = ref('')
const password = ref('')



const Submit = async()=>{
    const {valid} = await form.value.validate()

    if(valid){
        const data = {
            email:email.value,
            password:password.value,
        }
        try {
            const response = await IndexStore.Register(data)
            ToastStore.Plus(response.message,'bg-green')
            
            router.push({name:'login'})
        } catch (error) {
            console.log(error)
            if(error.response.data?.validator){
                error.response.data?.validator.map((e)=> ToastStore.Plus(e.msg,'bg-red'))
            }else{
                ToastStore.Plus(error.response.data.response,'bg-red')
            }
        }
    }else{
        ToastStore.Plus('กรุณากรอกข้อมูลให้ครบ','bg-red')
    }
}

</script>

<template>

    <div class="Box-card">
        <h1 class="text-teal-accent-3">เข้าสู่ระบบ</h1>
        <v-form ref="form" class="d-flex flex-column w-100 mt-4">
            <v-text-field label="อีเมล" :rules="[v => !!v || 'กรุณากรอกอีเมล']" v-model="email"></v-text-field>
            <v-text-field label="รหัสผ่าน" :rules="[v => !!v || 'กรุณากรอกรหัสผ่าน']" v-model="password"></v-text-field>

            <v-btn class="bg-teal-accent-2 text-white mt-2" @click="Submit">เข้าสู่ระบบ</v-btn>
        </v-form>
        <div class="d-flex ga-1 mt-3" style="font-size: 14px;">
            <div class=" text-grey">ยังไม่มีบัญชืใช่ไหม</div>
            <router-link :to="{name:'register'}" class=" text-red">สมัครสมาชิก</router-link>
        </div>
    </div>

</template>

<style scoped>
.Box-card {
    box-shadow: 0px 2px 6px #bfbfbf;
    background-color: white;
    padding: 30px;
    width: 300px;
    border-radius: 25px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
</style>