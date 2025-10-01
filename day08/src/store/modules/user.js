import { getInfo, setInfo } from "@/utils/storage"

export default {
    namespaced: true,
    state() {
        return {
            // userInfo: {
            //     userId: '',
            //     token: ''
            // }
            userInfo: getInfo()
        }
    },
    mutations: {
        setUserInfo(state, obj) {
            state.userInfo = obj
            setInfo(state.userInfo)
        }
    },
    getters: {}
}