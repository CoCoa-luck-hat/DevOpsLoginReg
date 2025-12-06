<script setup>
import { ref } from 'vue';
import { useToastStore } from '@/stores/toast';
import { useIndexStore } from '@/stores';
import router from '@/router';

const IndexStore = useIndexStore()
const ToastStore = useToastStore()

const form = ref()
const full_name = ref()
const username = ref()
const email = ref('')
const password = ref('')



const Submit = async()=>{
    const {valid} = await form.value.validate()

    if(valid){
        const data = {
            full_name:full_name.value,
            username:username.value,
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
        <h1 class="text-teal-accent-3">สมัครสมาชิก</h1>
        <v-form ref="form" class="d-flex flex-column w-100 mt-4">
            <v-text-field label="ชิ่อจริง" :rules="[v => !!v || 'กรุณากรอกชิ่อจริง']" v-model="full_name"></v-text-field>
            <v-text-field label="ชิ้อผู้ใช้" :rules="[v => !!v || 'กรุณากรอกชิ้อผู้ใช้']" v-model="username"></v-text-field>
            <v-text-field label="อีเมล" :rules="[v => !!v || 'กรุณากรอกอีเมล']" v-model="email"></v-text-field>
            <v-text-field label="รหัสผ่าน" :rules="[v => !!v || 'กรุณากรอกรหัสผ่าน']" v-model="password"></v-text-field>

            <v-btn class="bg-teal-accent-2 text-white mt-2" @click="Submit">สมัครสมาชิก</v-btn>
        </v-form>
        <div class="d-flex ga-1 mt-3" style="font-size: 14px;">
            <div class=" text-grey">มีบัญชือยู่แล้วใช่ไหม</div>
            <router-link :to="{name:'login'}" class=" text-red">เข้าสู่ระบบ</router-link>
        </div>
    </div>

</template>

<style scoped>
.Box-card {
    box-shadow: 0px 2px 6px #bfbfbf;
    background-color: white;
    padding: 30px;
    width: 320px;
    border-radius: 25px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
</style>